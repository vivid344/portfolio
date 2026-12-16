import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { WorkVisual } from "@/components/work-visual";
import { Wrapper } from "@/components/wrapper";
import { cn } from "@/lib/utils/shadcn";

type Props = {
  index: number;
  title: string;
  src: string;
  id: string;
  technology: string;
  featured?: boolean;
  priority?: boolean;
};

const ProjectCard = (props: Props) => {
  return (
    <Wrapper
      y={0}
      delay={Math.min(props.index * 0.04, 0.24)}
      duration={0.3}
      className={cn(
        "min-w-0",
        props.featured && "md:col-span-2",
      )}
    >
      <article
        className="group"
        aria-labelledby={`project-title-${props.id}`}
      >
        <Link
          href={`/works/${props.id}`}
          className="block focus-visible:outline-offset-8"
          aria-label={`${props.title}の詳細を見る`}
        >
          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-900",
              props.featured && "md:aspect-[2/1]",
            )}
          >
            <WorkVisual
              className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              title={props.title}
              src={props.src}
              sizes={
                props.featured
                  ? "(max-width: 767px) 100vw, 1400px"
                  : "(max-width: 767px) 100vw, 50vw"
              }
              priority={props.priority}
            />
            <div className="absolute inset-0 border border-black/10 ring-1 ring-inset ring-white/10 dark:border-white/10" />
          </div>
          <div className="flex items-start justify-between gap-6 border-b border-slate-300 py-5 dark:border-slate-700">
            <div className="min-w-0">
              <h2
                id={`project-title-${props.id}`}
                className="font-rubik text-xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-2xl"
              >
                {props.title}
              </h2>
              <p className="mt-2 line-clamp-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {props.technology}
              </p>
            </div>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-300 transition-colors group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:border-slate-700 dark:group-hover:border-blue-400 dark:group-hover:bg-blue-400 dark:group-hover:text-slate-950">
              <ArrowUpRight
                className="size-5"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </article>
    </Wrapper>
  );
};

export { ProjectCard };
