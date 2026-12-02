import styled from "styled-components";

export const ToggleButton = styled.button`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(107, 70, 193, 0.1)"};
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.35)"
        : "rgba(107, 70, 193, 0.25)"};
  color: ${({ theme }) =>
    theme.mode === "dark" ? theme.secondary : theme.primary};
  border-radius: 10px;
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.15)"
        : "rgba(107, 70, 193, 0.18)"};
    border-color: ${({ theme }) =>
      theme.mode === "dark" ? theme.secondary : theme.primary};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(204, 243, 129, 0.2)"
          : "rgba(88, 63, 230, 0.2)"};
  }

  &:active {
    transform: translateY(0);
  }

  svg {
    transition: transform 0.3s ease;
  }

  &:hover svg {
    transform: rotate(15deg);
  }
`;
