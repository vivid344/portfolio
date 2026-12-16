export const LANGUAGES = [
  "HTML",
  "JavaScript",
  "TypeScript",
  "CSS",
] as const;

export const FRAMEWORKS = [
  "React",
  "Next.js",
  "Gatsby",
  "Angular",
  "Tailwind CSS",
] as const;

export const TOOLS = [
  "Claude Code",
  "Codex",
  "MCP",
  "GitHub Actions",
  "microCMS",
  "Vercel",
] as const;

export type Language = (typeof LANGUAGES)[number];
export type Framework = (typeof FRAMEWORKS)[number];
