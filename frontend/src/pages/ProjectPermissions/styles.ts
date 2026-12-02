import styled from "styled-components";
import { Link } from "react-router-dom";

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

export const PermissionsInner = styled.div`
  max-width: 960px;
  margin: 0 auto;
  width: 100%;
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.textMuted};
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  margin-bottom: 1.75rem;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.text};
    transform: translateX(-3px);
  }
`;

export const HeroBanner = styled.section`
  background: ${({ theme }) => theme.heroBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  padding: 2.5rem 2.25rem;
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
    width: 320px;
    height: 320px;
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

export const HeroTopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.25rem;
  }
`;

export const HeroTextGroup = styled.div`
  max-width: 620px;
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
  line-height: 1.6;
  margin: 0;
  opacity: 0.95;
`;

export const InviteButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  padding: 0.85rem 1.6rem;
  border: none;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 25px -5px rgba(72, 49, 212, 0.4);
  white-space: nowrap;

  &:hover {
    background: ${({ theme }) => theme.primaryDark};
    transform: translateY(-2px);
    box-shadow: 0 14px 28px -5px rgba(72, 49, 212, 0.55);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const UserCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 20px;
  padding: 2rem 2.25rem;
  margin-bottom: 2rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 45px -15px rgba(0, 0, 0, 0.4)"
      : "0 20px 45px -15px rgba(88, 63, 230, 0.08)"};
  transition: all 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
    border-radius: 16px;
  }
`;

export const UserHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderMuted};
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

export const UserInfoGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const UserAvatarBox = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    rgba(138, 43, 226, 0.25) 0%,
    rgba(79, 70, 229, 0.35) 100%
  );
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.secondary};
  font-weight: 800;
  font-size: 1.15rem;
  flex-shrink: 0;
  text-transform: uppercase;
`;

export const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const UserName = styled.h3`
  font-size: 1.15rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0;
`;

export const UserEmail = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.textMuted};
`;

export const RemoveUserButton = styled.button`
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.25);
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  font-size: 0.825rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  transition: all 0.2s ease;

  &:hover {
    background: #ef4444;
    color: #ffffff;
    border-color: #ef4444;
  }
`;

export const PermissionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const PermissionItemCard = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.02)"
      : "rgba(107, 70, 193, 0.03)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 14px;
  padding: 1.1rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.04)"
        : "rgba(107, 70, 193, 0.06)"};
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const PermissionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`;

export const PermissionTitle = styled.span`
  font-size: 0.925rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: ${({ theme }) => theme.primary};
    font-size: 0.95rem;
  }
`;

export const PermissionDesc = styled.span`
  font-size: 0.775rem;
  color: ${({ theme }) => theme.textMuted};
  line-height: 1.4;
`;

/* ==========================================================================
   SWITCH TOGGLE
   ========================================================================== */

export const Switch = styled.label`
  position: relative;
  display: inline-block;
  width: 48px;
  height: 26px;
  flex-shrink: 0;
  cursor: pointer;
`;

export const Slider = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.15)"
      : "rgba(107, 70, 193, 0.15)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 9999px;

  &:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: #ffffff;
    transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 50%;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
  }
`;

export const SwitchInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + ${Slider} {
    background-color: ${({ theme }) => theme.secondary};
    border-color: ${({ theme }) => theme.secondary};
  }

  &:checked + ${Slider}:before {
    transform: translateX(22px);
    background-color: #ffffff;
  }

  &:focus + ${Slider} {
    box-shadow: 0 0 0 3px
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(204, 243, 129, 0.25)"
          : "rgba(59, 132, 8, 0.25)"};
  }
`;

/* ==========================================================================
   MODAL DE CONVITE (NOVO USUÁRIO)
   ========================================================================== */

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
`;

export const ModalContainer = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 24px;
  width: 100%;
  max-width: 540px;
  padding: 2.25rem 2rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 25px 60px rgba(0, 0, 0, 0.7)"
      : "0 25px 60px rgba(88, 63, 230, 0.15)"};
  box-sizing: border-box;
  animation: modalFadeIn 0.25s ease-out;

  @keyframes modalFadeIn {
    from {
      opacity: 0;
      transform: translateY(12px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderMuted};
  padding-bottom: 1rem;

  h3 {
    font-size: 1.35rem;
    font-weight: 800;
    color: ${({ theme }) => theme.text};
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.6rem;

    svg {
      color: ${({ theme }) => theme.primary};
    }
  }
`;

export const CloseModalBtn = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.textMuted};
  font-size: 1.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.4rem;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    color: #ef4444;
    background: rgba(239, 68, 68, 0.1);
  }
`;

export const ModalForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const FormLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export const FormInput = styled.input`
  box-sizing: border-box;
  width: 100%;
  background: ${({ theme }) => theme.inputBackground};
  border: 1px solid ${({ theme }) => theme.inputBorder};
  border-radius: 10px;
  padding: 0.8rem 1rem;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text};
  outline: none;
  transition: all 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.placeholder};
  }

  &:focus {
    border-color: ${({ theme }) => theme.secondary};
    box-shadow: 0 0 0 3px
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(204, 243, 129, 0.15)"
          : "rgba(59, 132, 8, 0.15)"};
  }
`;

export const ModalPermissionsLabel = styled.span`
  font-size: 0.875rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin-top: 0.5rem;
  display: block;
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.85rem;
  margin-top: 1rem;
`;

export const PrimaryModalBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 0.75rem 1.4rem;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 8px 20px -4px rgba(72, 49, 212, 0.4);

  &:hover {
    background: ${({ theme }) => theme.primaryDark};
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

export const SecondaryModalBtn = styled.button`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.06)"
      : "rgba(107, 70, 193, 0.08)"};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 10px;
  padding: 0.75rem 1.25rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.1)"
        : "rgba(107, 70, 193, 0.14)"};
    color: ${({ theme }) => theme.text};
  }
`;

/* ==========================================================================
   EMPTY STATE & ERROR
   ========================================================================== */

export const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem;
  text-align: center;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.02)"
      : "rgba(107, 70, 193, 0.03)"};
  border: 1px dashed ${({ theme }) => theme.borderCard};
  border-radius: 20px;
  margin: 1.5rem 0;
`;

export const EmptyIconBox = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 18px;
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
  margin-bottom: 1.25rem;
  font-size: 1.75rem;
`;

export const EmptyTitle = styled.h3`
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

export const ErrorAlert = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #fca5a5;
  font-size: 0.925rem;
  margin-bottom: 1.5rem;

  svg {
    color: #ef4444;
    font-size: 1.2rem;
    flex-shrink: 0;
  }
`;

// Aliases para compatibilidade
export const SectionTitle = UserName;
export const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
`;
export const ToggleContainer = PermissionItemCard;
export const PermissionsList = PermissionsGrid;
export const Button = InviteButton;
export const DangerZone = styled.div``;
export const Divider = styled.hr``;
