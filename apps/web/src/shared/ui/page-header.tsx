import type { ReactNode, Ref } from "react";

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  headingRef?: Ref<HTMLHeadingElement>;
};

export function PageHeader({ title, description, actions, headingRef }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pt-10 pb-8 sm:pt-14">
      <div className="grid max-w-2xl gap-2">
        <h1 ref={headingRef} tabIndex={headingRef ? -1 : undefined} className="text-headline outline-none">
          {title}
        </h1>
        {description && <p className="text-base text-slate">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}
