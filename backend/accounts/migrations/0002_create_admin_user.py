from django.db import migrations


def create_admin(apps, schema_editor):
    from django.contrib.auth import get_user_model
    User = get_user_model()
    username = 'admin'
    password = '123'
    if not User.objects.filter(username=username).exists():
        User.objects.create_superuser(username=username, email='admin@example.com', password=password)


def reverse_func(apps, schema_editor):
    from django.contrib.auth import get_user_model
    User = get_user_model()
    User.objects.filter(username='admin').delete()


class Migration(migrations.Migration):

    dependencies = [
        ('accounts', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(create_admin, reverse_func),
    ]
