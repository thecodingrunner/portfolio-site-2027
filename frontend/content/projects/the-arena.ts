// The Arena: register entry and project sheet.
// English copy from the design canvas; the Japanese was written from it
// (です・ます調, the home page's drawing vocabulary). Facts still to confirm
// stay as bracketed placeholders in both languages.
import { both } from "@/lib/locale";
import type { Project } from "../types";

export const theArena = {
  slug: "the-arena",
  name: both("The Arena"),
  displayUrl: { en: "in development", ja: "開発中" },
  liveUrl: "[ARENA-URL]",
  status: { en: "In progress", ja: "開発中" },
  preliminary: true,
  scope: {
    en: "3D survival game: AI-agent characters compete across arenas with live commentary",
    ja: "AIエージェント同士が戦う3Dサバイバルゲーム（実況つき）",
  },
  stackShort: "Next.js · R3F · WebSockets",
  stack: both("Next.js · React Three Fiber · WebSockets"),
  summary: {
    en: "AI-agent characters fight to survive across different arenas while a live commentator narrates. Players build characters by allocating stats on a radar chart.",
    ja: "AIエージェントのキャラクターが複数のアリーナで生き残りをかけて戦い、その様子をリアルタイムで実況。プレイヤーはレーダーチャートで能力値を振り分けてキャラクターを作ります。",
  },
  decision: {
    en: "A complete single-player MVP first; multiplayer is layered on afterwards as an add-on.",
    ja: "まず全機能入りのシングルプレイヤー版を完成させ、マルチプレイヤーは後から追加する開発順序に。",
  },
  schematic: { kind: "radar" },
  sheet: {
    rev: "P1",
    repoUrl: "https://github.com/thecodingrunner",
    liveLabel: { en: "Play", ja: "プレイする" },
    kicker: { en: "AI survival game · 2026", ja: "AIサバイバルゲーム · 2026" },
    title: both("The Arena"),
    lead: {
      en: "A 3D survival game where AI-agent tributes fight to outlast each other while a live announcer narrates. You build a tribute, then watch the match and sponsor it with supplies.",
      ja: "AIエージェントのトリビュートが最後の1人を目指して戦い、その様子をアナウンサーがリアルタイムで実況する3Dサバイバルゲームです。プレイヤーはトリビュートを作成し、試合を観戦しながら物資を送って支援します。",
    },
    stamp: {
      en: "Preliminary — not for construction",
      ja: "検討図 — 製作不可",
    },
    view: {
      url: "[ARENA-URL]/match",
      schematic: "match",
      alt: {
        en: "Schematic of a match: camera switch, a five-zone low-poly arena with tribute markers, the announcer feed and a sponsor gift confirmation.",
        ja: "試合の概略図：カメラの切り替え、トリビュートのマーカーが置かれた5つのゾーンからなるローポリのアリーナ、実況フィード、スポンサーギフトの確認表示。",
      },
      caption: {
        en: "View A — live solo match on Glass Flats",
        ja: "A視図 — Glass Flatsでのソロ試合（ライブ）",
      },
    },
    // Balloon positions are percentages of the view (brief §8)
    callouts: [
      {
        x: 40,
        y: 52,
        title: {
          en: "Rules engine owns the truth",
          ja: "結果を決めるのはルールエンジン",
        },
        text: {
          en: "A deterministic, seeded TypeScript engine resolves everything. LLM agents only pick intent from a fixed action menu, validated by schema, with a safe fallback.",
          ja: "シード付きの決定論的なTypeScriptエンジンがすべてを判定します。LLMエージェントは決められた行動メニューから意図を選ぶだけで、その出力はスキーマで検証され、問題があれば安全なフォールバックに置き換わります。",
        },
      },
      {
        x: 70,
        y: 21,
        title: {
          en: "The event log is the contract",
          ja: "イベントログが契約",
        },
        text: {
          en: "The client never computes outcomes. It replays sequence-numbered events, so seeking, reconnecting and replays all use the same mechanism.",
          ja: "クライアントは結果を一切計算しません。連番付きのイベントを再生するだけなので、シーク・再接続・リプレイがすべて同じ仕組みで動きます。",
        },
      },
      {
        x: 70,
        y: 84,
        title: {
          en: "Gifts land in a promised round",
          ja: "ギフトは約束したラウンドに届く",
        },
        text: {
          en: "The server simulates a few rounds ahead. A gift applies at the first unsimulated round, and the UI shows that exact round, never “next round”.",
          ja: "サーバーは数ラウンド先までシミュレーションしています。ギフトはまだシミュレーションしていない最初のラウンドで適用され、UIには「次のラウンド」ではなく、そのラウンドを正確に表示します。",
        },
      },
      {
        x: 16,
        y: 13,
        title: {
          en: "One scene, several cameras",
          ja: "1つのシーンに複数のカメラ",
        },
        text: {
          en: "Broadcast (perspective) and Overhead (orthographic) share one React Three Fiber scene. Overhead is the 2D map; switching never restarts playback.",
          ja: "中継（透視投影）と俯瞰（平行投影）のカメラが、1つのReact Three Fiberのシーンを共有します。俯瞰が2Dマップを兼ね、切り替えても再生は止まりません。",
        },
      },
      {
        x: 56,
        y: 38,
        title: {
          en: "Rivals’ prompts stay hidden",
          ja: "相手のプロンプトは非公開",
        },
        text: {
          en: "Each tribute’s personality prompt stays on the server until the match ends. Hiding it in the UI alone wouldn’t be enough.",
          ja: "各トリビュートの性格プロンプトは、試合が終わるまでサーバーの外に出しません。UIで隠すだけでは不十分だからです。",
        },
      },
    ],
    pao: {
      problem: {
        en: "LLM agents make great characters but unreliable referees. If a model decides outcomes, the game becomes unfair, untestable and open to prompt injection from player-written personalities. And every match costs real money.",
        ja: "LLMエージェントはキャラクターとしては魅力的でも、審判としては当てになりません。モデルに結果を決めさせると、ゲームは不公平でテストもできず、プレイヤーが書いた性格設定からのプロンプトインジェクションにも無防備になります。しかも、試合のたびに実際の費用がかかります。",
      },
      approach: {
        en: "Separate truth from flavour. A pure, seeded rules engine owns all state; agents choose actions, the engine validates and resolves them, and a separate narrator turns events into commentary. A server-authoritative match loop streams events over WebSockets to a 3D client that only renders. Every match starts through one function that checks the allowance and records its cost.",
        ja: "事実と演出を分けました。状態はすべて、シード付きの純粋なルールエンジンが管理します。エージェントが行動を選び、エンジンがそれを検証して判定し、別のナレーターがイベントを実況に変えます。サーバー主導の試合ループがWebSocketでイベントを配信し、3Dクライアントは描画に徹します。どの試合も、利用枠を確認して費用を記録する1つの関数から始まります。",
      },
      outcome: {
        en: "Solo MVP live at [ARENA-URL], [ARENA LAUNCH DATE]. [MATCHES PLAYED] matches played · about £[COST PER MATCH] per 8-tribute match · [FALLBACK RATE]% of decisions needing the fallback.",
        ja: "ソロ版のMVPを[ARENA-URL]で公開（[ARENA LAUNCH DATE]）。試合数 [MATCHES PLAYED] · 8人対戦1試合あたり約£[COST PER MATCH] · フォールバックが必要になった判断 [FALLBACK RATE]%。",
      },
    },
    meta: [
      {
        key: { en: "Role", ja: "担当" },
        value: {
          en: "Solo: game design, engine, agents, 3D, server, infra",
          ja: "個人制作：ゲームデザイン・エンジン・エージェント・3D・サーバー・インフラ",
        },
      },
      {
        key: { en: "Year", ja: "年" },
        value: { en: "2026", ja: "2026年" },
      },
      {
        key: { en: "Frontend", ja: "フロントエンド" },
        value: {
          en: "Next.js · TypeScript · Tailwind CSS · Zustand",
          ja: "Next.js · TypeScript · Tailwind CSS · Zustand",
        },
      },
      {
        key: { en: "3D", ja: "3D" },
        value: {
          en: "Three.js · React Three Fiber · drei · custom post-processing",
          ja: "Three.js · React Three Fiber · drei · 独自のポストプロセス",
        },
      },
      {
        key: { en: "Server", ja: "サーバー" },
        value: {
          en: "Node · ws (WebSockets) · Zod schemas · PostgreSQL",
          ja: "Node · ws（WebSocket）· Zodスキーマ · PostgreSQL",
        },
      },
      {
        key: { en: "AI", ja: "AI" },
        value: {
          en: "LLM structured output for decisions · separate narrator",
          ja: "判断にLLMの構造化出力 · 実況は別のナレーター",
        },
      },
      {
        key: { en: "Infra", ja: "インフラ" },
        value: {
          en: "npm workspaces · Hetzner VPS · Coolify · Docker · Nginx",
          ja: "npm workspaces · Hetzner VPS · Coolify · Docker · Nginx",
        },
      },
      {
        key: { en: "Status", ja: "状況" },
        value: { en: "[ARENA STATUS]", ja: "[ARENA STATUS]" },
      },
    ],
    decisions: [
      {
        title: {
          en: "LLMs choose intent, never outcomes",
          ja: "LLMが選ぶのは意図だけ、結果は選ばない",
        },
        why: {
          en: "Keeps the game fair, testable and debuggable. Invalid or malformed output becomes a default action, which also contains prompt injection from personality prompts.",
          ja: "ゲームを公平に保ち、テストもデバッグもしやすくなります。不正・不完全な出力は既定の行動に置き換わるため、性格プロンプトによるプロンプトインジェクションも封じ込められます。",
        },
      },
      {
        title: {
          en: "Store a seed plus an event log",
          ja: "シードとイベントログを保存",
        },
        why: {
          en: "One source of truth for replays, reconnect catch-up and debugging. Agent memory is rebuilt from the log rather than stored.",
          ja: "リプレイ、再接続時の追いつき、デバッグのすべてで、信頼できる情報源が1つになります。エージェントの記憶は保存せず、ログから再構築します。",
        },
      },
      {
        title: {
          en: "Positions are a viewer concern",
          ja: "位置は表示側の関心事",
        },
        why: {
          en: "The engine only knows which zone a tribute is in. The browser picks a repeatable spot from a seeded hash, so match data never carries x/y coordinates.",
          ja: "エンジンが把握するのは、トリビュートがどのゾーンにいるかだけです。ブラウザがシード付きハッシュから毎回同じ地点を選ぶため、試合データにx/y座標は含まれません。",
        },
      },
      {
        title: {
          en: "One match loop for every mode",
          ja: "どのモードも1つの試合ループで",
        },
        why: {
          en: "The loop knows nothing about rooms, accounts or plans. Solo has one connection; multiplayer will broadcast the same stream to several.",
          ja: "ループはルーム・アカウント・プランについて何も知りません。ソロでは接続が1つ、マルチプレイヤーでは同じストリームを複数の接続に配信します。",
        },
      },
      {
        title: {
          en: "Cost protection in layers",
          ja: "コスト対策を多層に",
        },
        why: {
          en: "Nginx request and connection limits, an Origin check on the WebSocket upgrade, per-connection message limits, and a daily LLM budget that holds even if a bot gets through.",
          ja: "Nginxでのリクエスト数・接続数の制限、WebSocketアップグレード時のOriginチェック、接続ごとのメッセージ数制限を重ねたうえで、ボットがすり抜けても超えないLLMの1日あたりの予算を設けています。",
        },
      },
      {
        title: {
          en: "A PS2-era render style",
          ja: "PS2時代風の描画スタイル",
        },
        why: {
          en: "Low-poly flat shading, a low-res render target with dithering and vertex wobble. Distinctive, cheap on phones and forgiving of simple geometry.",
          ja: "ローポリのフラットシェーディング、ディザリングをかけた低解像度のレンダーターゲット、頂点の揺らぎ。個性があり、スマートフォンでも軽く、単純な形状でも見栄えがします。",
        },
      },
    ],
    diagrams: [
      {
        title: { en: "One round", ja: "1ラウンドの流れ" },
        tag: { en: "Section A–A", ja: "断面 A–A" },
        note: {
          en: "LLM calls run in parallel within a round. The engine never sees the network, the clock or Math.random(); all randomness comes from the seeded RNG.",
          ja: "LLMの呼び出しはラウンド内で並列に実行します。エンジンはネットワーク・時刻・Math.random()に一切触れず、乱数はすべてシード付きのRNGから得ます。",
        },
        steps: [
          {
            kind: { en: "01 · sim", ja: "01 · sim" },
            title: { en: "Perception", ja: "認識" },
            description: {
              en: "What each tribute can see",
              ja: "各トリビュートに見えるもの",
            },
          },
          {
            kind: { en: "02 · agents", ja: "02 · agents" },
            title: { en: "Decision", ja: "判断" },
            description: {
              en: "LLM picks from the action menu",
              ja: "LLMが行動メニューから選択",
            },
          },
          {
            kind: { en: "03 · agents", ja: "03 · agents" },
            title: { en: "Validation", ja: "検証" },
            description: {
              en: "Schema check, else fallback",
              ja: "スキーマで検査、問題があればフォールバック",
            },
            hatched: true,
          },
          {
            kind: { en: "04 · sim", ja: "04 · sim" },
            title: { en: "Resolution", ja: "判定" },
            description: {
              en: "Seeded dice, stats, weapons",
              ja: "シード付きのダイス・能力値・武器",
            },
          },
          {
            kind: { en: "05 · shared", ja: "05 · shared" },
            title: { en: "Events", ja: "イベント" },
            description: {
              en: "Sequence-numbered, streamed to clients",
              ja: "連番を付けてクライアントへ配信",
            },
          },
        ],
      },
      {
        title: { en: "System", ja: "システム構成" },
        tag: { en: "Section B–B", ja: "断面 B–B" },
        note: {
          en: "Server-authoritative: the simulation, LLM calls and API keys never leave the server. Clients send requests and render events.",
          ja: "サーバー主導：シミュレーション、LLMの呼び出し、APIキーはサーバーから出ません。クライアントはリクエストを送り、イベントを描画するだけです。",
        },
        steps: [
          {
            kind: { en: "apps/web", ja: "apps/web" },
            title: { en: "Next.js + R3F", ja: "Next.js + R3F" },
            description: {
              en: "3D arena, creator, playback queue",
              ja: "3Dアリーナ、作成画面、再生キュー",
            },
          },
          {
            kind: { en: "transport", ja: "通信" },
            title: { en: "WebSocket (ws)", ja: "WebSocket（ws）" },
            description: {
              en: "Commands up, event batches down",
              ja: "コマンドを送信、イベントをまとめて受信",
            },
          },
          {
            kind: { en: "apps/server", ja: "apps/server" },
            title: { en: "Match loop", ja: "試合ループ" },
            description: {
              en: "startMatch(), buffer, sponsor timing",
              ja: "startMatch()、バッファ、スポンサーのタイミング",
            },
            hatched: true,
          },
          {
            kind: { en: "packages", ja: "packages" },
            title: { en: "sim · agents", ja: "sim · agents" },
            description: {
              en: "Pure engine · prompts and fallback",
              ja: "純粋なエンジン · プロンプトとフォールバック",
            },
          },
          {
            kind: { en: "storage", ja: "保存" },
            title: { en: "PostgreSQL", ja: "PostgreSQL" },
            description: {
              en: "Usage, event logs",
              ja: "利用状況、イベントログ",
            },
          },
        ],
      },
    ],
  },
} satisfies Project;
