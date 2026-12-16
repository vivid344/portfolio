import { Metadata } from "next";

import { PageContainer } from "@/components/page-container";
import { ProjectCard } from "@/components/project-card";
import { getWorkImage, SITE_CONFIG } from "@/lib/constants";
import { Contents } from "@/lib/types/content";
import { client } from "@/lib/utils/client";

const metadata: Metadata = {
  title: "Works",
  description: "大学入学以降の実績を紹介します。",
  openGraph: {
    title: "Works",
    description: "大学入学以降の実績を紹介します。",
  },
  twitter: {
    title: "Works",
    description: "大学入学以降の実績を紹介します。",
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/works`,
  },
};

const Works = async () => {
  const { contents }: Contents = await client.get({
    endpoint: "works",
  });

  return (
    <PageContainer className="bg-[#f5f7fb] px-6 py-14 [background-image:none] dark:bg-[#050914] sm:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1400px]">
        <header className="grid gap-8 border-b border-slate-300 pb-12 dark:border-slate-700 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-medium text-blue-700 dark:text-blue-400">
              実績
            </p>
            <h1 className="max-w-4xl font-rubik text-[clamp(3.25rem,9vw,8rem)] font-semibold leading-[0.86] tracking-[-0.065em] text-slate-950 dark:text-white">
              Selected
              <br />
              Work
            </h1>
          </div>
          <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 lg:pb-2 lg:text-lg">
            Webサービスの設計・実装から、事業や店舗の公式サイトまで。
            役割と目的に向き合い、公開後の運用も見据えて制作しています。
          </p>
        </header>
        <section
          className="grid w-full grid-cols-1 gap-x-7 gap-y-14 pt-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-20 lg:pt-16"
          aria-label="プロジェクト一覧"
        >
          {contents.map((content, index) => {
            const imagePath = getWorkImage(
              content.id,
              content.image,
            );
            return (
              <ProjectCard
                key={content.id}
                id={content.id}
                index={index}
                title={content.title}
                src={imagePath}
                technology={content.technology}
                featured={index === 0}
                priority={index < 3}
              />
            );
          })}
        </section>
      </div>
    </PageContainer>
  );
};

export default Works;
export { metadata };
