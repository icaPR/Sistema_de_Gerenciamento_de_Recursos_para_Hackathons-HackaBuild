import {
  findUserByEmail,
  createUserPermission,
  getProjectPermissions as getProjectPermissionsRepo,
  updateUserPermission as updateUserPermissionRepo,
  removeUserPermission as removeUserPermissionRepo,
  checkIfUserIsCreator,
  checkUserPermission,
  getProjectCreator,
  getMyProjectPermissions as getMyProjectPermissionsRepo,
} from "../models/userPermissionModel";

export const inviteUserToProject = async (
  projectId: string,
  email: string,
  permissions: any,
  inviterId: string
) => {
  const canInvite = await checkUserPermission(
    inviterId,
    projectId,
    "can_invite"
  );
  if (!canInvite)
    throw new Error("Você não tem permissão para convidar usuários");

  const user = await findUserByEmail(email);
  if (!user) throw new Error("Usuário não encontrado");

  const safePermissions = {
    can_edit: Boolean(permissions?.can_edit),
    can_invite: Boolean(permissions?.can_invite),
    can_manage_donations: Boolean(permissions?.can_manage_donations),
    can_manage_materials: Boolean(permissions?.can_manage_materials),
  };

  return await createUserPermission(projectId, user.user_id, safePermissions);
};


export const getProjectPermissions = async (
  projectId: string,
  requesterId: string
) => {
  const isCreator = await checkIfUserIsCreator(requesterId, projectId);
  const canInvite = await checkUserPermission(
    requesterId,
    projectId,
    "can_invite"
  );

  if (!isCreator && !canInvite) {
    throw new Error(
      "Acesso negado. Você não tem permissão para ver os membros do projeto."
    );
  }

  return await getProjectPermissionsRepo(projectId, requesterId);
};

export const getMyProjectPermissions = async (
  projectId: string,
  requesterId: string
) => {
  return await getMyProjectPermissionsRepo(projectId, requesterId);
};

export const updateUserPermission = async (
  projectId: string,
  targetUserId: string,
  updaterId: string,
  permissions: any
) => {
  const projectCreator = await getProjectCreator(projectId);
  if (!projectCreator) throw new Error("Projeto não encontrado.");

  if (targetUserId === projectCreator.creator_id) {
    throw new Error("Não é possível alterar as permissões do dono do projeto.");
  }

  const isCreator = updaterId === projectCreator.creator_id;
  const canInvite = await checkUserPermission(
    updaterId,
    projectId,
    "can_invite"
  );

  if (!isCreator && !canInvite) {
    throw new Error(
      "Você não tem permissão para editar permissões neste projeto."
    );
  }

  return await updateUserPermissionRepo(projectId, targetUserId, permissions);
};

export const removeUserFromProject = async (
  projectId: string,
  targetUserId: string,
  removerId: string
) => {
  const projectCreator = await getProjectCreator(projectId);
  if (!projectCreator) throw new Error("Projeto não encontrado.");

  if (targetUserId === projectCreator.creator_id) {
    throw new Error("Não é possível remover o dono do projeto.");
  }

  const isCreator = removerId === projectCreator.creator_id;
  const canInvite = await checkUserPermission(
    removerId,
    projectId,
    "can_invite"
  );

  if (!isCreator && !canInvite) {
    throw new Error(
      "Você não tem permissão para remover usuários deste projeto."
    );
  }

  await removeUserPermissionRepo(projectId, targetUserId);
};
