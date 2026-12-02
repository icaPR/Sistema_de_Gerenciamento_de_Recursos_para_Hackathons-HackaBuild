import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";

import Header from "../../components/Header";

import {
  FaRocket,
  FaFolderPlus,
  FaGlobe,
  FaLock,
  FaUsersCog,
  FaUserPlus,
  FaTrashAlt,
  FaTimes,
  FaArrowLeft,
  FaUserFriends,
  FaEdit,
  FaHandHoldingHeart,
  FaBoxes,
  FaEnvelope,
  FaWhatsapp,
  FaQrcode,
} from "react-icons/fa";

import {
  Container,
  MainLayout,
  Content,
  BackLink,
  HeroBanner,
  HeroBadge,
  Title,
  Text,
  FormCard,
  Form,
  SectionHeader,
  FormGroup,
  FormLabel,
  FormInput,
  FormTextarea,
  VisibilityOption,
  SectionDivider,
  MembersHeaderRow,
  AddMemberBtn,
  MembersList,
  MemberCard,
  MemberTopRow,
  MemberInfo,
  MemberAvatar,
  MemberEmail,
  RemoveMemberBtn,
  PermissionPillsGroup,
  PermissionPill,
  EmptyMembersState,
  FormActions,
  PrimaryBtn,
  SecondaryBtn,
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  CloseModalBtn,
  ModalForm,
  PermissionsGrid,
  PermissionCard,
  PermissionText,
  Switch,
  Slider,
  SwitchInput,
  ModalActions,
} from "./styles";
import { api } from "../../services/api";

interface InitialMember {
  id: string;
  email: string;
  permissions: {
    can_edit: boolean;
    can_invite: boolean;
    can_manage_donations: boolean;
    can_manage_materials: boolean;
  };
}

export default function NewProject() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [pix, setPix] = useState("");
  const [loading, setLoading] = useState(false);

  const [initialMembers, setInitialMembers] = useState<InitialMember[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [memberEmail, setMemberEmail] = useState("");
  const [canEdit, setCanEdit] = useState(false);
  const [canInvite, setCanInvite] = useState(false);
  const [canManageDonations, setCanManageDonations] = useState(false);
  const [canManageMaterials, setCanManageMaterials] = useState(true);

  const handleCanInviteChange = (checked: boolean) => {
    setCanInvite(checked);
    if (checked) {
      setCanEdit(true);
      setCanManageDonations(true);
      setCanManageMaterials(true);
    }
  };

  const handleAddMemberToList = (e: React.FormEvent) => {
    e.preventDefault();

    const normalizedEmail = memberEmail.trim().toLowerCase();
    if (!normalizedEmail) {
      alert("Por favor, digite o e-mail do colaborador.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      alert("Por favor, informe um endereço de e-mail válido.");
      return;
    }

    if (initialMembers.some((m) => m.email.toLowerCase() === normalizedEmail)) {
      alert("Este e-mail já foi adicionado à lista inicial deste projeto.");
      return;
    }

    const newMember: InitialMember = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      email: normalizedEmail,
      permissions: {
        can_edit: canEdit,
        can_invite: canInvite,
        can_manage_donations: canManageDonations,
        can_manage_materials: canManageMaterials,
      },
    };

    setInitialMembers((prev) => [...prev, newMember]);

    // Reseta o formulário do modal
    setMemberEmail("");
    setCanEdit(false);
    setCanInvite(false);
    setCanManageDonations(false);
    setCanManageMaterials(true);
    setIsModalOpen(false);
  };

  // Remover Membro da Lista
  const handleRemoveMember = (id: string) => {
    setInitialMembers((prev) => prev.filter((m) => m.id !== id));
  };

  // Submeter Criação do Projeto e Enviar Convites
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("O nome do projeto é obrigatório.");
      return;
    }

    setLoading(true);

    try {
      // 1. Cria o projeto
      const response = await api.post("/projects", {
        name: name.trim(),
        description: description.trim(),
        isPublic,
        email: email.trim() || undefined,
        whatsapp: whatsapp.trim() || undefined,
        pix: pix.trim() || undefined,
      });

      const newProjectId = response.data.project_id;

      // 2. Envia convites para os primeiros membros (se houver)
      if (initialMembers.length > 0) {
        const invitePromises = initialMembers.map((member) =>
          api.post(`/permissions/${newProjectId}`, {
            email: member.email,
            permissions: member.permissions,
          })
        );

        const results = await Promise.allSettled(invitePromises);
        const failedEmails: string[] = [];

        results.forEach((res, index) => {
          if (res.status === "rejected") {
            failedEmails.push(initialMembers[index].email);
          }
        });

        if (failedEmails.length > 0) {
          alert(
            `Projeto criado com sucesso!\n\nNota: Os seguintes colaboradores não puderam ser adicionados (verifique se já possuem cadastro na plataforma):\n- ${failedEmails.join(
              "\n- "
            )}`
          );
        } else {
          alert("Projeto criado e membros iniciais adicionados com sucesso!");
        }
      } else {
        alert("Projeto criado com sucesso!");
      }

      // Redireciona para o centro de materiais do projeto criado
      navigate(`/project/${newProjectId}/materials`);
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        console.error("Erro ao criar o projeto:", error.response.data);
        alert(
          `Ocorreu um erro ao criar o projeto: ${
            error.response.data.error ||
            error.response.data.message ||
            "Erro desconhecido."
          }`
        );
      } else {
        console.error("Erro inesperado:", error);
        alert("Ocorreu um erro inesperado ao criar o projeto.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Header />

      <MainLayout>
        <Content>
          {/* Link para Voltar */}
          <BackLink to="/home">
            <FaArrowLeft size={13} /> Voltar aos Meus Projetos
          </BackLink>

          {/* Banner Hero Superior */}
          <HeroBanner>
            <HeroBadge>
              <FaRocket /> Novo Projeto no Hackathon
            </HeroBadge>
            <Title>
              Criar Novo <span className="highlight">Projeto</span>
            </Title>
            <Text>
              Dê vida à sua ideia. Defina as informações essenciais, configure
              as diretrizes de visibilidade pública e convoque os primeiros
              integrantes da sua equipe.
            </Text>
          </HeroBanner>

          {/* Card do Formulário */}
          <FormCard>
            <Form onSubmit={handleSubmit}>
              {/* =========================================================
                  SEÇÃO 1: INFORMAÇÕES DO PROJETO
                  ========================================================= */}
              <div>
                <SectionHeader>
                  <h2>
                    <FaFolderPlus /> Informações do Projeto
                  </h2>
                </SectionHeader>
                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: "0.85rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  Campos essenciais para identificação do seu projeto no evento.
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.25rem",
                  }}
                >
                  <FormGroup>
                    <FormLabel>Nome do Projeto *</FormLabel>
                    <FormInput
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Protótipo Agrotech 2026"
                      maxLength={100}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Descrição do Projeto</FormLabel>
                    <FormTextarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Descreva a proposta, desafio do hackathon que pretende resolver e o objetivo do protótipo..."
                      rows={4}
                    />
                  </FormGroup>

                  {/* Canais de Contato & Doação */}
                  <div style={{ marginTop: "0.5rem" }}>
                    <h3
                      style={{
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: "#ccf381",
                        margin: "0 0 0.35rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <FaEnvelope size={14} /> Contato & Apoio Financeiro (Opcional)
                    </h3>
                    <p
                      style={{
                        color: "#94a3b8",
                        fontSize: "0.825rem",
                        margin: "0 0 1rem",
                      }}
                    >
                      Estes dados serão apresentados no Dashboard do seu projeto para viabilizar parcerias e doações diretas.
                    </p>
                  </div>

                  <FormGroup>
                    <FormLabel>
                      <FaEnvelope size={13} style={{ color: "#8a2be2" }} /> E-mail de Contato
                    </FormLabel>
                    <FormInput
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ex: contato@meuprojeto.com (opcional)"
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>
                      <FaWhatsapp size={14} style={{ color: "#25D366" }} /> WhatsApp (Link ou Número)
                    </FormLabel>
                    <FormInput
                      type="text"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="Ex: (11) 99999-9999 ou https://wa.me/5511999999999 (opcional)"
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>
                      <FaQrcode size={14} style={{ color: "#06b6d4" }} /> Chave PIX
                    </FormLabel>
                    <FormInput
                      type="text"
                      value={pix}
                      onChange={(e) => setPix(e.target.value)}
                      placeholder="Ex: chave@pix.com.br, CPF/CNPJ ou telefone (opcional)"
                    />
                  </FormGroup>

                  {/* Opção de Visibilidade */}
                  <VisibilityOption>
                    <input
                      type="checkbox"
                      id="isPublicToggle"
                      checked={isPublic}
                      onChange={(e) => setIsPublic(e.target.checked)}
                    />
                    <div>
                      <span className="title">
                        {isPublic ? (
                          <FaGlobe color="#ccf381" />
                        ) : (
                          <FaLock color="#c4b5fd" />
                        )}
                        {isPublic ? "Projeto Público" : "Projeto Privado"}
                      </span>
                      <span className="desc">
                        {isPublic
                          ? "Qualquer participante ou visitante da plataforma poderá visualizar os materiais e o histórico de doações deste projeto."
                          : "Apenas você e os colaboradores convidados com permissões atribuídas poderão acessar este projeto."}
                      </span>
                    </div>
                  </VisibilityOption>
                </div>
              </div>

              <SectionDivider />

              {/* =========================================================
                  SEÇÃO 2: PRIMEIROS MEMBROS DA EQUIPE
                  ========================================================= */}
              <div>
                <MembersHeaderRow>
                  <div>
                    <SectionHeader style={{ marginBottom: "0.25rem" }}>
                      <h2>
                        <FaUsersCog /> Primeiros Membros da Equipe
                      </h2>
                    </SectionHeader>
                    <p
                      style={{
                        color: "#94a3b8",
                        fontSize: "0.85rem",
                        margin: 0,
                      }}
                    >
                      (Opcional) Adicione os e-mails dos colegas que farão parte
                      da sua equipe desde o início.
                    </p>
                  </div>

                  <AddMemberBtn
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <FaUserPlus size={14} /> Adicionar Membro
                  </AddMemberBtn>
                </MembersHeaderRow>

                {/* Lista de Membros Adicionados */}
                {initialMembers.length === 0 ? (
                  <EmptyMembersState style={{ marginTop: "1.25rem" }}>
                    <FaUserFriends />
                    <p>
                      Nenhum membro inicial adicionado ainda. Você também poderá
                      convidar novos integrantes a qualquer momento após a
                      criação do projeto.
                    </p>
                  </EmptyMembersState>
                ) : (
                  <MembersList>
                    {initialMembers.map((member) => {
                      const initials = member.email
                        .split("@")[0]
                        .slice(0, 2)
                        .toUpperCase();

                      return (
                        <MemberCard key={member.id}>
                          <MemberTopRow>
                            <MemberInfo>
                              <MemberAvatar>{initials}</MemberAvatar>
                              <MemberEmail>{member.email}</MemberEmail>
                            </MemberInfo>

                            <RemoveMemberBtn
                              type="button"
                              onClick={() => handleRemoveMember(member.id)}
                            >
                              <FaTrashAlt size={12} /> Remover
                            </RemoveMemberBtn>
                          </MemberTopRow>

                          {/* Tags de Permissões */}
                          <PermissionPillsGroup>
                            <PermissionPill active={member.permissions.can_edit}>
                              <FaEdit size={11} /> Editar Projeto
                            </PermissionPill>
                            <PermissionPill active={member.permissions.can_invite}>
                              <FaUserPlus size={11} /> Convidar Membros
                            </PermissionPill>
                            <PermissionPill
                              active={member.permissions.can_manage_donations}
                            >
                              <FaHandHoldingHeart size={11} /> Doações
                            </PermissionPill>
                            <PermissionPill
                              active={member.permissions.can_manage_materials}
                            >
                              <FaBoxes size={11} /> Materiais
                            </PermissionPill>
                          </PermissionPillsGroup>
                        </MemberCard>
                      );
                    })}
                  </MembersList>
                )}
              </div>

              <SectionDivider />

              {/* =========================================================
                  BOTÕES DE AÇÃO DO FORMULÁRIO
                  ========================================================= */}
              <FormActions>
                <SecondaryBtn
                  type="button"
                  onClick={() => navigate("/home")}
                  disabled={loading}
                >
                  <FaTimes /> Cancelar
                </SecondaryBtn>

                <PrimaryBtn type="submit" disabled={loading}>
                  <FaRocket />
                  {loading ? "Criando Projeto..." : "Criar Projeto"}
                </PrimaryBtn>
              </FormActions>
            </Form>
          </FormCard>
        </Content>
      </MainLayout>

      {/* =========================================================
          MODAL: ADICIONAR MEMBRO À EQUIPE INICIAL
          ========================================================= */}
      {isModalOpen && (
        <ModalOverlay onClick={() => setIsModalOpen(false)}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>
                <FaUserPlus /> Convidar Membro Inicial
              </h3>
              <CloseModalBtn onClick={() => setIsModalOpen(false)}>
                <FaTimes />
              </CloseModalBtn>
            </ModalHeader>

            <ModalForm onSubmit={handleAddMemberToList}>
              <FormGroup>
                <FormLabel>E-mail do Colaborador *</FormLabel>
                <FormInput
                  type="email"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  placeholder="exemplo@hackathon.com"
                  required
                  autoFocus
                />
              </FormGroup>

              {/* Grid de Permissões com Switches */}
              <div>
                <FormLabel style={{ display: "block", marginBottom: "0.75rem" }}>
                  Permissões do Membro
                </FormLabel>

                <PermissionsGrid>
                  {/* Toggle: Pode Editar */}
                  <PermissionCard>
                    <PermissionText>
                      <span className="title">
                        <FaEdit /> Editar Projeto
                      </span>
                      <span className="desc">
                        Pode alterar nome, descrição e visibilidade
                      </span>
                    </PermissionText>
                    <Switch>
                      <SwitchInput
                        type="checkbox"
                        checked={canEdit}
                        onChange={(e) => setCanEdit(e.target.checked)}
                      />
                      <Slider />
                    </Switch>
                  </PermissionCard>

                  {/* Toggle: Pode Convidar */}
                  <PermissionCard>
                    <PermissionText>
                      <span className="title">
                        <FaUserPlus /> Convidar
                      </span>
                      <span className="desc">
                        Pode adicionar outros colaboradores
                      </span>
                    </PermissionText>
                    <Switch>
                      <SwitchInput
                        type="checkbox"
                        checked={canInvite}
                        onChange={(e) =>
                          handleCanInviteChange(e.target.checked)
                        }
                      />
                      <Slider />
                    </Switch>
                  </PermissionCard>

                  {/* Toggle: Gerenciar Doações */}
                  <PermissionCard>
                    <PermissionText>
                      <span className="title">
                        <FaHandHoldingHeart /> Doações
                      </span>
                      <span className="desc">
                        Pode registrar e editar aportes e doações
                      </span>
                    </PermissionText>
                    <Switch>
                      <SwitchInput
                        type="checkbox"
                        checked={canManageDonations}
                        onChange={(e) => setCanManageDonations(e.target.checked)}
                      />
                      <Slider />
                    </Switch>
                  </PermissionCard>

                  {/* Toggle: Gerenciar Materiais */}
                  <PermissionCard>
                    <PermissionText>
                      <span className="title">
                        <FaBoxes /> Materiais
                      </span>
                      <span className="desc">
                        Pode adicionar e gerenciar recursos e custos
                      </span>
                    </PermissionText>
                    <Switch>
                      <SwitchInput
                        type="checkbox"
                        checked={canManageMaterials}
                        onChange={(e) => setCanManageMaterials(e.target.checked)}
                      />
                      <Slider />
                    </Switch>
                  </PermissionCard>
                </PermissionsGrid>
              </div>

              {/* Ações do Modal */}
              <ModalActions>
                <SecondaryBtn
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancelar
                </SecondaryBtn>

                <PrimaryBtn type="submit">
                  <FaUserPlus /> Adicionar à Lista
                </PrimaryBtn>
              </ModalActions>
            </ModalForm>
          </ModalContainer>
        </ModalOverlay>
      )}
    </Container>
  );
}
