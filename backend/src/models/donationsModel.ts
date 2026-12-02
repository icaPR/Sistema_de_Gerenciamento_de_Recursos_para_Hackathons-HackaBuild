import { prisma } from "../database";

export interface Donation {
  donation_id?: string;
  project_id: string;
  donor_name: string;
  amount: number;
  donation_date?: string | Date;
  notes?: string | null;
  is_public?: boolean;
  recorded_by?: string | null;
  recorder_name?: string | null;
  created_at?: Date;
  updated_at?: Date;
}

export const create = async (donation: Donation): Promise<Donation> => {
  const {
    project_id,
    donor_name,
    amount,
    notes,
    recorded_by,
    donation_date,
    is_public,
  } = donation;

  const created = await prisma.donation.create({
    data: {
      project_id,
      donor_name,
      amount: Number(amount),
      notes: notes || null,
      recorded_by: recorded_by || null,
      donation_date: donation_date ? new Date(donation_date) : new Date(),
      is_public: is_public ?? false,
    },
  });

  return {
    ...created,
    amount: Number(created.amount),
  } as any;
};

export const findByProjectId = async (
  projectId: string
): Promise<Donation[]> => {
  const donations = await prisma.donation.findMany({
    where: { project_id: projectId },
    orderBy: [{ donation_date: "desc" }, { created_at: "desc" }],
  });

  return donations.map((d) => ({
    ...d,
    amount: Number(d.amount),
  })) as any;
};

export const getProjectDonationsModel = async (
  projectId: string,
  userId: string
) => {
  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    include: {
      permissions: { where: { user_id: userId } },
    },
  });

  if (!project) return [];

  const hasAccess =
    project.is_public ||
    project.creator_id === userId ||
    project.permissions.length > 0;

  if (!hasAccess) return [];

  const donations = await prisma.donation.findMany({
    where: { project_id: projectId },
    include: {
      user: { select: { name: true } },
    },
    orderBy: [{ donation_date: "desc" }, { created_at: "desc" }],
  });

  return donations.map((d) => ({
    ...d,
    amount: Number(d.amount),
    recorder_name: d.user?.name || null,
  }));
};

export const update = async (
  donationId: string,
  updates: Partial<Donation>
): Promise<Donation | null> => {
  const data: any = {};
  if (updates.donor_name !== undefined) data.donor_name = updates.donor_name;
  if (updates.amount !== undefined) data.amount = Number(updates.amount);
  if (updates.notes !== undefined) data.notes = updates.notes;
  if (updates.donation_date !== undefined)
    data.donation_date = new Date(updates.donation_date);
  if (updates.is_public !== undefined) data.is_public = updates.is_public;

  const updated = await prisma.donation.update({
    where: { donation_id: donationId },
    data,
  });

  return {
    ...updated,
    amount: Number(updated.amount),
  } as any;
};

export const remove = async (donationId: string): Promise<boolean> => {
  const result = await prisma.donation.deleteMany({
    where: { donation_id: donationId },
  });
  return result.count > 0;
};
