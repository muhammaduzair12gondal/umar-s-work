from django.contrib.auth import logout, get_user_model
from django.contrib.auth.forms import PasswordResetForm
from django.utils import timezone
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import LoginSerializer, PasswordChangeSerializer, UserSerializer
from .models import LoginAttempt, LoginActivity
from django.shortcuts import get_object_or_404
import datetime


class AdminLoginView(TokenObtainPairView):
    serializer_class = LoginSerializer

    def post(self, request, *args, **kwargs):
        username = request.data.get('username', '')
        ip = request.META.get('REMOTE_ADDR') or request.META.get('HTTP_X_FORWARDED_FOR')

        # brute force check
        attempt, _ = LoginAttempt.objects.get_or_create(username=username, ip_address=ip)
        if attempt.attempts >= 5 and (timezone.now() - attempt.last_attempt) < datetime.timedelta(minutes=15):
            LoginActivity.objects.create(username=username, ip_address=ip, success=False, action='blocked')
            return Response({'success': False, 'message': 'Too many login attempts. Try again later.'}, status=status.HTTP_429_TOO_MANY_REQUESTS)

        serializer = self.get_serializer(data=request.data)
        try:
            serializer.is_valid(raise_exception=True)
        except Exception as e:
            # failed attempt
            attempt.attempts += 1
            attempt.last_attempt = timezone.now()
            attempt.save()
            LoginActivity.objects.create(username=username, ip_address=ip, success=False, action='login')
            raise

        # successful authentication
        user = serializer.validated_data['user']
        if not user.is_staff and not user.is_superuser:
            return Response({'success': False, 'message': 'Admin access required.'}, status=status.HTTP_403_FORBIDDEN)

        # reset attempts
        attempt.attempts = 0
        attempt.save(update_fields=['attempts', 'last_attempt'])
        LoginActivity.objects.create(user=user, username=user.username, ip_address=ip, success=True, action='login')

        tokens = serializer.validated_data
        # set refresh token in secure HttpOnly cookie
        refresh = tokens.get('refresh')
        resp = Response({'success': True, 'user': UserSerializer(user).data, 'tokens': {'access': tokens.get('access')}})
        if refresh:
            resp.set_cookie(
                'refresh_token', refresh,
                httponly=True, secure=False, samesite='Lax', path='/'  # set secure=True in production
            )
        return resp


class AdminLogoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        # blacklist refresh token if provided in cookie
        refresh_token = request.COOKIES.get('refresh_token')
        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                token.blacklist()
            except Exception:
                pass

        logout(request)
        resp = Response({'success': True, 'message': 'Logged out successfully.'})
        resp.delete_cookie('refresh_token', path='/')
        LoginActivity.objects.create(user=request.user if request.user.is_authenticated else None,
                                    username=getattr(request.user, 'username', ''),
                                    ip_address=request.META.get('REMOTE_ADDR'), success=True, action='logout')
        return resp


class PasswordChangeView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = PasswordChangeSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        request.user.set_password(serializer.validated_data['new_password'])
        request.user.save(update_fields=['password'])
        return Response({'success': True, 'message': 'Password updated successfully.'})


class PasswordResetView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        form = PasswordResetForm(data=request.data)
        if form.is_valid():
            form.save(request=request)
            return Response({'success': True, 'message': 'If an account exists for that email, a reset link has been sent.'})
        return Response({'success': False, 'message': 'Please provide a valid email address.'}, status=status.HTTP_400_BAD_REQUEST)


class CurrentUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response({'success': True, 'user': UserSerializer(request.user).data})


class CookieTokenRefreshView(TokenRefreshView):
    """Reads refresh token from secure HttpOnly cookie and returns new access token.

    Also rotates refresh token: sets new refresh cookie when rotation enabled.
    """
    def post(self, request, *args, **kwargs):
        data = request.data.copy()
        refresh_token = request.COOKIES.get('refresh_token')
        if not data.get('refresh') and refresh_token:
            data['refresh'] = refresh_token

        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        tokens = serializer.validated_data
        resp = Response({'success': True, 'tokens': {'access': tokens.get('access')}})
        # set rotated refresh if returned
        new_refresh = tokens.get('refresh')
        if new_refresh:
            resp.set_cookie('refresh_token', new_refresh, httponly=True, secure=False, samesite='Lax', path='/')
        return resp
