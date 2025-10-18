import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import { isGuest } from "../middleware/auth.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

// login
router.get("/login", isGuest, (req, res) => {
  res.render("auth/login", { title: "Login" });
});

// Handle login
router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });

    const isMatch = user ? await bcrypt.compare(password, user.password) : false;

    if (!isMatch) {
      req.flash("error_msg", "Invalid username or password");
      return res.redirect("/auth/login");
    }

    req.session.user = {
      id: user.id,
      username: user.username,
    };

    req.flash("success_msg", "Login successful!");
    res.redirect("/");
  })
);

// Handle logout
router.get("/logout", (req, res, next) => {
  req.flash("success_msg", "You have been logged out.");
  req.session.user = null;
  req.session.save((err) => {
    if (err) {
      console.error("Error saving session during logout:", err);
      return next(err);
    }
    res.redirect("/");
  });
});

export default router;
