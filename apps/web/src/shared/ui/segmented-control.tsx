"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { useId } from "react";

type Option<Value extends string> = { value: Value; label: string };

type SegmentedControlProps<Value extends string> = {
  label: string;
  options: readonly Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  className?: string;
};

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<Value>) {
  const group = useId();
  return (
    <fieldset className={clsx("inline-flex max-w-full rounded-xl bg-mist p-1", className)}>
      <legend className="sr-only">{label}</legend>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <label
            key={option.value}
            className="relative flex h-10 flex-1 cursor-pointer items-center justify-center rounded-lg px-4 text-sm whitespace-nowrap has-focus-visible:outline-2 has-focus-visible:outline-seal"
          >
            <input
              type="radio"
              name={group}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {selected && (
              <motion.span
                layoutId={group}
                className="absolute inset-0 rounded-lg bg-paper shadow-node ring-1 ring-line"
              />
            )}
            <span className={clsx("relative transition-colors", selected ? "text-ink" : "text-slate")}>
              {option.label}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
