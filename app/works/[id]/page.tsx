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
    <PageContainer className="bg-[#f5f7fb] px-6 py-10 [background-image:none] dark:bg-[#050914] sm:px-10 lg:px-16 lg:py-14">
      <article className="mx-auto w-full max-w-[1400px]">
        <Link
          href="/works"
          className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft
            className="size-4"
            aria-hidden="true"
          />
          実績一覧へ
        </Link>

        <header className="grid gap-8 border-b border-slate-300 pb-10 dark:border-slate-700 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <h1 className="max-w-5xl font-rubik text-[clamp(2.5rem,6vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-slate-950 dark:text-white">
            {content.title}
          </h1>
          {content.link && (
            <Link
              href={content.link}
              rel="noopener noreferrer"
              target="_blank"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400"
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

        <div className="grid gap-12 border-b border-slate-300 py-12 dark:border-slate-700 lg:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.8fr)] lg:py-16">
          <h2 className="font-rubik text-sm font-semibold text-blue-700 dark:text-blue-400">
            プロジェクトについて
          </h2>
          <p className="max-w-3xl whitespace-pre-line text-lg leading-9 text-slate-700 dark:text-slate-200 sm:text-xl sm:leading-10">
            {body}
          </p>
        </div>

        <div className="grid gap-8 py-12 lg:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.8fr)] lg:py-16">
          <h2 className="font-rubik text-sm font-semibold text-blue-700 dark:text-blue-400">
            使用技術
          </h2>
          <ul
            className="flex max-w-3xl flex-wrap gap-2"
            aria-label="使用技術一覧"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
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
