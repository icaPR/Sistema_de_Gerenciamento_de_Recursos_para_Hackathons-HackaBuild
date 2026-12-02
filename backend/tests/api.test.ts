import request from "supertest";
import { app } from "../src/index";
import { createProject } from "../src/services/projectService";
import { createTestUser, cleanupTestData } from "./testHelper";

describe("🌐 Testes Automatizados de Integração da API HTTP (Supertest)", () => {
  const testEmails: string[] = [];

  afterEach(async () => {
    await cleanupTestData(testEmails);
    testEmails.length = 0;
  });

  it("GET /projects/public/all deve retornar 200 e lista de projetos públicos", async () => {
    const res = await request(app).get("/projects/public/all");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("GET /projects/private/all deve retornar 401 sem token e 200 com token", async () => {
    
    const resSemToken = await request(app).get("/projects/private/all");
    expect(resSemToken.status).toBe(401);

    const email = `api-user-${Date.now()}@test.com`;
    testEmails.push(email);
    const { token } = await createTestUser({ email });

    const resComToken = await request(app)
      .get("/projects/private/all")
      .set("Authorization", `Bearer ${token}`);

    expect(resComToken.status).toBe(200);
    expect(Array.isArray(resComToken.body)).toBe(true);
  });

  it("GET /projects/:id deve retornar 200 para o dono de projeto privado e 403 para terceiros", async () => {
    const emailDono = `api-dono-${Date.now()}@test.com`;
    const emailEstranho = `api-estranho-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailEstranho);

    const { user: dono, token: tokenDono } = await createTestUser({ email: emailDono });
    const { token: tokenEstranho } = await createTestUser({ email: emailEstranho });

    const project = await createProject(
      "Projeto Privado API",
      "Desc",
      dono.user_id,
      false // Privado
    );

    // Dono acessa com token
    const resDono = await request(app)
      .get(`/projects/${project.project_id}`)
      .set("Authorization", `Bearer ${tokenDono}`);

    expect(resDono.status).toBe(200);
    expect(resDono.body.name).toBe("Projeto Privado API");

    // Terceiro tenta acessar sem permissão
    const resEstranho = await request(app)
      .get(`/projects/${project.project_id}`)
      .set("Authorization", `Bearer ${tokenEstranho}`);

    expect(resEstranho.status).toBe(403);
    expect(resEstranho.body.error).toContain("Acesso negado");

    // Anônimo sem token
    const resAnonimo = await request(app).get(`/projects/${project.project_id}`);
    expect(resAnonimo.status).toBe(403);
  });

  it("GET /permissions/my/:id deve retornar as permissões completas do dono", async () => {
    const email = `api-perm-dono-${Date.now()}@test.com`;
    testEmails.push(email);

    const { user, token } = await createTestUser({ email });
    const project = await createProject("Projeto Perm API", "Desc", user.user_id, false);

    const res = await request(app)
      .get(`/permissions/my/${project.project_id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
    expect(res.body[0].can_edit).toBe(true);
    expect(res.body[0].can_invite).toBe(true);
    expect(res.body[0].can_manage_donations).toBe(true);
    expect(res.body[0].can_manage_materials).toBe(true);
  });

  describe("🍪 Testes de Autenticação com Cookies HttpOnly", () => {
    it("POST /auth/login deve emitir cookies HttpOnly 'accessToken' e 'refreshToken'", async () => {
      const email = `cookie-login-${Date.now()}@test.com`;
      testEmails.push(email);

      await createTestUser({ email, password: "senhaSecreta123", is_verified: true });

      const res = await request(app)
        .post("/auth/login")
        .send({ email, password: "senhaSecreta123" });

      expect(res.status).toBe(200);

      const cookies = res.headers["set-cookie"];
      expect(cookies).toBeDefined();

      const cookieStr = Array.isArray(cookies) ? cookies.join("; ") : cookies;
      expect(cookieStr).toContain("accessToken=");
      expect(cookieStr).toContain("refreshToken=");
      expect(cookieStr).toContain("HttpOnly");
    });

    it("GET /auth/me deve autenticar com sucesso via Cookie accessToken", async () => {
      const email = `cookie-me-${Date.now()}@test.com`;
      testEmails.push(email);

      const { user, token } = await createTestUser({ email });

      const res = await request(app)
        .get("/auth/me")
        .set("Cookie", [`accessToken=${token}`]);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("user");
      expect(res.body.user.email).toBe(email);
      expect(res.body.user.id).toBe(user.user_id);
    });

    it("GET /auth/me sem cookie ou header deve retornar 401", async () => {
      const res = await request(app).get("/auth/me");
      expect(res.status).toBe(401);
    });

    it("POST /auth/logout deve limpar os cookies de autenticação", async () => {
      const res = await request(app).post("/auth/logout");
      expect(res.status).toBe(200);
      expect(res.body.message).toContain("Logout realizado");

      const cookies = res.headers["set-cookie"];
      expect(cookies).toBeDefined();
      const cookieStr = Array.isArray(cookies) ? cookies.join("; ") : cookies;
      // Cookies limpos geralmente têm expires no passado ou max-age=0
      expect(cookieStr).toContain("accessToken=;");
      expect(cookieStr).toContain("refreshToken=;");
    });
  });
});
