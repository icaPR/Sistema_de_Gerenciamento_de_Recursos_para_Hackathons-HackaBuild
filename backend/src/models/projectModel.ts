import { prisma } from "../database";

export interface Project {
  id?: string;
  project_id?: string;
  name: string;
  description?: string | null;
  creator_id: string;
  is_public?: boolean;
  email?: string | null;
  whatsapp?: string | null;
  pix?: string | null;
  created_at?: Date;
  updated_at?: Date;
}

export const createProject = async (
  name: string,
  description: string,
  creatorId: string,
  isPublic: boolean,
  email?: string,
  whatsapp?: string,
  pix?: string
) => {
  return await prisma.$transaction(async (tx) => {
    const project = await tx.project.create({
      data: {
        name,
        description: description || null,
        creator_id: creatorId,
        is_public: isPublic,
        email: email || null,
        whatsapp: whatsapp || null,
        pix: pix || null,
      },
    });

    await tx.userPermission.create({
      data: {
        project_id: project.project_id,
        user_id: creatorId,
        can_edit: true,
        can_invite: true,
        can_manage_donations: true,
        can_manage_materials: true,
      },
    });

    return project;
  });
};

export const getProjectById = async (id: string) => {
  return await prisma.project.findUnique({
    where: { project_id: id },
  });
};

export const getUserProjects = async (userId: string) => {
  return await prisma.project.findMany({
    where: {
      permissions: {
        some: { user_id: userId },
      },
    },
    orderBy: { created_at: "desc" },
  });
};

export const getUserProjectsWithPermissionsRepo = async (userId: string) => {
  const projects = await prisma.project.findMany({
    where: {
      OR: [
        { creator_id: userId },
        { permissions: { some: { user_id: userId } } },
      ],
    },
    include: {
      permissions: {
        where: { user_id: userId },
      },
    },
    orderBy: { created_at: "desc" },
  });

  return projects.map((p) => {
    const perm = p.permissions[0];
    const isOwner = p.creator_id === userId;
    return {
      project_id: p.project_id,
      name: p.name,
      description: p.description,
      creator_id: p.creator_id,
      is_public: p.is_public,
      email: p.email,
      whatsapp: p.whatsapp,
      pix: p.pix,
      created_at: p.created_at,
      updated_at: p.updated_at,
      can_edit: isOwner ? true : Boolean(perm?.can_edit),
      can_invite: isOwner ? true : Boolean(perm?.can_invite),
      can_manage_donations: isOwner ? true : Boolean(perm?.can_manage_donations),
      can_manage_materials: isOwner ? true : Boolean(perm?.can_manage_materials),
      user_role: isOwner ? "owner" : "collaborator",
    };
  });
};

export const getPublicProjectsRepo = async () => {
  return await prisma.project.findMany({
    where: { is_public: true },
    orderBy: { created_at: "desc" },
  });
};

export const updateProject = async (
  id: string,
  updateData: {
    name?: string;
    description?: string;
    is_public?: boolean;
    email?: string;
    whatsapp?: string;
    pix?: string;
  }
) => {
  const data: any = {};
  if (updateData.name !== undefined) data.name = updateData.name;
  if (updateData.description !== undefined) data.description = updateData.description;
  if (updateData.is_public !== undefined) data.is_public = updateData.is_public;
  if (updateData.email !== undefined) data.email = updateData.email;
  if (updateData.whatsapp !== undefined) data.whatsapp = updateData.whatsapp;
  if (updateData.pix !== undefined) data.pix = updateData.pix;

  if (Object.keys(data).length === 0) {
    return await getProjectById(id);
  }

  return await prisma.project.update({
    where: { project_id: id },
    data,
  });
};

export const deleteProject = async (id: string) => {
  await prisma.project.delete({
    where: { project_id: id },
  });
};

export const checkUserProjectPermission = async (
  userId: string,
  projectId: string
) => {
  if (!userId || !projectId) return false;

  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    include: {
      permissions: {
        where: { user_id: userId },
      },
    },
  });

  if (!project) return false;
  if (project.creator_id === userId) return true;

  const perm = project.permissions[0];
  if (!perm) return false;

  return (
    perm.can_edit ||
    perm.can_invite ||
    perm.can_manage_donations ||
    perm.can_manage_materials
  );
};
