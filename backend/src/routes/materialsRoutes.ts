import { Router } from "express";
import {
  createMaterialController,
  deleteMaterialController,
  getMaterialsController,
  updateMaterialController,
} from "../controllers/materialController";
import { protect, optionalProtect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/project/:projectId", protect, createMaterialController);
router.get("/project/:projectId", optionalProtect, getMaterialsController);
router.put("/:materialId", protect, updateMaterialController);
router.delete("/:materialId", protect, deleteMaterialController);

export default router;
