# SkillConnect MVP

Skilled workers (electrician, plumber, mechanic, hairdresser, tutor) post their skills. Customers find them by skill + location and contact them on WhatsApp. No payments, no in-app chat.

**Stack:** NestJS + TypeScript, Prisma, Neon PostgreSQL, JWT + bcrypt (bcryptjs) | React + Vite + Tailwind + React Router

## 1. Database (Neon)
1. Create a project at https://neon.tech.
2. Copy the connection string (use the **direct**, non-pooled one so migrations work).

## 2. Backend
```bash
cd backend
npm install
cp .env.example .env          # then edit DATABASE_URL and JWT_SECRET
npx prisma migrate dev --name init
npm run start:dev             # http://localhost:3000
```

## 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env          # VITE_API_URL=http://localhost:3000
npm run dev                   # http://localhost:5173
```

## API
| Method | Route | Auth |
|---|---|---|
| POST | /auth/register `{name, phone, email, password, role}` | - |
| POST | /auth/login `{email, password}` -> `{access_token, user}` | - |
| GET | /users/me | JWT |
| POST | /skills | WORKER |
| GET | /skills?search=&area=&city=&category=&limit= | - |
| GET | /skills/:id | - |
| PUT | /skills/:id | owner |
| DELETE | /skills/:id | owner (or ADMIN) |
| POST | /skills/:id/reviews `{stars 1-5, comment}` | JWT |
| GET | /skills/:id/reviews | - |

## Notes
- Phone numbers are stored digits-only in international format (e.g. `27821234567`), which is what `https://wa.me/<phone>` requires.
- Register accepts `CUSTOMER` or `WORKER` only. To create an ADMIN, change a user's `role` in Neon or via `npx prisma studio`.
- One review per customer per skill; you cannot review your own skill.
- Production: `npm run build && npm run prisma:deploy && npm run start:prod` (backend), `npm run build` and serve `dist/` (frontend). Set `CORS_ORIGIN` to your frontend URL.
