import { useCallback, useEffect, useRef, useState } from "react"
import type { AgentStatus, StreamLine } from "../data/panes"

export function useAgentStream(
  lines: StreamLine[],
  autoStart = true,
  startDelayMs = 0,
) {
  const [visible, setVisible] = useState(0)
  const [status, setStatus] = useState<AgentStatus>(autoStart ? "running" : "idle")
  const [startedAt, setStartedAt] = useState(() => Date.now())
  const [elapsed, setElapsed] = useState(0)
  const timer = useRef<number | null>(null)
  const tick = useRef<number | null>(null)

  const clearTimers = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current)
    if (tick.current) window.clearInterval(tick.current)
    timer.current = null
    tick.current = null
  }, [])

  const run = useCallback(
    (from = 0) => {
      clearTimers()
      setVisible(from)
      setStatus("running")
      const start = Date.now()
      setStartedAt(start)
      setElapsed(0)
      tick.current = window.setInterval(() => {
        setElapsed(Math.floor((Date.now() - start) / 1000))
      }, 250)

      const step = (i: number) => {
        if (i >= lines.length) {
          setStatus("done")
          if (tick.current) window.clearInterval(tick.current)
          tick.current = null
          return
        }
        setVisible(i + 1)
        const delay = Math.round((lines[i]?.delay ?? 80) * 4.2)
        timer.current = window.setTimeout(() => step(i + 1), delay)
      }
      timer.current = window.setTimeout(() => step(from), Math.max(180, startDelayMs))
    },
    [clearTimers, lines, startDelayMs],
  )

  const restart = useCallback(() => run(0), [run])

  useEffect(() => {
    if (autoStart) run(0)
    return clearTimers
  }, [autoStart, clearTimers, run])

  return {
    visibleLines: lines.slice(0, visible),
    status,
    elapsed,
    startedAt,
    restart,
    progress: lines.length ? visible / lines.length : 0,
  }
}

export function formatElapsed(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return m > 0 ? `${m}m ${s.toString().padStart(2, "0")}s` : `${s}s`
}
