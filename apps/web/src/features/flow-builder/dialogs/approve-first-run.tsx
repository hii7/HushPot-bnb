type ApproveFirstRunProps = { checked: boolean; onChange: (checked: boolean) => void };

export function ApproveFirstRun({ checked, onChange }: ApproveFirstRunProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-panel border border-rim/6 bg-well p-4 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 size-4.5 shrink-0 accent-seal"
      />
      <span className="grid gap-0.5">
        Approve the first run now
        <span className="text-xs text-slate">
          Your agent can start it as soon as this is published. Later runs still ask you each time.
        </span>
      </span>
    </label>
  );
}
