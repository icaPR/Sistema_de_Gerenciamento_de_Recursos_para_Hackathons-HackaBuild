import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  MaterialReactTable,
  type MRT_ColumnDef,
  type MRT_Row,
} from "material-react-table";
import { MRT_Localization_PT_BR } from "material-react-table/locales/pt-BR";
import {
  Box,
  Button,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Delete,
  Add,
  Edit,
  Visibility,
  VolunteerActivism,
  Public,
  Lock,
} from "@mui/icons-material";
import { useTheme } from "styled-components";
import { useProject, type Donation } from "../../contexts/ProjectContext";
import { api } from "../../services/api";
import { DonationDrawer } from "./DonationDrawer";

type Props = {
  canManage: boolean;
  projectId?: string;
};

export function DonationsTable({ canManage, projectId }: Props) {
  const theme = useTheme();
  const isLight = theme.mode === "light";
  const { projectId: routeProjectId } = useParams<{ projectId: string }>();
  const { project, donations, refetchDonations } = useProject();

  const currentProjectId = projectId || routeProjectId || project?.project_id;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(
    null
  );
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setSelectedDonation(null);
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (donation: Donation) => {
    setSelectedDonation(donation);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedDonation(null);
  };

  const handleDeleteDonation = async (
    row: MRT_Row<Donation>,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    const donorName = row.original.donor_name || "esta doação";
    const confirmed = window.confirm(
      `Deseja realmente remover o registro de doação de "${donorName}"?`
    );
    if (!confirmed) return;

    setIsDeletingId(row.original.donation_id);
    try {
      await api.delete(`/donations/${row.original.donation_id}`);
      if (refetchDonations) {
        await refetchDonations();
      }
    } catch (error: any) {
      console.error("Erro ao deletar doação:", error);
      alert(
        error.response?.data?.message ||
          error.message ||
          "Não foi possível remover a doação."
      );
    } finally {
      setIsDeletingId(null);
    }
  };

  // Total arrecadado acumulado
  const totalArrecadado = useMemo(() => {
    return (donations || []).reduce((acc, d) => {
      const val = Number(d.amount) || 0;
      return acc + (Number.isNaN(val) ? 0 : val);
    }, 0);
  }, [donations]);

  // Colunas da Tabela
  const columns = useMemo<MRT_ColumnDef<Donation>[]>(
    () => [
      {
        accessorKey: "donor_name",
        header: "Doador / Patrocinador",
        size: 240,
        Cell: ({ cell }) => (
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: "8px",
                backgroundColor: isLight
                  ? "rgba(59, 132, 8, 0.1)"
                  : "rgba(204, 243, 129, 0.12)",
                color: isLight ? theme.secondary : "#ccf381",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.85rem",
              }}
            >
              <VolunteerActivism sx={{ fontSize: "1rem" }} />
            </Box>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "0.925rem",
                color: isLight ? theme.text : "#ffffff",
              }}
            >
              {cell.getValue<string>()}
            </Typography>
          </Box>
        ),
      },
      {
        accessorKey: "amount",
        header: "Valor (R$)",
        size: 160,
        Cell: ({ cell }) => (
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: "0.95rem",
              color: isLight ? theme.secondary : "#ccf381",
            }}
          >
            {(Number(cell.getValue<number | string>()) || 0).toLocaleString(
              "pt-BR",
              {
                style: "currency",
                currency: "BRL",
              }
            )}
          </Typography>
        ),
      },
      {
        accessorKey: "donation_date",
        header: "Data",
        size: 140,
        Cell: ({ cell }) => {
          const val = cell.getValue<string>();
          return val ? (
            <Typography
              sx={{
                fontSize: "0.85rem",
                color: isLight ? theme.textSecondary : "#cbd5e1",
              }}
            >
              {new Date(val).toLocaleDateString("pt-BR", {
                timeZone: "UTC",
              })}
            </Typography>
          ) : (
            <span style={{ color: isLight ? theme.textMuted : "#64748b" }}>
              -
            </span>
          );
        },
      },
      {
        accessorKey: "is_public",
        header: "Visibilidade",
        size: 140,
        Cell: ({ cell }) => {
          const isPub = Boolean(cell.getValue());
          return (
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                px: "0.7rem",
                py: "0.25rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: 700,
                backgroundColor: isPub
                  ? isLight
                    ? "rgba(59, 132, 8, 0.12)"
                    : "rgba(204, 243, 129, 0.15)"
                  : isLight
                  ? "rgba(100, 116, 139, 0.12)"
                  : "rgba(148, 163, 184, 0.12)",
                color: isPub
                  ? isLight
                    ? theme.secondary
                    : "#ccf381"
                  : isLight
                  ? theme.textMuted
                  : "#94a3b8",
                border: isPub
                  ? `1px solid ${
                      isLight
                        ? "rgba(59, 132, 8, 0.3)"
                        : "rgba(204, 243, 129, 0.3)"
                    }`
                  : `1px solid ${
                      isLight
                        ? "rgba(100, 116, 139, 0.2)"
                        : "rgba(148, 163, 184, 0.2)"
                    }`,
              }}
            >
              {isPub ? (
                <Public sx={{ fontSize: 13 }} />
              ) : (
                <Lock sx={{ fontSize: 13 }} />
              )}
              {isPub ? "Pública" : "Privada"}
            </Box>
          );
        },
      },
      {
        accessorKey: "notes",
        header: "Observações",
        size: 220,
        Cell: ({ cell }) => (
          <Typography
            sx={{
              color: isLight ? theme.textMuted : "#94a3b8",
              fontSize: "0.825rem",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "200px",
            }}
          >
            {cell.getValue<string>() || "-"}
          </Typography>
        ),
      },
      {
        accessorKey: "recorder_name",
        header: "Registrado por",
        size: 150,
        Cell: ({ cell }) => (
          <Typography
            sx={{
              color: isLight ? theme.primary : "#a78bfa",
              fontSize: "0.825rem",
              fontWeight: 500,
            }}
          >
            {cell.getValue<string>() || "Sistema"}
          </Typography>
        ),
      },
    ],
    [isLight, theme]
  );

  return (
    <>
      <MaterialReactTable
        columns={columns}
        data={donations || []}
        localization={MRT_Localization_PT_BR}
        enableColumnResizing={false}
        enableRowActions={true}
        positionActionsColumn="last"
        renderRowActions={({ row }) => (
          <Box
            sx={{ display: "flex", gap: "0.25rem", alignItems: "center" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Tooltip
              title={canManage ? "Editar Detalhes" : "Visualizar Detalhes"}
            >
              <IconButton
                size="small"
                onClick={() => handleOpenEdit(row.original)}
                sx={{
                  color: isLight ? theme.primary : "#ccf381",
                  "&:hover": {
                    backgroundColor: isLight
                      ? "rgba(88, 63, 230, 0.1)"
                      : "rgba(204, 243, 129, 0.12)",
                  },
                }}
              >
                {canManage ? (
                  <Edit fontSize="small" />
                ) : (
                  <Visibility fontSize="small" />
                )}
              </IconButton>
            </Tooltip>

            {canManage && (
              <Tooltip title="Excluir Doação">
                <IconButton
                  size="small"
                  disabled={isDeletingId === row.original.donation_id}
                  onClick={(e) => handleDeleteDonation(row, e)}
                  sx={{
                    color: "#ef4444",
                    "&:hover": {
                      backgroundColor: "rgba(239, 68, 68, 0.15)",
                    },
                    "&:disabled": { opacity: 0.5 },
                  }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        )}
        renderTopToolbarCustomActions={() => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              flexWrap: "wrap",
              gap: "1rem",
              py: "0.25rem",
            }}
          >
            {canManage && (
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleOpenCreate}
                sx={{
                  background: isLight
                    ? "linear-gradient(135deg, #583fe6 0%, #4831d4 100%)"
                    : "linear-gradient(135deg, #8b7fe4 0%, #583fe6 100%)",
                  color: "#ffffff",
                  fontWeight: 700,
                  borderRadius: "10px",
                  textTransform: "none",
                  px: "1.35rem",
                  py: "0.55rem",
                  fontSize: "0.875rem",
                  boxShadow: "0 8px 20px -4px rgba(88, 63, 230, 0.45)",
                  "&:hover": {
                    background: isLight ? "#4831d4" : "#755ef3",
                  },
                }}
              >
                Adicionar Doação
              </Button>
            )}

            {/* Resumo Rápido no Topo */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: "1rem",
                ml: "auto",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: isLight ? theme.textSecondary : "#94a3b8",
                  fontSize: "0.825rem",
                }}
              >
                <strong>{donations?.length || 0}</strong> doações registradas
              </Typography>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  px: "0.85rem",
                  py: "0.35rem",
                  borderRadius: "8px",
                  backgroundColor: isLight
                    ? "rgba(59, 132, 8, 0.08)"
                    : "rgba(204, 243, 129, 0.1)",
                  border: `1px solid ${
                    isLight
                      ? "rgba(59, 132, 8, 0.25)"
                      : "rgba(204, 243, 129, 0.25)"
                  }`,
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: isLight ? theme.textSecondary : "#cbd5e1",
                  }}
                >
                  Arrecadado:
                </span>
                <span
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 800,
                    color: isLight ? theme.secondary : "#ccf381",
                  }}
                >
                  {totalArrecadado.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </span>
              </Box>
            </Box>
          </Box>
        )}
        muiTablePaperProps={{
          sx: {
            backgroundColor: isLight ? "#ffffff" : "rgba(24, 16, 69, 0.95)",
            backdropFilter: "blur(12px)",
            border: `1px solid ${
              isLight ? theme.borderCard : "rgba(138, 43, 226, 0.25)"
            }`,
            borderRadius: "20px",
            boxShadow: isLight
              ? "0 10px 30px -5px rgba(88, 63, 230, 0.08), 0 4px 12px rgba(0, 0, 0, 0.03)"
              : "0 25px 60px -15px rgba(0, 0, 0, 0.45)",
            overflow: "hidden",
          },
        }}
        muiTableContainerProps={{
          sx: {
            backgroundColor: "transparent",
            maxHeight: "calc(100vh - 280px)",
            overflowX: "auto",
          },
        }}
        muiTableHeadCellProps={{
          sx: {
            backgroundColor: isLight
              ? theme.tableHeaderBackground
              : "rgba(31, 20, 84, 0.95)",
            color: isLight ? theme.text : "#ffffff",
            fontWeight: 700,
            fontSize: "0.825rem",
            letterSpacing: "0.02em",
            borderBottom: `1px solid ${
              isLight ? "rgba(107, 70, 193, 0.15)" : "rgba(138, 43, 226, 0.3)"
            }`,
            py: "1rem",
          },
        }}
        muiTableBodyCellProps={{
          sx: {
            color: isLight ? theme.textSecondary : "#cbd5e1",
            fontSize: "0.875rem",
            borderBottom: `1px solid ${
              isLight
                ? "rgba(107, 70, 193, 0.08)"
                : "rgba(255, 255, 255, 0.05)"
            }`,
            backgroundColor: "transparent",
            py: "0.85rem",
          },
        }}
        muiTableBodyRowProps={({ row }) => ({
          onClick: () => handleOpenEdit(row.original),
          sx: {
            cursor: "pointer",
            backgroundColor: "transparent",
            transition: "background-color 0.15s ease",
            "&:hover": {
              backgroundColor: `${theme.tableRowHover} !important`,
            },
          },
        })}
        muiTopToolbarProps={{
          sx: {
            backgroundColor: isLight ? "#faf9fe" : "rgba(20, 13, 58, 0.85)",
            borderBottom: `1px solid ${
              isLight
                ? "rgba(107, 70, 193, 0.12)"
                : "rgba(255, 255, 255, 0.06)"
            }`,
            p: "0.85rem 1.25rem",
          },
        }}
        muiBottomToolbarProps={{
          sx: {
            backgroundColor: isLight ? "#faf9fe" : "rgba(20, 13, 58, 0.85)",
            borderTop: `1px solid ${
              isLight
                ? "rgba(107, 70, 193, 0.12)"
                : "rgba(255, 255, 255, 0.06)"
            }`,
            color: isLight ? theme.textMuted : "#94a3b8",
            "& .MuiTablePagination-root": {
              color: isLight ? theme.textSecondary : "#94a3b8",
            },
            "& .MuiIconButton-root": {
              color: isLight ? theme.primary : "#cbd5e1",
            },
          },
        }}
      />

      {/* Drawer Lateral de Detalhes & Edição de Doação */}
      <DonationDrawer
        open={isDrawerOpen}
        donation={selectedDonation}
        canManage={canManage}
        projectId={currentProjectId!}
        onClose={handleCloseDrawer}
        onSaveSuccess={async () => {
          if (refetchDonations) {
            await refetchDonations();
          }
        }}
      />
    </>
  );
}

export default DonationsTable;
