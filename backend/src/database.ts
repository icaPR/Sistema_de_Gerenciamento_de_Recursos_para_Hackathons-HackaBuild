import { Pool, PoolClient } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { config } from "./config";
import { generateCuid2 } from "./utils/cuid2";

export const pool = new Pool({
  connectionString: config.db,
});

const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });

const ID_COLUMNS_TO_CHECK = [
  { table: "users", column: "user_id", isPk: true },
  { table: "projects", column: "project_id", isPk: true },
  { table: "projects", column: "creator_id", isPk: false },
  { table: "user_permissions", column: "permission_id", isPk: true },
  { table: "user_permissions", column: "project_id", isPk: false },
  { table: "user_permissions", column: "user_id", isPk: false },
  { table: "materials", column: "item_id", isPk: true },
  { table: "materials", column: "project_id", isPk: false },
  { table: "materials", column: "created_by", isPk: false },
  { table: "donations", column: "donation_id", isPk: true },
  { table: "donations", column: "project_id", isPk: false },
  { table: "donations", column: "recorded_by", isPk: false },
] as const;

async function buildCuid2Map(
  client: PoolClient,
  schemaName: string,
  table: string,
  pkColumn: string,
  usedIds: Set<string>
): Promise<Map<string, string>> {
  const res = await client.query<{ id: string | number }>(
    `SELECT "${pkColumn}"::text AS id FROM "${schemaName}"."${table}";`
  );
  const map = new Map<string, string>();
  for (const row of res.rows) {
    let nextId = generateCuid2();
    while (usedIds.has(nextId)) {
      nextId = generateCuid2();
    }
    usedIds.add(nextId);
    map.set(String(row.id), nextId);
  }
  return map;
}

async function applyIdMapping(
  client: PoolClient,
  schemaName: string,
  table: string,
  column: string,
  map: Map<string, string>
): Promise<void> {
  if (map.size === 0) return;
  const oldIds = Array.from(map.keys());
  const newIds = Array.from(map.values());
  await client.query(
    `UPDATE "${schemaName}"."${table}" AS t
     SET "${column}" = m.new_id
     FROM unnest($1::text[], $2::text[]) AS m(old_id, new_id)
     WHERE t."${column}" = m.old_id;`,
    [oldIds, newIds]
  );
}

/**
 * Migra bancos de dados existentes que ainda utilizam IDs inteiros (SERIAL/INTEGER)
 * para CUID2 (VARCHAR(64)), preservando todos os registros e relacionamentos.
 */
export async function migrateLegacyIntegerIdsToCuid2(
  schemaName = "public"
): Promise<boolean> {
  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(schemaName)) {
    throw new Error(`Invalid schema name: ${schemaName}`);
  }

  const intColsRes = await pool.query<{
    table_name: string;
    column_name: string;
    data_type: string;
  }>(
    `
    SELECT table_name, column_name, data_type
    FROM information_schema.columns
    WHERE table_schema = $1
      AND (
        (table_name = 'users' AND column_name = 'user_id') OR
        (table_name = 'projects' AND column_name IN ('project_id', 'creator_id')) OR
        (table_name = 'user_permissions' AND column_name IN ('permission_id', 'project_id', 'user_id')) OR
        (table_name = 'materials' AND column_name IN ('item_id', 'project_id', 'created_by')) OR
        (table_name = 'donations' AND column_name IN ('donation_id', 'project_id', 'recorded_by'))
      )
      AND data_type IN ('integer', 'bigint', 'smallint');
  `,
    [schemaName]
  );

  if (intColsRes.rows.length === 0) {
    return false;
  }

  const intCols = new Set(
    intColsRes.rows.map((r) => `${r.table_name}.${r.column_name}`)
  );

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const existingTablesRes = await client.query<{ table_name: string }>(
      `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = $1
        AND table_name IN ('users', 'projects', 'user_permissions', 'materials', 'donations');
    `,
      [schemaName]
    );
    const existingTables = new Set(existingTablesRes.rows.map((r) => r.table_name));

    const lockedList = ["users", "projects", "user_permissions", "materials", "donations"]
      .filter((t) => existingTables.has(t))
      .map((t) => `"${schemaName}"."${t}"`)
      .join(", ");
    if (lockedList) {
      await client.query(`LOCK TABLE ${lockedList} IN ACCESS EXCLUSIVE MODE;`);
    }

    // Remove todas as constraints de chave estrangeira envolvendo essas tabelas
    const tableArray = Array.from(existingTables);
    if (tableArray.length > 0) {
      const fkRes = await client.query<{
        conname: string;
        table_name: string;
      }>(
        `
        SELECT c.conname, rel.relname AS table_name
        FROM pg_constraint c
        JOIN pg_class rel ON rel.oid = c.conrelid
        JOIN pg_namespace nsp ON nsp.oid = rel.relnamespace
        WHERE nsp.nspname = $2
          AND c.contype = 'f'
          AND (
            rel.relname = ANY($1::text[])
            OR c.confrelid IN (
              SELECT cls.oid
              FROM pg_class cls
              JOIN pg_namespace ns ON ns.oid = cls.relnamespace
              WHERE ns.nspname = $2 AND cls.relname = ANY($1::text[])
            )
          );
        `,
        [tableArray, schemaName]
      );

      for (const fk of fkRes.rows) {
        await client.query(
          `ALTER TABLE "${schemaName}"."${fk.table_name}" DROP CONSTRAINT IF EXISTS "${fk.conname}";`
        );
      }
    }

    // Gera mapas old_int_id -> cuid2 para todas as PKs que estão sendo migradas
    const usedIds = new Set<string>();
    const userIdMap = intCols.has("users.user_id")
      ? await buildCuid2Map(client, schemaName, "users", "user_id", usedIds)
      : new Map<string, string>();
    const projectIdMap = intCols.has("projects.project_id")
      ? await buildCuid2Map(client, schemaName, "projects", "project_id", usedIds)
      : new Map<string, string>();
    const permissionIdMap = intCols.has("user_permissions.permission_id")
      ? await buildCuid2Map(client, schemaName, "user_permissions", "permission_id", usedIds)
      : new Map<string, string>();
    const materialIdMap = intCols.has("materials.item_id")
      ? await buildCuid2Map(client, schemaName, "materials", "item_id", usedIds)
      : new Map<string, string>();
    const donationIdMap = intCols.has("donations.donation_id")
      ? await buildCuid2Map(client, schemaName, "donations", "donation_id", usedIds)
      : new Map<string, string>();

    // Remove defaults de sequences (SERIAL) e converte colunas inteiras para VARCHAR(64)
    for (const item of ID_COLUMNS_TO_CHECK) {
      const key = `${item.table}.${item.column}`;
      if (!intCols.has(key)) continue;

      if (item.isPk) {
        await client.query(
          `ALTER TABLE "${schemaName}"."${item.table}" ALTER COLUMN "${item.column}" DROP DEFAULT;`
        );
      }
      await client.query(
        `ALTER TABLE "${schemaName}"."${item.table}" ALTER COLUMN "${item.column}" TYPE VARCHAR(64) USING "${item.column}"::VARCHAR(64);`
      );
    }

    // Atualiza PKs e FKs preservando todos os relacionamentos
    await applyIdMapping(client, schemaName, "users", "user_id", userIdMap);
    await applyIdMapping(client, schemaName, "projects", "project_id", projectIdMap);
    if (intCols.has("projects.creator_id")) {
      await applyIdMapping(client, schemaName, "projects", "creator_id", userIdMap);
    }
    await applyIdMapping(client, schemaName, "user_permissions", "permission_id", permissionIdMap);
    if (intCols.has("user_permissions.project_id")) {
      await applyIdMapping(client, schemaName, "user_permissions", "project_id", projectIdMap);
    }
    if (intCols.has("user_permissions.user_id")) {
      await applyIdMapping(client, schemaName, "user_permissions", "user_id", userIdMap);
    }
    await applyIdMapping(client, schemaName, "materials", "item_id", materialIdMap);
    if (intCols.has("materials.project_id")) {
      await applyIdMapping(client, schemaName, "materials", "project_id", projectIdMap);
    }
    if (intCols.has("materials.created_by")) {
      await applyIdMapping(client, schemaName, "materials", "created_by", userIdMap);
    }
    await applyIdMapping(client, schemaName, "donations", "donation_id", donationIdMap);
    if (intCols.has("donations.project_id")) {
      await applyIdMapping(client, schemaName, "donations", "project_id", projectIdMap);
    }
    if (intCols.has("donations.recorded_by")) {
      await applyIdMapping(client, schemaName, "donations", "recorded_by", userIdMap);
    }

    // Recria as chaves estrangeiras
    if (existingTables.has("projects") && existingTables.has("users")) {
      await client.query(`
        ALTER TABLE "${schemaName}"."projects"
        ADD CONSTRAINT projects_creator_id_fkey
        FOREIGN KEY (creator_id) REFERENCES "${schemaName}"."users"(user_id) ON DELETE CASCADE;
      `);
    }
    if (existingTables.has("user_permissions")) {
      if (existingTables.has("projects")) {
        await client.query(`
          ALTER TABLE "${schemaName}"."user_permissions"
          ADD CONSTRAINT user_permissions_project_id_fkey
          FOREIGN KEY (project_id) REFERENCES "${schemaName}"."projects"(project_id) ON DELETE CASCADE;
        `);
      }
      if (existingTables.has("users")) {
        await client.query(`
          ALTER TABLE "${schemaName}"."user_permissions"
          ADD CONSTRAINT user_permissions_user_id_fkey
          FOREIGN KEY (user_id) REFERENCES "${schemaName}"."users"(user_id) ON DELETE CASCADE;
        `);
      }
    }
    if (existingTables.has("materials")) {
      if (existingTables.has("projects")) {
        await client.query(`
          ALTER TABLE "${schemaName}"."materials"
          ADD CONSTRAINT materials_project_id_fkey
          FOREIGN KEY (project_id) REFERENCES "${schemaName}"."projects"(project_id) ON DELETE CASCADE;
        `);
      }
      if (existingTables.has("users")) {
        await client.query(`
          ALTER TABLE "${schemaName}"."materials"
          ADD CONSTRAINT materials_created_by_fkey
          FOREIGN KEY (created_by) REFERENCES "${schemaName}"."users"(user_id) ON DELETE SET NULL;
        `);
      }
    }
    if (existingTables.has("donations")) {
      if (existingTables.has("projects")) {
        await client.query(`
          ALTER TABLE "${schemaName}"."donations"
          ADD CONSTRAINT donations_project_id_fkey
          FOREIGN KEY (project_id) REFERENCES "${schemaName}"."projects"(project_id) ON DELETE CASCADE;
        `);
      }
      if (existingTables.has("users")) {
        await client.query(`
          ALTER TABLE "${schemaName}"."donations"
          ADD CONSTRAINT donations_recorded_by_fkey
          FOREIGN KEY (recorded_by) REFERENCES "${schemaName}"."users"(user_id) ON DELETE SET NULL;
        `);
      }
    }

    // Remove sequences legadas de auto-incremento
    await client.query(`
      DROP SEQUENCE IF EXISTS
        "${schemaName}".users_user_id_seq,
        "${schemaName}".projects_project_id_seq,
        "${schemaName}".user_permissions_permission_id_seq,
        "${schemaName}".materials_item_id_seq,
        "${schemaName}".donations_donation_id_seq;
    `);

    await client.query("COMMIT");
    console.log("✅ Migração de IDs legados (SERIAL -> CUID2) concluída com sucesso!");
    return true;
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("❌ Erro ao migrar IDs legados para CUID2:", error);
    throw error;
  } finally {
    client.release();
  }
}

export const initDB = async () => {
  try {
    await pool.query(`
      CREATE OR REPLACE FUNCTION update_updated_at()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `);

    // Migra tabelas antigas (INTEGER/SERIAL -> VARCHAR(64) CUID2) antes de criar tabelas faltantes
    await migrateLegacyIntegerIdsToCuid2();

    const tables = [
      // Usuários
      `CREATE TABLE IF NOT EXISTS users (
        user_id VARCHAR(64) PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(100) NOT NULL,
        is_verified BOOLEAN DEFAULT FALSE,
        verification_token VARCHAR(255),
        verification_token_expires_at TIMESTAMP,
        reset_password_token VARCHAR(255),
        reset_password_expires_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`,

      // Projetos
      `CREATE TABLE IF NOT EXISTS projects (
        project_id VARCHAR(64) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        creator_id VARCHAR(64) NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
        is_public BOOLEAN DEFAULT FALSE,
        email VARCHAR(255),
        whatsapp VARCHAR(255),
        pix VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`,

      // Permissões de usuário
      `CREATE TABLE IF NOT EXISTS user_permissions (
        permission_id VARCHAR(64) PRIMARY KEY,
        project_id VARCHAR(64) NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
        user_id VARCHAR(64) NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
        can_edit BOOLEAN DEFAULT FALSE,
        can_invite BOOLEAN DEFAULT FALSE,
        can_manage_donations BOOLEAN DEFAULT FALSE,
        can_manage_materials BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (project_id, user_id)
      );`,

      // Materiais
      `CREATE TABLE IF NOT EXISTS materials (
        item_id VARCHAR(64) PRIMARY KEY,
        project_id VARCHAR(64) NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
        etapa VARCHAR(255),
        data_prevista DATE,
        semana INT,
        periodo_do_dia VARCHAR(50),
        item VARCHAR(255) NOT NULL,
        tipo VARCHAR(50),
        setor VARCHAR(255),
        descricao TEXT,
        patrocinadores TEXT,
        unidade VARCHAR(50),
        quantidade INT NOT NULL CHECK (quantidade >= 0),
        valor_unitario DECIMAL(10,2),
        frete DECIMAL(10,2) DEFAULT 0.00,
        valor_total DECIMAL(10,2),
        tempo_de_entrega VARCHAR(100),
        link_do_produto VARCHAR(255),
        status VARCHAR(50) DEFAULT 'pendente' CHECK (status IN ('pendente', 'em_andamento', 'concluido', 'cancelado')),
        created_by VARCHAR(64) REFERENCES users(user_id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`,

      // Doações
      `CREATE TABLE IF NOT EXISTS donations (
        donation_id VARCHAR(64) PRIMARY KEY,
        project_id VARCHAR(64) NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
        donor_name VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
        donation_date DATE NOT NULL DEFAULT CURRENT_DATE,
        notes TEXT,
        is_public BOOLEAN DEFAULT FALSE,
        recorded_by VARCHAR(64) REFERENCES users(user_id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`,

      // Índices úteis
      `CREATE INDEX IF NOT EXISTS idx_projects_creator ON projects(creator_id);`,
      `CREATE INDEX IF NOT EXISTS idx_permissions_user ON user_permissions(user_id);`,
      `CREATE INDEX IF NOT EXISTS idx_materials_project ON materials(project_id);`,
      `CREATE INDEX IF NOT EXISTS idx_donations_project ON donations(project_id);`,

      // Migração para campos de contato e PIX em bancos existentes
      `ALTER TABLE projects ADD COLUMN IF NOT EXISTS email VARCHAR(255);`,
      `ALTER TABLE projects ADD COLUMN IF NOT EXISTS whatsapp VARCHAR(255);`,
      `ALTER TABLE projects ADD COLUMN IF NOT EXISTS pix VARCHAR(255);`,

      // Migração para verificação de email e recuperação de senha em users
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT FALSE;`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS verification_token VARCHAR(255);`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS verification_token_expires_at TIMESTAMP;`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS reset_password_token VARCHAR(255);`,
      `ALTER TABLE users ADD COLUMN IF NOT EXISTS reset_password_expires_at TIMESTAMP;`,
      `CREATE INDEX IF NOT EXISTS idx_users_verification_token ON users(verification_token);`,
      `CREATE INDEX IF NOT EXISTS idx_users_reset_password_token ON users(reset_password_token);`,
    ];

    for (const sql of tables) {
      await pool.query(sql);
    }

    const triggerTables = [
      "users",
      "projects",
      "user_permissions",
      "materials",
      "donations",
    ];

    for (const table of triggerTables) {
      await pool.query(`
        DO $$
        BEGIN
          IF NOT EXISTS (
            SELECT 1 FROM pg_trigger WHERE tgname = 'update_${table}_updated_at'
          ) THEN
            CREATE TRIGGER update_${table}_updated_at
            BEFORE UPDATE ON ${table}
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at();
          END IF;
        END;
        $$;
      `);
    }

    console.log("✅ Banco de dados inicializado com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao inicializar o banco de dados:", error);
    throw error;
  }
};
