import Image from "next/image";

import { cn } from "@/lib/utils/shadcn";

type WorkVisualProps = {
  title: string;
  src: string;
  priority?: boolean;
  sizes: string;
  className?: string;
};

const WorkVisual = ({
  title,
  src,
  priority,
  sizes,
  className,
}: WorkVisualProps) => {
  if (src === "/no_image.png") {
    const monogram = title.slice(0, 2).toUpperCase();

    return (
      <div
        className={cn(
          "relative flex size-full items-center justify-center overflow-hidden bg-[#101b3b] text-white",
          className,
        )}
        role="img"
        aria-label={`${title}のタイトルビジュアル`}
      >
        <div className="absolute inset-x-[8%] top-1/2 h-px -rotate-6 bg-blue-300/35" />
        <span
          className="font-rubik text-[clamp(5rem,18vw,14rem)] font-semibold leading-none tracking-[-0.08em] text-white/[0.09]"
          aria-hidden="true"
        >
          {monogram}
        </span>
        <span className="absolute bottom-[10%] left-[7%] max-w-[80%] font-rubik text-lg font-medium tracking-tight sm:text-2xl">
          {title}
        </span>
      </div>
    );
  }

  return (
    <Image
      className={cn("object-cover", className)}
      alt={`${title}のビジュアル`}
      src={src}
      fill
      sizes={sizes}
      priority={priority}
    />
  );
};

export { WorkVisual };
