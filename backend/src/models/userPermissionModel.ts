import { prisma } from "../database";

export interface UserPermission {
  id?: string;
  permission_id?: string;
  user_id: string;
  project_id: string;
  can_edit: boolean;
  can_invite: boolean;
  can_manage_donations: boolean;
  can_manage_materials: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export const createUserPermission = async (
  projectId: string,
  userId: string,
  permissions: {
    can_edit: boolean;
    can_invite: boolean;
    can_manage_donations: boolean;
    can_manage_materials: boolean;
  }
) => {
  return await prisma.userPermission.upsert({
    where: {
      project_id_user_id: {
        project_id: projectId,
        user_id: userId,
      },
    },
    create: {
      project_id: projectId,
      user_id: userId,
      ...permissions,
    },
    update: {
      ...permissions,
    },
  });
};

export const getProjectPermissions = async (
  projectId: string,
  requesterId: string
) => {
  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    select: { creator_id: true },
  });

  if (!project) return [];

  const perms = await prisma.userPermission.findMany({
    where: {
      project_id: projectId,
      user_id: {
        notIn: [project.creator_id, requesterId],
      },
    },
    include: {
      user: {
        select: { name: true, email: true },
      },
    },
    orderBy: {
      user: { name: "asc" },
    },
  });

  return perms.map((p) => ({
    permission_id: p.permission_id,
    project_id: p.project_id,
    user_id: p.user_id,
    can_edit: p.can_edit,
    can_invite: p.can_invite,
    can_manage_donations: p.can_manage_donations,
    can_manage_materials: p.can_manage_materials,
    created_at: p.created_at,
    updated_at: p.updated_at,
    name: p.user.name,
    email: p.user.email,
  }));
};

export const getMyProjectPermissions = async (
  projectId: string,
  userId: string
) => {
  const perm = await prisma.userPermission.findUnique({
    where: {
      project_id_user_id: {
        project_id: projectId,
        user_id: userId,
      },
    },
    include: {
      user: { select: { name: true, email: true } },
    },
  });

  if (perm) {
    return [
      {
        permission_id: perm.permission_id,
        project_id: perm.project_id,
        user_id: perm.user_id,
        can_edit: perm.can_edit,
        can_invite: perm.can_invite,
        can_manage_donations: perm.can_manage_donations,
        can_manage_materials: perm.can_manage_materials,
        created_at: perm.created_at,
        updated_at: perm.updated_at,
        email: perm.user.email,
        name: perm.user.name,
      },
    ];
  }

  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    include: { creator: { select: { name: true, email: true } } },
  });

  if (project && project.creator_id === userId) {
    return [
      {
        permission_id: "owner",
        project_id: project.project_id,
        user_id: project.creator_id,
        can_edit: true,
        can_invite: true,
        can_manage_donations: true,
        can_manage_materials: true,
        email: project.creator.email,
        name: project.creator.name,
      },
    ];
  }

  return [];
};

export const getProjectCreator = async (
  projectId: string
): Promise<{ creator_id: string } | null> => {
  return await prisma.project.findUnique({
    where: { project_id: projectId },
    select: { creator_id: true },
  });
};

export const updateUserPermission = async (
  projectId: string,
  userId: string,
  permissions: {
    can_edit?: boolean;
    can_invite?: boolean;
    can_manage_donations?: boolean;
    can_manage_materials?: boolean;
  }
) => {
  return await prisma.userPermission.update({
    where: {
      project_id_user_id: {
        project_id: projectId,
        user_id: userId,
      },
    },
    data: permissions,
  });
};

export const removeUserPermission = async (
  projectId: string,
  userId: string
) => {
  await prisma.userPermission.deleteMany({
    where: {
      project_id: projectId,
      user_id: userId,
    },
  });
};

export const checkIfUserIsCreator = async (
  userId: string,
  projectId: string
): Promise<boolean> => {
  if (!userId || !projectId) return false;

  const count = await prisma.project.count({
    where: {
      project_id: projectId,
      creator_id: userId,
    },
  });
  return count > 0;
};

export const checkUserPermission = async (
  userId: string,
  projectId: string,
  permissionType:
    | "can_edit"
    | "can_invite"
    | "can_manage_donations"
    | "can_manage_materials"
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

  return Boolean(perm[permissionType]);
};

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};
