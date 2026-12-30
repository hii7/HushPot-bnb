import type { Access } from "@hushpot/domain";
import clsx from "clsx";
import { ACCESS_LOOK } from "./access-look";
import { ACCESS_LABELS } from "./visibility-copy";

export function AccessMark({ access }: { access: Access }) {
  const { surface, icon: AccessIcon } = ACCESS_LOOK[access];
  return (
    <span
      className={clsx("flex h-14 items-center justify-center gap-1.5 rounded-control text-xs whitespace-nowrap lg:text-sm", surface)}
    >
      <AccessIcon size={15} aria-hidden="true" className="hidden lg:block" />
      {ACCESS_LABELS[access]}
    </span>
  );
}
