export type LineKind = "plain" | "add" | "del" | "meta" | "cmd" | "ok" | "warn"

export type StreamLine = {
  kind: LineKind
  text: string
  delay?: number
}

export type AgentStatus = "idle" | "running" | "done" | "failed"

export type PaneConfig = {
  id: string
  name: string
  session: string
  agent: string
  accent: string
  task: string
  lines: StreamLine[]
  finishMessage: string
  stats: { label: string; value: string }[]
}

export const PANES: PaneConfig[] = [
  {
    id: "glossary",
    name: "glossary",
    session: "glossary:0",
    agent: "Glossary audit 12",
    accent: "var(--accent-glossary)",
    task: "Audit terms2.json against lesson anchors",
    finishMessage: "Agent 'Glossary audit 12' finished · 14 terms reviewed",
    stats: [
      { label: "edits", value: "14" },
      { label: "flags", value: "3" },
      { label: "course", value: "data+devops" },
    ],
    lines: [
      { kind: "meta", text: "● reading terms2.json · batch-42", delay: 200 },
      { kind: "plain", text: '{', delay: 80 },
      {
        kind: "del",
        text: '  "term": "category dtype",',
        delay: 40,
      },
      {
        kind: "del",
        text: '  "course": ["data"],',
        delay: 40,
      },
      {
        kind: "add",
        text: '  "term": "category dtype",',
        delay: 50,
      },
      {
        kind: "add",
        text: '  "anchors": ["pandas.Categorical", "astype"],',
        delay: 50,
      },
      {
        kind: "add",
        text: '  "course": ["data"], "tutorial": "tutorial_18"',
        delay: 50,
      },
      { kind: "plain", text: "}", delay: 40 },
      { kind: "plain", text: "", delay: 120 },
      {
        kind: "meta",
        text: "── Audit round (terms2.json) ─────────────────",
        delay: 180,
      },
      {
        kind: "add",
        text: "ssh-config — `.ssh/config` Host blocks map aliases",
        delay: 90,
      },
      {
        kind: "add",
        text: "  to IdentityFile + ProxyJump. Keep lesson in sync.",
        delay: 70,
      },
      {
        kind: "warn",
        text: "ascii-art — definition too narrow; charset ≠ art.",
        delay: 100,
      },
      {
        kind: "add",
        text: "asset-register — BeautifulSoup scrape → S3 bucket",
        delay: 90,
      },
      {
        kind: "add",
        text: "  inventory. Flag stale keys in tutorial_31.",
        delay: 70,
      },
      {
        kind: "ok",
        text: "bucket — S3 object store; anchors match lesson.",
        delay: 80,
      },
      {
        kind: "meta",
        text: "note: atime/ctime notes moved to drafting-notes.md",
        delay: 120,
      },
    ],
  },
  {
    id: "networking",
    name: "networkpp",
    session: "networking:0",
    agent: "BGP neighbor pass",
    accent: "var(--accent-network)",
    task: "Stabilize hq-core1 ExStart → Exchange",
    finishMessage: "Agent 'BGP neighbor pass' finished · FRR written",
    stats: [
      { label: "nodes", value: "3" },
      { label: "pings", value: "ok" },
      { label: "mtu", value: "fixed" },
    ],
    lines: [
      { kind: "cmd", text: "$ python3 levels/is.py --node hq-core1", delay: 220 },
      {
        kind: "warn",
        text: "bgp: neighbor 10.10.0.2 state ExStart (mtu mismatch)",
        delay: 140,
      },
      {
        kind: "meta",
        text: "patching vlan 40 mtu 1500 → 9000 on hq-edge1",
        delay: 160,
      },
      {
        kind: "del",
        text: "ip link set eth1 mtu 1500",
        delay: 120,
      },
      {
        kind: "add",
        text: "ip link set eth1 mtu 9000",
        delay: 120,
      },
      {
        kind: "cmd",
        text: "$ L5a_write.b hq-core1 --frr",
        delay: 180,
      },
      {
        kind: "plain",
        text: "write memory · hq-ctrl ………………………………………… ok",
        delay: 90,
      },
      {
        kind: "plain",
        text: "write memory · hq-edge1 ……………………………………… ok",
        delay: 90,
      },
      {
        kind: "cmd",
        text: "$ ping -c 3 10.10.0.2",
        delay: 140,
      },
      {
        kind: "ok",
        text: "64 bytes from 10.10.0.2: icmp_seq=1 ttl=64 time=0.4ms",
        delay: 70,
      },
      {
        kind: "ok",
        text: "64 bytes from 10.10.0.2: icmp_seq=2 ttl=64 time=0.3ms",
        delay: 70,
      },
      {
        kind: "ok",
        text: "bgp: neighbor 10.10.0.2 state Exchange → Established",
        delay: 120,
      },
      {
        kind: "add",
        text: "router bgp 65001",
        delay: 100,
      },
      {
        kind: "add",
        text: "  neighbor 10.10.0.2 remote-as 65002",
        delay: 100,
      },
      {
        kind: "meta",
        text: "saved FRR config on hq-core1, hq-edge1",
        delay: 100,
      },
    ],
  },
  {
    id: "devops",
    name: "devops",
    session: "devops:0",
    agent: "DevOps decision 28 patch",
    accent: "var(--accent-devops)",
    task: "Scale sync-api + lock resource limits",
    finishMessage: "Agent 'DevOps decision 28 patch' finished",
    stats: [
      { label: "files", value: "9" },
      { label: "scale", value: "×3" },
      { label: "time", value: "2m51s" },
    ],
    lines: [
      {
        kind: "meta",
        text: "Step 1 nearly done… checking Security + Data decisions",
        delay: 240,
      },
      {
        kind: "plain",
        text: "# docker-compose.yml",
        delay: 100,
      },
      {
        kind: "add",
        text: "  sync-api:",
        delay: 110,
      },
      {
        kind: "add",
        text: "    image: registry.lab/sync-api:1.4.2",
        delay: 110,
      },
      {
        kind: "add",
        text: "    deploy:",
        delay: 90,
      },
      {
        kind: "add",
        text: "      replicas: 3",
        delay: 90,
      },
      {
        kind: "add",
        text: "      resources:",
        delay: 90,
      },
      {
        kind: "add",
        text: "        limits: { cpus: '0.50', memory: 512M }",
        delay: 120,
      },
      {
        kind: "cmd",
        text: "$ docker-compose up -d --scale sync-api=3",
        delay: 160,
      },
      {
        kind: "ok",
        text: "Creating sync-api_1 … done",
        delay: 70,
      },
      {
        kind: "ok",
        text: "Creating sync-api_2 … done",
        delay: 70,
      },
      {
        kind: "ok",
        text: "Creating sync-api_3 … done",
        delay: 70,
      },
      {
        kind: "meta",
        text: "Cogitated for 2m 51s… Done",
        delay: 140,
      },
      {
        kind: "ok",
        text: "saved devops-fall-2020-11-18-fixed.json",
        delay: 90,
      },
      {
        kind: "ok",
        text: "saved apply_lab_patch.py · tutorial_60 anchors ok",
        delay: 90,
      },
    ],
  },
]
