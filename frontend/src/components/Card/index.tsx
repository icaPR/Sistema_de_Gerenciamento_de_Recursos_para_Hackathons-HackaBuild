import { useNavigate } from "react-router-dom";
import { FaLaptopCode, FaArrowRight, FaLock, FaGlobe } from "react-icons/fa";
import {
  CardAction,
  CardContainer,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitleGroup,
  CardIcon,
  CardTitle,
  CardBadge,
} from "./styles";

type ProjectCardProps = {
  project_id: string;
  name: string;
  description: string;
  isPrivate?: boolean;
  is_public?: boolean;
};

export function Card({
  project_id,
  name,
  description,
  is_public,
}: ProjectCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/project/${project_id}/materials`);
  };

  const isPublicProject = is_public !== undefined ? is_public : true;

  return (
    <CardContainer onClick={handleClick} role="button" tabIndex={0}>
      <div>
        <CardHeader>
          <CardTitleGroup>
            <CardIcon>
              <FaLaptopCode />
            </CardIcon>
            <CardTitle title={name}>{name}</CardTitle>
          </CardTitleGroup>
          <CardBadge $isPublic={isPublicProject}>
            {isPublicProject ? (
              <>
                <FaGlobe size={10} /> Público
              </>
            ) : (
              <>
                <FaLock size={10} /> Privado
              </>
            )}
          </CardBadge>
        </CardHeader>

        <CardDescription title={description}>
          {description || "Sem descrição informada para este projeto."}
        </CardDescription>
      </div>

      <CardFooter>
        <CardAction>
          Acessar projeto <FaArrowRight size={11} />
        </CardAction>
      </CardFooter>
    </CardContainer>
  );
}
