import {
  DashboardCardContainer,
  DashboardCardTitle,
  DashboardCardValue,
  DashboardCardIcon,
  DashboardCardContent, 
} from "./styles";

import React from "react";

type DashboardCardProps = {
  title: string;
  value: number | string;
  color?: string;
  icon?: React.ComponentType<any>;
  isProgress?: boolean;
};

export function DashboardCard({
  title,
  value,
  color,
  icon: Icon,
  isProgress,
}: DashboardCardProps) {
  
  const formattedValue = () => {
    if (typeof value === "number" && !isProgress) {
      return `R$ ${value.toFixed(2).replace(".", ",")}`;
    }
    if (isProgress) {
      return `${value}%`;
    }
    return value;
  };

  return (
    <DashboardCardContainer>
      <DashboardCardContent>
        <DashboardCardTitle>{title}</DashboardCardTitle>
        <DashboardCardValue color={color}>
          {formattedValue()}
        </DashboardCardValue>
      </DashboardCardContent>
      {Icon && (
        <DashboardCardIcon>
          <Icon fill={color} />
        </DashboardCardIcon>
      )}
    </DashboardCardContainer>
  );
}
