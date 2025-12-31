const passport = require("passport");
const localStrategy = require("passport-local").Strategy;
const User = require("../models/User");
const bcrypt = require("bcrypt");
const JWTstrategy = require("passport-jwt").Strategy;
const ExtractJWT = require("passport-jwt").ExtractJwt;
// body-parser ki zaroorat yahan nahi hai, agar aapne app.js mein use kiya hai toh

// --- 1. LOCAL STRATEGY (LOGIN) ---
// Create a passport middleware to handle User login
passport.use(
  "login",
  new localStrategy(
    {
      usernameField: "email",
      passwordField: "password",
    },
    async (email, password, done) => {
      try {
        // Find the user
        const user = await User.findOne({ email });
        if (user === null) {
          return done(null, false, { message: "User not found" });
        }

        // Validate password (bcrypt.compare ko async/await ya Promise ke saath use karein)
        // Aapke original code mein callback-based logic ko theek karna hoga:
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
          // Logged in Successfully
          return done(null, user, { message: "Logged in Successfully" });
        } else {
          // Wrong Password
          return done(null, false, { message: "Wrong Password" });
        }
      } catch (error) {
        return done(error);
      }
    }
  )
);

// --- 2. JWT STRATEGY (PROTECTED ROUTES) ---
// This verifies that the token sent by the user is valid
passport.use(
  new JWTstrategy(
    {
      // secret we used to sign our JWT
      secretOrKey: "top_secret",

      // **YAHAN FIX KIYA HAI:** Token ko standard Authorization header mein dhoondhega.
      jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),

      // Agar aapka frontend abhi bhi token ko URL mein bhej raha hai, toh yeh use karein:
      // jwtFromRequest: ExtractJWT.fromUrlQueryParameter('secret_token')
    },
    async (token, done) => {
      try {
        // 'token' yahan decoded payload hoga (jo apne sign kiya tha)
        // Agar aapne token mein user ID daali hai, toh use User.findById se fetch kar sakte hain.
        // Agar token.user mein saari details hain, toh seedha use karein.

        // Assuming your token payload has the user details directly:
        return done(null, token.user);
      } catch (error) {
        done(error);
      }
    }
  )
);
