import type { Block } from "@/lib/content";

export default function ContentBlocks({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];

  const flush = (key: string) => {
    if (list.length) {
      out.push(
        <ul key={key} className="my-4 space-y-2 pl-1">
          {list.map((t, i) => (
            <li key={i} className="flex gap-3 text-ink-soft">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      );
      list = [];
    }
  };

  blocks.forEach((b, i) => {
    if (b.type === "li") {
      list.push(b.text);
      return;
    }
    flush(`ul-${i}`);
    if (b.type === "heading") {
      out.push(
        <h2 key={i} className="mt-10 text-2xl font-bold text-ink first:mt-0">
          {b.text}
        </h2>
      );
    } else {
      out.push(
        <p key={i} className="mt-4 text-base leading-relaxed text-ink-soft">
          {b.text}
        </p>
      );
    }
  });
  flush("ul-end");

  return <div>{out}</div>;
}
