"""
URL configuration for codestorm project.
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('django-admin/', admin.site.urls),  # Avoid conflicting with frontend admin paths
    path('api/', include('agency.urls')),
]
