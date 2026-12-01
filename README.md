# iCan — Youth Resource Center Gostivar

The website at **ican.mk** and its admin.

| Folder | What it is |
| --- | --- |
| `web/` | The website **and** the admin (`/admin`). React + TypeScript + Vite. See `web/README.md`. |
| `api/` | The backend: saves tickets and messages, and serves the content admins edit. Laravel 12 + MySQL. |
| `deploy/` | nginx config and the deploy script for the VPS. |

## Run it on your computer

Two terminals:

```bash
cd api && composer install && cp .env.example .env && php artisan key:generate
php artisan migrate --seed      # creates a local SQLite database with the starting content
php artisan ican:admin          # make yourself an admin (asks for email + password)
php artisan serve               # API on http://127.0.0.1:8000
```

```bash
cd web && npm install && npm run dev   # site on http://localhost:5173, admin on /admin
```

Vite forwards `/api` to the Laravel server, so both work together.

Run the API tests with `cd api && php artisan test`.

## What admins can do (`/admin`)

- **Event tickets**: everyone who signed up for the Intercultural Night, search, check people in at the door, download as Excel/CSV.
- **Messages**: what people sent through the Contact page.
- **Programs, Initiatives, FAQ**: add, edit, reorder, hide or delete. The website updates right away.
- **Contact & hours**: address, email, phone, social links and opening hours.
- **Admins & password**: add or remove admins, change your password.

## Deploy

```bash
SERVER=root@YOUR_SERVER_IP ./deploy/deploy.sh        # website + API
```

On the server: the website is in `/var/www/ican`, the API in `/var/www/ican-api` (its `.env` with the database password stays on the server only).

To add an admin or reset a password on the server:

```bash
ssh root@YOUR_SERVER_IP
cd /var/www/ican-api && php8.4 artisan ican:admin
```

## Emails

Guests who claim a ticket get a confirmation email with their ticket number. Until a mail service is set up in `api/.env` on the server (`MAIL_MAILER=…`), emails are not sent; sign-ups are still saved and visible in the admin.
