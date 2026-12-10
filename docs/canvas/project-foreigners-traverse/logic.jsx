class Component extends DCLogic {
  data() {
    return {
 "id": "ft",
 "dwg": "FM-04",
 "rev": "E",
 "tbTitle": "FOREIGNERS TRAVERSE",
 "prelimDefault": false,
 "sheetLbl": "Sheet 04 of 07 — Project",
 "kicker": "Dwg FM-04 · Bilingual travel journal · 2026",
 "titleLines": "Foreigners\nTraverse",
 "lead": "A bilingual English / 日本語 journal of a solo bike ride the length of Japan, with an interactive 3D route explorer, a map archive and a headless CMS behind it.",
 "stamp": "",
 "liveHref": "https://foreigners-traverse.com",
 "liveLbl": "Live site",
 "repoHref": "https://github.com/thecodingrunner/foreigners-traverse",
 "viewUrl": "foreigners-traverse.com/en/explore/9",
 "viewAria": "Schematic of the 3D explorer: a stage panel on the left, stylised terrain with the route draped over it, and a playback timeline along the bottom.",
 "viewCaption": "View A — 3D explorer, /explore/:stage",
 "callouts": [
  {
   "x": "28%",
   "y": "30%",
   "title": "HTML first, 3D last",
   "text": "The stage panel and timeline are server-rendered and work without WebGL. /explore/9 renders correctly before any JavaScript runs."
  },
  {
   "x": "76%",
   "y": "26%",
   "title": "3D only renders state",
   "text": "The Three.js canvas is client-only and lazy-loaded. It subscribes to a Zustand store and holds no app logic, so it can be swapped or turned off."
  },
  {
   "x": "53.5%",
   "y": "84%",
   "title": "Playback is a distance lookup",
   "text": "Every route point stores its cumulative distance, so progress in km maps straight to a position and stage boundaries are just distances."
  },
  {
   "x": "44%",
   "y": "57%",
   "title": "Shader, not textures",
   "text": "A second heightmap channel stores each pixel’s distance from the route. The terrain shader uses it to draw halo bands, coloured from the site’s design tokens."
  },
  {
   "x": "36%",
   "y": "3.5%",
   "title": "No refetch between stages",
   "text": "The loader returns every stage once, and shouldRevalidate skips it when only :stage changes. Shareable URLs, working back button, no extra round trip."
  }
 ],
 "pao": [
  {
   "n": "01",
   "k": "Problem",
   "cls": "",
   "v": "I wanted one home for a day-by-day ride across Japan that reads natively in both English and Japanese, and makes the route itself the way in, not a list of posts. It also had to work as a full-stack portfolio piece."
  },
  {
   "n": "02",
   "k": "Approach",
   "cls": "",
   "v": "A React Router (SSR) front end on Strapi, talking only over typed GraphQL. Heavy geodata never touches the CMS: Node scripts turn GPX tracks and GSI elevation tiles into static GeoJSON, a heightmap and route.json at build time. The map and 3D explorer are enhancements layered on server-rendered HTML."
  },
  {
   "n": "03",
   "k": "Outcome",
   "cls": "text-red-text",
   "v": "Empty repo to production in about three weeks. I planned it first (brief, architecture doc, spec, roadmap) and used Claude as a pair programmer, reading every change before it went in. The site is complete and self-hosted on my own VPS."
  }
 ],
 "meta": [
  {
   "k": "Role",
   "v": "Solo: design, development, writing, translation, hosting"
  },
  {
   "k": "Year",
   "v": "2026 · about 3 weeks"
  },
  {
   "k": "Frontend",
   "v": "React Router (framework mode) · TypeScript · Tailwind CSS v4 · Zustand"
  },
  {
   "k": "3D & maps",
   "v": "Three.js + custom GLSL · MapLibre GL"
  },
  {
   "k": "Content",
   "v": "Strapi · GraphQL + Code Generator · PostgreSQL"
  },
  {
   "k": "Infra",
   "v": "Hetzner VPS · Coolify · Docker · Nginx"
  },
  {
   "k": "Status",
   "v": "Live"
  }
 ],
 "decisions": [
  [
   "Strapi instead of a custom admin",
   "One author doesn’t need a bespoke editor and login. Dropping the earlier Next.js + TipTap + Auth.js plan removed a whole auth surface and freed the time for maps and 3D."
  ],
  [
   "Geometry stays out of the CMS",
   "Route lines and terrain are large, rarely change and derive from source files. Generating them as static files keeps the CMS for writing and GraphQL responses small."
  ],
  [
   "Typed GraphQL with codegen",
   "Each page asks for exactly the fields it needs. A content-type change in Strapi shows up as a TypeScript error, not a runtime bug."
  ],
  [
   "Locale flattening in the data layer",
   "Loaders resolve the locale and pass plain strings, so components never branch on language. Both locales are required to publish, and place names are stored as En/Ja pairs."
  ],
  [
   "MapLibre over a proprietary map SDK",
   "Open-source rendering with no per-load pricing or client-side tokens."
  ],
  [
   "Self-hosted",
   "Predictable cost and real practice running production services: reverse proxies, TLS and containers on a shared host."
  ]
 ],
 "diagrams": [
  {
   "title": "Request path",
   "tag": "Section A–A",
   "note": "Three.js and MapLibre are lazy-loaded on the client after hydration; route geometry and the heightmap are served as static files.",
   "steps": [
    {
     "k": "01 · Client",
     "t": "Browser",
     "d": "GET /ja/stages/12",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "02 · Edge",
     "t": "Host Nginx",
     "d": "Shared with other sites on the VPS",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "03 · Platform",
     "t": "Coolify proxy",
     "d": "Routes to the web container",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "04 · App",
     "t": "React Router SSR",
     "d": "Loader runs a typed query",
     "arrow": true,
     "cls": "bg-hatch"
    },
    {
     "k": "05 · CMS",
     "t": "Strapi GraphQL",
     "d": "StageBySlug(locale: \"ja\")",
     "arrow": true,
     "cls": ""
    },
    {
     "k": "06 · Data",
     "t": "PostgreSQL",
     "d": "Persistent Docker volume",
     "arrow": false,
     "cls": ""
    }
   ]
  }
 ],
 "prev": {
  "href": "Main.dc.html#kanjify",
  "lbl": "Sheet 03",
  "name": "Kanjify"
 },
 "next": {
  "href": "Main.dc.html#citifi",
  "lbl": "Sheet 05",
  "name": "Citifi"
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
