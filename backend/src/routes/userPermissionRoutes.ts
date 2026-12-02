import { Router } from "express";
import {
  inviteUserController,
  listPermissionsController,
  updatePermissionController,
  removeUserController,
  listMyPermissionsController,
} from "../controllers/userPermissionController";

const router = Router();

router.post("/:projectId", inviteUserController);
router.get("/:projectId", listPermissionsController);
router.get("/my/:projectId", listMyPermissionsController);
router.put("/:projectId/:userId", updatePermissionController);
router.delete("/:projectId/:userId", removeUserController);

export default router;
