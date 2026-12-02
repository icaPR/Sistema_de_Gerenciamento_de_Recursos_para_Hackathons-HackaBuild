import styled from "styled-components";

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
  transition: background 0.25s ease;

  @media (max-width: 768px) {
    padding: 2rem 1rem 3.5rem;
  }
`;

export const ProfileInner = styled.div`
  max-width: 860px;
  margin: 0 auto;
  width: 100%;
`;

export const HeroBanner = styled.section`
  background: ${({ theme }) => theme.heroBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 2.5rem;
  margin-bottom: 2.5rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 50px -15px rgba(0, 0, 0, 0.45)"
      : "0 20px 50px -15px rgba(88, 63, 230, 0.12)"};
  position: relative;
  overflow: hidden;
  transition:
    background 0.25s ease,
    border-color 0.25s ease;

  &::before {
    content: "";
    position: absolute;
    top: -30%;
    right: -10%;
    width: 350px;
    height: 350px;
    background: radial-gradient(
      circle,
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.18)"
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
  padding: 0.45rem 1.15rem;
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
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  svg {
    color: ${({ theme }) => theme.primary};
  }
`;

export const UserSummary = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
  }
`;

export const AvatarBox = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: linear-gradient(
    135deg,
    rgba(138, 43, 226, 0.3) 0%,
    rgba(79, 70, 229, 0.4) 100%
  );
  border: 2px solid ${({ theme }) => theme.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 1.85rem;
  font-weight: 800;
  box-shadow: 0 8px 20px rgba(72, 49, 212, 0.35);
  flex-shrink: 0;
  text-transform: uppercase;
`;

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export const Title = styled.h1`
  font-size: clamp(1.8rem, 3.5vw, 2.35rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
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
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textSecondary};
  margin: 0;
  line-height: 1.5;
  opacity: 0.95;
`;

export const BadgesRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
`;

export const InfoChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.8rem;
  border-radius: 8px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.06)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.textMuted};

  svg {
    color: ${({ theme }) => theme.secondary};
  }
`;

export const CardSection = styled.section`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 20px;
  padding: 2.25rem 2rem;
  margin-bottom: 2rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 45px -15px rgba(0, 0, 0, 0.4)"
      : "0 20px 45px -15px rgba(88, 63, 230, 0.08)"};
  position: relative;
  transition:
    border-color 0.3s ease,
    background-color 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
    border-radius: 16px;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  border-bottom: 1px solid ${({ theme }) => theme.borderMuted};
  padding-bottom: 1.25rem;
`;

export const CardTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const CardTitle = styled.h2`
  font-size: 1.35rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.65rem;

  svg {
    color: ${({ theme }) => theme.primary};
  }
`;

export const CardSubtitle = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.textMuted};
  margin: 0;
  line-height: 1.5;
`;

export const StatusTag = styled.span<{ editing?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 600;
  background: ${({ editing, theme }) =>
    editing
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.15)"
        : "rgba(59, 132, 8, 0.12)"
      : theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.06)"};
  border: 1px solid
    ${({ editing, theme }) =>
      editing ? theme.secondary : theme.borderCard};
  color: ${({ editing, theme }) =>
    editing ? theme.secondary : theme.textMuted};
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const FormGridFull = styled.div`
  grid-column: 1 / -1;
`;

export const CheckboxToggleBox = styled.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  padding: 0.9rem 1.2rem;
  border-radius: 12px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.03)"
      : "rgba(107, 70, 193, 0.04)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  transition: all 0.2s ease;
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.06)"
        : "rgba(107, 70, 193, 0.08)"};
    border-color: ${({ theme }) => theme.primary};
  }

  input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: ${({ theme }) => theme.primary};
    cursor: pointer;
  }

  span {
    color: ${({ theme }) => theme.text};
    font-size: 0.95rem;
    font-weight: 600;
  }
`;

interface ButtonProps {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  fullWidth?: boolean;
}

export const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.85rem 1.75rem;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
  border: none;
  width: ${({ fullWidth }) => (fullWidth ? "100%" : "auto")};

  ${({ variant = "primary", theme }) => {
    if (variant === "secondary") {
      return `
        background: ${
          theme.mode === "dark"
            ? "rgba(255, 255, 255, 0.06)"
            : "rgba(107, 70, 193, 0.08)"
        };
        color: ${theme.text};
        border: 1px solid ${theme.borderCard};
        &:hover {
          background: ${
            theme.mode === "dark"
              ? "rgba(255, 255, 255, 0.12)"
              : "rgba(107, 70, 193, 0.14)"
          };
          transform: translateY(-2px);
        }
      `;
    }
    if (variant === "danger") {
      return `
        background: rgba(231, 76, 60, 0.15);
        color: #ff6b6b;
        border: 1px solid rgba(231, 76, 60, 0.35);
        &:hover {
          background: #e74c3c;
          color: #ffffff;
          border-color: #e74c3c;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(231, 76, 60, 0.4);
        }
      `;
    }
    if (variant === "ghost") {
      return `
        background: transparent;
        color: ${theme.textSecondary};
        border: 1px solid ${theme.borderCard};
        &:hover {
          background: ${
            theme.mode === "dark"
              ? "rgba(255, 255, 255, 0.05)"
              : "rgba(107, 70, 193, 0.08)"
          };
          color: ${theme.text};
          border-color: ${theme.primary};
        }
      `;
    }
    // primary default
    return `
      background: ${theme.primary};
      color: #ffffff;
      box-shadow: 0 10px 25px -5px rgba(72, 49, 212, 0.4);
      &:hover {
        background: ${theme.primaryDark};
        transform: translateY(-2px);
        box-shadow: 0 14px 28px -5px rgba(72, 49, 212, 0.55);
      }
    `;
  }}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
  }

  &:active {
    transform: translateY(0);
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;

  @media (max-width: 576px) {
    flex-direction: column;
    width: 100%;

    button {
      width: 100%;
    }
  }
`;

export const DangerZone = styled.section`
  background: rgba(231, 76, 60, 0.04);
  border: 1px solid rgba(231, 76, 60, 0.25);
  border-radius: 20px;
  padding: 2.25rem 2rem;
  margin-top: 2.5rem;
  position: relative;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: rgba(231, 76, 60, 0.45);
  }

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
    border-radius: 16px;
  }
`;

export const DangerHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;

  h3 {
    font-size: 1.25rem;
    font-weight: 700;
    color: #ff6b6b;
    margin: 0;
  }

  svg {
    color: #e74c3c;
    font-size: 1.35rem;
  }
`;

export const DangerText = styled.p`
  font-size: 0.925rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.6;
  margin: 0 0 1.5rem;
  max-width: 600px;
`;

export const SectionTitle = CardTitle;

export const Divider = styled.hr`
  border: 0;
  height: 1px;
  background: ${({ theme }) => theme.borderMuted};
  margin: 2.5rem 0;
`;
