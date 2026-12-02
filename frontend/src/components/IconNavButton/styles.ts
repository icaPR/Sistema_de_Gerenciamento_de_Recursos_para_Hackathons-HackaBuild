import styled from "styled-components";
import { Link } from "react-router-dom";

export const StyledLinkButton = styled(Link)`
  padding: 0.75rem 1.25rem;
  background-color: ${({ theme }) =>
    theme.mode === "light" ? "rgba(88, 63, 230, 0.08)" : theme.inputStyles.disabled};
  color: ${({ theme }) => theme.secondary};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 10px;
  font-weight: 700;
  text-decoration: none;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background-color: ${({ theme }) =>
      theme.mode === "light" ? "rgba(88, 63, 230, 0.16)" : "#3a27a8"};
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }

  svg {
    font-size: 1.5rem;
  }
`;

export const Text = styled.span`
  color: ${({ theme }) => theme.secondary};
`;
