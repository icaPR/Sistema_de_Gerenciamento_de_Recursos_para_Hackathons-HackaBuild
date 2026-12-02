import styled from "styled-components";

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

export const TableSection = styled.section`
  margin-top: 1rem;
`;

export const LoadingSpinner = styled.div`
  text-align: center;
  padding: 4rem 1.5rem;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.textMuted};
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
