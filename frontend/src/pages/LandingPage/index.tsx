import { useState, useEffect, useRef } from "react";
import { Footer } from "../../components/Footer";
import Header from "../../components/Header";
import { ProjectSection } from "../../components/ProjectSection";
import { usePublicProjects } from "../../hooks/usePublicProjects";
import { Imagens } from "../../assets";

import {
  Container,
  Content,
  HeroContainer,
  HeroBadge,
  Title,
  Text,
  HeroPills,
  HeroPill,
  HeroActions,
  PrimaryButton,
  SecondaryButton,
  WhySection,
  SectionTitleWrapper,
  SectionCategory,
  SectionHeading,
  SectionSubheading,
  WhyGrid,
  WhyCard,
  WhyTopBar,
  WhyDomainTag,
  WhyHeader,
  WhyIconBox,
  WhyTitle,
  WhyComparison,
  ProblemBox,
  SolutionBox,
  WhyFooter,
  ModuleTagPill,
  CarouselSection,
  TabsContainer,
  ToolTab,
  CarouselDisplay,
  ToolDetails,
  ToolModuleTag,
  ToolTitle,
  ToolDescription,
  FeatureList,
  FeatureItem,
  ToolActionRow,
  ToolActionButton,
  MockupWrapper,
  WindowMockup,
  WindowHeader,
  WindowDots,
  WindowSearchBar,
  WindowRightControls,
  WindowTag,
  WindowZoomButton,
  ShowcaseScrollArea,
  ShowcaseImage,
  LightboxOverlay,
  LightboxHeader,
  LightboxTitleGroup,
  LightboxTitle,
  LightboxCloseButton,
  LightboxBody,
  CarouselControls,
  NavButton,
  Indicators,
  IndicatorDot,
  SlideCount,
  FeaturesSection,
  FeaturesGrid,
  FeatureCard,
  FeatureIconBox,
  FeatureTitle,
  FeatureDescription,
  FeaturePill,
  StatsContainer,
  StatsGrid,
  StatItem,
  StatNumber,
  StatLabel,
  StatText,
  ProjectSectionWrapper,
  ProjectSectionHeaderIntro,
  CtaBanner,
  CtaCard,
  CtaTitle,
  CtaText,
  CtaButton,
} from "./styles";

import {
  FaRocket,
  FaBoxes,
  FaDonate,
  FaArrowRight,
  FaGlobe,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
  FaTimesCircle,
  FaUserShield,
  FaHandHoldingHeart,
  FaChartPie,
  FaCoins,
  FaShieldAlt,
  FaExchangeAlt,
  FaSearchPlus,
  FaTimes,
} from "react-icons/fa";

interface ToolItem {
  id: string;
  tabLabel: string;
  module: string;
  title: string;
  description: string;
  bullets: string[];
  url: string;
  tag: string;
  icon: React.ReactNode;
  image: string;
}

const TOOLS_DATA: ToolItem[] = [
  {
    id: "dashboard",
    tabLabel: "📊 Painel de Transparência",
    module: "Transparência Aberta & Gastos",
    title: "Painel Público de Transparência e Prestação de Contas",
    description:
      "Acessível publicamente por qualquer pessoa (inclusive sem login). Apresenta a meta financeira de arrecadação do evento, o balanço comparativo entre doações e custos de materiais, e o pódio dos patrocinadores.",
    bullets: [
      "Medidor visual e barra de progresso da meta de arrecadação em tempo real",
      "Balanço comparativo transparente: Total Arrecadado vs. Custo Total de Materiais",
      "Pódio e ranking dinâmico destacando os principais patrocinadores e doadores",
      "Canal de captação integrado com chave PIX, e-mail e WhatsApp para novos apoios",
    ],
    url: "https://hackabuild.app/project/demo/dashboard",
    tag: "Painel de Transparência",
    icon: <FaChartPie />,
    image: Imagens.telaDashboard,
  },
  {
    id: "materiais",
    tabLabel: "📦 Gestão de Materiais",
    module: "Logística & Almoxarifado",
    title: "Controle de Materiais, Custos e Fluxo de Compras",
    description:
      "Planeje e gerencie todos os insumos necessários para o hackathon ou protótipos das equipes. Cadastre itens, quantidades, valores unitários, fretes e acompanhe a evolução do status de aquisição.",
    bullets: [
      "Fluxo de status em 4 etapas: Pendente → Aprovado → Comprado → Concluído",
      "Cálculo automático de custos totais estimados e fretes por material",
      "Cadastro e edição ágil via gaveta lateral (Drawer) com validações",
      "Segurança: apenas membros com permissão podem adicionar ou alterar materiais",
    ],
    url: "https://hackabuild.app/project/demo/materials",
    tag: "Gestão de Materiais",
    icon: <FaBoxes />,
    image: Imagens.telaMaterial,
  },
  {
    id: "doacoes",
    tabLabel: "💰 Doações & Patrocínios",
    module: "Arrecadação & Financiamento",
    title: "Registro de Doações Financeiras e Apoios de Patrocinadores",
    description:
      "Centralize todas as contribuições recebidas para o hackathon. Registre doações em dinheiro com valores exatos ou apoios em materiais e serviços, mantendo um histórico auditável.",
    bullets: [
      "Registro de doações financeiras com valor e data de recebimento",
      "Controle de apoios em materiais ou serviços (in natura)",
      "Métricas instantâneas: Total Arrecadado e Maior Aporte Financeiro",
      "Alimentação automática do termômetro de meta no painel público",
    ],
    url: "https://hackabuild.app/project/demo/donations",
    tag: "Doações e Patrocínios",
    icon: <FaDonate />,
    image: Imagens.telaDoacoes,
  },
  {
    id: "permissoes",
    tabLabel: "🔒 Permissões & Segurança",
    module: "Controle Granular RBAC",
    title: "Permissões Granulares por Colaborador do Projeto",
    description:
      "Proteja os dados e o orçamento do evento. Defina com precisão quais ações cada membro da equipe pode executar, com autenticação moderna por JWT em cookies HttpOnly.",
    bullets: [
      "4 permissões granulares: Editar Projeto, Convidar Membros, Materiais e Doações",
      "Convite de novos colaboradores de forma rápida e segura por e-mail",
      "Autenticação protegida por JWT em cookies HttpOnly e verificação de conta",
      "Controle de visibilidade: escolha entre projetos públicos ou privados",
    ],
    url: "https://hackabuild.app/project/demo/permissions",
    tag: "Permissões de Acesso",
    icon: <FaUserShield />,
    image: Imagens.telaPermissoes,
  },
];

export default function LandingPage() {
  const { projects: projetosPublicos, loading, error } = usePublicProjects();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [zoomedImage, setZoomedImage] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const activeTool = TOOLS_DATA[currentSlide];

  useEffect(() => {
    if (!isPaused && !zoomedImage) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % TOOLS_DATA.length);
      }, 6000);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, zoomedImage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % TOOLS_DATA.length);
  };

  const handlePrev = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + TOOLS_DATA.length) % TOOLS_DATA.length,
    );
  };

  const handleScrollTo =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    };

  return (
    <Container>
      <Header />
      <Content>
        {}
        <HeroContainer>
          <HeroBadge>
            <FaRocket /> Plataforma para Gestão e Organização de Hackathons
          </HeroBadge>

          <Title>
            Organize Hackathons com Controle de Materiais, <br />
            <span className="highlight-gradient">
              Patrocínios e Transparência dos Gastos.
            </span>
          </Title>

          <Text>
            O <strong>HackaBuild</strong> nasceu para eliminar o caos logístico
            e financeiro em maratonas de inovação. Centralize a solicitação e o
            fluxo de compras de materiais, registre arrecadações de
            patrocinadores e ofereça um painel aberto de transparência para
            participantes e apoiadores.
          </Text>

          <HeroPills>
            <HeroPill>
              <FaBoxes /> Gestão de Materiais com Status
            </HeroPill>
            <HeroPill>
              <FaDonate /> Captação & Registro de Doações
            </HeroPill>
            <HeroPill>
              <FaChartPie /> Painel Aberto de Transparência
            </HeroPill>
            <HeroPill>
              <FaUserShield /> Permissões Granulares por Projeto
            </HeroPill>
          </HeroPills>

          <HeroActions>
            <PrimaryButton to="/signup">
              Criar Conta Gratuita <FaArrowRight size={14} />
            </PrimaryButton>
            <SecondaryButton
              href="#ferramentas-carousel"
              onClick={handleScrollTo("ferramentas-carousel")}
            >
              Ver Telas do Sistema
            </SecondaryButton>
            <SecondaryButton
              href="#projetos-publicos"
              onClick={handleScrollTo("projetos-publicos")}
            >
              Explorar Projetos
            </SecondaryButton>
          </HeroActions>
        </HeroContainer>

        {}
        <WhySection>
          <SectionTitleWrapper>
            <SectionCategory>A Solução Para o Caos</SectionCategory>
            <SectionHeading>
              Como o HackaBuild Resolve os Desafios Reais de um Hackathon
            </SectionHeading>
            <SectionSubheading>
              A experiência na organização de maratonas comprovou que os maiores
              gargalos estão no descontrole de insumos, na falta de prestação de
              contas e na captação de patrocínios. Veja como a plataforma
              resolve cada ponto:
            </SectionSubheading>
          </SectionTitleWrapper>

          <WhyGrid>
            {}
            <WhyCard>
              <WhyTopBar>
                <WhyDomainTag>Logística & Materiais</WhyDomainTag>
              </WhyTopBar>
              <WhyHeader>
                <WhyIconBox>
                  <FaBoxes />
                </WhyIconBox>
                <WhyTitle>
                  Controle do Almoxarifado e Insumos do Evento
                </WhyTitle>
              </WhyHeader>
              <WhyComparison>
                <ProblemBox>
                  <div className="problem-label">
                    <FaTimesCircle /> O Desafio Comum:
                  </div>
                  Planilhas soltas e listas em papel geram compras duplicadas,
                  peças esquecidas e equipes paradas esperando componentes para
                  concluir seus protótipos.
                </ProblemBox>
                <SolutionBox>
                  <div className="solution-label">
                    <FaCheckCircle /> Como o HackaBuild Resolve:
                  </div>
                  Catálogo digital de materiais com ciclo de status bem definido
                  (Pendente → Aprovado → Comprado → Concluído), controle de
                  quantidade, valor unitário e custo de frete por item.
                </SolutionBox>
              </WhyComparison>
              <WhyFooter>
                <ModuleTagPill>
                  <FaBoxes /> Módulo de Materiais (/materials)
                </ModuleTagPill>
              </WhyFooter>
            </WhyCard>

            {}
            <WhyCard>
              <WhyTopBar>
                <WhyDomainTag>Transparência Financeira</WhyDomainTag>
              </WhyTopBar>
              <WhyHeader>
                <WhyIconBox>
                  <FaChartPie />
                </WhyIconBox>
                <WhyTitle>
                  Prestação de Contas Aberta e Transparência dos Gastos
                </WhyTitle>
              </WhyHeader>
              <WhyComparison>
                <ProblemBox>
                  <div className="problem-label">
                    <FaTimesCircle /> O Desafio Comum:
                  </div>
                  Falta de visibilidade de quanto foi arrecadado e como os
                  recursos foram investidos, gerando insegurança na comunidade e
                  desconfiança de empresas patrocinadoras.
                </ProblemBox>
                <SolutionBox>
                  <div className="solution-label">
                    <FaCheckCircle /> Como o HackaBuild Resolve:
                  </div>
                  Painel de transparência público acessível inclusive sem login
                  (navegação anônima), com comparativo em tempo real entre o
                  total arrecadado e os custos reais de materiais.
                </SolutionBox>
              </WhyComparison>
              <WhyFooter>
                <ModuleTagPill>
                  <FaChartPie /> Painel de Transparência (/dashboard)
                </ModuleTagPill>
              </WhyFooter>
            </WhyCard>

            {}
            <WhyCard>
              <WhyTopBar>
                <WhyDomainTag>Captação & Patrocínios</WhyDomainTag>
              </WhyTopBar>
              <WhyHeader>
                <WhyIconBox>
                  <FaHandHoldingHeart />
                </WhyIconBox>
                <WhyTitle>Gestão e Captação Estruturada de Doações</WhyTitle>
              </WhyHeader>
              <WhyComparison>
                <ProblemBox>
                  <div className="problem-label">
                    <FaTimesCircle /> O Desafio Comum:
                  </div>
                  Dificuldade para registrar quem doou, destacar as marcas
                  parceiras com o devido valor e disponibilizar meios rápidos
                  para novas contribuições durante a maratona.
                </ProblemBox>
                <SolutionBox>
                  <div className="solution-label">
                    <FaCheckCircle /> Como o HackaBuild Resolve:
                  </div>
                  Registro de doações financeiras e apoios materiais, meta com
                  medidor visual de progresso, pódio dos maiores apoiadores e
                  canal integrado com chave PIX e contatos diretos.
                </SolutionBox>
              </WhyComparison>
              <WhyFooter>
                <ModuleTagPill>
                  <FaHandHoldingHeart /> Módulo de Doações (/donations)
                </ModuleTagPill>
              </WhyFooter>
            </WhyCard>

            {}
            <WhyCard>
              <WhyTopBar>
                <WhyDomainTag>Segurança & Acesso</WhyDomainTag>
              </WhyTopBar>
              <WhyHeader>
                <WhyIconBox>
                  <FaUserShield />
                </WhyIconBox>
                <WhyTitle>Controle de Acesso Granular por Projeto</WhyTitle>
              </WhyHeader>
              <WhyComparison>
                <ProblemBox>
                  <div className="problem-label">
                    <FaTimesCircle /> O Desafio Comum:
                  </div>
                  Planilhas compartilhadas onde qualquer um pode apagar
                  registros, ou ferramentas onde todos têm permissão de
                  administrador sem controle sobre quem altera finanças e
                  materiais.
                </ProblemBox>
                <SolutionBox>
                  <div className="solution-label">
                    <FaCheckCircle /> Como o HackaBuild Resolve:
                  </div>
                  Permissões granulares individuais por colaborador (editar
                  projeto, convidar membros, gerenciar materiais e doações)
                  protegidas por autenticação JWT em cookies HttpOnly.
                </SolutionBox>
              </WhyComparison>
              <WhyFooter>
                <ModuleTagPill>
                  <FaUserShield /> Permissões de Acesso (/permissions)
                </ModuleTagPill>
              </WhyFooter>
            </WhyCard>
          </WhyGrid>
        </WhySection>

        {}
        <CarouselSection
          id="ferramentas-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <SectionTitleWrapper>
            <SectionCategory>Tour Pelas Ferramentas</SectionCategory>
            <SectionHeading>
              Conheça as Telas e Ferramentas Reais da Aplicação
            </SectionHeading>
            <SectionSubheading>
              Cada tela foi desenhada para resolver uma dor específica da
              organização de maratonas, sem complexidade desnecessária.
            </SectionSubheading>
          </SectionTitleWrapper>

          {}
          <TabsContainer>
            {TOOLS_DATA.map((tool, index) => (
              <ToolTab
                key={tool.id}
                $active={currentSlide === index}
                onClick={() => setCurrentSlide(index)}
              >
                {tool.tabLabel}
              </ToolTab>
            ))}
          </TabsContainer>

          {}
          <CarouselDisplay>
            {}
            <ToolDetails>
              <ToolModuleTag>{activeTool.module}</ToolModuleTag>
              <ToolTitle>{activeTool.title}</ToolTitle>
              <ToolDescription>{activeTool.description}</ToolDescription>

              <FeatureList>
                {activeTool.bullets.map((bullet, idx) => (
                  <FeatureItem key={idx}>
                    <FaCheckCircle size={15} />
                    <span>{bullet}</span>
                  </FeatureItem>
                ))}
              </FeatureList>

              <ToolActionRow>
                <ToolActionButton to="/signup">
                  Acessar Plataforma <FaArrowRight size={12} />
                </ToolActionButton>
              </ToolActionRow>
            </ToolDetails>

            {}
            <MockupWrapper>
              <WindowMockup>
                <WindowHeader>
                  <WindowDots>
                    <span />
                    <span />
                    <span />
                  </WindowDots>
                  <WindowSearchBar>🔒 {activeTool.url}</WindowSearchBar>
                  <WindowRightControls>
                    <WindowTag>{activeTool.tag}</WindowTag>
                    <WindowZoomButton
                      type="button"
                      onClick={() =>
                        setZoomedImage({
                          url: activeTool.image,
                          title: activeTool.title,
                        })
                      }
                      title="Abrir captura em tela cheia"
                    >
                      <FaSearchPlus size={11} /> Ampliar
                    </WindowZoomButton>
                  </WindowRightControls>
                </WindowHeader>

                <ShowcaseScrollArea>
                  <ShowcaseImage
                    src={activeTool.image}
                    alt={`Captura real da tela: ${activeTool.title}`}
                    onClick={() =>
                      setZoomedImage({
                        url: activeTool.image,
                        title: activeTool.title,
                      })
                    }
                    title="Clique para ampliar em tela cheia"
                  />
                </ShowcaseScrollArea>
              </WindowMockup>
            </MockupWrapper>
          </CarouselDisplay>

          {/* Controles de Navegação */}
          <CarouselControls>
            <NavButton onClick={handlePrev} title="Ferramenta Anterior">
              <FaChevronLeft size={16} />
            </NavButton>

            <Indicators>
              {TOOLS_DATA.map((_, index) => (
                <IndicatorDot
                  key={index}
                  $active={currentSlide === index}
                  onClick={() => setCurrentSlide(index)}
                  title={`Ir para ferramenta ${index + 1}`}
                />
              ))}
            </Indicators>

            <SlideCount>
              0{currentSlide + 1} / 0{TOOLS_DATA.length}
            </SlideCount>

            <NavButton onClick={handleNext} title="Próxima Ferramenta">
              <FaChevronRight size={16} />
            </NavButton>
          </CarouselControls>
        </CarouselSection>

        {/* Modal de Zoom em Tela Cheia (Lightbox) */}
        {zoomedImage && (
          <LightboxOverlay onClick={() => setZoomedImage(null)}>
            <LightboxHeader onClick={(e) => e.stopPropagation()}>
              <LightboxTitleGroup>
                <LightboxTitle>{zoomedImage.title}</LightboxTitle>
              </LightboxTitleGroup>
              <LightboxCloseButton
                type="button"
                onClick={() => setZoomedImage(null)}
              >
                <FaTimes size={13} /> Fechar (ESC)
              </LightboxCloseButton>
            </LightboxHeader>
            <LightboxBody onClick={(e) => e.stopPropagation()}>
              <img
                src={zoomedImage.url}
                alt={`Visualização ampliada de ${zoomedImage.title}`}
              />
            </LightboxBody>
          </LightboxOverlay>
        )}

        {/* =========================================================
            4. RECURSOS DA PLATAFORMA (REALIDADES DO SISTEMA)
            ========================================================= */}
        <FeaturesSection>
          <SectionTitleWrapper>
            <SectionCategory>Recursos da Plataforma</SectionCategory>
            <SectionHeading>
              Funcionalidades Criadas Para o Sucesso do Seu Evento
            </SectionHeading>
            <SectionSubheading>
              Recursos práticos desenvolvidos com foco em transparência,
              facilidade de uso e controle orçamentário.
            </SectionSubheading>
          </SectionTitleWrapper>

          <FeaturesGrid>
            {/* Recurso 1 */}
            <FeatureCard>
              <FeatureIconBox>
                <FaBoxes />
              </FeatureIconBox>
              <FeatureTitle>Ciclo de Status de Materiais</FeatureTitle>
              <FeatureDescription>
                Acompanhe cada compra de insumo nas etapas: Pendente, Aprovado,
                Comprado e Concluído, garantindo clareza para organizadores e
                equipes.
              </FeatureDescription>
              <FeaturePill>
                <FaCheckCircle size={12} /> Logística Eficiente
              </FeaturePill>
            </FeatureCard>

            {/* Recurso 2 */}
            <FeatureCard>
              <FeatureIconBox>
                <FaChartPie />
              </FeatureIconBox>
              <FeatureTitle>Painel Público de Transparência</FeatureTitle>
              <FeatureDescription>
                Prestação de contas aberta aos participantes e patrocinadores,
                acessível mesmo sem login ou cadastro no sistema.
              </FeatureDescription>
              <FeaturePill>
                <FaCheckCircle size={12} /> Visibilidade Aberta
              </FeaturePill>
            </FeatureCard>

            {/* Recurso 3 */}
            <FeatureCard>
              <FeatureIconBox>
                <FaCoins />
              </FeatureIconBox>
              <FeatureTitle>Termômetro de Meta Financeira</FeatureTitle>
              <FeatureDescription>
                Medidor visual em tempo real mostrando o progresso da meta de
                arrecadação, o saldo disponível e o custo total planejado.
              </FeatureDescription>
              <FeaturePill>
                <FaCheckCircle size={12} /> Controle de Gastos
              </FeaturePill>
            </FeatureCard>

            {/* Recurso 4 */}
            <FeatureCard>
              <FeatureIconBox>
                <FaHandHoldingHeart />
              </FeatureIconBox>
              <FeatureTitle>Pódio de Patrocinadores</FeatureTitle>
              <FeatureDescription>
                Reconhecimento merecido com ranking automático dos maiores
                apoiadores, incentivando a captação de mais recursos.
              </FeatureDescription>
              <FeaturePill>
                <FaCheckCircle size={12} /> Destaque a Parceiros
              </FeaturePill>
            </FeatureCard>

            {/* Recurso 5 */}
            <FeatureCard>
              <FeatureIconBox>
                <FaShieldAlt />
              </FeatureIconBox>
              <FeatureTitle>Segurança com Cookies HttpOnly</FeatureTitle>
              <FeatureDescription>
                Autenticação blindada por JSON Web Tokens armazenados em cookies
                HttpOnly, com proteção contra XSS e verificação de e-mail.
              </FeatureDescription>
              <FeaturePill>
                <FaCheckCircle size={12} /> Segurança Robusta
              </FeaturePill>
            </FeatureCard>

            {/* Recurso 6 */}
            <FeatureCard>
              <FeatureIconBox>
                <FaExchangeAlt />
              </FeatureIconBox>
              <FeatureTitle>Dois Temas e Interface Responsiva</FeatureTitle>
              <FeatureDescription>
                Alternância fluida entre Tema Claro e Tema Escuro, design
                otimizado para dispositivos móveis e busca rápida em todas as
                listagens.
              </FeatureDescription>
              <FeaturePill>
                <FaCheckCircle size={12} /> Facilidade de Uso
              </FeaturePill>
            </FeatureCard>
          </FeaturesGrid>
        </FeaturesSection>

        {/* =========================================================
            5. MÉTRICAS E PILARES REAIS
            ========================================================= */}
        <StatsContainer>
          <StatsGrid>
            <StatItem>
              <StatNumber>100%</StatNumber>
              <StatLabel>Transparência Financeira</StatLabel>
              <StatText>
                Painel público com arrecadações e custos abertos à comunidade.
              </StatText>
            </StatItem>
            <StatItem>
              <StatNumber>4</StatNumber>
              <StatLabel>Status de Materiais</StatLabel>
              <StatText>
                Do pedido pendente à aprovação, compra e entrega concluída.
              </StatText>
            </StatItem>
            <StatItem>
              <StatNumber>4</StatNumber>
              <StatLabel>Permissões Granulares</StatLabel>
              <StatText>
                Controle individual por colaborador para materiais, doações e
                edição.
              </StatText>
            </StatItem>
            <StatItem>
              <StatNumber>2</StatNumber>
              <StatLabel>Temas Integrados</StatLabel>
              <StatText>
                Interface moderna com suporte nativo a Tema Claro e Tema Escuro.
              </StatText>
            </StatItem>
          </StatsGrid>
        </StatsContainer>

        {/* =========================================================
            6. SEÇÃO DE PROJETOS PÚBLICOS (PROJECT SECTION WRAPPER)
            ========================================================= */}
        <ProjectSectionWrapper id="projetos-publicos">
          <ProjectSectionHeaderIntro>
            <SectionCategory>Vitrine Aberta</SectionCategory>
            <SectionHeading>Projetos da Comunidade Maker</SectionHeading>
            <SectionSubheading>
              Descubra protótipos e iniciativas desenvolvidas durante maratonas
              de inovação, com visibilidade aberta para toda a comunidade.
            </SectionSubheading>
          </ProjectSectionHeaderIntro>

          <ProjectSection
            title="Projetos em Destaque"
            subtitle="Explore os projetos públicos cadastrados na plataforma"
            icon={<FaGlobe size={20} />}
            projects={projetosPublicos}
            loading={loading}
            error={error}
            emptyMessage="Nenhum projeto público disponível no momento. Seja o primeiro a criar um projeto público!"
          />
        </ProjectSectionWrapper>

        {/* =========================================================
            7. CHAMADA PARA AÇÃO FINAL (PRÉ-FOOTER)
            ========================================================= */}
        <CtaBanner>
          <CtaCard>
            <CtaTitle>
              Pronto para organizar seu hackathon com total controle?
            </CtaTitle>
            <CtaText>
              Gerencie materiais, cadastre doações e ofereça um painel aberto de
              transparência para patrocinadores e participantes.
            </CtaText>
            <CtaButton to="/signup">
              Criar Conta Gratuita <FaArrowRight size={14} />
            </CtaButton>
          </CtaCard>
        </CtaBanner>
      </Content>

      <Footer />
    </Container>
  );
}
