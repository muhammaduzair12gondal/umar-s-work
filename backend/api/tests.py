from django.test import TestCase
from django.contrib.auth import get_user_model


class AuthApiTests(TestCase):
    def test_admin_user_can_be_created(self):
        User = get_user_model()
        user = User.objects.create_superuser('admin', 'admin@example.com', 'secret123')
        self.assertTrue(user.is_superuser)
        self.assertTrue(user.is_staff)
