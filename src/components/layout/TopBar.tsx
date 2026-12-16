import { Award, Mail, MapPin, Phone } from "lucide-react";
import { siteInfo } from "@/data/content";

export function TopBar() {
  return (
    <div className="hidden bg-ocean text-xs text-white/85 md:block lg:text-sm">
      <div className="container-brand flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2.5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:gap-x-6">
          <a
            href={siteInfo.phoneHref}
            className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-aqua" aria-hidden="true" />
            <span>{siteInfo.phone}</span>
          </a>
          <a
            href={siteInfo.emailHref}
            className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-aqua" aria-hidden="true" />
            <span>{siteInfo.email}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:gap-x-6">
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-aqua" aria-hidden="true" />
            <span>{siteInfo.region}</span>
          </span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <Award className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>{siteInfo.badge}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
