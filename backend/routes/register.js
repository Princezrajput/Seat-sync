var express = require("express");
var router = express.Router();
var User = require("../models/User");
var bcrypt = require("bcrypt");
var moment = require("moment");
var bodyParser = require("body-parser");

router.get("/", (req, res) => {
  res.send("Register Here");
});

//Body-Parser
var jsonParser = bodyParser.json();

router.post("/", jsonParser, async (req, res) => {
  try {
    // Email ko lowercase mein convert karein
    const normalizedEmail = req.body.email
      ? req.body.email.toLowerCase().trim()
      : "";

    // Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }

    //Hash Password
    const hashPassword = await bcrypt.hash(req.body.password, 10);

    let user = {
      name: req.body.name,
      email: normalizedEmail,
      password: hashPassword,
      mobile: req.body.mobile,
      gender: req.body.gender,
      dob: moment(req.body.dob).format("YYYY-MM-DD"),
    };

    let newUser = new User(user);

    // Use async/await instead of callback
    const result = await newUser.save();
    console.log(`User registered successfully: ${result.email}`);
    res.status(201).json({
      message: "User created successfully",
      user: {
        _id: result._id,
        name: result.name,
        email: result.email,
      },
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(400).json({
      message: "Error creating user",
      error: err.message,
    });
  }
});
module.exports = router;
