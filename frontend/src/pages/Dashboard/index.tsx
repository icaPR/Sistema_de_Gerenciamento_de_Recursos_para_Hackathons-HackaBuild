import { useEffect, useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import Header from "../../components/Header";
import ProjectSidebar from "../../components/ProjectSidebar";
import { LoadingPulse } from "../../components/LoadingPulse";
import { RankingCard } from "../../components/RakingCard";

import { useProject } from "../../contexts/ProjectContext";
import { useAuth } from "../../contexts/AuthContext";
import { usePermissions } from "../../hooks/usePermissions";
import { api } from "../../services/api";

import {
  FaChartPie,
  FaCoins,
  FaBoxes,
  FaUsers,
  FaTrophy,
  FaSearch,
  FaCalendarAlt,
  FaHandHoldingHeart,
  FaExclamationCircle,
  FaRocket,
  FaEnvelope,
  FaWhatsapp,
  FaQrcode,
  FaCopy,
  FaCheck,
  FaExternalLinkAlt,
  FaHandshake,
} from "react-icons/fa";
import { GiPodiumWinner, GiPodiumSecond, GiPodiumThird } from "react-icons/gi";

import {
  Container,
  MainLayout,
  Content,
  HeaderContent,
  HeroBadge,
  Title,
  Text,
  MetricsGrid,
  MetricCard,
  MetricIconBox,
  MetricInfo,
  MetricValue,
  MetricLabel,
  SectionContainer,
  SectionHeader,
  SectionTitle,
  SectionSubtitle,
  ChartCard,
  CircularGaugeWrapper,
  SvgGauge,
  GaugeTrack,
  GaugeProgress,
  GaugeCenterInfo,
  GaugePercentNumber,
  GaugePercentLabel,
  ProgressDetailsColumn,
  ProgressItem,
  ProgressItemHeader,
  ProgressItemTitle,
  ProgressItemValues,
  ProgressBarTrack,
  ProgressBarFill,
  ProgressMiniStatsGrid,
  ProgressMiniStat,
  ProgressMiniStatLabel,
  ProgressMiniStatValue,
  RankingGrid,
  EmptyPodiumCard,
  DonorsListCard,
  DonorsListControls,
  DonorsCountBadge,
  SearchInputContainer,
  SearchInput,
  DonorsListTable,
  DonorItemRow,
  DonorLeftGroup,
  DonorRankPosition,
  DonorAvatarBadge,
  DonorDetails,
  DonorName,
  DonorMetaInfo,
  DonorRightGroup,
  DonorAmountText,
  DonorSharePill,
  EmptyStateBox,
  ErrorMessage,
  ContactSection,
  ContactHeader,
  ContactHeaderTitle,
  ContactHeaderSubtitle,
  ContactGrid,
  ContactCard,
  ContactIconBox,
  ContactInfo,
  ContactLabel,
  ContactLink,
  ContactEmpty,
  PixWrapper,
  PixKeyText,
  PixCopyButton,
} from "./styles";

export default function Dashboard() {
  const navigate = useNavigate();
  const { projectId: routeProjectId } = useParams<{ projectId: string }>();
  const {
    project,
    materials,
    donations,
    fetchProjectData,
    loading,
    error,
  } = useProject();
  const { isAuthenticated } = useAuth();

  const [activeProjectId, setActiveProjectId] = useState<string>(
    routeProjectId || "",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [initialFetchDone, setInitialFetchDone] = useState(false);
  const [pixCopied, setPixCopied] = useState(false);

  const handleCopyPix = (pixKey: string) => {
    if (!pixKey) return;
    navigator.clipboard
      .writeText(pixKey)
      .then(() => {
        setPixCopied(true);
        setTimeout(() => setPixCopied(false), 2500);
      })
      .catch((err) => {
        console.error("Falha ao copiar chave PIX:", err);
      });
  };

  const getWhatsappUrl = (val?: string) => {
    if (!val) return "";
    if (val.startsWith("http://") || val.startsWith("https://")) {
      return val;
    }
    const cleanNumber = val.replace(/\D/g, "");
    return `https://wa.me/${cleanNumber}`;
  };

  const { permissions, isLoading: permissionsLoading } =
    usePermissions(activeProjectId);

  // Efeito para carregar dados caso venha via URL ou buscar o primeiro projeto se acessado diretamente em /dashboard
  useEffect(() => {
    let isMounted = true;
    const init = async () => {
      if (routeProjectId) {
        setActiveProjectId(routeProjectId);
        const res = await fetchProjectData(routeProjectId);
        if (!isMounted) return;
        if (res?.isAccessDenied) {
          navigate(isAuthenticated ? "/home" : "/login", { replace: true });
          return;
        }
      } else if (project?.project_id) {
        setActiveProjectId(String(project.project_id));
        await fetchProjectData(String(project.project_id));
      } else {
        // Tenta buscar o primeiro projeto disponível para o usuário
        try {
          const res = await api.get("/projects/private/all");
          const first = res.data?.[0];
          if (!isMounted) return;
          if (first?.project_id) {
            setActiveProjectId(String(first.project_id));
            await fetchProjectData(String(first.project_id));
          } else {
            const pubRes = await api.get("/projects/public/all");
            const firstPub = pubRes.data?.[0];
            if (!isMounted) return;
            if (firstPub?.project_id) {
              setActiveProjectId(String(firstPub.project_id));
              await fetchProjectData(String(firstPub.project_id));
            }
          }
        } catch (err) {
          console.error("Erro ao buscar projetos para o dashboard:", err);
        }
      }
      if (isMounted) {
        setInitialFetchDone(true);
      }
    };

    init();
    return () => {
      isMounted = false;
    };
  }, [routeProjectId, fetchProjectData, navigate, isAuthenticated]);

  // Cálculos de materiais
  const totalMaterials = materials?.length ?? 0;
  const concludedMaterials = (materials || []).filter(
    (m) => m.status === "concluido",
  ).length;

  const totalCustoMateriais = (materials || []).reduce(
    (acc, m) =>
      acc +
      ((Number(m.quantidade) || 0) * (Number(m.valor_unitario) || 0) +
        (Number(m.frete) || 0)),
    0,
  );

  // Cálculos de doações
  const totalArrecadado = (donations || []).reduce(
    (acc, d) => acc + (Number(d.amount) || 0),
    0,
  );

  const totalDoacoes = donations?.length ?? 0;

  const maiorDoacao = (donations || []).reduce(
    (max, d) => Math.max(max, Number(d.amount) || 0),
    0,
  );

  const valorRestante = Math.max(0, totalCustoMateriais - totalArrecadado);

  // Porcentagem Geral da Meta (Arrecadado / Custo dos Materiais)
  const porcentagemGeral =
    totalCustoMateriais > 0
      ? Math.round((totalArrecadado / totalCustoMateriais) * 100)
      : totalArrecadado > 0
        ? 100
        : 0;

  // Valor limitado para renderização no arco do gráfico SVG (0% a 100%)
  const porcentagemGrafico = Math.min(100, Math.max(0, porcentagemGeral));

  // Geometria do Gráfico Circular SVG
  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (porcentagemGrafico / 100) * circumference;

  // Porcentagem de Materiais Concluídos
  const porcentagemMateriais =
    totalMaterials > 0
      ? Math.round((concludedMaterials / totalMaterials) * 100)
      : 0;

  // Agrupamento e Ranking dos Doadores por total doado
  const allDonors = useMemo(() => {
    const donorsMap = new Map<
      string,
      {
        name: string;
        totalAmount: number;
        donationsCount: number;
        lastDate?: string;
        notes?: string;
      }
    >();

    (donations || []).forEach((d) => {
      const rawName = (d.donor_name || "").trim() || "Doador Anônimo";
      const key = rawName.toLowerCase();
      const existing = donorsMap.get(key);
      if (existing) {
        existing.totalAmount += Number(d.amount) || 0;
        existing.donationsCount += 1;
        if (
          d.donation_date &&
          (!existing.lastDate ||
            new Date(d.donation_date) > new Date(existing.lastDate))
        ) {
          existing.lastDate = d.donation_date;
        }
      } else {
        donorsMap.set(key, {
          name: rawName,
          totalAmount: Number(d.amount) || 0,
          donationsCount: 1,
          lastDate: d.donation_date,
          notes: d.notes,
        });
      }
    });

    return Array.from(donorsMap.values()).sort(
      (a, b) => b.totalAmount - a.totalAmount,
    );
  }, [donations]);

  // Top 3 doadores
  const top3Donors = useMemo(() => allDonors.slice(0, 3), [allDonors]);

  // Lista de doadores filtrada pela busca
  const filteredDonors = useMemo(() => {
    if (!searchTerm.trim()) return allDonors;
    const term = searchTerm.toLowerCase();
    return allDonors.filter((d) => d.name.toLowerCase().includes(term));
  }, [allDonors, searchTerm]);

  // Helper para formatar moeda BRL
  const formatBRL = (val: number) =>
    (val || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  // Ticket médio por doador
  const ticketMedio =
    allDonors.length > 0 ? totalArrecadado / allDonors.length : 0;

  const renderContent = () => {
    if (loading || permissionsLoading || !initialFetchDone) {
      return <LoadingPulse />;
    }

    if (error) {
      return (
        <ErrorMessage>
          {error || "Ocorreu um problema ao carregar o dashboard do projeto."}
        </ErrorMessage>
      );
    }

    if (!project) {
      return (
        <ErrorMessage>
          Projeto não encontrado. Por favor, acesse a página de{" "}
          <Link to="/home" style={{ color: "#ccf381", fontWeight: 700 }}>
            Projetos
          </Link>{" "}
          para selecionar um projeto ativo.
        </ErrorMessage>
      );
    }

    return (
      <>
        {/* =========================================================
            SEÇÃO 1: GRÁFICO DA PORCENTAGEM GERAL & PROGRESSO
            ========================================================= */}
        <SectionContainer>
          <SectionHeader>
            <SectionTitle>
              <FaChartPie /> Progresso Geral & Arrecadação
            </SectionTitle>
            <SectionSubtitle>
              Acompanhamento gráfico da meta financeira orçada em relação ao
              total arrecadado e status dos insumos
            </SectionSubtitle>
          </SectionHeader>

          <ChartCard>
            {/* Gráfico Circular Donut com SVG */}
            <CircularGaugeWrapper>
              <SvgGauge viewBox="0 0 180 180">
                <defs>
                  <linearGradient
                    id="gaugeGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8a2be2" />
                    <stop offset="50%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#ccf381" />
                  </linearGradient>
                </defs>
                <GaugeTrack cx="90" cy="90" r={radius} />
                <GaugeProgress
                  cx="90"
                  cy="90"
                  r={radius}
                  stroke="url(#gaugeGrad)"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </SvgGauge>

              <GaugeCenterInfo>
                <GaugePercentNumber>{porcentagemGeral}%</GaugePercentNumber>
                <GaugePercentLabel>Meta Geral</GaugePercentLabel>
              </GaugeCenterInfo>
            </CircularGaugeWrapper>

            {/* Coluna com Barras de Progresso e Métricas Detalhadas */}
            <ProgressDetailsColumn>
              {/* Barra: Arrecadação Financeira */}
              <ProgressItem>
                <ProgressItemHeader>
                  <ProgressItemTitle>
                    <FaCoins /> Arrecadação Financeira da Meta
                  </ProgressItemTitle>
                  <ProgressItemValues>
                    <strong>{formatBRL(totalArrecadado)}</strong> de{" "}
                    {formatBRL(totalCustoMateriais)}
                  </ProgressItemValues>
                </ProgressItemHeader>
                <ProgressBarTrack>
                  <ProgressBarFill widthPercent={porcentagemGrafico} />
                </ProgressBarTrack>
              </ProgressItem>

              {/* Barra: Conclusão de Aquisição de Materiais */}
              <ProgressItem>
                <ProgressItemHeader>
                  <ProgressItemTitle>
                    <FaBoxes /> Aquisição de Materiais & Peças
                  </ProgressItemTitle>
                  <ProgressItemValues>
                    <strong>{concludedMaterials}</strong> de {totalMaterials}{" "}
                    itens concluídos ({porcentagemMateriais}%)
                  </ProgressItemValues>
                </ProgressItemHeader>
                <ProgressBarTrack>
                  <ProgressBarFill
                    widthPercent={porcentagemMateriais}
                    gradientType="materials"
                  />
                </ProgressBarTrack>
              </ProgressItem>

              {/* Mini Estatísticas Complementares */}
              <ProgressMiniStatsGrid>
                <ProgressMiniStat>
                  <ProgressMiniStatLabel>
                    Restante p/ Meta
                  </ProgressMiniStatLabel>
                  <ProgressMiniStatValue style={{ color: "#f87171" }}>
                    {formatBRL(valorRestante)}
                  </ProgressMiniStatValue>
                </ProgressMiniStat>

                <ProgressMiniStat>
                  <ProgressMiniStatLabel>
                    Ticket Médio / Doador
                  </ProgressMiniStatLabel>
                  <ProgressMiniStatValue style={{ color: "#a78bfa" }}>
                    {formatBRL(ticketMedio)}
                  </ProgressMiniStatValue>
                </ProgressMiniStat>

                <ProgressMiniStat>
                  <ProgressMiniStatLabel>
                    Maior Aporte Único
                  </ProgressMiniStatLabel>
                  <ProgressMiniStatValue style={{ color: "#ccf381" }}>
                    {formatBRL(maiorDoacao)}
                  </ProgressMiniStatValue>
                </ProgressMiniStat>
              </ProgressMiniStatsGrid>
            </ProgressDetailsColumn>
          </ChartCard>
        </SectionContainer>

        {/* =========================================================
            SEÇÃO 2: RANKING DOS 3 MAIORES DOADORES
            ========================================================= */}
        <SectionContainer>
          <SectionHeader>
            <SectionTitle>
              <FaTrophy /> Pódio: 3 Maiores Doadores
            </SectionTitle>
            <SectionSubtitle>
              Reconhecimento de honra aos apoiadores que mais destinaram
              recursos ao projeto
            </SectionSubtitle>
          </SectionHeader>

          <RankingGrid>
            {/* 1º Lugar */}
            {top3Donors[0] ? (
              <RankingCard
                place={1}
                name={top3Donors[0].name}
                amount={top3Donors[0].totalAmount}
                donationsCount={top3Donors[0].donationsCount}
                percentageOfTotal={
                  totalArrecadado > 0
                    ? (top3Donors[0].totalAmount / totalArrecadado) * 100
                    : 0
                }
                description={
                  top3Donors[0].notes ||
                  "Principal patrocinador e parceiro de inovação do projeto."
                }
              />
            ) : (
              <EmptyPodiumCard>
                <GiPodiumWinner />
                <span className="title">1º Lugar Aberto</span>
                <span className="desc">
                  Nenhuma doação registrada até o momento. Seja o maior
                  apoiador!
                </span>
              </EmptyPodiumCard>
            )}

            {/* 2º Lugar */}
            {top3Donors[1] ? (
              <RankingCard
                place={2}
                name={top3Donors[1].name}
                amount={top3Donors[1].totalAmount}
                donationsCount={top3Donors[1].donationsCount}
                percentageOfTotal={
                  totalArrecadado > 0
                    ? (top3Donors[1].totalAmount / totalArrecadado) * 100
                    : 0
                }
                description={
                  top3Donors[1].notes ||
                  "Apoiador chave na viabilização do protótipo."
                }
              />
            ) : (
              <EmptyPodiumCard>
                <GiPodiumSecond />
                <span className="title">2º Lugar Aberto</span>
                <span className="desc">
                  Vaga disponível no pódio dos grandes investidores do evento.
                </span>
              </EmptyPodiumCard>
            )}

            {/* 3º Lugar */}
            {top3Donors[2] ? (
              <RankingCard
                place={3}
                name={top3Donors[2].name}
                amount={top3Donors[2].totalAmount}
                donationsCount={top3Donors[2].donationsCount}
                percentageOfTotal={
                  totalArrecadado > 0
                    ? (top3Donors[2].totalAmount / totalArrecadado) * 100
                    : 0
                }
                description={
                  top3Donors[2].notes ||
                  "Contribuição essencial para as metas da equipe."
                }
              />
            ) : (
              <EmptyPodiumCard>
                <GiPodiumThird />
                <span className="title">3º Lugar Aberto</span>
                <span className="desc">
                  Faça sua contribuição e garanta sua vaga no quadro de honra.
                </span>
              </EmptyPodiumCard>
            )}
          </RankingGrid>
        </SectionContainer>

        {/* =========================================================
            SEÇÃO 3: LISTA SIMPLES DE DOADORES
            ========================================================= */}
        <SectionContainer>
          <SectionHeader>
            <SectionTitle>
              <FaUsers /> Lista Completa de Doadores
            </SectionTitle>
            <SectionSubtitle>
              Todos os colaboradores, empresas e mentores que investiram no
              desenvolvimento deste protótipo
            </SectionSubtitle>
          </SectionHeader>

          <DonorsListCard>
            <DonorsListControls>
              <DonorsCountBadge>
                <FaHandHoldingHeart /> {allDonors.length}{" "}
                {allDonors.length === 1
                  ? "Doador Cadastrado"
                  : "Doadores Cadastrados"}
              </DonorsCountBadge>

              <SearchInputContainer>
                <FaSearch />
                <SearchInput
                  type="text"
                  placeholder="Filtrar por nome do doador..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </SearchInputContainer>
            </DonorsListControls>

            {filteredDonors.length === 0 ? (
              <EmptyStateBox>
                <FaExclamationCircle />
                <p>
                  {searchTerm
                    ? `Nenhum doador encontrado com o termo "${searchTerm}".`
                    : "Nenhuma doação registrada até o momento neste projeto."}
                </p>
                {permissions?.can_manage_donations && (
                  <Link
                    to={`/project/${activeProjectId}/donations`}
                    style={{
                      marginTop: "0.5rem",
                      color: "#ccf381",
                      fontWeight: 700,
                      textDecoration: "underline",
                      fontSize: "0.875rem",
                    }}
                  >
                    Ir para Gerenciar Doações e registrar a primeira
                  </Link>
                )}
              </EmptyStateBox>
            ) : (
              <DonorsListTable>
                {filteredDonors.map((donor, index) => {
                  const initials = donor.name
                    .trim()
                    .split(" ")
                    .filter(Boolean)
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase();

                  const share =
                    totalArrecadado > 0
                      ? ((donor.totalAmount / totalArrecadado) * 100).toFixed(1)
                      : "0.0";

                  return (
                    <DonorItemRow key={`${donor.name}-${index}`}>
                      <DonorLeftGroup>
                        <DonorRankPosition rank={index + 1}>
                          #{index + 1}
                        </DonorRankPosition>

                        <DonorAvatarBadge>{initials}</DonorAvatarBadge>

                        <DonorDetails>
                          <DonorName>{donor.name}</DonorName>
                          <DonorMetaInfo>
                            <span>
                              {donor.donationsCount}{" "}
                              {donor.donationsCount === 1
                                ? "contribuição"
                                : "contribuições"}
                            </span>
                            {donor.lastDate && (
                              <>
                                <span>•</span>
                                <span
                                  style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "0.25rem",
                                  }}
                                >
                                  <FaCalendarAlt size={10} />
                                  {new Date(donor.lastDate).toLocaleDateString(
                                    "pt-BR",
                                    {
                                      timeZone: "UTC",
                                    },
                                  )}
                                </span>
                              </>
                            )}
                          </DonorMetaInfo>
                        </DonorDetails>
                      </DonorLeftGroup>

                      <DonorRightGroup>
                        <DonorSharePill>{share}% do total</DonorSharePill>
                        <DonorAmountText>
                          {formatBRL(donor.totalAmount)}
                        </DonorAmountText>
                      </DonorRightGroup>
                    </DonorItemRow>
                  );
                })}
              </DonorsListTable>
            )}
          </DonorsListCard>
        </SectionContainer>
      </>
    );
  };

  return (
    <Container>
      <Header />

      <MainLayout>
        {/* Menu Lateral Fixo com Guia Dashboard Ativa */}
        <ProjectSidebar projectId={activeProjectId} activeTab="dashboard" />

        {/* Conteúdo Principal do Dashboard */}
        <Content>
          <HeaderContent>
            <HeroBadge>
              <FaRocket /> Centro de Inteligência & Desempenho
            </HeroBadge>

            <Title>
              {project ? (
                <>
                  Dashboard: <span className="highlight">{project.name}</span>
                </>
              ) : (
                "Dashboard do Projeto"
              )}
            </Title>

            <Text>
              {project?.description
                ? project.description
                : "Visão consolidada do progresso orçamentário, metas de financiamento, maiores doadores e alocação de recursos da equipe."}
            </Text>

            {/* Grade com 4 Métricas de Cabeçalho (Idêntica ao estilo de Materiais e Doações) */}
            <MetricsGrid>
              <MetricCard>
                <MetricIconBox>
                  <FaCoins />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>{formatBRL(totalArrecadado)}</MetricValue>
                  <MetricLabel>Total Arrecadado</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  <FaBoxes />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>{formatBRL(totalCustoMateriais)}</MetricValue>
                  <MetricLabel>Meta de Materiais</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  <FaChartPie />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>{porcentagemGeral}%</MetricValue>
                  <MetricLabel>Meta Alcançada</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  <FaUsers />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>{allDonors.length}</MetricValue>
                  <MetricLabel>
                    Doadores ({totalDoacoes}{" "}
                    {totalDoacoes === 1 ? "doação" : "doações"})
                  </MetricLabel>
                </MetricInfo>
              </MetricCard>
            </MetricsGrid>

            {/* Informações de Contato e Doação Direta (Email, WhatsApp, PIX) */}
            <ContactSection>
              <ContactHeader>
                <ContactHeaderTitle>
                  <FaHandshake /> Contato & Apoio Direto
                </ContactHeaderTitle>
                <ContactHeaderSubtitle>
                  Canais de comunicação com a equipe e chave PIX para apoio financeiro
                </ContactHeaderSubtitle>
              </ContactHeader>

              <ContactGrid>
                {/* E-mail */}
                <ContactCard $variant="email">
                  <ContactIconBox $variant="email">
                    <FaEnvelope />
                  </ContactIconBox>
                  <ContactInfo>
                    <ContactLabel>E-mail da Equipe</ContactLabel>
                    {project?.email ? (
                      <ContactLink
                        href={`mailto:${project.email}`}
                        title={`Enviar e-mail para ${project.email}`}
                      >
                        <span>{project.email}</span>
                        <FaExternalLinkAlt size={10} />
                      </ContactLink>
                    ) : (
                      <ContactEmpty>Não informado</ContactEmpty>
                    )}
                  </ContactInfo>
                </ContactCard>

                {/* WhatsApp */}
                <ContactCard $variant="whatsapp">
                  <ContactIconBox $variant="whatsapp">
                    <FaWhatsapp />
                  </ContactIconBox>
                  <ContactInfo>
                    <ContactLabel>WhatsApp</ContactLabel>
                    {project?.whatsapp ? (
                      <ContactLink
                        href={getWhatsappUrl(project.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whatsapp"
                        title="Abrir conversa no WhatsApp"
                      >
                        <span>{project.whatsapp}</span>
                        <FaExternalLinkAlt size={10} />
                      </ContactLink>
                    ) : (
                      <ContactEmpty>Não informado</ContactEmpty>
                    )}
                  </ContactInfo>
                </ContactCard>

                {/* PIX */}
                <ContactCard $variant="pix">
                  <ContactIconBox $variant="pix">
                    <FaQrcode />
                  </ContactIconBox>
                  <ContactInfo>
                    <ContactLabel>Chave PIX</ContactLabel>
                    {project?.pix ? (
                      <PixWrapper>
                        <PixKeyText title={project.pix}>{project.pix}</PixKeyText>
                        <PixCopyButton
                          type="button"
                          onClick={() => handleCopyPix(project.pix!)}
                          $copied={pixCopied}
                          title="Copiar chave PIX para a área de transferência"
                        >
                          {pixCopied ? (
                            <>
                              <FaCheck size={11} /> Copiado!
                            </>
                          ) : (
                            <>
                              <FaCopy size={11} /> Copiar
                            </>
                          )}
                        </PixCopyButton>
                      </PixWrapper>
                    ) : (
                      <ContactEmpty>Não informado</ContactEmpty>
                    )}
                  </ContactInfo>
                </ContactCard>
              </ContactGrid>
            </ContactSection>
          </HeaderContent>

          {renderContent()}
        </Content>
      </MainLayout>
    </Container>
  );
}
