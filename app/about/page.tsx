import { Metadata } from "next";

import { PageContainer } from "@/components/page-container";
import { SkillList } from "@/components/skill-list";
import {
  FRAMEWORKS,
  LANGUAGES,
  SITE_CONFIG,
  TOOLS,
} from "@/lib/constants";

const description =
  "北海道出身、東京在住のWebフロントエンドエンジニア。プロダクト開発、社内基盤、AI駆動開発に取り組んでいます。";

const metadata: Metadata = {
  title: "About",
  description,
  openGraph: { title: "About", description },
  twitter: { title: "About", description },
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
};

const About = () => {
  return (
    <PageContainer className="px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1320px]">
        <header className="grid gap-10 border-b border-[var(--portfolio-line)] pb-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-[var(--portfolio-accent)]">
              About
            </p>
            <h1 className="max-w-5xl font-rubik text-[clamp(2.4rem,4.8vw,4.5rem)] font-semibold leading-[1.02] -tracking-wider text-[var(--portfolio-ink)]">
              <span className="sr-only">About: </span>
              北海道出身、東京在住。
              <br />
              Webから開発基盤まで。
            </h1>
          </div>
          <dl className="grid grid-cols-2 gap-6 text-sm">
            <div className="border-t border-[var(--portfolio-line)] pt-3">
              <dt className="text-[var(--portfolio-muted)]">
                拠点
              </dt>
              <dd className="mt-1 font-medium text-[var(--portfolio-ink)]">
                東京
              </dd>
            </div>
            <div className="border-t border-[var(--portfolio-line)] pt-3">
              <dt className="text-[var(--portfolio-muted)]">
                出身
              </dt>
              <dd className="mt-1 font-medium text-[var(--portfolio-ink)]">
                北海道
              </dd>
            </div>
            <div className="col-span-2 border-t border-[var(--portfolio-line)] pt-3">
              <dt className="text-[var(--portfolio-muted)]">
                現在の領域
              </dt>
              <dd className="mt-1 font-medium leading-6 text-[var(--portfolio-ink)]">
                社内基盤 / AI駆動開発 / Webフロントエンド
              </dd>
            </div>
          </dl>
        </header>

        <section className="grid gap-8 py-14 lg:grid-cols-[minmax(10rem,0.6fr)_minmax(0,1.4fr)] lg:py-20">
          <h2 className="font-rubik text-sm font-semibold text-[var(--portfolio-accent)]">
            プロフィール
          </h2>
          <div className="max-w-3xl space-y-6 text-lg leading-9 text-[var(--portfolio-muted)] sm:text-xl sm:leading-10">
            <p>
              2020年に株式会社サイバーエージェントへ入社。Reactを中心としたWebサービス、コーポレートサイト、社内向けプロダクトの開発に携わってきました。
            </p>
            <p>
              現在は複数の業務プロダクトを支えるID・権限管理基盤と、AIコーディングエージェントを開発工程へ組み込むワークフローの構築・改善に取り組んでいます。
            </p>
            <p>
              個人開発では店舗や企業の公式サイトを設計・実装し、公開後の更新や運用まで継続して担当しています。
            </p>
          </div>
        </section>

        <div>
          <SkillList
            title="プログラミング言語"
            items={LANGUAGES}
          />
          <SkillList
            title="フレームワーク"
            items={FRAMEWORKS}
          />
          <SkillList
            title="ツール・開発手法"
            items={TOOLS}
          />
        </div>
      </div>
    </PageContainer>
  );
};

export default About;
export { metadata };
