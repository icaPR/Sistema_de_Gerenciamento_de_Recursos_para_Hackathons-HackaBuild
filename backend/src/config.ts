import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  db: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtSecretRefresh: process.env.JWT_SECRET_REFRESH as string,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN as string,
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN as string,
  resendApiKey: process.env.RESEND_API_KEY as string,
  emailFrom: process.env.EMAIL_FROM || "HackaBuild <nao-responda@icapr.com.br>",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
};
