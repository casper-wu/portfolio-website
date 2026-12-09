import Link from "next/link";

interface IndexRowProps {
  index: string;
  title: string;
  category: string;
  year: string | number;
  href: string;
}

/**
 * The workhorse of the layout: one hairline-ruled row split into four segments.
 * Hover turns the whole line international orange — type size and position never move.
 */
export default function IndexRow({
  index,
  title,
  category,
  year,
  href,
}: IndexRowProps) {
  return (
    <Link
      href={href}
      className="group grid grid-cols-[40px_1fr_auto] md:grid-cols-[56px_1fr_180px_72px] items-baseline gap-x-4 gap-y-1 border-b border-ink/15 py-5 md:py-6 transition-colors duration-200 hover:text-orange focus-visible:text-orange"
    >
      <span className="label text-grey transition-colors duration-200 group-hover:text-orange">
        {index}
      </span>
      <span className="text-[clamp(1.35rem,2.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.03em]">
        {title}
      </span>
      <span className="label hidden md:block text-grey transition-colors duration-200 group-hover:text-orange">
        {category}
      </span>
      <span className="label text-grey text-right transition-colors duration-200 group-hover:text-orange">
        {year}
      </span>
    </Link>
  );
}
