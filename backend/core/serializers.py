# serializers.py

from rest_framework import serializers
from .models import Staff,Event,GalleryImage,GalleryCategory

class StaffSerializer(serializers.ModelSerializer):
    department = serializers.StringRelatedField()  # returns the name of department

    class Meta:
        model = Staff
        fields = ['id', 'name', 'designation', 'photo', 'department']
        

class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = '__all__'



class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = ['image']

class GalleryCategorySerializer(serializers.ModelSerializer):
    images = GalleryImageSerializer(many=True, read_only=True)

    class Meta:
        model = GalleryCategory
        fields = ['category_id', 'title', 'thumbnail', 'images']