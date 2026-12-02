import { prisma, pool } from "../src/database";
import jwt, { SignOptions } from "jsonwebtoken";
import bcrypt from "bcrypt";
import { config } from "../src/config";

export async function createTestUser(params: {
  name?: string;
  email: string;
  password?: string;
  is_verified?: boolean;
}) {
  const password = params.password || "senha123";
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name: params.name || "Test User",
      email: params.email.toLowerCase().trim(),
      password: hashedPassword,
      is_verified: params.is_verified ?? true,
    },
  });

  const token = jwt.sign(
    { id: user.user_id, name: user.name, email: user.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"] }
  );

  return { user, token, rawPassword: password };
}

export async function cleanupTestData(userEmails: string[]) {
  if (userEmails.length === 0) return;

  const users = await prisma.user.findMany({
    where: { email: { in: userEmails.map((e) => e.toLowerCase().trim()) } },
    select: { user_id: true },
  });

  const userIds = users.map((u) => u.user_id);
  if (userIds.length === 0) return;

  await prisma.project.deleteMany({
    where: { creator_id: { in: userIds } },
  });

  await prisma.userPermission.deleteMany({
    where: { user_id: { in: userIds } },
  });

  await prisma.user.deleteMany({
    where: { user_id: { in: userIds } },
  });
}

export async function closeDatabaseConnections() {
  await prisma.$disconnect();
  await pool.end();
}
