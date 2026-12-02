import styled from "styled-components";

export const DashboardCardContainer = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "light"
      ? "0 4px 14px rgba(88, 63, 230, 0.06)"
      : "0 10px 25px -5px rgba(0, 0, 0, 0.35)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 100px;
  transition: transform 0.25s ease-in-out, box-shadow 0.25s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const DashboardCardContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;
`;

export const DashboardCardTitle = styled.h4`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.textMuted};
  margin: 0;
  font-weight: 600;
  white-space: nowrap;
`;

export const DashboardCardValue = styled.p<{ color?: string }>`
  font-size: 1.75rem;
  font-weight: 800;
  color: ${({ color, theme }) => color || theme.text};
  margin: 0.25rem 0 0;
`;

export const DashboardCardIcon = styled.div`
  font-size: 2.5rem;
  color: ${({ theme }) =>
    theme.mode === "light"
      ? "rgba(88, 63, 230, 0.3)"
      : "rgba(138, 43, 226, 0.4)"};
  margin-left: 1rem;
`;
