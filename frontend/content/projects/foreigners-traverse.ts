// Foreigners Traverse: register entry and project sheet.
// English copy from the design canvas; the Japanese was written from it
// (です・ます調, the home page's drawing vocabulary). Facts still to confirm
// stay as bracketed placeholders in both languages.
import { both } from "@/lib/locale";
import type { Project } from "../types";

export const foreignersTraverse = {
  slug: "foreigners-traverse",
  name: { en: "Foreigners Traverse", ja: "外人縦断" },
  displayUrl: both("foreigners-traverse.com"),
  liveUrl: {
    en: "https://foreigners-traverse.com",
    ja: "https://foreigners-traverse.com/ja",
  },
  status: { en: "Live", ja: "公開中" },
  preliminary: false,
  scope: {
    en: "Bilingual blog of a cycle ride the length of Japan, Fukuoka → Aomori",
    ja: "福岡から青森まで、自転車で日本を縦断した旅の日英ブログ",
  },
  stackShort: "React Router · Strapi · Three.js",
  stack: {
    en: "React Router · Strapi (GraphQL) · Zustand · Three.js · MapLibre · i18n",
    ja: "React Router · Strapi（GraphQL）· Zustand · Three.js · MapLibre · i18n",
  },
  summary: {
    en: "A bilingual EN/JA record of my ride from Fukuoka to Aomori, with a 3D route view and map and grid archives.",
    ja: "福岡から青森までの自転車旅を日英2言語で記録したブログ。3Dルート表示と、地図・グリッドのアーカイブを備えています。",
  },
  decision: {
    en: "Editing lives in Strapi, so the site ships with no login or admin surface to maintain.",
    ja: "記事の編集は Strapi に集約。サイト側にログイン・管理画面を持たないため、保守対象を最小限にできました。",
  },
  // Place names, written as each language writes them
  schematic: {
    kind: "route",
    from: { en: "FUKUOKA", ja: "福岡" },
    to: { en: "AOMORI", ja: "青森" },
  },
  sheet: {
    rev: "E",
    repoUrl: "https://github.com/thecodingrunner/foreigners-traverse",
    kicker: {
      en: "Bilingual travel journal · 2026",
      ja: "日英2言語の旅の記録 · 2026",
    },
    title: { en: "Foreigners\nTraverse", ja: "外人縦断" },
    lead: {
      en: "A bilingual English / 日本語 journal of a solo bike ride the length of Japan, with an interactive 3D route explorer, a map archive and a headless CMS behind it.",
      ja: "日本を自転車で一人縦断した旅を、英語と日本語の2言語で綴ったブログです。インタラクティブな3Dルートエクスプローラーと地図アーカイブを備え、裏側ではヘッドレスCMSが動いています。",
    },
    view: {
      url: "foreigners-traverse.com/en/explore/9",
      schematic: "explorer",
      alt: {
        en: "Schematic of the 3D explorer: a stage panel on the left, stylised terrain with the route draped over it, and a playback timeline along the bottom.",
        ja: "3Dエクスプローラーの概略図：左にステージパネル、中央にルートを重ねた地形、下部に再生タイムライン。",
      },
      caption: {
        en: "View A — 3D explorer, /explore/:stage",
        ja: "A視図 — 3Dエクスプローラー、/explore/:stage",
      },
    },
    // Balloon positions are percentages of the view (brief §8)
    callouts: [
      {
        x: 28,
        y: 30,
        title: { en: "HTML first, 3D last", ja: "HTMLが先、3Dは最後" },
        text: {
          en: "The stage panel and timeline are server-rendered and work without WebGL. /explore/9 renders correctly before any JavaScript runs.",
          ja: "ステージパネルとタイムラインはサーバーでレンダリングし、WebGLがなくても動作します。/explore/9 はJavaScriptが動く前から正しく表示されます。",
        },
      },
      {
        x: 76,
        y: 26,
        title: { en: "3D only renders state", ja: "3Dは状態を描くだけ" },
        text: {
          en: "The Three.js canvas is client-only and lazy-loaded. It subscribes to a Zustand store and holds no app logic, so it can be swapped or turned off.",
          ja: "Three.jsのキャンバスはクライアント専用で、遅延読み込みします。Zustandのストアを購読するだけでアプリのロジックを持たないため、差し替えも無効化もできます。",
        },
      },
      {
        x: 53.5,
        y: 84,
        title: {
          en: "Playback is a distance lookup",
          ja: "再生は距離の参照",
        },
        text: {
          en: "Every route point stores its cumulative distance, so progress in km maps straight to a position and stage boundaries are just distances.",
          ja: "ルート上の各点に累積距離を持たせているため、進んだ距離（km）がそのまま位置に対応し、ステージの境目も距離で表せます。",
        },
      },
      {
        x: 44,
        y: 57,
        title: {
          en: "Shader, not textures",
          ja: "テクスチャではなくシェーダー",
        },
        text: {
          en: "A second heightmap channel stores each pixel’s distance from the route. The terrain shader uses it to draw halo bands, coloured from the site’s design tokens.",
          ja: "ハイトマップの2つ目のチャンネルに、各ピクセルのルートからの距離を格納しています。地形シェーダーはこれを使い、サイトのデザイントークンの色でルートを囲む帯を描きます。",
        },
      },
      {
        x: 36,
        y: 3.5,
        title: {
          en: "No refetch between stages",
          ja: "ステージを切り替えても再取得しない",
        },
        text: {
          en: "The loader returns every stage once, and shouldRevalidate skips it when only :stage changes. Shareable URLs, working back button, no extra round trip.",
          ja: "loaderは全ステージを一度だけ返し、:stage だけが変わったときは shouldRevalidate で再実行を省きます。URLを共有でき、戻るボタンも効き、余計な通信も発生しません。",
        },
      },
    ],
    pao: {
      problem: {
        en: "I wanted one home for a day-by-day ride across Japan that reads natively in both English and Japanese, and makes the route itself the way in, not a list of posts. It also had to work as a full-stack portfolio piece.",
        ja: "日本縦断の旅を1日ずつ記録する場所を、1つにまとめたいと考えました。英語でも日本語でも自然に読めること、記事の一覧ではなくルートそのものを入口にすること。さらに、フルスタックのポートフォリオ作品としても通用する必要がありました。",
      },
      approach: {
        en: "A React Router (SSR) front end on Strapi, talking only over typed GraphQL. Heavy geodata never touches the CMS: Node scripts turn GPX tracks and GSI elevation tiles into static GeoJSON, a heightmap and route.json at build time. The map and 3D explorer are enhancements layered on server-rendered HTML.",
        ja: "フロントエンドはReact Router（SSR）、バックエンドはStrapiで、両者は型付きのGraphQLだけでやり取りします。重い地理データはCMSに入れず、ビルド時にNodeスクリプトでGPXトラックと国土地理院の標高タイルから、静的なGeoJSON・ハイトマップ・route.jsonを生成します。地図と3Dエクスプローラーは、サーバーレンダリングしたHTMLに重ねる拡張機能です。",
      },
      outcome: {
        en: "Empty repo to production in about three weeks. I planned it first (brief, architecture doc, spec, roadmap) and used Claude as a pair programmer, reading every change before it went in. The site is complete and self-hosted on my own VPS.",
        ja: "空のリポジトリから約3週間で本番公開しました。まず企画書・アーキテクチャ文書・仕様書・ロードマップで計画を固め、Claudeをペアプログラマーとして使いながら、すべての変更を自分で読んでから取り込みました。サイトは完成しており、自分のVPSでセルフホストしています。",
      },
    },
    meta: [
      {
        key: { en: "Role", ja: "担当" },
        value: {
          en: "Solo: design, development, writing, translation, hosting",
          ja: "個人制作：設計・開発・執筆・翻訳・ホスティング",
        },
      },
      {
        key: { en: "Year", ja: "年" },
        value: { en: "2026 · about 3 weeks", ja: "2026年 · 約3週間" },
      },
      {
        key: { en: "Frontend", ja: "フロントエンド" },
        value: {
          en: "React Router (framework mode) · TypeScript · Tailwind CSS v4 · Zustand",
          ja: "React Router（フレームワークモード）· TypeScript · Tailwind CSS v4 · Zustand",
        },
      },
      {
        key: { en: "3D & maps", ja: "3D・地図" },
        value: {
          en: "Three.js + custom GLSL · MapLibre GL",
          ja: "Three.js＋独自GLSL · MapLibre GL",
        },
      },
      {
        key: { en: "Content", ja: "コンテンツ" },
        value: {
          en: "Strapi · GraphQL + Code Generator · PostgreSQL",
          ja: "Strapi · GraphQL＋Code Generator · PostgreSQL",
        },
      },
      {
        key: { en: "Infra", ja: "インフラ" },
        value: {
          en: "Hetzner VPS · Coolify · Docker · Nginx",
          ja: "Hetzner VPS · Coolify · Docker · Nginx",
        },
      },
      {
        key: { en: "Status", ja: "状況" },
        value: { en: "Live", ja: "公開中" },
      },
    ],
    decisions: [
      {
        title: {
          en: "Strapi instead of a custom admin",
          ja: "独自の管理画面ではなくStrapi",
        },
        why: {
          en: "One author doesn’t need a bespoke editor and login. Dropping the earlier Next.js + TipTap + Auth.js plan removed a whole auth surface and freed the time for maps and 3D.",
          ja: "書き手が自分1人なら、専用のエディターもログインも要りません。当初のNext.js＋TipTap＋Auth.jsの案をやめたことで認証まわりを丸ごと省き、その時間を地図と3Dに充てられました。",
        },
      },
      {
        title: {
          en: "Geometry stays out of the CMS",
          ja: "形状データはCMSの外に",
        },
        why: {
          en: "Route lines and terrain are large, rarely change and derive from source files. Generating them as static files keeps the CMS for writing and GraphQL responses small.",
          ja: "ルートの線や地形はデータが大きく、めったに変わらず、元ファイルから生成できます。静的ファイルとして生成することで、CMSは執筆に専念させ、GraphQLのレスポンスも小さく保てます。",
        },
      },
      {
        title: {
          en: "Typed GraphQL with codegen",
          ja: "コード生成による型付きGraphQL",
        },
        why: {
          en: "Each page asks for exactly the fields it needs. A content-type change in Strapi shows up as a TypeScript error, not a runtime bug.",
          ja: "各ページは必要なフィールドだけを取得します。Strapiでコンテンツタイプを変更すると、実行時のバグではなくTypeScriptのエラーとして現れます。",
        },
      },
      {
        title: {
          en: "Locale flattening in the data layer",
          ja: "ロケールの解決はデータ層で",
        },
        why: {
          en: "Loaders resolve the locale and pass plain strings, so components never branch on language. Both locales are required to publish, and place names are stored as En/Ja pairs.",
          ja: "loaderでロケールを解決して単純な文字列を渡すため、コンポーネントが言語で分岐することはありません。公開には両言語がそろっていることを必須とし、地名は英日のペアで保存しています。",
        },
      },
      {
        title: {
          en: "MapLibre over a proprietary map SDK",
          ja: "独自仕様の地図SDKではなくMapLibre",
        },
        why: {
          en: "Open-source rendering with no per-load pricing or client-side tokens.",
          ja: "オープンソースの描画エンジンで、読み込み回数に応じた課金もクライアント側のトークンもありません。",
        },
      },
      {
        title: { en: "Self-hosted", ja: "セルフホスト" },
        why: {
          en: "Predictable cost and real practice running production services: reverse proxies, TLS and containers on a shared host.",
          ja: "コストが予測しやすく、リバースプロキシ・TLS・共有ホスト上のコンテナといった本番サービスの運用を実際に経験できます。",
        },
      },
    ],
    diagrams: [
      {
        title: { en: "Request path", ja: "リクエストの経路" },
        tag: { en: "Section A–A", ja: "断面 A–A" },
        note: {
          en: "Three.js and MapLibre are lazy-loaded on the client after hydration; route geometry and the heightmap are served as static files.",
          ja: "Three.jsとMapLibreはハイドレーション後にクライアントで遅延読み込みし、ルートの形状データとハイトマップは静的ファイルとして配信します。",
        },
        steps: [
          {
            kind: { en: "01 · Client", ja: "01 · クライアント" },
            title: { en: "Browser", ja: "ブラウザ" },
            description: {
              en: "GET /ja/stages/12",
              ja: "GET /ja/stages/12",
            },
          },
          {
            kind: { en: "02 · Edge", ja: "02 · エッジ" },
            title: { en: "Host Nginx", ja: "ホストのNginx" },
            description: {
              en: "Shared with other sites on the VPS",
              ja: "VPS上の他のサイトと共用",
            },
          },
          {
            kind: { en: "03 · Platform", ja: "03 · プラットフォーム" },
            title: { en: "Coolify proxy", ja: "Coolifyのプロキシ" },
            description: {
              en: "Routes to the web container",
              ja: "Webコンテナへ振り分け",
            },
          },
          {
            kind: { en: "04 · App", ja: "04 · アプリ" },
            title: { en: "React Router SSR", ja: "React Router SSR" },
            description: {
              en: "Loader runs a typed query",
              ja: "loaderが型付きクエリを実行",
            },
            hatched: true,
          },
          {
            kind: { en: "05 · CMS", ja: "05 · CMS" },
            title: { en: "Strapi GraphQL", ja: "Strapi GraphQL" },
            description: {
              en: 'StageBySlug(locale: "ja")',
              ja: 'StageBySlug(locale: "ja")',
            },
          },
          {
            kind: { en: "06 · Data", ja: "06 · データ" },
            title: { en: "PostgreSQL", ja: "PostgreSQL" },
            description: {
              en: "Persistent Docker volume",
              ja: "永続化したDockerボリューム",
            },
          },
        ],
      },
    ],
  },
} satisfies Project;
