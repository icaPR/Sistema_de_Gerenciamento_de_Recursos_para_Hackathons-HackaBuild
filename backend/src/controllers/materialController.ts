import { Request, Response } from "express";
import {
  createMaterial,
  getProjectMaterials,
  updateMaterial,
  deleteMaterial,
} from "../services/materialService";
import { Material } from "../models/materialModel";

export const createMaterialController = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const materialData = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const newMaterial = await createMaterial(
      projectId,
      userId,
      materialData
    );
    res.status(201).json(newMaterial);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getMaterialsController = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user?.id || "";

    const materials = await getProjectMaterials(projectId, userId);
    res.status(200).json(materials);
  } catch (err: any) {
    res.status(403).json({ error: err.message });
  }
};

export const updateMaterialController = async (req: Request, res: Response) => {
  try {
    const { materialId } = req.params;
    const updateData = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    if (!updateData || Object.keys(updateData).length === 0) {
      return res
        .status(400)
        .json({ error: "Dados de atualização ausentes ou vazios." });
    }

    const updatedMaterial = await updateMaterial(
      materialId,
      userId,
      updateData as Partial<Material>
    );
    if (!updatedMaterial) {
      return res.status(404).json({ error: "Material não encontrado." });
    }
    res.json(updatedMaterial);
  } catch (err: any) {
    res.status(403).json({ error: err.message });
  }
};

export const deleteMaterialController = async (req: Request, res: Response) => {
  try {
    const { materialId } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    await deleteMaterial(materialId, userId);
    res.status(204).send();
  } catch (err: any) {
    res.status(403).json({ error: err.message });
  }
};
