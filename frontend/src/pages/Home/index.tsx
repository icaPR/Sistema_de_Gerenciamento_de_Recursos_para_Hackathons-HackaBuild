import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

import Header from "../../components/Header";
import { Footer } from "../../components/Footer";
import { ProjectSection } from "../../components/ProjectSection";

import { usePrivateProjects } from "../../hooks/usePrivateProjects";
import { usePublicProjects } from "../../hooks/usePublicProjects";

import {
  FaPlus,
  FaRocket,
  FaLaptopCode,
  FaGlobe,
  FaCodeBranch,
} from "react-icons/fa";

import {
  Container,
  Content,
  HomeInner,
  HeroBanner,
  HeroTopRow,
  HeroTextGroup,
  HeroBadge,
  Title,
  Text,
  HeroActions,
  CreateButton,
  DashboardStatsGrid,
  StatCard,
  StatIconBox,
  StatInfo,
  StatValue,
  StatLabel,
  StatDesc,
} from "./styles";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    projects: privateProjects,
    loading: loadingPrivate,
    error: errorPrivate,
  } = usePrivateProjects();

  const {
    projects: publicProjects,
    loading: loadingPublic,
    error: errorPublic,
  } = usePublicProjects();

  const handleCreateProject = () => {
    navigate("/projects/new");
  };

  const totalProjetos =
    (privateProjects?.length ?? 0) + (publicProjects?.length ?? 0);

  return (
    <Container>
      <Header />
      <Content>
        <HomeInner>
          {}
          <HeroBanner>
            <HeroTopRow>
              <HeroTextGroup>
                <HeroBadge>
                  <FaRocket /> Painel do Participante
                </HeroBadge>
                <Title>
                  Bem-vindo(a) de volta
                  {user?.name ? (
                    <>
                      , <span className="gradient-text">{user.name}</span>!
                    </>
                  ) : (
                    "!"
                  )}
                </Title>
                <Text>
                  Gerencie seus projetos, requisite materiais para prototipagem
                  e explore as soluções inovadoras desenvolvidas por toda a
                  comunidade maker.
                </Text>
              </HeroTextGroup>

              <HeroActions>
                <CreateButton onClick={handleCreateProject}>
                  <FaPlus size={13} /> Novo Projeto
                </CreateButton>
              </HeroActions>
            </HeroTopRow>

            {}
            <DashboardStatsGrid>
              <StatCard>
                <StatIconBox>
                  <FaLaptopCode />
                </StatIconBox>
                <StatInfo>
                  <StatValue>
                    {loadingPrivate ? "..." : privateProjects?.length ?? 0}
                  </StatValue>
                  <StatLabel>Meus Projetos</StatLabel>
                  <StatDesc>Projetos sob sua liderança</StatDesc>
                </StatInfo>
              </StatCard>

              <StatCard>
                <StatIconBox>
                  <FaGlobe />
                </StatIconBox>
                <StatInfo>
                  <StatValue>
                    {loadingPublic ? "..." : publicProjects?.length ?? 0}
                  </StatValue>
                  <StatLabel>Projetos Públicos</StatLabel>
                  <StatDesc>Iniciativas abertas da comunidade</StatDesc>
                </StatInfo>
              </StatCard>

              <StatCard>
                <StatIconBox>
                  <FaCodeBranch />
                </StatIconBox>
                <StatInfo>
                  <StatValue>
                    {loadingPrivate || loadingPublic ? "..." : totalProjetos}
                  </StatValue>
                  <StatLabel>Ecossistema Geral</StatLabel>
                  <StatDesc>Total de projetos visíveis</StatDesc>
                </StatInfo>
              </StatCard>
            </DashboardStatsGrid>
          </HeroBanner>

          {}
          <ProjectSection
            title="Meus Projetos"
            subtitle="Gerencie seus protótipos, requisições de componentes e equipes ativas"
            icon={<FaLaptopCode size={20} />}
            projects={privateProjects}
            loading={loadingPrivate}
            error={errorPrivate}
            showPrivateBadge={true}
            emptyMessage="Você ainda não possui projetos cadastrados. Comece criando seu primeiro projeto!"
            actionComponent={
              <CreateButton onClick={handleCreateProject}>
                <FaPlus size={13} /> Novo Projeto
              </CreateButton>
            }
          />

          {}
          <ProjectSection
            title="Projetos da Comunidade Maker"
            subtitle="Explore ideias, componentes e repositórios desenvolvidos por outras equipes"
            icon={<FaGlobe size={20} />}
            projects={publicProjects}
            loading={loadingPublic}
            error={errorPublic}
            emptyMessage="Nenhum projeto público disponível no momento. Explore e inspire-se para criar o seu!"
          />
        </HomeInner>
      </Content>
      <Footer />
    </Container>
  );
}
