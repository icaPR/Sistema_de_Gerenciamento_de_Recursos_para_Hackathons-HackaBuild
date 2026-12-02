import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useProject } from "../../contexts/ProjectContext";
import { usePermissions } from "../../hooks/usePermissions";
import { useAuth } from "../../contexts/AuthContext";

import {
  FaBoxes,
  FaEdit,
  FaUsersCog,
  FaHandHoldingHeart,
  FaDonate,
  FaTools,
  FaArrowLeft,
  FaGlobe,
  FaLock,
  FaBars,
  FaTimes,
  FaCoins,
  FaChevronLeft,
  FaChevronRight,
  FaCompass,
  FaChartPie,
} from "react-icons/fa";

import {
  SidebarMobileBar,
  MobileProjectName,
  MobileToggleBtn,
  SidebarContainer,
  CollapseHeaderRow,
  SidebarHeaderLabel,
  CollapseToggleBtn,
  ProjectSummaryCard,
  ProjectCompactEmblem,
  ProjectName,
  ProjectStatusPill,
  NavGroup,
  NavGroupTitle,
  NavGroupDivider,
  SidebarItem,
  ItemContentLeft,
  ItemBadge,
  CollapsedBadgeDot,
  PermissionBadgeBox,
  SidebarFooter,
  BackLink,
} from "./styles";

interface ProjectSidebarProps {
  projectId?: string;
  activeTab: "materials" | "donations" | "permissions" | "edit" | "dashboard";
}

export const ProjectSidebar: React.FC<ProjectSidebarProps> = ({
  projectId: propProjectId,
  activeTab,
}) => {
  const { projectId: routeProjectId } = useParams<{ projectId: string }>();
  const currentProjectId = (propProjectId || routeProjectId || "") as string;

  const { project, materials, donations } = useProject();
  const { permissions } = usePermissions(currentProjectId);
  const { isAuthenticated } = useAuth();

  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("hackathon_sidebar_collapsed") === "true";
    } catch {
      return false;
    }
  });

  const handleToggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("hackathon_sidebar_collapsed", String(next));
      } catch {
        
      }
      return next;
    });
  };

  const canEdit = permissions?.can_edit === true;
  const canInvite = permissions?.can_invite === true;
  const canManageDonations = permissions?.can_manage_donations === true;
  const canManageMaterials = permissions?.can_manage_materials === true;
  const isPublicProject = project?.is_public === true;

  const totalMaterials = materials?.length ?? 0;
  const totalDonations = donations?.length ?? 0;

  const projectInitial = (project?.name || "P").trim().charAt(0).toUpperCase();

  return (
    <>
      {}
      <SidebarMobileBar>
        <MobileProjectName>
          {project?.name || "Carregando..."}
        </MobileProjectName>
        <MobileToggleBtn onClick={() => setIsOpenMobile((prev) => !prev)}>
          {isOpenMobile ? <FaTimes /> : <FaBars />}
          <span>{isOpenMobile ? "Fechar Menu" : "Menu do Projeto"}</span>
        </MobileToggleBtn>
      </SidebarMobileBar>

      <SidebarContainer isOpenMobile={isOpenMobile} isCollapsed={isCollapsed}>
        {}
        <CollapseHeaderRow isCollapsed={isCollapsed}>
          {!isCollapsed && (
            <SidebarHeaderLabel>
              <FaCompass color="#8a2be2" />
              <span>Navegação</span>
            </SidebarHeaderLabel>
          )}
          <CollapseToggleBtn
            type="button"
            isCollapsed={isCollapsed}
            onClick={handleToggleCollapse}
            title={isCollapsed ? "Expandir menu lateral" : "Minimizar menu lateral"}
            aria-label={isCollapsed ? "Expandir menu" : "Minimizar menu"}
          >
            {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </CollapseToggleBtn>
        </CollapseHeaderRow>

        {}
        {isCollapsed ? (
          <ProjectCompactEmblem
            isPublic={isPublicProject}
            title={`${project?.name || "Projeto"} (${
              isPublicProject ? "Público" : "Privado"
            })`}
            onClick={handleToggleCollapse}
          >
            {projectInitial}
          </ProjectCompactEmblem>
        ) : (
          <ProjectSummaryCard>
            <ProjectName title={project?.name || ""}>
              {project?.name || "Projeto Hackathon"}
            </ProjectName>
            <ProjectStatusPill isPublic={isPublicProject}>
              {isPublicProject ? (
                <>
                  <FaGlobe /> Público
                </>
              ) : (
                <>
                  <FaLock /> Privado
                </>
              )}
            </ProjectStatusPill>
          </ProjectSummaryCard>
        )}

        {/* Grupo de Navegação: Recursos & Acesso */}
        <NavGroup>
          {!isCollapsed ? (
            <NavGroupTitle>Recursos & Acesso</NavGroupTitle>
          ) : (
            <NavGroupDivider />
          )}

                    {/* Item: Dashboard */}
          <SidebarItem
            to={
              currentProjectId
                ? `/project/${currentProjectId}/dashboard`
                : `/dashboard`
            }
            active={activeTab === "dashboard"}
            isCollapsed={isCollapsed}
            onClick={() => setIsOpenMobile(false)}
            title="Dashboard"
          >
            <ItemContentLeft isCollapsed={isCollapsed}>
              <FaChartPie />
              {!isCollapsed && <span>Dashboard</span>}
            </ItemContentLeft>

            {!isCollapsed ? (
              <ItemBadge
                variant={activeTab === "dashboard" ? "accent" : "muted"}
              >
                Geral
              </ItemBadge>
            ) : (
              <CollapsedBadgeDot
                variant={activeTab === "dashboard" ? "accent" : "muted"}
              />
            )}
          </SidebarItem>

          {/* Item: Materiais */}
          <SidebarItem
            to={`/project/${currentProjectId}/materials`}
            active={activeTab === "materials"}
            isCollapsed={isCollapsed}
            onClick={() => setIsOpenMobile(false)}
            title={`Materiais (${totalMaterials})`}
          >
            <ItemContentLeft isCollapsed={isCollapsed}>
              <FaBoxes />
              {!isCollapsed && <span>Materiais</span>}
            </ItemContentLeft>

            {!isCollapsed ? (
              <ItemBadge variant={activeTab === "materials" ? "accent" : "muted"}>
                {totalMaterials}
              </ItemBadge>
            ) : totalMaterials > 0 ? (
              <CollapsedBadgeDot
                variant={activeTab === "materials" ? "accent" : "muted"}
              />
            ) : null}
          </SidebarItem>

          {/* Item: Doações & Doadores */}
          {(isPublicProject || canManageDonations) && (
            <SidebarItem
              to={`/project/${currentProjectId}/donations`}
              active={activeTab === "donations"}
              isCollapsed={isCollapsed}
              onClick={() => setIsOpenMobile(false)}
              title={
                canManageDonations
                  ? "Gerenciar Doações (Admin)"
                  : `Doações & Doadores (${totalDonations})`
              }
            >
              <ItemContentLeft isCollapsed={isCollapsed}>
                {canManageDonations ? (
                  <FaHandHoldingHeart />
                ) : (
                  <FaDonate />
                )}
                {!isCollapsed && (
                  <span>
                    {canManageDonations
                      ? "Gerenciar Doações"
                      : "Doações & Doadores"}
                  </span>
                )}
              </ItemContentLeft>

              {!isCollapsed ? (
                <ItemBadge
                  variant={
                    activeTab === "donations" || canManageDonations
                      ? "accent"
                      : "muted"
                  }
                >
                  {canManageDonations ? "Admin" : totalDonations}
                </ItemBadge>
              ) : (
                <CollapsedBadgeDot
                  variant={
                    activeTab === "donations" || canManageDonations
                      ? "accent"
                      : "muted"
                  }
                />
              )}
            </SidebarItem>
          )}
        </NavGroup>

        {/* Grupo de Gerenciamento */}
        <NavGroup>
          {!isCollapsed ? (
            <NavGroupTitle>Gerenciamento</NavGroupTitle>
          ) : (
            <NavGroupDivider />
          )}

          {/* Permissão can_edit: Editar Informações do Projeto */}
          {canEdit && (
            <SidebarItem
              to={`/project/${currentProjectId}/edit`}
              active={activeTab === "edit"}
              isCollapsed={isCollapsed}
              onClick={() => setIsOpenMobile(false)}
              title="Editar Projeto"
            >
              <ItemContentLeft isCollapsed={isCollapsed}>
                <FaEdit />
                {!isCollapsed && <span>Editar Projeto</span>}
              </ItemContentLeft>
              {!isCollapsed && (
                <ItemBadge variant={activeTab === "edit" ? "accent" : "muted"}>
                  Config
                </ItemBadge>
              )}
            </SidebarItem>
          )}

          {/* Permissão can_invite: Gerenciar membros e permissões */}
          {canInvite && (
            <SidebarItem
              to={`/project/${currentProjectId}/permissions`}
              active={activeTab === "permissions"}
              isCollapsed={isCollapsed}
              onClick={() => setIsOpenMobile(false)}
              title="Gerenciar Membros da Equipe"
            >
              <ItemContentLeft isCollapsed={isCollapsed}>
                <FaUsersCog />
                {!isCollapsed && <span>Gerenciar Membros</span>}
              </ItemContentLeft>
              {!isCollapsed && (
                <ItemBadge
                  variant={activeTab === "permissions" ? "accent" : "muted"}
                >
                  Equipe
                </ItemBadge>
              )}
            </SidebarItem>
          )}

          {/* Badges de Privilégios Ativos */}
          {canManageMaterials && (
            <PermissionBadgeBox
              color="lime"
              isCollapsed={isCollapsed}
              title="Gestor de Materiais Ativo"
            >
              <FaTools size={13} />
              {!isCollapsed && <span>Gestor de Materiais Ativo</span>}
            </PermissionBadgeBox>
          )}

          {canManageDonations && (
            <PermissionBadgeBox
              color="violet"
              isCollapsed={isCollapsed}
              title="Gestor de Doações Ativo"
            >
              <FaCoins size={13} />
              {!isCollapsed && <span>Gestor de Doações Ativo</span>}
            </PermissionBadgeBox>
          )}
        </NavGroup>

        {/* Rodapé da Sidebar */}
        <SidebarFooter>
          <BackLink
            to={isAuthenticated ? "/home" : "/"}
            isCollapsed={isCollapsed}
            title={
              isAuthenticated
                ? "Voltar aos Projetos"
                : "Voltar à Página Inicial"
            }
          >
            <FaArrowLeft size={13} />
            {!isCollapsed && (
              <span>
                {isAuthenticated ? "Voltar aos Projetos" : "Página Inicial"}
              </span>
            )}
          </BackLink>
        </SidebarFooter>
      </SidebarContainer>
    </>
  );
};

export default ProjectSidebar;
