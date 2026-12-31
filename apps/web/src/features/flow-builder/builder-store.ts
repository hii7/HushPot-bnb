"use client";

import { MAX_STEPS, STEP_TRAITS, type Flow, type FlowDraft, type Step, type StepKind } from "@hushpot/domain";
import { create } from "zustand";
import { moveItem, type Point } from "./model/chain";
import { EMPTY_DRAFT, isUntouched, STARTER_DRAFT } from "./model/examples";
import type { Preview } from "./model/preview";
import type { Sheet } from "./model/sheet";
import { createStep } from "./model/step-catalog";
import type { ExtraId } from "./nodes/extras";

type BuilderData = {
  draft: FlowDraft;
  stash: FlowDraft | null;
  selection: string | null;
  sheet: Sheet | null;
  moved: Record<string, Point>;
  preview: Preview | null;
  published: Flow | null;
  sealed: number;
  extras: readonly ExtraId[];
};

type BuilderActions = {
  editDraft: (change: Partial<FlowDraft>) => void;
  addStep: (kind: StepKind, index?: number) => void;
  changeStep: (step: Step) => void;
  removeStep: (id: string) => void;
  reorderStep: (id: string, index: number) => void;
  placeNode: (id: string, point: Point) => void;
  alignNode: (id: string) => void;
  placeExtra: (id: ExtraId, point?: Point) => void;
  removeExtra: (id: ExtraId) => void;
  tidy: () => void;
  select: (id: string | null) => void;
  inspect: (id: string | null, sheet?: Sheet) => void;
  closeSheet: () => void;
  startEmpty: () => void;
  bringBack: () => void;
  startFrom: (template: FlowDraft) => void;
  startPreview: (preview: Preview) => void;
  advancePreview: () => void;
  closePreview: () => void;
  markPublished: (flow: Flow) => void;
  sealNext: () => void;
  reset: (draft: FlowDraft) => void;
};

function freshStart(draft: FlowDraft): BuilderData {
  return {
    draft,
    stash: null,
    selection: null,
    sheet: null,
    moved: {},
    preview: null,
    published: null,
    sealed: 0,
    extras: [],
  };
}

function without(points: Record<string, Point>, id: string): Record<string, Point> {
  return Object.fromEntries(Object.entries(points).filter(([key]) => key !== id));
}

export function draftToPublish(draft: FlowDraft): FlowDraft {
  return {
    ...draft,
    steps: draft.steps.map((step) => ({ ...step, label: step.label.trim() || STEP_TRAITS[step.kind].title })),
  };
}

export const useBuilderStore = create<BuilderData & BuilderActions>()((set) => ({
  ...freshStart(STARTER_DRAFT),
  editDraft: (change) => set(({ draft }) => ({ draft: { ...draft, ...change }, preview: null })),
  addStep: (kind, index) =>
    set(({ draft }) => {
      if (draft.steps.length >= MAX_STEPS) return {};
      const step = createStep(kind);
      const steps = draft.steps.toSpliced(index ?? draft.steps.length, 0, step);
      return { draft: { ...draft, steps }, selection: step.id, sheet: "inspector", preview: null };
    }),
  changeStep: (step) =>
    set(({ draft }) => ({
      draft: { ...draft, steps: draft.steps.map((entry) => (entry.id === step.id ? step : entry)) },
      preview: null,
    })),
  removeStep: (id) =>
    set(({ draft, moved, selection }) => ({
      draft: { ...draft, steps: draft.steps.filter((step) => step.id !== id) },
      moved: without(moved, id),
      selection: selection === id ? null : selection,
      sheet: null,
      preview: null,
    })),
  reorderStep: (id, index) =>
    set(({ draft }) => {
      const from = draft.steps.findIndex((step) => step.id === id);
      if (from < 0 || index < 0 || index >= draft.steps.length) return {};
      return { draft: { ...draft, steps: moveItem(draft.steps, from, index) }, preview: null };
    }),
  placeNode: (id, point) => set(({ moved }) => ({ moved: { ...moved, [id]: point } })),
  alignNode: (id) => set(({ moved }) => ({ moved: without(moved, id) })),
  placeExtra: (id, point) =>
    set(({ extras, moved }) => ({
      extras: extras.includes(id) ? extras : [...extras, id],
      moved: point ? { ...moved, [id]: point } : moved,
      selection: id,
      sheet: "inspector",
      preview: null,
    })),
  removeExtra: (id) =>
    set(({ extras, moved, selection }) => ({
      extras: extras.filter((extra) => extra !== id),
      moved: without(moved, id),
      selection: selection === id ? null : selection,
      sheet: null,
    })),
  tidy: () => set({ moved: {} }),
  select: (selection) => set({ selection, sheet: null, preview: null }),
  inspect: (selection, sheet = "inspector") => set({ selection, sheet, preview: null }),
  closeSheet: () => set({ sheet: null }),
  startEmpty: () => set(({ draft }) => ({ ...freshStart(EMPTY_DRAFT), stash: draft })),
  startFrom: (template) =>
    set(({ draft, stash, published }) => ({
      ...freshStart(template),
      stash: published || isUntouched(draft) ? stash : draft,
    })),
  bringBack: () => set(({ stash }) => freshStart(stash ?? STARTER_DRAFT)),
  startPreview: (preview) => set({ preview, selection: null, sheet: null }),
  advancePreview: () => set(({ preview }) => (preview ? { preview: { ...preview, reached: preview.reached + 1 } } : {})),
  closePreview: () => set({ preview: null }),
  markPublished: (published) =>
    set(({ draft }) => ({
      draft: draftToPublish(draft),
      published,
      sealed: 0,
      selection: null,
      sheet: null,
      preview: null,
    })),
  sealNext: () => set(({ sealed }) => ({ sealed: sealed + 1 })),
  reset: (draft) => set(freshStart(draft)),
}));
