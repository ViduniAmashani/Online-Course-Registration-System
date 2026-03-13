const express = require("express");
const router = express.Router();

// Hardcoded admin credentials
const ADMIN_EMAIL = "viduni2023@gmail.com";
const ADMIN_PASSWORD = "1234";

// POST: Admin login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    res.json({ success: true, message: "Login successful" });
  } else {
    res.status(401).json({ success: false, message: "Invalid email or password" });
  }
});

module.exports = router;
