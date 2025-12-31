require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const passport = require("passport");
const session = require("express-session");

const keys = require("./config/keys");
const passportConfig = require("./config/passport");
require("./config/jwtConfig"); // JWT strategy for protected routes

// Import routes
const loginRoute = require("./routes/login");
const registerRoute = require("./routes/register");
const routeSelectionRoute = require("./routes/routeSelection");
const loggedInUserRoute = require("./routes/loggedInUser");

const app = express();

// MongoDB Connection
console.log("Attempting to connect to MongoDB...");
mongoose
  .connect(keys.MongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB Connected Successfully!");
    console.log("Database: " + keys.MongoURI.split("/").pop().split("?")[0]);
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Error:");
    console.log("Error Details:", err.message);
    console.log("\nTroubleshooting:");
    console.log("1. Check internet connection");
    console.log("2. Verify MongoDB Atlas cluster is running");
    console.log("3. Check IP whitelist in MongoDB Atlas");
    console.log("4. Verify credentials in backend/config/keys.js");
  });

// MongoDB Connection Events
mongoose.connection.on("connected", () => {
  console.log("Mongoose connected to MongoDB");
});

mongoose.connection.on("error", (err) => {
  console.log("Mongoose connection error:", err);
});

mongoose.connection.on("disconnected", () => {
  console.log("Mongoose disconnected from MongoDB");
});

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(morgan("dev"));

// Passport middleware
app.use(
  session({
    secret: "top_secret",
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/login", loginRoute);
app.use("/register", registerRoute);
app.use("/routeSelection", routeSelectionRoute);
app.use("/loggedInUser", loggedInUserRoute);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(500)
    .json({ message: "Something went wrong!", error: err.message });
});

module.exports = app;
