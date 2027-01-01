import { InfoIcon, LinkSimpleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyIconButton } from "./copy-icon-button";
import { DocsClip } from "./docs-clip";
import { DocsVideo, videoIdOf } from "./docs-video";
import { headingId } from "./model/headings";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children) : "";
}

const COMPONENTS: Components = {
  h2: ({ children }) => {
    const id = headingId(textOf(children));
    return (
      <h2 id={id} className="group mt-14 scroll-mt-24 text-xl tracking-[-0.035em]">
        <a href={`#${id}`} className="inline-flex items-center gap-2">
          {children}
          <LinkSimpleIcon size={16} aria-hidden="true" className="text-faint opacity-0 transition-opacity group-hover:opacity-100" />
        </a>
      </h2>
    );
  },
  p: ({ node, children }) => {
    const only = node?.children.length === 1 ? node.children[0] : undefined;
    if (only?.type === "element" && only.tagName === "img") return children;
    return <p className="mt-5 text-pretty text-ink/80">{children}</p>;
  },
  img: ({ src, alt = "" }) => {
    const video = videoIdOf(String(src));
    return video ? <DocsVideo id={video} caption={alt} /> : <DocsClip name={String(src)} caption={alt} />;
  },
  a: ({ href = "", children }) => (
    <Link
      href={href}
      {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
      className="text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:decoration-ink"
    >
      {children}
    </Link>
  ),
  strong: ({ children }) => <strong className="font-bold text-ink">{children}</strong>,
  ul: ({ children }) => <ul className="mt-5 grid list-disc gap-2.5 pl-5 text-ink/80 marker:text-faint">{children}</ul>,
  ol: ({ children }) => <ol className="mt-5 grid list-decimal gap-2.5 pl-5 text-ink/80 marker:text-faint">{children}</ol>,
  li: ({ children }) => <li className="pl-1 text-pretty">{children}</li>,
  code: ({ children }) => (
    <code className="rounded-md bg-mist px-1.5 py-0.5 font-mono text-[0.84em] wrap-anywhere text-ink ring-1 ring-line">{children}</code>
  ),
  pre: ({ children }) => {
    const text = textOf(children).trimEnd();
    return (
      <div className="relative mt-5 rounded-panel bg-mist ring-1 ring-line">
        <pre className="overflow-x-auto p-4 pr-14 font-mono text-sm leading-relaxed">{text}</pre>
        <CopyIconButton text={text} label="Copy code" className="absolute top-2 right-2 bg-mist" />
      </div>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="mt-6 flex gap-3 rounded-panel bg-seal-soft p-4 [&_p]:mt-0 [&_p]:text-ink">
      <InfoIcon size={20} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-seal" />
      <div>{children}</div>
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto rounded-panel ring-1 ring-line">
      <table className="w-full min-w-xl text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-mist">{children}</thead>,
  th: ({ children }) => <th className="px-4 py-3 font-normal text-slate">{children}</th>,
  td: ({ children }) => <td className="border-t border-line px-4 py-3 align-top text-ink/80 first:text-ink">{children}</td>,
};

export function DocsMarkdown({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
      {children}
    </Markdown>
  );
}
