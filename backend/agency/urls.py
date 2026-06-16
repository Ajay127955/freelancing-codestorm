from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    ProjectListView, ServiceListView, TeamListView, ContactCreateView,
    AdminContactListView, AdminProjectCreateView, AdminProjectDetailView
)

urlpatterns = [
    # Public endpoints
    path('projects/', ProjectListView.as_view(), name='project-list'),
    path('services/', ServiceListView.as_view(), name='service-list'),
    path('team/', TeamListView.as_view(), name='team-list'),
    path('contact/', ContactCreateView.as_view(), name='contact-create'),

    # Admin endpoints
    path('admin/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('admin/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('admin/contacts/', AdminContactListView.as_view(), name='admin-contact-list'),
    path('admin/projects/', AdminProjectCreateView.as_view(), name='admin-project-create'),
    path('admin/projects/<str:pk>/', AdminProjectDetailView.as_view(), name='admin-project-detail'),
]
