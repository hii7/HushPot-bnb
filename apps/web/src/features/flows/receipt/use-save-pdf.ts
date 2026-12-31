"use client";

import { useState } from "react";
import { flushSync } from "react-dom";

export function useSavePdf(fileName: string) {
  const [printing, setPrinting] = useState(false);

  function savePdf() {
    const pageTitle = document.title;
    addEventListener(
      "afterprint",
      () => {
        document.title = pageTitle;
        setPrinting(false);
      },
      { once: true },
    );
    flushSync(() => setPrinting(true));
    document.title = fileName;
    print();
  }

  return { printing, savePdf };
}
