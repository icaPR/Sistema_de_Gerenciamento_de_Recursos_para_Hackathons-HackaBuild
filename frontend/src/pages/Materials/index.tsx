import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Header from "../../components/Header";
import ProjectSidebar from "../../components/ProjectSidebar";
import { MaterialsTable } from "../../components/MaterialsTable";
import { LoadingPulse } from "../../components/LoadingPulse";

import { useProject } from "../../contexts/ProjectContext";
import { usePermissions } from "../../hooks/usePermissions";
import { useAuth } from "../../contexts/AuthContext";

import {
  FaBoxes,
  FaRocket,
  FaDollarSign,
  FaCheckCircle,
  FaUserShield,
  FaEye,
} from "react-icons/fa";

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
  TableSection,
  ErrorMessage,
} from "./styles";

export default function Materials() {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const { project, materials, fetchProjectData, loading, error } =
    useProject();
  const { permissions, isLoading: permissionsLoading } = usePermissions(projectId);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    let isMounted = true;
    if (projectId) {
      fetchProjectData(projectId).then((res) => {
        if (!isMounted) return;
        if (res?.isAccessDenied) {
          navigate(isAuthenticated ? "/home" : "/login", { replace: true });
        }
      });
    }
    return () => {
      isMounted = false;
    };
  }, [projectId, fetchProjectData, navigate, isAuthenticated]);

  const canManageMaterials = permissions?.can_manage_materials === true;

  const totalItens = materials?.length ?? 0;
  const totalCusto = (materials || []).reduce(
    (acc, m) =>
      acc +
      ((Number(m.quantidade) || 0) * (Number(m.valor_unitario) || 0) +
        (Number(m.frete) || 0)),
    0
  );
  const itensConcluidos = (materials || []).filter(
    (m) => m.status === "concluido"
  ).length;

  const renderContent = () => {
    if (loading || permissionsLoading) {
      return <LoadingPulse />;
    }
    if (error) {
      return (
        <ErrorMessage>
          {error || "Ocorreu um problema ao carregar os dados do projeto."}
        </ErrorMessage>
      );
    }
    if (!project) {
      return (
        <ErrorMessage>
          Projeto não encontrado ou você não tem acesso a este evento.
        </ErrorMessage>
      );
    }

    return (
      <TableSection>
        <MaterialsTable
          canManage={canManageMaterials}
          projectId={projectId}
        />
      </TableSection>
    );
  };

  return (
    <Container>
      <Header />

      <MainLayout>
        {}
        <ProjectSidebar projectId={projectId} activeTab="materials" />

        {}
        <Content>
          {}
          <HeaderContent>
            <HeroBadge>
              <FaRocket /> Centro de Operações do Hackathon
            </HeroBadge>

            <Title>
              {project ? (
                <>
                  Materiais: <span className="highlight">{project.name}</span>
                </>
              ) : (
                "Carregando projeto..."
              )}
            </Title>

            <Text>
              {project?.description
                ? project.description
                : "Acompanhe e gerencie todos os recursos de hardware, peças, suprimentos e gastos para o desenvolvimento do seu protótipo durante a maratona."}
            </Text>

            {}
            <MetricsGrid>
              <MetricCard>
                <MetricIconBox>
                  <FaBoxes />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>{totalItens}</MetricValue>
                  <MetricLabel>Itens Cadastrados</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  <FaDollarSign />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>
                    {totalCusto.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                      maximumFractionDigits: 0,
                    })}
                  </MetricValue>
                  <MetricLabel>Investimento Total</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  <FaCheckCircle />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>
                    {itensConcluidos} / {totalItens}
                  </MetricValue>
                  <MetricLabel>Itens Concluídos</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  {canManageMaterials ? <FaUserShield /> : <FaEye />}
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue style={{ fontSize: "1.1rem" }}>
                    {canManageMaterials ? "Editor" : "Visualizador"}
                  </MetricValue>
                  <MetricLabel>
                    {canManageMaterials
                      ? "Permissão Total"
                      : "Apenas Leitura"}
                  </MetricLabel>
                </MetricInfo>
              </MetricCard>
            </MetricsGrid>
          </HeaderContent>

          {}
          {renderContent()}
        </Content>
      </MainLayout>
    </Container>
  );
}
