from django.db.models import Q
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from rest_framework import filters, permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import BlogCategory, Post
from .serializers import BlogCategorySerializer, PostSerializer


class BlogCategoryViewSet(viewsets.ModelViewSet):
    queryset = BlogCategory.objects.all()
    serializer_class = BlogCategorySerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name']
    ordering_fields = ['name']

    def get_permissions(self):
        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]


class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.select_related('category').all()
    serializer_class = PostSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'content', 'tags']
    ordering_fields = ['published_at', 'created_at', 'title']

    def get_permissions(self):
        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    def get_queryset(self):
        queryset = super().get_queryset()
        if self.action == 'list' and not self.request.user.is_staff:
            return queryset.filter(is_published=True)
        return queryset

    @action(detail=False, methods=['get'])
    @method_decorator(cache_page(60 * 5))
    def latest(self, request):
        posts = self.get_queryset().filter(is_published=True)[:6]
        serializer = self.get_serializer(posts, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    @method_decorator(cache_page(60 * 5))
    def search(self, request):
        query = request.query_params.get('q', '')
        posts = self.get_queryset().filter(Q(title__icontains=query) | Q(content__icontains=query))
        serializer = self.get_serializer(posts, many=True)
        return Response(serializer.data)
