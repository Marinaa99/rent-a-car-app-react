# Rent a Car – Admin & Client App (React)

A rent-a-car management app built with **React** as my final project at **Amplitudo Academy** (2023).
After completing the academy, I was offered a frontend developer position at Amplitudo.

**Live demo:** https://rent-a-car-app-react.vercel.app

| Role   | Email             | Password  |
|--------|-------------------|-----------|
| Admin  | admin@demo.com    | demo1234  |
| Client | client@demo.com   | demo1234  |

> The app originally used the academy's REST API, which is no longer online.
> The live demo runs in **demo mode**: requests are answered in the browser with sample data,
> and your changes are saved in your browser's local storage.

## Features

**Admin**
- Login with role-based routing (admin / client)
- Vehicles: list, search, add, edit, delete
- Clients: list, search, add, edit, delete (with country select)
- Reservations: list with date range filter, details, edit, delete
- New reservation: pick a vehicle, client, pickup and drop-off city and dates; total price is calculated from the daily rate
- English / Montenegrin language switch

**Client**
- Current, upcoming and past reservations

## Tech stack

React 18, Vite, React Router, React Query, React Hook Form + Yup, Ant Design, Axios, i18next, Sass (CSS Modules)

## Run locally

```bash
npm install
npm run dev
```

Demo mode is on by default. To use a real API instead:

```bash
VITE_DEMO_MODE=false VITE_API_URL=https://your-api.example.com/api/ npm run dev
```
