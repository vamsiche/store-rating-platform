# Store Rating Platform

A full-stack application for viewing, managing, and rating stores. Features role-based access for Users, Store Owners, and Administrators.

## 🚀 Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** NestJS, Prisma ORM, TypeScript
- **Database:** Configurable via Prisma (PostgreSQL / MySQL / SQLite)

## 📋 Prerequisites

Make sure you have the following installed on your local machine:

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- A running instance of your preferred relational database (e.g., PostgreSQL, MySQL)

---

## 🛠️ Installation & Setup

### 1. Backend Setup

The backend is a NestJS application that uses Prisma to interact with the database.

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install
```

**Environment Variables:**

The `.env` file is intentionally omitted from version control. Create a `.env` file in the `backend` directory (copy from `.env.example` if available):

```env
# backend/.env
DATABASE_URL="postgresql://postgres:password@localhost:5432/store_ratings_db?schema=public"
JWT_SECRET="your_super_secret_jwt_signature_key"
```

**Database Setup:**

```bash
# Generate the Prisma Client
npx prisma generate

# Apply the schema to your database (creates tables)
npx prisma db push
# If you're tracking migration files, use this instead:
# npx prisma migrate dev
```

**Start the Backend Server:**

```bash
npm run start:dev
```

The API will be running at `http://localhost:3000`.

---

### 2. Frontend Setup

Open a **new** terminal tab/window so the backend keeps running in the background.

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

**Environment Variables (optional but recommended):**

```env
# frontend/.env
VITE_API_URL="http://localhost:3000"
```

**Start the Frontend Server:**

```bash
npm run dev
```

The app will be running at `http://localhost:5173`.

---

## 📁 Project Structure

```text
store-rating-platform/
├── backend/                # NestJS application API
│   ├── prisma/             # Prisma schema (schema.prisma)
│   ├── src/
│   │   ├── auth/           # JWT authentication, login, register
│   │   ├── users/          # User management logic
│   │   ├── stores/         # Store listing and management
│   │   ├── ratings/        # Review and rating logic
│   │   └── dashboard/      # Admin and Owner statistics
│   └── test/               # End-to-end tests
│
└── frontend/                # React SPA client
    ├── public/             # Static assets (favicons, etc.)
    └── src/
        ├── components/     # Reusable UI elements (Layout, Navbar, etc.)
        ├── pages/          # View components categorized by role
        │   ├── admin/      # Admin Dashboard, User/Store lists
        │   ├── owner/      # Owner Dashboard, Ratings received
        │   ├── user/       # Public Store Listings, User Profile
        │   └── auth/       # Login, Register, Password changes
        ├── services/       # Axios/fetch calls to the backend API
        └── store/          # Global state management (Zustand/Redux/Context)
```

---

## 🔑 Roles & Access

| Role | Capabilities |
|---|---|
| **Admin** | Manage users and stores, view platform-wide statistics |
| **Store Owner** | View ratings received for their store(s), see owner dashboard stats |
| **User** | Browse stores, submit and update ratings, manage their own profile |

---
