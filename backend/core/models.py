from django.db import models

# Create your models here.

class Department(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Staff(models.Model):
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='staff')
    name = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    photo = models.ImageField(upload_to='staff_photos/')

    def __str__(self):
        return self.name
    
    
class Event(models.Model):
    title = models.CharField(max_length=255)
    image = models.ImageField(upload_to='events/')
    time = models.TimeField()
    location = models.CharField(max_length=255)
    date = models.DateField()

    def __str__(self):
        return self.title

class GalleryCategory(models.Model):
    category_id = models.SlugField(unique=True)  # example: foundation-2014
    title = models.CharField(max_length=255)
    thumbnail = models.ImageField(upload_to='gallery/thumbnails/')

    def __str__(self):
        return self.title


class GalleryImage(models.Model):
    category = models.ForeignKey(GalleryCategory, related_name='images', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='gallery/images/')

    def __str__(self):
        return f"{self.category.title} Image"