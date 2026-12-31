"use client";

import { TEMPLATES } from "../model/examples";
import { TemplateCard } from "./template-card";

export function TemplateGallery() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {TEMPLATES.map((template) => (
        <li key={template.id}>
          <TemplateCard template={template} />
        </li>
      ))}
    </ul>
  );
}
