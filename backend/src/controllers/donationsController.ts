import { Request, Response } from "express";
import {
  createDonation,
  deleteDonation,
  getDonationsByProject,
  getProjectDonations,
  updateDonation,
} from "../services/donationsService";

export const createDonationController = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.projectId
      ? req.params.projectId
      : (req.body.project_id ? String(req.body.project_id) : undefined);
    const userId = req.user!.id;

    if (!projectId) {
      return res.status(400).json({ message: "project_id é obrigatório." });
    }

    const donationData = { ...req.body, project_id: projectId };
    const newDonation = await createDonation(donationData, userId);
    res.status(201).json(newDonation);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const listDonationsController = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user!.id;

    const donations = await getDonationsByProject(projectId, userId);
    res.status(200).json(donations);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const getDonationsController = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user?.id || "";

    const donations = await getProjectDonations(projectId, userId);
    res.status(200).json(donations);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const updateDonationController = async (req: Request, res: Response) => {
  try {
    const { donationId } = req.params;
    const projectId = req.params.projectId
      ? req.params.projectId
      : (req.body.project_id ? String(req.body.project_id) : undefined);
    const userId = req.user!.id;

    const updatedDonation = await updateDonation(
      donationId,
      req.body,
      projectId,
      userId
    );
    res.status(200).json(updatedDonation);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const deleteDonationController = async (req: Request, res: Response) => {
  try {
    const { donationId } = req.params;
    const projectId = req.params.projectId
      ? req.params.projectId
      : undefined;
    const userId = req.user!.id;

    await deleteDonation(
      donationId,
      projectId,
      userId
    );
    res.status(204).send();
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};
