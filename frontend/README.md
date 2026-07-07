# Meridian Travel — Frontend

A premium travel agency website built with **React + Vite + Tailwind CSS**.

## Stack

| Layer | Tool |
|---|---|
| Framework | React 18 |
| Bundler | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 6 |
| Icons | Lucide React |
| Fonts | Fraunces (serif) · Archivo (body) · JetBrains Mono |

---

## Project structure

```
meridian-travel/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx          ← Vite entry point
    ├── App.jsx           ← Router + layout shell
    ├── index.css         ← Tailwind directives + global styles
    │
    ├── data/             ← Static sample data (replace with API calls)
    │   ├── destinations.js
    │   ├── tours.js
    │   ├── testimonials.js
    │   ├── blogPosts.js
    │   ├── team.js
    │   ├── offices.js
    │   ├── faqs.js
    │   └── stats.js
    │
    ├── utils/
    │   └── helpers.js    ← usd(), img(), bookingReference()
    │
    ├── components/       ← Reusable UI atoms & molecules
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── Eyebrow.jsx
    │   ├── SectionHeading.jsx
    │   ├── Buttons.jsx   ← PrimaryButton, GhostButton
    │   ├── Breadcrumb.jsx
    │   ├── StarRow.jsx
    │   ├── CategoryIcon.jsx
    │   ├── StatCounter.jsx
    │   ├── TicketDivider.jsx
    │   ├── Barcode.jsx
    │   ├── FilterPanel.jsx
    │   ├── ScrollToTop.jsx
    │   ├── DestinationCard.jsx
    │   ├── TourCard.jsx
    │   ├── TestimonialCard.jsx
    │   └── BlogCard.jsx
    │
    └── pages/            ← One file per route
        ├── Home.jsx
        ├── Destinations.jsx
        ├── Tours.jsx
        ├── TourDetail.jsx
        ├── Booking.jsx
        ├── About.jsx
        ├── Blog.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

---

## Get started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens at http://localhost:5173)
npm run dev

# 3. Build for production
npm run build
```

---

## Pages & routes

| Route | Page |
|---|---|
| `/` | Home |
| `/destinations` | Destinations listing with filters |
| `/tours` | Tours listing with filters + sort |
| `/tours/:tourId` | Tour detail — gallery, tabs, sticky booking card |
| `/booking/:tourId` | Booking form → confirmation ticket |
| `/about` | Company story, team, stats |
| `/blog` | Journal — category filter + pagination |
| `/contact` | Contact form, offices, FAQ accordion |
| `*` | 404 page |

---

## Connecting a backend

All data currently lives in `src/data/*.js`. Once the Express/MySQL backend is ready:

1. Install Axios: `npm install axios`
2. Create `src/services/api.js` with an Axios instance pointing at your backend URL
3. Replace the static imports in each page with `useEffect` + `axios.get()` calls
4. Add a `src/context/AuthContext.jsx` for JWT storage and protected routes

---

## Notes

- Images are served from [picsum.photos](https://picsum.photos) using deterministic seeds — swap in real CDN URLs once assets are ready.
- The booking confirmation and contact form simulate success client-side only.
- Dark mode, multi-language, and currency switching are planned future additions.
