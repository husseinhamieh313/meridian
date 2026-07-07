# Meridian Travel — Backend API

Express.js + MySQL REST API powering the Meridian Travel frontend.

---

## Stack

| Layer | Tool |
|---|---|
| Runtime | Node.js 18+ |
| Framework | Express 4 |
| Database | MySQL 8+ |
| Auth | JWT (jsonwebtoken) |
| Password hashing | bcryptjs |
| Security | helmet, cors, express-rate-limit |

---

## Quick start

### 1. Create the database

```sql
CREATE DATABASE meridian_travel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'meridian'@'localhost' IDENTIFIED BY 'strongpassword';
GRANT ALL PRIVILEGES ON meridian_travel.* TO 'meridian'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env with your DB credentials and a strong JWT_SECRET
```

### 3. Install dependencies and seed

```bash
npm install
npm run db:schema   # creates all tables
npm run db:seed     # inserts sample data
```

### 4. Start the server

```bash
npm run dev     # development (nodemon auto-restart)
npm start       # production
```

Server runs on **http://localhost:4000** by default.

---

## Seed credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@meridian.travel | password |
| User | renata@example.com | password |

---

## API reference

### Auth

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | — | Create account |
| POST | /api/auth/login | — | Returns JWT |
| GET | /api/auth/me | Bearer | Own profile |
| PUT | /api/auth/me | Bearer | Update profile |

### Destinations

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /api/destinations | — | List (filter: category, featured, search) |
| GET | /api/destinations/:id | — | Single destination |
| POST | /api/destinations | Admin | Create |
| PUT | /api/destinations/:id | Admin | Update |
| DELETE | /api/destinations/:id | Admin | Delete |

### Tours

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /api/tours | — | List (filter: category, destination, sort) |
| GET | /api/tours/:id | — | Full detail with images, schedules, reviews |
| POST | /api/tours | Admin | Create |
| PUT | /api/tours/:id | Admin | Update |
| DELETE | /api/tours/:id | Admin | Soft-delete |
| GET | /api/tours/:id/schedules | — | Upcoming departures |
| POST | /api/tours/:id/schedules | Admin | Add departure date |
| GET | /api/tours/:id/reviews | — | Approved reviews |
| POST | /api/tours/:id/reviews | Bearer | Submit review |

### Bookings

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/bookings | Bearer | Create booking |
| GET | /api/bookings | Bearer | Own bookings |
| GET | /api/bookings/:id | Bearer | Single booking |
| POST | /api/bookings/:id/cancel | Bearer | Cancel booking |

### Blog

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /api/blog | — | List posts (filter: category, search) |
| GET | /api/blog/:slug | — | Single post |

### Misc

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/contact | — | Submit contact form |
| POST | /api/newsletter | — | Subscribe |
| DELETE | /api/newsletter | — | Unsubscribe |
| GET | /api/wishlist | Bearer | Get wishlist |
| POST | /api/wishlist/:tourId | Bearer | Add to wishlist |
| DELETE | /api/wishlist/:tourId | Bearer | Remove from wishlist |

### Admin (all require Admin JWT)

| Method | Path | Description |
|---|---|---|
| GET | /api/admin/stats | Dashboard KPIs |
| GET | /api/admin/bookings | All bookings |
| PUT | /api/admin/bookings/:id | Update booking status |
| GET | /api/admin/reviews | Pending reviews |
| PUT | /api/admin/reviews/:id | Approve / reject |
| DELETE | /api/admin/reviews/:id | Delete |
| POST | /api/admin/blog | Create post |
| PUT | /api/admin/blog/:id | Update post |
| DELETE | /api/admin/blog/:id | Delete post |
| GET | /api/admin/contacts | Contact form submissions |
| PUT | /api/admin/contacts/:id | Mark read/replied |

---

## Connecting the frontend

In `meridian-travel/src/services/api.js` (created automatically):

```js
const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
```

Set `VITE_API_URL` in a `.env` file at the root of `meridian-travel/` for production deployments.
