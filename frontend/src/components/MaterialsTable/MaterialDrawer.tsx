import React, { useState, useEffect, useMemo } from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  MenuItem,
  CircularProgress,
  Divider,
  Chip,
  Paper,
  Tooltip,
} from "@mui/material";
import {
  Close,
  Save,
  Delete,
  Add,
  OpenInNew,
  Inventory2,
  AttachMoney,
  LocalShipping,
  CheckCircle,
  Schedule,
  PendingActions,
  CancelOutlined,
} from "@mui/icons-material";
import { useTheme } from "styled-components";
import { api } from "../../services/api";

export type Material = {
  item_id: string;
  etapa?: string;
  data_prevista?: string;
  semana?: number;
  periodo_do_dia?: string;
  item: string;
  tipo?: string;
  setor?: string;
  descricao?: string;
  patrocinadores?: string;
  unidade?: string;
  quantidade: number;
  valor_unitario?: number;
  frete?: number;
  valor_total?: number;
  tempo_de_entrega?: string;
  link_do_produto?: string;
  status?: "pendente" | "em_andamento" | "concluido" | "cancelado";
};

type MaterialDrawerProps = {
  open: boolean;
  material: Material | null;
  canManage: boolean;
  projectId: string;
  onClose: () => void;
  onSaveSuccess: () => Promise<void> | void;
};

const STATUS_CONFIG = {
  pendente: {
    label: "Pendente",
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.15)",
    border: "rgba(245, 158, 11, 0.35)",
    icon: <PendingActions fontSize="small" />,
  },
  em_andamento: {
    label: "Em Andamento",
    color: "#8b7fe4",
    bg: "rgba(139, 127, 228, 0.15)",
    border: "rgba(139, 127, 228, 0.35)",
    icon: <Schedule fontSize="small" />,
  },
  concluido: {
    label: "Concluído",
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.15)",
    border: "rgba(16, 185, 129, 0.35)",
    icon: <CheckCircle fontSize="small" />,
  },
  cancelado: {
    label: "Cancelado",
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.15)",
    border: "rgba(239, 68, 68, 0.35)",
    icon: <CancelOutlined fontSize="small" />,
  },
};

const ETAPAS_SUGESTOES = [
  "Planejamento",
  "Ideação",
  "Prototipagem",
  "Testes e Validação",
  "Apresentação / Pitch",
  "Geral",
];

const SETORES_SUGESTOES = [
  "Hardware",
  "Software",
  "Design / UI",
  "Marketing & Comunicação",
  "Alimentação & Logística",
  "Geral",
];

const UNIDADES_SUGESTOES = [
  "un",
  "peça(s)",
  "metro(s)",
  "kg",
  "kit",
  "licença",
  "pacote",
  "hora(s)",
];

export function MaterialDrawer({
  open,
  material,
  canManage,
  projectId,
  onClose,
  onSaveSuccess,
}: MaterialDrawerProps) {
  const theme = useTheme();
  const isLight = theme.mode === "light";
  const isEditMode = Boolean(material && material.item_id);

  const [item, setItem] = useState("");
  const [tipo, setTipo] = useState("");
  const [setor, setSetor] = useState("");
  const [etapa, setEtapa] = useState("");
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState<number | "">(1);
  const [unidade, setUnidade] = useState("un");
  const [valorUnitario, setValorUnitario] = useState<number | "">("");
  const [frete, setFrete] = useState<number | "">("");
  const [status, setStatus] = useState<
    "pendente" | "em_andamento" | "concluido" | "cancelado"
  >("pendente");
  const [tempoDeEntrega, setTempoDeEntrega] = useState("");
  const [patrocinadores, setPatrocinadores] = useState("");
  const [linkDoProduto, setLinkDoProduto] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (material) {
      setItem(material.item || "");
      setTipo(material.tipo || "");
      setSetor(material.setor || "");
      setEtapa(material.etapa || "");
      setDescricao(material.descricao || "");
      setQuantidade(material.quantidade ?? 1);
      setUnidade(material.unidade || "un");
      setValorUnitario(
        material.valor_unitario !== undefined && material.valor_unitario !== null
          ? material.valor_unitario
          : ""
      );
      setFrete(
        material.frete !== undefined && material.frete !== null
          ? material.frete
          : ""
      );
      setStatus(material.status || "pendente");
      setTempoDeEntrega(material.tempo_de_entrega || "");
      setPatrocinadores(material.patrocinadores || "");
      setLinkDoProduto(material.link_do_produto || "");
    } else {
      
      setItem("");
      setTipo("");
      setSetor("");
      setEtapa("Prototipagem");
      setDescricao("");
      setQuantidade(1);
      setUnidade("un");
      setValorUnitario("");
      setFrete("");
      setStatus("pendente");
      setTempoDeEntrega("");
      setPatrocinadores("");
      setLinkDoProduto("");
    }
    setErrors({});
  }, [material, open]);

  const totalCalculado = useMemo(() => {
    const qtd = Number(quantidade) || 0;
    const unit = Number(valorUnitario) || 0;
    const shipping = Number(frete) || 0;
    return qtd * unit + shipping;
  }, [quantidade, valorUnitario, frete]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!canManage) return;

    const newErrors: Record<string, string> = {};
    if (!item.trim()) {
      newErrors.item = "O nome do item ou recurso é obrigatório.";
    }
    if (quantidade === "" || Number(quantidade) <= 0) {
      newErrors.quantidade = "A quantidade deve ser maior que 0.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const payload = {
      item: item.trim(),
      tipo: tipo.trim() || null,
      setor: setor.trim() || null,
      etapa: etapa.trim() || null,
      descricao: descricao.trim() || null,
      quantidade: Number(quantidade),
      unidade: unidade.trim() || "un",
      valor_unitario: valorUnitario !== "" ? Number(valorUnitario) : null,
      frete: frete !== "" ? Number(frete) : null,
      valor_total: totalCalculado,
      status: status,
      tempo_de_entrega: tempoDeEntrega.trim() || null,
      patrocinadores: patrocinadores.trim() || null,
      link_do_produto: linkDoProduto.trim() || null,
    };

    try {
      if (isEditMode && material?.item_id) {
        await api.put(`/materials/${material.item_id}`, payload);
      } else {
        await api.post(`/materials/project/${projectId}`, payload);
      }

      await onSaveSuccess();
      onClose();
    } catch (err: any) {
      console.error("Erro ao salvar material:", err);
      alert(
        err.response?.data?.error ||
          err.message ||
          "Ocorreu um erro ao salvar o material."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Excluir material
  const handleDelete = async () => {
    if (!isEditMode || !material?.item_id || !canManage) return;

    const confirmDelete = window.confirm(
      `Tem certeza que deseja remover o recurso "${material.item}"?`
    );
    if (!confirmDelete) return;

    setIsDeleting(true);
    try {
      await api.delete(`/materials/${material.item_id}`);
      await onSaveSuccess();
      onClose();
    } catch (err: any) {
      console.error("Erro ao excluir material:", err);
      alert(
        err.response?.data?.error ||
          err.message ||
          "Não foi possível excluir o material."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const statusInfo = STATUS_CONFIG[status] || STATUS_CONFIG.pendente;

  // Verifica se o link é válido
  const isValidUrl = useMemo(() => {
    if (!linkDoProduto) return false;
    try {
      const url = new URL(linkDoProduto);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }, [linkDoProduto]);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: "540px", md: "580px" },
          backgroundColor: isLight ? "#ffffff" : "#171042",
          backgroundImage: isLight
            ? "none"
            : "radial-gradient(circle at 100% 0%, rgba(138, 43, 226, 0.15) 0%, transparent 60%)",
          color: isLight ? theme.text : "#ffffff",
          boxShadow: isLight
            ? "-10px 0 40px rgba(88, 63, 230, 0.12)"
            : "-15px 0 50px rgba(0, 0, 0, 0.6)",
          borderLeft: `1px solid ${
            isLight ? "rgba(107, 70, 193, 0.15)" : "rgba(138, 43, 226, 0.3)"
          }`,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* 1. Header do Drawer */}
      <Box
        sx={{
          p: "1.5rem 1.75rem",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          borderBottom: `1px solid ${
            isLight ? "rgba(107, 70, 193, 0.12)" : "rgba(255, 255, 255, 0.08)"
          }`,
          backgroundColor: isLight ? "#faf9fe" : "rgba(20, 13, 58, 0.8)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              backgroundColor: isLight
                ? "rgba(88, 63, 230, 0.1)"
                : "rgba(138, 43, 226, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: isLight ? theme.primary : "#ccf381",
              border: `1px solid ${
                isLight ? "rgba(88, 63, 230, 0.2)" : "rgba(204, 243, 129, 0.25)"
              }`,
            }}
          >
            <Inventory2 />
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: "1.15rem",
                color: isLight ? theme.text : "#ffffff",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              {isEditMode ? "Detalhes do Material" : "Novo Material / Recurso"}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: isLight ? theme.textMuted : "#94a3b8",
                fontSize: "0.825rem",
              }}
            >
              {isEditMode
                ? "Gerencie custos, prazos e especificações deste item."
                : "Adicione recursos necessários para o projeto/hackathon."}
            </Typography>
          </Box>
        </Box>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{
            color: isLight ? theme.textMuted : "#94a3b8",
            "&:hover": {
              backgroundColor: isLight
                ? "rgba(0, 0, 0, 0.05)"
                : "rgba(255, 255, 255, 0.1)",
            },
          }}
        >
          <Close />
        </IconButton>
      </Box>

      {/* 2. Conteúdo Rolável */}
      <Box
        component="form"
        id="material-drawer-form"
        onSubmit={handleSubmit}
        sx={{
          flex: 1,
          overflowY: "auto",
          p: "1.75rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.75rem",
        }}
      >
        {/* Status atual em destaque no modo edição */}
        {isEditMode && (
          <Paper
            elevation={0}
            sx={{
              p: "1rem 1.25rem",
              borderRadius: "14px",
              backgroundColor: statusInfo.bg,
              border: `1px solid ${statusInfo.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Box sx={{ color: statusInfo.color }}>{statusInfo.icon}</Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: statusInfo.color,
                  }}
                >
                  Status Atual
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: isLight ? theme.text : "#ffffff",
                  }}
                >
                  {statusInfo.label}
                </Typography>
              </Box>
            </Box>

            <Chip
              label={statusInfo.label}
              size="small"
              sx={{
                fontWeight: 700,
                backgroundColor: statusInfo.bg,
                color: statusInfo.color,
                border: `1px solid ${statusInfo.border}`,
              }}
            />
          </Paper>
        )}

        {/* SEÇÃO 1: Identificação & Categorização */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
              textTransform: "uppercase",
              fontSize: "0.75rem",
              letterSpacing: "0.06em",
              color: isLight ? theme.primary : "#ccf381",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Inventory2 fontSize="small" /> 1. Identificação do Recurso
          </Typography>

          <TextField
            label="Nome do Item / Recurso"
            placeholder="Ex: Arduino Mega, Placa de Acrílico, Kit de Sensores..."
            value={item}
            onChange={(e) => setItem(e.target.value)}
            required
            fullWidth
            disabled={!canManage || isSubmitting}
            error={!!errors.item}
            helperText={errors.item}
            size="small"
          />

          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <TextField
              label="Tipo / Categoria"
              placeholder="Ex: Hardware, Insumo..."
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              disabled={!canManage || isSubmitting}
              size="small"
            />

            <TextField
              select
              label="Setor"
              value={setor}
              onChange={(e) => setSetor(e.target.value)}
              disabled={!canManage || isSubmitting}
              size="small"
            >
              <MenuItem value="">
                <em>Nenhum / Não definido</em>
              </MenuItem>
              {SETORES_SUGESTOES.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <TextField
            select
            label="Etapa do Projeto"
            value={etapa}
            onChange={(e) => setEtapa(e.target.value)}
            disabled={!canManage || isSubmitting}
            size="small"
          >
            <MenuItem value="">
              <em>Nenhuma / Geral</em>
            </MenuItem>
            {ETAPAS_SUGESTOES.map((etp) => (
              <MenuItem key={etp} value={etp}>
                {etp}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Descrição / Especificações Técnicas"
            placeholder="Detalhes, modelo exato, voltagem, cor, observações do time..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            multiline
            rows={3}
            disabled={!canManage || isSubmitting}
            fullWidth
            size="small"
          />
        </Box>

        <Divider
          sx={{
            borderColor: isLight
              ? "rgba(107, 70, 193, 0.12)"
              : "rgba(255, 255, 255, 0.08)",
          }}
        />

        {/* SEÇÃO 2: Custos & Orçamento */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
              textTransform: "uppercase",
              fontSize: "0.75rem",
              letterSpacing: "0.06em",
              color: isLight ? theme.primary : "#ccf381",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <AttachMoney fontSize="small" /> 2. Custos & Quantidade
          </Typography>

          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <TextField
              label="Quantidade"
              type="number"
              value={quantidade}
              onChange={(e) =>
                setQuantidade(e.target.value === "" ? "" : Number(e.target.value))
              }
              required
              disabled={!canManage || isSubmitting}
              error={!!errors.quantidade}
              helperText={errors.quantidade}
              size="small"
              slotProps={{ htmlInput: { min: 1, step: 1 } }}
            />

            <TextField
              select
              label="Unidade"
              value={unidade}
              onChange={(e) => setUnidade(e.target.value)}
              disabled={!canManage || isSubmitting}
              size="small"
            >
              {UNIDADES_SUGESTOES.map((u) => (
                <MenuItem key={u} value={u}>
                  {u}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <TextField
              label="Valor Unitário (R$)"
              type="number"
              placeholder="0,00"
              value={valorUnitario}
              onChange={(e) =>
                setValorUnitario(
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              disabled={!canManage || isSubmitting}
              size="small"
              slotProps={{ htmlInput: { min: 0, step: "0.01" } }}
            />

            <TextField
              label="Frete (R$)"
              type="number"
              placeholder="0,00"
              value={frete}
              onChange={(e) =>
                setFrete(e.target.value === "" ? "" : Number(e.target.value))
              }
              disabled={!canManage || isSubmitting}
              size="small"
              slotProps={{ htmlInput: { min: 0, step: "0.01" } }}
            />
          </Box>

          {/* Card Resumo Dinâmico do Total */}
          <Paper
            elevation={0}
            sx={{
              p: "1.25rem",
              borderRadius: "14px",
              backgroundColor: isLight
                ? "rgba(88, 63, 230, 0.05)"
                : "rgba(138, 43, 226, 0.12)",
              border: `1px dashed ${
                isLight ? "rgba(88, 63, 230, 0.3)" : "rgba(204, 243, 129, 0.3)"
              }`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: "0.775rem",
                  color: isLight ? theme.textSecondary : "#cbd5e1",
                  fontWeight: 600,
                }}
              >
                Cálculo do Orçamento:
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.825rem",
                  color: isLight ? theme.textMuted : "#94a3b8",
                  mt: 0.25,
                }}
              >
                ({quantidade || 0} {unidade} ×{" "}
                {(Number(valorUnitario) || 0).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
                ) + Frete:{" "}
                {(Number(frete) || 0).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </Typography>
            </Box>

            <Box sx={{ textAlign: "right" }}>
              <Typography
                sx={{
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  color: isLight ? theme.primary : "#ccf381",
                }}
              >
                Total Previsto
              </Typography>
              <Typography
                sx={{
                  fontSize: "1.35rem",
                  fontWeight: 800,
                  color: isLight ? theme.primary : "#ccf381",
                  lineHeight: 1.2,
                }}
              >
                {totalCalculado.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </Typography>
            </Box>
          </Paper>
        </Box>

        <Divider
          sx={{
            borderColor: isLight
              ? "rgba(107, 70, 193, 0.12)"
              : "rgba(255, 255, 255, 0.08)",
          }}
        />

        {/* SEÇÃO 3: Logística & Rastreamento */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
              textTransform: "uppercase",
              fontSize: "0.75rem",
              letterSpacing: "0.06em",
              color: isLight ? theme.primary : "#ccf381",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <LocalShipping fontSize="small" /> 3. Logística & Status
          </Typography>

          <TextField
            select
            label="Status do Recurso"
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as
                  | "pendente"
                  | "em_andamento"
                  | "concluido"
                  | "cancelado"
              )
            }
            disabled={!canManage || isSubmitting}
            size="small"
            fullWidth
          >
            <MenuItem value="pendente">Pendente (Aguardando ação/cotação)</MenuItem>
            <MenuItem value="em_andamento">
              Em Andamento (Comprado / Em trânsito)
            </MenuItem>
            <MenuItem value="concluido">Concluído (Entregue / Disponível)</MenuItem>
            <MenuItem value="cancelado">Cancelado</MenuItem>
          </TextField>

          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <TextField
              label="Prazo / Tempo de Entrega"
              placeholder="Ex: 3 dias úteis, 12/11..."
              value={tempoDeEntrega}
              onChange={(e) => setTempoDeEntrega(e.target.value)}
              disabled={!canManage || isSubmitting}
              size="small"
            />

            <TextField
              label="Patrocinador / Doador"
              placeholder="Ex: Empresa X, Doador..."
              value={patrocinadores}
              onChange={(e) => setPatrocinadores(e.target.value)}
              disabled={!canManage || isSubmitting}
              size="small"
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <TextField
              label="Link de Compra / Fornecedor"
              placeholder="https://loja.com/produto-exemplo..."
              value={linkDoProduto}
              onChange={(e) => setLinkDoProduto(e.target.value)}
              disabled={!canManage || isSubmitting}
              size="small"
              fullWidth
            />

            {linkDoProduto && (
              <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {isValidUrl ? (
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<OpenInNew />}
                    component="a"
                    href={linkDoProduto}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: isLight ? theme.primary : "#ccf381",
                      textTransform: "none",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      p: 0,
                      "&:hover": { textDecoration: "underline", background: "none" },
                    }}
                  >
                    Testar link no navegador ↗
                  </Button>
                ) : (
                  <Typography
                    sx={{
                      color: "#f59e0b",
                      fontSize: "0.75rem",
                      fontStyle: "italic",
                    }}
                  >
                    Dica: Insira uma URL completa (ex: https://...) para abrir o link
                  </Typography>
                )}
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* 3. Rodapé com Ações */}
      <Box
        sx={{
          p: "1.25rem 1.75rem",
          borderTop: `1px solid ${
            isLight ? "rgba(107, 70, 193, 0.12)" : "rgba(255, 255, 255, 0.08)"
          }`,
          backgroundColor: isLight ? "#faf9fe" : "rgba(20, 13, 58, 0.95)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {isEditMode && canManage ? (
          <Tooltip title="Excluir este recurso">
            <Button
              variant="outlined"
              color="error"
              size="medium"
              startIcon={
                isDeleting ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <Delete />
                )
              }
              onClick={handleDelete}
              disabled={isSubmitting || isDeleting}
              sx={{
                borderRadius: "10px",
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              {isDeleting ? "Excluindo..." : "Excluir"}
            </Button>
          </Tooltip>
        ) : (
          <Box />
        )}

        <Box sx={{ display: "flex", gap: "0.75rem" }}>
          <Button
            variant="text"
            size="medium"
            onClick={onClose}
            disabled={isSubmitting || isDeleting}
            sx={{
              color: isLight ? theme.textSecondary : "#cbd5e1",
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              px: "1.25rem",
            }}
          >
            Fechar
          </Button>

          {canManage && (
            <Button
              type="submit"
              form="material-drawer-form"
              variant="contained"
              size="medium"
              startIcon={
                isSubmitting ? (
                  <CircularProgress size={16} color="inherit" />
                ) : isEditMode ? (
                  <Save />
                ) : (
                  <Add />
                )
              }
              disabled={isSubmitting || isDeleting}
              sx={{
                background: isLight
                  ? "linear-gradient(135deg, #583fe6 0%, #4831d4 100%)"
                  : "linear-gradient(135deg, #8b7fe4 0%, #583fe6 100%)",
                color: "#ffffff",
                fontWeight: 700,
                borderRadius: "10px",
                textTransform: "none",
                px: "1.5rem",
                boxShadow: "0 8px 20px -4px rgba(88, 63, 230, 0.5)",
                "&:hover": {
                  background: isLight ? "#4831d4" : "#755ef3",
                },
                "&:disabled": {
                  opacity: 0.6,
                },
              }}
            >
              {isSubmitting
                ? "Salvando..."
                : isEditMode
                ? "Salvar Alterações"
                : "Adicionar Material"}
            </Button>
          )}
        </Box>
      </Box>
    </Drawer>
  );
}
