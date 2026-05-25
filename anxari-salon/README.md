# ✂ ANXARI Salon Management System
### MERN Stack FYP Project — 

---

## 📁 Project Structure

```
anxari-salon/
│
├── server/                    ← Express.js Backend
│   ├── models/
│   │   └── Booking.js         ← Mongoose schema
│   ├── routes/
│   │   └── bookingRoutes.js   ← API endpoints
│   ├── index.js               ← Server entry point
│   ├── package.json
│   └── .env                   ← Environment variables
│
└── client/                    ← React.js Frontend
    ├── public/
    │   └── index.html         ← HTML with Bootstrap CDN
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Hero.js
    │   │   ├── Services.js
    │   │   ├── About.js
    │   │   ├── BookingForm.js
    │   │   └── Footer.js
    │   ├── pages/
    │   │   ├── Home.js        ← Main website page
    │   │   └── AdminPanel.js  ← Admin bookings panel
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── package.json
    └── .env
```

---

## ⚙️ Prerequisites

Make sure the following are installed on your computer:

- **Node.js** (v16 or above) → https://nodejs.org
- **MongoDB** (Community Server) → https://www.mongodb.com/try/download/community
- **npm** (comes with Node.js)

---

## 🛠️ Setup Instructions

### Step 1 — Clone or Download the Project

Place the project folder somewhere on your computer.

---

### Step 2 — Setup Backend (Server)

Open a terminal and navigate to the `server` folder:

```bash
cd anxari-salon/server
```

Install dependencies:

```bash
npm install
```
Start the backend server:

```bash
# For development (auto-restarts on file change)
npm run dev

# OR for regular start
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

---

### Step 3 — Setup Frontend (Client)

Open a **new terminal** and navigate to the `client` folder:

```bash
cd anxari-salon/client
```

Install dependencies:

```bash
npm install
```

The `.env` file in `client` folder should contain:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React app:

```bash
npm start
```

React will open automatically at:  
👉 **http://localhost:3000**

---

## 🔗 API Endpoints

All routes are prefixed with `/api/bookings`

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| GET    | `/api/bookings`      | Get all bookings         |
| GET    | `/api/bookings/:id`  | Get single booking by ID |
| POST   | `/api/bookings`      | Create new booking       |
| PUT    | `/api/bookings/:id`  | Update a booking         |
| DELETE | `/api/bookings/:id`  | Delete a booking         |

---

## 📋 Booking Schema (MongoDB)

```js
{
  name:    String (required),
  phone:   String (required),
  service: String (required),
  date:    String (required),
  time:    String (required),
  message: String (optional),
  status:  String (default: "Pending") // "Pending" | "Scheduled" | "Cancelled"
}
```

---

## 🌐 Pages

| Page        | URL              | Description                        |
|-------------|------------------|------------------------------------|
| Home        | `localhost:3000/`       | Salon website with booking form    |
| Admin Panel | `localhost:3000/admin`  | View, edit, delete, update bookings |

---

## 🧪 Test the API (Optional)

You can test the backend using **Postman** or **Thunder Client**.

**Create a booking:**
```
POST http://localhost:5000/api/bookings
Content-Type: application/json

{
  "name": "Ali Raza",
  "phone": "03001234567",
  "service": "Hair Cut",
  "date": "2024-12-20",
  "time": "02:00 PM",
  "message": "Please use scissors only"
}
```

---

## 💡 Tech Stack Summary

| Layer     | Technology       |
|-----------|-----------------|
| Frontend  | React.js         |
| Styling   | Bootstrap 5      |
| Backend   | Node.js + Express|
| Database  | MongoDB          |
| ODM       | Mongoose         |
| HTTP      | Axios            |
| Routing   | React Router v6  |

---

## 🚀 Run Commands Summary

```bash
# Backend
cd server
npm install
npm run dev

# Frontend (new terminal)
cd client
npm install
npm start
```

---