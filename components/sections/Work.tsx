import { BodyText } from "@/components/ui/BodyText";
import { Container } from "@/components/ui/Container";
import { FadeInOnView } from "@/components/ui/FadeInOnView";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-32 border-t border-ink/8 bg-surface/30 py-24 sm:scroll-mt-36 sm:py-32"
    >
      <FadeInOnView>
        <Container>
          <div className="space-y-10">
            <SectionHeading eyebrow="Work" id="work-heading">
              Shipping product with care for the full stack.
            </SectionHeading>
            <BodyText lead className="max-w-prose text-ink-muted">
              Recent focus spans discovery, UX, and implementation — web apps, design
              systems, and the glue between them. Case studies and deeper write-ups can
              live on dedicated routes as you add them.
            </BodyText>
          </div>
        </Container>
      </FadeInOnView>
    </section>
  );
}
