
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Staff,Event,GalleryCategory
from .serializers import StaffSerializer,EventSerializer,GalleryCategorySerializer
from rest_framework import viewsets


class StaffByDepartmentView(generics.ListAPIView):
    serializer_class = StaffSerializer

    def get_queryset(self):
        dept_name = self.kwargs['department_name']  # e.g., 'CSE'
        return Staff.objects.filter(department__name__iexact=dept_name)

class EventViewSet(viewsets.ModelViewSet):
    queryset = Event.objects.all().order_by('date')
    serializer_class = EventSerializer
    
    
class GalleryListView(APIView):
    def get(self, request):
        categories = GalleryCategory.objects.all()
        serializer = GalleryCategorySerializer(categories, many=True, context={'request': request})
        return Response(serializer.data)