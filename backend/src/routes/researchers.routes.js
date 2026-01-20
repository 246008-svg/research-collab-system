import { Router } from "express";
import { requireSession } from "../middleware/requireSession.js";

import {
  createResearcher,
  listResearchers,
  getResearcher,
  updateResearcher,
  deleteResearcher,
  getIntegratedProfile,
} from "../controllers/researchers.controller.js";

const r = Router();

r.get("/", listResearchers);
r.get("/:id", getResearcher);
r.get("/:id/profile-integrated", getIntegratedProfile);

r.post("/", requireSession, createResearcher);
r.put("/:id", requireSession, updateResearcher);
r.delete("/:id", requireSession, deleteResearcher);

export default r;


