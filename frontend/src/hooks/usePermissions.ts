import { useState, useEffect } from "react";
import { api } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

export interface Permission {
  permission_id: string;
  project_id: string;
  user_id: string;
  can_edit: boolean;
  can_invite: boolean;
  can_manage_donations: boolean;
  can_manage_materials: boolean;
}

export const usePermissions = (projectId: string | undefined) => {
  const [permissions, setPermissions] = useState<Permission | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!projectId || !isAuthenticated) {
      setIsLoading(false);
      return;
    }

    const fetchPermissions = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get(
          `/permissions/my/${projectId}`
        );
        // A API retorna um array, então pegamos o primeiro (e único) item
        if (response.data && response.data.length > 0) {
          setPermissions(response.data[0]);
        } else {
          // Caso o usuário não tenha permissão alguma para este projeto
          setPermissions(null);
        }
      } catch (err) {
        console.error("Erro ao buscar permissões:", err);
        setError("Não foi possível carregar as permissões.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPermissions();
  }, [projectId, isAuthenticated]); // Refaz a busca se o projectId ou o status de autenticação mudar

  return { permissions, isLoading, error };
};
