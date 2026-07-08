from django.urls import include, path

from .views import health

urlpatterns = [
    path('health/', health, name='health-check'),
    path('auth/', include('accounts.urls')),
    path('portfolio/', include('portfolio.urls')),
    path('services/', include('services.urls')),
    path('pricing/', include('pricing.urls')),
    path('testimonials/', include('testimonials.urls')),
    path('blog/', include('blog.urls')),
    path('contact/', include('contact.urls')),
    path('dashboard/', include('dashboard.urls')),
]
