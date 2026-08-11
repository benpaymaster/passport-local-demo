const express = require("express");
const session = require("express-session");

// Checkpoint 1: Import the passport library
const passport = require("passport");

// Checkpoint 2: Import the passport-local library with its Strategy module
const LocalStrategy = require("passport-local").Strategy;

const app = express();

// Middleware setup for parsing requests
app.use(express.urlencoded({ extended: false }));

// Session configuration required for persistent login sessions
app.use(
  session({
    secret: "YOUR_SUPER_SECRET_KEY",
    resave: false,
    saveUninitialized: false,
  })
);

// Checkpoint 3: Add the middleware necessary to initialize the passport library
app.use(passport.initialize());

// Checkpoint 4: Add the middleware to implement a session with passport
app.use(passport.session());

// Basic Route
app.get("/", (req, res) => {
  res.send("Welcome to the Passport.js Local Authentication Demo!");
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});