from django.contrib import admin

from .models import Testimonial


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('client_name', 'company', 'rating', 'display_order', 'is_active')
    search_fields = ('client_name', 'company', 'review')
    list_filter = ('is_active', 'rating')
    list_editable = ('display_order', 'is_active')
    readonly_fields = ('created_at', 'updated_at')
