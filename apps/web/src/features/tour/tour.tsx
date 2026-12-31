"use client";

import dynamic from "next/dynamic";

export const Tour = dynamic(() => import("./tour-stage").then((module) => module.TourStage), { ssr: false });
