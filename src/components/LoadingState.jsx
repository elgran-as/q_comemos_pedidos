import { Spinner } from "react-bootstrap";
import styled from "styled-components";

const LoadingContainer = styled.div`
  display: flex;
  min-height: 8rem;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  color: var(--muted);
`;

const LoadingText = styled.span`
  font-size: 0.95rem;
`;

const LoadingState = ({ children = "Cargando..." }) => (
  <LoadingContainer role="status" aria-live="polite">
    <Spinner animation="border" size="sm" aria-hidden="true" />
    <LoadingText>{children}</LoadingText>
  </LoadingContainer>
);

export default LoadingState;
