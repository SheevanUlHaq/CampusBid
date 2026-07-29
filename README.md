# CampusBid

A student-only marketplace and auction platform built for MANIT Bhopal — replacing scattered WhatsApp groups with one centralized place to buy, sell, and auction second-hand items on campus.

**Live app:** https://campusbid-client.vercel.app

> Note: the backend is hosted on Render's free tier, which spins down after 15 minutes of inactivity. The first request after idle time may take 30–50 seconds to respond while it wakes up.

---

## Features

- **Authentication** — JWT-based auth restricted to MANIT college email addresses (`@manit.ac.in` / `@stu.manit.ac.in`)
- **Marketplace** — browse, search, and filter listings by category, hostel, listing type, and condition
- **Listings** — create, edit, delete listings with multi-image upload (Cloudinary); fixed-price or auction
- **Auctions** — race-condition-safe bid placement, live countdown timer, bid history, automatic auction closing on view
- **Dashboard** — My Listings, Active Auctions, Won Auctions, Purchased Items in one tabbed view
- **Chat** — text messaging unlocked between buyer and seller once a transaction completes (polling-based)
- **Reports** — flag listings for fake/spam/wrong images/fraud
- **Admin panel** — view users, ban/unban, review reports, delete listings

## Tech Stack

**Frontend:** React 19, Vite, React Router DOM v7, Tailwind CSS v4, Axios, lucide-react
**Backend:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs, Cloudinary, Multer
**Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## Project Structure

```
campusbid/
├── client/                    # React + Vite frontend
│   └── src/
│       ├── components/        # Reusable UI (Button, Input, Card, Badge...) + feature components
│       ├── pages/              # Route-level views
│       ├── layouts/            # MainLayout (navbar + footer)
│       ├── routes/             # ProtectedRoute, AdminRoute
│       ├── context/            # AuthContext
│       ├── services/           # Axios API calls, grouped by resource
│       └── utils/               # Shared constants
│
└── server/                    # Express backend
    └── src/
        ├── config/             # MongoDB + Cloudinary connection setup
        ├── controllers/        # Business logic per resource
        ├── middleware/         # Auth (JWT), error handling, file upload
        ├── models/             # Mongoose schemas
        ├── routes/             # Express routers
        └── utils/               # asyncHandler, token generation, image upload, auction closing
```

## Architecture Notes

- **Single `Listing` model** for both fixed-price and auction items (`listingType` enum), instead of separate collections — avoids duplicated fields and keeps "browse everything" queries simple.
- **Bids in a separate collection**, not embedded in `Listing` — avoids MongoDB's 16MB document cap and supports proper bid history pagination.
- **Atomic bid placement** via a single `findOneAndUpdate` with the validity check built into the query filter, not a separate read-then-write — prevents two simultaneous bids from causing a lost update.
- **Lazy auction closing** — expired auctions are closed the next time any request touches them (browse, view, bid), rather than a background cron job.
- **Chat via polling**, not Socket.io — messages refresh every 4 seconds. Real-time WebSockets are a planned future enhancement.

## Running Locally

**Prerequisites:** Node.js 18+, a MongoDB Atlas cluster, a Cloudinary account.

```bash
git clone https://github.com/<your-username>/campusbid.git
cd campusbid

# Backend
cd server
npm install
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET, Cloudinary keys
npm run dev             # runs on localhost:5000

# Frontend (separate terminal)
cd client
npm install
npm run dev             # runs on localhost:5173
```

### Environment Variables

**`server/.env`**

```
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

**`client/.env`**

```
VITE_API_URL=http://localhost:5000/api
```

## Roadmap

- Real-time chat via Socket.io
- Push notifications
- Razorpay integration for payments
- Google OAuth login

## License

Built as a student project for MANIT Bhopal. Not affiliated with the institute administration.
