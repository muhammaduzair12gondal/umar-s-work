# Admin Dashboard (AI Agency)

This is a separate React + Vite admin dashboard for managing the AI Agency site.

Quick start:

```
cd admin-dashboard
npm install
npm run dev
```

Dev server runs at http://localhost:5174

Notes:
- The dashboard expects the Django backend at `http://127.0.0.1:8000` with the API root `/api/`.
- JWT login is at `/api/auth/login/` and the access token is stored in `localStorage.admin_token`.
