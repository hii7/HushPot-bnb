import { CaretDownIcon } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import { useId, type ComponentProps, type ReactNode } from "react";

type FieldFrameProps = {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
};

type FieldText = Pick<FieldFrameProps, "label" | "hint" | "error">;

type FieldLook = FieldText & { leading?: ReactNode };

const CONTROL =
  "h-11 w-full rounded-control bg-paper px-3 text-base text-ink ring-1 ring-inset ring-field transition-shadow placeholder:text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-seal aria-invalid:ring-stop sm:text-sm";

function FieldFrame({ id, label, hint, error, children }: FieldFrameProps) {
  return (
    <div className="grid gap-1.5">
      <label id={`${id}-label`} htmlFor={id} className="text-sm text-ink">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={`${id}-note`} role={error ? "alert" : undefined} className={clsx("text-xs", error ? "text-stop" : "text-faint")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

function describe(id: string, { hint, error }: FieldText) {
  return { "aria-invalid": Boolean(error), "aria-describedby": error || hint ? `${id}-note` : undefined };
}

function Leading({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
      {children}
    </span>
  );
}

function Caret() {
  return (
    <CaretDownIcon
      size={16}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-3.5 my-auto text-slate"
    />
  );
}

export function TextField({
  label,
  hint,
  error,
  leading,
  suffix,
  className,
  ...props
}: Omit<ComponentProps<"input">, "id"> & FieldLook & { suffix?: string }) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        {leading && <Leading>{leading}</Leading>}
        <input
          id={id}
          className={clsx(CONTROL, leading && "pl-11", suffix && "pr-16", className)}
          autoComplete="off"
          {...describe(id, { label, hint, error })}
          {...props}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-faint">
            {suffix}
          </span>
        )}
      </div>
    </FieldFrame>
  );
}

export function SelectField({
  label,
  hint,
  error,
  leading,
  className,
  children,
  ...props
}: Omit<ComponentProps<"select">, "id"> & FieldLook) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        {leading && <Leading>{leading}</Leading>}
        <select
          id={id}
          className={clsx(CONTROL, "appearance-none truncate pr-10", leading && "pl-11", className)}
          {...describe(id, { label, hint, error })}
          {...props}
        >
          {children}
        </select>
        <Caret />
      </div>
    </FieldFrame>
  );
}

export function PickerField({
  label,
  hint,
  error,
  leading,
  className,
  children,
  ...props
}: Omit<ComponentProps<"button">, "id" | "type"> & FieldLook) {
  const id = useId();
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        {leading && <Leading>{leading}</Leading>}
        <button
          id={id}
          type="button"
          aria-haspopup="dialog"
          aria-labelledby={`${id}-label ${id}`}
          className={clsx(CONTROL, "truncate pr-10 text-left hover:ring-ink/40", leading && "pl-11", className)}
          {...describe(id, { label, hint, error })}
          {...props}
        >
          {children}
        </button>
        <Caret />
      </div>
    </FieldFrame>
  );
}
