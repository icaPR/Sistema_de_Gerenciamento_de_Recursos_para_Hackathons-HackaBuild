import styled from "styled-components";
import { Link } from "react-router-dom";

export const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.footerBackground};
  color: ${({ theme }) => theme.textSecondary};
  padding: 4rem 2rem 2rem;
  margin-top: auto;
  border-top: 1px solid ${({ theme }) => theme.borderCard};
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 -10px 40px rgba(7, 4, 21, 0.5)"
      : "0 -10px 30px rgba(88, 63, 230, 0.05)"};
  position: relative;
  overflow: hidden;
  transition: background-color 0.25s ease, border-color 0.25s ease;

  &::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 50%;
    transform: translateX(-50%);
    width: 420px;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      ${({ theme }) => theme.secondary},
      transparent
    );
  }

  @media (max-width: 768px) {
    padding: 3rem 1.25rem 1.5rem;
  }
`;

export const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.8fr 1fr 1.1fr 1.5fr;
  gap: 3rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1.5fr 1fr 1fr;
    gap: 2.5rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`;

export const LogoWrapper = styled(Link)`
  display: inline-block;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    filter 0.2s ease;

  &:hover {
    transform: scale(1.02);
    filter: brightness(1.1);
  }
`;

export const FooterLogo = styled.img`
  height: 38px;
  width: auto;
  max-width: 170px;
  object-fit: contain;
  display: block;
`;

export const BrandDescription = styled.p`
  font-size: 0.92rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.textMuted};
  max-width: 340px;
  margin: 0;
`;

export const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(204, 243, 129, 0.08)"
      : "rgba(59, 132, 8, 0.08)"};
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.25)"
        : "rgba(59, 132, 8, 0.25)"};
  color: ${({ theme }) => theme.secondary};
  width: fit-content;
`;

export const ColumnTitle = styled.h4`
  font-size: 0.825rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.secondary};
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const FooterNavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;

export const FooterNavLink = styled(Link)`
  color: ${({ theme }) => theme.textMuted};
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  transition:
    color 0.2s ease,
    transform 0.2s ease;
  display: inline-flex;
  align-items: center;
  width: fit-content;

  &:hover {
    color: ${({ theme }) => theme.secondary};
    transform: translateX(4px);
  }
`;

export const FooterFeatureItem = styled.li`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: ${({ theme }) => theme.primary};
    flex-shrink: 0;
  }
`;

export const CreatorCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 10px 25px -10px rgba(0, 0, 0, 0.4)"
      : "0 10px 25px -10px rgba(88, 63, 230, 0.08)"};
  transition:
    border-color 0.25s ease,
    transform 0.25s ease;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 80px;
    height: 80px;
    background: radial-gradient(
      circle,
      ${({ theme }) =>
        theme.mode === "dark"
          ? "rgba(204, 243, 129, 0.12)"
          : "rgba(88, 63, 230, 0.08)"}
        0%,
      transparent 70%
    );
  }

  &:hover {
    border-color: ${({ theme }) => theme.secondary};
    transform: translateY(-2px);
  }
`;

export const CreatorHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
`;

export const CreatorAvatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #8a2be2 0%, #4831d4 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.05rem;
  color: #ffffff;
  border: 1px solid rgba(204, 243, 129, 0.3);
  box-shadow: 0 4px 12px rgba(72, 49, 212, 0.4);
  flex-shrink: 0;
`;

export const CreatorMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const CreatorName = styled.span`
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
`;

export const CreatorRole = styled.span`
  color: ${({ theme }) => theme.secondary};
  font-size: 0.775rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const CreatorActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
`;

export const SocialButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.55rem 0.75rem;
  border-radius: 10px;
  font-size: 0.825rem;
  font-weight: 600;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.06)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  &.github {
    &:hover {
      background: #24292e;
      border-color: #ffffff;
      color: #ffffff;
      transform: translateY(-2px);
      box-shadow: 0 6px 15px rgba(0, 0, 0, 0.4);
    }
  }

  &.linkedin {
    &:hover {
      background: #0a66c2;
      border-color: #0a66c2;
      color: #ffffff;
      transform: translateY(-2px);
      box-shadow: 0 6px 15px rgba(10, 102, 194, 0.35);
    }
  }
`;

export const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 3.5rem auto 0;
  padding-top: 1.75rem;
  border-top: 1px solid ${({ theme }) => theme.borderMuted};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 0.75rem;
  }
`;

export const Copyright = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textMuted};
  margin: 0;

  span {
    color: ${({ theme }) => theme.textSecondary};
  }
`;

export const PlatformTag = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.textMuted};
`;
