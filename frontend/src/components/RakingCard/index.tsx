import {
  RankingCardContainer,
  RankingHeader,
  RankingIcon,
  PlaceBadge,
  SponsorLogo,
  DonorAvatar,
  RankingDetails,
  SponsorInfo,
  SponsorName,
  SponsorDescription,
  ContributionCount,
  SponsorAmount,
  AmountGroup,
  AmountLabel,
  AmountValue,
  PercentagePill,
  VisitLink,
} from "./styles";
import { GiPodiumWinner, GiPodiumSecond, GiPodiumThird } from "react-icons/gi";
import { FaHandHoldingHeart } from "react-icons/fa";

export type RankingCardProps = {
  place: number;
  name: string;
  description?: string;
  amount: number;
  logo?: string;
  link?: string;
  donationsCount?: number;
  percentageOfTotal?: number;
};

export function RankingCard({
  place,
  name,
  description,
  amount,
  logo,
  link,
  donationsCount,
  percentageOfTotal,
}: RankingCardProps) {
  const rankingIconMap: Record<number, React.ReactNode> = {
    1: <GiPodiumWinner />,
    2: <GiPodiumSecond />,
    3: <GiPodiumThird />,
  };

  const placeLabels: Record<number, string> = {
    1: "1º Lugar - Ouro",
    2: "2º Lugar - Prata",
    3: "3º Lugar - Bronze",
  };

  const initials = (name || "D")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const formattedAmount = (amount || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <RankingCardContainer place={place}>
      <RankingHeader>
        {logo ? (
          <SponsorLogo src={logo} alt={`Logo de ${name}`} />
        ) : (
          <DonorAvatar place={place}>{initials}</DonorAvatar>
        )}

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.35rem" }}>
          <PlaceBadge place={place}>{placeLabels[place] || `${place}º Lugar`}</PlaceBadge>
          <RankingIcon place={place}>
            {rankingIconMap[place] || <GiPodiumThird />}
          </RankingIcon>
        </div>
      </RankingHeader>

      <RankingDetails>
        <SponsorInfo>
          <SponsorName title={name}>{name}</SponsorName>
          {description && <SponsorDescription>{description}</SponsorDescription>}
          {typeof donationsCount === "number" && (
            <ContributionCount>
              <FaHandHoldingHeart size={12} color="#ccf381" />
              {donationsCount} {donationsCount === 1 ? "doação registrada" : "doações registradas"}
            </ContributionCount>
          )}
        </SponsorInfo>

        <SponsorAmount>
          <AmountGroup>
            <AmountLabel>Total Doado</AmountLabel>
            <AmountValue>{formattedAmount}</AmountValue>
          </AmountGroup>

          {typeof percentageOfTotal === "number" && (
            <PercentagePill>
              {percentageOfTotal.toFixed(1)}% do total
            </PercentagePill>
          )}

          {link && (
            <VisitLink href={link} target="_blank" rel="noopener noreferrer">
              Visitar ↗
            </VisitLink>
          )}
        </SponsorAmount>
      </RankingDetails>
    </RankingCardContainer>
  );
}

export default RankingCard;
