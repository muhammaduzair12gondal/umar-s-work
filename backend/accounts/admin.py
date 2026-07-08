from django.contrib import admin

from .models import LoginAttempt, LoginActivity


@admin.register(LoginAttempt)
class LoginAttemptAdmin(admin.ModelAdmin):
	list_display = ('username', 'ip_address', 'attempts', 'last_attempt')
	search_fields = ('username', 'ip_address')


@admin.register(LoginActivity)
class LoginActivityAdmin(admin.ModelAdmin):
	list_display = ('username', 'user', 'success', 'action', 'ip_address', 'timestamp')
	search_fields = ('username', 'user__username', 'ip_address')
	list_filter = ('success', 'action')
