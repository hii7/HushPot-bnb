import type { Access } from "@hushpot/domain";
import { EyeIcon, LockSimpleIcon, UserIcon } from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";

export const ACCESS_LOOK: Record<Access, { surface: string; icon: Icon }> = {
  visible: { surface: "bg-earn text-ink", icon: EyeIcon },
  "own-only": { surface: "bg-seal-soft text-seal-deep night:text-ink", icon: UserIcon },
  hidden: { surface: "bg-seal text-paper", icon: LockSimpleIcon },
};
