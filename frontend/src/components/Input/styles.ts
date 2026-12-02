import styled from "styled-components";

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
`;

export const InputLabel = styled.label`
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.text};
  font-weight: 600;
  font-size: 0.9rem;
`;

export const InputField = styled.input<{ disabled?: boolean }>`
  padding: 0.75rem 1rem;
  background: ${({ disabled, theme }) =>
    disabled ? theme.inputStyles.disabled : theme.inputStyles.background};
  border-radius: 10px;
  border: ${({ theme }) => theme.inputStyles.border};
  color: ${({ theme }) => theme.text};
  font-size: 0.95rem;
  transition: all 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.placeholder};
  }

  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "text")};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px
      ${({ theme }) =>
        theme.mode === "light"
          ? "rgba(88, 63, 230, 0.18)"
          : "rgba(138, 43, 226, 0.25)"};
  }
`;
