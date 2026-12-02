
import { useState, useEffect } from "react";
import axios from "axios";
import { api } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

interface Project {
  project_id: string;
  name: string;
  description: string;
  is_public: boolean;
}

interface UsePrivateProjectsResult {
  projects: Project[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const usePrivateProjects = (): UsePrivateProjectsResult => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  const fetchPrivateProjects = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!isAuthenticated) {
        setProjects([]);
        setLoading(false);
        return;
      }

      const response = await api.get<Project[]>("/projects/private/all");
      setProjects(response.data);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.error ||
            err.message ||
            "Erro ao carregar projetos"
        );
      } else if (err instanceof Error) {
        setError(err.message || "Erro desconhecido");
      } else {
        setError("Erro desconhecido");
      }
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrivateProjects();
  }, [isAuthenticated]);

  return {
    projects,
    loading,
    error,
    refetch: fetchPrivateProjects,
  };
};
