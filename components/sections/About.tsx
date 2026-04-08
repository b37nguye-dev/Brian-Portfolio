import { BodyText } from "@/components/ui/BodyText";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-32 border-t border-ink/8 bg-surface/50 py-24 sm:scroll-mt-36 sm:py-32"
    >
      <Container>
        <div className="space-y-10">
          <SectionHeading eyebrow="About" id="about-heading">
            Grounded in product, fluent in craft.
          </SectionHeading>
          <div className="space-y-8">
            <BodyText lead className="max-w-prose text-ink-muted">
              {site.aboutIntro}
            </BodyText>
            <ul className="space-y-4 border-l-2 border-brand/30 pl-6">
              {site.aboutBullets.map((item) => (
                <li
                  key={item}
                  className="text-base leading-relaxed text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
