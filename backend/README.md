# AI Agency Backend

This Django backend powers the premium AI agency website with secure admin authentication, portfolio management, services, pricing, testimonials, blog, contact enquiries, and a dashboard summary API.

## Quick Start

1. Install dependencies
   - `pip install -r requirements.txt`
2. Apply database migrations
   - `python manage.py migrate`
3. Create a superuser
   - `python manage.py createsuperuser`
4. Run the development server
   - `python manage.py runserver`

## API Overview

- Auth: `/api/auth/login/`, `/api/auth/logout/`, `/api/auth/me/`, `/api/auth/password/change/`
- Portfolio: `/api/portfolio/projects/`, `/api/portfolio/categories/`
- Services: `/api/services/services/`
- Pricing: `/api/pricing/plans/`
- Testimonials: `/api/testimonials/testimonials/`
- Blog: `/api/blog/posts/`, `/api/blog/categories/`
- Contact: `/api/contact/enquiries/`
- Dashboard: `/api/dashboard/`
