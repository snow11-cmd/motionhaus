/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { getUi, type Locale } from "@/lib/i18n";
import { ContactButtons } from "./contact-buttons";
import { ArrowUpRight } from "./icons";
import { NewsletterForm } from "./newsletter-form";
import { Signature } from "./signature";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = getUi(locale);

  return (
    <footer className="mh-footer">
      <div className="mh-footer-top">
        <div className="mh-footer-intro">
          <Link className="mh-brand mh-footer-brand" href="/">
            <span className="mh-brand-mark">A</span>
            <span className="mh-brand-word">ABDOLABS</span>
            <span className="mh-brand-dot" aria-hidden="true" />
          </Link>
          <p>{copy.footer.intro}</p>
          <div className="mh-footer-contact">
            <span className="mh-footer-contact-label">
              {copy.footer.contact}
            </span>
            <ContactButtons small />
          </div>
          <div className="mh-footer-signature">
            <Signature compact />
          </div>
          <div className="mh-footer-newsletter">
            <span>{copy.footer.newsletter}</span>
            <NewsletterForm />
          </div>
        </div>

        <div className="mh-footer-columns">
          <div>
            <h3>{copy.footer.work}</h3>
            <Link href="/templates">{copy.footer.allWork}</Link>
            <Link href="/templates?category=Portfolio">
              {copy.categories.Portfolio}
            </Link>
            <Link href="/templates?category=3D">{copy.categories["3D"]}</Link>
            <Link href="/templates?category=Travel">
              {copy.categories.Travel}
            </Link>
            <Link href="/templates?category=Music">
              {copy.categories.Music}
            </Link>
          </div>
          <div>
            <h3>{copy.footer.studio}</h3>
            <Link href="/about">{copy.footer.about}</Link>
            <Link href="/journal">{copy.footer.journal}</Link>
            <Link href="/pricing">{copy.footer.pricing}</Link>
          </div>
          <div>
            <h3>{copy.footer.elsewhere}</h3>
            <Link href="/licenses">
              <ArrowUpRight />
              {copy.footer.ownership}
            </Link>
            <span className="mh-footer-note">{copy.footer.independent}</span>
          </div>
        </div>
      </div>

      <div className="mh-footer-wordmark" aria-hidden="true">
        <span>ABDOLABS</span>
        <i>MOTION / DESIGN / CODE</i>
      </div>

      <div className="mh-footer-bottom">
        <p>{copy.footer.copyright}</p>
        <p>
          {copy.footer.license}{" "}
          <Link href="/licenses">{copy.footer.credits}</Link>.
        </p>
        <a href="#top" className="mh-footer-top-link">
          {copy.footer.backToTop}
          <ArrowUpRight />
        </a>
      </div>
    </footer>
  );
}
