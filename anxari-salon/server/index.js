// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const bookingRoutes = require("./routes/bookingRoutes");

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/bookings", bookingRoutes);

// // Root route
// app.get("/", (req, res) => {
//   res.json({ message: "ANXARI Salon API is running!" });
// });

// // Connect to MongoDB
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ Connected to MongoDB");
//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on http://localhost:${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err.message);
//   });


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const bookingRoutes = require("./routes/bookingRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

const PORT = process.env.PORT || 5000;


// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());
app.use(express.json());


// ===============================
// ROUTES
// ===============================

app.use("/api/bookings", bookingRoutes);

app.use("/api/auth", authRoutes);


// ===============================
// ROOT ROUTE
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "ANXARI Salon API is running!",
  });
});


// ===============================
// MONGODB CONNECTION
// ===============================

mongoose
  .connect(process.env.MONGO_URI)

  .then(() => {

    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {

      console.log(
        `🚀 Server running on http://localhost:${PORT}`
      );
    });
  })

  .catch((err) => {

    console.error(
      "❌ MongoDB connection error:",
      err.message
    );
  });