from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone


class LoginAttempt(models.Model):
    username = models.CharField(max_length=150, blank=True)
    ip_address = models.GenericIPAddressField(blank=True, null=True)
    attempts = models.PositiveIntegerField(default=0)
    last_attempt = models.DateTimeField(auto_now=True)

    def reset(self):
        self.attempts = 0
        self.save(update_fields=['attempts', 'last_attempt'])

    def __str__(self):
        return f"{self.username or 'unknown'}@{self.ip_address} ({self.attempts})"


class LoginActivity(models.Model):
    user = models.ForeignKey(get_user_model(), on_delete=models.SET_NULL, null=True, blank=True)
    username = models.CharField(max_length=150, blank=True)
    ip_address = models.GenericIPAddressField(blank=True, null=True)
    user_agent = models.CharField(max_length=512, blank=True)
    success = models.BooleanField(default=False)
    timestamp = models.DateTimeField(default=timezone.now)
    action = models.CharField(max_length=50, default='login')

    class Meta:
        ordering = ('-timestamp',)

    def __str__(self):
        return f"{self.username} - {'OK' if self.success else 'FAIL'} @ {self.timestamp}"
from django.db import models

# Create your models here.
