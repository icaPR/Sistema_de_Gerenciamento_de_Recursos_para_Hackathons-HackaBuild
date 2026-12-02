import { StyledLinkButton, Text } from "./styles";
import { type LinkProps } from "react-router-dom";
import type { ElementType } from "react";
import { useTheme } from "styled-components";

interface IconNavButtonProps extends LinkProps {
  icon: ElementType;
  children: React.ReactNode;
}

export function IconNavButton({
  icon: Icon,
  children,
  ...props
}: IconNavButtonProps) {
  const theme = useTheme();

  return (
    <StyledLinkButton {...props}>
      <Icon fill={theme.secondary} />
      <Text>{children}</Text>
    </StyledLinkButton>
  );
}
