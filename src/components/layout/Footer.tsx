import { Building2, Mail, Phone } from "lucide-react";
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
      <div className="container-brand grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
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

          <div className="space-y-2 pt-1 text-sm">
            <a
              href={siteInfo.phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              <Phone className="h-4 w-4 text-aqua" aria-hidden="true" />
              <span>{siteInfo.phone}</span>
            </a>
            <a
              href={siteInfo.emailHref}
              className="flex items-center gap-2 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              <Mail className="h-4 w-4 text-aqua" aria-hidden="true" />
              <span>{siteInfo.email}</span>
            </a>
          </div>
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
