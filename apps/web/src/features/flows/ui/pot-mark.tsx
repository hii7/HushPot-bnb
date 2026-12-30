import { LogoMark } from "@/shared/ui/logo";

export function PotMark() {
  return (
    <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-paper shadow-node ring-1 ring-line">
      <LogoMark className="size-7" />
    </span>
  );
}
