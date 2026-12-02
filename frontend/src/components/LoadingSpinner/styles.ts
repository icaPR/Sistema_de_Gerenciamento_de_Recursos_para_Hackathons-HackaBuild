import styled, { keyframes } from "styled-components";

const spinAnimation = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

export const SpinnerContainer = styled.div`
  display: inline-block;
  width: 48px;
  height: 48px;

  border-radius: 50%;
  border: 5px solid ${({ theme }) => theme.primaryMedium};
  border-top-color: ${({ theme }) =>
    theme.secondary}; 

  animation: ${spinAnimation} 1s linear infinite;
`;
