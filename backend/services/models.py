from django.db import models


class Service(models.Model):
    title = models.CharField(max_length=220)
    description = models.TextField()
    icon = models.ImageField(upload_to='services/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ('order', 'title')
        indexes = [models.Index(fields=['is_active', 'order'])]

    def __str__(self):
        return self.title
