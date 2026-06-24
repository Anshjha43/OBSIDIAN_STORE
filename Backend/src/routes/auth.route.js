import { Router } from "express";
import {
  register,
  login,
  getme,
  logout,
} from "../controller/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import userMiddleware from "../middleware/usermiddleware.js";
import {
  registerValidation,
  loginvalidation,
} from "../validation/auth.validation.js";
import { Googleauth } from "../controller/auth.controller.js";
import passport from "passport";
import Config from "../config/config.js";

const router = Router();

router.post("/register", registerValidation, register);
router.post("/login", loginvalidation, login);
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${Config.FRONTEND_URL}/login`,
    session: false,
  }),
  Googleauth,
);

router.get("/getme", userMiddleware, getme);

router.get("/logout", userMiddleware, logout);

export default router;
