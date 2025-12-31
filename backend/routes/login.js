const express = require("express");
const passport = require("passport");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
var bcrypt = require("bcrypt");

const router = express.Router();

router.post("/", async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    // Email ko lowercase mein convert karein for case-insensitive search
    const normalizedEmail = email.toLowerCase().trim();

    // User ko find karein using async/await
    const doc = await User.findOne({ email: normalizedEmail });

    if (!doc) {
      console.log(`User not found for email: ${normalizedEmail}`);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Password compare karein
    const isPasswordValid = await bcrypt.compare(password, doc.password);

    if (!isPasswordValid) {
      console.log(`Invalid password for email: ${normalizedEmail}`);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Token generate karein
    const token = jwt.sign(
      {
        user: {
          _id: doc._id,
          name: doc.name,
          email: doc.email,
        },
      },
      "top_secret"
    );

    console.log(`Login successful for user: ${doc.email}`);
    res.status(200).json({ token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Server error during login",
      error: error.message,
    });
  }
});

module.exports = router;
