import type { Pic as PicData } from "@/lib/chart-types";
import { SVG_PICS } from "@/lib/pics";

// one picture: emoji, a small drawing, or a color circle
export default function Pic({ pic }: { pic?: PicData }) {
  if (!pic) return null;
  if (pic.svg)
    return (
      <svg
        className="pic-svg"
        viewBox="0 0 100 100"
        width={64}
        height={64}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: SVG_PICS[pic.svg] }}
      />
    );
  if (pic.color) return <span className="pic-color" style={{ background: pic.color }} aria-hidden="true" />;
  if (pic.emoji)
    return (
      <span className="pic-emoji" aria-hidden="true">
        {pic.emoji}
      </span>
    );
  return null;
}
