import { prisma } from "../database";

export interface User {
  user_id?: string;
  id?: string;
  name: string;
  email: string;
  password: string;
  is_verified?: boolean;
  verification_token?: string | null;
  verification_token_expires_at?: Date | null;
  reset_password_token?: string | null;
  reset_password_expires_at?: Date | null;
  created_at?: Date;
  updated_at?: Date;
}

export const createUser = async (
  name: string,
  email: string,
  hashedPassword: string,
  verificationToken?: string,
  verificationExpiresAt?: Date
) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      is_verified: false,
      verification_token: verificationToken || null,
      verification_token_expires_at: verificationExpiresAt || null,
    },
    select: {
      user_id: true,
      email: true,
      name: true,
      is_verified: true,
    },
  });
};

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

export const findUserById = async (userId: string) => {
  return await prisma.user.findUnique({
    where: { user_id: userId },
  });
};

export const findUserByVerificationToken = async (token: string) => {
  return await prisma.user.findFirst({
    where: { verification_token: token },
  });
};

export const markUserAsVerified = async (userId: string) => {
  return await prisma.user.update({
    where: { user_id: userId },
    data: {
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
    select: {
      user_id: true,
      email: true,
      name: true,
      is_verified: true,
    },
  });
};

export const setVerificationToken = async (
  userId: string,
  token: string,
  expiresAt: Date
) => {
  return await prisma.user.update({
    where: { user_id: userId },
    data: {
      verification_token: token,
      verification_token_expires_at: expiresAt,
    },
    select: {
      user_id: true,
      email: true,
      name: true,
    },
  });
};

export const findUserByResetToken = async (token: string) => {
  return await prisma.user.findFirst({
    where: { reset_password_token: token },
  });
};

export const setPasswordResetToken = async (
  userId: string,
  token: string,
  expiresAt: Date
) => {
  return await prisma.user.update({
    where: { user_id: userId },
    data: {
      reset_password_token: token,
      reset_password_expires_at: expiresAt,
    },
    select: {
      user_id: true,
      email: true,
      name: true,
    },
  });
};

export const resetUserPassword = async (
  userId: string,
  hashedPassword: string
) => {
  return await prisma.user.update({
    where: { user_id: userId },
    data: {
      password: hashedPassword,
      reset_password_token: null,
      reset_password_expires_at: null,
      is_verified: true,
    },
    select: {
      user_id: true,
      email: true,
      name: true,
      is_verified: true,
    },
  });
};

export const update = async (
  userId: string,
  updateData: {
    name?: string;
    email?: string;
    password?: string;
  }
) => {
  const { name, email, password } = updateData;
  const data: any = {};

  if (name !== undefined) data.name = name;
  if (email !== undefined) data.email = email;
  if (password !== undefined) data.password = password;

  if (Object.keys(data).length === 0) {
    throw new Error("Nenhum campo para atualizar");
  }

  return await prisma.user.update({
    where: { user_id: userId },
    data,
    select: {
      user_id: true,
      email: true,
      name: true,
      created_at: true,
      updated_at: true,
    },
  });
};

export const deleteUser = async (userId: string) => {
  return await prisma.$transaction(async (tx) => {
    await tx.project.deleteMany({ where: { creator_id: userId } });
    return await tx.user.delete({ where: { user_id: userId } });
  });
};
