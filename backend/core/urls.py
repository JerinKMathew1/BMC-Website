# urls.py

from django.urls import path,include
from rest_framework.routers import DefaultRouter
from .views import StaffByDepartmentView,EventViewSet,GalleryListView

router = DefaultRouter()
router.register(r'events', EventViewSet, basename='event')


urlpatterns = [
    path('api/staff/<str:department_name>/', StaffByDepartmentView.as_view(), name='staff-by-department'),
    path('api/', include(router.urls)),
    path('api/gallery/', GalleryListView.as_view(), name='gallery-list'),

]
