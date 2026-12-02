import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(0.92);
  }
`;

export const SectionContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto 3.5rem;
  padding: 2.25rem 2rem;
  border-radius: 24px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(24, 16, 69, 0.8)"
      : "rgba(255, 255, 255, 0.9)"};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid ${({ theme }) => theme.borderCard};
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 50px -15px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
      : "0 20px 50px -15px rgba(88, 63, 230, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)"};
  position: relative;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    border-color: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.45)"
        : "rgba(88, 63, 230, 0.3)"};
    box-shadow: ${({ theme }) =>
      theme.mode === "dark"
        ? "0 25px 60px -15px rgba(72, 49, 212, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12)"
        : "0 25px 60px -15px rgba(88, 63, 230, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9)"};
  }

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
    margin-bottom: 2.25rem;
    border-radius: 18px;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 1.75rem;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
  }
`;

export const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
  min-width: 0;
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
`;

export const HeaderIconBox = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 12px;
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
  font-size: 1.2rem;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
`;

export const SectionHeading = styled.h3`
  margin: 0;
  font-size: clamp(1.35rem, 2.5vw, 1.75rem);
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 0.65rem;
`;

export const SectionSubheading = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textMuted};
  line-height: 1.5;
`;

export const CountBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 700;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(204, 243, 129, 0.12)"
      : "rgba(59, 132, 8, 0.08)"};
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.25)"
        : "rgba(59, 132, 8, 0.18)"};
  color: ${({ theme }) => theme.secondary};

  span.dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme }) => theme.secondary};
    box-shadow: 0 0 8px ${({ theme }) => theme.secondary};
    animation: ${pulse} 2s infinite ease-in-out;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
`;

export const StatusWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 4.5rem 1.5rem;
  min-height: 240px;
  gap: 1.25rem;
  text-align: center;
`;

export const LoadingText = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textMuted};
  font-weight: 500;
  margin: 0;
`;

export const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3.5rem 1.5rem;
  text-align: center;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.02)"
      : "rgba(107, 70, 193, 0.03)"};
  border: 1px dashed ${({ theme }) => theme.borderCard};
  border-radius: 18px;
  margin: 1.5rem 0 0.5rem;
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const EmptyIconBox = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 18px;
  background: linear-gradient(
    135deg,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.18)"
        : "rgba(88, 63, 230, 0.1)"}
      0%,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(79, 70, 229, 0.28)"
        : "rgba(88, 63, 230, 0.18)"}
      100%
  );
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 1.25rem;
  font-size: 1.75rem;
`;

export const EmptyTitle = styled.h4`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0 0 0.5rem;
`;

export const EmptyDescription = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textMuted};
  max-width: 480px;
  line-height: 1.6;
  margin: 0 0 1.5rem;
`;

export const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
  text-align: center;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.25);
  border-radius: 18px;
  margin: 1.5rem 0;
  width: 100%;
  box-sizing: border-box;
`;

export const ErrorIconBox = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: rgba(239, 68, 68, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ef4444;
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

export const ErrorTitle = styled.h4`
  font-size: 1.15rem;
  font-weight: 700;
  color: #ef4444;
  margin: 0 0 0.4rem;
`;

export const ErrorMessage = styled.p`
  font-size: 0.925rem;
  color: ${({ theme }) => theme.textSecondary};
  max-width: 500px;
  margin: 0;
  line-height: 1.55;
`;

export const SeeMoreWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 2.25rem;
`;

export const SeeMoreButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(88, 63, 230, 0.06)"};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.borderCard};
  padding: 0.85rem 2rem;
  border-radius: 9999px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  span.count-chip {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.3)"
        : "rgba(88, 63, 230, 0.14)"};
    color: ${({ theme }) => theme.primary};
    padding: 0.15rem 0.55rem;
    border-radius: 9999px;
    font-size: 0.8rem;
    font-weight: 700;
  }

  svg {
    transition: transform 0.2s ease;
  }

  &:hover {
    background: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
    box-shadow: 0 10px 25px -5px rgba(88, 63, 230, 0.45);
    color: #ffffff;

    span.count-chip {
      background: rgba(255, 255, 255, 0.25);
      color: #ffffff;
    }

    svg {
      transform: translateY(2px);
    }
  }

  &:active {
    transform: translateY(0);
  }
`;
