import styled, { keyframes } from "styled-components";

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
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
  padding: 3rem 1.5rem 5rem;
  transition: background 0.3s ease;

  @media (max-width: 768px) {
    padding: 2rem 1rem 3.5rem;
  }
`;

export const HomeInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
`;

export const HeroBanner = styled.section`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(24, 16, 69, 0.85)"
      : "rgba(255, 255, 255, 0.9)"};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 3rem 2.5rem;
  margin-bottom: 3.5rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 50px -15px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
      : "0 20px 50px -15px rgba(88, 63, 230, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)"};
  position: relative;
  overflow: hidden;
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;

  &::before {
    content: "";
    position: absolute;
    top: -25%;
    right: -8%;
    width: 380px;
    height: 380px;
    background: radial-gradient(
      circle,
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.22)"
          : "rgba(88, 63, 230, 0.1)"}
        0%,
      transparent 70%
    );
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -30%;
    left: -5%;
    width: 320px;
    height: 320px;
    background: radial-gradient(
      circle,
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(204, 243, 129, 0.12)"
          : "rgba(59, 132, 8, 0.06)"}
        0%,
      transparent 70%
    );
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
    margin-bottom: 2.25rem;
    border-radius: 18px;
  }
`;

export const WelcomeHeader = HeroBanner;

export const HeroTopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
`;

export const HeroTextGroup = styled.div`
  max-width: 740px;
`;

export const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1.15rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 700;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(138, 43, 226, 0.12)"
      : "rgba(88, 63, 230, 0.08)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.primary};
  margin-bottom: 1.25rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);

  svg {
    color: ${({ theme }) => theme.secondary};
    animation: ${float} 2.5s ease-in-out infinite;
  }
`;

export const Title = styled.h1`
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 850;
  line-height: 1.18;
  letter-spacing: -0.025em;
  margin: 0 0 1rem;
  color: ${({ theme }) => theme.text};

  span.gradient-text {
    background: -webkit-linear-gradient(
      135deg,
      #8a2be2 0%,
      #4f46e5 50%,
      ${({ theme }) => (theme.mode === "dark" ? "#ccf381" : "#0284c7")} 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export const Text = styled.p`
  font-size: clamp(1rem, 1.8vw, 1.125rem);
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.65;
  margin: 0;
`;

export const HeroActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  align-self: flex-start;

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const CreateButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  padding: 0.85rem 1.75rem;
  border: none;
  border-radius: 14px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 25px -5px rgba(88, 63, 230, 0.45);
  white-space: nowrap;

  &:hover {
    background: ${({ theme }) => theme.primaryDark};
    transform: translateY(-2px);
    box-shadow: 0 14px 28px -5px rgba(88, 63, 230, 0.55);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const DashboardStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  position: relative;
  z-index: 1;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const StatCard = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(18, 12, 54, 0.7)"
      : "rgba(255, 255, 255, 0.85)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 18px;
  padding: 1.4rem 1.6rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 4px 15px rgba(0, 0, 0, 0.25)"
      : "0 4px 15px rgba(88, 63, 230, 0.05)"};

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-3px);
    box-shadow: ${({ theme }) =>
      theme.mode === "dark"
        ? "0 12px 28px rgba(138, 43, 226, 0.25)"
        : "0 12px 28px rgba(88, 63, 230, 0.12)"};
  }
`;

export const StatIconBox = styled.div`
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
  font-size: 1.35rem;
  flex-shrink: 0;
`;

export const StatInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`;

export const StatValue = styled.span`
  font-size: 1.75rem;
  font-weight: 850;
  color: ${({ theme }) => theme.text};
  line-height: 1.1;
  letter-spacing: -0.02em;
`;

export const StatLabel = styled.span`
  font-size: 0.9rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export const StatDesc = styled.span`
  font-size: 0.785rem;
  color: ${({ theme }) => theme.textMuted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
