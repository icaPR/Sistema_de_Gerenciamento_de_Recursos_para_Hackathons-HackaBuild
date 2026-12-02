import {
  createProject as createProjectRepo,
  getProjectById as getProjectByIdRepo,
  getUserProjects as getUserProjectsRepo,
  updateProject as updateProjectRepo,
  deleteProject as deleteProjectRepo,
  checkUserProjectPermission,
  getPublicProjectsRepo,
  getUserProjectsWithPermissionsRepo,
} from "../models/projectModel";

export const createProject = async (
  name: string,
  description: string,
  creatorId: string,
  isPublic: boolean,
  email?: string,
  whatsapp?: string,
  pix?: string
) => {
  return await createProjectRepo(
    name,
    description,
    creatorId,
    isPublic,
    email,
    whatsapp,
    pix
  );
};

export const getProjectById = async (projectId: string, userId: string) => {
  const project = await getProjectByIdRepo(projectId);
  if (!project) {
    throw new Error("Projeto não encontrado");
  }

  const hasPermission = await checkUserProjectPermission(userId, projectId);
  if (project.is_public || hasPermission) {
    return project;
  }
  throw new Error("Acesso negado");
};

export const getUserProjects = async (userId: string) => {
  return await getUserProjectsRepo(userId);
};

export const getUserProjectsWithPermissions = async (userId: string) => {
  return await getUserProjectsWithPermissionsRepo(userId);
};

export const getPublicProjects = async () => {
  return await getPublicProjectsRepo();
};

export const updateProject = async (
  projectId: string,
  userId: string,
  updateData: {
    name?: string;
    description?: string;
    is_public?: boolean;
    email?: string;
    whatsapp?: string;
    pix?: string;
  }
) => {
  const hasPermission = await checkUserProjectPermission(userId, projectId);
  if (!hasPermission) throw new Error("Acesso negado");

  return await updateProjectRepo(projectId, updateData);
};

export const deleteProject = async (projectId: string, userId: string) => {
  const project = await getProjectByIdRepo(projectId);
  if (!project) throw new Error("Projeto não encontrado");

  if (project.creator_id !== userId) {
    throw new Error("Somente o criador pode deletar o projeto");
  }

  await deleteProjectRepo(projectId);
};
