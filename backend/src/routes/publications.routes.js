import { Router } from "express";
import { requireSession } from "../middleware/requireSession.js";
import {
  createPublication,
  listPublications,
  getPublication,
  updatePublication,
  deletePublication,
} from "../controllers/publications.controller.js";

const r = Router();

r.get("/", listPublications);
r.get("/:id", getPublication);

r.post("/", requireSession, createPublication);
r.put("/:id", requireSession, updatePublication);
r.delete("/:id", requireSession, deletePublication);

export default r;

