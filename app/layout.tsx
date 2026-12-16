import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Rubik } from "next/font/google";
import Link from "next/link";

import "@/styles/globals.css";

import { PropsWithChildren } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { Navigation } from "@/components/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils/shadcn";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-rubik",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#f5f7fb",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#050914",
    },
  ],
};

export const metadata: () => Metadata = () => {
  return {
    title: {
      template: `%s - ${SITE_CONFIG.name}`,
      default: SITE_CONFIG.name,
    },
    description: SITE_CONFIG.description,
    icons: "/favicon.ico",
    keywords: SITE_CONFIG.keywords,
    authors: [SITE_CONFIG.author],
    creator: SITE_CONFIG.author.name,
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      url: SITE_CONFIG.url,
      site_name: SITE_CONFIG.name,
      title: {
        template: `%s - ${SITE_CONFIG.name}`,
        default: SITE_CONFIG.name,
      },
      description: SITE_CONFIG.description,
      images: [SITE_CONFIG.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      creator: SITE_CONFIG.twitter.creator,
      title: {
        template: `%s - ${SITE_CONFIG.name}`,
        default: SITE_CONFIG.name,
      },
      description: SITE_CONFIG.description,
      images: [SITE_CONFIG.ogImage],
    },
  };
};

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={cn(
        inter.variable,
        poppins.variable,
        rubik.variable,
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var isDark = theme === 'dark' || (theme === 'system' && systemDark) || (!theme && systemDark);
                  document.documentElement.classList.add(isDark ? 'dark' : 'light');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={cn(
          "flex min-h-screen w-full flex-col",
          inter.className,
        )}
      >
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            メインコンテンツへスキップ
          </a>
          <header
            className="sticky top-0 z-50 border-b border-[var(--portfolio-line)] bg-[var(--portfolio-canvas)]"
            role="banner"
          >
            <div className="mx-auto flex h-16 w-full max-w-[1500px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-12">
              <Link
                href="/"
                className="font-rubik text-base font-semibold tracking-[-0.04em] text-[var(--portfolio-ink)] sm:text-lg"
                aria-label="三好良弥 ホーム"
              >
                RM
                <span className="text-[var(--portfolio-accent)]">
                  .
                </span>
              </Link>
              <div className="ml-auto flex items-center gap-3 sm:gap-6">
                <Navigation />
                <div className="h-5 w-px bg-[var(--portfolio-line)]" />
                <ThemeToggle />
              </div>
            </div>
          </header>
          <main id="main-content" role="main">
            {children}
          </main>
          <footer className="border-t border-[var(--portfolio-line)]">
            <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-2 px-5 py-6 text-xs text-[var(--portfolio-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
              <p>
                © {new Date().getFullYear()} Ryoya Miyoshi
              </p>
              <p>
                Web engineering / Product development / AI
                workflow
              </p>
            </div>
          </footer>
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
};

export default RootLayout;
