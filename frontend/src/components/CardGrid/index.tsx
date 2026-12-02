import {
  GridContainer,
  GridWrapper,
  InputField,
  SearchBarContainer,
  SearchBox,
  ClearButton,
  ResultsCounter,
} from "./styles";
import { Card } from "../Card";
import { useState } from "react";
import { FaSearch, FaTimes, FaFolderOpen } from "react-icons/fa";

type CardType = {
  project_id: string;
  name: string;
  description: string;
  is_public: boolean;
};

interface CardGridProps {
  cards?: CardType[];
  showPrivateBadge?: boolean;
}

export function CardGrid({
  cards = [],
  showPrivateBadge = false,
}: CardGridProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCards = cards.filter(
    (card) =>
      card.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <GridWrapper>
      {cards.length > 0 && (
        <SearchBarContainer>
          <SearchBox>
            <FaSearch className="search-icon" size={14} />
            <InputField
              type="text"
              placeholder="Buscar projetos por nome ou descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <ClearButton
                onClick={() => setSearchTerm("")}
                title="Limpar busca"
                type="button"
              >
                <FaTimes size={12} />
              </ClearButton>
            )}
          </SearchBox>
          <ResultsCounter>
            {searchTerm
              ? `${filteredCards.length} de ${cards.length} encontrados`
              : `${cards.length} ${cards.length === 1 ? "projeto" : "projetos"}`}
          </ResultsCounter>
        </SearchBarContainer>
      )}

      <GridContainer>
        {filteredCards.map((card, index) => (
          <Card
            isPrivate={showPrivateBadge && !card.is_public}
            key={card.project_id || index}
            {...card}
          />
        ))}

        {cards.length > 0 && filteredCards.length === 0 && (
          <div className="no-results">
            <FaFolderOpen />
            <strong>Nenhum projeto encontrado</strong>
            <p>
              Não encontramos resultados correspondentes a "
              <em>{searchTerm}</em>". Tente outro termo de busca.
            </p>
          </div>
        )}

        {cards.length === 0 && (
          <div className="no-results">
            <FaFolderOpen />
            <strong>Nenhum projeto disponível</strong>
            <p>Ainda não há projetos cadastrados nesta seção.</p>
          </div>
        )}
      </GridContainer>
    </GridWrapper>
  );
}
