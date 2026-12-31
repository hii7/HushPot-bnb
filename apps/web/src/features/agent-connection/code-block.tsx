import { CopyButton } from "@/shared/ui/copy-button";

type CodeBlockProps = { title: string; text: string; label: string };

export function CodeBlock({ title, text, label }: CodeBlockProps) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate">{title}</p>
        <CopyButton text={text} label={label} variant="quiet" size="sm" className="h-10!" />
      </div>
      <pre className="overflow-x-auto rounded-control bg-mist p-4 font-mono text-xs leading-relaxed">{text}</pre>
    </div>
  );
}
