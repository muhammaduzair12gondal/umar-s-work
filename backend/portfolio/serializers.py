from rest_framework import serializers

from .models import Project, ProjectCategory


class ProjectCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectCategory
        fields = '__all__'


class ProjectSerializer(serializers.ModelSerializer):
    category = ProjectCategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(queryset=ProjectCategory.objects.all(), source='category', write_only=True, required=False)

    class Meta:
        model = Project
        fields = '__all__'
