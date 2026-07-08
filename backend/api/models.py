from django.db import models

class Service(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    icon_name = models.CharField(max_length=50, help_text="Lucide icon component name (e.g., 'MessageSquare')")
    color_gradient = models.CharField(max_length=100, help_text="Tailwind gradient classes (e.g., 'from-blue-500 to-cyan-400')")
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class PortfolioCategory(models.Model):
    name = models.CharField(max_length=50)

    class Meta:
        verbose_name_plural = "Portfolio Categories"

    def __str__(self):
        return self.name


class PortfolioProject(models.Model):
    title = models.CharField(max_length=200)
    category = models.ForeignKey(PortfolioCategory, on_delete=models.CASCADE, related_name='projects')
    description = models.TextField()
    technologies = models.CharField(max_length=200, help_text="Comma separated list (e.g., 'React, Python, AWS')")
    icon_name = models.CharField(max_length=50, help_text="Lucide icon name (e.g., 'Bot')")
    gradient = models.CharField(max_length=100, help_text="Tailwind gradient (e.g., 'from-blue-600 to-indigo-600')")
    live_url = models.URLField(blank=True, null=True)
    github_url = models.URLField(blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class PricingPlan(models.Model):
    name = models.CharField(max_length=100)
    price = models.CharField(max_length=50, help_text="E.g., '$5,000' or 'Custom'")
    description = models.TextField()
    features = models.TextField(help_text="One feature per line")
    is_highlighted = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name

    def get_features_list(self):
        return [f.strip() for f in self.features.split('\n') if f.strip()]


class Testimonial(models.Model):
    name = models.CharField(max_length=100)
    company = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    rating = models.IntegerField(default=5)
    review = models.TextField()
    avatar_initials = models.CharField(max_length=5)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.name} - {self.company}"


class FAQ(models.Model):
    question = models.CharField(max_length=255)
    answer = models.TextField()
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']
        verbose_name_plural = "FAQs"

    def __str__(self):
        return self.question


class ContactLead(models.Model):
    PROJECT_TYPE_CHOICES = [
        ('ai', 'AI/ML Model'),
        ('web', 'Web Platform'),
        ('mobile', 'Mobile App'),
        ('other', 'Other'),
    ]
    BUDGET_CHOICES = [
        ('10k-50k', '$10k - $50k'),
        ('50k-100k', '$50k - $100k'),
        ('100k+', '$100k+'),
    ]

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField()
    company = models.CharField(max_length=150, blank=True)
    budget = models.CharField(max_length=50, choices=BUDGET_CHOICES, blank=True)
    project_type = models.CharField(max_length=50, choices=PROJECT_TYPE_CHOICES, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.email})"


class BlogPost(models.Model):
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField()
    content = models.TextField()
    author = models.CharField(max_length=100)
    published_date = models.DateField(auto_now_add=True)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ['-published_date']

    def __str__(self):
        return self.title
