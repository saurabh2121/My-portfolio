# Minimalist Monochrome MERN Portfolio

A premium, slide-based portfolio website styled in high-contrast **black and white**. Built specifically for placement, internship, and academic applications.

---

## 🛠️ Tech Stack
* **Frontend**: React.js, Vite, Tailwind CSS (v4), Framer Motion, React Icons, React Router
* **Backend**: Node.js, Express.js
* **Database**: MongoDB Mongoose (with automated memory-fallback for offline testing)
* **API layer**: Axios client wrappers with session token management

---

## 📂 Project Structure
```bash
portfolio/
├── client/                     # React + Vite Frontend
│   ├── src/
│   │   ├── assets/             # Copied engineer avatar
│   │   ├── components/         # Common Layout, Navbar, Footer
│   │   ├── pages/              # Individual section slides & Admin dashboard
│   │   └── services/           # Axios API connectors with local fallbacks
│   └── package.json
│
├── server/                     # Express Node.js Backend
│   ├── controllers/            # Logic (projects, blogs, skills, analytics, contacts)
│   ├── models/                 # Mongoose database schemas
│   ├── routes/                 # Express API endpoints
│   ├── scripts/                # Database seed script
│   └── package.json
```

---

## ⚡ Quick Start Instructions

To run this application locally, you can start the server and the client together.

### 1. Database Seeding (Optional)
If you have a local MongoDB instance running on `mongodb://localhost:27017` or configured in `server/.env`, seed initial portfolios data:
```bash
cd server
npm run seed
```
*Note: If no database is online, both server and client automatically trigger an **Offline Mock Database Fallback**, allowing you to test full features (including the admin dashboard) without any database running!*

### 2. Start Backend Server
```bash
cd server
npm run dev
```
The server will boot on `http://localhost:5000`.

### 3. Start Frontend Client
In a new terminal window:
```bash
cd client
npm run dev
```
The application will launch on `http://localhost:5173`.

---

## 🔒 Administrator Credentials (Dashboard Access)
Navigate to `/admin` or `/admin/login` on the client.
* **Control Email**: `admin@saurabh.com`
* **Access Password**: `admin123`

You can perform full CRUD updates (Add/Edit/Delete) on Skills, Projects, and Blogs, as well as view visitor messages and see graphs of site traffic directly from the dashboard panel.
