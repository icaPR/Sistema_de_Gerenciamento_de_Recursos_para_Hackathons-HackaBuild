import { prisma } from "../database";

export interface Material {
  item_id?: string;
  project_id: string;
  etapa?: string | null;
  data_prevista?: Date | null;
  semana?: number | null;
  periodo_do_dia?: string | null;
  item: string;
  tipo?: string | null;
  setor?: string | null;
  descricao?: string | null;
  patrocinadores?: string | null;
  unidade?: string | null;
  quantidade: number;
  valor_unitario?: number | null;
  frete?: number | null;
  valor_total?: number | null;
  tempo_de_entrega?: string | null;
  link_do_produto?: string | null;
  status?: string | null;
  created_by?: string | null;
  creator_name?: string | null;
  created_at?: Date;
  updated_at?: Date;
}

export const createMaterial = async (
  material: Omit<Material, "item_id" | "created_at" | "updated_at">
) => {
  const {
    project_id,
    item,
    quantidade,
    etapa,
    data_prevista,
    semana,
    periodo_do_dia,
    tipo,
    setor,
    descricao,
    patrocinadores,
    unidade,
    valor_unitario,
    frete,
    valor_total,
    tempo_de_entrega,
    link_do_produto,
    status,
    created_by,
  } = material;

  const created = await prisma.material.create({
    data: {
      project_id,
      item,
      quantidade,
      etapa: etapa || null,
      data_prevista: data_prevista ? new Date(data_prevista) : null,
      semana: semana || null,
      periodo_do_dia: periodo_do_dia || null,
      tipo: tipo || null,
      setor: setor || null,
      descricao: descricao || null,
      patrocinadores: patrocinadores || null,
      unidade: unidade || null,
      valor_unitario:
        valor_unitario !== undefined && valor_unitario !== null
          ? Number(valor_unitario)
          : null,
      frete: frete !== undefined && frete !== null ? Number(frete) : 0,
      valor_total:
        valor_total !== undefined && valor_total !== null
          ? Number(valor_total)
          : null,
      tempo_de_entrega: tempo_de_entrega || null,
      link_do_produto: link_do_produto || null,
      status: status || "pendente",
      created_by: created_by || null,
    },
  });

  return {
    ...created,
    valor_unitario: created.valor_unitario ? Number(created.valor_unitario) : null,
    frete: created.frete ? Number(created.frete) : 0,
    valor_total: created.valor_total ? Number(created.valor_total) : null,
  };
};

export const getProjectMaterials = async (
  projectId: string,
  userId: string
) => {
  const project = await prisma.project.findUnique({
    where: { project_id: projectId },
    include: {
      permissions: { where: { user_id: userId } },
    },
  });

  if (!project) return [];

  const hasAccess =
    project.is_public ||
    project.creator_id === userId ||
    project.permissions.length > 0;

  if (!hasAccess) return [];

  const materials = await prisma.material.findMany({
    where: { project_id: projectId },
    include: {
      user: { select: { name: true } },
    },
    orderBy: { created_at: "asc" },
  });

  return materials.map((m) => ({
    ...m,
    creator_name: m.user?.name || null,
    valor_unitario: m.valor_unitario ? Number(m.valor_unitario) : null,
    frete: m.frete ? Number(m.frete) : 0,
    valor_total: m.valor_total ? Number(m.valor_total) : null,
  }));
};

export const updateMaterial = async (
  materialId: string,
  updateData: Partial<Material>
) => {
  const data: any = { ...updateData };
  delete data.item_id;
  delete data.created_at;
  delete data.updated_at;
  delete data.creator_name;

  if (data.data_prevista) {
    data.data_prevista = new Date(data.data_prevista);
  }
  if (data.valor_unitario !== undefined && data.valor_unitario !== null) {
    data.valor_unitario = Number(data.valor_unitario);
  }
  if (data.frete !== undefined && data.frete !== null) {
    data.frete = Number(data.frete);
  }
  if (data.valor_total !== undefined && data.valor_total !== null) {
    data.valor_total = Number(data.valor_total);
  }

  const updated = await prisma.material.update({
    where: { item_id: materialId },
    data,
  });

  return {
    ...updated,
    valor_unitario: updated.valor_unitario ? Number(updated.valor_unitario) : null,
    frete: updated.frete ? Number(updated.frete) : 0,
    valor_total: updated.valor_total ? Number(updated.valor_total) : null,
  };
};

export const deleteMaterial = async (materialId: string) => {
  const result = await prisma.material.deleteMany({
    where: { item_id: materialId },
  });
  return result.count > 0;
};
