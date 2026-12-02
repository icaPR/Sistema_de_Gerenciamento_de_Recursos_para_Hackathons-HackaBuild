import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import ProjectSidebar from "../../components/ProjectSidebar";
import { LoadingPulse } from "../../components/LoadingPulse";
import { useProject } from "../../contexts/ProjectContext";
import { usePermissions } from "../../hooks/usePermissions";
import { useAuth } from "../../contexts/AuthContext";
import { api } from "../../services/api";

import {
  FaSave,
  FaGlobe,
  FaLock,
  FaTrashAlt,
  FaTimes,
  FaSlidersH,
  FaEnvelope,
  FaWhatsapp,
  FaQrcode,
} from "react-icons/fa";

import {
  Container,
  MainLayout,
  Content,
  HeaderContent,
  HeroBadge,
  Title,
  Text,
  EditFormCard,
  Form,
  FormGroup,
  FormLabel,
  FormInput,
  FormTextarea,
  VisibilityOption,
  FormActions,
  PrimaryBtn,
  SecondaryBtn,
  DangerZoneCard,
  DangerBtn,
} from "./styles";

export default function ProjectEdit() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const { project, fetchProjectData, updateProjectState, loading } = useProject();
  const { permissions, isLoading: permissionsLoading } = usePermissions(projectId);
  const { isAuthenticated } = useAuth();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [pix, setPix] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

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

  useEffect(() => {
    if (project) {
      setName(project.name || "");
      setDescription(project.description || "");
      setIsPublic(project.is_public ?? false);
      setEmail(project.email || "");
      setWhatsapp(project.whatsapp || "");
      setPix(project.pix || "");
    }
  }, [project]);

  const canEdit = permissions?.can_edit === true;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("O nome do projeto é obrigatório.");
      return;
    }

    if (!projectId) return;

    setIsSaving(true);
    try {
      await api.put(`/projects/${projectId}`, {
        name: name.trim(),
        description: description.trim(),
        is_public: isPublic,
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        pix: pix.trim(),
      });

      updateProjectState({
        name: name.trim(),
        description: description.trim(),
        is_public: isPublic,
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        pix: pix.trim(),
      });

      alert("Informações do projeto atualizadas com sucesso!");
    } catch (err: any) {
      console.error("Erro ao atualizar projeto:", err);
      alert(
        err.response?.data?.error ||
          err.message ||
          "Não foi possível salvar as alterações do projeto."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProject = async () => {
    if (!projectId) return;

    const confirmed = window.confirm(
      `ATENÇÃO: Você tem certeza de que deseja excluir permanentemente o projeto "${project?.name}"?\nEsta ação apagará todos os materiais, doações e permissões associadas!`
    );

    if (!confirmed) return;

    setIsDeleting(true);
    try {
      await api.delete(`/projects/${projectId}`);
      alert("Projeto excluído com sucesso.");
      navigate("/home");
    } catch (err: any) {
      console.error("Erro ao excluir projeto:", err);
      alert(
        err.response?.data?.error ||
          err.message ||
          "Não foi possível excluir o projeto."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Container>
      <Header />

      <MainLayout>
        {/* Menu Lateral Fixo Compartilhado */}
        <ProjectSidebar projectId={projectId} activeTab="edit" />

        {/* Conteúdo Principal de Edição */}
        <Content>
          <HeaderContent>
            <HeroBadge>
              <FaSlidersH /> Gerenciamento & Configurações
            </HeroBadge>

            <Title>
              {project ? (
                <>
                  Configurações: <span className="highlight">{project.name}</span>
                </>
              ) : (
                "Carregando informações..."
              )}
            </Title>

            <Text>
              Altere o título, o escopo descritivo e as políticas de visibilidade do seu projeto no hackathon.
            </Text>
          </HeaderContent>

          {loading || permissionsLoading ? (
            <LoadingPulse />
          ) : !canEdit ? (
            <EditFormCard>
              <div style={{ color: "#f87171", textAlign: "center", padding: "1.5rem" }}>
                Você não possui permissão de edição (<code>can_edit</code>) para modificar as informações deste projeto.
              </div>
            </EditFormCard>
          ) : (
            <>
              <EditFormCard>
                <Form onSubmit={handleSubmit}>
                  <FormGroup>
                    <FormLabel>Nome do Projeto *</FormLabel>
                    <FormInput
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Protótipo Agrotech 2026"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Descrição do Projeto</FormLabel>
                    <FormTextarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Explique os objetivos, desafios e propostas do projeto durante a maratona..."
                    />
                  </FormGroup>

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
                      Canais de contato direto e chave PIX exibidos no Dashboard público do projeto.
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

                  <VisibilityOption>
                    <input
                      type="checkbox"
                      checked={isPublic}
                      onChange={(e) => setIsPublic(e.target.checked)}
                    />
                    <div>
                      <span className="title">
                        {isPublic ? <FaGlobe color="#ccf381" /> : <FaLock color="#c4b5fd" />}
                        {isPublic ? "Projeto Público" : "Projeto Privado"}
                      </span>
                      <span className="desc">
                        {isPublic
                          ? "Qualquer visitante da plataforma pode visualizar os materiais e doações deste projeto."
                          : "Apenas membros convidados com permissões atribuídas podem visualizar ou editar este projeto."}
                      </span>
                    </div>
                  </VisibilityOption>

                  <FormActions>
                    <SecondaryBtn
                      type="button"
                      onClick={() => navigate(`/project/${projectId}/materials`)}
                    >
                      <FaTimes /> Cancelar
                    </SecondaryBtn>

                    <PrimaryBtn type="submit" disabled={isSaving}>
                      <FaSave />
                      {isSaving ? "Salvando..." : "Salvar Alterações"}
                    </PrimaryBtn>
                  </FormActions>
                </Form>
              </EditFormCard>

              {/* Zona de Perigo: Exclusão do Projeto */}
              <DangerZoneCard>
                <h3>
                  <FaTrashAlt /> Zona de Risco
                </h3>
                <p>
                  A exclusão de um projeto é permanente e irreversível. Todos os materiais
                  cadastrados, registros de doações e vínculos de membros serão completamente removidos.
                </p>
                <DangerBtn
                  type="button"
                  onClick={handleDeleteProject}
                  disabled={isDeleting}
                >
                  <FaTrashAlt />
                  {isDeleting ? "Excluindo..." : "Excluir este Projeto"}
                </DangerBtn>
              </DangerZoneCard>
            </>
          )}
        </Content>
      </MainLayout>
    </Container>
  );
}
