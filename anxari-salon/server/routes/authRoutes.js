const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();


// =======================================
// ADMIN LOGIN
// =======================================

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    // CHECK EMAIL
    if (email !== process.env.ADMIN_EMAIL) {

      return res.status(401).json({
        success: false,
        message: "Invalid Email",
      });
    }

    // HASHED PASSWORD
    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    // CHECK PASSWORD
    const isMatch = await bcrypt.compare(
      password,
      hashedPassword
    );

    if (!isMatch) {

      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    // CREATE TOKEN
    const token = jwt.sign(
      {
        email: process.env.ADMIN_EMAIL,
        role: "admin",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
    });

  } catch (error) {

  console.log("LOGIN ERROR =>", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
});

module.exports = router;