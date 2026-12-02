import styled from "styled-components";

type PodiumStyle = {
  bg: string;
  border: string;
  glow: string;
  iconColor: string;
  badgeBg: string;
  badgeColor: string;
  badgeBorder: string;
};

const getPodiumTheme = (place: number = 1, isLight: boolean = false): PodiumStyle => {
  if (place === 1) {
    return {
      bg: isLight
        ? "linear-gradient(135deg, rgba(255, 215, 0, 0.22) 0%, #ffffff 70%)"
        : "linear-gradient(135deg, rgba(255, 215, 0, 0.15) 0%, rgba(24, 16, 69, 0.95) 70%)",
      border: isLight ? "rgba(217, 119, 6, 0.45)" : "rgba(255, 215, 0, 0.6)",
      glow: isLight
        ? "0 10px 25px -5px rgba(217, 119, 6, 0.15)"
        : "0 12px 30px -5px rgba(255, 215, 0, 0.25)",
      iconColor: isLight ? "#d97706" : "#FFD700",
      badgeBg: isLight ? "rgba(217, 119, 6, 0.12)" : "rgba(255, 215, 0, 0.2)",
      badgeColor: isLight ? "#b45309" : "#FFD700",
      badgeBorder: isLight ? "rgba(217, 119, 6, 0.35)" : "rgba(255, 215, 0, 0.4)",
    };
  }
  if (place === 2) {
    return {
      bg: isLight
        ? "linear-gradient(135deg, rgba(148, 163, 184, 0.22) 0%, #ffffff 70%)"
        : "linear-gradient(135deg, rgba(192, 192, 192, 0.15) 0%, rgba(24, 16, 69, 0.95) 70%)",
      border: isLight ? "rgba(100, 116, 139, 0.45)" : "rgba(226, 232, 240, 0.5)",
      glow: isLight
        ? "0 10px 25px -5px rgba(100, 116, 139, 0.12)"
        : "0 12px 30px -5px rgba(226, 232, 240, 0.2)",
      iconColor: isLight ? "#64748b" : "#E2E8F0",
      badgeBg: isLight ? "rgba(100, 116, 139, 0.12)" : "rgba(226, 232, 240, 0.2)",
      badgeColor: isLight ? "#475569" : "#E2E8F0",
      badgeBorder: isLight ? "rgba(100, 116, 139, 0.35)" : "rgba(226, 232, 240, 0.4)",
    };
  }
  return {
    bg: isLight
      ? "linear-gradient(135deg, rgba(205, 127, 50, 0.2) 0%, #ffffff 70%)"
      : "linear-gradient(135deg, rgba(205, 127, 50, 0.15) 0%, rgba(24, 16, 69, 0.95) 70%)",
    border: isLight ? "rgba(180, 83, 9, 0.45)" : "rgba(205, 127, 50, 0.6)",
    glow: isLight
      ? "0 10px 25px -5px rgba(180, 83, 9, 0.12)"
      : "0 12px 30px -5px rgba(205, 127, 50, 0.2)",
    iconColor: isLight ? "#b45309" : "#CD7F32",
    badgeBg: isLight ? "rgba(180, 83, 9, 0.12)" : "rgba(205, 127, 50, 0.2)",
    badgeColor: isLight ? "#92400e" : "#E6A15C",
    badgeBorder: isLight ? "rgba(180, 83, 9, 0.35)" : "rgba(205, 127, 50, 0.4)",
  };
};

export const RankingCardContainer = styled.div<{ place?: 1 | 2 | 3 | number }>`
  background: ${({ place, theme }) =>
    getPodiumTheme(place || 1, theme.mode === "light").bg};
  border: 1px solid
    ${({ place, theme }) =>
      getPodiumTheme(place || 1, theme.mode === "light").border};
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: ${({ place, theme }) =>
    getPodiumTheme(place || 1, theme.mode === "light").glow};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(12px);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${({ place, theme }) =>
      getPodiumTheme(place || 1, theme.mode === "light").border};
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.25),
      ${({ place, theme }) =>
        getPodiumTheme(place || 1, theme.mode === "light").glow};
  }
`;

export const RankingHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 1.25rem;
`;

export const RankingIcon = styled.span<{ place?: number }>`
  font-size: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));

  svg {
    fill: ${({ place, theme }) =>
      getPodiumTheme(place || 1, theme.mode === "light").iconColor};
  }
`;

export const PlaceBadge = styled.div<{ place?: number }>`
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  background: ${({ place, theme }) =>
    getPodiumTheme(place || 1, theme.mode === "light").badgeBg};
  color: ${({ place, theme }) =>
    getPodiumTheme(place || 1, theme.mode === "light").badgeColor};
  border: 1px solid
    ${({ place, theme }) =>
      getPodiumTheme(place || 1, theme.mode === "light").badgeBorder};
`;

export const SponsorLogo = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 14px;
  object-fit: cover;
  border: 2px solid ${({ theme }) => theme.borderMuted};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

export const DonorAvatar = styled.div<{ place?: number }>`
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  background: ${({ place }) =>
    place === 1
      ? "linear-gradient(135deg, #FFD700 0%, #B8860B 100%)"
      : place === 2
      ? "linear-gradient(135deg, #E2E8F0 0%, #718096 100%)"
      : "linear-gradient(135deg, #CD7F32 0%, #8B4513 100%)"};
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
`;

export const RankingDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex-grow: 1;
`;

export const SponsorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const SponsorName = styled.h3`
  font-size: 1.25rem;
  font-weight: 800;
  margin: 0;
  color: ${({ theme }) => theme.text};
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const SponsorDescription = styled.p`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.textMuted};
  margin: 0;
  line-height: 1.4;
`;

export const ContributionCount = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textSecondary};
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
`;

export const SponsorAmount = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid ${({ theme }) => theme.borderMuted};
`;

export const AmountGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

export const AmountLabel = styled.span`
  font-size: 0.7rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const AmountValue = styled.span`
  font-size: 1.45rem;
  font-weight: 800;
  color: ${({ theme }) =>
    theme.mode === "light" ? theme.secondary : "#ccf381"};
  line-height: 1.1;
  text-shadow: 0 0 15px
    ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(59, 132, 8, 0.15)"
        : "rgba(204, 243, 129, 0.2)"};
`;

export const PercentagePill = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) =>
    theme.mode === "light"
      ? "rgba(88, 63, 230, 0.09)"
      : "rgba(138, 43, 226, 0.15)"};
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(88, 63, 230, 0.25)"
        : "rgba(138, 43, 226, 0.3)"};
  padding: 0.25rem 0.55rem;
  border-radius: 8px;
`;

export const VisitLink = styled.a`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.primary};
  text-decoration: none;
  font-weight: 700;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.secondary};
    text-decoration: underline;
  }
`;
