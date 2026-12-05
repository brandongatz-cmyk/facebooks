import type { StreamLine as Line } from "../data/panes"

export function StreamLineView({ line }: { line: Line }) {
  if (!line.text) return <div className="stream-gap" aria-hidden />

  return (
    <div className={`stream-line kind-${line.kind}`}>
      {line.kind === "add" && <span className="gutter">+</span>}
      {line.kind === "del" && <span className="gutter">−</span>}
      {(line.kind === "cmd" ||
        line.kind === "meta" ||
        line.kind === "ok" ||
        line.kind === "warn" ||
        line.kind === "plain") && <span className="gutter" />}
      <span className="stream-text">{line.text}</span>
    </div>
  )
}
