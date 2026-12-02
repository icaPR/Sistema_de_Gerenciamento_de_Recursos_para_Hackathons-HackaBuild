import {
  create,
  findByProjectId,
  getProjectDonationsModel,
  remove,
  update,
} from "../models/donationsModel";
import { checkUserPermission } from "../services/materialService";
import { Donation } from "../models/donationsModel";
import { prisma } from "../database";

const checkPermission = async (userId: string, projectId: string) => {
  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    include: {
      permissions: { where: { user_id: userId } },
    },
  });

  if (!project) {
    throw new Error("Projeto não encontrado.");
  }

  if (project.creator_id === userId) {
    return;
  }

  const perm = project.permissions[0];
  if (!perm || !perm.can_manage_donations) {
    throw new Error(
      "Acesso negado. Você não tem permissão para gerenciar doações."
    );
  }
};

export const createDonation = async (
  donationData: Donation,
  userId: string
) => {
  if (!donationData.project_id) {
    throw new Error("ID do projeto não informado.");
  }
  await checkPermission(userId, donationData.project_id);
  donationData.recorded_by = userId;
  return create(donationData);
};

export const getDonationsByProject = async (
  projectId: string,
  userId: string
) => {
  await checkPermission(userId, projectId);
  return findByProjectId(projectId);
};

export const getProjectDonations = async (
  projectId: string,
  userId: string
): Promise<Donation[]> => {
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

  const donations: Donation[] = await getProjectDonationsModel(
    projectId,
    userId
  );
  return donations;
};

export const updateDonation = async (
  donationId: string,
  updates: Partial<Donation>,
  projectId?: string,
  userId?: string
) => {
  let resolvedProjectId = projectId;
  if (!resolvedProjectId) {
    const donation = await prisma.donation.findUnique({
      where: { donation_id: donationId },
      select: { project_id: true },
    });
    if (!donation) {
      throw new Error("Doação não encontrada.");
    }
    resolvedProjectId = donation.project_id;
  }

  if (userId) {
    await checkPermission(userId, resolvedProjectId!);
  }

  const updatedDonation = await update(donationId, updates);
  if (!updatedDonation) {
    throw new Error("Doação não encontrada ou não pôde ser atualizada.");
  }
  return updatedDonation;
};

export const deleteDonation = async (
  donationId: string,
  projectId?: string,
  userId?: string
) => {
  let resolvedProjectId = projectId;
  if (!resolvedProjectId) {
    const donation = await prisma.donation.findUnique({
      where: { donation_id: donationId },
      select: { project_id: true },
    });
    if (!donation) {
      throw new Error("Doação não encontrada.");
    }
    resolvedProjectId = donation.project_id;
  }

  if (userId) {
    await checkPermission(userId, resolvedProjectId!);
  }

  const success = await remove(donationId);
  if (!success) {
    throw new Error("Doação não encontrada ou não pôde ser deletada.");
  }
};
