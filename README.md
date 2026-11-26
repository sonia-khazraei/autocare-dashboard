[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://autocare-dashboard.sonia-khazraei.workers.
dev/)

# AutoCare Dashboard

AutoCare Dashboard is a **front-end demo application** for managing car
services.\
Users can add their cars, book repair or periodic services, manage
reservations, and view cost analytics over time.

It is a **Progressive Web App (PWA)**, so it can be installed on your
device and used **offline**, just like a native app.

This project is designed as a **portfolio showcase**, focusing on modern
React architecture, UI design, and realistic data handling without a
real backend.

---

## ✨ Features

- Add and manage user cars
- Book car services (repair or periodic maintenance)
- View and manage service reservations
- Dashboard overview with upcoming services
- Cost analytics with charts
- Discounted service pricing
- Mobile-friendly responsive design
- Installable PWA with offline support

---

## 🧱 Tech Stack

- React + TypeScript\
- Vite\
- TanStack Router\
- LocalStorage\
- Mantine Components\
- PWA (Service Worker + Web App Manifest)

---

## 🧭 Application Structure

- **Dashboard** -- Overview of services and costs\
- **My Cars** -- Manage user cars\
- **Book a Service** -- Create new reservations\
- **My Reservations** -- Manage existing bookings\
- **Cost Analytics** -- Cost charts and insights

---

## 🗂️ Data & Architecture

This project does **not** use a real backend.

- Initial data is loaded from static JSON files\
- LocalStorage is used for temporary CRUD operations\
- TanStack Query manages server state and caching

---

## 📊 Analytics

- Total cost summary\
- Monthly spending chart\
- Cost by service type\
- Filter by years and cars

---

## 📱 Responsive Design

- Sidebar navigation on desktop\
- Bottom tab bar on mobile and tablets
- Fully responsive layouts

---

## 📲 Progressive Web App (PWA)

AutoCare Dashboard can be installed on desktop and mobile devices and
keeps working without an internet connection.

- **Installable** -- Add the app to your home screen or desktop from
  your browser's install prompt
- **Offline support** -- App assets are cached by a service worker, and
  your data stays available through LocalStorage
- **App-like experience** -- Runs in its own standalone window with a
  custom icon and splash screen
- **Fast loading** -- Cached resources make repeat visits load quickly

---

## 🚀 Getting Started

```bash
pnpm install
pnpm dev
```

To test the PWA features (service worker and offline mode), run a
production build, since the service worker may not be active in
development:

```bash
pnpm build
pnpm preview
```

---

## 🎯 Project Focus

- Front-end architecture\
- UI/UX decisions\
- Component reusability\
- Modern React patterns\
- Offline-first, installable web experience

---

## 📝 Notes

This project was built as a **portfolio demo** to showcase front-end
development skills.
