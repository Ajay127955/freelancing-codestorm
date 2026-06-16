from rest_framework import serializers

class ProjectSerializer(serializers.Serializer):
    id = serializers.CharField(required=False, allow_blank=True)
    title = serializers.CharField(max_length=255)
    description = serializers.CharField()
    tech_stack = serializers.CharField(max_length=500)
    live_url = serializers.URLField(required=False, allow_blank=True, allow_null=True)
    github_url = serializers.URLField(required=False, allow_blank=True, allow_null=True)
    image_url = serializers.URLField(required=False, allow_blank=True, allow_null=True)

class ServiceSerializer(serializers.Serializer):
    id = serializers.CharField(required=False, allow_blank=True)
    title = serializers.CharField(max_length=255)
    description = serializers.CharField()
    icon = serializers.CharField(max_length=100)

class TeamSerializer(serializers.Serializer):
    id = serializers.CharField(required=False, allow_blank=True)
    name = serializers.CharField(max_length=255)
    role = serializers.CharField(max_length=255)
    bio = serializers.CharField()
    linkedin = serializers.URLField(required=False, allow_blank=True, allow_null=True)
    github = serializers.URLField(required=False, allow_blank=True, allow_null=True)
    photo_url = serializers.URLField(required=False, allow_blank=True, allow_null=True)

class ContactSerializer(serializers.Serializer):
    id = serializers.CharField(required=False, allow_blank=True)
    name = serializers.CharField(max_length=255)
    email = serializers.EmailField()
    message = serializers.CharField()
    timestamp = serializers.CharField(required=False, allow_blank=True)
