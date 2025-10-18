import express from "express";
import Experience from "../models/Experience.js";
import Project from "../models/Project.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const experiences = await Experience.findAll({ order: [["id", "DESC"]] });
    const projects = await Project.findAll({ order: [["id", "DESC"]] });

    res.render("index", {
      title: "Daris Avyan - Portfolio",
      experiences,
      projects,
    });
  })
);

export default router;