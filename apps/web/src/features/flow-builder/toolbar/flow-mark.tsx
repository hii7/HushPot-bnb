import { FlowArrowIcon } from "@phosphor-icons/react/ssr";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";

export function FlowMark() {
  return (
    <span
      aria-hidden="true"
      className="relative isolate grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl text-white"
    >
      <NavyBackdrop />
      <FlowArrowIcon size={20} weight="bold" />
    </span>
  );
}
