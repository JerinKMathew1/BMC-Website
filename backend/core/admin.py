from django.contrib import admin
from .models import Department, Staff,Event,GalleryCategory, GalleryImage

admin.site.register(Department)
admin.site.register(Staff)

admin.site.register(Event)

class GalleryImageInline(admin.TabularInline):
    model = GalleryImage
    extra = 1

@admin.register(GalleryCategory)
class GalleryCategoryAdmin(admin.ModelAdmin):
    list_display = ('title', 'category_id')
    inlines = [GalleryImageInline]

