import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background: ${({ theme }) => theme.background};
`;

export const MainLayout = styled.div`
  margin-top: 58px;
  flex: 1;
  display: flex;
  flex-direction: column;
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.background} 0%,
    ${({ theme }) => theme.backgroundAux} 100%
  );
  position: relative;
  transition: background 0.25s ease;
`;

export const Content = styled.main`
  max-width: 900px;
  margin: 0 auto;
  width: 100%;
  padding: 2.5rem 1.5rem 5rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 1.5rem 1rem 3.5rem;
  }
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
  padding: 2.5rem 2rem;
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
  font-size: clamp(0.95rem, 1.8vw, 1.05rem);
  color: ${({ theme }) => theme.textSecondary};
  max-width: 780px;
  line-height: 1.6;
  margin: 0;
  opacity: 0.95;
`;

export const FormCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 20px;
  padding: 2.5rem 2.25rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 15px 35px rgba(0, 0, 0, 0.35)"
      : "0 15px 35px rgba(88, 63, 230, 0.08)"};
  backdrop-filter: blur(10px);
  margin-bottom: 2.5rem;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;

  h2 {
    font-size: 1.25rem;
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

  p {
    font-size: 0.85rem;
    color: ${({ theme }) => theme.textMuted};
    margin: 0.35rem 0 0;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const FormLabel = styled.label`
  font-size: 0.9rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export const FormInput = styled.input`
  box-sizing: border-box;
  width: 100%;
  background: ${({ theme }) => theme.inputBackground};
  border: 1px solid ${({ theme }) => theme.inputBorder};
  border-radius: 12px;
  padding: 0.85rem 1.1rem;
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
    background: ${({ theme }) =>
      theme.mode === "dark" ? "rgba(255, 255, 255, 0.06)" : "#ffffff"};
  }
`;

export const FormTextarea = styled.textarea`
  box-sizing: border-box;
  width: 100%;
  background: ${({ theme }) => theme.inputBackground};
  border: 1px solid ${({ theme }) => theme.inputBorder};
  border-radius: 12px;
  padding: 0.85rem 1.1rem;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text};
  outline: none;
  resize: vertical;
  min-height: 110px;
  font-family: inherit;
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
    background: ${({ theme }) =>
      theme.mode === "dark" ? "rgba(255, 255, 255, 0.06)" : "#ffffff"};
  }
`;

export const VisibilityOption = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  cursor: pointer;
  padding: 1.1rem 1.25rem;
  border-radius: 14px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.03)"
      : "rgba(107, 70, 193, 0.04)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(107, 70, 193, 0.08)"};
    border-color: ${({ theme }) => theme.primary};
  }

  input[type="checkbox"] {
    width: 20px;
    height: 20px;
    margin-top: 0.15rem;
    accent-color: ${({ theme }) => theme.primary};
    cursor: pointer;
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    span.title {
      font-size: 0.95rem;
      font-weight: 700;
      color: ${({ theme }) => theme.text};
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    span.desc {
      font-size: 0.825rem;
      color: ${({ theme }) => theme.textMuted};
      line-height: 1.5;
    }
  }
`;

export const SectionDivider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.borderMuted};
  margin: 0.5rem 0;
`;

/* ==========================================================================
   SEÇÃO DE MEMBROS INICIAIS
   ========================================================================== */

export const MembersHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const AddMemberBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(138, 43, 226, 0.18)"
      : "rgba(88, 63, 230, 0.1)"};
  color: ${({ theme }) => (theme.mode === "dark" ? "#c4b5fd" : theme.primary)};
  border: 1px solid ${({ theme }) => theme.borderCard};
  padding: 0.65rem 1.15rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #ffffff;
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }
`;

export const MembersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
`;

export const MemberCard = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.03)"
      : "rgba(107, 70, 193, 0.04)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 16px;
  padding: 1.25rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const MemberTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

export const MemberInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
`;

export const MemberAvatar = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #8a2be2 0%, #4831d4 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.875rem;
  flex-shrink: 0;
`;

export const MemberEmail = styled.span`
  font-weight: 700;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text};
`;

export const RemoveMemberBtn = styled.button`
  background: transparent;
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #f87171;
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.2s ease;

  &:hover {
    background: #ef4444;
    color: #ffffff;
    border-color: #ef4444;
  }
`;

export const PermissionPillsGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const PermissionPill = styled.span<{ active?: boolean }>`
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: ${({ active, theme }) =>
    active
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.12)"
        : "rgba(59, 132, 8, 0.1)"
      : theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.06)"};
  color: ${({ active, theme }) =>
    active ? theme.secondary : theme.textMuted};
  border: 1px solid
    ${({ active, theme }) =>
      active ? theme.secondary : theme.borderCard};
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
`;

export const EmptyMembersState = styled.div`
  text-align: center;
  padding: 2.25rem 1.5rem;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.02)"
      : "rgba(107, 70, 193, 0.03)"};
  border: 1px dashed ${({ theme }) => theme.borderCard};
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;

  svg {
    font-size: 2rem;
    color: ${({ theme }) => theme.textMuted};
  }

  p {
    font-size: 0.875rem;
    color: ${({ theme }) => theme.textMuted};
    margin: 0;
    max-width: 480px;
    line-height: 1.5;
  }
`;

/* ==========================================================================
   AÇÕES DO FORMULÁRIO PRINCIPAL
   ========================================================================== */

export const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
`;

export const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 0.85rem 1.75rem;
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

export const SecondaryBtn = styled.button`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.06)"
      : "rgba(107, 70, 193, 0.08)"};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 10px;
  padding: 0.85rem 1.4rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.1)"
        : "rgba(107, 70, 193, 0.15)"};
    color: ${({ theme }) => theme.text};
  }
`;

/* ==========================================================================
   MODAL DE ADICIONAR MEMBRO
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
  max-width: 580px;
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
      color: ${({ theme }) => theme.secondary};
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
  gap: 1.5rem;
`;

export const PermissionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const PermissionCard = styled.div`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.03)"
      : "rgba(107, 70, 193, 0.04)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 14px;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const PermissionText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  span.title {
    font-size: 0.875rem;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 0.45rem;

    svg {
      color: ${({ theme }) => theme.primary};
    }
  }

  span.desc {
    font-size: 0.75rem;
    color: ${({ theme }) => theme.textMuted};
    line-height: 1.35;
  }
`;

export const Switch = styled.label`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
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
    height: 16px;
    width: 16px;
    left: 3px;
    bottom: 3px;
    background-color: #ffffff;
    transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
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
    transform: translateX(20px);
    background-color: #ffffff;
  }
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.85rem;
  margin-top: 0.5rem;
`;
