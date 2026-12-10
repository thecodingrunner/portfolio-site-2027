class Component extends DCLogic {
  data() {
    return {
 "id": "arena",
 "dwg": "FM-06",
 "rev": "P1",
 "tbTitle": "THE ARENA",
 "prelimDefault": true,
 "sheetLbl": "Sheet 06 of 07 — Project",
 "kicker": "Dwg FM-06 · AI survival game · 2026",
 "titleLines": "The Arena",
 "lead": "A 3D survival game where AI-agent tributes fight to outlast each other while a live announcer narrates. You build a tribute, then watch the match and sponsor it with supplies.",
 "stamp": "Preliminary — not for construction",
 "liveHref": "https://[ARENA-URL]",
 "liveLbl": "Play",
 "repoHref": "https://github.com/thecodingrunner",
 "viewUrl": "[arena-url]/match",
 "viewAria": "Schematic of a match: camera switch, a five-zone low-poly arena with tribute markers, the announcer feed and a sponsor gift confirmation.",
 "viewCaption": "View A — live solo match on Glass Flats",
 "callouts": [
  {
   "x": "40%",
   "y": "52%",
   "title": "Rules engine owns the truth",
   "text": "A deterministic, seeded TypeScript engine resolves everything. LLM agents only pick intent from a fixed action menu, validated by schema, with a safe fallback."
  },
  {
   "x": "70%",
   "y": "21%",
   "title": "The event log is the contract",
   "text": "The client never computes outcomes. It replays sequence-numbered events, so seeking, reconnecting and replays all use the same mechanism."
  },
  {
   "x": "70%",
   "y": "84%",
   "title": "Gifts land in a promised round",
   "text": "The server simulates a few rounds ahead. A gift applies at the first unsimulated round, and the UI shows that exact round, never “next round”."
  },
  {
   "x": "16%",
   "y": "13%",
   "title": "One scene, several cameras",
   "text": "Broadcast (perspective) and Overhead (orthographic) share one React Three Fiber scene. Overhead is the 2D map; switching never restarts playback."
  },
  {
   "x": "56%",
   "y": "38%",
   "title": "Rivals’ prompts stay hidden",
   "text": "Each tribute’s personality prompt stays on the server until the match ends. Hiding it in the UI alone wouldn’t be enough."
  }
 ],
 "pao": [
  {
   "n": "01",
   "k": "Problem",
   "cls": "",
   "v": "LLM agents make great characters but unreliable referees. If a model decides outcomes, the game becomes unfair, untestable and open to prompt injection from player-written personalities. And every match costs real money."
  },
  {
   "n": "02",
   "k": "Approach",
   "cls": "",
   "v": "Separate truth from flavour. A pure, seeded rules engine owns all state; agents choose actions, the engine validates and resolves them, and a separate narrator turns events into commentary. A server-authoritative match loop streams events over WebSockets to a 3D client that only renders. Every match starts through one function that checks the allowance and records its cost."
  },
  {
   "n": "03",
   "k": "Outcome",
   "cls": "text-red-text",
   "v": "[Solo MVP live at URL, DATE.] [N matches played · about £X per 8-tribute match · Y% of decisions needing the fallback.]"
  }
 ],
 "meta": [
  {
   "k": "Role",
   "v": "Solo: game design, engine, agents, 3D, server, infra"
  },
  {
   "k": "Year",
   "v": "2026"
  },
  {
   "k": "Frontend",
   "v": "Next.js · TypeScript · Tailwind CSS · Zustand"
  },
  {
   "k": "3D",
   "v": "Three.js · React Three Fiber · drei · custom post-processing"
  },
  {
   "k": "Server",
   "v": "Node · ws (WebSockets) · Zod schemas · PostgreSQL"
  },
  {
   "k": "AI",
   "v": "LLM structured output for decisions · separate narrator"
  },
  {
   "k": "Infra",
   "v": "npm workspaces · Hetzner VPS · Coolify · Docker · Nginx"
  },
  {
   "k": "Status",
   "v": "[Live — solo MVP]"
  }
 ],
 "decisions": [
  [
   "LLMs choose intent, never outcomes",
   "Keeps the game fair, testable and debuggable. Invalid or malformed output becomes a default action, which also contains prompt injection from personality prompts."
  ],
  [
   "Store a seed plus an event log",
   "One source of truth for replays, reconnect catch-up and debugging. Agent memory is rebuilt from the log rather than stored."
  ],
  [
   "Positions are a viewer concern",
   "The engine only knows which zone a tribute is in. The browser picks a repeatable spot from a seeded hash, so match data never carries x/y coordinates."
  ],
  [
   "One match loop for every mode",
   "The loop knows nothing about rooms, accounts or plans. Solo has one connection; multiplayer will broadcast the same stream to several."
  ],
  [
   "Cost protection in layers",
   "Nginx request and connection limits, an Origin check on the WebSocket upgrade, per-connection message limits, and a daily LLM budget that holds even if a bot gets through."
  ],
  [
   "A PS2-era render style",
   "Low-poly flat shading, a low-res render target with dithering and vertex wobble. Distinctive, cheap on phones and forgiving of simple geometry."
  ]
 ],
 "diagrams": [
  {
   "title": "One round",
   "tag": "Section A–A",
   "note": "LLM calls run in parallel within a round. The engine never sees the network, the clock or Math.random(); all randomness comes from the seeded RNG.",
   "steps": [
    {
     "k": "01 · sim",
     "t": "Perception",
     "d": "What each tribute can see",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "02 · agents",
     "t": "Decision",
     "d": "LLM picks from the action menu",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "03 · agents",
     "t": "Validation",
     "d": "Schema check, else fallback",
     "arrow": true,
     "cls": "bg-hatch"
    },
    {
     "k": "04 · sim",
     "t": "Resolution",
     "d": "Seeded dice, stats, weapons",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "05 · shared",
     "t": "Events",
     "d": "Sequence-numbered, streamed to clients",
     "arrow": false,
     "cls": ""
    }
   ]
  },
  {
   "title": "System",
   "tag": "Section B–B",
   "note": "Server-authoritative: the simulation, LLM calls and API keys never leave the server. Clients send requests and render events.",
   "steps": [
    {
     "k": "apps/web",
     "t": "Next.js + R3F",
     "d": "3D arena, creator, playback queue",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "transport",
     "t": "WebSocket (ws)",
     "d": "Commands up, event batches down",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "apps/server",
     "t": "Match loop",
     "d": "startMatch(), buffer, sponsor timing",
     "arrow": true,
     "cls": "bg-hatch"
    },
    {
     "k": "packages",
     "t": "sim · agents",
     "d": "Pure engine · prompts and fallback",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "storage",
     "t": "PostgreSQL",
     "d": "Usage, event logs",
     "arrow": false,
     "cls": ""
    }
   ]
  }
 ],
 "prev": {
  "href": "Main.dc.html#citifi",
  "lbl": "Sheet 05",
  "name": "Citifi"
 },
 "next": {
  "href": "Main.dc.html#contact",
  "lbl": "Sheet 07",
  "name": "Contact"
 }
};
  }
  renderVals() {
    const s = this.state || {};
    const p = this.data();
    const theme = s.theme || this.props.theme || 'paper';
    const prelim = this.props.preliminary ?? p.prelimDefault;
    const active = s.active || 0;
    const callouts = p.callouts.map((c, i) => ({
      ...c, n: i + 1,
      ballCls: active === i + 1 ? 'balloon-active' : '', onCls: active === i + 1 ? 'callout-active' : '',
      enter: () => this.setState({ active: i + 1 })
    }));
    const decisions = p.decisions.map((d, i) => ({ n: String(i + 1).padStart(2, '0'), k: d[0], v: d[1] }));
    let ticksD = '';
    for (let x = 100; x <= 750; x += 26) ticksD += `M${x} 407 V419 `;
    return {
      p, theme, prelim, callouts, decisions, ticksD,
      isFT: p.id === 'ft', isArena: p.id === 'arena',
      leave: () => this.setState({ active: 0 }),
      isPaper: theme === 'paper', isBp: theme === 'blueprint',
      paperCls: theme === 'paper' ? 'on' : '', bpCls: theme === 'blueprint' ? 'on' : '',
      toPaper: () => this.setState({ theme: 'paper' }), toBp: () => this.setState({ theme: 'blueprint' })
    };
  }
}
