import { Request, Response } from "express";
import {
  createProject,
  getProjectById,
  getUserProjects,
  updateProject,
  deleteProject,
  getPublicProjects,
  getUserProjectsWithPermissions,
} from "../services/projectService";

export const createProjectController = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const { name, description, isPublic, is_public, email, whatsapp, pix } =
      req.body;
    const project = await createProject(
      name,
      description,
      userId,
      is_public !== undefined ? is_public : Boolean(isPublic),
      email,
      whatsapp,
      pix
    );
    res.status(201).json(project);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getProjectController = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.id;
    const userId = req.user?.id || "";

    const project = await getProjectById(projectId, userId);
    res.json(project);
  } catch (err: any) {
    if (err.message === "Acesso negado") {
      return res
        .status(403)
        .json({ error: "Acesso negado. Este projeto é privado." });
    }
    res.status(404).json({ error: err.message });
  }
};

export const getUserProjectsWithPermissionsController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const projects = await getUserProjectsWithPermissions(userId);

    res.json(projects);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getPublicProjectsController = async (
  req: Request,
  res: Response
) => {
  try {
    const publicProjects = await getPublicProjects();
    res.json(publicProjects);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const updateProjectController = async (req: Request, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }
    const projectId = req.params.id;
    const userId = req.user.id;
    const { name, description, isPublic, is_public, email, whatsapp, pix } =
      req.body;
    const updatedProject = await updateProject(projectId, userId, {
      name,
      description,
      is_public: is_public !== undefined ? is_public : isPublic,
      email,
      whatsapp,
      pix,
    });
    res.json(updatedProject);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteProjectController = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const projectId = req.params.id;
    await deleteProject(projectId, userId);
    res.status(204).send();
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
