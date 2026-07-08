from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView as SimpleJWTTokenRefreshView

from .views import (
    AdminLoginView,
    AdminLogoutView,
    CurrentUserView,
    PasswordChangeView,
    PasswordResetView,
    CookieTokenRefreshView,
)

urlpatterns = [
    path('login/', AdminLoginView.as_view(), name='admin-login'),
    path('logout/', AdminLogoutView.as_view(), name='admin-logout'),
    path('me/', CurrentUserView.as_view(), name='current-user'),
    path('password/change/', PasswordChangeView.as_view(), name='password-change'),
    path('password/reset/', PasswordResetView.as_view(), name='password-reset'),
    # token refresh that reads refresh token from secure HttpOnly cookie
    path('token/refresh/', CookieTokenRefreshView.as_view(), name='token-refresh'),
]
