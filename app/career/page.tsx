import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { CAREER_DATA, SITE_CONFIG } from "@/lib/constants";

const metadata: Metadata = {
  title: "Career",
  description: "2011年から現在までの経歴を紹介します。",
  openGraph: {
    title: "Career",
    description: "2011年から現在までの経歴を紹介します。",
  },
  twitter: {
    title: "Career",
    description: "2011年から現在までの経歴を紹介します。",
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/career`,
  },
};

const Career = () => {
  return (
    <PageContainer className="px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1240px]">
        <header className="grid gap-8 border-b border-[var(--portfolio-line)] pb-12 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.55fr)] md:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-[var(--portfolio-accent)]">
              Career
            </p>
            <h1 className="font-rubik text-[clamp(2.5rem,4.8vw,4.5rem)] font-semibold leading-none -tracking-wider text-[var(--portfolio-ink)]">
              <span className="sr-only">Career: </span>
              学びと仕事の記録
            </h1>
          </div>
          <p className="max-w-md text-base leading-8 text-[var(--portfolio-muted)]">
            北海道での学生生活から、Webサービス開発、社内基盤、AI駆動開発に至るまで。
          </p>
        </header>

        <ol
          className="border-b border-[var(--portfolio-line)]"
          aria-label="経歴タイムライン"
        >
          {CAREER_DATA.map((item, index) => (
            <li
              key={item.title}
              className="grid gap-5 border-t border-[var(--portfolio-line)] py-9 first:border-t-0 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12 md:py-12"
            >
              <div>
                <span className="mb-3 block font-rubik text-xs font-medium text-[var(--portfolio-accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <time className="text-sm leading-6 text-[var(--portfolio-muted)]">
                  {item.period}
                </time>
              </div>
              <div className="max-w-4xl">
                <Link
                  href={item.link}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="group inline-flex items-start gap-3 font-rubik text-xl font-semibold tracking-tight text-[var(--portfolio-ink)] transition-colors hover:text-[var(--portfolio-accent)] sm:text-2xl"
                  aria-label={`${item.title}（新しいタブで開きます）`}
                >
                  {item.title}
                  <ArrowUpRight
                    className="mt-1 size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                {item.description && (
                  <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--portfolio-muted)]">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </PageContainer>
  );
};

export default Career;
export { metadata };
