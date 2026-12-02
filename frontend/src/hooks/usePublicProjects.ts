import { useState, useEffect } from "react";
import axios from "axios";
import { api } from "../services/api";
import type { Project } from "../types/data";

export function usePublicProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPublicProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get<Project[]>("/projects/public/all");
        setProjects(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.error ||
              err.message ||
              "Erro ao carregar projetos públicos"
          );
        } else {
          setError("Erro desconhecido ao carregar projetos");
        }
        console.error("Erro ao buscar projetos públicos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPublicProjects();
  }, []);

  return { projects, loading, error };
}
