from django.db import models


class Testimonial(models.Model):
    client_name = models.CharField(max_length=220)
    company = models.CharField(max_length=220, blank=True)
    country = models.CharField(max_length=120, blank=True)
    photo = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    rating = models.PositiveIntegerField(default=5)
    review = models.TextField()
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ('display_order', 'client_name')

    def __str__(self):
        return self.client_name
