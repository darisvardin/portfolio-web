import express from "express";
import fs from "fs";
import path from "path";
import Project from "../models/Project.js";
import upload from "../config/multer.js";
import { isAuthenticated } from "../middleware/auth.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

// Create 
router.post(
  "/create",
  isAuthenticated,
  upload.single("image"),
  asyncHandler(async (req, res) => {
    const { name, description, technologies, repository, demo } = req.body;
    const image = req.file ? req.file.filename : null;

    await Project.create({
      name,
      description,
      technologies,
      repository,
      demo,
      image,
    });

    req.flash("success_msg", "Project added successfully");
    res.redirect("/#projects");
  })
);

// Delete 
router.post(
  "/delete/:id",
  isAuthenticated,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const project = await Project.findByPk(id);

    if (project && project.image) {
      const imagePath = path.join(
        process.cwd(),
        "uploads",
        "project",
        project.image
      );
      fs.unlink(imagePath, (err) => {
        if (err && err.code !== "ENOENT") {
          console.error("Failed to delete project image:", err);
        }
      });
    }

    await Project.destroy({ where: { id } });

    req.flash("success_msg", "Project deleted successfully");
    res.redirect("/#projects");
  })
);

export default router;
