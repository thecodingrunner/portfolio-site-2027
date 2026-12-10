// Site copy for both languages, from the design canvas's draft.
// Every user-facing string is an { en, ja } pair (both() when the two are
// the same), so a missing Japanese string fails tsc. assertComplete fails
// the build on an empty one.
import { assertComplete } from "@/lib/content-checks";
import { both } from "@/lib/locale";
import type { SiteContent } from "./types";

export const site = assertComplete(
  {
    meta: {
      title: {
        en: "Finn Moffett · Frontend developer",
        ja: "フィン・モフェット · フロントエンドエンジニア",
      },
      description: { en: "[META-DESCRIPTION]", ja: "[JA: META-DESCRIPTION]" },
    },
    header: {
      homeLabel: { en: "Finn Moffett — home", ja: "Finn Moffett — ホーム" },
      brand: {
        en: "Finn Moffett — portfolio drawing set FM-2026",
        ja: "フィン・モフェット　ポートフォリオ図面一式 FM-2026",
      },
      navLabel: { en: "Sheets", ja: "図面" },
      menu: {
        open: { en: "Menu", ja: "メニュー" },
        close: { en: "Close", ja: "閉じる" },
      },
      nav: [
        { target: "cover", index: "00", label: { en: "Cover", ja: "表紙" } },
        {
          target: "about",
          index: "01",
          label: { en: "About", ja: "プロフィール" },
        },
        { target: "bom", index: "02", label: { en: "Parts", ja: "技術" } },
        {
          target: "projects",
          index: "03–06",
          label: { en: "Projects", ja: "制作実績" },
        },
        {
          target: "contact",
          index: "07",
          label: { en: "Contact", ja: "お問い合わせ" },
        },
      ],
      languageLabel: { en: "Language", ja: "言語" },
      themeLabel: { en: "Theme", ja: "テーマ" },
      themes: {
        paper: { en: "Paper", ja: "製図用紙" },
        blueprint: { en: "Blueprint", ja: "青図" },
      },
    },
    titleBlock: {
      dwg: { en: "Dwg no.", ja: "図面番号" },
      title: { en: "Title", ja: "図名" },
      scale: { en: "Scale", ja: "縮尺" },
      rev: { en: "Rev", ja: "改訂" },
      date: { en: "Date", ja: "日付" },
      drawn: { en: "Drawn by", ja: "作成者" },
    },
    cover: {
      sheetLabel: { en: "Sheet 00 of 07", ja: "図面 00／07" },
      title: { en: "COVER", ja: "表紙" },
      // Drawn on two lines, split at the space
      name: both("Finn Moffett"),
      // The katakana reading appears under the name on the Japanese cover only
      nameReading: { en: null, ja: "フィン・モフェット" },
      set: { en: "Frontend portfolio", ja: "フロントエンド・ポートフォリオ" },
      role: {
        en: "Frontend developer — React · Next.js · TypeScript",
        ja: "フロントエンドエンジニア — React・Next.js・TypeScript",
      },
      location: { en: "Based in the United Kingdom", ja: "英国在住" },
      bilingual: {
        en: "Works in English and 日本語 (JLPT N1)",
        ja: "英語・日本語で業務可能（JLPT N1）",
      },
      ctaProjects: { en: "View projects", ja: "制作実績を見る" },
      ctaCv: { en: "Download CV", ja: "職務経歴書（PDF）" },
      ctaContact: { en: "Contact", ja: "お問い合わせ" },
      ctaGithub: both("GitHub"),
      // The cover's full title block. The date is when this revision was
      // issued: a fact, so a placeholder until it's set.
      drawing: { scale: "1:1", date: "[DATE]", drawnBy: both("F. MOFFETT") },
      specTitle: { en: "Quick facts", ja: "基本情報" },
      // Before the drawing number on the spec table ("SPEC FM-00"); 仕様 is
      // the canvas's own word for "spec" (the BOM's column)
      specTag: { en: "SPEC", ja: "仕様" },
      spec: [
        {
          key: { en: "Location", ja: "所在地" },
          value: { en: "United Kingdom", ja: "英国" },
        },
        {
          key: { en: "Languages", ja: "言語" },
          value: {
            en: "English (native) · Japanese — JLPT N1",
            ja: "英語（ネイティブ）・日本語（JLPT N1）",
          },
        },
        {
          key: { en: "Focus", ja: "専門" },
          value: {
            en: "Frontend & product engineering",
            ja: "フロントエンド／プロダクト開発",
          },
        },
      ],
      status: {
        key: { en: "Status", ja: "状況" },
        value: {
          en: "Open to roles — UK & Japan",
          ja: "英国・日本で転職活動中",
        },
        revLabel: { en: "Revision E", ja: "改訂 E" },
      },
      tapTarget: {
        label: { en: "Tap target", ja: "タップ領域" },
        detail: {
          en: "Detail 1 — min. tap target",
          ja: "詳細図 1 — 最小タップ領域",
        },
        note: {
          en: "Every control on this site ≥ 44 px.",
          ja: "本サイトの操作要素はすべて 44px 以上。",
        },
      },
      dimension: {
        label: {
          en: "Same discipline, new material",
          ja: "分野は同じ、材料が変わっただけ",
        },
        from: { en: "MEng Mechanical Engineering", ja: "機械工学修士（MEng）" },
        to: { en: "Frontend developer", ja: "フロントエンドエンジニア" },
        aria: {
          en: "Career dimension: from MEng Mechanical Engineering to frontend developer",
          ja: "経歴の寸法線：機械工学修士からフロントエンドエンジニアへ",
        },
      },
      continued: { en: "Continued on sheet 01 ↓", ja: "図面 01 へ続く ↓" },
    },
    about: {
      sheetLabel: {
        en: "Sheet 01 of 07 — About",
        ja: "図面 01／07 — プロフィール",
      },
      title: { en: "ABOUT", ja: "プロフィール" },
      heading: {
        en: "An engineer’s precision, applied to the web",
        ja: "エンジニアの精度を、Webに。",
      },
      paras: [
        {
          en: "I trained as a mechanical engineer, and I still work the way I was taught to draw: settle the requirements and tolerances first, then draw it once, properly.",
          ja: "大学院では機械工学を専攻しました。「要件と公差を先に決め、図面は一度で正確に描く」という設計の基本を、今もWeb開発で実践しています。",
        },
        {
          en: "I think about interfaces as systems of parts, constraints and contracts, and I care about the finish on the details. I ship products end to end and self-host them on my own VPS with Coolify, Docker and Nginx, so I know what happens after the merge.",
          ja: "UIを部品・制約・インターフェースの組み合わせとして捉え、仕組みから細部の仕上げまで一貫して設計します。企画から公開まで自分で手がけ、VPS上にCoolify・Docker・Nginxでセルフホストしているため、デプロイ後の運用まで見据えた開発ができます。",
        },
      ],
      notesHeading: { en: "General notes", ja: "一般注記" },
      notes: [
        {
          en: "Clarity over decoration. A reader should get the point in 30 seconds.",
          ja: "装飾より明快さ。30秒で要点が伝わること。",
        },
        {
          en: "Design in systems: tokens, components, constraints.",
          ja: "トークン・コンポーネント・制約の単位で設計する。",
        },
        {
          en: "Own it end to end, from component to server.",
          ja: "コンポーネントからサーバーまで、自分で責任を持つ。",
        },
      ],
      revisionsHeading: {
        en: "Career — revision history",
        ja: "経歴 — 改訂履歴",
      },
      columns: {
        rev: { en: "Rev", ja: "改訂" },
        description: { en: "Description", ja: "内容" },
        date: { en: "Date", ja: "年" },
      },
      currentLabel: { en: "Current", ja: "最新" },
      // Oldest first; the last is the current revision. Years the brief
      // hasn't confirmed are placeholders (§6).
      revisions: [
        {
          rev: "A",
          description: {
            en: "MEng Mechanical Engineering",
            ja: "工学修士（機械工学）",
          },
          where: { en: "University of Bristol", ja: "ブリストル大学" },
          date: "[YEAR]",
        },
        {
          rev: "B",
          description: {
            en: "International support",
            ja: "外国籍入居者向けインターナショナルサポート",
          },
          where: {
            en: "Leopalace21, Tokyo",
            ja: "株式会社レオパレス21（東京）",
          },
          date: "2023",
        },
        {
          rev: "C",
          description: {
            en: "Full-stack software development bootcamp",
            ja: "フルスタック開発ブートキャンプ修了",
          },
          where: { en: "Northcoders", ja: "Northcoders（英国）" },
          date: "[YEAR]",
        },
        {
          rev: "D",
          description: {
            en: "Junior frontend developer",
            ja: "ジュニア・フロントエンドエンジニア",
          },
          where: {
            en: "Hydra Creative, Sheffield",
            ja: "Hydra Creative（英国・シェフィールド）",
          },
          date: "2025–26",
        },
        {
          rev: "E",
          description: {
            en: "Building and self-hosting my own products",
            ja: "個人プロダクトの開発・セルフホスト運用",
          },
          where: { en: "Independent", ja: "現在" },
          date: "2026–",
        },
      ],
    },
    bom: {
      sheetLabel: {
        en: "Sheet 02 — Bill of materials",
        ja: "図面 02 — 部品表",
      },
      title: { en: "BILL OF MATERIALS — SKILLS", ja: "部品表 — 技術スタック" },
      heading: { en: "Skills", ja: "技術スタック" },
      lead: {
        en: "Grouped by area. Listed, not rated.",
        ja: "分野別に記載しています。習熟度の数値化はしていません。",
      },
      foot: {
        en: "Parts not listed are not claimed.",
        ja: "記載のない技術は対象外です。",
      },
      columns: {
        item: { en: "Item", ja: "品番" },
        part: { en: "Part", ja: "部品名" },
        spec: { en: "Spec", ja: "仕様" },
        usedIn: { en: "Notes — where used", ja: "備考（使用箇所）" },
      },
      groups: [
        {
          name: { en: "Frontend", ja: "フロントエンド" },
          parts: [
            {
              part: both("React"),
              spec: { en: "UI library", ja: "UIライブラリ" },
              usedIn: {
                en: "Kanjify · Foreigners Traverse · Citifi",
                ja: "Kanjify・外人縦断・Citifi",
              },
            },
            {
              part: both("Next.js"),
              spec: {
                en: "Framework · SSR, routing",
                ja: "フレームワーク（SSR・ルーティング）",
              },
              usedIn: { en: "Kanjify · The Arena", ja: "Kanjify・The Arena" },
            },
            {
              part: both("TypeScript"),
              spec: { en: "Typed JavaScript", ja: "型付き JavaScript" },
              usedIn: {
                en: "Main language for recent React work",
                ja: "近年の React 開発の主言語",
              },
            },
            {
              part: both("Tailwind CSS"),
              spec: {
                en: "Utility-first CSS",
                ja: "ユーティリティファースト CSS",
              },
              usedIn: { en: "Kanjify · The Arena", ja: "Kanjify・The Arena" },
            },
            {
              part: both("React Router"),
              spec: {
                en: "Routing, data loading",
                ja: "ルーティング・データ取得",
              },
              usedIn: { en: "Foreigners Traverse", ja: "外人縦断" },
            },
            {
              part: both("Three.js / React Three Fiber"),
              spec: both("WebGL 3D"),
              usedIn: {
                en: "3D route viewer, Foreigners Traverse · arenas, The Arena",
                ja: "3Dルートビュー（外人縦断）、アリーナ（The Arena）",
              },
            },
            {
              part: both("Zustand"),
              spec: { en: "Client state", ja: "状態管理" },
              usedIn: {
                en: "View state shared across map and 3D, Foreigners Traverse",
                ja: "地図と3Dビュー間の状態共有（外人縦断）",
              },
            },
            {
              part: both("MapLibre GL"),
              spec: { en: "Vector maps", ja: "ベクター地図" },
              usedIn: {
                en: "Map archive, Foreigners Traverse",
                ja: "地図アーカイブ（外人縦断）",
              },
            },
          ],
        },
        {
          name: { en: "Backend & data", ja: "バックエンド・データ" },
          parts: [
            {
              part: both("Strapi"),
              spec: {
                en: "Headless CMS · GraphQL",
                ja: "ヘッドレスCMS・GraphQL",
              },
              usedIn: {
                en: "Bilingual content, Foreigners Traverse",
                ja: "日英コンテンツの管理（外人縦断）",
              },
            },
            {
              part: both("MongoDB"),
              spec: { en: "Document database", ja: "ドキュメントDB" },
              usedIn: {
                en: "Cards and community decks, Kanjify",
                ja: "カード・コミュニティデッキ（Kanjify）",
              },
            },
            {
              part: both("OpenAI API"),
              spec: { en: "Text & image generation", ja: "テキスト・画像生成" },
              usedIn: {
                en: "Mnemonics and card images, Kanjify",
                ja: "記憶術とカード画像の生成（Kanjify）",
              },
            },
            {
              part: both("PHP"),
              spec: { en: "Server-side language", ja: "サーバーサイド言語" },
              usedIn: {
                en: "Client builds at Hydra Creative",
                ja: "Hydra Creative での受託開発",
              },
            },
            {
              part: both("WebSockets"),
              spec: { en: "Real-time transport", ja: "リアルタイム通信" },
              usedIn: {
                en: "Live commentary, The Arena (in progress)",
                ja: "ライブ実況（The Arena・開発中）",
              },
            },
          ],
        },
        {
          name: { en: "Infrastructure", ja: "インフラ" },
          parts: [
            {
              part: both("Hetzner Cloud VPS"),
              spec: { en: "Linux host", ja: "Linux ホスト" },
              usedIn: {
                en: "Runs every live project listed here",
                ja: "掲載中の公開プロジェクトをすべて運用",
              },
            },
            {
              part: both("Coolify"),
              spec: { en: "Self-hosted PaaS", ja: "セルフホスト型 PaaS" },
              usedIn: {
                en: "Deploys Foreigners Traverse and Citifi",
                ja: "外人縦断・Citifi のデプロイ",
              },
            },
            {
              part: both("Docker"),
              spec: { en: "Containers", ja: "コンテナ" },
              usedIn: {
                en: "Apps ship as images",
                ja: "各アプリをイメージとして配信",
              },
            },
            {
              part: both("Nginx"),
              spec: { en: "Reverse proxy · TLS", ja: "リバースプロキシ・TLS" },
              usedIn: {
                en: "Host proxy in front of Coolify; SPA fallback",
                ja: "Coolify 前段のホストプロキシ、SPA フォールバック",
              },
            },
          ],
        },
        {
          name: { en: "Languages", ja: "言語" },
          parts: [
            {
              part: { en: "English", ja: "英語" },
              spec: { en: "Native", ja: "ネイティブ" },
              usedIn: both("—"),
            },
            {
              part: { en: "Japanese", ja: "日本語" },
              spec: both("JLPT N1"),
              usedIn: {
                en: "Worked in Japanese at Leopalace21, Tokyo",
                ja: "レオパレス21（東京）にて日本語で業務",
              },
            },
          ],
        },
      ],
    },
    projects: {
      sheetLabel: {
        en: "Sheets 03–06 of 07 — Projects",
        ja: "図面 03–06／07 — 制作実績",
      },
      title: { en: "DRAWING REGISTER — PROJECTS", ja: "図面目録 — 制作実績" },
      heading: { en: "Projects", ja: "制作実績" },
      lead: {
        en: "Selected work. Open a sheet for the full write-up.",
        ja: "主な制作物です。詳細は各図面をご覧ください。",
      },
      registerHeading: { en: "Drawing register", ja: "図面目録" },
      // Before the sheet number on each card: "Sheet 04"
      sheetWord: { en: "Sheet", ja: "図面" },
      columns: {
        dwg: { en: "Dwg no.", ja: "図面番号" },
        title: { en: "Title", ja: "名称" },
        scope: { en: "Scope", ja: "概要" },
        stack: { en: "Stack", ja: "使用技術" },
        status: { en: "Status", ja: "状態" },
      },
      stamp: {
        en: "Preliminary — not for construction",
        ja: "検討図 — 製作不可",
      },
      viewLabel: { en: "View A · schematic", ja: "図A · 概略図" },
      viewAria: {
        en: "Schematic drawing of the project",
        ja: "プロジェクトの概略図",
      },
      decision: { en: "Decision", ja: "設計判断" },
      open: { en: "Open sheet", ja: "図面を開く" },
      live: { en: "Live site", ja: "サイトを見る" },
    },
    contact: {
      sheetLabel: {
        en: "Sheet 07 of 07 — Contact",
        ja: "図面 07／07 — お問い合わせ",
      },
      title: { en: "CONTACT — SIGN-OFF", ja: "お問い合わせ — 承認欄" },
      heading: { en: "Contact", ja: "お問い合わせ" },
      lead: {
        en: "Hiring for a frontend role in the UK or Japan? I’d be glad to hear from you.",
        ja: "英国・日本でフロントエンドエンジニアをお探しでしたら、お気軽にご連絡ください。",
      },
      blockHeading: { en: "Approval block", ja: "承認欄" },
      email: { en: "Email", ja: "メールアドレス" },
      cv: { en: "CV", ja: "職務経歴書" },
      github: both("GitHub"),
      linkedin: both("LinkedIn"),
      cvLink: { en: "Download CV (PDF)", ja: "PDFをダウンロード" },
      approvedBy: { en: "Approved by", ja: "承認者" },
      availability: { en: "Availability", ja: "入社可能時期" },
      availabilityValue: { en: "Available now", ja: "即日可" },
      formHeading: {
        en: "Request for information",
        ja: "お問い合わせフォーム",
      },
      name: { en: "Name", ja: "お名前" },
      message: { en: "Message", ja: "お問い合わせ内容" },
      send: { en: "Send message", ja: "送信する" },
      sent: {
        en: "Message sent. Thank you.",
        ja: "送信しました。ありがとうございます。",
      },
      // Not in the canvas; the Japanese follows the form's です・ます tone
      form: {
        website: { en: "Website", ja: "ウェブサイト" },
        sending: { en: "Sending…", ja: "送信中…" },
        errors: {
          required: { en: "Please fill this in.", ja: "入力してください。" },
          email: {
            en: "Please enter a valid email address.",
            ja: "正しいメールアドレスを入力してください。",
          },
          tooShort: {
            en: "Please write at least {min} characters.",
            ja: "{min}文字以上でご記入ください。",
          },
          tooLong: {
            en: "Please keep this to {max} characters or fewer.",
            ja: "{max}文字以内でご記入ください。",
          },
          invalid: {
            en: "Please check the highlighted fields.",
            ja: "入力内容をご確認ください。",
          },
          rateLimited: {
            en: "Too many messages from this connection. Please try again later.",
            ja: "送信回数の上限に達しました。しばらくしてから再度お試しください。",
          },
          failed: {
            en: "Your message couldn’t be sent. Please try again in a moment.",
            ja: "送信できませんでした。少し時間をおいて再度お試しください。",
          },
        },
      },
    },
    // English from the project-page canvas. The canvas has no Japanese for
    // these labels; they follow the home page's vocabulary (図面, 改訂).
    projectPage: {
      allProjects: { en: "All projects", ja: "制作実績一覧" },
      sheetLabel: {
        en: "Sheet {sheet} of {total} — Project",
        ja: "図面 {sheet}／{total} — 制作実績",
      },
      dwgWord: { en: "Dwg", ja: "図面" },
      caseStudyLink: { en: "Case study", ja: "事例詳細" },
      calloutsHeading: { en: "Callouts", ja: "注記" },
      caseStudyHeading: { en: "Case study", ja: "事例詳細" },
      pao: {
        problem: { en: "Problem", ja: "課題" },
        approach: { en: "Approach", ja: "手法" },
        outcome: { en: "Outcome", ja: "成果" },
      },
      dataTitle: { en: "Project data", ja: "プロジェクト概要" },
      decisionsHeading: { en: "Key decisions", ja: "主な設計判断" },
      decisionsTag: { en: "Revision notes", ja: "改訂メモ" },
      decisionColumns: {
        no: { en: "No.", ja: "番号" },
        decision: { en: "Decision", ja: "判断" },
        why: { en: "Why", ja: "理由" },
      },
      adjacentLabel: { en: "Adjacent sheets", ja: "前後の図面" },
    },
    footer: {
      copyright: both("© 2026 Finn Moffett"),
      endOfSet: { en: "End of drawing set", ja: "図面一式 終わり" },
      note: {
        en: "Drawn in IBM Plex · Next.js + Tailwind",
        ja: "IBM Plex で作図 · Next.js + Tailwind",
      },
    },
  } satisfies SiteContent,
  "site",
);
