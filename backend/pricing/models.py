from django.db import models


class PricingPlan(models.Model):
    name = models.CharField(max_length=220)
    monthly_price = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    features = models.TextField(help_text='One feature per line')
    featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ('featured', 'monthly_price')

    def __str__(self):
        return self.name
