import React, { useState, useEffect, useMemo } from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  FormControlLabel,
  Switch,
  CircularProgress,
  Divider,
  Paper,
  Tooltip,
} from "@mui/material";
import {
  Close,
  Save,
  Delete,
  Add,
  VolunteerActivism,
  Public,
  Lock,
  Notes,
  Person,
} from "@mui/icons-material";
import { useTheme } from "styled-components";
import { api } from "../../services/api";
import type { Donation } from "../../contexts/ProjectContext";

type DonationDrawerProps = {
  open: boolean;
  donation: Donation | null;
  canManage: boolean;
  projectId: string;
  onClose: () => void;
  onSaveSuccess: () => Promise<void> | void;
};

export function DonationDrawer({
  open,
  donation,
  canManage,
  projectId,
  onClose,
  onSaveSuccess,
}: DonationDrawerProps) {
  const theme = useTheme();
  const isLight = theme.mode === "light";
  const isEditMode = Boolean(donation && donation.donation_id);

  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [donationDate, setDonationDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [notes, setNotes] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (donation) {
      setDonorName(donation.donor_name || "");
      setAmount(donation.amount !== undefined && donation.amount !== null ? donation.amount : "");
      if (donation.donation_date) {
        
        try {
          const d = new Date(donation.donation_date);
          setDonationDate(d.toISOString().split("T")[0]);
        } catch {
          setDonationDate(donation.donation_date);
        }
      } else {
        setDonationDate(new Date().toISOString().split("T")[0]);
      }
      setNotes(donation.notes || "");
      setIsPublic(donation.is_public !== false);
    } else {
      setDonorName("");
      setAmount("");
      setDonationDate(new Date().toISOString().split("T")[0]);
      setNotes("");
      setIsPublic(true);
    }
    setErrors({});
  }, [donation, open]);

  const numAmount = useMemo(() => Number(amount) || 0, [amount]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!canManage) return;

    const newErrors: Record<string, string> = {};
    if (!donorName.trim()) {
      newErrors.donorName = "O nome do doador ou patrocinador é obrigatório.";
    }
    if (amount === "" || Number(amount) <= 0) {
      newErrors.amount = "O valor deve ser maior que R$ 0,00.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const payload = {
      project_id: projectId,
      donor_name: donorName.trim(),
      amount: Number(amount),
      donation_date: donationDate || undefined,
      notes: notes.trim() || undefined,
      is_public: isPublic,
    };

    try {
      if (isEditMode && donation?.donation_id) {
        await api.put(`/donations/${donation.donation_id}`, payload);
      } else {
        await api.post("/donations", payload);
      }

      await onSaveSuccess();
      onClose();
    } catch (err: any) {
      console.error("Erro ao salvar doação:", err);
      alert(
        err.response?.data?.message ||
          err.message ||
          "Ocorreu um erro ao registrar a doação."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Excluir
  const handleDelete = async () => {
    if (!isEditMode || !donation?.donation_id || !canManage) return;

    const confirmDelete = window.confirm(
      `Deseja realmente remover o registro de doação de "${donation.donor_name}"?`
    );
    if (!confirmDelete) return;

    setIsDeleting(true);
    try {
      await api.delete(`/donations/${donation.donation_id}`);
      await onSaveSuccess();
      onClose();
    } catch (err: any) {
      console.error("Erro ao excluir doação:", err);
      alert(
        err.response?.data?.message ||
          err.message ||
          "Não foi possível remover a doação."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: "520px", md: "560px" },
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
                ? "rgba(59, 132, 8, 0.1)"
                : "rgba(204, 243, 129, 0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: isLight ? theme.secondary : "#ccf381",
              border: `1px solid ${
                isLight ? "rgba(59, 132, 8, 0.25)" : "rgba(204, 243, 129, 0.3)"
              }`,
            }}
          >
            <VolunteerActivism />
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: "1.15rem",
                color: isLight ? theme.text : "#ffffff",
              }}
            >
              {isEditMode ? "Detalhes da Doação" : "Nova Doação / Patrocínio"}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: isLight ? theme.textMuted : "#94a3b8",
                fontSize: "0.825rem",
              }}
            >
              {isEditMode
                ? "Visualize ou altere os dados desta contribuição financeira."
                : "Registre um novo aporte ou patrocínio para o hackathon."}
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

      {/* 2. Conteúdo Rolável do Formulário */}
      <Box
        component="form"
        id="donation-drawer-form"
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
        {/* Card Destaque Financeiro */}
        <Paper
          elevation={0}
          sx={{
            p: "1.25rem",
            borderRadius: "14px",
            backgroundColor: isLight
              ? "rgba(59, 132, 8, 0.06)"
              : "rgba(204, 243, 129, 0.1)",
            border: `1px solid ${
              isLight ? "rgba(59, 132, 8, 0.2)" : "rgba(204, 243, 129, 0.25)"
            }`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "0.75rem",
                textTransform: "uppercase",
                fontWeight: 700,
                color: isLight ? theme.secondary : "#ccf381",
                letterSpacing: "0.05em",
              }}
            >
              Valor da Contribuição
            </Typography>
            <Typography
              sx={{
                fontSize: "1.65rem",
                fontWeight: 800,
                color: isLight ? theme.secondary : "#ccf381",
                lineHeight: 1.2,
                mt: 0.25,
              }}
            >
              {numAmount.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              px: "0.75rem",
              py: "0.35rem",
              borderRadius: "9999px",
              fontSize: "0.75rem",
              fontWeight: 700,
              backgroundColor: isPublic
                ? "rgba(16, 185, 129, 0.15)"
                : "rgba(100, 116, 139, 0.15)",
              color: isPublic ? "#10b981" : "#94a3b8",
              border: `1px solid ${
                isPublic ? "rgba(16, 185, 129, 0.3)" : "rgba(100, 116, 139, 0.25)"
              }`,
            }}
          >
            {isPublic ? <Public sx={{ fontSize: 14 }} /> : <Lock sx={{ fontSize: 14 }} />}
            {isPublic ? "Pública" : "Privada"}
          </Box>
        </Paper>

        {/* SEÇÃO 1: Identificação do Doador */}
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
            <Person fontSize="small" /> 1. Doador & Valor
          </Typography>

          <TextField
            label="Nome do Doador / Patrocinador"
            placeholder="Ex: Ana Souza, Google Cloud, Financiador Anônimo..."
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            required
            fullWidth
            disabled={!canManage || isSubmitting}
            error={!!errors.donorName}
            helperText={errors.donorName}
            size="small"
          />

          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <TextField
              label="Valor (R$)"
              type="number"
              placeholder="0,00"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value === "" ? "" : Number(e.target.value))
              }
              required
              disabled={!canManage || isSubmitting}
              error={!!errors.amount}
              helperText={errors.amount}
              size="small"
              slotProps={{ htmlInput: { min: 0.01, step: "0.01" } }}
            />

            <TextField
              label="Data da Doação"
              type="date"
              value={donationDate}
              onChange={(e) => setDonationDate(e.target.value)}
              disabled={!canManage || isSubmitting}
              size="small"
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Box>
        </Box>

        <Divider
          sx={{
            borderColor: isLight
              ? "rgba(107, 70, 193, 0.12)"
              : "rgba(255, 255, 255, 0.08)",
          }}
        />

        {/* SEÇÃO 2: Visibilidade & Observações */}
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
            <Notes fontSize="small" /> 2. Visibilidade & Observações
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: "1rem 1.25rem",
              borderRadius: "12px",
              backgroundColor: isLight
                ? "rgba(88, 63, 230, 0.04)"
                : "rgba(255, 255, 255, 0.03)",
              border: `1px solid ${
                isLight ? "rgba(107, 70, 193, 0.12)" : "rgba(255, 255, 255, 0.06)"
              }`,
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  disabled={!canManage || isSubmitting}
                  color="secondary"
                />
              }
              label={
                <Box>
                  <Typography
                    sx={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: isLight ? theme.text : "#ffffff",
                    }}
                  >
                    Exibir esta doação publicamente
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.775rem",
                      color: isLight ? theme.textMuted : "#94a3b8",
                    }}
                  >
                    Quando ativado, o nome do doador e o valor aparecerão na página pública do projeto.
                  </Typography>
                </Box>
              }
            />
          </Paper>

          <TextField
            label="Observações / Finalidade do Recurso"
            placeholder="Ex: Aporte destinado à alimentação da equipe, comprovante via PIX, observações..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            multiline
            rows={3}
            disabled={!canManage || isSubmitting}
            fullWidth
            size="small"
          />

          {isEditMode && donation?.recorder_name && (
            <Typography
              variant="caption"
              sx={{
                color: isLight ? theme.textMuted : "#94a3b8",
                fontSize: "0.75rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              Registrado por:{" "}
              <strong style={{ color: isLight ? theme.primary : "#c4b5fd" }}>
                {donation.recorder_name}
              </strong>
            </Typography>
          )}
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
          <Tooltip title="Excluir este registro de doação">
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
              form="donation-drawer-form"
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
                : "Registrar Doação"}
            </Button>
          )}
        </Box>
      </Box>
    </Drawer>
  );
}
