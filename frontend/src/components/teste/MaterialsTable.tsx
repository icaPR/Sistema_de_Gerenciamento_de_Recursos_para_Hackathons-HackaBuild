import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  MaterialReactTable,
  useMaterialReactTable,
  type MRT_ColumnDef,
  type MRT_Row,
  type MRT_TableOptions,
} from "material-react-table";
import { Box, Button, IconButton } from "@mui/material";
import { Edit, Delete, Save, Add } from "@mui/icons-material";
import { useProject } from "../../contexts/ProjectContext"; 
import type { MaterialProps } from "../../contexts/ProjectContext"; 

interface MaterialsTableProps {
  canManage: boolean;
}

type ChangeSet = {
  newItems: MaterialProps[];
  updatedItems: Record<string, MaterialProps>; 
  deletedItemIds: string[];
};

export const MaterialsTableT: React.FC<MaterialsTableProps> = ({
  canManage,
}) => {
  const { projectId } = useParams<{ projectId: string }>();
  const { materials, fetchProjectData } = useProject();

  const [localMaterials, setLocalMaterials] = useState<MaterialProps[]>([]);

  const [changeSet, setChangeSet] = useState<ChangeSet>({
    newItems: [],
    updatedItems: {},
    deletedItemIds: [],
  });

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLocalMaterials(materials);
    
    setChangeSet({ newItems: [], updatedItems: {}, deletedItemIds: [] });
  }, [materials]);

  const columns = useMemo<MRT_ColumnDef<MaterialProps>[]>(
    () => [
      {
        accessorKey: "item",
        header: "Item",
        
        muiTableBodyCellEditTextFieldProps: {
          required: true,
          variant: "outlined",
        },
      },
      {
        accessorKey: "descricao",
        header: "Descrição",
        muiTableBodyCellEditTextFieldProps: {
          variant: "outlined",
        },
      },
      {
        accessorKey: "quantidade",
        header: "Qtd.",
        muiTableBodyCellEditTextFieldProps: {
          type: "number",
          required: true,
          variant: "outlined",
        },
      },
      {
        accessorKey: "valor_unitario",
        header: "Vlr. Unitário",
        muiTableBodyCellEditTextFieldProps: {
          type: "number",
          variant: "outlined",
        },
        
        Cell: ({ cell }) =>
          cell.getValue<number>()?.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          }),
      },
      
    ],
    []
  );


  
  const handleCreateRow: MRT_TableOptions<MaterialProps>["onCreatingRowSave"] =
    ({ values, exitCreatingMode }) => {
      const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`; // Cria um ID temporário local
      const newItem = {
        ...values,
        item_id: tempId,
        // Garante que 'quantidade' seja um número, mesmo que o input falhe
        quantidade: Number(values.quantidade) || 0,
      } as MaterialProps;

      // Adiciona ao estado de 'novos'
      setChangeSet((prev) => ({
        ...prev,
        newItems: [...prev.newItems, newItem],
      }));

      // Adiciona à tabela local para exibição
      setLocalMaterials((prev) => [...prev, newItem]);
      exitCreatingMode();
    };

  // Salva uma LINHA EXISTENTE (modo 'edit')
  const handleEditRow: MRT_TableOptions<MaterialProps>["onEditingRowSave"] = ({
    row,
    values,
    exitEditingMode,
  }) => {
    const updatedMaterial = {
      ...row.original,
      ...values,
      quantidade: Number(values.quantidade) || 0,
    } as MaterialProps;
    const { item_id } = updatedMaterial;

    // Atualiza a tabela local
    setLocalMaterials((prev) =>
      prev.map((m) => (m.item_id === item_id ? updatedMaterial : m))
    );

    // Se for um item novo (ID temporário), atualiza no array 'newItems'
    if (item_id.startsWith("temp-")) {
      setChangeSet((prev) => ({
        ...prev,
        newItems: prev.newItems.map((item) =>
          item.item_id === item_id ? updatedMaterial : item
        ),
      }));
    }
    // Se for um item existente, adiciona/atualiza no objeto 'updatedItems'
    else {
      setChangeSet((prev) => ({
        ...prev,
        updatedItems: {
          ...prev.updatedItems,
          [item_id]: updatedMaterial,
        },
      }));
    }

    exitEditingMode();
  };

  // Deleta uma linha
  const handleDeleteRow = (row: MRT_Row<MaterialProps>) => {
    if (
      !window.confirm(
        `Tem certeza que deseja excluir o item: ${row.original.item}?`
      )
    ) {
      return;
    }

    const { item_id } = row.original;

    // Remove da tabela local
    setLocalMaterials((prev) => prev.filter((m) => m.item_id !== item_id));

    // Se era um item novo (ID temp), apenas remove de 'newItems'
    if (item_id.startsWith("temp-")) {
      setChangeSet((prev) => ({
        ...prev,
        newItems: prev.newItems.filter((item) => item.item_id !== item_id),
      }));
    }
    // Se era um item existente, adiciona em 'deletedItemIds'
    else {
      setChangeSet((prev) => {
        const { [item_id]: _removed, ...remaining } = prev.updatedItems;
        return {
          ...prev,
          deletedItemIds: [...prev.deletedItemIds, item_id],
          // Remove de 'updatedItems' se estava lá (evita conflito)
          updatedItems: remaining as Record<string, MaterialProps>,
        };
      });
    }
  };

  // --- Lógica para SALVAR TUDO ---
  const handleSaveChanges = async () => {
    setIsSaving(true);
    setError(null); // Limpa erros antigos

    const { newItems, updatedItems, deletedItemIds } = changeSet;

    // NOTA: Baseado nas suas rotas, estou assumindo a seguinte estrutura:
    // CREATE: POST /materials/project/:projectId
    // UPDATE: PUT /materials/:itemId/project/:projectId
    // DELETE: DELETE /materials/:itemId/project/:projectId
    // Se suas rotas forem diferentes (ex: o prefixo não for /materials), ajuste as URLs abaixo.

    try {
      // 1. Deletar itens
      const deletePromises = deletedItemIds.map((id) =>
        axios.delete(`http:
      );

      const updatePromises = Object.values(updatedItems)
        .filter(Boolean)
        .map((item) => {
          const {
            item_id, 
            creator_name, 
            created_at, 
            updated_at, 
            ...payload 
          } = item; 

          return axios.put(
            `http://localhost:3000/materials/${item.item_id}`,
            payload
          );
        });

      // 3. Criar novos itens
      const createPromises = newItems.map((item) => {
        // Remove o ID temporário antes de enviar
        const { item_id, ...newItemData } = item;
        return axios.post(
          `http:
          newItemData
        );
      });

      const results = await Promise.allSettled([
        ...deletePromises,
        ...updatePromises,
        ...createPromises,
      ]);

      const failedRequests = results.filter((res) => res.status === "rejected");
      if (failedRequests.length > 0) {
        console.error("Algumas alterações falharam:", failedRequests);
        
        alert("Algumas alterações falharam. A lista será recarregada.");
      } else {
        alert("Alterações salvas com sucesso!");
      }
    } catch (err) {
      console.error("Erro ao salvar alterações:", err);
      alert("Ocorreu um erro geral ao salvar. Tente novamente.");
    } finally {
      setIsSaving(false);
      
      if (projectId) {
        fetchProjectData(projectId);
      }
      
    }
  };

  const table = useMaterialReactTable({
    columns,
    data: localMaterials,
    getRowId: (row) => row.item_id, 
    enableEditing: canManage, 
    createDisplayMode: "row", 
    onCreatingRowSave: handleCreateRow,
    onEditingRowSave: handleEditRow,

    renderRowActions: ({ row, table }) => (
      <Box sx={{ display: "flex", gap: "0.5rem" }}>
        <IconButton
          color="primary"
          onClick={() => table.setEditingRow(row)} 
        >
          <Edit />
        </IconButton>
        <IconButton color="error" onClick={() => handleDeleteRow(row)}>
          <Delete />
        </IconButton>
      </Box>
    ),

    renderTopToolbarCustomActions: ({ table }) => {
      const hasChanges =
        changeSet.newItems.length > 0 ||
        Object.keys(changeSet.updatedItems).length > 0 ||
        changeSet.deletedItemIds.length > 0;

      return (
        <Box sx={{ display: "flex", gap: "1rem", p: "0.5rem" }}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => table.setCreatingRow(true)} 
          >
            Adicionar Item
          </Button>
          <Button
            variant="contained"
            color="success"
            startIcon={<Save />}
            onClick={handleSaveChanges}
            disabled={!hasChanges || isSaving}
          >
            {isSaving ? "Salvando..." : "Salvar Alterações"}
          </Button>
        </Box>
      );
    },
    
    displayColumnDefOptions: {
      "mrt-row-actions": {
        header: "Ações",
        size: 100,

        

        

      },
    },
    
    renderTopToolbar: canManage
      ? undefined
      : () => (
          <Box p={1}>
            <i>Você não tem permissão para editar esta tabela.</i>
          </Box>
        ),
  });

  return <MaterialReactTable table={table} />;
};
