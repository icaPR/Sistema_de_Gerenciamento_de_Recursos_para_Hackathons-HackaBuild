import {
  createContext,
  useState,
  useContext,
  useCallback,
  type ReactNode,
} from "react";
import { api } from "../services/api";

export type MaterialProps = {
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

export type Project = {
  project_id: string;
  name: string;
  description: string;
  is_public?: boolean;
  creator_id?: string;
  email?: string;
  whatsapp?: string;
  pix?: string;
};

export type Donation = {
  donation_id: string;
  project_id: string;
  donor_name: string;
  amount: number;
  donation_date?: string;
  notes?: string;
  is_public?: boolean;
  recorded_by?: string;
  recorder_name?: string;
};

export type FetchProjectResult = {
  project: Project | null;
  isAccessDenied: boolean;
};

interface IProjectContext {
  project: Project | null;
  materials: MaterialProps[];
  donations: Donation[];
  loading: boolean;
  error: string | null;
  isAccessDenied: boolean;
  fetchProjectData: (projectId: string) => Promise<FetchProjectResult>;
  refetchMaterials: () => Promise<void>;
  refetchDonations: () => Promise<void>;
  updateMaterial: (updatedMaterial: MaterialProps) => void;
  updateProjectState: (updated: Partial<Project>) => void;
}

const ProjectContext = createContext<IProjectContext | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [materials, setMaterials] = useState<MaterialProps[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAccessDenied, setIsAccessDenied] = useState(false);

  const fetchProjectData = useCallback(
    async (projectId: string): Promise<FetchProjectResult> => {
      setLoading(true);
      setError(null);
      setIsAccessDenied(false);

      try {
        const results = await Promise.allSettled([
          api.get(`/projects/${projectId}`),
          api.get(`/materials/project/${projectId}`),
          api.get(`/donations/project/${projectId}`),
        ]);

        const [projectResult, materialsResult, donationsResult] = results;

        let loadedProject: Project | null = null;
        let accessDenied = false;

        // 1. Verifica e define os dados do projeto
        if (projectResult.status === "fulfilled") {
          loadedProject = projectResult.value.data;
          setProject(loadedProject);
        } else {
          console.error("Erro ao buscar projeto:", projectResult.reason);
          setProject(null);
          const errStatus = (projectResult.reason as any)?.response?.status;
          if (errStatus === 401 || errStatus === 403 || errStatus === 404) {
            accessDenied = true;
          }
        }

        // 2. Verifica e define os materiais
        if (materialsResult.status === "fulfilled") {
          setMaterials(materialsResult.value.data);
        } else {
          console.error("Erro ao buscar materiais:", materialsResult.reason);
          setMaterials([]);
          const errStatus = (materialsResult.reason as any)?.response?.status;
          if (errStatus === 401 || errStatus === 403) {
            accessDenied = true;
          }
        }

        // 3. Verifica e define as doações
        if (donationsResult.status === "fulfilled") {
          setDonations(donationsResult.value.data);
        } else {
          console.error("Erro ao buscar doações:", donationsResult.reason);
          setDonations([]);
          const errStatus = (donationsResult.reason as any)?.response?.status;
          if (errStatus === 401 || errStatus === 403) {
            accessDenied = true;
          }
        }

        setIsAccessDenied(accessDenied);

        if (results.some((res) => res.status === "rejected") && !accessDenied) {
          setError("Alguns dados não puderam ser carregados.");
        }

        return { project: loadedProject, isAccessDenied: accessDenied };
      } catch (err) {
        console.error("Erro inesperado no fetch:", err);
        setError("Ocorreu um erro de rede. Tente novamente.");
        setIsAccessDenied(true);
        return { project: null, isAccessDenied: true };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Função para atualizar um material localmente após edição
  const updateMaterial = (updatedMaterial: MaterialProps) => {
    setMaterials((prev) =>
      prev.map((m) =>
        m.item_id === updatedMaterial.item_id ? updatedMaterial : m
      )
    );
  };

  const refetchMaterials = useCallback(async () => {
    if (!project?.project_id) return;
    try {
      const res = await api.get(`/materials/project/${project.project_id}`);
      setMaterials(res.data);
    } catch (e) {
      console.error("Erro ao atualizar materiais:", e);
    }
  }, [project?.project_id]);

  const refetchDonations = useCallback(async () => {
    if (!project?.project_id) return;
    try {
      const res = await api.get(`/donations/project/${project.project_id}`);
      setDonations(res.data);
    } catch (e) {
      console.error("Erro ao atualizar doações:", e);
    }
  }, [project?.project_id]);

  const updateProjectState = useCallback((updated: Partial<Project>) => {
    setProject((prev) => (prev ? { ...prev, ...updated } : null));
  }, []);

  return (
    <ProjectContext.Provider
      value={{
        project,
        materials,
        donations,
        loading,
        error,
        isAccessDenied,
        fetchProjectData,
        refetchMaterials,
        refetchDonations,
        updateMaterial,
        updateProjectState,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

// --- Hook Customizado para usar o Contexto ---
export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProject deve ser usado dentro de um ProjectProvider");
  }
  return context;
};
