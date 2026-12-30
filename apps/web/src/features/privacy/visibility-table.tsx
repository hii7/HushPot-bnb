import { accessFor, VIEWERS } from "@hushpot/domain";
import { AccessMark } from "./access-mark";
import { FIELD_COPY, PRIVATE_FIELDS, VIEWER_LABELS } from "./visibility-copy";
import { ViewerBadge } from "./viewer-badge";

export function VisibilityTable() {
  return (
    <table className="w-full table-fixed border-separate border-spacing-x-1.5 border-spacing-y-1.5 text-left text-sm">
      <caption className="sr-only">What each viewer can see</caption>
      <colgroup>
        <col className="w-[31%]" />
      </colgroup>
      <thead>
        <tr>
          <td className="sticky top-16 z-10 bg-paper" />
          {VIEWERS.map((viewer) => (
            <th key={viewer} scope="col" className="sticky top-16 z-10 bg-paper pt-3 pb-3 font-normal">
              <span className="grid justify-items-center gap-2">
                <ViewerBadge viewer={viewer} />
                {VIEWER_LABELS[viewer]}
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PRIVATE_FIELDS.map((field) => (
          <tr key={field}>
            <th scope="row" className="pr-4 font-normal">
              <span className="block text-base leading-snug">{FIELD_COPY[field].label}</span>
              <span className="block text-xs text-faint">{FIELD_COPY[field].detail}</span>
            </th>
            {VIEWERS.map((viewer) => (
              <td key={viewer} className="p-0">
                <AccessMark access={accessFor(viewer, field)} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
