// Embeds a Figma file. The file must be shared as "Anyone with the link can view".
export default function FigmaEmbed({ url, title }: { url: string; title: string }) {
  const embed = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ink-2">
      <div className="flex items-center justify-between border-b border-line px-4 py-3 text-sm">
        <span className="text-muted">{title}</span>
        <a href={url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
          Open in Figma ↗
        </a>
      </div>
      <iframe
        title={title}
        src={embed}
        loading="lazy"
        allowFullScreen
        className="aspect-[16/10] w-full"
      />
    </div>
  );
}
