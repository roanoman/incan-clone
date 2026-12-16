import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  footerColumns,
  footerDescription,
  legalLinks,
  siteInfo,
} from "@/data/content";
import { AppLink } from "@/components/ui/AppLink";

async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="bg-footer text-white/75">
      <div className="container-brand grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.95fr_0.95fr_0.7fr_1.35fr] lg:gap-6 xl:gap-9">
        <div className="space-y-5">
          <AppLink
            href="#top"
            className="inline-flex items-center gap-3 rounded-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-footer"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-brand bg-white text-ocean">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xl font-extrabold leading-none tracking-[0.14em] text-white">
                INCAN
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase leading-none tracking-[0.24em] text-white/80">
                PROJECT GROUP
              </span>
            </span>
          </AppLink>

          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            {siteInfo.tagline}
          </p>

          <p className="text-sm leading-relaxed">{footerDescription}</p>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title} className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              {column.title}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <AppLink
                    href={link.href}
                    className="transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Contact
          </h2>

          <address className="not-italic space-y-3 text-sm text-white/75">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>
                {siteInfo.addressLine1}
                <br />
                {siteInfo.addressLine2}
              </span>
            </div>

            <a
              href={siteInfo.phoneHref}
              className="flex items-center gap-2.5 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              <Phone
                className="h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>{siteInfo.phone}</span>
            </a>

            <a
              href={siteInfo.emailHref}
              className="flex items-center gap-2.5 break-words transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua lg:text-[13px] xl:text-sm"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>{siteInfo.email}</span>
            </a>

            <div className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>
                {siteInfo.hoursWeekday}
                <br />
                {siteInfo.hoursSaturday}
              </span>
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-brand flex flex-col gap-4 py-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteInfo.name}. All rights reserved.
          </p>
          <nav aria-label="Legal links">
            <ul className="flex flex-wrap items-center gap-6">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <AppLink
                    href={link.href}
                    className="transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
