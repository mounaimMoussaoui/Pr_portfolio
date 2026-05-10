import { Container } from "./Container";

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative py-20 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
