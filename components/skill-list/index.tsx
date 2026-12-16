type SkillListProps = {
  title: string;
  items: readonly string[];
};

export const SkillList = ({
  title,
  items,
}: SkillListProps) => {
  return (
    <section className="grid gap-5 border-t border-[var(--portfolio-line)] py-8 md:grid-cols-[minmax(10rem,0.6fr)_minmax(0,1.4fr)] md:py-10">
      <h2 className="font-rubik text-sm font-semibold text-[var(--portfolio-accent)]">
        {title}
      </h2>
      <ul
        className="flex flex-wrap gap-x-6 gap-y-3"
        aria-label={`${title}一覧`}
      >
        {items.map((item) => (
          <li
            key={item}
            className="text-base font-medium text-[var(--portfolio-ink)] sm:text-lg"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};
