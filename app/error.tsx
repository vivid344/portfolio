"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";

import { PageContainer } from "@/components/page-container";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

const Error = ({ error, reset }: ErrorProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer className="items-center px-6 py-16 sm:px-10 lg:px-16">
      <div
        className="mx-auto grid w-full max-w-[1100px] gap-10 border-y border-[var(--portfolio-line)] py-14 md:grid-cols-[0.55fr_1.45fr] md:items-center md:py-20"
        role="alert"
        aria-live="assertive"
        aria-labelledby="error-title"
      >
        <p className="font-rubik text-5xl font-semibold -tracking-wider text-[var(--portfolio-accent)] sm:text-6xl">
          Error
        </p>
        <div>
          <h1
            id="error-title"
            className="font-rubik text-3xl font-semibold tracking-tight text-[var(--portfolio-ink)] sm:text-4xl"
          >
            ページを表示できませんでした
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-[var(--portfolio-muted)]">
            一時的な問題の可能性があります。再試行するか、ホームへ戻ってください。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--portfolio-ink)] px-5 py-2.5 text-sm font-semibold text-[var(--portfolio-canvas)] transition-colors hover:bg-[var(--portfolio-accent)] hover:text-white"
            >
              <RefreshCw
                className="size-4"
                aria-hidden="true"
              />
              再試行
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--portfolio-line)] px-5 py-2.5 text-sm font-semibold text-[var(--portfolio-ink)] transition-colors hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
            >
              <ArrowLeft
                className="size-4"
                aria-hidden="true"
              />
              ホームへ戻る
            </Link>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default Error;
