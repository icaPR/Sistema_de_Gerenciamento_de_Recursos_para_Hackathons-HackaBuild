import {
  createMaterial,
  getProjectMaterials,
  updateMaterial,
  deleteMaterial,
} from "../src/services/materialService";
import { createProject } from "../src/services/projectService";
import { inviteUserToProject } from "../src/services/userPermissionService";
import { createTestUser, cleanupTestData } from "./testHelper";

describe("📦 Testes Críticos de Materiais (Material Service)", () => {
  const testEmails: string[] = [];

  afterEach(async () => {
    await cleanupTestData(testEmails);
    testEmails.length = 0;
  });

  it("deve permitir que o criador adicione material ao projeto", async () => {
    const email = `criador-mat-${Date.now()}@test.com`;
    testEmails.push(email);

    const { user } = await createTestUser({ email });
    const project = await createProject("Projeto Maker", "Desc", user.user_id, true);

    const material = await createMaterial(project.project_id, user.user_id, {
      item: "Arduino Uno R3",
      quantidade: 5,
      valor_unitario: 50.0,
      frete: 15.0,
      valor_total: 265.0,
      status: "pendente",
    });

    expect(material).toBeDefined();
    expect(material.item).toBe("Arduino Uno R3");
    expect(material.quantidade).toBe(5);
    expect(Number(material.valor_unitario)).toBe(50.0);
  });

  it("deve bloquear adição de material por usuário sem permissão can_manage_materials", async () => {
    const emailDono = `dono-mat-block-${Date.now()}@test.com`;
    const emailSemPerm = `sem-perm-mat-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailSemPerm);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: semPerm } = await createTestUser({ email: emailSemPerm });

    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    await expect(
      createMaterial(project.project_id, semPerm.user_id, {
        item: "Sensor Ultrassônico",
        quantidade: 2,
      })
    ).rejects.toThrow("Você não tem permissão para adicionar materiais");
  });

  it("deve permitir que usuário com permissão can_manage_materials adicione material", async () => {
    const emailDono = `dono-mat-allow-${Date.now()}@test.com`;
    const emailColab = `colab-mat-allow-${Date.now()}@test.com`;
    testEmails.push(emailDono, emailColab);

    const { user: dono } = await createTestUser({ email: emailDono });
    const { user: colab } = await createTestUser({ email: emailColab });

    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    await inviteUserToProject(
      project.project_id,
      emailColab,
      { can_edit: false, can_invite: false, can_manage_donations: false, can_manage_materials: true },
      dono.user_id
    );

    const material = await createMaterial(project.project_id, colab.user_id, {
      item: "ESP32 Wi-Fi + Bluetooth",
      quantidade: 10,
      valor_unitario: 35.0,
    });

    expect(material).toBeDefined();
    expect(material.item).toBe("ESP32 Wi-Fi + Bluetooth");
  });

  it("deve listar materiais de projeto público para qualquer visitante", async () => {
    const emailDono = `dono-mat-pub-${Date.now()}@test.com`;
    testEmails.push(emailDono);

    const { user: dono } = await createTestUser({ email: emailDono });
    const project = await createProject("Projeto Aberto", "Desc", dono.user_id, true);

    await createMaterial(project.project_id, dono.user_id, {
      item: "Filamento PLA 1kg",
      quantidade: 3,
    });

    // Visitante anônimo (userId = 0)
    const list = await getProjectMaterials(project.project_id, "");
    expect(list.length).toBe(1);
    expect(list[0].item).toBe("Filamento PLA 1kg");
  });

  it("deve bloquear listagem de materiais de projeto privado para não autorizados", async () => {
    const emailDono = `dono-mat-priv-${Date.now()}@test.com`;
    testEmails.push(emailDono);

    const { user: dono } = await createTestUser({ email: emailDono });
    const project = await createProject("Projeto Privado", "Desc", dono.user_id, false);

    await createMaterial(project.project_id, dono.user_id, {
      item: "Peça Secreta",
      quantidade: 1,
    });

    await expect(getProjectMaterials(project.project_id, "usuario-sem-permissao")).rejects.toThrow(
      "Acesso negado. Este projeto é privado e você não tem permissão."
    );
  });

  it("deve permitir atualização e deleção de material por gestor autorizado", async () => {
    const emailDono = `dono-upd-mat-${Date.now()}@test.com`;
    testEmails.push(emailDono);

    const { user: dono } = await createTestUser({ email: emailDono });
    const project = await createProject("Projeto", "Desc", dono.user_id, false);

    const mat = await createMaterial(project.project_id, dono.user_id, {
      item: "Bateria LiPo",
      quantidade: 2,
      status: "pendente",
    });

    // Atualiza status para concluido
    const updated = await updateMaterial(mat.item_id, dono.user_id, {
      status: "concluido",
      quantidade: 4,
    });
    expect(updated.status).toBe("concluido");
    expect(updated.quantidade).toBe(4);

    // Deleta o material
    await deleteMaterial(mat.item_id, dono.user_id);

    const list = await getProjectMaterials(project.project_id, dono.user_id);
    expect(list.length).toBe(0);
  });
});
