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
  margin: 0;
  opacity: 0.95;
`;

export const EditFormCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 20px;
  padding: 2.25rem 2rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 15px 35px rgba(0, 0, 0, 0.35)"
      : "0 15px 35px rgba(88, 63, 230, 0.08)"};
  backdrop-filter: blur(10px);
  max-width: 800px;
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
  gap: 1.5rem;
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
  display: flex;
  align-items: center;
  gap: 0.4rem;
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
  min-height: 120px;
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

export const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 0.5rem;
`;

export const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 0.85rem 1.6rem;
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

export const DangerZoneCard = styled.div`
  background: rgba(239, 68, 68, 0.04);
  border: 1px solid rgba(239, 68, 68, 0.25);
  border-radius: 20px;
  padding: 2rem;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  h3 {
    margin: 0;
    color: #f87171;
    font-size: 1.15rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.textMuted};
    font-size: 0.875rem;
    line-height: 1.5;
  }
`;

export const DangerBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(239, 68, 68, 0.15);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: 10px;
  padding: 0.75rem 1.3rem;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(239, 68, 68, 0.25);
    border-color: #ef4444;
    color: #ffffff;
  }
`;
