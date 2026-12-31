import type { ReactNode } from "react";
import { LogoMark } from "@/shared/ui/logo";
import { NavyPanel } from "./navy-panel";

type MissingStateProps = { title: string; description: ReactNode; action: ReactNode };

export function MissingState({ title, description, action }: MissingStateProps) {
  return (
    <div className="pt-8 sm:pt-12">
      <NavyPanel className="grid justify-items-start gap-6 rounded-panel p-7 sm:p-14">
        <span className="grid size-14 place-items-center rounded-panel bg-paper text-ink">
          <LogoMark className="size-8" />
        </span>
        <div className="grid max-w-xl gap-3">
          <h1 className="text-headline">{title}</h1>
          <p className="text-white/90">{description}</p>
        </div>
        {action}
      </NavyPanel>
    </div>
  );
}
