class Component extends DCLogic {
  dict() {
    return {
      en: {
        homeAria: 'Finn Moffett — home', brand: 'Finn Moffett — portfolio drawing set FM-2026', navAria: 'Sheets',
        nav: [
          { href: '#cover', n: '00', label: 'Cover' }, { href: '#about', n: '01', label: 'About' },
          { href: '#bom', n: '02', label: 'Parts' }, { href: '#projects', n: '03–06', label: 'Projects' },
          { href: '#contact', n: '07', label: 'Contact' }
        ],
        langLabel: 'Language', themeLabel: 'Theme', paper: 'Paper', blueprint: 'Blueprint',
        tbl: { dwg: 'Dwg no.', title: 'Title', scale: 'Scale', rev: 'Rev', date: 'Date', drawn: 'Drawn by' },
        sheet: 'Sheet',
        sheetLbl0: 'Sheet 00 of 07', sheetLbl1: 'Sheet 01 of 07 — About', sheetLbl2: 'Sheet 02 — Bill of materials',
        sheetLbl3: 'Sheets 03–06 of 07 — Projects', sheetLbl7: 'Sheet 07 of 07 — Contact',
        scroll: 'Continued on sheet 01 ↓', endSet: 'End of drawing set',
        footNote: 'Drawn in IBM Plex · Next.js + Tailwind',
        s0: {
          title: 'COVER', set: 'Frontend portfolio',
          role: 'Frontend developer — React · Next.js · TypeScript',
          loc: 'Based in the United Kingdom', bilingual: 'Works in English and 日本語 (JLPT N1)',
          ctaProjects: 'View projects', ctaCv: 'Download CV', ctaContact: 'Contact',
          specTitle: 'Quick facts',
          spec: [
            { k: 'Location', v: 'United Kingdom' },
            { k: 'Languages', v: 'English (native) · Japanese — JLPT N1' },
            { k: 'Focus', v: 'Frontend & product engineering' }
          ],
          statusK: 'Status', statusV: 'Open to roles — UK & Japan', revAria: 'Revision E',
          btnLbl: 'Tap target', detail: 'Detail 1 — min. tap target', detailNote: 'Every control on this site ≥ 44 px.',
          dimFrom: 'MEng Mechanical Engineering', dimTo: 'Frontend developer', dimMid: 'Same discipline, new material',
          dimAria: 'Career dimension: from MEng Mechanical Engineering to frontend developer'
        },
        s1: {
          title: 'ABOUT', h: 'An engineer’s precision, applied to the web',
          paras: [
            'I trained as a mechanical engineer, and I still work the way I was taught to draw: settle the requirements and tolerances first, then draw it once, properly.',
            'I think about interfaces as systems of parts, constraints and contracts, and I care about the finish on the details. I ship products end to end and self-host them on my own VPS with Coolify, Docker and Nginx, so I know what happens after the merge.'
          ],
          notesH: 'General notes',
          notes: [
            { n: 1, text: 'Clarity over decoration. A reader should get the point in 30 seconds.' },
            { n: 2, text: 'Design in systems: tokens, components, constraints.' },
            { n: 3, text: 'Own it end to end, from component to server.' }
          ],
          section: 'Career — revision history',
          cols: { rev: 'Rev', desc: 'Description', date: 'Date', st: 'Status' },
          revs: [
            ['A', 'MEng Mechanical Engineering', 'University of Bristol', '—', 'Approved'],
            ['B', 'International support', 'Leopalace21, Tokyo', '2023', 'Approved'],
            ['C', 'Full-stack software development bootcamp', 'Northcoders', '—', 'Approved'],
            ['D', 'Junior frontend developer', 'Hydra Creative, Sheffield', '2025–26', 'Approved'],
            ['E', 'Building and self-hosting my own products', 'Independent', '2026–', 'Current']
          ]
        },
        s2: {
          title: 'BILL OF MATERIALS — SKILLS', h: 'Skills',
          lead: 'Grouped by area. Listed, not rated.',
          foot: 'Parts not listed are not claimed.',
          cols: { item: 'Item', part: 'Part', spec: 'Spec', notes: 'Notes — where used' },
          groups: [
            { g: 'Frontend', rows: [
              ['React', 'UI library', 'Kanjify · Foreigners Traverse · Citifi'],
              ['Next.js', 'Framework · SSR, routing', 'Kanjify · The Arena'],
              ['TypeScript', 'Typed JavaScript', 'Main language for recent React work'],
              ['Tailwind CSS', 'Utility-first CSS', 'Kanjify · The Arena'],
              ['React Router', 'Routing, data loading', 'Foreigners Traverse'],
              ['Three.js / React Three Fiber', 'WebGL 3D', '3D route viewer, Foreigners Traverse · arenas, The Arena'],
              ['Zustand', 'Client state', 'View state shared across map and 3D, Foreigners Traverse'],
              ['MapLibre GL', 'Vector maps', 'Map archive, Foreigners Traverse']
            ] },
            { g: 'Backend & data', rows: [
              ['Strapi', 'Headless CMS · GraphQL', 'Bilingual content, Foreigners Traverse'],
              ['MongoDB', 'Document database', 'Cards and community decks, Kanjify'],
              ['OpenAI API', 'Text & image generation', 'Mnemonics and card images, Kanjify'],
              ['PHP', 'Server-side language', 'Client builds at Hydra Creative'],
              ['WebSockets', 'Real-time transport', 'Live commentary, The Arena (in progress)']
            ] },
            { g: 'Infrastructure', rows: [
              ['Hetzner Cloud VPS', 'Linux host', 'Runs every live project listed here'],
              ['Coolify', 'Self-hosted PaaS', 'Deploys Foreigners Traverse and Citifi'],
              ['Docker', 'Containers', 'Apps ship as images'],
              ['Nginx', 'Reverse proxy · TLS', 'Host proxy in front of Coolify; SPA fallback']
            ] },
            { g: 'Languages', rows: [
              ['English', 'Native', '—'],
              ['Japanese', 'JLPT N1', 'Worked in Japanese at Leopalace21, Tokyo']
            ] }
          ]
        },
        s3: {
          title: 'DRAWING REGISTER — PROJECTS', h: 'Projects',
          lead: 'Selected work. Open a sheet for the full write-up.',
          regH: 'Drawing register',
          cols: { dwg: 'Dwg no.', title: 'Title', scope: 'Scope', stack: 'Stack', status: 'Status' },
          stamp: 'Preliminary — not for construction', viewLbl: 'View A · schematic', viewAria: 'Schematic drawing of the project',
          decision: 'Decision', open: 'Open sheet', live: 'Live site'
        },
        projects: [
          { id: 'kanjify', name: 'Kanjify', url: 'kanjify.net', live: 'https://kanjify.net', status: 'Live',
            scope: 'Kanji learning with AI mnemonics and spaced repetition',
            stackShort: 'Next.js · MongoDB · OpenAI', stack: 'Next.js · React · MongoDB · OpenAI API · Tailwind',
            summary: 'Learners create AI-generated mnemonic flashcards with AI images, share them with a community, and review with built-in spaced repetition.',
            decision: 'Recognition only, by design: no stroke order, so every screen serves reading and recall.' },
          { id: 'foreigners-traverse', name: 'Foreigners Traverse', url: 'foreigners-traverse.com', live: 'https://foreigners-traverse.com', status: 'Live',
            scope: 'Bilingual blog of a cycle ride the length of Japan, Fukuoka → Aomori',
            stackShort: 'React Router · Strapi · Three.js', stack: 'React Router · Strapi (GraphQL) · Zustand · Three.js · MapLibre · i18n',
            summary: 'A bilingual EN/JA record of my ride from Fukuoka to Aomori, with a 3D route view and map and grid archives.',
            decision: 'Editing lives in Strapi, so the site ships with no login or admin surface to maintain.' },
          { id: 'citifi', name: 'Citifi', url: 'citifi.biz', live: 'https://citifi.biz', status: 'Live',
            scope: 'Website for a city-branding and marketing agency',
            stackShort: 'React (Vite) · Docker', stack: 'React (Vite) · Docker · Nginx · Coolify',
            summary: 'Marketing site for a city-branding agency, migrated from a managed host onto my own VPS.',
            decision: 'Static Vite build in a Docker image, served by Nginx with an SPA fallback and deployed through Coolify.' },
          { id: 'the-arena', name: 'The Arena', url: 'in development', live: '', status: 'In progress', prelim: true,
            scope: '3D survival game: AI-agent characters compete across arenas with live commentary',
            stackShort: 'Next.js · R3F · WebSockets', stack: 'Next.js · React Three Fiber · WebSockets',
            summary: 'AI-agent characters fight to survive across different arenas while a live commentator narrates. Players build characters by allocating stats on a radar chart.',
            decision: 'A complete single-player MVP first; multiplayer is layered on afterwards as an add-on.' }
        ],
        s7: {
          title: 'CONTACT — SIGN-OFF', h: 'Contact',
          lead: 'Hiring for a frontend role in the UK or Japan? I’d be glad to hear from you.',
          blockH: 'Approval block', email: 'Email', cv: 'CV', cvLink: 'Download CV (PDF)',
          approved: 'Approved by', avail: 'Availability', availV: 'Available now',
          formH: 'Request for information', name: 'Name', msg: 'Message', send: 'Send message',
          sent: 'Message sent. Thank you.'
        }
      },

      ja: {
        homeAria: 'Finn Moffett — ホーム', brand: 'フィン・モフェット　ポートフォリオ図面一式 FM-2026', navAria: '図面',
        nav: [
          { href: '#cover', n: '00', label: '表紙' }, { href: '#about', n: '01', label: 'プロフィール' },
          { href: '#bom', n: '02', label: '技術' }, { href: '#projects', n: '03–06', label: '制作実績' },
          { href: '#contact', n: '07', label: 'お問い合わせ' }
        ],
        langLabel: '言語', themeLabel: 'テーマ', paper: '製図用紙', blueprint: '青図',
        tbl: { dwg: '図面番号', title: '図名', scale: '縮尺', rev: '改訂', date: '日付', drawn: '作成者' },
        sheet: '図面',
        sheetLbl0: '図面 00／07', sheetLbl1: '図面 01／07 — プロフィール', sheetLbl2: '図面 02 — 部品表',
        sheetLbl3: '図面 03–06／07 — 制作実績', sheetLbl7: '図面 07／07 — お問い合わせ',
        scroll: '図面 01 へ続く ↓', endSet: '図面一式 終わり',
        footNote: 'IBM Plex で作図 · Next.js + Tailwind',
        s0: {
          title: '表紙', set: 'フロントエンド・ポートフォリオ',
          role: 'フロントエンドエンジニア — React・Next.js・TypeScript',
          loc: '英国在住', bilingual: '英語・日本語で業務可能（JLPT N1）',
          ctaProjects: '制作実績を見る', ctaCv: '職務経歴書（PDF）', ctaContact: 'お問い合わせ',
          specTitle: '基本情報',
          spec: [
            { k: '所在地', v: '英国' },
            { k: '言語', v: '英語（ネイティブ）・日本語（JLPT N1）' },
            { k: '専門', v: 'フロントエンド／プロダクト開発' }
          ],
          statusK: '状況', statusV: '英国・日本で転職活動中', revAria: '改訂 E',
          btnLbl: 'タップ領域', detail: '詳細図 1 — 最小タップ領域', detailNote: '本サイトの操作要素はすべて 44px 以上。',
          dimFrom: '機械工学修士（MEng）', dimTo: 'フロントエンドエンジニア', dimMid: '分野は同じ、材料が変わっただけ',
          dimAria: '経歴の寸法線：機械工学修士からフロントエンドエンジニアへ'
        },
        s1: {
          title: 'プロフィール', h: 'エンジニアの精度を、Webに。',
          paras: [
            '大学院では機械工学を専攻しました。「要件と公差を先に決め、図面は一度で正確に描く」という設計の基本を、今もWeb開発で実践しています。',
            'UIを部品・制約・インターフェースの組み合わせとして捉え、仕組みから細部の仕上げまで一貫して設計します。企画から公開まで自分で手がけ、VPS上にCoolify・Docker・Nginxでセルフホストしているため、デプロイ後の運用まで見据えた開発ができます。'
          ],
          notesH: '一般注記',
          notes: [
            { n: 1, text: '装飾より明快さ。30秒で要点が伝わること。' },
            { n: 2, text: 'トークン・コンポーネント・制約の単位で設計する。' },
            { n: 3, text: 'コンポーネントからサーバーまで、自分で責任を持つ。' }
          ],
          section: '経歴 — 改訂履歴',
          cols: { rev: '改訂', desc: '内容', date: '年', st: '状態' },
          revs: [
            ['A', '工学修士（機械工学）', 'ブリストル大学', '—', '承認'],
            ['B', '外国籍入居者向けインターナショナルサポート', '株式会社レオパレス21（東京）', '2023', '承認'],
            ['C', 'フルスタック開発ブートキャンプ修了', 'Northcoders（英国）', '—', '承認'],
            ['D', 'ジュニア・フロントエンドエンジニア', 'Hydra Creative（英国・シェフィールド）', '2025–26', '承認'],
            ['E', '個人プロダクトの開発・セルフホスト運用', '現在', '2026–', '最新']
          ]
        },
        s2: {
          title: '部品表 — 技術スタック', h: '技術スタック',
          lead: '分野別に記載しています。習熟度の数値化はしていません。',
          foot: '記載のない技術は対象外です。',
          cols: { item: '品番', part: '部品名', spec: '仕様', notes: '備考（使用箇所）' },
          groups: [
            { g: 'フロントエンド', rows: [
              ['React', 'UIライブラリ', 'Kanjify・外人縦断・Citifi'],
              ['Next.js', 'フレームワーク（SSR・ルーティング）', 'Kanjify・The Arena'],
              ['TypeScript', '型付き JavaScript', '近年の React 開発の主言語'],
              ['Tailwind CSS', 'ユーティリティファースト CSS', 'Kanjify・The Arena'],
              ['React Router', 'ルーティング・データ取得', '外人縦断'],
              ['Three.js / React Three Fiber', 'WebGL 3D', '3Dルートビュー（外人縦断）、アリーナ（The Arena）'],
              ['Zustand', '状態管理', '地図と3Dビュー間の状態共有（外人縦断）'],
              ['MapLibre GL', 'ベクター地図', '地図アーカイブ（外人縦断）']
            ] },
            { g: 'バックエンド・データ', rows: [
              ['Strapi', 'ヘッドレスCMS・GraphQL', '日英コンテンツの管理（外人縦断）'],
              ['MongoDB', 'ドキュメントDB', 'カード・コミュニティデッキ（Kanjify）'],
              ['OpenAI API', 'テキスト・画像生成', '記憶術とカード画像の生成（Kanjify）'],
              ['PHP', 'サーバーサイド言語', 'Hydra Creative での受託開発'],
              ['WebSockets', 'リアルタイム通信', 'ライブ実況（The Arena・開発中）']
            ] },
            { g: 'インフラ', rows: [
              ['Hetzner Cloud VPS', 'Linux ホスト', '掲載中の公開プロジェクトをすべて運用'],
              ['Coolify', 'セルフホスト型 PaaS', '外人縦断・Citifi のデプロイ'],
              ['Docker', 'コンテナ', '各アプリをイメージとして配信'],
              ['Nginx', 'リバースプロキシ・TLS', 'Coolify 前段のホストプロキシ、SPA フォールバック']
            ] },
            { g: '言語', rows: [
              ['英語', 'ネイティブ', '—'],
              ['日本語', 'JLPT N1', 'レオパレス21（東京）にて日本語で業務']
            ] }
          ]
        },
        s3: {
          title: '図面目録 — 制作実績', h: '制作実績',
          lead: '主な制作物です。詳細は各図面をご覧ください。',
          regH: '図面目録',
          cols: { dwg: '図面番号', title: '名称', scope: '概要', stack: '使用技術', status: '状態' },
          stamp: '検討図 — 製作不可', viewLbl: '図A · 概略図', viewAria: 'プロジェクトの概略図',
          decision: '設計判断', open: '図面を開く', live: 'サイトを見る'
        },
        projects: [
          { id: 'kanjify', name: 'Kanjify', url: 'kanjify.net', live: 'https://kanjify.net', status: '公開中',
            scope: 'AIの記憶術と間隔反復で漢字を覚える学習アプリ',
            stackShort: 'Next.js · MongoDB · OpenAI', stack: 'Next.js · React · MongoDB · OpenAI API · Tailwind',
            summary: 'AIが生成する記憶術と画像つきの漢字カードを作成し、コミュニティで共有。内蔵の間隔反復（SRS）で復習できます。',
            decision: '書き順はあえて扱わず、「見て意味がわかる」認識に特化。すべての画面をその目的に絞りました。' },
          { id: 'foreigners-traverse', name: '外人縦断', url: 'foreigners-traverse.com', live: 'https://foreigners-traverse.com/ja', status: '公開中',
            scope: '福岡から青森まで、自転車で日本を縦断した旅の日英ブログ',
            stackShort: 'React Router · Strapi · Three.js', stack: 'React Router · Strapi（GraphQL）· Zustand · Three.js · MapLibre · i18n',
            summary: '福岡から青森までの自転車旅を日英2言語で記録したブログ。3Dルート表示と、地図・グリッドのアーカイブを備えています。',
            decision: '記事の編集は Strapi に集約。サイト側にログイン・管理画面を持たないため、保守対象を最小限にできました。' },
          { id: 'citifi', name: 'Citifi', url: 'citifi.biz', live: 'https://citifi.biz', status: '公開中',
            scope: 'シティブランディング・マーケティング会社のWebサイト',
            stackShort: 'React (Vite) · Docker', stack: 'React (Vite) · Docker · Nginx · Coolify',
            summary: 'シティブランディング会社のコーポレートサイト。マネージドホスティングから自前のVPSへ移行しました。',
            decision: 'Vite の静的ビルドを Docker イメージ化し、Nginx の SPA フォールバックで配信。デプロイは Coolify。' },
          { id: 'the-arena', name: 'The Arena', url: '開発中', live: '', status: '開発中', prelim: true,
            scope: 'AIエージェント同士が戦う3Dサバイバルゲーム（実況つき）',
            stackShort: 'Next.js · R3F · WebSockets', stack: 'Next.js · React Three Fiber · WebSockets',
            summary: 'AIエージェントのキャラクターが複数のアリーナで生き残りをかけて戦い、その様子をリアルタイムで実況。プレイヤーはレーダーチャートで能力値を振り分けてキャラクターを作ります。',
            decision: 'まず全機能入りのシングルプレイヤー版を完成させ、マルチプレイヤーは後から追加する開発順序に。' }
        ],
        s7: {
          title: 'お問い合わせ — 承認欄', h: 'お問い合わせ',
          lead: '英国・日本でフロントエンドエンジニアをお探しでしたら、お気軽にご連絡ください。',
          blockH: '承認欄', email: 'メールアドレス', cv: '職務経歴書', cvLink: 'PDFをダウンロード',
          approved: '承認者', avail: '入社可能時期', availV: '即日可',
          formH: 'お問い合わせフォーム', name: 'お名前', msg: 'お問い合わせ内容', send: '送信する',
          sent: '送信しました。ありがとうございます。'
        }
      }
    };
  }

  cloud(w, h) {
    const nx = Math.max(4, Math.round(w / 22)), ny = Math.max(2, Math.round(h / 22));
    const sx = w / nx, sy = h / ny, r = Math.max(sx, sy) * 0.62;
    let d = 'M0 0';
    for (let i = 1; i <= nx; i++) d += ` A${r} ${r} 0 0 1 ${(i * sx).toFixed(1)} 0`;
    for (let i = 1; i <= ny; i++) d += ` A${r} ${r} 0 0 1 ${w} ${(i * sy).toFixed(1)}`;
    for (let i = 1; i <= nx; i++) d += ` A${r} ${r} 0 0 1 ${(w - i * sx).toFixed(1)} ${h}`;
    for (let i = 1; i <= ny; i++) d += ` A${r} ${r} 0 0 1 0 ${(h - i * sy).toFixed(1)}`;
    return d + ' Z';
  }

  renderVals() {
    const locale = (this.state || {}).locale || this.props.locale || 'en';
    const theme = (this.state || {}).theme || this.props.theme || 'paper';
    const t = this.dict()[locale] || this.dict().en;
    let n = 0;
    const bom = t.s2.groups.map((g) => ({
      g: g.g,
      rows: g.rows.map((r) => ({ item: String(++n).padStart(2, '0'), part: r[0], spec: r[1] }))
    })).map((g) => ({ ...g, range: g.rows[0].item + '–' + g.rows[g.rows.length - 1].item }));
    const revs = t.s1.revs.map((r) => ({
      r: r[0], d: r[1], where: r[2], date: r[3], st: r[4],
      ballCls: r[0] === 'E' ? 'balloon-active' : '', stCls: r[0] === 'E' ? 'fm-red' : ''
    }));
    const projects = t.projects.map((p, i) => ({
      ...p,
      sheet: String(i + 3).padStart(2, '0'), dwg: 'FM-0' + (i + 3),
      anchor: '#' + p.id, hid: 'h-' + p.id,
      sheetHref: p.id === 'foreigners-traverse' ? 'Project-FT.dc.html' : p.id === 'the-arena' ? 'Project-Arena.dc.html' : '',
      hasSheet: p.id === 'foreigners-traverse' || p.id === 'the-arena',
      hasLive: !!p.live, prelim: !!p.prelim,
      stCls: p.prelim ? 'fm-red' : '',
      isK: p.id === 'kanjify', isF: p.id === 'foreigners-traverse', isC: p.id === 'citifi', isA: p.id === 'the-arena'
    }));
    const pad = (v) => String(v).padStart(4, '0');
    return {
      t, locale, theme, bom, revs, projects,
      jaCls: locale === 'ja' ? 'fm-ja' : '',
      xs: [1, 2, 3, 4, 5, 6, 7, 8], ys: ['A', 'B', 'C', 'D', 'E', 'F'],
      cloudD: this.cloud(320, 60),
      isEn: locale === 'en', isJa: locale === 'ja', isPaper: theme === 'paper', isBp: theme === 'blueprint',
      enCls: locale === 'en' ? 'on' : '', jaBtnCls: locale === 'ja' ? 'on' : '',
      paperCls: theme === 'paper' ? 'on' : '', bpCls: theme === 'blueprint' ? 'on' : '',
      toEn: () => this.setState({ locale: 'en' }), toJa: () => this.setState({ locale: 'ja' }),
      toPaper: () => this.setState({ theme: 'paper' }), toBp: () => this.setState({ theme: 'blueprint' }),
      cx: pad((this.state || {}).cx || 0), cy: pad((this.state || {}).cy || 0),
      sent: !!(this.state || {}).sent,
      submit: (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ sent: true }); },
      track: (e) => {
        const el = e.currentTarget;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = Math.max(0, Math.round(e.clientX - r.left)), y = Math.max(0, Math.round(e.clientY - r.top));
        if (this._raf) return;
        this._raf = requestAnimationFrame(() => { this._raf = null; this.setState({ cx: x, cy: y }); });
      }
    };
  }
}
