import React, { useState } from "react";
import { useTheme } from "styled-components";
import { CardGrid } from "../CardGrid";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import {
  SectionContainer,
  SectionHeader,
  TitleWrapper,
  TitleRow,
  HeaderIconBox,
  SectionHeading,
  SectionSubheading,
  CountBadge,
  HeaderActions,
  SeeMoreWrapper,
  SeeMoreButton,
  StatusWrapper,
  LoadingText,
  EmptyStateContainer,
  EmptyIconBox,
  EmptyTitle,
  EmptyDescription,
  ErrorContainer,
  ErrorIconBox,
  ErrorTitle,
  ErrorMessage,
} from "./styles";
import { PulseLoader } from "react-spinners";
import {
  FaFolderOpen,
  FaExclamationTriangle,
  FaChevronDown,
  FaProjectDiagram,
} from "react-icons/fa";

type Project = {
  project_id: string;
  name: string;
  description: string;
  is_public: boolean;
};

type ProjectSectionProps = {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  projects: Project[];
  loading: boolean;
  error: string | null;
  emptyMessage: string;
  actionComponent?: React.ReactNode;
  showPrivateBadge?: boolean;
};

export function ProjectSection({
  title,
  subtitle,
  icon,
  projects,
  loading,
  error,
  emptyMessage,
  actionComponent,
  showPrivateBadge = false,
}: ProjectSectionProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const theme = useTheme();

  const INITIAL_COUNT = isMobile ? 3 : 6;
  const INCREMENT_COUNT = isMobile ? 3 : 6;

  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const handleSeeMore = () => {
    setVisibleCount((prevCount) => prevCount + INCREMENT_COUNT);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <StatusWrapper>
          <PulseLoader
            color={theme.primary || "#583fe6"}
            loading={true}
            size={14}
            aria-label="Carregando projetos"
            data-testid="loader"
          />
          <LoadingText>Buscando projetos sincronizados...</LoadingText>
        </StatusWrapper>
      );
    }

    if (error) {
      return (
        <ErrorContainer>
          <ErrorIconBox>
            <FaExclamationTriangle />
          </ErrorIconBox>
          <ErrorTitle>Não foi possível carregar os projetos</ErrorTitle>
          <ErrorMessage>{error}</ErrorMessage>
        </ErrorContainer>
      );
    }

    if (!projects || projects.length === 0) {
      return (
        <EmptyStateContainer>
          <EmptyIconBox>
            <FaFolderOpen />
          </EmptyIconBox>
          <EmptyTitle>Nenhum projeto encontrado</EmptyTitle>
          <EmptyDescription>{emptyMessage}</EmptyDescription>
          {actionComponent && <div>{actionComponent}</div>}
        </EmptyStateContainer>
      );
    }

    const visibleProjects = projects.slice(0, visibleCount);
    const remainingCount = projects.length - visibleCount;

    return (
      <>
        <CardGrid cards={visibleProjects} showPrivateBadge={showPrivateBadge} />
        {visibleCount < projects.length && (
          <SeeMoreWrapper>
            <SeeMoreButton onClick={handleSeeMore}>
              Ver mais projetos
              <span className="count-chip">+{remainingCount}</span>
              <FaChevronDown size={12} />
            </SeeMoreButton>
          </SeeMoreWrapper>
        )}
      </>
    );
  };

  return (
    <SectionContainer>
      <SectionHeader>
        <TitleWrapper>
          <TitleRow>
            <HeaderIconBox>
              {icon || <FaProjectDiagram />}
            </HeaderIconBox>
            <SectionHeading>{title}</SectionHeading>
            {!loading && !error && projects && projects.length > 0 && (
              <CountBadge>
                <span className="dot" />
                {projects.length} {projects.length === 1 ? "projeto" : "projetos"}
              </CountBadge>
            )}
          </TitleRow>
          {subtitle && <SectionSubheading>{subtitle}</SectionSubheading>}
        </TitleWrapper>

        {actionComponent && (
          <HeaderActions>{actionComponent}</HeaderActions>
        )}
      </SectionHeader>

      {renderContent()}
    </SectionContainer>
  );
}
