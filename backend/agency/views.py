import datetime
import logging
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny

from .sheets_service import read_sheet, append_row, update_row, delete_row
from .serializers import ProjectSerializer, ServiceSerializer, TeamSerializer, ContactSerializer

logger = logging.getLogger(__name__)

# Helper to format response data cleanly
def make_response(data=None, error=None, msg=None):
    resp = {}
    if data is not None:
        resp['data'] = data
    if error is not None:
        resp['error'] = error
    if msg is not None:
        resp['message'] = msg
    return resp

# 1. GET /api/projects/
class ProjectListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        try:
            projects = read_sheet('projects')
            serializer = ProjectSerializer(projects, many=True)
            return Response(make_response(data=serializer.data), status=status.HTTP_200_OK)
        except Exception as e:
            logger.error(f"Error in ProjectListView: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# 2. GET /api/services/
class ServiceListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        try:
            services = read_sheet('services')
            serializer = ServiceSerializer(services, many=True)
            return Response(make_response(data=serializer.data), status=status.HTTP_200_OK)
        except Exception as e:
            logger.error(f"Error in ServiceListView: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# 3. GET /api/team/
class TeamListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        try:
            team_members = read_sheet('team')
            serializer = TeamSerializer(team_members, many=True)
            return Response(make_response(data=serializer.data), status=status.HTTP_200_OK)
        except Exception as e:
            logger.error(f"Error in TeamListView: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# 4. POST /api/contact/
class ContactCreateView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        try:
            serializer = ContactSerializer(data=request.data)
            if serializer.is_valid():
                data = serializer.validated_data
                data['timestamp'] = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                # Append row and generate ID
                saved_data = append_row('contacts', data)
                
                # Send email notification to admin (fail-silently at the application layer)
                try:
                    from django.core.mail import EmailMessage
                    from django.conf import settings
                    
                    subject = f"New Lead Inquiry: {data['name']}"
                    body = (
                        f"Hello CodeStorm Team,\n\n"
                        f"You have received a new contact submission on the website:\n\n"
                        f"Name: {data['name']}\n"
                        f"Email: {data['email']}\n"
                        f"Message:\n{data['message']}\n\n"
                        f"Timestamp: {data['timestamp']}\n\n"
                        f"Regards,\nCodeStorm Automator"
                    )
                    
                    email = EmailMessage(
                        subject=subject,
                        body=body,
                        from_email=settings.DEFAULT_FROM_EMAIL,
                        to=[settings.ADMIN_EMAIL],
                        reply_to=[data['email']]
                    )
                    email.send(fail_silently=False)
                except Exception as mail_err:
                    logger.error(f"Error sending contact email notification: {mail_err}")

                return Response(
                    make_response(data=saved_data, msg="Contact message submitted successfully!"),
                    status=status.HTTP_201_CREATED
                )
            return Response(make_response(error=serializer.errors), status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            logger.error(f"Error in ContactCreateView: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# 5. GET /api/admin/contacts/ (JWT protected)
class AdminContactListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            contacts = read_sheet('contacts')
            # Sort contacts with newest timestamp first
            try:
                contacts = sorted(
                    contacts, 
                    key=lambda x: datetime.datetime.strptime(x.get('timestamp', ''), "%Y-%m-%d %H:%M:%S") if x.get('timestamp') else datetime.datetime.min,
                    reverse=True
                )
            except Exception:
                pass # Fallback to unsorted if timestamp parsing fails
                
            serializer = ContactSerializer(contacts, many=True)
            return Response(make_response(data=serializer.data), status=status.HTTP_200_OK)
        except Exception as e:
            logger.error(f"Error in AdminContactListView: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# 6. POST /api/admin/projects/ (JWT protected)
class AdminProjectCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            serializer = ProjectSerializer(data=request.data)
            if serializer.is_valid():
                saved_data = append_row('projects', serializer.validated_data)
                return Response(
                    make_response(data=saved_data, msg="Project created successfully!"),
                    status=status.HTTP_201_CREATED
                )
            return Response(make_response(error=serializer.errors), status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            logger.error(f"Error in AdminProjectCreateView: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# 7. PUT / DELETE /api/admin/projects/<id>/ (JWT protected)
class AdminProjectDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        try:
            serializer = ProjectSerializer(data=request.data, partial=True)
            if serializer.is_valid():
                success = update_row('projects', pk, serializer.validated_data)
                if success:
                    updated_data = serializer.validated_data.copy()
                    updated_data['id'] = pk
                    return Response(
                        make_response(data=updated_data, msg=f"Project {pk} updated successfully!"),
                        status=status.HTTP_200_OK
                    )
                return Response(make_response(error="Project not found"), status=status.HTTP_404_NOT_FOUND)
            return Response(make_response(error=serializer.errors), status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            logger.error(f"Error in AdminProjectDetailView PUT: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def delete(self, request, pk):
        try:
            success = delete_row('projects', pk)
            if success:
                return Response(
                    make_response(msg=f"Project {pk} deleted successfully!"),
                    status=status.HTTP_200_OK
                )
            return Response(make_response(error="Project not found"), status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            logger.error(f"Error in AdminProjectDetailView DELETE: {e}")
            return Response(make_response(error=str(e)), status=status.HTTP_500_INTERNAL_SERVER_ERROR)
