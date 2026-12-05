import { motion } from "framer-motion"
import { useEffect, useRef } from "react"
import type { AgentStatus, PaneConfig } from "../data/panes"
import { formatElapsed, useAgentStream } from "../hooks/useAgentStream"
import { StreamLineView } from "./StreamLine"

type Props = {
  pane: PaneConfig
  focused: boolean
  onFocus: () => void
  onStatus: (status: AgentStatus) => void
  stagger: number
  startDelayMs?: number
}

export function AgentPane({
  pane,
  focused,
  onFocus,
  onStatus,
  stagger,
  startDelayMs = 0,
}: Props) {
  const { visibleLines, status, elapsed, restart, progress } = useAgentStream(
    pane.lines,
    true,
    startDelayMs,
  )
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    onStatus(status)
  }, [onStatus, status])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [visibleLines.length])

  return (
    <motion.section
      className={`agent-pane ${focused ? "is-focused" : ""}`}
      style={{ ["--pane-accent" as string]: pane.accent }}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: stagger, ease: [0.22, 1, 0.36, 1] }}
      onClick={onFocus}
      layout
    >
      <header className="pane-header">
        <div className="pane-title-row">
          <span className="pane-dot" aria-hidden />
          <h2>{pane.name}</h2>
          <span className={`pane-status status-${status}`}>
            {status === "running" && <span className="pulse" aria-hidden />}
            {status === "running" ? `running ${formatElapsed(elapsed)}` : status}
          </span>
        </div>
        <p className="pane-task">{pane.task}</p>
        <div className="pane-progress" aria-hidden>
          <motion.div
            className="pane-progress-bar"
            animate={{ width: `${Math.max(4, progress * 100)}%` }}
            transition={{ ease: "easeOut", duration: 0.2 }}
          />
        </div>
      </header>

      <div className="pane-body" ref={scroller}>
        {visibleLines.map((line, i) => (
          <motion.div
            key={`${pane.id}-${i}-${line.text.slice(0, 24)}`}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18 }}
          >
            <StreamLineView line={line} />
          </motion.div>
        ))}
        {status === "running" && <span className="caret" aria-hidden />}
      </div>

      <footer className="pane-footer">
        <div className="pane-session">
          <span>[{pane.session}]</span>
          <span className="tmux-mark">tmux*</span>
        </div>
        <div className="pane-stats">
          {pane.stats.map((s) => (
            <span key={s.label}>
              <em>{s.label}</em> {s.value}
            </span>
          ))}
        </div>
        {status === "done" && (
          <motion.div
            className="pane-done"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p>{pane.finishMessage}</p>
            <button
              type="button"
              className="replay-btn"
              onClick={(e) => {
                e.stopPropagation()
                restart()
              }}
            >
              Replay agent
            </button>
          </motion.div>
        )}
      </footer>
    </motion.section>
  )
}
