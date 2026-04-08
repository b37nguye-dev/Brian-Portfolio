import { ContactCTA } from "@/components/molecules/ContactCTA";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-32 py-24 sm:scroll-mt-36 sm:py-32"
    >
      <Container>
        <div className="space-y-10">
          <SectionHeading eyebrow="Contact" id="contact-heading">
            {site.contactHeadline}
          </SectionHeading>
          <ContactCTA />
        </div>
      </Container>
    </section>
  );
}
