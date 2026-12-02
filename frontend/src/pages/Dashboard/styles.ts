import styled, { keyframes } from "styled-components";

const pulseGlow = keyframes`
  0% {
    filter: drop-shadow(0 0 4px rgba(138, 43, 226, 0.4));
  }
  50% {
    filter: drop-shadow(0 0 14px rgba(204, 243, 129, 0.6));
  }
  100% {
    filter: drop-shadow(0 0 4px rgba(138, 43, 226, 0.4));
  }
`;

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
`;

export const MainLayout = styled.div`
  margin-top: 58px;
  flex: 1;
  display: flex;
  min-height: calc(100vh - 58px);
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.background} 0%,
    ${({ theme }) => theme.backgroundAux} 100%
  );
  position: relative;
  transition: background 0.25s ease;

  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

export const Content = styled.main`
  flex: 1;
  min-width: 0;
  padding: 2.5rem 2.25rem 5rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 1.5rem 1rem 3.5rem;
  }
`;

export const HeaderContent = styled.section`
  background: ${({ theme }) => theme.heroBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 2.5rem 2rem;
  margin-bottom: 2.5rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 50px -15px rgba(0, 0, 0, 0.45)"
      : "0 20px 50px -15px rgba(88, 63, 230, 0.12)"};
  position: relative;
  overflow: hidden;
  width: 100%;
  box-sizing: border-box;
  transition:
    background 0.25s ease,
    border-color 0.25s ease;

  &::before {
    content: "";
    position: absolute;
    top: -30%;
    right: -10%;
    width: 320px;
    height: 320px;
    background: radial-gradient(
      circle,
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.15)"
          : "rgba(88, 63, 230, 0.08)"}
        0%,
      transparent 70%
    );
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 1.75rem 1.25rem;
    border-radius: 18px;
    margin-bottom: 2rem;
  }
`;

export const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1.1rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 600;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(79, 70, 229, 0.12)"
      : "rgba(88, 63, 230, 0.08)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.secondary};
  margin-bottom: 1.25rem;

  svg {
    color: ${({ theme }) => theme.primary};
  }
`;

export const Title = styled.h1`
  font-size: clamp(1.8rem, 3.8vw, 2.5rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0 0 0.85rem;
  color: ${({ theme }) => theme.text};

  span.highlight {
    background: -webkit-linear-gradient(
      135deg,
      #8a2be2 0%,
      #4f46e5 50%,
      #06b6d4 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export const Text = styled.p`
  font-size: clamp(0.95rem, 1.8vw, 1.1rem);
  color: ${({ theme }) => theme.textSecondary};
  max-width: 780px;
  line-height: 1.6;
  margin: 0 0 2rem;
  opacity: 0.95;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.15rem;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1380px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }
`;

export const MetricCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 16px;
  padding: 1.1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
  box-sizing: border-box;
  transition: all 0.25s ease;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 4px 12px rgba(0, 0, 0, 0.2)"
      : "0 4px 12px rgba(88, 63, 230, 0.05)"};

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) =>
      theme.mode === "dark"
        ? "0 8px 20px rgba(0, 0, 0, 0.35)"
        : "0 8px 20px rgba(88, 63, 230, 0.12)"};
  }
`;

export const MetricIconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(
    135deg,
    rgba(138, 43, 226, 0.15) 0%,
    rgba(79, 70, 229, 0.25) 100%
  );
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.secondary};
  font-size: 1.25rem;
  flex-shrink: 0;
`;

export const MetricInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  flex: 1;
  overflow: hidden;
`;

export const MetricValue = styled.span`
  font-size: clamp(1.15rem, 1.8vw, 1.4rem);
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  line-height: 1.15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const MetricLabel = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/* =========================================================
   SEÇÃO DO GRÁFICO DE PORCENTAGEM GERAL
   ========================================================= */

export const SectionContainer = styled.section`
  margin-bottom: 2.75rem;
`;

export const SectionHeader = styled.div`
  margin-bottom: 1.5rem;
`;

export const SectionTitle = styled.h2`
  font-size: 1.45rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 0.4rem;

  svg {
    color: ${({ theme }) => theme.primary};
  }
`;

export const SectionSubtitle = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.textMuted};
  margin: 0;
`;

export const ChartCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 2.25rem 2rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 50px -15px rgba(0, 0, 0, 0.4)"
      : "0 20px 50px -15px rgba(88, 63, 230, 0.08)"};
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2.5rem;
  align-items: center;
  box-sizing: border-box;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    justify-items: center;
    gap: 2rem;
    padding: 1.75rem 1.25rem;
  }
`;

export const CircularGaugeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 220px;
  height: 220px;
`;

export const SvgGauge = styled.svg`
  transform: rotate(-90deg);
  width: 220px;
  height: 220px;
  animation: ${pulseGlow} 4s infinite ease-in-out;
`;

export const GaugeTrack = styled.circle`
  fill: none;
  stroke: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(107, 70, 193, 0.1)"};
  stroke-width: 14;
`;

export const GaugeProgress = styled.circle`
  fill: none;
  stroke-width: 14;
  stroke-linecap: round;
  transition: stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1);
`;

export const GaugeCenterInfo = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  pointer-events: none;
`;

export const GaugePercentNumber = styled.span`
  font-size: 2.5rem;
  font-weight: 900;
  color: ${({ theme }) => theme.text};
  line-height: 1;
  letter-spacing: -0.02em;
`;

export const GaugePercentLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.textMuted};
  margin-top: 0.35rem;
`;

export const GaugeStatusPill = styled.div<{
  statusVariant?: "success" | "warning" | "info";
}>`
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  margin-top: 0.45rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  ${({ statusVariant, theme }) =>
    statusVariant === "success"
      ? `
    background: ${
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.15)"
        : "rgba(59, 132, 8, 0.12)"
    };
    color: ${theme.secondary};
    border: 1px solid ${
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.3)"
        : "rgba(59, 132, 8, 0.3)"
    };
  `
      : statusVariant === "warning"
      ? `
    background: rgba(245, 158, 11, 0.15);
    color: #f59e0b;
    border: 1px solid rgba(245, 158, 11, 0.3);
  `
      : `
    background: ${
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.15)"
        : "rgba(88, 63, 230, 0.12)"
    };
    color: ${theme.primary};
    border: 1px solid ${
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.3)"
        : "rgba(88, 63, 230, 0.25)"
    };
  `}
`;

export const ProgressDetailsColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`;

export const ProgressItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const ProgressItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ProgressItemTitle = styled.span`
  font-size: 0.95rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: ${({ theme }) => theme.secondary};
  }
`;

export const ProgressItemValues = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textSecondary};

  strong {
    color: ${({ theme }) => theme.secondary};
  }
`;

export const ProgressBarTrack = styled.div`
  width: 100%;
  height: 10px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(107, 70, 193, 0.1)"};
  border-radius: 9999px;
  overflow: hidden;
  position: relative;
`;

export const ProgressBarFill = styled.div<{
  widthPercent: number;
  gradientType?: string;
}>`
  height: 100%;
  width: ${({ widthPercent }) => Math.min(100, Math.max(0, widthPercent))}%;
  border-radius: 9999px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
  background: ${({ gradientType, theme }) => {
    switch (gradientType) {
      case "cyan":
        return "linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%)";
      case "amber":
        return "linear-gradient(90deg, #f59e0b 0%, #eab308 100%)";
      case "emerald":
        return theme.mode === "dark"
          ? "linear-gradient(90deg, #10b981 0%, #ccf381 100%)"
          : "linear-gradient(90deg, #16a34a 0%, #3b8408 100%)";
      case "purple":
      default:
        return "linear-gradient(90deg, #8a2be2 0%, #4831d4 100%)";
    }
  }};
`;

export const ProgressMiniStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 0.5rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
`;

export const ProgressMiniStat = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(107, 70, 193, 0.05)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 12px;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

export const ProgressMiniStatLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
`;

export const ProgressMiniStatValue = styled.span`
  font-size: 1.05rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

/* =========================================================
   SEÇÃO DO PÓDIO / TOP 3
   ========================================================= */

export const RankingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

export const EmptyPodiumCard = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.02)"
      : "rgba(107, 70, 193, 0.03)"};
  border: 1px dashed ${({ theme }) => theme.borderCard};
  border-radius: 20px;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 220px;
  gap: 0.75rem;
  color: ${({ theme }) => theme.textMuted};

  svg {
    font-size: 2.2rem;
    color: ${({ theme }) => theme.primary};
    opacity: 0.5;
  }

  span.title {
    font-size: 1rem;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
  }

  span.desc {
    font-size: 0.8125rem;
    color: ${({ theme }) => theme.textMuted};
    max-width: 220px;
  }
`;

/* =========================================================
   SEÇÃO DA LISTA SIMPLES DE DOADORES
   ========================================================= */

export const DonorsListCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 1.75rem 2rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 50px -15px rgba(0, 0, 0, 0.4)"
      : "0 20px 50px -15px rgba(88, 63, 230, 0.08)"};
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 1.25rem 1rem;
    border-radius: 18px;
  }
`;

export const DonorsListControls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderMuted};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const DonorsCountBadge = styled.span`
  font-size: 0.875rem;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(138, 43, 226, 0.12)"
      : "rgba(88, 63, 230, 0.1)"};
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
`;

export const SearchInputContainer = styled.div`
  position: relative;
  min-width: 260px;

  svg {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.textMuted};
    font-size: 0.9rem;
  }

  @media (max-width: 640px) {
    width: 100%;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.inputBackground};
  border: 1px solid ${({ theme }) => theme.inputBorder};
  border-radius: 12px;
  padding: 0.65rem 1rem 0.65rem 2.5rem;
  color: ${({ theme }) => theme.text};
  font-size: 0.875rem;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.placeholder};
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) =>
      theme.mode === "dark" ? "rgba(255, 255, 255, 0.08)" : "#ffffff"};
    box-shadow: 0 0 10px
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.3)"
          : "rgba(88, 63, 230, 0.15)"};
  }
`;

export const DonorsListTable = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

export const DonorItemRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.95rem 1.25rem;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.02)"
      : "rgba(107, 70, 193, 0.02)"};
  border: 1px solid ${({ theme }) => theme.borderMuted};
  border-radius: 14px;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.tableRowHover};
    border-color: ${({ theme }) => theme.borderCard};
    transform: translateX(4px);
  }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.85rem;
  }
`;

export const DonorLeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const DonorRankPosition = styled.div<{ rank: number }>`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 800;
  flex-shrink: 0;

  ${({ rank, theme }) =>
    rank === 1
      ? `
    background: rgba(255, 215, 0, 0.2);
    color: #FFD700;
    border: 1px solid rgba(255, 215, 0, 0.5);
  `
      : rank === 2
      ? `
    background: rgba(226, 232, 240, 0.2);
    color: #E2E8F0;
    border: 1px solid rgba(226, 232, 240, 0.4);
  `
      : rank === 3
      ? `
    background: rgba(205, 127, 50, 0.2);
    color: #CD7F32;
    border: 1px solid rgba(205, 127, 50, 0.4);
  `
      : `
    background: ${
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(107, 70, 193, 0.06)"
    };
    color: ${theme.textMuted};
    border: 1px solid ${theme.borderCard};
  `}
`;

export const DonorAvatarBadge = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5 0%, #8a2be2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.9rem;
  color: #ffffff;
  flex-shrink: 0;
`;

export const DonorDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const DonorName = styled.span`
  font-size: 0.95rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export const DonorMetaInfo = styled.span`
  font-size: 0.775rem;
  color: ${({ theme }) => theme.textMuted};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const DonorRightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;

  @media (max-width: 640px) {
    width: 100%;
    justify-content: space-between;
    padding-top: 0.5rem;
    border-top: 1px solid ${({ theme }) => theme.borderMuted};
  }
`;

export const DonorAmountText = styled.span`
  font-size: 1.15rem;
  font-weight: 800;
  color: ${({ theme }) => theme.secondary};
  text-align: right;
`;

export const DonorSharePill = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(138, 43, 226, 0.15)"
      : "rgba(88, 63, 230, 0.1)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  min-width: 55px;
  text-align: center;
`;

export const EmptyStateBox = styled.div`
  text-align: center;
  padding: 3rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  color: ${({ theme }) => theme.textMuted};

  svg {
    font-size: 2.5rem;
    color: ${({ theme }) => theme.primary};
    opacity: 0.5;
  }

  p {
    margin: 0;
    font-size: 0.95rem;
    color: ${({ theme }) => theme.textMuted};
  }
`;

export const ErrorMessage = styled.div`
  text-align: center;
  padding: 2.5rem 1.5rem;
  font-size: 1rem;
  color: #f87171;
  background-color: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.25);
  border-radius: 16px;
  margin-bottom: 2rem;
`;

export const ContactSection = styled.div`
  margin-top: 2rem;
  padding-top: 1.75rem;
  border-top: 1px solid ${({ theme }) => theme.borderMuted};
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
`;

export const ContactHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const ContactHeaderTitle = styled.h3`
  font-size: 1.05rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.6rem;

  svg {
    color: ${({ theme }) => theme.secondary};
    font-size: 1.15rem;
  }
`;

export const ContactHeaderSubtitle = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textMuted};
  margin: 0;
`;

export const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.15rem;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 0.85rem;
  }
`;

export const ContactCard = styled.div<{
  $variant?: "email" | "whatsapp" | "pix";
}>`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 16px;
  padding: 1.15rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  backdrop-filter: blur(8px);
  transition: all 0.25s ease;
  min-width: 0;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 4px 12px rgba(0, 0, 0, 0.25)"
      : "0 4px 12px rgba(88, 63, 230, 0.05)"};

  &:hover {
    border-color: ${({ $variant, theme }) =>
      $variant === "whatsapp"
        ? "rgba(37, 211, 102, 0.6)"
        : $variant === "pix"
        ? theme.secondary
        : theme.primary};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) =>
      theme.mode === "dark"
        ? "0 8px 24px -8px rgba(0, 0, 0, 0.5)"
        : "0 8px 24px -8px rgba(88, 63, 230, 0.15)"};
  }
`;

export const ContactIconBox = styled.div<{
  $variant?: "email" | "whatsapp" | "pix";
}>`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 1.25rem;

  ${({ $variant, theme }) => {
    switch ($variant) {
      case "whatsapp":
        return `
          background: rgba(37, 211, 102, 0.15);
          border: 1px solid rgba(37, 211, 102, 0.35);
          color: #25D366;
        `;
      case "pix":
        return `
          background: ${
            theme.mode === "dark"
              ? "rgba(204, 243, 129, 0.15)"
              : "rgba(59, 132, 8, 0.12)"
          };
          border: 1px solid ${
            theme.mode === "dark"
              ? "rgba(204, 243, 129, 0.35)"
              : "rgba(59, 132, 8, 0.3)"
          };
          color: ${theme.secondary};
        `;
      case "email":
      default:
        return `
          background: ${
            theme.mode === "dark"
              ? "rgba(79, 70, 229, 0.15)"
              : "rgba(88, 63, 230, 0.1)"
          };
          border: 1px solid ${
            theme.mode === "dark"
              ? "rgba(138, 43, 226, 0.35)"
              : "rgba(88, 63, 230, 0.25)"
          };
          color: ${theme.primary};
        `;
    }
  }}
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  flex: 1;
`;

export const ContactLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.textMuted};
`;

export const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: ${({ theme }) => theme.text};
  font-size: 0.925rem;
  font-weight: 600;
  text-decoration: none;
  min-width: 0;
  transition: color 0.2s ease;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg {
    flex-shrink: 0;
    opacity: 0.65;
    transition:
      opacity 0.2s ease,
      transform 0.2s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.secondary};

    svg {
      opacity: 1;
      transform: translate(1px, -1px);
    }
  }

  &.whatsapp:hover {
    color: #25d366;
  }
`;

export const ContactEmpty = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.textMuted};
  font-style: italic;
`;

export const PixWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  min-width: 0;
`;

export const PixKeyText = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(107, 70, 193, 0.06)"};
  padding: 0.3rem 0.5rem;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.borderCard};
`;

export const PixCopyButton = styled.button<{ $copied?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.65rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid;
  transition: all 0.2s ease;
  flex-shrink: 0;

  ${({ $copied, theme }) =>
    $copied
      ? `
        background: rgba(37, 211, 102, 0.2);
        color: #25D366;
        border-color: rgba(37, 211, 102, 0.45);
      `
      : `
        background: ${
          theme.mode === "dark"
            ? "rgba(204, 243, 129, 0.12)"
            : "rgba(59, 132, 8, 0.1)"
        };
        color: ${theme.secondary};
        border-color: ${
          theme.mode === "dark"
            ? "rgba(204, 243, 129, 0.3)"
            : "rgba(59, 132, 8, 0.3)"
        };

        &:hover {
          background: ${
            theme.mode === "dark"
              ? "rgba(204, 243, 129, 0.22)"
              : "rgba(59, 132, 8, 0.18)"
          };
          border-color: ${theme.secondary};
          transform: translateY(-1px);
        }
      `}
`;
