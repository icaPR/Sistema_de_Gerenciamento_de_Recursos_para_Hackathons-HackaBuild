
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";

export interface TokenPayload {
  id: string;
  name: string;
  email: string;
}

export const protect = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const headerToken = authHeader?.split(" ")[1]; 
  const token = req.cookies?.accessToken || req.cookies?.token || headerToken;

  if (!token) {
    return res
      .status(401)
      .json({ message: "Acesso negado. Nenhum token fornecido." });
  }

  try {
    
    const user = jwt.verify(token, config.jwtSecret) as TokenPayload;
    if (typeof user?.id !== "string" || !user.id) {
      throw new Error("Invalid token payload");
    }

    req.user = user;
    next(); 
  } catch (err) {
    
    return res.status(401).json({ message: "Token inválido ou expirado." });
  }
};

export const optionalProtect = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const headerToken = authHeader?.split(" ")[1];
  const token = req.cookies?.accessToken || req.cookies?.token || headerToken;

  if (!token) {
    return next();
  }

  try {
    const user = jwt.verify(token, config.jwtSecret) as TokenPayload;
    if (typeof user?.id === "string" && user.id) {
      req.user = user;
    }
  } catch {
    
  }
  next();
};
