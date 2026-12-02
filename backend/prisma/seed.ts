import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";

import { config } from "../src/config";

const pool = new Pool({ connectionString: config.db });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  
  if (process.env.NODE_ENV === "production" && process.env.SEED_CONFIRM !== "yes") {
    throw new Error(
      "Seed apaga TODOS os dados. Para rodar em produção use SEED_CONFIRM=yes"
    );
  }

  console.log("🌱 ========================================================");
  console.log("🌱 INICIANDO LIMPEZA E POPULAÇÃO DO BANCO (SEED HACKATHON)");
  console.log("🌱 ========================================================");

  console.log("\n🧹 Limpando dados existentes no banco...");
  try {
    await prisma.$executeRawUnsafe(
      `TRUNCATE TABLE "donations", "materials", "user_permissions", "projects", "users" CASCADE;`
    );
    console.log("✅ Tabelas truncadas e IDs reiniciados com sucesso (RESTART IDENTITY).");
  } catch (err) {
    console.warn("⚠️ Não foi possível usar TRUNCATE CASCADE. Executando deleteMany ordenado...");
    await prisma.donation.deleteMany({});
    await prisma.material.deleteMany({});
    await prisma.userPermission.deleteMany({});
    await prisma.project.deleteMany({});
    await prisma.user.deleteMany({});
    console.log("✅ Todos os registros das tabelas foram apagados via deleteMany.");
  }

  const defaultPassword = "senha123";
  const passwordHash = await bcrypt.hash(defaultPassword, 10);
  console.log(`\n🔑 Senha padrão definida para todos os usuários: "${defaultPassword}"`);

  console.log("\n👥 Criando usuários de teste (todos com is_verified = true)...");

  const alice = await prisma.user.create({
    data: {
      name: "Alice Vasconcelos",
      email: "alice@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const bob = await prisma.user.create({
    data: {
      name: "Bob Silva",
      email: "bob@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const clara = await prisma.user.create({
    data: {
      name: "Clara Mendes",
      email: "clara@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const diego = await prisma.user.create({
    data: {
      name: "Diego Santos",
      email: "diego@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const elena = await prisma.user.create({
    data: {
      name: "Elena Rostova",
      email: "elena@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const fabio = await prisma.user.create({
    data: {
      name: "Fábio Oliveira",
      email: "fabio@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const gabriel = await prisma.user.create({
    data: {
      name: "Gabriel Souza",
      email: "gabriel@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const helena = await prisma.user.create({
    data: {
      name: "Helena Prado",
      email: "helena@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const igor = await prisma.user.create({
    data: {
      name: "Igor Nogueira",
      email: "igor@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  const julia = await prisma.user.create({
    data: {
      name: "Júlia Martins",
      email: "julia@email.com",
      password: passwordHash,
      is_verified: true,
      verification_token: null,
      verification_token_expires_at: null,
    },
  });

  console.log("✅ 10 usuários criados com sucesso (todos com email verificado).");

  console.log("\n📁 Criando projetos (Hackathons Públicos e Privados)...");

  const projetoHackaBee = await prisma.project.create({
    data: {
      name: "HackaBee 2026 - Maratona Universitária de Inovação & Tecnologia",
      description:
        "O maior hackathon universitário do Sul do Brasil. São 48 horas ininterruptas de imersão, reunindo mais de 200 desenvolvedores, designers e empreendedores para solucionar desafios reais do setor produtivo e de cidades inteligentes.",
      is_public: true,
      creator_id: alice.user_id,
      email: "contato@hackabee.com.br",
      whatsapp: "+55 (41) 99876-5432",
      pix: "financeiro@hackabee.com.br",
    },
  });

  const projetoHealthAI = await prisma.project.create({
    data: {
      name: "AI & Health Hack 2026 - Desafio de Inteligência Artificial no SUS",
      description:
        "Maratona nacional de desenvolvimento de modelos preditivos, agentes de triagem clínica e prontuários eletrônicos inteligentes para desafogar postos de saúde e otimizar o atendimento público.",
      is_public: true,
      creator_id: bob.user_id,
      email: "suporte@aihealthhack.org",
      whatsapp: "+55 (11) 98111-2233",
      pix: "pix@aihealthhack.org",
    },
  });

  const projetoAcessibilidade = await prisma.project.create({
    data: {
      name: "Hackathon Inclusão Digital, Acessibilidade & Tecnologias Assistivas",
      description:
        "Competição colaborativa voltada à criação de ferramentas de tecnologia assistiva, leitores táteis, extensão de navegação com comandos de voz e interfaces inclusivas para pessoas com deficiência.",
      is_public: true,
      creator_id: clara.user_id,
      email: "inclusao@acessibilidadehack.com.br",
      whatsapp: "+55 (31) 97654-3210",
      pix: "chave-aleatoria-987a-4c21-b30f-acessibilidade",
    },
  });

  const projetoFinTech = await prisma.project.create({
    data: {
      name: "FinTech & CyberSecurity Challenge 2026 (Confidencial)",
      description:
        "Hackathon corporativo restrito para desenvolvimento de defesas anti-fraude em tempo real no ecossistema PIX, detecção de anomalias com machine learning e segurança em blockchain.",
      is_public: false,
      creator_id: alice.user_id,
      email: "security-lab@fintechchallenge.internal",
      whatsapp: "+55 (11) 94002-8922",
      pix: "tesouraria@fintechchallenge.internal",
    },
  });

  const projetoAgroTech = await prisma.project.create({
    data: {
      name: "AgroTech & BioSustentabilidade Hackathon",
      description:
        "Desafio de inovação fechado para pequenos produtores rurais e pesquisadores: sensores IoT de baixo custo para controle de umidade, telemetria solar e IA para redução de defensivos agrícolas.",
      is_public: false,
      creator_id: fabio.user_id,
      email: "agro.hack@institutosustentavel.org",
      whatsapp: "+55 (19) 98822-1100",
      pix: "agro.sustentavel@pix.com.br",
    },
  });

  const projetoGameDev = await prisma.project.create({
    data: {
      name: "GameDev & Metaverse Cidadão 2026",
      description:
        "Festival maker e maratona de desenvolvimento de jogos sérios (serious games), realidade virtual e gamificação voltados à conscientização ecológica e preservação do patrimônio histórico local.",
      is_public: true,
      creator_id: helena.user_id,
      email: "contato@gamedevcidadao.com.br",
      whatsapp: "+55 (21) 99123-4567",
      pix: "financeiro@gamedevcidadao.com.br",
    },
  });

  const projetoRoboCup = await prisma.project.create({
    data: {
      name: "RoboCup Junior - Desafio de Robótica nas Escolas Públicas",
      description:
        "Competição de montagem e programação de robôs seguidores de linha e autônomos de resgate com kits livres Arduino, envolvendo jovens estudantes da rede pública.",
      is_public: true,
      creator_id: igor.user_id,
      email: "robocuppedagogico@educacao.gov.br",
      whatsapp: "+55 (81) 98789-0123",
      pix: "robocup.junior@pix.br",
    },
  });

  const projetoVazio = await prisma.project.create({
    data: {
      name: "DeepTech Quantum Computing Challenge (Em Planejamento)",
      description:
        "Iniciativa embrionária em fase preliminar de levantamento de custos e patrocinadores. Não possui materiais nem doações cadastradas (ideal para testar estados vazios, cards de onboarding e convite de membros).",
      is_public: false,
      creator_id: alice.user_id,
      email: "stealth@deeptech-future.org",
      whatsapp: null,
      pix: null,
    },
  });

  console.log("✅ 8 projetos criados com sucesso (Públicos, Privados e Vazio).");

  console.log("\n🔑 Configurando matriz de permissões entre usuários...");

  const creatorPermissions = [
    { project_id: projetoHackaBee.project_id, user_id: alice.user_id },
    { project_id: projetoHealthAI.project_id, user_id: bob.user_id },
    { project_id: projetoAcessibilidade.project_id, user_id: clara.user_id },
    { project_id: projetoFinTech.project_id, user_id: alice.user_id },
    { project_id: projetoAgroTech.project_id, user_id: fabio.user_id },
    { project_id: projetoGameDev.project_id, user_id: helena.user_id },
    { project_id: projetoRoboCup.project_id, user_id: igor.user_id },
    { project_id: projetoVazio.project_id, user_id: alice.user_id },
  ];

  for (const cp of creatorPermissions) {
    await prisma.userPermission.create({
      data: {
        project_id: cp.project_id,
        user_id: cp.user_id,
        can_edit: true,
        can_invite: true,
        can_manage_donations: true,
        can_manage_materials: true,
      },
    });
  }

  
  await prisma.userPermission.create({
    data: {
      project_id: projetoHackaBee.project_id,
      user_id: bob.user_id,
      can_edit: true,
      can_invite: true,
      can_manage_donations: true,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoHackaBee.project_id,
      user_id: clara.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: true,
      can_manage_materials: false,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoHackaBee.project_id,
      user_id: diego.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoHackaBee.project_id,
      user_id: julia.user_id,
      can_edit: true,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoHackaBee.project_id,
      user_id: elena.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: false,
    },
  });

  
  await prisma.userPermission.create({
    data: {
      project_id: projetoHealthAI.project_id,
      user_id: alice.user_id,
      can_edit: true,
      can_invite: true,
      can_manage_donations: true,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoHealthAI.project_id,
      user_id: clara.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: true,
      can_manage_materials: false,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoHealthAI.project_id,
      user_id: igor.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  
  await prisma.userPermission.create({
    data: {
      project_id: projetoAcessibilidade.project_id,
      user_id: diego.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoAcessibilidade.project_id,
      user_id: helena.user_id,
      can_edit: true,
      can_invite: true,
      can_manage_donations: true,
      can_manage_materials: false,
    },
  });

  
  await prisma.userPermission.create({
    data: {
      project_id: projetoFinTech.project_id,
      user_id: bob.user_id,
      can_edit: true,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoFinTech.project_id,
      user_id: clara.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: true,
      can_manage_materials: false,
    },
  });

  
  await prisma.userPermission.create({
    data: {
      project_id: projetoAgroTech.project_id,
      user_id: diego.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoAgroTech.project_id,
      user_id: clara.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: true,
      can_manage_materials: false,
    },
  });

  
  await prisma.userPermission.create({
    data: {
      project_id: projetoGameDev.project_id,
      user_id: julia.user_id,
      can_edit: true,
      can_invite: true,
      can_manage_donations: true,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoGameDev.project_id,
      user_id: fabio.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  
  await prisma.userPermission.create({
    data: {
      project_id: projetoRoboCup.project_id,
      user_id: fabio.user_id,
      can_edit: true,
      can_invite: false,
      can_manage_donations: false,
      can_manage_materials: true,
    },
  });

  await prisma.userPermission.create({
    data: {
      project_id: projetoRoboCup.project_id,
      user_id: clara.user_id,
      can_edit: false,
      can_invite: false,
      can_manage_donations: true,
      can_manage_materials: false,
    },
  });

  console.log("✅ Matriz de permissões configurada com sucesso.");

  console.log("\n📦 Cadastrando materiais detalhados por categoria, etapa e status...");

  await prisma.material.createMany({
    data: [

      
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Infraestrutura de TI & Redes",
        data_prevista: new Date("2026-05-02"),
        semana: 1,
        periodo_do_dia: "Manhã",
        item: "Roteadores Wi-Fi 6 Enterprise Mesh com Switch Gigabit 24p",
        tipo: "Equipamento",
        setor: "Redes & Conectividade",
        descricao:
          "Conjunto de roteadores com balanceamento de carga para suportar 300+ dispositivos simultâneos durante a maratona.",
        patrocinadores: "Telecom Solutions Brasil",
        unidade: "kit",
        quantidade: 4,
        valor_unitario: 850.0,
        frete: 60.0,
        valor_total: 3460.0,
        tempo_de_entrega: "3 dias úteis",
        link_do_produto: "https://www.tp-link.com.br/omada-wifi6",
        status: "concluido",
        created_by: bob.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Infraestrutura de TI & Redes",
        data_prevista: new Date("2026-05-04"),
        semana: 1,
        periodo_do_dia: "Tarde",
        item: "Bobinas de Cabo de Rede CAT6 100% Cobre (305m) e Conectores RJ45",
        tipo: "Insumo",
        setor: "Redes & Conectividade",
        descricao:
          "Cabeamento para ligação direta das mesas dos mentores, bancadas de teste e switches de alta velocidade.",
        patrocinadores: null,
        unidade: "cx",
        quantidade: 2,
        valor_unitario: 390.0,
        frete: 45.0,
        valor_total: 825.0,
        tempo_de_entrega: "2 dias úteis",
        link_do_produto: "https://www.furukawa.com.br/cat6-gigabit",
        status: "concluido",
        created_by: diego.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Kits dos Participantes",
        data_prevista: new Date("2026-05-10"),
        semana: 2,
        periodo_do_dia: "Manhã",
        item: "Kits de Boas-Vindas (Mochila Sacochila + Camiseta Oficial 100% Algodão)",
        tipo: "Brinde",
        setor: "Comunicação & Identificação",
        descricao:
          "Camisetas personalizadas em silk screen de alta durabilidade e sacochilas ecológicas para 220 participantes e mentores.",
        patrocinadores: "TechHub Paraná & SEBRAE Startups",
        unidade: "kit",
        quantidade: 220,
        valor_unitario: 38.0,
        frete: 120.0,
        valor_total: 8480.0,
        tempo_de_entrega: "10 dias úteis",
        link_do_produto: "https://www.camisetariaeventos.com.br/hackathon-pack",
        status: "concluido",
        created_by: julia.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Kits dos Participantes",
        data_prevista: new Date("2026-05-12"),
        semana: 2,
        periodo_do_dia: "Tarde",
        item: "Crachás Rígidos com Cordão Personalizado e Presilha Jacaré",
        tipo: "Identificação",
        setor: "Credenciamento",
        descricao:
          "Crachás color-coded para separar equipes, mentores, jurados, voluntários e comissão organizadora.",
        patrocinadores: null,
        unidade: "un",
        quantidade: 250,
        valor_unitario: 4.5,
        frete: 25.0,
        valor_total: 1150.0,
        tempo_de_entrega: "5 dias úteis",
        link_do_produto: "https://www.graficaexpress.com.br/crachas-pvc",
        status: "concluido",
        created_by: diego.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Alimentação & Coffee Break",
        data_prevista: new Date("2026-05-18"),
        semana: 3,
        periodo_do_dia: "Integral",
        item: "Buffet Completo de Alimentação 48h (Jantares, Almoços, Lanches Noturnos)",
        tipo: "Alimentação",
        setor: "Logística de Alimentos",
        descricao:
          "Serviço contínuo com opções vegetarianas, veganas e sem glúten, além de pizza na madrugada para as equipes virando a noite.",
        patrocinadores: "Padaria Modelo & Sabor Real Alimentos",
        unidade: "serviço",
        quantidade: 1,
        valor_unitario: 9500.0,
        frete: 0.0,
        valor_total: 9500.0,
        tempo_de_entrega: "Data do evento",
        link_do_produto: null,
        status: "em_andamento",
        created_by: diego.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Alimentação & Coffee Break",
        data_prevista: new Date("2026-05-18"),
        semana: 3,
        periodo_do_dia: "Integral",
        item: "Estação de Café Expresso, Energéticos e Snacks Saudáveis",
        tipo: "Insumo",
        setor: "Alimentação",
        descricao:
          "Locação de 2 máquinas de café industrial em grão, 350 latas de bebidas energéticas, frutas frescas e barras de cereais.",
        patrocinadores: "Café Colonial dos Vales",
        unidade: "kit",
        quantidade: 1,
        valor_unitario: 3200.0,
        frete: 80.0,
        valor_total: 3280.0,
        tempo_de_entrega: "1 dia útil",
        link_do_produto: "https://www.locacaocafes.com.br/pacote-hackathon",
        status: "em_andamento",
        created_by: julia.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Premiação & Troféus",
        data_prevista: new Date("2026-05-20"),
        semana: 3,
        periodo_do_dia: "Noite",
        item: "Troféus Personalizados em Acrílico Cristal Cortado a Laser com Base em Madeira",
        tipo: "Premiação",
        setor: "Palco",
        descricao:
          "Conjunto de 5 troféus com iluminação LED interna para 1º, 2º e 3º lugares gerais, mais Destaque Sustentabilidade e Escolha do Público.",
        patrocinadores: "FabLab Inovação Maker",
        unidade: "un",
        quantidade: 5,
        valor_unitario: 180.0,
        frete: 35.0,
        valor_total: 935.0,
        tempo_de_entrega: "6 dias úteis",
        link_do_produto: "https://www.lasertechtrofeus.com.br/custom",
        status: "concluido",
        created_by: alice.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Audiovisual & Apresentações",
        data_prevista: new Date("2026-05-22"),
        semana: 4,
        periodo_do_dia: "Manhã",
        item: "Locação de Sistema de Som Profissional, Microfones Sem Fio e Iluminação Cênica",
        tipo: "Locação",
        setor: "Audiovisual",
        descricao:
          "Sonorização completa do auditório principal com 4 microfones de mão e 2 headmics para a banca de jurados e pitches.",
        patrocinadores: null,
        unidade: "diária",
        quantidade: 2,
        valor_unitario: 1400.0,
        frete: 150.0,
        valor_total: 2950.0,
        tempo_de_entrega: "Instalação no local",
        link_do_produto: null,
        status: "pendente",
        created_by: diego.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Mobiliário & Conforto",
        data_prevista: new Date("2026-05-22"),
        semana: 4,
        periodo_do_dia: "Tarde",
        item: "Aluguel de Puffs Gigantes e Espreguiçadeiras para Área de Descompressão",
        tipo: "Mobiliário",
        setor: "Logística",
        descricao:
          "Espaço relax com 15 puffs impermeáveis grandes para descanso rápido dos maratonistas durante a madrugada.",
        patrocinadores: null,
        unidade: "kit",
        quantidade: 1,
        valor_unitario: 1100.0,
        frete: 90.0,
        valor_total: 1190.0,
        tempo_de_entrega: "1 dia útil",
        link_do_produto: "https://www.locamoveis.com.br/lounge-eventos",
        status: "pendente",
        created_by: diego.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        etapa: "Comunicação Visual",
        data_prevista: new Date("2026-05-23"),
        semana: 4,
        periodo_do_dia: "Tarde",
        item: "Banner Backstage Roll-up 200x200cm com Logo dos Patrocinadores",
        tipo: "Marketing",
        setor: "Comunicação",
        descricao:
          "Item cancelado: substituído por projeção digital mapeada no telão principal para reduzir resíduos plásticos.",
        patrocinadores: null,
        unidade: "un",
        quantidade: 2,
        valor_unitario: 220.0,
        frete: 40.0,
        valor_total: 480.0,
        tempo_de_entrega: "3 dias",
        link_do_produto: null,
        status: "cancelado",
        created_by: julia.user_id,
      },

      
      
      {
        project_id: projetoHealthAI.project_id,
        etapa: "Computação em Nuvem",
        data_prevista: new Date("2026-06-01"),
        semana: 1,
        periodo_do_dia: "Manhã",
        item: "Créditos de Instâncias GPU Cloud (NVIDIA H100 / A100) para Fine-Tuning",
        tipo: "Infraestrutura Cloud",
        setor: "TI",
        descricao:
          "Pool centralizado de instâncias de aceleração gráfica para que as equipes treinem e façam inferência em modelos de visão computacional.",
        patrocinadores: "OpenCloud AI Labs",
        unidade: "serviço",
        quantidade: 1,
        valor_unitario: 7500.0,
        frete: 0.0,
        valor_total: 7500.0,
        tempo_de_entrega: "Imediato",
        link_do_produto: "https://www.lambda.inc/cloud-gpu",
        status: "concluido",
        created_by: bob.user_id,
      },
      {
        project_id: projetoHealthAI.project_id,
        etapa: "Segurança de Dados & Mock Datasets",
        data_prevista: new Date("2026-06-05"),
        semana: 1,
        periodo_do_dia: "Tarde",
        item: "Servidor Local Isolado (Air-Gapped) para Dados Sintéticos de Prontuários",
        tipo: "Hardware",
        setor: "Segurança & Privacidade",
        descricao:
          "Workstation de alta performance para hospedar dataset anonimizado com conformidade estrita à LGPD médica.",
        patrocinadores: "Hospital Albert Einstein Hub Inovação",
        unidade: "un",
        quantidade: 1,
        valor_unitario: 6200.0,
        frete: 180.0,
        valor_total: 6380.0,
        tempo_de_entrega: "5 dias úteis",
        link_do_produto: "https://www.dell.com.br/workstation-precision",
        status: "em_andamento",
        created_by: igor.user_id,
      },
      {
        project_id: projetoHealthAI.project_id,
        etapa: "Alimentação & Lanches",
        data_prevista: new Date("2026-06-12"),
        semana: 2,
        periodo_do_dia: "Integral",
        item: "Serviço de Alimentação Balanceada e Frutas para 120 Participantes",
        tipo: "Alimentação",
        setor: "Bem-estar",
        descricao:
          "Cardápio saudável elaborado por nutricionista para manter alta concentração e energia dos competidores durante a maratona.",
        patrocinadores: "NutriLife Biofoods",
        unidade: "kit",
        quantidade: 120,
        valor_unitario: 45.0,
        frete: 100.0,
        valor_total: 5500.0,
        tempo_de_entrega: "No evento",
        link_do_produto: null,
        status: "pendente",
        created_by: bob.user_id,
      },
      {
        project_id: projetoHealthAI.project_id,
        etapa: "Premiação Principal",
        data_prevista: new Date("2026-06-15"),
        semana: 3,
        periodo_do_dia: "Noite",
        item: "Certificados em Papel Especial Texturizado e Medalhas de Honra ao Mérito",
        tipo: "Premiação",
        setor: "Cerimonial",
        descricao:
          "Kit de medalhas de metal fundido banhadas a ouro, prata e bronze com fita acetinada verde saúde.",
        patrocinadores: null,
        unidade: "kit",
        quantidade: 3,
        valor_unitario: 240.0,
        frete: 30.0,
        valor_total: 750.0,
        tempo_de_entrega: "7 dias úteis",
        link_do_produto: null,
        status: "pendente",
        created_by: clara.user_id,
      },

      
      
      {
        project_id: projetoAcessibilidade.project_id,
        etapa: "Hardware Assistivo",
        data_prevista: new Date("2026-07-01"),
        semana: 1,
        periodo_do_dia: "Manhã",
        item: "Displays Braille Eletrônicos Piezoelétricos e Microcontroladores Raspberry Pi 5",
        tipo: "Hardware",
        setor: "Prototipagem Assistiva",
        descricao:
          "Módulos de leitura tátil e computadores compactos para desenvolvimento de leitores táteis portáteis.",
        patrocinadores: "Associação Brasileira de Acessibilidade",
        unidade: "kit",
        quantidade: 6,
        valor_unitario: 680.0,
        frete: 40.0,
        valor_total: 4120.0,
        tempo_de_entrega: "4 dias úteis",
        link_do_produto: "https://www.makerhero.com/raspberry-pi-5",
        status: "concluido",
        created_by: diego.user_id,
      },
      {
        project_id: projetoAcessibilidade.project_id,
        etapa: "Acessibilidade do Espaço Físico",
        data_prevista: new Date("2026-07-05"),
        semana: 1,
        periodo_do_dia: "Tarde",
        item: "Contratação de Intérpretes de LIBRAS para Apresentações e Abertura",
        tipo: "Serviço",
        setor: "Comunicação Acessível",
        descricao:
          "Equipe de 2 intérpretes credenciados para tradução simultânea durante os 2 dias de pitches e workshops.",
        patrocinadores: "Fundação Cultural Inclusiva",
        unidade: "diária",
        quantidade: 2,
        valor_unitario: 900.0,
        frete: 0.0,
        valor_total: 1800.0,
        tempo_de_entrega: "Presencial",
        link_do_produto: null,
        status: "em_andamento",
        created_by: clara.user_id,
      },
      {
        project_id: projetoAcessibilidade.project_id,
        etapa: "Comunicação & Materiais Adaptados",
        data_prevista: new Date("2026-07-10"),
        semana: 2,
        periodo_do_dia: "Manhã",
        item: "Impressão de Manuais e Mapas do Evento em Alto Relevo e Braille",
        tipo: "Gráfica",
        setor: "Comunicação",
        descricao:
          "Sinalização tátil das salas, auditórios, banheiros e rotas de fuga acessíveis do pavilhão.",
        patrocinadores: null,
        unidade: "kit",
        quantidade: 30,
        valor_unitario: 45.0,
        frete: 35.0,
        valor_total: 1385.0,
        tempo_de_entrega: "3 dias úteis",
        link_do_produto: null,
        status: "pendente",
        created_by: diego.user_id,
      },

      
      
      {
        project_id: projetoFinTech.project_id,
        etapa: "Ambiente Seguro & Conectividade Dedicada",
        data_prevista: new Date("2026-08-01"),
        semana: 1,
        periodo_do_dia: "Manhã",
        item: "Link de Fibra Óptica Dedicado 1Gbps Simétrico com Firewall Fortinet",
        tipo: "Infraestrutura",
        setor: "Segurança de Redes",
        descricao:
          "Conexão isolada e criptografada para sandbox financeiro simulando tráfego real de 50.000 requisições/s.",
        patrocinadores: "Banco MasterTech Seguradora",
        unidade: "serviço",
        quantidade: 1,
        valor_unitario: 5800.0,
        frete: 0.0,
        valor_total: 5800.0,
        tempo_de_entrega: "Instalação prévia",
        link_do_produto: "https://www.fortinet.com/br/products/next-generation-firewall",
        status: "concluido",
        created_by: bob.user_id,
      },
      {
        project_id: projetoFinTech.project_id,
        etapa: "Equipamentos de Teste",
        data_prevista: new Date("2026-08-05"),
        semana: 1,
        periodo_do_dia: "Tarde",
        item: "Hardware Security Modules (HSM) USB YubiKey FIPS 140-2",
        tipo: "Hardware",
        setor: "Criptografia",
        descricao:
          "Chaves físicas de autenticação de dois fatores e assinatura digital para distribuição às 10 equipes finalistas.",
        patrocinadores: "CyberShield Technologies",
        unidade: "un",
        quantidade: 20,
        valor_unitario: 320.0,
        frete: 50.0,
        valor_total: 6450.0,
        tempo_de_entrega: "Pronta entrega",
        link_do_produto: "https://www.yubico.com/br/store/yubikey-5-nfc",
        status: "em_andamento",
        created_by: bob.user_id,
      },
      {
        project_id: projetoFinTech.project_id,
        etapa: "Coffees & Refeições Premium",
        data_prevista: new Date("2026-08-10"),
        semana: 2,
        periodo_do_dia: "Integral",
        item: "Catering Executivo 24h com Snacks Funcionais",
        tipo: "Alimentação",
        setor: "Catering",
        descricao:
          "Refeições quentes individuais gourmet para as equipes de elite durante os 2 dias de competição fechada.",
        patrocinadores: null,
        unidade: "serviço",
        quantidade: 1,
        valor_unitario: 4200.0,
        frete: 0.0,
        valor_total: 4200.0,
        tempo_de_entrega: "No evento",
        link_do_produto: null,
        status: "pendente",
        created_by: alice.user_id,
      },

      
      
      {
        project_id: projetoAgroTech.project_id,
        etapa: "Telemetria de Campo & Sensores",
        data_prevista: new Date("2026-09-01"),
        semana: 1,
        periodo_do_dia: "Manhã",
        item: "Sensores de Umidade de Solo Capacitivos com Módulos Transmissores LoRaWAN ESP32",
        tipo: "Hardware",
        setor: "Agronomia Conectada",
        descricao:
          "Kits à prova d'água IP67 para medição de pH, umidade profunda e temperatura do solo a longas distâncias.",
        patrocinadores: "Cooperativa AgroVerde",
        unidade: "kit",
        quantidade: 15,
        valor_unitario: 145.0,
        frete: 55.0,
        valor_total: 2230.0,
        tempo_de_entrega: "3 dias úteis",
        link_do_produto: "https://www.makerhero.com/lora-esp32",
        status: "concluido",
        created_by: fabio.user_id,
      },
      {
        project_id: projetoAgroTech.project_id,
        etapa: "Energia Solar Autônoma",
        data_prevista: new Date("2026-09-05"),
        semana: 1,
        periodo_do_dia: "Tarde",
        item: "Mini Painéis Solares Fotovoltaicos 12V 20W com Regulador de Carga Li-Ion",
        tipo: "Energia",
        setor: "Sustentabilidade",
        descricao:
          "Módulos para garantir funcionamento contínuo das estações de monitoramento agrícola sem necessidade de rede elétrica.",
        patrocinadores: null,
        unidade: "un",
        quantidade: 10,
        valor_unitario: 115.0,
        frete: 40.0,
        valor_total: 1190.0,
        tempo_de_entrega: "5 dias úteis",
        link_do_produto: "https://www.mercadolivre.com.br/painel-solar-20w",
        status: "em_andamento",
        created_by: diego.user_id,
      },

      
      
      {
        project_id: projetoGameDev.project_id,
        etapa: "Estações de Teste VR & Periféricos",
        data_prevista: new Date("2026-09-15"),
        semana: 1,
        periodo_do_dia: "Manhã",
        item: "Locação de Óculos de Realidade Virtual Meta Quest 3 e Controles Hápticos",
        tipo: "Locação",
        setor: "Playtest",
        descricao:
          "2 headsets completos de VR para bancada de teste dos jogos imersivos de conscientização ambiental.",
        patrocinadores: "Indie Game Studio Lab",
        unidade: "diária",
        quantidade: 3,
        valor_unitario: 450.0,
        frete: 70.0,
        valor_total: 1420.0,
        tempo_de_entrega: "1 dia",
        link_do_produto: null,
        status: "concluido",
        created_by: helena.user_id,
      },
      {
        project_id: projetoGameDev.project_id,
        etapa: "Assets Sonoros & Licenciamento",
        data_prevista: new Date("2026-09-18"),
        semana: 1,
        periodo_do_dia: "Tarde",
        item: "Banco de Efeitos Sonoros e Músicas Livres de Direitos Autorais",
        tipo: "Software / Insumo",
        setor: "Áudio & Trilha Sonora",
        descricao:
          "Biblioteca profissional de áudio disponibilizada para as equipes adicionarem ambiência a seus games.",
        patrocinadores: "Comunidade Criativa de Áudio Livre",
        unidade: "licença",
        quantidade: 1,
        valor_unitario: 650.0,
        frete: 0.0,
        valor_total: 650.0,
        tempo_de_entrega: "Imediato",
        link_do_produto: "https://www.epidemicsound.com",
        status: "concluido",
        created_by: julia.user_id,
      },
      {
        project_id: projetoGameDev.project_id,
        etapa: "Pizza Night & Energéticos",
        data_prevista: new Date("2026-09-20"),
        semana: 2,
        periodo_do_dia: "Noite",
        item: "40 Pizzas Grandes Artesanais e Refrigerantes para Corujão Gamer",
        tipo: "Alimentação",
        setor: "Integração",
        descricao:
          "Confraternização noturna das equipes durante o fechamento das builds da maratona.",
        patrocinadores: null,
        unidade: "un",
        quantidade: 40,
        valor_unitario: 58.0,
        frete: 60.0,
        valor_total: 2380.0,
        tempo_de_entrega: "Noite do evento",
        link_do_produto: null,
        status: "pendente",
        created_by: helena.user_id,
      },

      
      
      {
        project_id: projetoRoboCup.project_id,
        etapa: "Kits de Robótica Arduino",
        data_prevista: new Date("2026-10-05"),
        semana: 1,
        periodo_do_dia: "Manhã",
        item: "Kits Didáticos Chassi 2WD com Motores DC, Ponte H L298N e Placa Uno",
        tipo: "Hardware Educacional",
        setor: "Oficina Robótica",
        descricao:
          "Kits completos distribuídos para as duplas de alunos construírem robôs de resgate em labirinto.",
        patrocinadores: "Secretaria Estadual de Educação & Robótica Brasil",
        unidade: "kit",
        quantidade: 20,
        valor_unitario: 95.0,
        frete: 65.0,
        valor_total: 1965.0,
        tempo_de_entrega: "Pronta entrega",
        link_do_produto: "https://www.makerhero.com/kit-chassi-2wd",
        status: "concluido",
        created_by: igor.user_id,
      },
      {
        project_id: projetoRoboCup.project_id,
        etapa: "Arenas e Pistas de Competição",
        data_prevista: new Date("2026-10-10"),
        semana: 2,
        periodo_do_dia: "Tarde",
        item: "Placas de MDF Laminado Branco 15mm e Fita Isolante Preta para Pistas",
        tipo: "Mobiliário",
        setor: "Arena",
        descricao:
          "Montagem de 4 arenas oficiais com rampas e obstáculos para teste dos algoritmos dos alunos.",
        patrocinadores: null,
        unidade: "kit",
        quantidade: 4,
        valor_unitario: 180.0,
        frete: 80.0,
        valor_total: 800.0,
        tempo_de_entrega: "3 dias úteis",
        link_do_produto: null,
        status: "em_andamento",
        created_by: fabio.user_id,
      },
      {
        project_id: projetoRoboCup.project_id,
        etapa: "Lanches & Transporte dos Alunos",
        data_prevista: new Date("2026-10-15"),
        semana: 2,
        periodo_do_dia: "Manhã",
        item: "Kits Lanche Individual (Suco Natural + Sanduíche Natural + Maçã)",
        tipo: "Alimentação",
        setor: "Logística Social",
        descricao:
          "Garantia de alimentação para 80 crianças e adolescentes participantes de escolas periféricas.",
        patrocinadores: "Associação Comercial Amigos da Escola",
        unidade: "un",
        quantidade: 80,
        valor_unitario: 16.0,
        frete: 30.0,
        valor_total: 1310.0,
        tempo_de_entrega: "No dia",
        link_do_produto: null,
        status: "pendente",
        created_by: clara.user_id,
      },
    ],
  });

  console.log("✅ Materiais cadastrados com sucesso para todos os projetos.");

  console.log("\n💰 Cadastrando doações, patrocínios corporativos e aportes comunitários...");

  await prisma.donation.createMany({
    data: [

      
      
      {
        project_id: projetoHackaBee.project_id,
        donor_name: "Telecom Solutions Brasil",
        amount: 15000.0,
        donation_date: new Date("2026-03-10"),
        notes: "Patrocínio Máster Diamante: direito ao naming rights da arena principal e estande de recrutamento.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        donor_name: "TechHub Paraná & SEBRAE Startups",
        amount: 10000.0,
        donation_date: new Date("2026-03-25"),
        notes: "Patrocínio Ouro focado no kit de boas-vindas dos participantes e aceleração das 3 melhores equipes.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        donor_name: "FinTech Inovadora S.A.",
        amount: 6000.0,
        donation_date: new Date("2026-04-05"),
        notes: "Patrocínio Prata: desafio temático de open finance e mentorias especializadas.",
        is_public: true,
        recorded_by: bob.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        donor_name: "Padaria Modelo & Sabor Real Alimentos",
        amount: 3500.0,
        donation_date: new Date("2026-04-15"),
        notes: "Apoio institucional e subsídio alimentar para o buffet dos maratonistas.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        donor_name: "Investidor Anjo da Comunidade Tech",
        amount: 2500.0,
        donation_date: new Date("2026-04-20"),
        notes: "Aporte confidencial para custear despesas imprevistas de infraestrutura elétrica e gerador.",
        is_public: false,
        recorded_by: alice.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        donor_name: "Prof. Dr. Marcos Silveira (Ex-aluno)",
        amount: 1000.0,
        donation_date: new Date("2026-04-28"),
        notes: "Contribuição pessoal de apoio à iniciativa acadêmica e incentivo aos novos estudantes.",
        is_public: true,
        recorded_by: alice.user_id,
      },
      {
        project_id: projetoHackaBee.project_id,
        donor_name: "Campanha Coletiva Ex-Participantes HackaBee",
        amount: 500.0,
        donation_date: new Date("2026-05-01"),
        notes: "Vakinha online comunitária organizada pela turma de veteranos.",
        is_public: true,
        recorded_by: bob.user_id,
      },

      

      {
        project_id: projetoHealthAI.project_id,
        donor_name: "Hospital Albert Einstein Hub Inovação",
        amount: 8000.0,
        donation_date: new Date("2026-04-10"),
        notes: "Patrocínio de fomento à pesquisa em saúde digital e mentoria médica.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoHealthAI.project_id,
        donor_name: "OpenCloud AI Labs",
        amount: 5000.0,
        donation_date: new Date("2026-04-22"),
        notes: "Subsídio para instâncias de processamento em nuvem de redes neurais.",
        is_public: true,
        recorded_by: bob.user_id,
      },
      {
        project_id: projetoHealthAI.project_id,
        donor_name: "MedTech Health Solutions",
        amount: 2500.0,
        donation_date: new Date("2026-05-02"),
        notes: "Apoio institucional e mentoria de produtos médicos regulatórios.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoHealthAI.project_id,
        donor_name: "Doador Anônimo da Área Médica",
        amount: 1000.0,
        donation_date: new Date("2026-05-15"),
        notes: "Apoio anônimo em reconhecimento à importância do fortalecimento do SUS.",
        is_public: false,
        recorded_by: bob.user_id,
      },

      

      {
        project_id: projetoAcessibilidade.project_id,
        donor_name: "Fundação Cultural Inclusiva",
        amount: 3500.0,
        donation_date: new Date("2026-05-18"),
        notes: "Verba cultural direcionada para acessibilidade com intérpretes de LIBRAS e transcrição.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoAcessibilidade.project_id,
        donor_name: "Associação Brasileira de Acessibilidade",
        amount: 2000.0,
        donation_date: new Date("2026-05-25"),
        notes: "Doação para aquisição dos componentes dos displays Braille e kits didáticos.",
        is_public: true,
        recorded_by: helena.user_id,
      },
      {
        project_id: projetoAcessibilidade.project_id,
        donor_name: "Comunidade Open Source Brasil",
        amount: 700.0,
        donation_date: new Date("2026-06-01"),
        notes: "Financiamento coletivo de desenvolvedores engajados em acessibilidade web.",
        is_public: true,
        recorded_by: clara.user_id,
      },

      

      {
        project_id: projetoFinTech.project_id,
        donor_name: "Banco MasterTech Seguradora",
        amount: 12000.0,
        donation_date: new Date("2026-06-10"),
        notes: "Verba corporativa interna do lab de inovação financeira e segurança.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoFinTech.project_id,
        donor_name: "CyberShield Technologies",
        amount: 8000.0,
        donation_date: new Date("2026-06-20"),
        notes: "Aporte em parceria para premiação das soluções mais resilientes a ataques.",
        is_public: false,
        recorded_by: alice.user_id,
      },

      

      {
        project_id: projetoAgroTech.project_id,
        donor_name: "Cooperativa AgroVerde Regional",
        amount: 2500.0,
        donation_date: new Date("2026-07-02"),
        notes: "Recursos da cooperativa para pesquisa aplicada na redução de perdas na safra.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoAgroTech.project_id,
        donor_name: "Produtores Associados do Vale",
        amount: 1000.0,
        donation_date: new Date("2026-07-15"),
        notes: "Rateio entre pequenos produtores da região para os sensores de solo.",
        is_public: true,
        recorded_by: fabio.user_id,
      },

      

      {
        project_id: projetoGameDev.project_id,
        donor_name: "Indie Game Studio Lab",
        amount: 2000.0,
        donation_date: new Date("2026-08-01"),
        notes: "Apoio a novos talentos do desenvolvimento independente de jogos.",
        is_public: true,
        recorded_by: helena.user_id,
      },
      {
        project_id: projetoGameDev.project_id,
        donor_name: "Secretaria Municipal de Cultura e Economia Criativa",
        amount: 1800.0,
        donation_date: new Date("2026-08-10"),
        notes: "Edital municipal de estímulo à produção audiovisual e jogos educativos.",
        is_public: true,
        recorded_by: julia.user_id,
      },
      {
        project_id: projetoGameDev.project_id,
        donor_name: "Gamer Entusiasta Anônimo",
        amount: 400.0,
        donation_date: new Date("2026-08-20"),
        notes: "Doação espontânea em live de divulgação do evento.",
        is_public: true,
        recorded_by: helena.user_id,
      },

      

      {
        project_id: projetoRoboCup.project_id,
        donor_name: "Secretaria Estadual de Educação & Robótica Brasil",
        amount: 3000.0,
        donation_date: new Date("2026-08-25"),
        notes: "Verba educacional de incentivo à ciência, tecnologia e robótica nas escolas.",
        is_public: true,
        recorded_by: clara.user_id,
      },
      {
        project_id: projetoRoboCup.project_id,
        donor_name: "Associação Comercial Amigos da Escola",
        amount: 1500.0,
        donation_date: new Date("2026-09-02"),
        notes: "Patrocínio das empresas locais para transporte e alimentação dos alunos.",
        is_public: true,
        recorded_by: igor.user_id,
      },
    ],
  });

  console.log("✅ Doações e patrocínios cadastrados com sucesso.");

  console.log("\n========================================================");
  console.log("🎉 SEED CONCLUÍDO COM SUCESSO!");
  console.log("========================================================");
  console.log("📋 RESUMO DOS USUÁRIOS DE TESTE (Todos com Email Verificado):");
  console.log("🔑 Senha universal para todos: 'senha123'\n");
  console.log("  1.  alice@email.com   -> Admin / Criadora dos Projetos 1, 4 e 8");
  console.log("  2.  bob@email.com     -> Co-organizador Proj 1 & Criador do Proj 2 (AI Health)");
  console.log("  3.  clara@email.com   -> Gestora Financeira (Doações) & Criadora Proj 3");
  console.log("  4.  diego@email.com   -> Almoxarife / Suprimentos (Materiais em Proj 1, 3 e 5)");
  console.log("  5.  elena@email.com   -> Visualizadora / Jurada (Somente leitura)");
  console.log("  6.  fabio@email.com   -> Maker / IoT & Criador do Proj 5 (AgroTech)");
  console.log("  7.  gabriel@email.com -> Usuário Novo (Sem projetos - Teste de Empty State)");
  console.log("  8.  helena@email.com  -> Inovação Aberta & Criadora do Proj 6 (GameDev)");
  console.log("  9.  igor@email.com    -> Especialista Cloud / Redes & Criador Proj 7 (RoboCup)");
  console.log("  10. julia@email.com   -> Comunicação & Produtora de Eventos (Proj 1 e 6)");
  console.log("========================================================");
  console.log("📁 PROJETOS DISPONÍVEIS PARA TESTAR:");
  console.log("  • Projeto 1: HackaBee 2026 (Público, Completo, Meta 100%+)");
  console.log("  • Projeto 2: AI & Health Hack 2026 (Público, Meta ~82%)");
  console.log("  • Projeto 3: Hackathon Inclusão Digital (Público, Acessibilidade)");
  console.log("  • Projeto 4: FinTech & CyberSecurity (Privado Corporativo)");
  console.log("  • Projeto 5: AgroTech & BioSustentabilidade (Privado Pesquisa)");
  console.log("  • Projeto 6: GameDev & Metaverse Cidadão (Público Cultural)");
  console.log("  • Projeto 7: RoboCup Junior Escolas (Público Educacional)");
  console.log("  • Projeto 8: DeepTech Quantum (Privado Vazio / Empty State)");
  console.log("========================================================\n");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error("❌ Erro durante o seeding:", e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
