import { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { WorkVisual } from "@/components/work-visual";
import {
  getWorkImage,
  normalizeWorkBody,
  SITE_CONFIG,
} from "@/lib/constants";
import { Content } from "@/lib/types/content";
import { client } from "@/lib/utils/client";

const generateMetadata = async (
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
  parent: ResolvingMetadata,
): Promise<Metadata> => {
  const { id } = await params;
  const content: Content = await client.get({
    endpoint: "works",
    contentId: id,
  });
  const image = getWorkImage(content.id, content.image);
  const previousImages =
    (await parent).openGraph?.images || [];
  return {
    title: content.title,
    description: normalizeWorkBody(content.body),
    openGraph: {
      title: content.title,
      description: normalizeWorkBody(content.body),
      images: [
        ...(image ? [image] : []),
        ...previousImages,
      ],
    },
    twitter: {
      title: content.title,
      description: normalizeWorkBody(content.body),
    },
    alternates: {
      canonical: `${SITE_CONFIG.url}/works/${id}`,
    },
  };
};

const ContentPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const content: Content = await client.get({
    endpoint: "works",
    contentId: id,
  });
  const body = normalizeWorkBody(content.body);
  const technologies = content.technology
    .split(",")
    .map((technology) => technology.trim());

  return (
    <PageContainer className="px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
      <article className="mx-auto w-full max-w-[1280px]">
        <Link
          href="/works"
          className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-[var(--portfolio-muted)] transition-colors hover:text-[var(--portfolio-accent)]"
        >
          <ArrowLeft
            className="size-4"
            aria-hidden="true"
          />
          実績一覧へ
        </Link>

        <header className="grid gap-8 border-b border-[var(--portfolio-line)] pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <h1 className="max-w-5xl font-rubik text-[clamp(2.25rem,4vw,4.25rem)] font-semibold leading-[1.02] -tracking-wider text-[var(--portfolio-ink)]">
            {content.title}
          </h1>
          {content.link && (
            <Link
              href={content.link}
              rel="noopener noreferrer"
              target="_blank"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-[var(--portfolio-ink)] px-6 py-3 text-sm font-semibold text-[var(--portfolio-canvas)] transition-colors hover:bg-[var(--portfolio-accent)] hover:text-white"
            >
              サイトを見る
              <ArrowUpRight
                className="size-4"
                aria-hidden="true"
              />
            </Link>
          )}
        </header>

        <div className="relative mt-10 aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-900 sm:aspect-[16/9]">
          <WorkVisual
            title={content.title}
            src={getWorkImage(content.id, content.image)}
            priority
            sizes="(max-width: 1536px) 100vw, 1400px"
          />
          <div className="absolute inset-0 border border-black/10 ring-1 ring-inset ring-white/10 dark:border-white/10" />
        </div>

        <div className="grid gap-12 border-b border-[var(--portfolio-line)] py-12 lg:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.8fr)] lg:py-16">
          <h2 className="font-rubik text-sm font-semibold text-[var(--portfolio-accent)]">
            プロジェクトについて
          </h2>
          <p className="max-w-3xl whitespace-pre-line text-lg leading-9 text-[var(--portfolio-muted)] sm:text-xl sm:leading-10">
            {body}
          </p>
        </div>

        <div className="grid gap-8 py-12 lg:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.8fr)] lg:py-16">
          <h2 className="font-rubik text-sm font-semibold text-[var(--portfolio-accent)]">
            使用技術
          </h2>
          <ul
            className="flex max-w-3xl flex-wrap gap-2"
            aria-label="使用技術一覧"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-[var(--portfolio-line)] px-4 py-2 text-sm font-medium text-[var(--portfolio-ink)]"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </PageContainer>
  );
};

export { generateMetadata };
export default ContentPage;
