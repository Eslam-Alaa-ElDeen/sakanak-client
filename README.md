# SAKANAK frontend (React + TS + Vite + Tailwind)

```
cp .env.example .env     # VITE_API_URL = the backend url (default http://localhost:7000)
npm install
npm run dev              # http://localhost:3000  (the backend ALLOWED_ORIGINS must contain it)
```

Real backend: auth, user, property, favorite, booking, occupancy, notification.
Mock adapter (until the backend has it): reviews / tenant score.
The mock data lives in localStorage (keys `sk_mock_*`).

Structure: `app/` `components/{ui,layout,shared}` `features/*` `pages/*` (thin) `services/{api,endpoints,adapters}` `store/` `types/` `utils/` `hooks/` `localization/`.
