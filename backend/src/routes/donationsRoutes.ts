import { Router } from "express";
import {
  createDonationController,
  deleteDonationController,
  getDonationsController,
  listDonationsController,
  updateDonationController,
} from "../controllers/donationsController";
import { protect, optionalProtect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", protect, createDonationController);
router.post("/project/:projectId", protect, createDonationController);
router.get("/project/:projectId", optionalProtect, getDonationsController);
router.put("/:donationId", protect, updateDonationController);
router.put("/project/:projectId/:donationId", protect, updateDonationController);
router.delete("/:donationId", protect, deleteDonationController);
router.delete("/project/:projectId/:donationId", protect, deleteDonationController);

export default router;
