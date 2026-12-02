import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import { useAuth, type User } from "../../contexts/AuthContext";

import Header from "../../components/Header";
import { Input } from "../../components/Input/Input";

import {
  FaUserCog,
  FaUserEdit,
  FaEnvelope,
  FaIdBadge,
  FaLock,
  FaTrashAlt,
  FaExclamationTriangle,
  FaSave,
  FaTimes,
  FaEdit,
  FaShieldAlt,
} from "react-icons/fa";

import {
  Container,
  Content,
  ProfileInner,
  HeroBanner,
  HeroBadge,
  UserSummary,
  AvatarBox,
  UserInfo,
  Title,
  Text,
  BadgesRow,
  InfoChip,
  CardSection,
  CardHeader,
  CardTitleGroup,
  CardTitle,
  CardSubtitle,
  StatusTag,
  FormGrid,
  FormGridFull,
  CheckboxToggleBox,
  Button,
  ButtonGroup,
  DangerZone,
  DangerHeader,
  DangerText,
} from "./styles";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();

  const [userData, setUserData] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setUserData(user);
    }
  }, [user]);

  const userInitials = userData?.name
    ? userData.name
        .trim()
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "US";

  const handleSave = async () => {
    if (!userData?.name?.trim()) {
      alert("O nome de usuário não pode ficar em branco.");
      return;
    }

    if (isChangingPassword) {
      if (!oldPassword) {
        alert("Por favor, digite sua senha atual para alterar a senha.");
        return;
      }
      if (!newPassword || newPassword.length < 6) {
        alert("A nova senha deve ter no mínimo 6 caracteres.");
        return;
      }
      if (newPassword !== confirmPassword) {
        alert("A nova senha e a confirmação de senha não coincidem.");
        return;
      }
    }

    const updateData: {
      name: string;
      oldPassword?: string;
      newPassword?: string;
    } = {
      name: userData.name.trim(),
    };

    if (isChangingPassword) {
      updateData.oldPassword = oldPassword;
      updateData.newPassword = newPassword;
    }

    setLoading(true);

    try {
      const response = await api.put("/auth/update", updateData);

      console.log("Dados salvos com sucesso!", response.data);
      alert("Perfil atualizado com sucesso!");

      if (response.data?.user) {
        setUserData(response.data.user);
        updateUser({ name: response.data.user.name });
      }

      setIsEditing(false);
      setIsChangingPassword(false);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        console.error("Erro ao salvar os dados:", error.response.data);
        alert(
          `Ocorreu um erro: ${
            error.response.data.error ||
            error.response.data.message ||
            "Erro desconhecido."
          }`,
        );
      } else {
        console.error("Erro inesperado:", error);
        alert("Ocorreu um erro inesperado ao atualizar o perfil.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setUserData(user);
    setIsEditing(false);
    setIsChangingPassword(false);
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Tem certeza absoluta de que deseja excluir permanentemente sua conta? Todos os seus dados e projetos serão removidos e esta ação não poderá ser revertida.",
    );

    if (!confirmed) return;

    setLoading(true);

    try {
      const response = await api.delete("/auth/delete");

      alert(response.data.message || "Conta e dados excluídos com sucesso.");
      await logout();
      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          alert(
            `Erro ao excluir a conta: ${error.response.data.error || "Erro no servidor"}`,
          );
        } else {
          alert("Erro de rede. Verifique sua conexão com a internet.");
        }
      } else {
        alert("Ocorreu um erro inesperado ao excluir a conta.");
      }
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Header />
      <Content>
        <ProfileInner>
          {/* =========================================================
              HERO / RESUMO DO PERFIL DO USUÁRIO
              ========================================================= */}
          <HeroBanner>
            <HeroBadge>
              <FaUserCog /> Configurações de Conta
            </HeroBadge>

            <UserSummary>
              <AvatarBox>{userInitials}</AvatarBox>

              <UserInfo>
                <Title>
                  Meu <span className="highlight">Perfil</span>
                </Title>
                <Text>
                  Gerencie suas credenciais de acesso, informações cadastrais e
                  segurança da conta.
                </Text>

                <BadgesRow>
                  {userData?.email && (
                    <InfoChip>
                      <FaEnvelope size={12} /> {userData.email}
                    </InfoChip>
                  )}
                  {userData?.id && (
                    <InfoChip>
                      <FaIdBadge size={12} /> ID #{userData.id}
                    </InfoChip>
                  )}
                  <InfoChip>
                    <FaShieldAlt size={12} /> Conta Verificada
                  </InfoChip>
                </BadgesRow>
              </UserInfo>
            </UserSummary>
          </HeroBanner>

          {/* =========================================================
              CARD: INFORMAÇÕES PESSOAIS
              ========================================================= */}
          <CardSection>
            <CardHeader>
              <CardTitleGroup>
                <CardTitle>
                  <FaUserEdit /> Informações Pessoais
                </CardTitle>
                <CardSubtitle>
                  Dados de identificação visíveis na plataforma
                </CardSubtitle>
              </CardTitleGroup>

              <StatusTag editing={isEditing}>
                {isEditing ? "Modo de Edição Ativo" : "Visualização"}
              </StatusTag>
            </CardHeader>

            <FormGrid>
              <Input
                label="Nome Completo"
                value={userData?.name || ""}
                onChange={(value) =>
                  userData &&
                  setUserData({
                    ...userData,
                    name: value,
                  })
                }
                disabled={!isEditing}
              />

              <Input
                label="Endereço de E-mail"
                type="email"
                value={userData?.email || ""}
                onChange={() => {}}
                disabled={true}
              />
            </FormGrid>

            {/* Opção para alterar senha exibida apenas durante a edição */}
            {isEditing && (
              <>
                <CheckboxToggleBox>
                  <input
                    type="checkbox"
                    id="change-pwd-checkbox"
                    checked={isChangingPassword}
                    onChange={(e) => setIsChangingPassword(e.target.checked)}
                  />
                  <span>Desejo alterar minha senha de acesso</span>
                </CheckboxToggleBox>

                {isChangingPassword && (
                  <FormGrid>
                    <FormGridFull>
                      <CardTitle
                        style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}
                      >
                        <FaLock size={16} /> Credenciais de Segurança
                      </CardTitle>
                      <Text
                        style={{ fontSize: "0.85rem", marginBottom: "1rem" }}
                      >
                        Informe sua senha atual para autorizar a criação de uma
                        nova senha.
                      </Text>
                    </FormGridFull>

                    <FormGridFull>
                      <Input
                        label="Senha Atual"
                        type="password"
                        value={oldPassword}
                        onChange={setOldPassword}
                      />
                    </FormGridFull>

                    <Input
                      label="Nova Senha"
                      type="password"
                      value={newPassword}
                      onChange={setNewPassword}
                    />

                    <Input
                      label="Confirmar Nova Senha"
                      type="password"
                      value={confirmPassword}
                      onChange={setConfirmPassword}
                    />
                  </FormGrid>
                )}
              </>
            )}

            {/* Ações do formulário */}
            {!isEditing ? (
              <ButtonGroup>
                <Button variant="primary" onClick={() => setIsEditing(true)}>
                  <FaEdit size={14} /> Editar Perfil
                </Button>
              </ButtonGroup>
            ) : (
              <ButtonGroup>
                <Button
                  variant="primary"
                  onClick={handleSave}
                  disabled={loading}
                >
                  <FaSave size={14} />{" "}
                  {loading ? "Salvando..." : "Salvar Alterações"}
                </Button>
                <Button
                  variant="secondary"
                  onClick={handleCancel}
                  disabled={loading}
                >
                  <FaTimes size={14} /> Cancelar
                </Button>
              </ButtonGroup>
            )}
          </CardSection>

          {/* =========================================================
              ZONA DE PERIGO: EXCLUSÃO DE CONTA
              ========================================================= */}
          <DangerZone>
            <DangerHeader>
              <FaExclamationTriangle />
              <h3>Zona de Perigo</h3>
            </DangerHeader>
            <DangerText>
              Uma vez que você excluir sua conta, todos os seus dados,
              participações e projetos vinculados serão excluídos
              permanentemente. Por favor, tenha certeza antes de prosseguir.
            </DangerText>
            <Button
              variant="danger"
              onClick={handleDeleteAccount}
              disabled={loading}
            >
              <FaTrashAlt size={14} />{" "}
              {loading ? "Processando..." : "Excluir Minha Conta"}
            </Button>
          </DangerZone>
        </ProfileInner>
      </Content>
    </Container>
  );
}
