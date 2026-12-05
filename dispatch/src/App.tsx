import { useCallback, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { AgentPane } from "./components/AgentPane"
import { TopBar } from "./components/TopBar"
import { PANES, type AgentStatus } from "./data/panes"

export default function App() {
  const [focused, setFocused] = useState<string | null>(null)
  const [generation, setGeneration] = useState(0)
  const [mobileTab, setMobileTab] = useState(PANES[0].id)
  const [paneStates, setPaneStates] = useState<Record<string, AgentStatus>>(() =>
    Object.fromEntries(PANES.map((p) => [p.id, "running"])),
  )

  const markStatus = useCallback((id: string, status: AgentStatus) => {
    setPaneStates((prev) => (prev[id] === status ? prev : { ...prev, [id]: status }))
  }, [])

  const running = useMemo(
    () => Object.values(paneStates).filter((s) => s === "running").length,
    [paneStates],
  )
  const done = useMemo(
    () => Object.values(paneStates).filter((s) => s === "done").length,
    [paneStates],
  )

  return (
    <div className="app-shell">
      <div className="atmosphere" aria-hidden>
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="grid-fade" />
      </div>

      <TopBar
        running={running}
        done={done}
        onReplayAll={() => {
          setGeneration((g) => g + 1)
          setPaneStates(Object.fromEntries(PANES.map((p) => [p.id, "running"])))
        }}
      />

      <main className="workspace">
        <motion.p
          className="workspace-lede"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Three specialist agents ship technical course content in parallel —
          glossary audits, network labs, and DevOps patches — on one screen.
        </motion.p>

        <div className="mobile-tabs" role="tablist" aria-label="Agent panes">
          {PANES.map((pane) => (
            <button
              key={pane.id}
              type="button"
              role="tab"
              aria-selected={mobileTab === pane.id}
              className={mobileTab === pane.id ? "is-active" : ""}
              style={{ ["--pane-accent" as string]: pane.accent }}
              onClick={() => setMobileTab(pane.id)}
            >
              {pane.name}
            </button>
          ))}
        </div>

        <div className={`pane-grid ${focused ? "has-focus" : ""}`}>
          {PANES.map((pane, i) => (
            <div
              key={`${pane.id}-${generation}`}
              className={`pane-slot ${mobileTab === pane.id ? "is-mobile-active" : ""} ${
                focused && focused !== pane.id ? "is-dimmed" : ""
              } ${focused === pane.id ? "is-expanded" : ""}`}
            >
              <AgentPane
                pane={pane}
                focused={focused === pane.id}
                stagger={0.12 + i * 0.1}
                startDelayMs={i * 700}
                onFocus={() =>
                  setFocused((current) => (current === pane.id ? null : pane.id))
                }
                onStatus={(status) => markStatus(pane.id, status)}
              />
            </div>
          ))}
        </div>
      </main>

      <footer className="app-footer">
        <span>Sample run · content mirrors a multi-pane agent session</span>
        <span className="footer-brand">Dispatch</span>
      </footer>
    </div>
  )
}
