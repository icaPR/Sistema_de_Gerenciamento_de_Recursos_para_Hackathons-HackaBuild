import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../../services/api";

import Header from "../../components/Header";
import ProjectSidebar from "../../components/ProjectSidebar";
import { LoadingPulse } from "../../components/LoadingPulse";
import { useProject } from "../../contexts/ProjectContext";
import { useAuth } from "../../contexts/AuthContext";

import {
  FaUsersCog,
  FaUserPlus,
  FaTrashAlt,
  FaEdit,
  FaHandHoldingHeart,
  FaBoxes,
  FaTimes,
  FaExclamationTriangle,
  FaUserFriends,
} from "react-icons/fa";

import {
  Container,
  MainLayout,
  Content,
  PermissionsInner,
  HeroBanner,
  HeroTopRow,
  HeroTextGroup,
  HeroBadge,
  Title,
  Text,
  InviteButton,
  UserCard,
  UserHeader,
  UserInfoGroup,
  UserAvatarBox,
  UserDetails,
  UserName,
  UserEmail,
  RemoveUserButton,
  PermissionsGrid,
  PermissionItemCard,
  PermissionInfo,
  PermissionTitle,
  PermissionDesc,
  Switch,
  Slider,
  SwitchInput,
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  CloseModalBtn,
  ModalForm,
  FormGroup,
  FormLabel,
  FormInput,
  ModalPermissionsLabel,
  ModalActions,
  PrimaryModalBtn,
  SecondaryModalBtn,
  EmptyStateContainer,
  EmptyIconBox,
  EmptyTitle,
  EmptyDescription,
  ErrorAlert,
} from "./styles";

interface Permission {
  permission_id: string;
  project_id: string;
  user_id: string;
  can_edit: boolean;
  can_invite: boolean;
  can_manage_donations: boolean;
  can_manage_materials: boolean;
  created_at?: string;
  updated_at?: string;
  email: string;
  name: string;
}

type PermissionKey = keyof Pick<
  Permission,
  "can_edit" | "can_invite" | "can_manage_donations" | "can_manage_materials"
>;

export default function ProjectPermissions() {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const { fetchProjectData } = useProject();
  const { isAuthenticated } = useAuth();

  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [newCanEdit, setNewCanEdit] = useState(false);
  const [newCanInvite, setNewCanInvite] = useState(false);
  const [newCanManageDonations, setNewCanManageDonations] = useState(false);
  const [newCanManageMaterials, setNewCanManageMaterials] = useState(true);
  const [isInviting, setIsInviting] = useState(false);

  const handleNewCanInviteChange = (checked: boolean) => {
    setNewCanInvite(checked);
    if (checked) {
      setNewCanEdit(true);
      setNewCanManageDonations(true);
      setNewCanManageMaterials(true);
    }
  };

  useEffect(() => {
    let isMounted = true;
    if (projectId) {
      fetchProjectData(projectId).then((res) => {
        if (!isMounted) return;
        if (res?.isAccessDenied) {
          navigate(isAuthenticated ? "/home" : "/login", { replace: true });
        }
      });
    }
    return () => {
      isMounted = false;
    };
  }, [projectId, fetchProjectData, navigate, isAuthenticated]);

  const fetchPermissions = async () => {
    if (!projectId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await api.get(`/permissions/${projectId}`);
      setPermissions(response.data || []);
    } catch (err: any) {
      console.error("Erro ao buscar permissões:", err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Não foi possível carregar a lista de membros e permissões."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, [projectId]);

  // Atualizar permissão de um usuário existente
  const handleToggleChange = async (
    targetUserId: string,
    key: PermissionKey
  ) => {
    const originalPermissions = [...permissions];
    const currentPermission = originalPermissions.find(
      (p) => p.user_id === targetUserId
    );

    if (!currentPermission || !projectId) return;

    const newValue = !currentPermission[key];
    const isActivatingInvite = key === "can_invite" && newValue;

    // Atualização otimista na interface: se "Pode Convidar Membros" for ativado, ativa todas as outras
    setPermissions((prev) =>
      prev.map((p) => {
        if (p.user_id !== targetUserId) return p;
        if (isActivatingInvite) {
          return {
            ...p,
            can_invite: true,
            can_edit: true,
            can_manage_donations: true,
            can_manage_materials: true,
          };
        }
        return { ...p, [key]: newValue };
      })
    );

    const payload = isActivatingInvite
      ? {
          can_edit: true,
          can_invite: true,
          can_manage_donations: true,
          can_manage_materials: true,
        }
      : {
          can_edit: key === "can_edit" ? newValue : currentPermission.can_edit,
          can_invite:
            key === "can_invite" ? newValue : currentPermission.can_invite,
          can_manage_donations:
            key === "can_manage_donations"
              ? newValue
              : currentPermission.can_manage_donations,
          can_manage_materials:
            key === "can_manage_materials"
              ? newValue
              : currentPermission.can_manage_materials,
        };

    try {
      await api.put(`/permissions/${projectId}/${targetUserId}`, payload);
    } catch (err: any) {
      console.error("Erro ao atualizar permissão:", err);
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Ocorreu um erro ao salvar a alteração de permissão."
      );
      // Reverte em caso de erro
      setPermissions(originalPermissions);
    }
  };

  // Remover usuário do projeto
  const handleRemoveUser = async (targetUserId: string, userName: string) => {
    const confirmed = window.confirm(
      `Tem certeza que deseja remover ${userName} deste projeto? O usuário perderá o acesso aos recursos privados da equipe.`
    );

    if (!confirmed || !projectId) return;

    try {
      await api.delete(`/permissions/${projectId}/${targetUserId}`);
      setPermissions((prev) => prev.filter((p) => p.user_id !== targetUserId));
      alert("Usuário removido da equipe com sucesso!");
    } catch (err: any) {
      console.error("Erro ao remover usuário:", err);
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Não foi possível remover o usuário do projeto."
      );
    }
  };

  // Convidar / Adicionar novo usuário ao projeto
  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inviteEmail.trim()) {
      alert("Por favor, informe o e-mail do usuário que deseja adicionar.");
      return;
    }

    if (!projectId) return;

    setIsInviting(true);

    try {
      await api.post(`/permissions/${projectId}`, {
        email: inviteEmail.trim(),
        permissions: {
          can_edit: newCanEdit,
          can_invite: newCanInvite,
          can_manage_donations: newCanManageDonations,
          can_manage_materials: newCanManageMaterials,
        },
      });

      alert("Usuário adicionado ao projeto com sucesso!");

      // Limpar formulário e fechar modal
      setInviteEmail("");
      setNewCanEdit(false);
      setNewCanInvite(false);
      setNewCanManageDonations(false);
      setNewCanManageMaterials(true);
      setIsInviteModalOpen(false);

      // Recarrega a lista
      fetchPermissions();
    } catch (err: any) {
      console.error("Erro ao adicionar usuário:", err);
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Não foi possível adicionar o usuário. Verifique se o e-mail está cadastrado na plataforma."
      );
    } finally {
      setIsInviting(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return <LoadingPulse />;
    }

    if (error) {
      return (
        <ErrorAlert>
          <FaExclamationTriangle />
          <span>{error}</span>
        </ErrorAlert>
      );
    }

    if (permissions.length === 0) {
      return (
        <EmptyStateContainer>
          <EmptyIconBox>
            <FaUserFriends />
          </EmptyIconBox>
          <EmptyTitle>Nenhum membro adicional na equipe</EmptyTitle>
          <EmptyDescription>
            Você ainda não adicionou colaboradores a este projeto. Convide desenvolvedores,
            mentores ou organizadores para colaborarem no seu hackathon!
          </EmptyDescription>
          <InviteButton onClick={() => setIsInviteModalOpen(true)}>
            <FaUserPlus /> Convidar Primeiro Membro
          </InviteButton>
        </EmptyStateContainer>
      );
    }

    return permissions.map((perm) => {
      const initials = perm.name
        ? perm.name
            .trim()
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()
        : "U";

      return (
        <UserCard key={perm.permission_id}>
          <UserHeader>
            <UserInfoGroup>
              <UserAvatarBox>{initials}</UserAvatarBox>
              <UserDetails>
                <UserName>{perm.name || "Usuário"}</UserName>
                <UserEmail>{perm.email}</UserEmail>
              </UserDetails>
            </UserInfoGroup>

            <RemoveUserButton
              onClick={() =>
                handleRemoveUser(perm.user_id, perm.name || perm.email)
              }
              title="Remover usuário do projeto"
            >
              <FaTrashAlt size={12} /> Remover da Equipe
            </RemoveUserButton>
          </UserHeader>

          <PermissionsGrid>
            {/* Toggle: Pode Editar */}
            <PermissionItemCard>
              <PermissionInfo>
                <PermissionTitle>
                  <FaEdit /> Pode Editar Projeto
                </PermissionTitle>
                <PermissionDesc>
                  Permite editar o nome, descrição e visibilidade pública do projeto
                </PermissionDesc>
              </PermissionInfo>
              <Switch>
                <SwitchInput
                  type="checkbox"
                  checked={perm.can_edit}
                  onChange={() =>
                    handleToggleChange(perm.user_id, "can_edit")
                  }
                />
                <Slider />
              </Switch>
            </PermissionItemCard>

            {/* Toggle: Pode Convidar */}
            <PermissionItemCard>
              <PermissionInfo>
                <PermissionTitle>
                  <FaUserPlus /> Pode Convidar Membros
                </PermissionTitle>
                <PermissionDesc>
                  Permite adicionar novos colaboradores e gerenciar permissões da equipe
                </PermissionDesc>
              </PermissionInfo>
              <Switch>
                <SwitchInput
                  type="checkbox"
                  checked={perm.can_invite}
                  onChange={() =>
                    handleToggleChange(perm.user_id, "can_invite")
                  }
                />
                <Slider />
              </Switch>
            </PermissionItemCard>

            {/* Toggle: Gerenciar Doações */}
            <PermissionItemCard>
              <PermissionInfo>
                <PermissionTitle>
                  <FaHandHoldingHeart /> Gerenciar Doações
                </PermissionTitle>
                <PermissionDesc>
                  Permite registrar, editar e excluir apoios financeiros e doações
                </PermissionDesc>
              </PermissionInfo>
              <Switch>
                <SwitchInput
                  type="checkbox"
                  checked={perm.can_manage_donations}
                  onChange={() =>
                    handleToggleChange(perm.user_id, "can_manage_donations")
                  }
                />
                <Slider />
              </Switch>
            </PermissionItemCard>

            {/* Toggle: Gerenciar Materiais */}
            <PermissionItemCard>
              <PermissionInfo>
                <PermissionTitle>
                  <FaBoxes /> Gerenciar Materiais
                </PermissionTitle>
                <PermissionDesc>
                  Permite adicionar, editar preços, quantidades e status dos materiais
                </PermissionDesc>
              </PermissionInfo>
              <Switch>
                <SwitchInput
                  type="checkbox"
                  checked={perm.can_manage_materials}
                  onChange={() =>
                    handleToggleChange(perm.user_id, "can_manage_materials")
                  }
                />
                <Slider />
              </Switch>
            </PermissionItemCard>
          </PermissionsGrid>
        </UserCard>
      );
    });
  };

  return (
    <Container>
      <Header />
      <MainLayout>
        {/* Menu Lateral Fixo Compartilhado */}
        <ProjectSidebar projectId={projectId} activeTab="permissions" />

        <Content>
          <PermissionsInner>
            {/* Banner Hero Superior */}
            <HeroBanner>
              <HeroTopRow>
                <HeroTextGroup>
                  <HeroBadge>
                    <FaUsersCog /> Controle de Equipe & Acesso
                  </HeroBadge>
                  <Title>
                    Membros e <span className="highlight">Permissões</span>
                  </Title>
                  <Text>
                    Gerencie os privilégios dos membros colaboradores, adicione novos integrantes
                    por e-mail e defina com precisão o que cada um pode acessar no hackathon.
                  </Text>
                </HeroTextGroup>

                <InviteButton onClick={() => setIsInviteModalOpen(true)}>
                  <FaUserPlus size={14} /> Adicionar Novo Usuário
                </InviteButton>
              </HeroTopRow>
            </HeroBanner>

            {/* Lista de Usuários e Permissões */}
            {renderContent()}
          </PermissionsInner>
        </Content>
      </MainLayout>

      {/* =========================================================
          MODAL DE ADICIONAR / CONVIDAR NOVO USUÁRIO
          ========================================================= */}
      {isInviteModalOpen && (
        <ModalOverlay onClick={() => setIsInviteModalOpen(false)}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>
                <FaUserPlus /> Adicionar Membro ao Projeto
              </h3>
              <CloseModalBtn onClick={() => setIsInviteModalOpen(false)}>
                <FaTimes />
              </CloseModalBtn>
            </ModalHeader>

            <ModalForm onSubmit={handleInviteUser}>
              <FormGroup>
                <FormLabel>E-mail do Usuário *</FormLabel>
                <FormInput
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="exemplo@email.com"
                  required
                />
                <span style={{ fontSize: "0.775rem", color: "#94a3b8" }}>
                  O usuário deve possuir uma conta cadastrada no Hacka Build.
                </span>
              </FormGroup>

              <ModalPermissionsLabel>
                Permissões Iniciais Concedidas:
              </ModalPermissionsLabel>

              <PermissionsGrid>
                {/* Permissão: Pode Editar */}
                <PermissionItemCard>
                  <PermissionInfo>
                    <PermissionTitle style={{ fontSize: "0.85rem" }}>
                      <FaEdit /> Pode Editar
                    </PermissionTitle>
                    <PermissionDesc>Editar dados do projeto</PermissionDesc>
                  </PermissionInfo>
                  <Switch>
                    <SwitchInput
                      type="checkbox"
                      checked={newCanEdit}
                      onChange={(e) => setNewCanEdit(e.target.checked)}
                    />
                    <Slider />
                  </Switch>
                </PermissionItemCard>

                {/* Permissão: Pode Convidar */}
                <PermissionItemCard>
                  <PermissionInfo>
                    <PermissionTitle style={{ fontSize: "0.85rem" }}>
                      <FaUserPlus /> Pode Convidar
                    </PermissionTitle>
                    <PermissionDesc>Gerenciar membros</PermissionDesc>
                  </PermissionInfo>
                  <Switch>
                    <SwitchInput
                      type="checkbox"
                      checked={newCanInvite}
                      onChange={(e) =>
                        handleNewCanInviteChange(e.target.checked)
                      }
                    />
                    <Slider />
                  </Switch>
                </PermissionItemCard>

                {/* Permissão: Gerenciar Doações */}
                <PermissionItemCard>
                  <PermissionInfo>
                    <PermissionTitle style={{ fontSize: "0.85rem" }}>
                      <FaHandHoldingHeart /> Doações
                    </PermissionTitle>
                    <PermissionDesc>Gerenciar doações</PermissionDesc>
                  </PermissionInfo>
                  <Switch>
                    <SwitchInput
                      type="checkbox"
                      checked={newCanManageDonations}
                      onChange={(e) =>
                        setNewCanManageDonations(e.target.checked)
                      }
                    />
                    <Slider />
                  </Switch>
                </PermissionItemCard>

                {/* Permissão: Gerenciar Materiais */}
                <PermissionItemCard>
                  <PermissionInfo>
                    <PermissionTitle style={{ fontSize: "0.85rem" }}>
                      <FaBoxes /> Materiais
                    </PermissionTitle>
                    <PermissionDesc>Gerenciar catálogo</PermissionDesc>
                  </PermissionInfo>
                  <Switch>
                    <SwitchInput
                      type="checkbox"
                      checked={newCanManageMaterials}
                      onChange={(e) =>
                        setNewCanManageMaterials(e.target.checked)
                      }
                    />
                    <Slider />
                  </Switch>
                </PermissionItemCard>
              </PermissionsGrid>

              <ModalActions>
                <SecondaryModalBtn
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                >
                  Cancelar
                </SecondaryModalBtn>

                <PrimaryModalBtn type="submit" disabled={isInviting}>
                  <FaUserPlus />
                  {isInviting ? "Adicionando..." : "Adicionar à Equipe"}
                </PrimaryModalBtn>
              </ModalActions>
            </ModalForm>
          </ModalContainer>
        </ModalOverlay>
      )}
    </Container>
  );
}
