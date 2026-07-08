from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import ContactInquiryViewSet

router = DefaultRouter()
router.register(r'enquiries', ContactInquiryViewSet, basename='contact-inquiry')

urlpatterns = [
    path('', include(router.urls)),
]
