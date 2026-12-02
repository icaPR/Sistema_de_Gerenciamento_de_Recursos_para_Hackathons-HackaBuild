import {
  registerUser,
  loginUser,
  verifyUserEmail,
  forgotPassword,
  resetPassword,
  AuthError,
} from "../src/services/authService";
import { prisma } from "../src/database";
import { createTestUser, cleanupTestData } from "./testHelper";

jest.mock("../src/services/emailService", () => ({
  sendVerificationEmail: jest.fn().mockResolvedValue({}),
  sendPasswordResetEmail: jest.fn().mockResolvedValue({}),
}));

describe("🔐 Testes Críticos de Autenticação (Auth Service)", () => {
  const testEmails: string[] = [];

  afterEach(async () => {
    await cleanupTestData(testEmails);
    testEmails.length = 0;
  });

  describe("registerUser", () => {
    it("deve registrar um novo usuário com senha criptografada e is_verified = false", async () => {
      const email = `novo-user-${Date.now()}@test.com`;
      testEmails.push(email);

      const result = await registerUser("Novo Usuário", email, "senhaForte123");

      expect(result).toHaveProperty("user");
      expect(result.user.name).toBe("Novo Usuário");
      expect(result.user.email).toBe(email);
      expect(result.user.is_verified).toBe(false);

      // Verifica se o usuário foi salvo no banco via Prisma
      const dbUser = await prisma.user.findUnique({ where: { email } });
      expect(dbUser).not.toBeNull();
      expect(dbUser?.verification_token).toBeDefined();
      expect(dbUser?.password).not.toBe("senhaForte123"); // Senha deve estar hasheada
    });

    it("deve normalizar e-mail com espaços e letras maiúsculas", async () => {
      const emailRaw = `  UsuArio-Trim-${Date.now()}@Test.COM  `;
      const expectedEmail = emailRaw.toLowerCase().trim();
      testEmails.push(expectedEmail);

      const result = await registerUser("Usuário Trim", emailRaw, "senha123");
      expect(result.user.email).toBe(expectedEmail);
    });

    it("deve rejeitar cadastro com e-mail duplicado", async () => {
      const email = `duplicado-${Date.now()}@test.com`;
      testEmails.push(email);

      await registerUser("Primeiro", email, "senha123");

      await expect(
        registerUser("Segundo", email, "outraSenha")
      ).rejects.toThrow("Usuário já existe com este e-mail.");
    });
  });

  describe("loginUser", () => {
    it("deve permitir login com sucesso para usuário com e-mail verificado", async () => {
      const email = `login-ok-${Date.now()}@test.com`;
      testEmails.push(email);

      await createTestUser({ email, password: "minhaSenha123", is_verified: true });

      const data = await loginUser(email, "minhaSenha123");

      expect(data).toHaveProperty("accessToken");
      expect(data).toHaveProperty("refreshToken");
      expect(data.user.email).toBe(email);
    });

    it("deve BLOQUEAR login com código EMAIL_NOT_VERIFIED se o usuário não tiver e-mail verificado", async () => {
      const email = `nao-verificado-${Date.now()}@test.com`;
      testEmails.push(email);

      await createTestUser({ email, password: "senha123", is_verified: false });

      await expect(loginUser(email, "senha123")).rejects.toThrow(AuthError);

      try {
        await loginUser(email, "senha123");
      } catch (err: any) {
        expect(err.code).toBe("EMAIL_NOT_VERIFIED");
        expect(err.email).toBe(email);
      }
    });

    it("deve rejeitar login com senha incorreta", async () => {
      const email = `senha-errada-${Date.now()}@test.com`;
      testEmails.push(email);

      await createTestUser({ email, password: "senhaCorreta", is_verified: true });

      await expect(loginUser(email, "senhaIncorreta")).rejects.toThrow(
        "Credenciais inválidas"
      );
    });

    it("deve rejeitar login com e-mail inexistente", async () => {
      await expect(
        loginUser("inexistente-xyz@test.com", "qualquerSenha")
      ).rejects.toThrow("Credenciais inválidas");
    });
  });

  describe("verifyUserEmail", () => {
    it("deve validar o e-mail quando o token for válido e marcar is_verified = true", async () => {
      const email = `valida-token-${Date.now()}@test.com`;
      testEmails.push(email);

      await registerUser("Validador", email, "senha123");
      const dbUser = await prisma.user.findUnique({ where: { email } });
      const token = dbUser?.verification_token;

      expect(token).toBeDefined();

      const res = await verifyUserEmail(token!);
      expect(res.user.is_verified).toBe(true);

      const updatedUser = await prisma.user.findUnique({ where: { email } });
      expect(updatedUser?.is_verified).toBe(true);
      expect(updatedUser?.verification_token).toBeNull();
    });

    it("deve rejeitar validação de token inexistente ou inválido", async () => {
      await expect(verifyUserEmail("token-invalido-12345")).rejects.toThrow(
        "Link de validação inválido ou já utilizado."
      );
    });
  });

  describe("forgotPassword & resetPassword", () => {
    it("deve gerar token de redefinição e permitir alteração de senha", async () => {
      const email = `reset-${Date.now()}@test.com`;
      testEmails.push(email);

      await createTestUser({ email, password: "senhaAntiga", is_verified: true });

      await forgotPassword(email);

      const dbUser = await prisma.user.findUnique({ where: { email } });
      expect(dbUser?.reset_password_token).toBeDefined();

      const resetRes = await resetPassword(
        dbUser!.reset_password_token!,
        "novaSenhaSecreta99"
      );
      expect(resetRes.message).toContain("Senha redefinida");

      // Agora deve conseguir logar com a nova senha
      const loginRes = await loginUser(email, "novaSenhaSecreta99");
      expect(loginRes.accessToken).toBeDefined();

      // Senha antiga deve falhar
      await expect(loginUser(email, "senhaAntiga")).rejects.toThrow(
        "Credenciais inválidas"
      );
    });
  });
});
