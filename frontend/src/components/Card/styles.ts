import styled from "styled-components";

export const CardContainer = styled.div`
  background-color: ${({ theme }) => theme.cardBackground};
  border-radius: 18px;
  padding: 1.5rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 8px 24px rgba(0, 0, 0, 0.35)"
      : "0 8px 24px rgba(88, 63, 230, 0.06)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 210px;
  transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;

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
    opacity: 0;
    transition: opacity 0.25s ease;
  }

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.primary};
    box-shadow: ${({ theme }) =>
      theme.mode === "dark"
        ? "0 18px 40px -10px rgba(138, 43, 226, 0.28)"
        : "0 18px 40px -10px rgba(88, 63, 230, 0.16)"};

    &::before {
      opacity: 1;
    }
  }

  &:active {
    transform: translateY(-2px);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
`;

export const CardTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  min-width: 0;
`;

export const CardIcon = styled.div`
  font-size: 1.15rem;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    135deg,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.2)"
        : "rgba(88, 63, 230, 0.1)"}
      0%,
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(79, 70, 229, 0.25)"
        : "rgba(88, 63, 230, 0.18)"}
      100%
  );
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 10px;
  color: ${({ theme }) => theme.primary};
  flex-shrink: 0;
  transition: transform 0.25s ease;

  ${CardContainer}:hover & {
    transform: scale(1.08);
  }
`;

export const CardTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0;
  line-height: 1.35;
  letter-spacing: -0.01em;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export const CardBadge = styled.span<{ $isPublic?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.22rem 0.6rem;
  border-radius: 9999px;
  white-space: nowrap;
  flex-shrink: 0;
  background: ${({ theme, $isPublic }) =>
    $isPublic
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.14)"
        : "rgba(59, 132, 8, 0.1)"
      : theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.15)"
        : "rgba(88, 63, 230, 0.1)"};
  color: ${({ theme, $isPublic }) =>
    $isPublic
      ? theme.secondary
      : theme.primary};
  border: 1px solid
    ${({ theme, $isPublic }) =>
      $isPublic
        ? theme.mode === "dark"
          ? "rgba(204, 243, 129, 0.25)"
          : "rgba(59, 132, 8, 0.2)"
        : theme.borderCard};
`;

export const CardDescription = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.885rem;
  line-height: 1.55;
  margin: 0 0 1.25rem 0;
  flex-grow: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  opacity: 0.9;
`;

export const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.9rem;
  border-top: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.06)"
        : "rgba(107, 70, 193, 0.08)"};
`;

export const CardAction = styled.span`
  color: ${({ theme }) => theme.primary};
  font-weight: 600;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: all 0.2s ease;

  svg {
    transition: transform 0.2s ease;
  }

  ${CardContainer}:hover & {
    color: ${({ theme }) => theme.secondary};

    svg {
      transform: translateX(4px);
    }
  }
`;

export const CardIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

export const CardEdit = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
  font-size: 0.85rem;
  transition: all 0.2s ease;

  &:hover {
    background: #f59e0b;
    color: #ffffff;
  }
`;

export const CardView = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
  font-size: 0.85rem;
  transition: all 0.2s ease;

  &:hover {
    background: #3b82f6;
    color: #ffffff;
  }
`;

export const CardDelete = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
  font-size: 0.85rem;
  transition: all 0.2s ease;

  &:hover {
    background: #ef4444;
    color: #ffffff;
  }
`;
