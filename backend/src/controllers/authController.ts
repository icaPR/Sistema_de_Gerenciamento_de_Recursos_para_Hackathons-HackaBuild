import { Request, Response } from "express";
import {
  registerUser,
  loginUser,
  deleteUserAndRelatedData,
  updateUser,
  refreshUserToken,
  verifyUserEmail,
  resendVerificationEmailToken,
  forgotPassword as forgotPasswordService,
  resetPassword as resetPasswordService,
  AuthError,
} from "../services/authService";

const isProduction = process.env.NODE_ENV === "production";

export const cookieOptionsAccess = {
  httpOnly: true,
  secure: isProduction,
  sameSite: (isProduction ? "none" : "lax") as "none" | "lax",
  maxAge: 60 * 60 * 1000, 
  path: "/",
};

export const cookieOptionsRefresh = {
  httpOnly: true,
  secure: isProduction,
  sameSite: (isProduction ? "none" : "lax") as "none" | "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, 
  path: "/",
};

export const cookieClearOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: (isProduction ? "none" : "lax") as "none" | "lax",
  path: "/",
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios." });
    }

    const result = await registerUser(name, email, password);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "E-mail e senha são obrigatórios." });
    }

    const data = await loginUser(email, password);

    res.cookie("accessToken", data.accessToken, cookieOptionsAccess);
    res.cookie("refreshToken", data.refreshToken, cookieOptionsRefresh);

    res.json(data);
  } catch (err: any) {
    if (err instanceof AuthError || err.code === "EMAIL_NOT_VERIFIED") {
      return res.status(403).json({
        error: "EMAIL_NOT_VERIFIED",
        message: err.message,
        email: err.email,
      });
    }
    res.status(400).json({ error: err.message });
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  try {
    const token = (req.body.token || req.query.token) as string;
    if (!token) {
      return res.status(400).json({ error: "Token de validação não informado." });
    }

    const result = await verifyUserEmail(token);

    if (result.accessToken) {
      res.cookie("accessToken", result.accessToken, cookieOptionsAccess);
    }
    if (result.refreshToken) {
      res.cookie("refreshToken", result.refreshToken, cookieOptionsRefresh);
    }

    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const resendVerification = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "E-mail é obrigatório." });
    }

    const result = await resendVerificationEmailToken(email);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "E-mail é obrigatório." });
    }

    const result = await forgotPasswordService(email);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body;
    if (!token || !password) {
      return res.status(400).json({ error: "Token e nova senha são obrigatórios." });
    }

    const result = await resetPasswordService(token, password);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const refreshToken = async (req: Request, res: Response) => {
  try {
    const token = (req.cookies?.refreshToken || req.headers["x-refresh-token"]) as string | undefined;

    if (!token) {
      return res.status(401).json({ error: "Nenhum refresh token fornecido" });
    }

    const { accessToken } = await refreshUserToken(token);

    res.cookie("accessToken", accessToken, cookieOptionsAccess);
    res.json({ accessToken });
  } catch (err: any) {
    if (err instanceof AuthError || err.code === "EMAIL_NOT_VERIFIED") {
      return res.status(403).json({ error: "EMAIL_NOT_VERIFIED", message: err.message });
    }
    res.status(401).json({ error: err.message });
  }
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie("accessToken", cookieClearOptions);
  res.clearCookie("refreshToken", cookieClearOptions);
  res.json({ message: "Logout realizado com sucesso." });
};

export const getMe = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: "Não autenticado." });
  }
  res.json({ user: req.user });
};

export const update = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    const { name, email, oldPassword, newPassword } = req.body;

    if (
      email !== undefined &&
      req.user?.email &&
      email.toLowerCase().trim() !== req.user.email.toLowerCase().trim()
    ) {
      return res
        .status(400)
        .json({ error: "A alteração do endereço de e-mail não é permitida." });
    }

    const updatedUser = await updateUser(
      userId,
      name,
      email,
      oldPassword,
      newPassword
    );
    res.json({ message: "Usuário atualizado com sucesso", user: updatedUser });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const del = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    await deleteUserAndRelatedData(userId);

    res.clearCookie("accessToken", cookieClearOptions);
    res.clearCookie("refreshToken", cookieClearOptions);

    res.json({
      message: "Usuário e todos os dados relacionados excluídos com sucesso.",
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
