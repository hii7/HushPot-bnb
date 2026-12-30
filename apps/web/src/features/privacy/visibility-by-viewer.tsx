"use client";

import { accessFor, VIEWERS, type Access, type Viewer } from "@hushpot/domain";
import clsx from "clsx";
import { useState } from "react";
import { SegmentedControl } from "@/shared/ui/segmented-control";
import { ACCESS_LOOK } from "./access-look";
import { FIELD_COPY, PRIVATE_FIELDS, VIEWER_LABELS } from "./visibility-copy";
import { ViewerBadge } from "./viewer-badge";

const VIEWER_OPTIONS = VIEWERS.map((viewer) => ({ value: viewer, label: VIEWER_LABELS[viewer] }));

const GROUPS: readonly { access: Access; title: string }[] = [
  { access: "visible", title: "Can see" },
  { access: "own-only", title: "Can see for their own payment" },
  { access: "hidden", title: "Cannot see" },
];

function groupFields(viewer: Viewer) {
  return GROUPS.map((group) => ({
    ...group,
    fields: PRIVATE_FIELDS.filter((field) => accessFor(viewer, field) === group.access),
  })).filter((group) => group.fields.length > 0);
}

export function VisibilityByViewer() {
  const [viewer, setViewer] = useState<Viewer>("public");
  return (
    <div className="grid gap-6">
      <SegmentedControl
        label="Choose who is looking"
        options={VIEWER_OPTIONS}
        value={viewer}
        onChange={setViewer}
        className="w-full overflow-x-auto [scrollbar-width:none] [&>label]:h-10 [&>label]:px-1.5 [&>label]:text-xs"
      />
      <div aria-live="polite" className="grid gap-3">
        <p className="flex items-center gap-3 pb-1 text-xl tracking-[-0.04em]">
          <ViewerBadge viewer={viewer} size={44} />
          {VIEWER_LABELS[viewer]}
        </p>
        {groupFields(viewer).map((group) => {
          const { surface, icon: AccessIcon } = ACCESS_LOOK[group.access];
          return (
            <section key={group.access} className={clsx("rounded-panel p-5", surface)}>
              <h3 className="flex items-center gap-2 pb-3 text-sm">
                <AccessIcon size={18} aria-hidden="true" />
                {group.title}
              </h3>
              <ul className="grid gap-2 text-lg leading-snug">
                {group.fields.map((field) => (
                  <li key={field}>{FIELD_COPY[field].label}</li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
