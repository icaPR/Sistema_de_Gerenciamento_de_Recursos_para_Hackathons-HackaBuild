import { StatusWrapper } from "./styles";
import PulseLoader from "react-spinners/PulseLoader";
import { useTheme } from "styled-components";

export function LoadingPulse() {
  const theme = useTheme();

  return (
    <StatusWrapper>
      <PulseLoader
        color={theme.secondary}
        loading={true}
        size={15}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </StatusWrapper>
  );
}
