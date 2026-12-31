const WIDTH = 1280;
const HEIGHT = 720;

export function DocsClip({ name, caption }: { name: string; caption: string }) {
  return (
    <figure className="mt-7 overflow-hidden rounded-panel bg-paper ring-1 ring-line">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`/docs/${name}-still.webp`} />
        <img src={`/docs/${name}.webp`} alt={caption} width={WIDTH} height={HEIGHT} loading="lazy" className="h-auto w-full" />
      </picture>
      <figcaption className="border-t border-line px-4 py-2.5 text-sm text-slate">{caption}</figcaption>
    </figure>
  );
}
