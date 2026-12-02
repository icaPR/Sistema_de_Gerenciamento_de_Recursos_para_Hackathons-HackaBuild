import { Request, Response } from "express";
import {
  inviteUserToProject,
  getProjectPermissions,
  updateUserPermission,
  removeUserFromProject,
  getMyProjectPermissions,
} from "../services/userPermissionService";

export const inviteUserController = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.projectId;
    const { email, permissions } = req.body;

    if (!req.user?.id) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }
    const inviterId = req.user.id;

    const result = await inviteUserToProject(
      projectId,
      email,
      permissions,
      inviterId
    );
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const listPermissionsController = async (
  req: Request,
  res: Response
) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user?.id;

    if (typeof userId !== "string" || !userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const permissions = await getProjectPermissions(projectId, userId);
    res.status(200).json(permissions);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const listMyPermissionsController = async (
  req: Request,
  res: Response
) => {
  try {
    const projectId = req.params.projectId;
    const requesterId = req.user?.id;

    if (typeof requesterId !== "string" || !requesterId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const permissions = await getMyProjectPermissions(projectId, requesterId);
    res.status(200).json(permissions);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const updatePermissionController = async (
  req: Request,
  res: Response
) => {
  try {
    const projectId = req.params.projectId;
    const targetUserId = req.params.userId;
    const updaterId = req.user?.id;
    const permissions = req.body;

    if (typeof updaterId !== "string" || !updaterId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const updatedPermission = await updateUserPermission(
      projectId,
      targetUserId,
      updaterId,
      permissions
    );
    res.status(200).json(updatedPermission);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

export const removeUserController = async (req: Request, res: Response) => {
  try {
    const projectId = req.params.projectId;
    const targetUserId = req.params.userId;
    const removerId = req.user?.id;

    if (typeof removerId !== "string" || !removerId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    await removeUserFromProject(projectId, targetUserId, removerId);
    res.status(204).send();
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};
