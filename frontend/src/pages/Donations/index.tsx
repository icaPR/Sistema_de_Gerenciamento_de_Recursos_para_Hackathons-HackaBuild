import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Header from "../../components/Header";
import ProjectSidebar from "../../components/ProjectSidebar";
import DonationsTable from "../../components/DonationsTable";
import { LoadingPulse } from "../../components/LoadingPulse";

import { useProject } from "../../contexts/ProjectContext";
import { usePermissions } from "../../hooks/usePermissions";
import { useAuth } from "../../contexts/AuthContext";

import {
  FaHandHoldingHeart,
  FaDollarSign,
  FaUsers,
  FaAward,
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

export default function Donations() {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const { project, donations, fetchProjectData, loading, error } =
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

  const canManageDonations = permissions?.can_manage_donations === true;

  const totalDoacoes = donations?.length ?? 0;
  const totalArrecadado = (donations || []).reduce(
    (acc, d) => acc + (Number(d.amount) || 0),
    0
  );
  const maiorDoacao = (donations || []).reduce(
    (max, d) => Math.max(max, Number(d.amount) || 0),
    0
  );

  const renderContent = () => {
    if (loading || permissionsLoading) {
      return <LoadingPulse />;
    }
    if (error) {
      return (
        <ErrorMessage>
          {error || "Ocorreu um erro ao carregar as doações do projeto."}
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
        <DonationsTable
          canManage={canManageDonations}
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
        <ProjectSidebar projectId={projectId} activeTab="donations" />

        {}
        <Content>
          {}
          <HeaderContent>
            <HeroBadge>
              <FaHandHoldingHeart /> Central de Financiamento & Patrocínio
            </HeroBadge>

            <Title>
              {project ? (
                <>
                  Doações: <span className="highlight">{project.name}</span>
                </>
              ) : (
                "Carregando doações..."
              )}
            </Title>

            <Text>
              Acompanhe, audite e gerencie todas as doações e aportes financeiros destinados à execução do projeto durante o hackathon.
            </Text>

            {}
            <MetricsGrid>
              <MetricCard>
                <MetricIconBox>
                  <FaDollarSign />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>
                    {totalArrecadado.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                      maximumFractionDigits: 0,
                    })}
                  </MetricValue>
                  <MetricLabel>Total Arrecadado</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  <FaUsers />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>{totalDoacoes}</MetricValue>
                  <MetricLabel>Doações Registradas</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  <FaAward />
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue>
                    {maiorDoacao.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                      maximumFractionDigits: 0,
                    })}
                  </MetricValue>
                  <MetricLabel>Maior Contribuição</MetricLabel>
                </MetricInfo>
              </MetricCard>

              <MetricCard>
                <MetricIconBox>
                  {canManageDonations ? <FaUserShield /> : <FaEye />}
                </MetricIconBox>
                <MetricInfo>
                  <MetricValue style={{ fontSize: "1.1rem" }}>
                    {canManageDonations ? "Gestor" : "Consulta"}
                  </MetricValue>
                  <MetricLabel>
                    {canManageDonations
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
