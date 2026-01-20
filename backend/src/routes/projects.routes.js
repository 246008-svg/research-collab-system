import { Router } from "express";
import { requireSession } from "../middleware/requireSession.js";
import {
  createProject,
  listProjects,
  getProject,
  updateProject,
  deleteProject,
} from "../controllers/projects.controller.js";

const r = Router();

r.get("/", listProjects);
r.get("/:id", getProject);

r.post("/", requireSession, createProject);
r.put("/:id", requireSession, updateProject);
r.delete("/:id", requireSession, deleteProject);

export default r;



