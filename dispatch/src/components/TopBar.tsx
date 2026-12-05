import { motion } from "framer-motion"

type Props = {
  running: number
  done: number
  onReplayAll: () => void
}

export function TopBar({ running, done, onReplayAll }: Props) {
  return (
    <motion.header
      className="topbar"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="brand">
        <div className="brand-mark" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <div className="brand-copy">
          <strong>Dispatch</strong>
          <span>parallel agent panes</span>
        </div>
      </div>

      <div className="topbar-meta">
        <span className="chip">
          <i className="live-dot" />
          {running} running · {done} done
        </span>
        <button type="button" className="ghost-btn" onClick={onReplayAll}>
          Respawn all
        </button>
      </div>
    </motion.header>
  )
}
