import katex from "katex";
import "katex/dist/katex.min.css";

/**
 * Math typeset from TeX while the page is built, so the browser gets plain
 * markup and no script. Punctuation that follows the formula goes in `after`,
 * which keeps it from wrapping onto the next line alone.
 */
export function Formula({ tex, after }: { tex: string; after?: string }) {
  return (
    <span className="whitespace-nowrap">
      <span dangerouslySetInnerHTML={{ __html: katex.renderToString(tex) }} />
      {after}
    </span>
  );
}
