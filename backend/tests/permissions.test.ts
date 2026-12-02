import {
  inviteUserToProject,
  getMyProjectPermissions,
  getProjectPermissions,
  updateUserPermission,
  removeUserFromProject,
} from "../src/services/userPermissionService";
import { createProject } from "../src/services/projectService";
import { createTestUser, cleanupTestData } from "./testHelper";

describe("👥 Testes Críticos de Permissões e Gestão de Membros (Permissions Service)", () => {
  const testEmails: string[] = [];

  afterEach(async () => {
    await cleanupTestData(testEmails);
    testEmails.length = 0;
  });

  it("deve permitir que o criador convide um usuário com permissões granulares", async () => {
    const emailDono = `dono-perm-${Date.now()}@test.com`;
    const emailMembro = `membro-perm-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailMembro);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: membro } = await createTestUser({ email: emailMembro });

    const project = await createProject(
      "Projeto Permissões",
      "Desc",
      dono.user_id,
      false
    );

    const perm = await inviteUserToProject(
      project.project_id,
      emailMembro,
      {
        can_edit: false,
        can_invite: false,
        can_manage_donations: true, // Apenas doações
        can_manage_materials: false,
      },
      dono.user_id
    );

    expect(perm).toBeDefined();
    expect(perm.can_manage_donations).toBe(true);
    expect(perm.can_manage_materials).toBe(false);
  });

  it("deve bloquear convite se o solicitante não tiver permissão can_invite", async () => {
    const emailDono = `dono-inv-${Date.now()}@test.com`;
    const emailColabSemConvite = `colab-no-inv-${Date.now()}@test.com`;
    const emailAlvo = `alvo-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailColabSemConvite, emailAlvo);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: colab } = await createTestUser({ email: emailColabSemConvite });
    await createTestUser({ email: emailAlvo });

    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    // Concede permissão ao colab, mas sem can_invite
    await inviteUserToProject(
      project.project_id,
      emailColabSemConvite,
      { can_edit: true, can_invite: false, can_manage_donations: false, can_manage_materials: false },
      dono.user_id
    );

    // Colab tenta convidar outra pessoa: deve ser barrado
    await expect(
      inviteUserToProject(
        project.project_id,
        emailAlvo,
        { can_edit: true },
        colab.user_id
      )
    ).rejects.toThrow("Você não tem permissão para convidar usuários");
  });

  it("deve retornar permissões totais para o criador em getMyProjectPermissions", async () => {
    const emailDono = `dono-myperm-${Date.now()}@test.com`;
    testEmails.push(emailDono);

    const { user: dono } = await createTestUser({ email: emailDono });
    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    const myPerms = await getMyProjectPermissions(project.project_id, dono.user_id);

    expect(myPerms.length).toBe(1);
    expect(myPerms[0].can_edit).toBe(true);
    expect(myPerms[0].can_invite).toBe(true);
    expect(myPerms[0].can_manage_donations).toBe(true);
    expect(myPerms[0].can_manage_materials).toBe(true);
  });

  it("deve permitir atualizar e remover permissões de um colaborador", async () => {
    const emailDono = `dono-updperm-${Date.now()}@test.com`;
    const emailColab = `colab-updperm-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailColab);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: colab } = await createTestUser({ email: emailColab });

    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    await inviteUserToProject(
      project.project_id,
      emailColab,
      { can_edit: false, can_invite: false, can_manage_donations: false, can_manage_materials: false },
      dono.user_id
    );

    // Atualiza permissão para permitir editar materiais
    const updated = await updateUserPermission(
      project.project_id,
      colab.user_id,
      dono.user_id,
      { can_manage_materials: true }
    );
    expect(updated.can_manage_materials).toBe(true);

    // Remove usuário do projeto
    await removeUserFromProject(project.project_id, colab.user_id, dono.user_id);

    const myPermsAposRemover = await getMyProjectPermissions(project.project_id, colab.user_id);
    expect(myPermsAposRemover.length).toBe(0);
  });
});
