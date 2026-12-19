/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import { DemoBar, DemoOutro } from "@/components/demo-chrome";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { SilaFitViewer } from "@/components/sila-fit-viewer";
import { silaFit } from "@/data/sila-fit";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const data = silaFit[locale];
  return {
    title: data.meta.title,
    description: data.meta.description,
  };
}

const navHrefs = [
  "/demo/sila#collection",
  "/demo/sila/fit",
  "/demo/sila#cloth",
  "/demo/sila#enquire",
];

export default async function SilaFitPage() {
  const locale = await getLocale();
  const data = silaFit[locale];
  const { copy } = data;

  return (
    <div className="al-page">
      <DemoBar
        label={copy.barLabel}
        text={copy.barText}
        workLabel={copy.barWork}
        ctaLabel={copy.barCta}
      />

      <div className="dm dm-sila dm-fit-page">
        <div className="dm-wrap">
          <nav className="dm-nav sil-nav" aria-label="Sila concept">
            <a href="/demo/sila" className="dm-logo sil-logo">
              Sila<span aria-hidden="true">.</span>
            </a>
            <div className="dm-nav-links">
              {copy.nav.map((label, index) => (
                <a
                  key={label}
                  href={navHrefs[index]}
                  aria-current={index === 1 ? "page" : undefined}
                >
                  {label}
                </a>
              ))}
            </div>
            <a className="dm-nav-cta" href="/demo/sila#enquire">
              {copy.navCta}
            </a>
          </nav>
        </div>

        <header className="sfit-hero">
          <div className="dm-wrap">
            <a className="sfit-back" href="/demo/sila">
              {copy.header.back}
            </a>
            <div className="sfit-hero-row">
              <div>
                <span className="dm-kicker">{copy.header.kicker}</span>
                <h1 className="sil-title sfit-title">
                  {copy.header.title1} <em>{copy.header.titleEm}</em>
                </h1>
              </div>
              <p className="sil-sub">{copy.header.sub}</p>
            </div>
          </div>
        </header>

        <section className="sfit-main" aria-label={copy.header.kicker}>
          <SilaFitViewer
            tee={data.tee}
            trousers={data.trousers}
            labels={copy.viewer}
          />
        </section>

        <section className="sfit-guide">
          <div className="dm-wrap sfit-guide-grid">
            <div>
              <span className="dm-kicker">{copy.guide.kicker}</span>
              <h2 className="sil-sec-title">
                {copy.guide.title1} <em>{copy.guide.titleEm}</em>
              </h2>
            </div>
            <div className="sfit-guide-side">
              <p>{copy.guide.note}</p>
              <div className="dm-actions">
                <a className="dm-btn" href="/demo/sila#enquire">
                  {copy.guide.enquire}
                  <ArrowUpRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="/demo/sila">
                  {copy.guide.back}
                  <ArrowRight />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <DemoOutro
        kicker={copy.contact.kicker}
        title1={copy.contact.title1}
        titleEm={copy.contact.titleEm}
        body={copy.contact.body}
        ctaLabel={copy.barCta}
        workLabel={copy.contact.back}
        note={copy.contact.note}
      />
    </div>
  );
}
