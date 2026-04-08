import { AnchorButton } from "@/components/ui/AnchorButton";
import { BodyText } from "@/components/ui/BodyText";
import { SocialLinkRow } from "@/components/molecules/SocialLinkRow";
import { site } from "@/lib/site";

export function ContactCTA() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <BodyText lead className="max-w-prose text-ink-muted">
          {site.contactSub}
        </BodyText>
        <AnchorButton href={`mailto:${site.email}`}>Email me</AnchorButton>
      </div>
      <SocialLinkRow />
    </div>
  );
}
