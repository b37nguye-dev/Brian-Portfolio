import Link from "next/link";
import { Container } from "@/components/ui/Container";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;

  return (
    <main className="py-24 sm:py-32">
      <Container>
        <p className="font-mono text-sm text-ink-muted">
          <Link href="/" className="text-brand hover:text-brand-hover">
            ← Back
          </Link>
        </p>
        <h1 className="mt-8 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
          Case study: {slug}
        </h1>
        <p className="mt-4 max-w-prose text-ink-muted">
          This route mirrors the CRA bundle&apos;s{" "}
          <code className="font-mono text-sm">/work/:slug</code> pattern. Replace
          this page with MDX or a CMS-driven case study when you are ready.
        </p>
      </Container>
    </main>
  );
}
