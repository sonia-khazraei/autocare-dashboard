# AutoCare Dashboard

AutoCare Dashboard is a **front-end demo application** for managing car
services.\
Users can add their cars, book repair or periodic services, manage
reservations, and view cost analytics over time.

This project is designed as a **portfolio showcase**, focusing on modern
React architecture, UI design, and realistic data handling without a
real backend.

------------------------------------------------------------------------

## ✨ Features

-   Add and manage user cars
-   Book car services (repair or periodic maintenance)
-   View and manage service reservations
-   Dashboard overview with upcoming services
-   Cost analytics with charts
-   Discounted service pricing
-   Mobile-friendly responsive design
-   Reusable UI components documented in Storybook

------------------------------------------------------------------------

## 🧱 Tech Stack

-   React + TypeScript\
-   Vite\
-   React Router v6\
-   TanStack Query\
-   MSW (Mock Service Worker)\
-   LocalStorage\
-   Mantine Components\
-   Storybook\

------------------------------------------------------------------------

## 🧭 Application Structure

-   **Dashboard** -- Overview of services and costs\
-   **My Cars** -- Manage user cars\
-   **Book a Service** -- Create new reservations\
-   **My Reservations** -- Manage existing bookings\
-   **Cost Analytics** -- Cost charts and insights

------------------------------------------------------------------------

## 🗂️ Data & Architecture

This project does **not** use a real backend.

-   Initial data is loaded from static JSON files\
-   MSW simulates API endpoints\
-   LocalStorage is used for temporary CRUD operations\
-   TanStack Query manages server state and caching

------------------------------------------------------------------------

## 📊 Analytics

-   Total cost summary\
-   Monthly spending chart\
-   Cost by service type\
-   Toggle between **This Year** and **All Time**

------------------------------------------------------------------------

## 📱 Responsive Design

-   Sidebar navigation on desktop\
-   Bottom tab bar on mobile\
-   Fully responsive layouts

------------------------------------------------------------------------

## 📘 Storybook

Storybook is used to document reusable UI components and demonstrate
loading, empty, and error states using MSW.

------------------------------------------------------------------------

## 🚀 Getting Started

``` bash
npm install
npm run dev
```

Run Storybook:

``` bash
npm run storybook
```

------------------------------------------------------------------------

## 🎯 Project Focus

-   Front-end architecture\
-   UI/UX decisions\
-   Component reusability\
-   Modern React patterns

------------------------------------------------------------------------

## 📝 Notes

This project was built as a **portfolio demo** to showcase front-end
development skills.
