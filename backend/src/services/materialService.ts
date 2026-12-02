import { prisma } from "../database";
import {
  Material,
  createMaterial as createMaterialModel,
  getProjectMaterials as getProjectMaterialsModel,
  updateMaterial as updateMaterialRepo,
  deleteMaterial as deleteMaterialRepo,
} from "../models/materialModel";

export const checkUserPermission = async (
  userId: string,
  projectId: string
) => {
  if (!userId || !projectId) return false;

  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    include: {
      permissions: { where: { user_id: userId } },
    },
  });

  if (!project) return false;
  if (project.creator_id === userId) return true;

  const perm = project.permissions[0];
  if (!perm) return false;

  return Boolean(perm.can_manage_materials || perm.can_manage_donations);
};

export const createMaterial = async (
  projectId: string,
  userId: string,
  materialData: Partial<Material>
) => {
  const canManage = await checkUserPermission(userId, projectId);
  if (!canManage) {
    throw new Error(
      "Você não tem permissão para adicionar materiais ou gerenciar finanças neste projeto."
    );
  }
  if (!materialData.item) {
    throw new Error("O campo 'item' é obrigatório.");
  }
  if (typeof materialData.quantidade !== "number") {
    throw new Error("O campo 'quantidade' é obrigatório e deve ser um número.");
  }
  return await createMaterialModel({
    ...materialData,
    item: materialData.item,
    quantidade: materialData.quantidade,
    project_id: projectId,
    created_by: userId,
  });
};

export const getProjectMaterials = async (
  projectId: string,
  userId: string
): Promise<Material[]> => {
  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    select: { is_public: true, creator_id: true },
  });

  if (!project) {
    throw new Error("Projeto não encontrado.");
  }

  const isPublic = project.is_public;
  const isCreator = project.creator_id === userId;
  const canManage = await checkUserPermission(userId, projectId);

  if (!isPublic && !isCreator && !canManage) {
    throw new Error(
      "Acesso negado. Este projeto é privado e você não tem permissão."
    );
  }

  const materials: Material[] = await getProjectMaterialsModel(
    projectId,
    userId
  );
  return materials;
};

export const updateMaterial = async (
  materialId: string,
  userId: string,
  updateData: Partial<Material>
): Promise<Material> => {
  const material = await prisma.material.findUnique({
    where: { item_id: materialId },
    select: { project_id: true },
  });

  if (!material) {
    throw new Error("Material não encontrado.");
  }

  const canManage = await checkUserPermission(userId, material.project_id);
  if (!canManage) {
    throw new Error("Você não tem permissão para editar este material.");
  }

  return await updateMaterialRepo(materialId, updateData);
};

export const deleteMaterial = async (materialId: string, userId: string) => {
  const material = await prisma.material.findUnique({
    where: { item_id: materialId },
    select: { project_id: true },
  });

  if (!material) {
    throw new Error("Material não encontrado.");
  }

  const canManage = await checkUserPermission(userId, material.project_id);
  if (!canManage) {
    throw new Error("Você não tem permissão para deletar este material.");
  }

  await deleteMaterialRepo(materialId);
};
