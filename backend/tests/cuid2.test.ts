import request from "supertest";
import jwt from "jsonwebtoken";
import { app } from "../src/index";
import { config } from "../src/config";
import {
  pool,
  prisma,
  migrateLegacyIntegerIdsToCuid2,
} from "../src/database";
import { generateCuid2, isCuid2 } from "../src/utils/cuid2";
import { createTestUser, cleanupTestData } from "./testHelper";
import { createProject } from "../src/services/projectService";
import { createUserPermission } from "../src/models/userPermissionModel";
import { createMaterial } from "../src/services/materialService";
import { createDonation } from "../src/services/donationsService";

describe("🔐 Testes de Segurança e Formato CUID2 nos IDs", () => {
  const testEmails: string[] = [];

  afterEach(async () => {
    await cleanupTestData(testEmails);
    testEmails.length = 0;
  });

  it("generateCuid2 deve gerar identificadores únicos, URL-friendly e não sequenciais", () => {
    const generated = new Set<string>();
    for (let i = 0; i < 1000; i++) {
      const id = generateCuid2();
      expect(isCuid2(id)).toBe(true);
      expect(id).toMatch(/^[a-z][0-9a-z]{23}$/);
      expect(/^\d+$/.test(id)).toBe(false);
      generated.add(id);
    }
    expect(generated.size).toBe(1000);
  });

  it("isCuid2 deve rejeitar IDs numéricos legados e entradas malformadas", () => {
    expect(isCuid2(1)).toBe(false);
    expect(isCuid2("1")).toBe(false);
    expect(isCuid2("123456")).toBe(false);
    expect(isCuid2("")).toBe(false);
    expect(isCuid2("ABC123def456ghi789jkl012")).toBe(false);
    expect(isCuid2("a/b/c")).toBe(false);
    expect(isCuid2(null)).toBe(false);
    expect(isCuid2(undefined)).toBe(false);
  });

  it("todas as entidades criadas devem receber IDs CUID2 e responder normalmente nas rotas HTTP", async () => {
    const ownerEmail = `cuid-owner-${Date.now()}@test.com`;
    const memberEmail = `cuid-member-${Date.now()}@test.com`;
    testEmails.push(ownerEmail, memberEmail);

    const { user: owner, token: ownerToken } = await createTestUser({
      email: ownerEmail,
    });
    const { user: member, token: memberToken } = await createTestUser({
      email: memberEmail,
    });

    expect(isCuid2(owner.user_id)).toBe(true);
    expect(isCuid2(member.user_id)).toBe(true);
    expect(owner.user_id).not.toBe(member.user_id);

    const project = await createProject(
      "Projeto CUID2",
      "Descrição segura",
      owner.user_id,
      false
    );
    expect(isCuid2(project.project_id)).toBe(true);
    expect(project.creator_id).toBe(owner.user_id);

    const permission = await createUserPermission(
      project.project_id,
      member.user_id,
      {
        can_edit: false,
        can_invite: false,
        can_manage_donations: true,
        can_manage_materials: true,
      }
    );
    expect(isCuid2(permission.permission_id)).toBe(true);

    const material = await createMaterial(project.project_id, owner.user_id, {
      project_id: project.project_id,
      item: "Cabo HDMI",
      quantidade: 3,
      created_by: owner.user_id,
    });
    expect(isCuid2(material.item_id)).toBe(true);

    const donation = await createDonation(
      {
        project_id: project.project_id,
        donor_name: "Apoiador CUID2",
        amount: 350,
      },
      owner.user_id
    );
    expect(isCuid2(donation.donation_id)).toBe(true);

    // Rotas HTTP usando CUID2
    const projRes = await request(app)
      .get(`/projects/${project.project_id}`)
      .set("Authorization", `Bearer ${memberToken}`);
    expect(projRes.status).toBe(200);
    expect(projRes.body.project_id).toBe(project.project_id);

    const permRes = await request(app)
      .get(`/permissions/my/${project.project_id}`)
      .set("Authorization", `Bearer ${memberToken}`);
    expect(permRes.status).toBe(200);
    expect(permRes.body.permission_id).toBe(permission.permission_id);

    const matUpdateRes = await request(app)
      .put(`/materials/${material.item_id}`)
      .set("Authorization", `Bearer ${ownerToken}`)
      .send({ quantidade: 5 });
    expect(matUpdateRes.status).toBe(200);
    expect(matUpdateRes.body.item_id).toBe(material.item_id);

    const donUpdateRes = await request(app)
      .put(`/donations/project/${project.project_id}/${donation.donation_id}`)
      .set("Authorization", `Bearer ${ownerToken}`)
      .send({ amount: 500 });
    expect(donUpdateRes.status).toBe(200);
    expect(donUpdateRes.body.donation_id).toBe(donation.donation_id);
  });

  it("deve rejeitar JWT legado com id numérico em rotas protegidas e ignorar em rotas opcionais", async () => {
    const email = `legacy-jwt-${Date.now()}@test.com`;
    testEmails.push(email);
    const { user } = await createTestUser({ email });
    const privateProject = await createProject(
      "Projeto Privado JWT Legado",
      "Desc",
      user.user_id,
      false
    );

    const legacyToken = jwt.sign(
      { id: 1, name: "Legacy", email: "legacy@test.com" },
      config.jwtSecret,
      { expiresIn: "1h" }
    );

    const resPrivate = await request(app)
      .get("/projects/private/all")
      .set("Authorization", `Bearer ${legacyToken}`);
    expect(resPrivate.status).toBe(401);

    const resOptional = await request(app)
      .get(`/projects/${privateProject.project_id}`)
      .set("Authorization", `Bearer ${legacyToken}`);
    expect(resOptional.status).toBe(403);
  });

  it("migrateLegacyIntegerIdsToCuid2 deve migrar schema inteiro (SERIAL) preservando dados e FKs", async () => {
    const schemaName = `test_legacy_mig_${Date.now()}`;
    await pool.query(`CREATE SCHEMA "${schemaName}";`);

    try {
      await pool.query(`
        CREATE TABLE "${schemaName}".users (
          user_id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          name VARCHAR(100) NOT NULL
        );

        CREATE TABLE "${schemaName}".projects (
          project_id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          creator_id INTEGER NOT NULL REFERENCES "${schemaName}".users(user_id) ON DELETE CASCADE
        );

        CREATE TABLE "${schemaName}".user_permissions (
          permission_id SERIAL PRIMARY KEY,
          project_id INTEGER NOT NULL REFERENCES "${schemaName}".projects(project_id) ON DELETE CASCADE,
          user_id INTEGER NOT NULL REFERENCES "${schemaName}".users(user_id) ON DELETE CASCADE,
          UNIQUE(project_id, user_id)
        );

        CREATE TABLE "${schemaName}".materials (
          item_id SERIAL PRIMARY KEY,
          project_id INTEGER NOT NULL REFERENCES "${schemaName}".projects(project_id) ON DELETE CASCADE,
          item VARCHAR(255) NOT NULL,
          created_by INTEGER REFERENCES "${schemaName}".users(user_id) ON DELETE SET NULL
        );

        CREATE TABLE "${schemaName}".donations (
          donation_id SERIAL PRIMARY KEY,
          project_id INTEGER NOT NULL REFERENCES "${schemaName}".projects(project_id) ON DELETE CASCADE,
          donor_name VARCHAR(255) NOT NULL,
          recorded_by INTEGER REFERENCES "${schemaName}".users(user_id) ON DELETE SET NULL
        );
      `);

      await pool.query(`
        INSERT INTO "${schemaName}".users (user_id, email, password, name)
        VALUES (1, 'alice@legacy.com', 'hash', 'Alice'), (2, 'bob@legacy.com', 'hash', 'Bob');

        INSERT INTO "${schemaName}".projects (project_id, name, creator_id)
        VALUES (10, 'Legacy Hack', 1);

        INSERT INTO "${schemaName}".user_permissions (permission_id, project_id, user_id)
        VALUES (20, 10, 2);

        INSERT INTO "${schemaName}".materials (item_id, project_id, item, created_by)
        VALUES (30, 10, 'Notebook', 1), (31, 10, 'Arduino', NULL);

        INSERT INTO "${schemaName}".donations (donation_id, project_id, donor_name, recorded_by)
        VALUES (40, 10, 'Sponsor', 2), (41, 10, 'Anon', NULL);
      `);

      const migratedFirst = await migrateLegacyIntegerIdsToCuid2(schemaName);
      expect(migratedFirst).toBe(true);

      // Idempotência: segunda chamada não altera mais nada
      const migratedSecond = await migrateLegacyIntegerIdsToCuid2(schemaName);
      expect(migratedSecond).toBe(false);

      const usersRes = await pool.query<{ user_id: string; email: string }>(
        `SELECT user_id, email FROM "${schemaName}".users ORDER BY email;`
      );
      expect(usersRes.rows.length).toBe(2);
      const aliceId = usersRes.rows.find((u) => u.email === "alice@legacy.com")!.user_id;
      const bobId = usersRes.rows.find((u) => u.email === "bob@legacy.com")!.user_id;
      expect(isCuid2(aliceId)).toBe(true);
      expect(isCuid2(bobId)).toBe(true);
      expect(aliceId).not.toBe(bobId);

      const projRes = await pool.query<{ project_id: string; creator_id: string }>(
        `SELECT project_id, creator_id FROM "${schemaName}".projects;`
      );
      expect(projRes.rows.length).toBe(1);
      const legacyProj = projRes.rows[0];
      expect(isCuid2(legacyProj.project_id)).toBe(true);
      expect(legacyProj.creator_id).toBe(aliceId);

      const permRes = await pool.query<{
        permission_id: string;
        project_id: string;
        user_id: string;
      }>(`SELECT permission_id, project_id, user_id FROM "${schemaName}".user_permissions;`);
      expect(permRes.rows.length).toBe(1);
      expect(isCuid2(permRes.rows[0].permission_id)).toBe(true);
      expect(permRes.rows[0].project_id).toBe(legacyProj.project_id);
      expect(permRes.rows[0].user_id).toBe(bobId);

      const matRes = await pool.query<{
        item_id: string;
        project_id: string;
        item: string;
        created_by: string | null;
      }>(`SELECT item_id, project_id, item, created_by FROM "${schemaName}".materials ORDER BY item;`);
      expect(matRes.rows.length).toBe(2);
      const arduino = matRes.rows.find((m) => m.item === "Arduino")!;
      const notebook = matRes.rows.find((m) => m.item === "Notebook")!;
      expect(isCuid2(arduino.item_id)).toBe(true);
      expect(arduino.project_id).toBe(legacyProj.project_id);
      expect(arduino.created_by).toBeNull();
      expect(isCuid2(notebook.item_id)).toBe(true);
      expect(notebook.created_by).toBe(aliceId);

      const donRes = await pool.query<{
        donation_id: string;
        project_id: string;
        donor_name: string;
        recorded_by: string | null;
      }>(`SELECT donation_id, project_id, donor_name, recorded_by FROM "${schemaName}".donations ORDER BY donor_name;`);
      expect(donRes.rows.length).toBe(2);
      const anon = donRes.rows.find((d) => d.donor_name === "Anon")!;
      const sponsor = donRes.rows.find((d) => d.donor_name === "Sponsor")!;
      expect(isCuid2(anon.donation_id)).toBe(true);
      expect(anon.recorded_by).toBeNull();
      expect(isCuid2(sponsor.donation_id)).toBe(true);
      expect(sponsor.project_id).toBe(legacyProj.project_id);
      expect(sponsor.recorded_by).toBe(bobId);
    } finally {
      await pool.query(`DROP SCHEMA IF EXISTS "${schemaName}" CASCADE;`);
    }
  });
});
