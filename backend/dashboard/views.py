from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from blog.models import Post
from contact.models import ContactInquiry
from portfolio.models import Project
from services.models import Service
from testimonials.models import Testimonial


class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        return Response({
            'success': True,
            'data': {
                'total_projects': Project.objects.count(),
                'total_services': Service.objects.count(),
                'total_testimonials': Testimonial.objects.count(),
                'total_blog_posts': Post.objects.count(),
                'total_contact_requests': ContactInquiry.objects.count(),
            },
        })
