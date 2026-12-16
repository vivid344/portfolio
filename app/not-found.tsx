import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PageContainer } from "@/components/page-container";

const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "お探しのページが見つかりませんでした。",
};

const NotFound = () => {
  return (
    <PageContainer className="items-center px-6 py-16 sm:px-10 lg:px-16">
      <div
        className="mx-auto grid w-full max-w-[1100px] gap-10 border-y border-[var(--portfolio-line)] py-14 md:grid-cols-[0.55fr_1.45fr] md:items-center md:py-20"
        role="alert"
        aria-labelledby="error-title"
        aria-describedby="error-description"
      >
        <p className="font-rubik text-6xl font-semibold tracking-[-0.06em] text-[var(--portfolio-accent)] sm:text-7xl">
          404
        </p>
        <div>
          <h1
            id="error-title"
            className="font-rubik text-3xl font-semibold tracking-tight text-[var(--portfolio-ink)] sm:text-4xl"
          >
            ページが見つかりません
          </h1>
          <p
            id="error-description"
            className="mt-5 max-w-xl text-base leading-8 text-[var(--portfolio-muted)]"
          >
            URLが変更されたか、ページが削除された可能性があります。
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--portfolio-line)] px-5 py-2.5 text-sm font-semibold text-[var(--portfolio-ink)] transition-colors hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
          >
            <ArrowLeft
              className="size-4"
              aria-hidden="true"
            />
            ホームへ戻る
          </Link>
        </div>
      </div>
    </PageContainer>
  );
};

export default NotFound;
export { metadata };
