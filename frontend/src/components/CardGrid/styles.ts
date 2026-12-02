import styled from "styled-components";

export const GridWrapper = styled.div`
  margin: 1.5rem 0 0;
  width: 100%;
`;

export const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const SearchBox = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 260px;
  max-width: 460px;
  background-color: ${({ theme }) => theme.inputBackground};
  border: 1px solid ${({ theme }) => theme.inputBorder};
  border-radius: 14px;
  padding: 0.65rem 1rem;
  gap: 0.75rem;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);

  &:focus-within {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.2)"
          : "rgba(88, 63, 230, 0.12)"};
  }

  svg.search-icon {
    color: ${({ theme }) => theme.placeholder};
    flex-shrink: 0;
  }

  @media (max-width: 640px) {
    max-width: 100%;
  }
`;

export const InputField = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  font-size: 0.925rem;
  color: ${({ theme }) => theme.text};
  outline: none;
  width: 100%;

  &::placeholder {
    color: ${({ theme }) => theme.placeholder};
  }
`;

export const ClearButton = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.textMuted};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.2rem;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.text};
    background: ${({ theme }) =>
      theme.mode === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.06)"};
  }
`;

export const ResultsCounter = styled.span`
  font-size: 0.825rem;
  font-weight: 500;
  color: ${({ theme }) => theme.textMuted};
`;

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.5rem;
  width: 100%;

  .no-results {
    grid-column: 1 / -1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3.5rem 1.5rem;
    text-align: center;
    color: ${({ theme }) => theme.textMuted};
    font-size: 0.95rem;
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.02)"
        : "rgba(107, 70, 193, 0.03)"};
    border-radius: 16px;
    border: 1px dashed ${({ theme }) => theme.borderCard};
    gap: 0.75rem;

    svg {
      color: ${({ theme }) => theme.placeholder};
      font-size: 2rem;
    }

    strong {
      color: ${({ theme }) => theme.text};
      font-size: 1.05rem;
    }
  }
`;
