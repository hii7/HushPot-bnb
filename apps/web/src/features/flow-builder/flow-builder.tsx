"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Skeleton } from "@/shared/ui/skeleton";
import { useBuilderStore } from "./builder-store";
import { ExtraSlotsProvider, type ExtraPanels } from "./extra-slots";
import { STARTER_DRAFT } from "./model/examples";
import { Inspector } from "./panels/inspector";
import { StepTray } from "./panels/step-tray";
import { StepList } from "./step-list";
import { Toolbar } from "./toolbar/toolbar";
import { usePublishing } from "./use-publishing";
import { useSealing } from "./use-sealing";
import { useWideScreen } from "./use-wide-screen";

function CanvasSkeleton() {
  return (
    <div role="status" aria-label="Loading canvas" className="flex size-full items-center justify-center gap-11 *:rounded-[0.875rem] *:bg-shell">
      <Skeleton className="h-34 w-54" />
      <Skeleton className="h-34 w-68" />
      <Skeleton className="h-34 w-54" />
    </div>
  );
}

const FlowCanvas = dynamic(() => import("./canvas/flow-canvas").then((module) => module.FlowCanvas), {
  ssr: false,
  loading: CanvasSkeleton,
});
const MobileSheet = dynamic(() => import("./panels/mobile-sheet").then((module) => module.MobileSheet), { ssr: false });
const PublishDialog = dynamic(() => import("./dialogs/publish-dialog").then((module) => module.PublishDialog), {
  ssr: false,
});
const SimulationDialog = dynamic(() => import("./dialogs/simulation-dialog").then((module) => module.SimulationDialog), {
  ssr: false,
});
const ReadyDialog = dynamic(() => import("./dialogs/ready-dialog").then((module) => module.ReadyDialog), {
  ssr: false,
});

function useFreshStartAfterPublish() {
  useEffect(
    () => () => {
      const { published, reset } = useBuilderStore.getState();
      if (published) reset(STARTER_DRAFT);
    },
    [],
  );
}

type OpenDialog = "simulation" | "publish" | "ready" | null;

export function FlowBuilder({ extraPanels }: { extraPanels: ExtraPanels }) {
  const wide = useWideScreen();
  const published = useBuilderStore((state) => state.published);
  const sheetOpen = useBuilderStore((state) => state.sheet !== null || state.preview !== null);
  const [dialog, setDialog] = useState<OpenDialog>(null);
  const close = () => setDialog(null);

  const publishing = usePublishing({ onPublished: () => setDialog("ready"), onFailed: () => setDialog("publish") });

  function openPublish() {
    publishing.clearFailure();
    setDialog("publish");
  }

  useSealing();
  useFreshStartAfterPublish();

  return (
    <ExtraSlotsProvider panels={extraPanels}>
      <div data-theme="night" className="bg-board">
        <div className="bg-board min-[900px]:fixed min-[900px]:inset-x-0 min-[900px]:top-16 min-[900px]:bottom-0 min-[900px]:flex min-[900px]:flex-col">
          <div className="max-[900px]:sticky max-[900px]:top-16 max-[900px]:z-20">
            <Toolbar busy={publishing.busy} onSimulate={() => setDialog("simulation")} onPublish={openPublish} onShowConnection={() => setDialog("ready")} />
          </div>
          {wide !== true && (
            <div className="-mb-28 min-h-dvh overflow-x-clip pb-28 md:-mb-20 min-[900px]:hidden">
              <StepList />
            </div>
          )}
          {wide !== false && (
            <div className="hidden min-h-0 flex-1 min-[900px]:flex">
              <StepTray />
              <section aria-label="Canvas" className="relative min-w-0 flex-1">
                {wide ? <FlowCanvas /> : <CanvasSkeleton />}
              </section>
              <aside aria-label="Inspector" className="mr-4 mb-4 w-72 shrink-0 overflow-y-auto min-[1360px]:w-82 rounded-[0.875rem] border border-rim/13 bg-shell">
                <Inspector />
              </aside>
            </div>
          )}
        </div>
        {wide === false && sheetOpen && <MobileSheet />}
        {dialog === "simulation" && <SimulationDialog onExport={openPublish} onClose={close} />}
        {dialog === "publish" && <PublishDialog publishing={publishing} onClose={close} />}
        {dialog === "ready" && published && <ReadyDialog flow={published} onClose={close} />}
      </div>
    </ExtraSlotsProvider>
  );
}
