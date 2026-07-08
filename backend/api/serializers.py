from rest_framework import serializers
from .models import (
    Service, 
    PortfolioCategory, 
    PortfolioProject, 
    PricingPlan, 
    Testimonial, 
    FAQ, 
    ContactLead, 
    BlogPost
)

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'

class PortfolioCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = PortfolioCategory
        fields = '__all__'

class PortfolioProjectSerializer(serializers.ModelSerializer):
    category = serializers.StringRelatedField()
    technologies_list = serializers.SerializerMethodField()

    class Meta:
        model = PortfolioProject
        fields = '__all__'

    def get_technologies_list(self, obj):
        return [tech.strip() for tech in obj.technologies.split(',') if tech.strip()]

class PricingPlanSerializer(serializers.ModelSerializer):
    features_list = serializers.SerializerMethodField()

    class Meta:
        model = PricingPlan
        fields = '__all__'

    def get_features_list(self, obj):
        return obj.get_features_list()

class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'

class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = '__all__'

class ContactLeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactLead
        fields = '__all__'

class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = '__all__'
