from django.db import models


class ContactInquiry(models.Model):
    name = models.CharField(max_length=220)
    email = models.EmailField()
    company = models.CharField(max_length=220, blank=True)
    budget = models.CharField(max_length=120, blank=True)
    project_type = models.CharField(max_length=120, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ('-created_at',)

    def __str__(self):
        return f'{self.name} - {self.email}'
