# CampusConnect - Smart College Management System

![CampusConnect](/frontend/public/vite.svg) 
> *A futuristic, glassmorphic, full-stack college management system.*

Built as a **Final Year Diploma Project**, CampusConnect unifies core college operations — attendance, academics, fees, and communication — into one intelligent, real-time platform.

## 🌟 Key Features

1. **Futuristic Design System**
   - High-end glassmorphic UI panels with neon glows (`cyan`, `violet`, `neon-green`).
   - Smooth page transitions and micro-interactions powered by `Framer Motion`.
   - Advanced data visualizations (rings, area charts, bar charts) via `Recharts`.
2. **Role-Based Workflows**
   - **Student:** View attendance, grades, pay fees, submit assignments, apply for leave.
   - **Faculty:** Mark attendance, create assignments, manage leaves.
   - **Admin:** View system-wide analytics, manage all users.
3. **Comprehensive Modules**
   - Smart Dashboard with KPIs
   - Attendance (View + Mark)
   - Timetable & Courses
   - Assignments & Grades
   - Real-time simulated Messaging & Announcements

## 🚀 Tech Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS (v4), Framer Motion, Zustand (State), React Router.
- **Backend (Prepared):** Node.js, Express, Prisma ORM, SQLite. *(Note: Backend is structured but the frontend is designed to run completely standalone with rich mocked data for immediate presentation purposes).*

## 🛠️ How to Run

Because this project is heavily frontend-focused for visual impact, it is pre-configured with a rich mock data layer so it can be demonstrated immediately without needing to set up databases.

### 1. Install Dependencies
```bash
cd frontend
npm install
```
*(If you encounter network errors like `ECONNRESET`, use `npm install --legacy-peer-deps` or ensure your network proxy allows npm registry access).*

### 2. Start the Development Server
```bash
npm run dev
```

### 3. Open in Browser
Visit `http://localhost:5173` to view the animated landing page.

---

## 🔑 Demo Credentials

Click "Launch App" or navigate to `/login` to use the app. You can use the "Auto-fill credentials" button, or manually enter:

| Role | Email | Password |
|------|-------|----------|
| **Student** | `student@campus.edu` | `student123` |
| **Faculty** | `faculty@campus.edu` | `faculty123` |
| **Admin** | `admin@campus.edu` | `admin123` |

## 📁 Project Structure

```text
CampusConnect/
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI (Buttons, Cards, Badges, Layout)
│   │   ├── lib/             # API configuration and rich Mock Data
│   │   ├── pages/           # All application routes/screens
│   │   ├── store/           # Zustand state management
│   │   ├── types/           # Global TypeScript interfaces
│   │   ├── App.tsx          # Router config
│   │   └── index.css        # Core futuristic design system (glassmorphism)
│   └── package.json
└── backend/
    ├── prisma/              # Database schema
    ├── index.js             # Express entry point
    └── package.json
```

## 🎨 Design Philosophy

CampusConnect abandons standard, boring dashboard templates. It is designed to feel like a **sci-fi command center**. 
- Deep space background (`#0a0e17`)
- Translucent backdrop filters (`backdrop-blur: 16px`)
- Strategic neon accents
- Space Grotesk typography for headings.

---
*Created for Final Year Diploma Project Assessment, 2025.*
