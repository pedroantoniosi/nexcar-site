import type { ReactNode } from "react";

interface FeatureCardProps {
  variant?: "feature";
  title: string;
  description: string;
  icon: ReactNode;
}

interface NewsCardProps {
  variant: "news";
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  href: string;
}

type CardProps = FeatureCardProps | NewsCardProps;

export default function Card(props: CardProps) {
  if (props.variant === "news") {
    return (
      <article
        className="group flex flex-col h-full min-h-0  overflow-hidden 
      rounded-2xl border border-white/10 bg-neutral-900 transition-all duration-300
       hover:border-white/20"
      >
        <div className="relative min-h-0 flex-1 overflow-hidden bg-white/5">
          <img
            src={props.image}
            alt={props.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex shrink-0 flex-col gap-2 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-(--primary) ">
              {props.category}
            </span>

            <span className="text-xs text-white/50">{props.date}</span>
          </div>

          <h3 className="text-lg font-semibold text-white">{props.title}</h3>

          <p className="text-sm leading-relaxed text-white/60">
            {props.description}
          </p>

          <a
            href={props.href}
            className="flex w-fit items-center gap-2 text-sm font-semibold text-(--primary)  transition-colors hover:text-yellow-300"
          >
            Leia mais <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      className=" group flex flex-col gap-4 rounded-2xl border
     border-white/10 bg-neutral-900 p-6 transition-all duration-300 
     hover:-translate-y-1 hover:border-(--primary)"
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full 
      bg-(--primary) /10 text-black  transition-colors group-hover:bg-(--primary)
        group-hover:text-black"
      >
        {props.icon}
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-white">{props.title}</h3>

        <p className="text-sm leading-relaxed text-white/60">
          {props.description}
        </p>
      </div>
    </article>
  );
}
