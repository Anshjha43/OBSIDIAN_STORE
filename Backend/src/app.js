import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import router from "./routes/auth.route.js";
import passport from "passport";
import { Strategy as googleStrategy } from "passport-google-oauth20";
import Config from "./config/config.js";
import Productrouter from "./routes/product.route.js";
import cartRoute from "./routes/cart.route.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(passport.initialize());

passport.use(
  new googleStrategy(
    {
      clientID: Config.GOOGLE_CLIENT_ID,
      clientSecret: Config.GOOGLE_CLIENT_SECRET,
      callbackURL: Config.GOOGLE_CALLBACK_URL,
    },
    (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    },
  ),
);

// Health check endpoint for Docker / load balancers
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", router);
app.use("/api/products", Productrouter);
app.use("/api/cart", cartRoute);

export default app;
