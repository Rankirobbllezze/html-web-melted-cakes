MeltedCakes - Minimal backend for admin auth and notifications

Requirements
- Node.js 16+ (or compatible)

Install & Run

```powershell
cd server
npm install
npm start
```

Environment variables (optional)
- `PORT` - default 3000
- `JWT_SECRET` - secret string for signing tokens (default in code)
- `ADMIN_PASSWORD` - initial admin password (default `admin123`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` - SMTP settings for email notifications
- `NOTIFY_EMAIL` - recipient email for notifications

Endpoints
- `POST /admin/login` { password } -> { token }
- `POST /admin/change-password` (Authorization: Bearer <token>) { newPassword }
- `POST /notify` { type, payload } -> used by frontend when webhook URL points here

Notes
- This is a minimal example for local use. For production, secure storage of passwords and HTTPS are required.
