import {
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
  getUserProjectsWithPermissions,
} from "../src/services/projectService";
import { createUserPermission } from "../src/models/userPermissionModel";
import { prisma } from "../src/database";
import { createTestUser, cleanupTestData } from "./testHelper";

describe("📁 Testes Críticos de Projetos e Controle de Acesso (Project Service)", () => {
  const testEmails: string[] = [];

  afterEach(async () => {
    await cleanupTestData(testEmails);
    testEmails.length = 0;
  });

  it("deve criar um projeto e atribuir automaticamente permissões totais ao criador", async () => {
    const email = `criador-${Date.now()}@test.com`;
    testEmails.push(email);

    const { user } = await createTestUser({ email });

    const project = await createProject(
      "Hackathon de Teste Prisma",
      "Descrição de teste",
      user.user_id,
      false, // Projeto privado
      "contato@hacka.com",
      "+5511999999999",
      "pix@hacka.com"
    );

    expect(project).toBeDefined();
    expect(project.name).toBe("Hackathon de Teste Prisma");
    expect(project.creator_id).toBe(user.user_id);
    expect(project.is_public).toBe(false);

    // REGRA CRÍTICA: Criador DEVE ter registro em user_permissions com todas as flags true
    const permission = await prisma.userPermission.findUnique({
      where: {
        project_id_user_id: {
          project_id: project.project_id,
          user_id: user.user_id,
        },
      },
    });

    expect(permission).not.toBeNull();
    expect(permission?.can_edit).toBe(true);
    expect(permission?.can_invite).toBe(true);
    expect(permission?.can_manage_donations).toBe(true);
    expect(permission?.can_manage_materials).toBe(true);
  });

  it("deve permitir que qualquer usuário (mesmo anônimo) acesse um projeto público", async () => {
    const email = `criador-pub-${Date.now()}@test.com`;
    testEmails.push(email);

    const { user } = await createTestUser({ email });
    const project = await createProject(
      "Projeto Público",
      "Aberto",
      user.user_id,
      true
    );

    // Visitante anônimo (userId = "")
    const resultAnonimo = await getProjectById(project.project_id, "");
    expect(resultAnonimo.project_id).toBe(project.project_id);

    // Outro usuário qualquer
    const resultOutro = await getProjectById(project.project_id, "usuario-inexistente");
    expect(resultOutro.project_id).toBe(project.project_id);
  });

  it("deve permitir acesso a projeto PRIVADO para o criador e colaboradores autorizados", async () => {
    const emailDono = `dono-priv-${Date.now()}@test.com`;
    const emailColab = `colab-priv-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailColab);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: colab } = await createTestUser({ email: emailColab });

    const project = await createProject(
      "Projeto Confidencial",
      "Segredo",
      dono.user_id,
      false // Privado
    );

    // 1. O dono/criador consegue acessar
    const resDono = await getProjectById(project.project_id, dono.user_id);
    expect(resDono.project_id).toBe(project.project_id);

    // 2. Colaborador antes de ter permissão: deve receber Acesso Negado
    await expect(
      getProjectById(project.project_id, colab.user_id)
    ).rejects.toThrow("Acesso negado");

    // 3. Concede permissão ao colaborador
    await createUserPermission(project.project_id, colab.user_id, {
      can_edit: true,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: false,
    });

    // 4. Agora o colaborador consegue acessar
    const resColab = await getProjectById(project.project_id, colab.user_id);
    expect(resColab.project_id).toBe(project.project_id);
  });

  it("deve bloquear acesso a projeto PRIVADO para visitantes anônimos e usuários sem permissão", async () => {
    const email = `privado-block-${Date.now()}@test.com`;
    testEmails.push(email);

    const { user } = await createTestUser({ email });
    const project = await createProject(
      "Projeto Fechado",
      "Privado",
      user.user_id,
      false
    );

    // Visitante anônimo (userId = "")
    await expect(getProjectById(project.project_id, "")).rejects.toThrow(
      "Acesso negado"
    );

    // Usuário não autorizado
    await expect(getProjectById(project.project_id, "usuario-sem-permissao")).rejects.toThrow(
      "Acesso negado"
    );
  });

  it("deve permitir que o criador atualize o projeto", async () => {
    const email = `update-proj-${Date.now()}@test.com`;
    testEmails.push(email);

    const { user } = await createTestUser({ email });
    const project = await createProject(
      "Nome Antigo",
      "Desc Antiga",
      user.user_id,
      false
    );

    const updated = await updateProject(project.project_id, user.user_id, {
      name: "Nome Novo Atualizado",
      is_public: true,
    });

    expect(updated?.name).toBe("Nome Novo Atualizado");
    expect(updated?.is_public).toBe(true);
  });

  it("deve permitir apenas ao criador deletar o projeto, rejeitando outros usuários", async () => {
    const emailDono = `dono-del-${Date.now()}@test.com`;
    const emailColab = `colab-del-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailColab);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: colab } = await createTestUser({ email: emailColab });

    const project = await createProject(
      "Projeto Para Deletar",
      "Desc",
      dono.user_id,
      false
    );

    // Colaborador tenta deletar: deve ser impedido
    await expect(
      deleteProject(project.project_id, colab.user_id)
    ).rejects.toThrow("Somente o criador pode deletar o projeto");

    // Dono deleta com sucesso
    await deleteProject(project.project_id, dono.user_id);

    const check = await prisma.project.findUnique({
      where: { project_id: project.project_id },
    });
    expect(check).toBeNull();
  });
});
