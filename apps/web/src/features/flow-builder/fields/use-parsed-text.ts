import { useState } from "react";

type ParsedText<Value> = {
  value: Value;
  read: (text: string) => Value;
  write: (value: Value) => string;
  onChange: (value: Value) => void;
};

export function useParsedText<Value>({ value, read, write, onChange }: ParsedText<Value>) {
  const [text, setText] = useState(() => write(value));
  const shown = read(text) === value ? text : write(value);

  function edit(next: string) {
    setText(next);
    onChange(read(next));
  }

  return [shown, edit] as const;
}
