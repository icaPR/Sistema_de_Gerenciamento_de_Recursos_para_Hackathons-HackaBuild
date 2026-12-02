import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.header`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 58px;
  width: 100%;
  padding: 0 2rem;
  position: fixed;
  top: 0;
  left: 0;
  box-sizing: border-box;
  background: ${({ theme }) => theme.headerBackground};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid ${({ theme }) => theme.borderCard};
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 4px 20px -2px rgba(0, 0, 0, 0.35)"
      : "0 4px 20px -2px rgba(88, 63, 230, 0.08)"};
  z-index: 1000;
  transition: background-color 0.25s ease, border-color 0.25s ease;

  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

export const HeaderContent = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  gap: 1.5rem;
  position: relative;
`;

export const BrandContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
`;

export const BrandLink = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    filter 0.2s ease;
`;

export const CenteredLogoWrapper = styled(BrandLink)`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
`;

export const LogoImage = styled.img`
  height: 32px;
  width: auto;
  max-width: 140px;
  object-fit: contain;
  display: block;
`;

export const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.text};
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  padding: 0.4rem 0.9rem;
  border-radius: 9999px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.08)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  transition: all 0.2s ease;

  svg {
    transition: transform 0.2s ease;
  }

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.15)"
        : "rgba(107, 70, 193, 0.15)"};
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) =>
      theme.mode === "dark" ? "#ffffff" : theme.primary};
    transform: translateX(-2px);

    svg {
      transform: translateX(-2px);
    }
  }
`;

export const NavGroup = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 820px) {
    display: none;
  }
`;

export const NavLinkItem = styled(Link)<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ $active, theme }) =>
    $active ? theme.secondary : theme.textSecondary};
  background: ${({ $active, theme }) =>
    $active
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.1)"
        : "rgba(59, 132, 8, 0.1)"
      : "transparent"};
  border: 1px solid
    ${({ $active, theme }) =>
      $active
        ? theme.mode === "dark"
          ? "rgba(204, 243, 129, 0.25)"
          : "rgba(59, 132, 8, 0.25)"
        : "transparent"};
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.secondary};
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.08)"
        : "rgba(59, 132, 8, 0.08)"};
  }
`;

export const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  @media (max-width: 820px) {
    display: none;
  }
`;

export const PrimaryActionLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: linear-gradient(135deg, #4831d4 0%, #3c25b8 100%);
  color: #ffffff;
  padding: 0.45rem 1.1rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid rgba(138, 43, 226, 0.35);
  box-shadow: 0 4px 15px rgba(72, 49, 212, 0.35);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(72, 49, 212, 0.55);
    background: linear-gradient(135deg, #533be6 0%, #432ac9 100%);
    color: #ffffff;
  }
`;

export const SecondaryActionLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: ${({ theme }) => theme.text};
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.45rem 0.95rem;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.borderCard};
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(107, 70, 193, 0.06)"};
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.secondary};
    border-color: ${({ theme }) => theme.secondary};
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.08)"
        : "rgba(59, 132, 8, 0.08)"};
  }
`;

export const ProfilePill = styled(Link)<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: ${({ $active, theme }) => ($active ? theme.secondary : theme.text)};
  background: ${({ $active, theme }) =>
    $active
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.12)"
        : "rgba(59, 132, 8, 0.12)"
      : theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.06)"};
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.secondary : theme.borderCard};
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) =>
      theme.mode === "dark" ? "#ffffff" : theme.primary};
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.15)"
        : "rgba(107, 70, 193, 0.12)"};
  }
`;

export const LogoutBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  background: rgba(231, 76, 60, 0.1);
  color: #f87171;
  border: 1px solid rgba(231, 76, 60, 0.25);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(231, 76, 60, 0.22);
    border-color: #ef4444;
    color: #ffffff;
    box-shadow: 0 0 12px rgba(239, 68, 68, 0.25);
  }
`;

export const MobileTrigger = styled.div`
  display: none;
  align-items: center;
  gap: 0.75rem;

  @media (max-width: 820px) {
    display: flex;
  }
`;

export const HamburgerBtn = styled.button<{ $isOpen: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 38px;
  height: 38px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.08)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 8px;
  cursor: pointer;
  padding: 0;
  gap: 5px;
  transition: all 0.2s ease;

  span {
    display: block;
    width: 20px;
    height: 2px;
    background-color: ${({ $isOpen, theme }) =>
      $isOpen ? theme.secondary : theme.text};
    border-radius: 2px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform-origin: center;

    &:nth-child(1) {
      transform: ${({ $isOpen }) =>
        $isOpen ? "translateY(7px) rotate(45deg)" : "none"};
    }
    &:nth-child(2) {
      opacity: ${({ $isOpen }) => ($isOpen ? 0 : 1)};
      transform: ${({ $isOpen }) => ($isOpen ? "translateX(-10px)" : "none")};
    }
    &:nth-child(3) {
      transform: ${({ $isOpen }) =>
        $isOpen ? "translateY(-7px) rotate(-45deg)" : "none"};
    }
  }

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.2)"
        : "rgba(107, 70, 193, 0.15)"};
    border-color: ${({ theme }) => theme.primary};

    span {
      background-color: ${({ theme }) => theme.secondary};
    }
  }
`;

export const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(7, 4, 21, 0.65);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 1001;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
  transition:
    opacity 0.3s ease,
    visibility 0.3s ease;
`;

export const MobileDrawer = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  width: min(320px, 85vw);
  height: 100vh;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(20, 13, 54, 0.98)"
      : "rgba(255, 255, 255, 0.98)"};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-left: 1px solid ${({ theme }) => theme.borderCard};
  box-shadow: -10px 0 35px
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(0, 0, 0, 0.6)"
        : "rgba(88, 63, 230, 0.15)"};
  z-index: 1002;
  transform: ${({ $isOpen }) =>
    $isOpen ? "translateX(0)" : "translateX(100%)"};
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

export const MobileHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderCard};
  height: 58px;
  box-sizing: border-box;
`;

export const CloseBtn = styled.button`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(107, 70, 193, 0.08)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 8px;
  cursor: pointer;
  color: ${({ theme }) => theme.textMuted};
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    color: #ef4444;
    background: rgba(239, 68, 68, 0.1);
    border-color: rgba(239, 68, 68, 0.3);
  }
`;

export const MobileUserCard = styled.div`
  margin: 1.25rem 1.25rem 0.5rem;
  padding: 1rem;
  border-radius: 12px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(107, 70, 193, 0.05)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  align-items: center;
  gap: 0.85rem;
`;

export const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8a2be2 0%, #4831d4 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #ffffff;
  font-size: 1rem;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(72, 49, 212, 0.4);
`;

export const UserDetails = styled.div`
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const UserName = styled.span`
  color: ${({ theme }) => theme.text};
  font-size: 0.95rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const UserEmail = styled.span`
  color: ${({ theme }) => theme.textMuted};
  font-size: 0.8rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const MobileNavList = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1rem 0;
  flex: 1;
  gap: 0.35rem;
`;

export const MobileNavItem = styled(Link)<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1.5rem;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  border-left: 3px solid
    ${({ $active, theme }) => ($active ? theme.secondary : "transparent")};
  color: ${({ $active, theme }) =>
    $active ? theme.secondary : theme.textSecondary};
  background-color: ${({ $active, theme }) =>
    $active
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.08)"
        : "rgba(59, 132, 8, 0.08)"
      : "transparent"};

  svg {
    font-size: 1.15rem;
    color: ${({ $active, theme }) =>
      $active ? theme.secondary : theme.textMuted};
    transition: color 0.2s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.secondary};
    background-color: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.06)"
        : "rgba(59, 132, 8, 0.06)"};

    svg {
      color: ${({ theme }) => theme.secondary};
    }
  }
`;

export const MobileFooter = styled.div`
  padding: 1.25rem;
  border-top: 1px solid ${({ theme }) => theme.borderCard};
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const MobileThemeRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.25rem;
  color: ${({ theme }) => theme.textMuted};
  font-size: 0.9rem;
  font-weight: 500;
`;
