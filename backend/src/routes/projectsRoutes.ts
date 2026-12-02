import { Router } from "express";
import {
  createProjectController,
  deleteProjectController,
  getProjectController,
  getPublicProjectsController,
  getUserProjectsWithPermissionsController,
  updateProjectController,
} from "../controllers/projectController";
import { protect, optionalProtect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", protect, createProjectController);
router.get("/private/all", protect, getUserProjectsWithPermissionsController);
router.get("/public/all", getPublicProjectsController);
router.get("/:id", optionalProtect, getProjectController);
router.put("/:id", protect, updateProjectController);
router.delete("/:id", protect, deleteProjectController);

export default router;
