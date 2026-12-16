import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { PageContainer } from "@/components/page-container";
import { Wrapper } from "@/components/wrapper";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import {
  generatePersonJsonLd,
  generateWebSiteJsonLd,
} from "@/lib/utils/json-ld";

const metadata: Metadata = {
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

const personJsonLd = generatePersonJsonLd(
  SOCIAL_LINKS.map((link) => link.href),
);
const webSiteJsonLd = generateWebSiteJsonLd();

const Home = () => {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <JsonLd data={webSiteJsonLd} />
      <PageContainer className="px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <Wrapper
          className="mx-auto grid w-full max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:items-center lg:gap-20"
          y={24}
          duration={0.45}
          delay={0.05}
        >
          <div className="flex flex-col justify-center">
            <p className="mb-7 text-sm font-medium text-[var(--portfolio-accent)]">
              Web frontend engineer / Tokyo
            </p>
            <h1 className="font-rubik text-[clamp(3.25rem,6.5vw,6rem)] font-semibold leading-[0.88] tracking-[-0.06em] text-[var(--portfolio-ink)]">
              Ryoya
              <br />
              Miyoshi
              <span className="text-[var(--portfolio-accent)]">
                .
              </span>
            </h1>
            <p className="mt-10 max-w-2xl text-lg leading-9 text-[var(--portfolio-muted)] sm:text-xl sm:leading-10">
              プロダクトの目的を整理し、設計から実装、運用までつなげるエンジニアです。
              現在は社内基盤とAI駆動開発に取り組んでいます。
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/works"
                className="inline-flex items-center gap-3 rounded-full bg-[var(--portfolio-ink)] px-6 py-3 text-sm font-semibold text-[var(--portfolio-canvas)] transition-colors hover:bg-[var(--portfolio-accent)] hover:text-white"
              >
                実績を見る
                <ArrowUpRight
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-[var(--portfolio-line)] px-6 py-3 text-sm font-semibold text-[var(--portfolio-ink)] transition-colors hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
              >
                プロフィール
              </Link>
            </div>
            <nav
              className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--portfolio-line)] pt-6"
              aria-label="ソーシャルリンク"
            >
              {SOCIAL_LINKS.map((link) => (
                <Link
                  key={link.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={link.href}
                  className="inline-flex items-center gap-2 text-sm text-[var(--portfolio-muted)] transition-colors hover:text-[var(--portfolio-accent)]"
                >
                  <link.icon
                    className="size-4"
                    aria-hidden="true"
                  />
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <figure className="justify-self-center lg:justify-self-end">
            <div className="relative aspect-[4/5] w-[min(78vw,420px)] overflow-hidden bg-[var(--portfolio-surface)]">
              <Image
                className="object-cover"
                src="/image.webp"
                alt={SITE_CONFIG.name}
                priority
                fill
                sizes="(max-width: 1023px) 78vw, 420px"
              />
              <div className="absolute inset-0 border border-black/10 ring-1 ring-inset ring-white/20 dark:border-white/10" />
            </div>
            <figcaption className="mt-4 flex justify-between border-t border-[var(--portfolio-line)] pt-3 text-xs text-[var(--portfolio-muted)]">
              <span>三好 良弥</span>
              <span>Tokyo, Japan</span>
            </figcaption>
          </figure>
        </Wrapper>
      </PageContainer>
    </>
  );
};

export default Home;
export { metadata };
