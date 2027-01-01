const SHARE_URL = "https://youtu.be/";

export function videoIdOf(url: string): string | undefined {
  return url.startsWith(SHARE_URL) ? url.slice(SHARE_URL.length) : undefined;
}

export function DocsVideo({ id, caption }: { id: string; caption: string }) {
  return (
    <figure className="mt-7 overflow-hidden rounded-panel bg-paper ring-1 ring-line">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={caption}
        loading="lazy"
        allow="encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block aspect-video w-full"
      />
      <figcaption className="border-t border-line px-4 py-2.5 text-sm text-slate">{caption}</figcaption>
    </figure>
  );
}
