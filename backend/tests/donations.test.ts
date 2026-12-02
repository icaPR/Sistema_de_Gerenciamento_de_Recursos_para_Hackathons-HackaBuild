import {
  createDonation,
  getProjectDonations,
  updateDonation,
  deleteDonation,
} from "../src/services/donationsService";
import { createProject } from "../src/services/projectService";
import { inviteUserToProject } from "../src/services/userPermissionService";
import { createTestUser, cleanupTestData } from "./testHelper";

describe("💰 Testes Críticos de Doações e Patrocínios (Donations Service)", () => {
  const testEmails: string[] = [];

  afterEach(async () => {
    await cleanupTestData(testEmails);
    testEmails.length = 0;
  });

  it("deve permitir que o criador registre uma doação no projeto", async () => {
    const email = `criador-don-${Date.now()}@test.com`;
    testEmails.push(email);

    const { user } = await createTestUser({ email });
    const project = await createProject("Hackathon Finanças", "Desc", user.user_id, true);

    const donation = await createDonation(
      {
        project_id: project.project_id,
        donor_name: "Empresa Patrocinadora S.A.",
        amount: 5000.0,
        notes: "Cota Ouro",
        is_public: true,
      },
      user.user_id
    );

    expect(donation).toBeDefined();
    expect(donation.donor_name).toBe("Empresa Patrocinadora S.A.");
    expect(Number(donation.amount)).toBe(5000.0);
    expect(donation.recorded_by).toBe(user.user_id);
  });

  it("deve bloquear registro de doação por usuário sem permissão can_manage_donations", async () => {
    const emailDono = `dono-don-block-${Date.now()}@test.com`;
    const emailSemPerm = `sem-perm-don-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailSemPerm);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: semPerm } = await createTestUser({ email: emailSemPerm });

    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    await expect(
      createDonation(
        {
          project_id: project.project_id,
          donor_name: "Tentativa Bloqueada",
          amount: 1000.0,
        },
        semPerm.user_id
      )
    ).rejects.toThrow("Acesso negado. Você não tem permissão para gerenciar doações.");
  });

  it("deve permitir que usuário com permissão can_manage_donations registre doação", async () => {
    const emailDono = `dono-don-allow-${Date.now()}@test.com`;
    const emailColab = `colab-don-allow-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailColab);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: colab } = await createTestUser({ email: emailColab });

    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    await inviteUserToProject(
      project.project_id,
      emailColab,
      { can_edit: false, can_invite: false, can_manage_donations: true, can_manage_materials: false },
      dono.user_id
    );

    const donation = await createDonation(
      {
        project_id: project.project_id,
        donor_name: "Patrocinador Local",
        amount: 2500.0,
      },
      colab.user_id
    );

    expect(donation).toBeDefined();
    expect(donation.donor_name).toBe("Patrocinador Local");
    expect(Number(donation.amount)).toBe(2500.0);
  });

  it("deve listar doações de projeto público para visitantes", async () => {
    const emailDono = `dono-don-pub-${Date.now()}@test.com`;
    testEmails.push(emailDono);

    const { user: dono } = await createTestUser({ email: emailDono });
    const project = await createProject("Projeto Doação Aberto", "Desc", dono.user_id, true);

    await createDonation(
      {
        project_id: project.project_id,
        donor_name: "Doador Comunitário",
        amount: 300.0,
      },
      dono.user_id
    );

    // Visitante anônimo (userId = 0)
    const list = await getProjectDonations(project.project_id, "");
    expect(list.length).toBe(1);
    expect(list[0].donor_name).toBe("Doador Comunitário");
  });

  it("deve bloquear listagem de doações de projeto privado para não autorizados", async () => {
    const emailDono = `dono-don-priv-${Date.now()}@test.com`;
    testEmails.push(emailDono);

    const { user: dono } = await createTestUser({ email: emailDono });
    const project = await createProject("Projeto Privado", "Desc", dono.user_id, false);

    await createDonation(
      {
        project_id: project.project_id,
        donor_name: "Aporte Secreto",
        amount: 50000.0,
      },
      dono.user_id
    );

    await expect(getProjectDonations(project.project_id, "usuario-sem-permissao")).rejects.toThrow(
      "Acesso negado. Este projeto é privado e você não tem permissão."
    );
  });

  it("deve permitir atualização e deleção de doação pelo gestor", async () => {
    const emailDono = `dono-upd-don-${Date.now()}@test.com`;
    testEmails.push(emailDono);

    const { user: dono } = await createTestUser({ email: emailDono });
    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    const donation = await createDonation(
      {
        project_id: project.project_id,
        donor_name: "Patrocinador Inicial",
        amount: 1000.0,
      },
      dono.user_id
    );

    // Atualiza valor
    const updated = await updateDonation(
      donation.donation_id!,
      { amount: 1500.0, notes: "Valor ajustado com taxa" },
      project.project_id,
      dono.user_id
    );
    expect(Number(updated.amount)).toBe(1500.0);

    // Deleta doação
    await deleteDonation(donation.donation_id!, project.project_id, dono.user_id);

    const list = await getProjectDonations(project.project_id, dono.user_id);
    expect(list.length).toBe(0);
  });
});
