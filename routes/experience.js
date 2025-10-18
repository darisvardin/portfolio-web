import express from "express";
import fs from "fs";
import path from "path";
import Experience from "../models/Experience.js";
import { isAuthenticated } from "../middleware/auth.js";
import upload from "../config/multer.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

// Create 
router.post(
  "/create",
  isAuthenticated,
  upload.single("logo"),
  asyncHandler(async (req, res) => {
    const {
      position,
      company,
      startDate,
      endDate,
      current,
      tasks,
      technologies,
    } = req.body;

    const logo = req.file ? req.file.filename : null;

    // Match database column names
    const startdate = startDate || null;
    const enddate = current === "on" ? null : endDate || null;

    await Experience.create({
      position,
      company,
      logo,
      startdate,
      enddate,
      tasks,
      technologies,
    });

    req.flash("success_msg", "Experience added successfully");
    res.redirect("/#experience");
  })
);

// Delete 
router.post(
  "/delete/:id",
  isAuthenticated,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const experience = await Experience.findByPk(id);

    if (experience && experience.logo) {
      // Construct a reliable path relative to the project root
      const filePath = path.join(
        process.cwd(),
        "uploads",
        "experience",
        experience.logo
      );
      fs.unlink(filePath, (err) => {
        if (err && err.code !== "ENOENT") {
          console.error("Failed to delete logo file:", err);
        }
      });
    }

    await Experience.destroy({ where: { id } });

    req.flash("success_msg", "Experience deleted successfully");
    res.redirect("/#experience");
  })
);

export default router;
