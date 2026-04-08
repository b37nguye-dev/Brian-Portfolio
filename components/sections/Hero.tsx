import {
  HeroContent,
  PulsingCircle,
  ShaderBackground,
} from "@/components/ui/shaders-hero-section";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-[calc(1.25rem+3.75rem)] sm:scroll-mt-[calc(1.25rem+4rem)]"
    >
      <ShaderBackground className="min-h-[calc(100dvh-1.25rem-3.75rem)] sm:min-h-[calc(100dvh-1.25rem-4rem)]">
        <HeroContent />
        <PulsingCircle />
      </ShaderBackground>
    </section>
  );
}
