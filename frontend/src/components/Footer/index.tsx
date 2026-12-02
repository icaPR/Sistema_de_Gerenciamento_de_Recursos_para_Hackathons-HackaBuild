import { useAuth } from "../../contexts/AuthContext";
import { Imagens } from "../../assets";

import {
  FaGithub,
  FaLinkedin,
  FaRocket,
  FaBoxes,
  FaDonate,
  FaGlobe,
  FaChartLine,
} from "react-icons/fa";

import {
  FooterContainer,
  FooterContent,
  FooterColumn,
  LogoWrapper,
  FooterLogo,
  BrandDescription,
  StatusBadge,
  ColumnTitle,
  FooterNavList,
  FooterNavLink,
  FooterFeatureItem,
  CreatorCard,
  CreatorHeader,
  CreatorAvatar,
  CreatorMeta,
  CreatorName,
  CreatorRole,
  CreatorActions,
  SocialButton,
  FooterBottom,
  Copyright,
  PlatformTag,
} from "./styles";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { isAuthenticated } = useAuth();

  const GITHUB_URL = "https://github.com/icapr";
  const LINKEDIN_URL =
    "https://www.linkedin.com/in/%C3%ADcaro-ramos-580423253/";

  return (
    <FooterContainer>
      <FooterContent>
        {}
        <FooterColumn>
          <LogoWrapper
            to={isAuthenticated ? "/home" : "/"}
            title="HackaBuild - Início"
          >
            <FooterLogo src={Imagens.logo} alt="HackaBuild Logo" />
          </LogoWrapper>

          <BrandDescription>
            A plataforma inteligente e moderna para gerenciar equipes, materiais
            e doações em tempo real durante maratonas de inovação e hackathons.
          </BrandDescription>

          <StatusBadge>
            <FaRocket size={12} />
            <span>Ecossistema Maker & Inovação</span>
          </StatusBadge>
        </FooterColumn>

        {}
        <FooterColumn>
          <ColumnTitle>Navegação</ColumnTitle>
          <FooterNavList>
            {isAuthenticated ? (
              <>
                <li>
                  <FooterNavLink to="/home">Início</FooterNavLink>
                </li>
                <li>
                  <FooterNavLink to="/projects/new">Novo Projeto</FooterNavLink>
                </li>
                <li>
                  <FooterNavLink to="/profile">Meu Perfil</FooterNavLink>
                </li>
              </>
            ) : (
              <>
                <li>
                  <FooterNavLink to="/">Página Inicial</FooterNavLink>
                </li>
                <li>
                  <FooterNavLink to="/login">Entrar</FooterNavLink>
                </li>
                <li>
                  <FooterNavLink to="/signup">Criar Conta</FooterNavLink>
                </li>
              </>
            )}
          </FooterNavList>
        </FooterColumn>

        {}
        <FooterColumn>
          <ColumnTitle>Recursos</ColumnTitle>
          <FooterNavList>
            <FooterFeatureItem>
              <FaBoxes size={13} /> Gestão de Materiais
            </FooterFeatureItem>
            <FooterFeatureItem>
              <FaDonate size={13} /> Controle de Doações & PIX
            </FooterFeatureItem>
            <FooterFeatureItem>
              <FaGlobe size={13} /> Vitrine de Projetos Públicos
            </FooterFeatureItem>
            <FooterFeatureItem>
              <FaChartLine size={13} /> Painel & Ranking em Tempo Real
            </FooterFeatureItem>
          </FooterNavList>
        </FooterColumn>

        {}
        <FooterColumn>
          <ColumnTitle>Desenvolvedor</ColumnTitle>

          <CreatorCard>
            <CreatorHeader>
              <CreatorAvatar>ÍR</CreatorAvatar>
              <CreatorMeta>
                <CreatorName>Ícaro Ramos</CreatorName>
                <CreatorRole>Criador & Desenvolvedor</CreatorRole>
              </CreatorMeta>
            </CreatorHeader>

            <CreatorActions>
              <SocialButton
                className="github"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Acessar o GitHub de Ícaro Ramos"
              >
                <FaGithub size={15} />
                <span>GitHub</span>
              </SocialButton>

              <SocialButton
                className="linkedin"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Acessar o LinkedIn de Ícaro Ramos"
              >
                <FaLinkedin size={15} />
                <span>LinkedIn</span>
              </SocialButton>
            </CreatorActions>
          </CreatorCard>
        </FooterColumn>
      </FooterContent>

      {}
      <FooterBottom>
        <Copyright>
          © {currentYear} <span>HackaBuild</span>. Todos os direitos reservados.
        </Copyright>

        <PlatformTag>
          Plataforma de Gestão e Inovação para Hackathons
        </PlatformTag>
      </FooterBottom>
    </FooterContainer>
  );
}
export default Footer;
