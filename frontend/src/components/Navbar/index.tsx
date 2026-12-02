import { useParams } from "react-router-dom";
import { ButtonContainer } from "./styles";
import { usePermissions } from "../../hooks/usePermissions";
import { IconNavButton } from "../IconNavButton";
import {
  MdWarehouse,
  MdDashboard,
  MdScreenShare,
  MdVolunteerActivism,
} from "react-icons/md";

export function Navbar() {
  const { projectId } = useParams<{ projectId: string }>();
  const { permissions } = usePermissions(projectId);

  const materialsUrl = `/project/${projectId}/materials`;
  const dashboardUrl = `/project/${projectId}/dashboard`;
  const permissionsUrl = `/project/${projectId}/permissions`;
  const donationsUrl = `/project/${projectId}/donations`;

  return (
    <ButtonContainer>
      <IconNavButton to={materialsUrl} icon={MdWarehouse}>
        Materiais
      </IconNavButton>

      <IconNavButton to={dashboardUrl} icon={MdDashboard}>
        Dashboard
      </IconNavButton>

      {permissions?.can_invite && (
        <IconNavButton to={permissionsUrl} icon={MdScreenShare}>
          Permissões
        </IconNavButton>
      )}
      {permissions?.can_manage_donations && (
        <IconNavButton to={donationsUrl} icon={MdVolunteerActivism}>
          Gestão de Doações
        </IconNavButton>
      )}
    </ButtonContainer>
  );
}
