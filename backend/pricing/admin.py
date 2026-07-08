from django.contrib import admin

from .models import PricingPlan


@admin.register(PricingPlan)
class PricingPlanAdmin(admin.ModelAdmin):
    list_display = ('name', 'monthly_price', 'featured', 'is_active')
    search_fields = ('name', 'features')
    list_filter = ('featured', 'is_active')
    list_editable = ('featured', 'is_active')
    readonly_fields = ('created_at', 'updated_at')
