from django.contrib import admin

from .models import Project, ProjectCategory


@admin.register(ProjectCategory)
class ProjectCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'order')
    search_fields = ('name',)
    list_editable = ('order',)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'featured', 'is_active', 'created_at')
    search_fields = ('title', 'description', 'technologies')
    list_filter = ('featured', 'is_active', 'category')
    readonly_fields = ('created_at', 'updated_at')
