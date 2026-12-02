import styled from "styled-components";
import { Link } from "react-router-dom";

export const SidebarMobileBar = styled.div`
  display: none;

  @media (max-width: 960px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.85rem 1.25rem;
    background: ${({ theme }) => theme.headerBackground};
    border-bottom: 1px solid ${({ theme }) => theme.borderCard};
    position: sticky;
    top: 58px;
    z-index: 100;
  }
`;

export const MobileProjectName = styled.span`
  font-weight: 700;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text};
  max-width: 60%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const MobileToggleBtn = styled.button`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.06)"
      : "rgba(107, 70, 193, 0.08)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.text};
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.2)"
        : "rgba(107, 70, 193, 0.16)"};
  }
`;

export const SidebarContainer = styled.aside<{
  isOpenMobile?: boolean;
  isCollapsed?: boolean;
}>`
  width: ${({ isCollapsed }) => (isCollapsed ? "76px" : "290px")};
  flex-shrink: 0;
  background: ${({ theme }) => theme.sidebarBackground};
  border-right: 1px solid ${({ theme }) => theme.borderCard};
  padding: ${({ isCollapsed }) =>
    isCollapsed ? "1.5rem 0.6rem" : "1.75rem 1.25rem"};
  display: flex;
  flex-direction: column;
  gap: ${({ isCollapsed }) => (isCollapsed ? "1.25rem" : "1.5rem")};
  box-sizing: border-box;
  backdrop-filter: blur(12px);
  transition:
    width 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    padding 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.25s ease,
    border-color 0.25s ease;
  overflow-x: hidden;

  @media (max-width: 960px) {
    width: 100%;
    padding: 1.5rem 1.25rem;
    display: ${({ isOpenMobile }) => (isOpenMobile ? "flex" : "none")};
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.borderCard};
  }
`;

export const CollapseHeaderRow = styled.div<{ isCollapsed?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ isCollapsed }) =>
    isCollapsed ? "center" : "space-between"};
  width: 100%;
  padding-bottom: 0.15rem;
`;

export const SidebarHeaderLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.textMuted};
  display: flex;
  align-items: center;
  gap: 0.45rem;
`;

export const CollapseToggleBtn = styled.button<{ isCollapsed?: boolean }>`
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(107, 70, 193, 0.06)"};
  border: 1px solid ${({ theme }) => theme.borderCard};
  color: ${({ theme }) => theme.textSecondary};
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.85rem;

  &:hover {
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.25)"
        : "rgba(107, 70, 193, 0.15)"};
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) =>
      theme.mode === "dark" ? "#ffffff" : theme.primary};
    transform: scale(1.05);
  }
`;

export const ProjectSummaryCard = styled.div`
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderCard};
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  position: relative;
  overflow: hidden;
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 4px 15px rgba(0, 0, 0, 0.3)"
      : "0 4px 15px rgba(88, 63, 230, 0.06)"};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.primary} 0%,
      ${({ theme }) => theme.secondary} 100%
    );
  }
`;

export const ProjectCompactEmblem = styled.div<{ isPublic?: boolean }>`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(
    135deg,
    rgba(138, 43, 226, 0.25) 0%,
    rgba(79, 70, 229, 0.35) 100%
  );
  border: 1px solid rgba(138, 43, 226, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.15rem;
  color: #ffffff;
  position: relative;
  margin: 0 auto;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.secondary};
    box-shadow: 0 0 12px rgba(138, 43, 226, 0.35);
    transform: translateY(-1px);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    right: -2px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ isPublic, theme }) =>
      isPublic ? theme.secondary : theme.primary};
    border: 2px solid ${({ theme }) => theme.background};
  }
`;

export const ProjectName = styled.h2`
  font-size: 1.15rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  margin: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const ProjectStatusPill = styled.span<{ isPublic?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 700;
  width: fit-content;
  background: ${({ isPublic, theme }) =>
    isPublic
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.15)"
        : "rgba(59, 132, 8, 0.1)"
      : theme.mode === "dark"
      ? "rgba(138, 43, 226, 0.15)"
      : "rgba(88, 63, 230, 0.1)"};
  color: ${({ isPublic, theme }) =>
    isPublic ? theme.secondary : theme.primary};
  border: 1px solid
    ${({ isPublic, theme }) =>
      isPublic ? theme.secondary : theme.borderCard};
`;

export const NavGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 100%;
`;

export const NavGroupTitle = styled.span`
  font-size: 0.725rem;
  font-weight: 700;
  color: ${({ theme }) => theme.textMuted};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  padding-left: 0.5rem;
`;

export const NavGroupDivider = styled.div`
  width: 28px;
  height: 1px;
  background: ${({ theme }) => theme.borderMuted};
  margin: 0.4rem auto;
`;

export const SidebarItem = styled(Link)<{
  active?: boolean;
  isCollapsed?: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: ${({ isCollapsed }) =>
    isCollapsed ? "center" : "space-between"};
  padding: ${({ isCollapsed }) => (isCollapsed ? "0.8rem 0" : "0.8rem 1rem")};
  width: 100%;
  border-radius: 12px;
  text-decoration: none;
  font-size: 0.925rem;
  font-weight: 600;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-sizing: border-box;
  position: relative;

  ${({ active, theme }) =>
    active
      ? `
    background: ${
      theme.mode === "dark"
        ? "rgba(72, 49, 212, 0.3)"
        : "rgba(88, 63, 230, 0.12)"
    };
    border: 1px solid ${
      theme.mode === "dark" ? "rgba(138, 43, 226, 0.45)" : theme.primary
    };
    color: ${theme.mode === "dark" ? "#ffffff" : theme.primary};
    box-shadow: 0 4px 15px ${
      theme.mode === "dark"
        ? "rgba(72, 49, 212, 0.25)"
        : "rgba(88, 63, 230, 0.15)"
    };
  `
      : `
    background: transparent;
    border: 1px solid transparent;
    color: ${theme.textSecondary};
    &:hover {
      background: ${
        theme.mode === "dark"
          ? "rgba(255, 255, 255, 0.05)"
          : "rgba(107, 70, 193, 0.06)"
      };
      border-color: ${theme.borderCard};
      color: ${theme.text};
      transform: translateX(2px);
    }
  `}
`;

export const ItemContentLeft = styled.div<{ isCollapsed?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ isCollapsed }) =>
    isCollapsed ? "center" : "flex-start"};
  gap: 0.75rem;

  svg {
    font-size: 1.2rem;
    color: ${({ theme }) => theme.primary};
    flex-shrink: 0;
  }
`;

export const ItemBadge = styled.span<{ variant?: "accent" | "muted" }>`
  font-size: 0.725rem;
  font-weight: 700;
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  background: ${({ variant, theme }) =>
    variant === "accent"
      ? theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.15)"
        : "rgba(59, 132, 8, 0.1)"
      : theme.mode === "dark"
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(107, 70, 193, 0.06)"};
  color: ${({ variant, theme }) =>
    variant === "accent" ? theme.secondary : theme.textMuted};
  border: 1px solid
    ${({ variant, theme }) =>
      variant === "accent" ? theme.secondary : theme.borderCard};
`;

export const CollapsedBadgeDot = styled.span<{ variant?: "accent" | "muted" }>`
  position: absolute;
  top: 6px;
  right: 6px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ variant, theme }) =>
    variant === "accent" ? theme.secondary : theme.primary};
  box-shadow: 0 0 6px
    ${({ variant, theme }) =>
      variant === "accent" ? theme.secondary : theme.primary};
`;

export const PermissionBadgeBox = styled.div<{
  color?: "lime" | "violet";
  isCollapsed?: boolean;
}>`
  padding: ${({ isCollapsed }) =>
    isCollapsed ? "0.65rem 0" : "0.65rem 0.9rem"};
  border-radius: 12px;
  background: ${({ color, theme }) =>
    color === "violet"
      ? theme.mode === "dark"
        ? "rgba(138, 43, 226, 0.08)"
        : "rgba(88, 63, 230, 0.06)"
      : theme.mode === "dark"
      ? "rgba(204, 243, 129, 0.06)"
      : "rgba(59, 132, 8, 0.06)"};
  border: 1px dashed
    ${({ color, theme }) =>
      color === "violet"
        ? theme.mode === "dark"
          ? "rgba(138, 43, 226, 0.35)"
          : "rgba(88, 63, 230, 0.3)"
        : theme.mode === "dark"
        ? "rgba(204, 243, 129, 0.3)"
        : "rgba(59, 132, 8, 0.3)"};
  display: flex;
  align-items: center;
  justify-content: ${({ isCollapsed }) =>
    isCollapsed ? "center" : "flex-start"};
  gap: 0.6rem;
  font-size: 0.8rem;
  color: ${({ color, theme }) =>
    color === "violet" ? theme.primary : theme.secondary};
  font-weight: 600;
  margin-top: 0.35rem;
  width: 100%;
  box-sizing: border-box;
`;

export const SidebarFooter = styled.div`
  padding-top: 1.25rem;
  border-top: 1px solid ${({ theme }) => theme.borderMuted};
  width: 100%;
`;

export const BackLink = styled(Link)<{ isCollapsed?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ isCollapsed }) =>
    isCollapsed ? "center" : "flex-start"};
  gap: 0.6rem;
  color: ${({ theme }) => theme.textMuted};
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  padding: ${({ isCollapsed }) => (isCollapsed ? "0.6rem 0" : "0.5rem")};
  border-radius: 10px;
  width: 100%;
  box-sizing: border-box;

  &:hover {
    color: ${({ theme }) => theme.text};
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(255, 255, 255, 0.04)"
        : "rgba(107, 70, 193, 0.06)"};
    transform: ${({ isCollapsed }) =>
      isCollapsed ? "scale(1.08)" : "translateX(-3px)"};
  }
`;
