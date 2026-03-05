import Link from "next/link";
import { Zap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "@/components/newsletter-form";

export function Footer() {
  return (
    <footer className="border-t border-border bg-charcoal text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="mb-3 flex items-center gap-2 font-display text-lg font-bold">
              <Zap className="h-5 w-5 text-construction" />
              {siteConfig.name}
            </Link>
            <p className="text-sm text-gray-400">{siteConfig.footer.tagline}</p>
          </div>

          {/* Sections */}
          {siteConfig.footer.sections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-gray-300">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-gray-300">
              Stay Updated
            </h3>
            <p className="mb-3 text-sm text-gray-400">
              Get new automation guides delivered to your inbox.
            </p>
            <NewsletterForm variant="light" />
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
