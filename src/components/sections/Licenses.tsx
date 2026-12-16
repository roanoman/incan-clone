import { credentials } from "@/data/content";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CredentialCard } from "./CredentialCard";

export function Licenses() {
  return (
    <section id="licenses" className="section-pad bg-cloud">
      <div className="container-brand">
        <FadeIn>
          <SectionHeading
            align="center"
            eyebrow="Licenses & Qualifications"
            title="Qualified, certified and accountable"
            description="Credentials that give property owners, lenders and partners confidence in our team."
            className="mb-12"
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-4">
          {credentials.map((credential, index) => (
            <CredentialCard
              key={credential.title}
              credential={credential}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
