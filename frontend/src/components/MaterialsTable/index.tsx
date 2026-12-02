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
  Link,
  Tooltip,
  Typography,
  Chip,
} from "@mui/material";
import {
  Delete,
  Add,
  Edit,
  OpenInNew,
  Visibility,
} from "@mui/icons-material";
import { useTheme } from "styled-components";
import { useProject } from "../../contexts/ProjectContext";
import { api } from "../../services/api";
import { MaterialDrawer, type Material } from "./MaterialDrawer";

type Props = {
  canManage: boolean;
  projectId?: string;
};

export function MaterialsTable({ canManage, projectId }: Props) {
  const theme = useTheme();
  const isLight = theme.mode === "light";
  const { projectId: routeProjectId } = useParams<{ projectId: string }>();
  const { project, materials, refetchMaterials } = useProject();

  const currentProjectId = projectId || routeProjectId || project?.project_id;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null
  );
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setSelectedMaterial(null);
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (material: Material) => {
    setSelectedMaterial(material);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedMaterial(null);
  };

  const handleDeleteMaterial = async (row: MRT_Row<Material>, e: React.MouseEvent) => {
    e.stopPropagation();
    const material = row.original;
    if (
      !window.confirm(
        `Tem certeza que deseja remover o item "${material.item}"?`
      )
    ) {
      return;
    }

    setIsDeletingId(material.item_id);
    try {
      await api.delete(`/materials/${material.item_id}`);
      if (refetchMaterials) {
        await refetchMaterials();
      }
    } catch (error: any) {
      console.error("Falha ao remover material:", error);
      alert(
        error.response?.data?.error ||
          error.message ||
          "Ocorreu um erro ao excluir o material."
      );
    } finally {
      setIsDeletingId(null);
    }
  };

  // Cálculos de resumo
  const totalGeral = useMemo(() => {
    return (materials || []).reduce((acc, m) => {
      const vTotal =
        m.valor_total !== undefined && m.valor_total !== null
          ? Number(m.valor_total)
          : (Number(m.quantidade) || 0) * (Number(m.valor_unitario) || 0) +
            (Number(m.frete) || 0);
      return acc + (Number.isNaN(vTotal) ? 0 : vTotal);
    }, 0);
  }, [materials]);

  // Colunas Enxutas (Visão Geral Eficiente sem necessidade de scroll horizontal)
  const columns = useMemo<MRT_ColumnDef<Material>[]>(
    () => [
      {
        accessorKey: "item",
        header: "Item / Recurso",
        size: 260,
        Cell: ({ row }) => {
          const m = row.original;
          const subInfo = [m.tipo, m.setor].filter(Boolean).join(" • ");
          return (
            <Box sx={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <Box
                sx={{
                  fontWeight: 700,
                  fontSize: "0.925rem",
                  color: isLight ? theme.text : "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>{m.item}</span>
                {m.link_do_produto && (
                  <Tooltip title="Possui link de compra">
                    <Link
                      href={m.link_do_produto}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      sx={{
                        color: isLight ? theme.primary : "#ccf381",
                        display: "inline-flex",
                        alignItems: "center",
                        "&:hover": { opacity: 0.8 },
                      }}
                    >
                      <OpenInNew sx={{ fontSize: "0.85rem" }} />
                    </Link>
                  </Tooltip>
                )}
              </Box>
              {subInfo ? (
                <Typography
                  variant="caption"
                  sx={{
                    color: isLight ? theme.textMuted : "#94a3b8",
                    fontSize: "0.775rem",
                  }}
                >
                  {subInfo}
                </Typography>
              ) : null}
            </Box>
          );
        },
      },
      {
        accessorKey: "quantidade",
        header: "Qtd.",
        size: 90,
        Cell: ({ row }) => {
          const m = row.original;
          return (
            <Box
              sx={{
                fontWeight: 600,
                color: isLight ? theme.text : "#e2e8f0",
                fontSize: "0.875rem",
              }}
            >
              {m.quantidade}{" "}
              <span
                style={{
                  fontSize: "0.75rem",
                  color: isLight ? theme.textMuted : "#94a3b8",
                  fontWeight: 500,
                }}
              >
                {m.unidade || "un"}
              </span>
            </Box>
          );
        },
      },
      {
        accessorKey: "valor_total",
        header: "Custo Total",
        size: 150,
        Cell: ({ row }) => {
          const m = row.original;
          const qtd = Number(m.quantidade) || 0;
          const unit = Number(m.valor_unitario) || 0;
          const frete = Number(m.frete) || 0;
          const total =
            m.valor_total !== undefined && m.valor_total !== null
              ? Number(m.valor_total)
              : qtd * unit + frete;

          const detalhesCalculo = `${qtd} ${m.unidade || "un"} × ${unit.toLocaleString(
            "pt-BR",
            { style: "currency", currency: "BRL" }
          )}${
            frete > 0
              ? ` + Frete: ${frete.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}`
              : ""
          }`;

          return (
            <Tooltip title={detalhesCalculo} arrow placement="top">
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.925rem",
                    color: isLight ? theme.primaryDark : "#ccf381",
                  }}
                >
                  {total.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </Typography>
                {unit > 0 && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: isLight ? theme.textMuted : "#94a3b8",
                      fontSize: "0.725rem",
                    }}
                  >
                    {unit.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}{" "}
                    / un
                  </Typography>
                )}
              </Box>
            </Tooltip>
          );
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        size: 140,
        Cell: ({ cell }) => {
          const status = cell.getValue<string>() || "pendente";
          const statusMap: Record<
            string,
            { bg: string; color: string; border: string; label: string }
          > = {
            pendente: {
              bg: isLight
                ? "rgba(245, 158, 11, 0.12)"
                : "rgba(245, 158, 11, 0.15)",
              color: isLight ? "#b45309" : "#fbbf24",
              border: isLight
                ? "rgba(245, 158, 11, 0.35)"
                : "rgba(245, 158, 11, 0.35)",
              label: "Pendente",
            },
            em_andamento: {
              bg: isLight
                ? "rgba(88, 63, 230, 0.1)"
                : "rgba(139, 127, 228, 0.18)",
              color: isLight ? theme.primary : "#c4b5fd",
              border: isLight
                ? "rgba(88, 63, 230, 0.3)"
                : "rgba(139, 127, 228, 0.4)",
              label: "Em Andamento",
            },
            concluido: {
              bg: isLight
                ? "rgba(16, 185, 129, 0.12)"
                : "rgba(16, 185, 129, 0.18)",
              color: isLight ? "#047857" : "#34d399",
              border: isLight
                ? "rgba(16, 185, 129, 0.3)"
                : "rgba(16, 185, 129, 0.4)",
              label: "Concluído",
            },
            cancelado: {
              bg: isLight
                ? "rgba(239, 68, 68, 0.1)"
                : "rgba(239, 68, 68, 0.15)",
              color: isLight ? "#dc2626" : "#f87171",
              border: isLight
                ? "rgba(239, 68, 68, 0.3)"
                : "rgba(239, 68, 68, 0.35)",
              label: "Cancelado",
            },
          };
          const conf = statusMap[status] || statusMap.pendente;
          return (
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                px: "0.75rem",
                py: "0.25rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: 700,
                backgroundColor: conf.bg,
                color: conf.color,
                border: `1px solid ${conf.border}`,
              }}
            >
              {conf.label}
            </Box>
          );
        },
      },
      {
        accessorKey: "etapa",
        header: "Etapa",
        size: 140,
        Cell: ({ cell }) => {
          const val = cell.getValue<string>();
          return val ? (
            <Chip
              label={val}
              size="small"
              sx={{
                backgroundColor: isLight
                  ? "rgba(88, 63, 230, 0.08)"
                  : "rgba(255, 255, 255, 0.06)",
                color: isLight ? theme.primaryDark : "#cbd5e1",
                border: `1px solid ${
                  isLight
                    ? "rgba(88, 63, 230, 0.18)"
                    : "rgba(255, 255, 255, 0.1)"
                }`,
                fontWeight: 600,
                fontSize: "0.75rem",
              }}
            />
          ) : (
            <span style={{ color: isLight ? theme.textMuted : "#64748b" }}>
              -
            </span>
          );
        },
      },
      {
        accessorKey: "tempo_de_entrega",
        header: "Prazo de Entrega",
        size: 140,
        Cell: ({ cell }) => {
          const prazo = cell.getValue<string>();
          return prazo ? (
            <Typography
              sx={{
                fontSize: "0.825rem",
                color: isLight ? theme.textSecondary : "#cbd5e1",
                fontWeight: 500,
              }}
            >
              {prazo}
            </Typography>
          ) : (
            <span style={{ color: isLight ? theme.textMuted : "#64748b" }}>
              -
            </span>
          );
        },
      },
    ],
    [isLight, theme]
  );

  return (
    <>
      <MaterialReactTable
        columns={columns}
        data={materials || []}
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
              <Tooltip title="Excluir Recurso">
                <IconButton
                  size="small"
                  disabled={isDeletingId === row.original.item_id}
                  onClick={(e) => handleDeleteMaterial(row, e)}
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
                Adicionar Material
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
                <strong>{materials?.length || 0}</strong> itens cadastrados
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
                    ? "rgba(88, 63, 230, 0.08)"
                    : "rgba(204, 243, 129, 0.1)",
                  border: `1px solid ${
                    isLight
                      ? "rgba(88, 63, 230, 0.2)"
                      : "rgba(204, 243, 129, 0.2)"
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
                  Total:
                </span>
                <span
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 800,
                    color: isLight ? theme.primary : "#ccf381",
                  }}
                >
                  {totalGeral.toLocaleString("pt-BR", {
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

      {/* Drawer Lateral de Detalhes & Edição */}
      <MaterialDrawer
        open={isDrawerOpen}
        material={selectedMaterial}
        canManage={canManage}
        projectId={currentProjectId!}
        onClose={handleCloseDrawer}
        onSaveSuccess={async () => {
          if (refetchMaterials) {
            await refetchMaterials();
          }
        }}
      />
    </>
  );
}
