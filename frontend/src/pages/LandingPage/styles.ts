import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
`;

export const Container = styled.main`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
`;

export const Content = styled.div`
  margin-top: 58px;
  flex: 1;
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.background} 0%,
    ${({ theme }) => theme.backgroundAux} 100%
  );
  overflow-x: hidden;
  transition: background 0.3s ease;
`;

/* ==========================================================================
   HERO SECTION
   ========================================================================== */

export const HeroContainer = styled.section`
  text-align: center;
  padding: 5.5rem 1.5rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 5%;
    left: 50%;
    transform: translateX(-50%);
    width: 650px;
    height: 400px;
    background: radial-gradient(
      circle,
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.18)"
          : "rgba(88, 63, 230, 0.09)"}
        0%,
      transparent 70%
    );
    pointer-events: none;
    z-index: 0;
  }

  @media (max-width: 768px) {
    padding: 3.5rem 1rem 2.5rem;
  }
`;

export const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 1.35rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 700;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(138, 43, 226, 0.12)"
      : "rgba(88, 63, 230, 0.08)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.primary};
  margin-bottom: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
  position: relative;
  z-index: 1;

  svg {
    color: ${({ theme }) => theme.secondary};
    animation: ${float} 3s ease-in-out infinite;
  }
`;

export const Title = styled.h1`
  font-size: clamp(2.4rem, 5.2vw, 4rem);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.035em;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 1;

  span.highlight-gradient {
    background: -webkit-linear-gradient(
      135deg,
      #8a2be2 0%,
      #4f46e5 50%,
      ${({ theme }) => (theme.mode === "dark" ? "#ccf381" : "#0284c7")} 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 2.15rem;
  }
`;

export const Text = styled.p`
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
  color: ${({ theme }) => theme.textSecondary};
  max-width: 820px;
  margin: 0 auto 2.25rem;
  line-height: 1.75;
  position: relative;
  z-index: 1;

  strong {
    color: ${({ theme }) => theme.text};
    font-weight: 700;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.6;
    margin-bottom: 2rem;
  }
`;

export const HeroPills = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  max-width: 850px;
  margin: 0 auto 2.75rem;
  position: relative;
  z-index: 1;
`;

export const HeroPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 1rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 600;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(255, 255, 255, 0.85)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.text};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  backdrop-filter: blur(8px);

  svg {
    color: ${({ theme }) => theme.secondary};
  }
`;

export const HeroActions = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
  margin-bottom: 3.5rem;
  position: relative;
  z-index: 1;

  @media (max-width: 576px) {
    flex-direction: column;
    width: 100%;
  }
`;

export const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  padding: 0.95rem 2.2rem;
  border-radius: 14px;
  font-size: 1.05rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 25px -5px rgba(88, 63, 230, 0.45);

  &:hover {
    background: ${({ theme }) => theme.primaryDark};
    transform: translateY(-2px);
    box-shadow: 0 15px 30px -5px rgba(88, 63, 230, 0.55);
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(255, 255, 255, 0.8)"};
  color: ${({ theme }) => theme.text};
  padding: 0.95rem 2.2rem;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.borderCard};
  font-size: 1.05rem;
  font-weight: 600;
  text-decoration: none;
  backdrop-filter: blur(10px);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.15)"
        : "rgba(88, 63, 230, 0.08)"};
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

/* ==========================================================================
   WHY USE SECTION (A SOLUÇÃO PARA O CAOS - REDESIGNED)
   ========================================================================== */

export const WhySection = styled.section`
  max-width: 1200px;
  margin: 0 auto 6.5rem;
  padding: 0 1.5rem;
`;

export const SectionTitleWrapper = styled.div`
  text-align: center;
  max-width: 820px;
  margin: 0 auto 3.5rem;
  padding: 0 1rem;
`;

export const SectionCategory = styled.span`
  font-size: 0.85rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 0.65rem;
  display: inline-block;
`;

export const SectionHeading = styled.h2`
  font-size: clamp(2rem, 3.8vw, 2.75rem);
  font-weight: 850;
  color: ${({ theme }) => theme.text};
  margin-bottom: 1rem;
  letter-spacing: -0.025em;
  line-height: 1.2;
`;

export const SectionSubheading = styled.p`
  font-size: 1.08rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.65;
`;

export const WhyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }
`;

export const WhyCard = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(24, 16, 69, 0.85)"
      : "rgba(255, 255, 255, 0.9)"};
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 22px;
  padding: 2.25rem 2rem;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 12px 35px rgba(0, 0, 0, 0.3)"
      : "0 12px 35px rgba(88, 63, 230, 0.06)"};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.primary} 0%,
      ${({ theme }) => theme.secondary} 100%
    );
    opacity: 0.85;
  }

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.primary};
    box-shadow: ${({ theme }) =>
      theme.mode === "dark"
        ? "0 20px 50px -10px rgba(138, 43, 226, 0.3)"
        : "0 20px 50px -10px rgba(88, 63, 230, 0.16)"};
  }
`;

export const WhyTopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
`;

export const WhyDomainTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(138, 43, 226, 0.15)"
      : "rgba(88, 63, 230, 0.1)"};
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.borderCard};
`;

export const WhyHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const WhyIconBox = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.2)"
        : "rgba(88, 63, 230, 0.12)"}
      0%,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(79, 70, 229, 0.3)"
        : "rgba(88, 63, 230, 0.2)"}
      100%
  );
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.primary};
  font-size: 1.4rem;
  flex-shrink: 0;
`;

export const WhyTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  margin: 0;
  letter-spacing: -0.01em;
  line-height: 1.3;
`;

export const WhyComparison = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const ProblemBox = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(239, 68, 68, 0.08)"
      : "rgba(239, 68, 68, 0.05)"};
  border-left: 3px solid #ef4444;
  border-radius: 0 12px 12px 0;
  padding: 0.95rem 1.15rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.55;

  .problem-label {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.775rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #ef4444;
    margin-bottom: 0.35rem;
  }
`;

export const SolutionBox = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(204, 243, 129, 0.08)"
      : "rgba(59, 132, 8, 0.06)"};
  border-left: 3px solid ${({ theme }) => theme.secondary};
  border-radius: 0 12px 12px 0;
  padding: 0.95rem 1.15rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.text};
  line-height: 1.55;

  .solution-label {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.775rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.secondary};
    margin-bottom: 0.35rem;
  }
`;

export const WhyFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.06)"
        : "rgba(107, 70, 193, 0.08)"};
`;

export const ModuleTagPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.textMuted};

  svg {
    color: ${({ theme }) => theme.primary};
  }
`;

/* ==========================================================================
   CARROSSEL INTERATIVO DAS FERRAMENTAS (TOUR PELAS FERRAMENTAS)
   ========================================================================== */

export const CarouselSection = styled.section`
  max-width: 1200px;
  margin: 0 auto 6.5rem;
  padding: 0 1.5rem;
  position: relative;
`;

export const TabsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
`;

export const ToolTab = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.75rem 1.35rem;
  border-radius: 14px;
  font-size: 0.925rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.primary : theme.borderCard};
  background: ${({ theme, $active }) =>
    $active
      ? theme.primary
      : theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.04)"
        : "rgba(255, 255, 255, 0.85)"};
  color: ${({ theme, $active }) =>
    $active ? "#ffffff" : theme.textSecondary};
  box-shadow: ${({ $active }) =>
    $active ? "0 8px 22px -4px rgba(88, 63, 230, 0.45)" : "none"};
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    color: ${({ theme, $active }) =>
      $active ? "#ffffff" : theme.text};
    background: ${({ theme, $active }) =>
      $active
        ? theme.primary
        : theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.12)"
          : "rgba(88, 63, 230, 0.08)"};
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const CarouselDisplay = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(24, 16, 69, 0.85)"
      : "rgba(255, 255, 255, 0.95)"};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 2.75rem 2.25rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 25px 60px -15px rgba(0, 0, 0, 0.5)"
      : "0 25px 60px -15px rgba(88, 63, 230, 0.1)"};
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 2.75rem;
  align-items: center;
  position: relative;
  min-height: 540px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
    padding: 2rem 1.5rem;
  }
`;

export const ToolDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const ToolModuleTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.secondary};
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(204, 243, 129, 0.1)"
      : "rgba(59, 132, 8, 0.08)"};
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  width: fit-content;
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.2)"
        : "rgba(59, 132, 8, 0.15)"};
`;

export const ToolTitle = styled.h3`
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin: 0;
`;

export const ToolDescription = styled.p`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.65;
  margin: 0;
`;

export const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const FeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text};
  line-height: 1.5;

  svg {
    color: ${({ theme }) => theme.secondary};
    margin-top: 0.2rem;
    flex-shrink: 0;
  }
`;

export const ToolActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
`;

export const ToolActionButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  padding: 0.75rem 1.6rem;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primaryDark};
    transform: translateY(-2px);
  }
`;

export const MockupWrapper = styled.div`
  width: 100%;
  position: relative;
`;

export const WindowMockup = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark" ? "#0f082d" : "#ffffff"};
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.borderCard};
  box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.45);
  overflow: hidden;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 25px 60px -10px rgba(138, 43, 226, 0.25);
  }
`;

export const WindowHeader = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(88, 63, 230, 0.06)"};
  padding: 0.75rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderCard};
`;

export const WindowDots = styled.div`
  display: flex;
  gap: 0.45rem;

  span {
    width: 10px;
    height: 10px;
    border-radius: 50%;

    &:nth-child(1) {
      background: #ff5f56;
    }
    &:nth-child(2) {
      background: #ffbd2e;
    }
    &:nth-child(3) {
      background: #27c93f;
    }
  }
`;

export const WindowSearchBar = styled.div`
  font-size: 0.775rem;
  color: ${({ theme }) => theme.textMuted};
  background: ${({ theme }) =>
    theme.mode === "dark" ? "rgba(0, 0, 0, 0.35)" : "#ffffff"};
  padding: 0.3rem 1.25rem;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  align-items: center;
  gap: 0.45rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 576px) {
    display: none;
  }
`;

export const WindowRightControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-shrink: 0;
`;

export const WindowTag = styled.span`
  font-size: 0.725rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.secondary};
`;

export const WindowZoomButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(88, 63, 230, 0.1)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.text};
  padding: 0.28rem 0.7rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #ffffff;
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const ShowcaseScrollArea = styled.div`
  width: 100%;
  height: 460px;
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  background: ${({ theme }) =>
    theme.mode === "dark" ? "#0c0624" : "#f8f7fd"};

  &::-webkit-scrollbar {
    width: 7px;
  }
  &::-webkit-scrollbar-track {
    background: ${({ theme }) =>
      theme.mode === "dark" ? "rgba(0, 0, 0, 0.2)" : "rgba(0, 0, 0, 0.03)"};
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.4)"
        : "rgba(88, 63, 230, 0.3)"};
    border-radius: 9999px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.primary};
  }

  @media (max-width: 768px) {
    height: 320px;
  }
`;

export const ShowcaseImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  cursor: zoom-in;
  transition: filter 0.25s ease;

  &:hover {
    filter: brightness(1.02);
  }
`;

export const ScrollHintBadge = styled.div`
  position: absolute;
  bottom: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(18, 10, 48, 0.88)"
      : "rgba(255, 255, 255, 0.92)"};
  backdrop-filter: blur(8px);
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.text};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
  pointer-events: none;
  z-index: 2;

  svg {
    color: ${({ theme }) => theme.secondary};
  }
`;

/* Modal de Zoom em Tela Cheia (Lightbox) */
export const LightboxOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(8, 4, 25, 0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  box-sizing: border-box;
  animation: fadeIn 0.2s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (max-width: 768px) {
    padding: 1rem 0.5rem;
  }
`;

export const LightboxHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto 1rem;
  color: #ffffff;
`;

export const LightboxTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
`;

export const LightboxTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const LightboxCloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 0.55rem 1.25rem;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #ef4444;
    border-color: #ef4444;
    transform: translateY(-1px);
  }
`;

export const LightboxBody = styled.div`
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  overflow-y: auto;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: #000000;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7);

  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(138, 43, 226, 0.6);
    border-radius: 9999px;
  }

  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

export const CarouselControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2rem;
  padding: 0 0.5rem;
`;

export const NavButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.06)"
      : "rgba(255, 255, 255, 0.9)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
    color: #ffffff;
    transform: scale(1.05);
  }
`;

export const Indicators = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

export const IndicatorDot = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? "28px" : "9px")};
  height: 9px;
  border-radius: 9999px;
  background: ${({ theme, $active }) =>
    $active ? theme.primary : theme.borderCard};
  border: none;
  cursor: pointer;
  transition: all 0.25s ease;
`;

export const SlideCount = styled.span`
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ theme }) => theme.textMuted};
`;

/* ==========================================================================
   FEATURES GRID (RECURSOS REAIS DA PLATAFORMA)
   ========================================================================== */

export const FeaturesSection = styled.section`
  max-width: 1200px;
  margin: 0 auto 6.5rem;
  padding: 0 1.5rem;
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const FeatureCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.borderCard};
  padding: 2.25rem 1.85rem;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 10px 30px rgba(0, 0, 0, 0.25)"
      : "0 10px 30px rgba(88, 63, 230, 0.05)"};

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.primary};
    box-shadow: ${({ theme }) =>
      theme.mode === "dark"
        ? "0 20px 45px -8px rgba(138, 43, 226, 0.28)"
        : "0 20px 45px -8px rgba(88, 63, 230, 0.14)"};
  }
`;

export const FeatureIconBox = styled.div`
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.2)"
        : "rgba(88, 63, 230, 0.12)"}
      0%,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(79, 70, 229, 0.3)"
        : "rgba(88, 63, 230, 0.2)"}
      100%
  );
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.primary};
  font-size: 1.5rem;
`;

export const FeatureTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0 0 0.75rem;
  letter-spacing: -0.01em;
`;

export const FeatureDescription = styled.p`
  font-size: 0.935rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.6;
  margin: 0 0 1.5rem;
  flex: 1;
`;

export const FeaturePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.785rem;
  font-weight: 600;
  color: ${({ theme }) => theme.secondary};
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(204, 243, 129, 0.1)"
      : "rgba(59, 132, 8, 0.08)"};
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  width: fit-content;
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.2)"
        : "rgba(59, 132, 8, 0.15)"};
`;

/* ==========================================================================
   STATS SECTION
   ========================================================================== */

export const StatsContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto 6.5rem;
  padding: 0 1.5rem;
`;

export const StatsGrid = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(24, 16, 69, 0.85)"
      : "rgba(255, 255, 255, 0.9)"};
  backdrop-filter: blur(16px);
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 3.5rem 2.5rem;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  text-align: center;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 50px -10px rgba(0, 0, 0, 0.4)"
      : "0 20px 50px -10px rgba(88, 63, 230, 0.08)"};

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem;
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    padding: 2.25rem 1.5rem;
    gap: 2rem;
  }
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
`;

export const StatNumber = styled.span`
  font-size: clamp(2.25rem, 4vw, 3rem);
  font-weight: 900;
  color: ${({ theme }) => theme.secondary};
  letter-spacing: -0.03em;
  line-height: 1;
`;

export const StatLabel = styled.span`
  font-size: 1.05rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export const StatText = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.textMuted};
  max-width: 240px;
  line-height: 1.5;
`;

/* ==========================================================================
   PROJECT SECTION WRAPPER NA LANDING PAGE
   ========================================================================== */

export const ProjectSectionWrapper = styled.div`
  padding: 0 1.5rem;
  margin-bottom: 6rem;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    height: 70%;
    background: radial-gradient(
      circle,
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.12)"
          : "rgba(88, 63, 230, 0.06)"}
        0%,
      transparent 70%
    );
    pointer-events: none;
    z-index: 0;
  }
`;

export const ProjectSectionHeaderIntro = styled.div`
  text-align: center;
  max-width: 750px;
  margin: 0 auto 3rem;
  position: relative;
  z-index: 1;
`;

/* ==========================================================================
   CTA BANNER FINAL
   ========================================================================== */

export const CtaBanner = styled.section`
  max-width: 1200px;
  margin: 0 auto 6.5rem;
  padding: 0 1.5rem;
`;

export const CtaCard = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "linear-gradient(135deg, #181045 0%, #2b1a80 50%, #4831d4 100%)"
      : "linear-gradient(135deg, #ffffff 0%, #ede7fc 50%, #dfd5fa 100%)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 28px;
  padding: 4.5rem 3rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 25px 60px -10px rgba(72, 49, 212, 0.45)"
      : "0 25px 60px -10px rgba(88, 63, 230, 0.18)"};

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
    border-radius: 20px;
  }
`;

export const CtaTitle = styled.h2`
  font-size: clamp(2rem, 4.2vw, 3rem);
  font-weight: 900;
  color: ${({ theme }) => (theme.mode === "dark" ? "#ffffff" : theme.text)};
  margin-bottom: 1.25rem;
  letter-spacing: -0.025em;
  line-height: 1.2;
`;

export const CtaText = styled.p`
  font-size: 1.15rem;
  color: ${({ theme }) =>
    theme.mode === "dark" ? "#e2e8f0" : theme.textSecondary};
  max-width: 700px;
  margin: 0 auto 2.75rem;
  line-height: 1.7;
`;

export const CtaButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  background: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => (theme.mode === "dark" ? "#070415" : "#ffffff")};
  padding: 1.05rem 2.75rem;
  border-radius: 14px;
  font-size: 1.1rem;
  font-weight: 800;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 10px 25px rgba(204, 243, 129, 0.35);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 32px rgba(204, 243, 129, 0.5);
  }
`;

// Exportações legadas para compatibilidade
export const ShowcaseSection = CarouselSection;
export const ShowcaseContent = ShowcaseScrollArea;
export const ShowcaseImageWrapper = ShowcaseScrollArea;
export const FeatureImageSlot = styled.div``;
export const FeatureImagePlaceholder = styled.div``;
export const RealScreenshotBadge = styled.div``;
export const SimulatedUI = styled.div``;
export const SimHeaderRow = styled.div``;
export const SimTitle = styled.span``;
export const SimBadge = styled.span``;
export const SimMetricsRow = styled.div``;
export const SimMetricChip = styled.div``;
export const SimTable = styled.div``;
export const SimRow = styled.div``;
export const SimButton = styled.button``;
