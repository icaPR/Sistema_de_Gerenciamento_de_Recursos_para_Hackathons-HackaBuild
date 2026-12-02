import crypto from "crypto";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import {
  createUser,
  deleteUser,
  findUserByEmail,
  findUserById,
  findUserByVerificationToken,
  markUserAsVerified,
  setVerificationToken,
  findUserByResetToken,
  setPasswordResetToken,
  resetUserPassword,
  update,
} from "../models/userModel";
import { config } from "../config";
import {
  sendVerificationEmail,
  sendPasswordResetEmail,
} from "./emailService";

export class AuthError extends Error {
  code: string;
  email?: string;

  constructor(message: string, code: string, email?: string) {
    super(message);
    this.name = "AuthError";
    this.code = code;
    this.email = email;
  }
}

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await findUserByEmail(normalizedEmail);
  if (existingUser) throw new Error("Usuário já existe com este e-mail.");

  const hashedPassword = await bcrypt.hash(password, 10);

  const verificationToken = crypto.randomBytes(32).toString("hex");
  const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const newUser = await createUser(
    name.trim(),
    normalizedEmail,
    hashedPassword,
    verificationToken,
    verificationExpiresAt
  );

  try {
    await sendVerificationEmail(normalizedEmail, name.trim(), verificationToken);
  } catch (emailErr: any) {
    console.error("⚠️ Aviso: Falha ao enviar e-mail de verificação no cadastro:", emailErr);
    
  }

  return {
    user: newUser,
    message:
      "Cadastro realizado com sucesso! Enviamos um link de validação para o seu e-mail. Por favor, confirme seu e-mail para poder acessar a plataforma.",
    requiresVerification: true,
    email: normalizedEmail,
  };
};

export const loginUser = async (email: string, password: string) => {
  const normalizedEmail = email.toLowerCase().trim();
  const user = await findUserByEmail(normalizedEmail);
  if (!user) throw new Error("Credenciais inválidas");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Credenciais inválidas");

  if (!user.is_verified) {
    throw new AuthError(
      "Seu e-mail ainda não foi validado. Por favor, acerte o link enviado para sua caixa de entrada antes de acessar.",
      "EMAIL_NOT_VERIFIED",
      user.email
    );
  }

  const accessToken = jwt.sign(
    { id: user.user_id, name: user.name, email: user.email },
    config.jwtSecret,
    {
      expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"],
    }
  );

  const refreshToken = jwt.sign(
    { id: user.user_id },
    config.jwtSecretRefresh,
    {
      expiresIn: config.jwtRefreshExpiresIn as SignOptions["expiresIn"],
    }
  );

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.user_id,
      name: user.name,
      email: user.email,
    },
  };
};

export const verifyUserEmail = async (token: string) => {
  if (!token || typeof token !== "string") {
    throw new Error("Token de verificação não fornecido.");
  }

  const user = await findUserByVerificationToken(token.trim());
  if (!user) {
    throw new Error("Link de validação inválido ou já utilizado.");
  }

  if (
    user.verification_token_expires_at &&
    new Date(user.verification_token_expires_at) < new Date()
  ) {
    throw new Error(
      "O link de validação expirou. Solicite um novo e-mail de confirmação."
    );
  }

  const updatedUser = await markUserAsVerified(user.user_id);

  const accessToken = jwt.sign(
    { id: updatedUser.user_id, name: updatedUser.name, email: updatedUser.email },
    config.jwtSecret,
    {
      expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"],
    }
  );

  const refreshToken = jwt.sign(
    { id: updatedUser.user_id },
    config.jwtSecretRefresh,
    {
      expiresIn: config.jwtRefreshExpiresIn as SignOptions["expiresIn"],
    }
  );

  return {
    message: "E-mail validado com sucesso! Sua conta está ativada.",
    accessToken,
    refreshToken,
    user: updatedUser,
  };
};

export const resendVerificationEmailToken = async (email: string) => {
  if (!email) {
    throw new Error("Por favor, informe seu e-mail.");
  }

  const normalizedEmail = email.toLowerCase().trim();
  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    
    return {
      message:
        "Se o e-mail informado estiver cadastrado, um novo link de validação foi enviado.",
    };
  }

  if (user.is_verified) {
    return {
      message: "Este e-mail já foi validado. Você já pode acessar a plataforma.",
      alreadyVerified: true,
    };
  }

  const verificationToken = crypto.randomBytes(32).toString("hex");
  const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await setVerificationToken(user.user_id, verificationToken, verificationExpiresAt);
  await sendVerificationEmail(user.email, user.name, verificationToken);

  return {
    message: "Novo e-mail de validação enviado com sucesso! Verifique sua caixa de entrada.",
  };
};

export const forgotPassword = async (email: string) => {
  if (!email) {
    throw new Error("Por favor, informe seu e-mail.");
  }

  const normalizedEmail = email.toLowerCase().trim();
  const user = await findUserByEmail(normalizedEmail);

  if (user) {
    
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetExpiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await setPasswordResetToken(user.user_id, resetToken, resetExpiresAt);

    try {
      await sendPasswordResetEmail(user.email, user.name, resetToken);
    } catch (emailErr) {
      console.error("❌ Erro ao enviar e-mail de recuperação de senha:", emailErr);
      throw new Error("Não foi possível enviar o e-mail de recuperação. Tente novamente mais tarde.");
    }
  }

  return {
    message:
      "Se o e-mail informado estiver cadastrado em nossa plataforma, você receberá instruções para redefinir sua senha em instantes.",
  };
};

export const resetPassword = async (token: string, newPassword: string) => {
  if (!token || typeof token !== "string") {
    throw new Error("Token de recuperação não fornecido.");
  }

  if (!newPassword || newPassword.length < 6) {
    throw new Error("A nova senha deve conter no mínimo 6 caracteres.");
  }

  const user = await findUserByResetToken(token.trim());
  if (!user) {
    throw new Error("Link de recuperação inválido ou já utilizado.");
  }

  if (
    user.reset_password_expires_at &&
    new Date(user.reset_password_expires_at) < new Date()
  ) {
    throw new Error(
      "O link de recuperação expirou. Solicite uma nova recuperação de senha."
    );
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await resetUserPassword(user.user_id, hashedPassword);

  return {
    message: "Senha redefinida com sucesso! Você já pode acessar sua conta com a nova senha.",
  };
};

export const refreshUserToken = async (refreshToken: string) => {
  let payload: any;

  try {
    payload = jwt.verify(refreshToken, config.jwtSecretRefresh);
  } catch (err) {
    throw new Error("Refresh token inválido ou expirado.");
  }

  const userId = payload.id;
  if (!userId || typeof userId !== "string") {
    throw new Error("Payload do token inválido.");
  }

  const user = await findUserById(userId);
  if (!user) {
    throw new Error("Usuário associado ao token não encontrado.");
  }

  if (!user.is_verified) {
    throw new AuthError(
      "E-mail não validado.",
      "EMAIL_NOT_VERIFIED",
      user.email
    );
  }

  const accessToken = jwt.sign(
    { id: user.user_id, name: user.name, email: user.email },
    config.jwtSecret,
    {
      expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"],
    }
  );

  return { accessToken };
};

export const updateUser = async (
  userId: string,
  name?: string,
  email?: string,
  oldPassword?: string,
  newPassword?: string
) => {
  const currentUser = await findUserById(userId);
  if (!currentUser) {
    throw new Error("Usuário não encontrado");
  }

  if (
    email !== undefined &&
    email.toLowerCase().trim() !== currentUser.email.toLowerCase().trim()
  ) {
    throw new Error("A alteração do endereço de e-mail não é permitida.");
  }

  const updateData: {
    name?: string;
    password?: string;
  } = {};

  if (name !== undefined) {
    const trimmedName = name.trim();
    if (!trimmedName) {
      throw new Error("O nome de usuário não pode ficar em branco.");
    }
    updateData.name = trimmedName;
  }

  if (newPassword !== undefined) {
    if (!oldPassword) {
      throw new Error("Senha atual é necessária para alterar a senha");
    }

    const passwordMatch = await bcrypt.compare(
      oldPassword,
      currentUser.password
    );
    if (!passwordMatch) {
      throw new Error("Senha atual incorreta");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    updateData.password = hashedPassword;
  }

  if (Object.keys(updateData).length === 0) {
    throw new Error("Nenhum campo para atualizar");
  }

  const updatedUser = await update(userId, updateData);
  return updatedUser;
};

export const deleteUserAndRelatedData = async (userId: string) => {
  const user = await findUserById(userId);
  if (!user) {
    throw new Error("Usuário não encontrado");
  }

  return await deleteUser(userId);
};
