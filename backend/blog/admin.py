from django.contrib import admin

from .models import BlogCategory, Post


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    search_fields = ('name',)


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'is_published', 'published_at', 'created_at')
    search_fields = ('title', 'content', 'tags')
    list_filter = ('is_published', 'category')
    readonly_fields = ('created_at', 'updated_at')
