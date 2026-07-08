from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import PricingPlanViewSet

router = DefaultRouter()
router.register(r'plans', PricingPlanViewSet, basename='pricing-plan')

urlpatterns = [
    path('', include(router.urls)),
]
