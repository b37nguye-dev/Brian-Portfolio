import { IconTextLink } from "@/components/ui/IconTextLink";
import { site } from "@/lib/site";

export function SocialLinkRow({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="sr-only">Profiles and email</p>
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <li>
          <IconTextLink href={`mailto:${site.email}`}>{site.emailDisplay}</IconTextLink>
        </li>
        <li>
          <IconTextLink href={site.linkedin} external>
            LinkedIn
          </IconTextLink>
        </li>
        <li>
          <IconTextLink href={site.github} external>
            GitHub
          </IconTextLink>
        </li>
      </ul>
    </div>
  );
}
