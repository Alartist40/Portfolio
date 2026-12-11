export type Language = 'en' | 'jp'

export interface VolunteerCategory {
  category: string
  items: string[]
}

export interface TimelineItem {
  period: string
  title: string
  role: string
  desc: string
}

export interface ProjectDetail {
  architecture: string[]
  stack: { category: string; items: string }[]
  realWorld: string[]
  features: string[]
  githubUrl: string
}

export const content = {
  en: {
    nav: {
      name: 'ROMERO ALEJANDRO',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      label: 'FORWARD DEPLOYED & SYSTEMS AI ENGINEER',
      titleLine1: 'I design resilient systems',
      titleLine2: 'and engineer them from the metal up.',
      subtitle:
        'From low-overhead Rust LLM streaming runtimes (70B models at 1.1GB RAM) and production healthcare backends (11,133 records migrated) to autonomous robotics and synaptic graph memory. 10+ projects engineered. Based in Japan.',
      ctaProjects: 'View Projects',
      ctaContact: 'Get in Touch',
      scroll: 'Scroll',
    },
    work: {
      label: 'FLAGSHIP PROJECTS',
      heading: 'From concept to high-performance systems',
      subtext: '7 production and open-source systems engineered with depth and precision',
      viewDetails: 'View details →',
      projects: [
        {
          num: 'PROJECT 01',
          title: 'Cynapse',
          slug: 'cynapse',
          description:
            '100% Pure Rust + Leafcutter C offline AI agent harness with a unified Leafcutter 4-Tier Engine (T1 Fast, T2/T3 RAM-bounded streaming, T4 GPU Vulkan/CUDA/Metal + Blackwell), PTQ1_0 ternary kernel, Herdr multi-pane Subagent Grid, Songe Dreaming self-learning, and <250MB F16 GGUF trainer (with Attention-Only Caveman subspace; 6.5 tok/s on Orange Pi 6+).',
          tags: ['Pure Rust', '4-Tier Engine', 'Herdr Subagents', 'F16 GGUF Trainer', 'Orange Pi 6+'],
        },
        {
          num: 'PROJECT 02',
          title: 'LeafcutterLLM',
          slug: 'leafcutterllm',
          description:
            'Memory-first adaptive LLM runtime written entirely in 100% Rust. Runs 1.5B to 70B parameter models on commodity CPUs without discrete GPUs via 3-tier streaming execution, achieving 1.1GB peak RAM on Llama-3.1-70B and 21.6x speedup over AirLLM.',
          tags: ['Rust', 'LLM Engine', 'SIMD', 'Open Source', 'Sub-1GB RAM'],
        },
        {
          num: 'PROJECT 03',
          title: 'E&P Medical Management System',
          slug: 'ep-medical',
          description:
            'Production healthcare practice management platform deployed at E&P Medical Centre in Botswana. Fully replaced a legacy 96MB Microsoft Access database, flawlessly migrating 89 tables and 11,133 patient records to a zero-dependency Rust and SQLite single binary.',
          tags: ['Rust', 'SQLite', 'Healthcare Production', 'Data Migration', 'Axum'],
        },
        {
          num: 'PROJECT 04',
          title: 'The Pathfinder Eye',
          slug: 'pathfinder-eye',
          description:
            'Autonomous robotics platform with native Go/Rust brain, omnidirectional mecanum locomotion, face recognition security authority, and real-time YOLO vision at 30fps with multimodal AI reasoning on Raspberry Pi 5.',
          tags: ['Rust', 'Go', 'Robotics', 'Computer Vision', 'Raspberry Pi 5'],
        },
        {
          num: 'PROJECT 05',
          title: 'Paraclea',
          slug: 'paraclea',
          description:
            'Pure Rust offline AI companion and intelligent librarian engine. Features personalized Dendrite v2 knowledge graph memory, 219 Bible translations across 30 languages, 211-chapter spiritual/survival/medical library, and Reticulum LoRa off-grid mesh communications.',
          tags: ['Rust', 'AI Librarian', 'Knowledge Engine', 'Reticulum Mesh'],
        },
        {
          num: 'PROJECT 06',
          title: 'Mazzaroth',
          slug: 'mazzaroth',
          description:
            'Redesigned Sovereign Offline Knowledge & Celestial Suite in Rust (Axum + SQLite FTS5) + TypeScript/React with 6 modular pillars (Nebula 3D Galaxy, Astrolabe PMTiles Globe & Sky Dome, Vesper 66-Book Bible/122 EGW/JYM, Spectra live SQLite SQL & Python Notebook, Solstice Habit/Academy, Nova 3D Studio), SHA-256 manifest updater, AppImage/.exe releases, and zero-Ollama llama.cpp.',
          tags: ['Rust + React/TS', '6-Pillar Suite', 'Offline SQLite FTS5', 'PMTiles & 3D', 'AppImage/.exe'],
        },
        {
          num: 'PROJECT 07',
          title: 'Hikarigo',
          slug: 'hikarigo',
          description:
            'Privacy-first, open-source language learning and cognitive study platform built in Go and clean HTML/CSS. Delivers zero-tracking SM-2 spaced repetition, instant vocabulary recall, and local-first data ownership with sub-10ms response times.',
          tags: ['Go', 'Privacy-First', 'Educational Platform', 'Spaced Repetition', 'SQLite'],
        },
        {
          num: 'PROJECT 08',
          title: 'Myelin',
          slug: 'myelin',
          description:
            'Modular, token-optimized AI agent skill suite compiled from pure stdlib Rust (zero Cargo/Python deps). Pairs compiled graph-index, rtk-squish, and skill-scan binaries with a progressive-disclosure router that lazy-loads 6 specialized modules (anti-slop, token compression, spec-kit, UI craft, cybersecurity, harness gates).',
          tags: ['Rust Stdlib', 'Agent Skills', 'Token Optimization', 'Graph Index', 'AppSec'],
        },
        {
          num: 'PROJECT 09',
          title: 'Vision',
          slug: 'vision',
          description:
            '100% offline air-gapped 3D anatomical & diagnostic vision platform with vendored WASM, Three.js, and MediaPipe neural models. Features an immersive live X-Ray Mirror mode, multi-planar depth slicer, thermal stress shader, facial rPPG heart rate vitals, and 3D spatial audio sonification.',
          tags: ['3D Vision', 'X-Ray Mode', 'MediaPipe', 'Three.js', 'Air-Gapped'],
        },
        {
          num: 'PROJECT 10',
          title: 'Nephron (Experimental)',
          slug: 'nephron',
          description:
            'Experimental local-first Rust GUI AI workspace for ARM64 SBCs and desktops (17/17 tests passing, zero clippy warnings). Combines a 1,500-star 3D MindCorpus Brain, growing Cynapse/Ollama agent, floating animated Desktop Pets, desktop-wide CUA Swarm Cursors, Perplexica web search, native whisper.cpp + pocket-tts voice, and pure-Rust parametric CAD.',
          tags: ['Rust GUI', 'CUA Swarm', 'Desktop Pets', '3D Brain', 'Experimental'],
        },
      ],
    },
    about: {
      label: 'ABOUT ME',
      heading: 'Bridging design thinking, hardware craft, and deep systems engineering',
      intro1:
        'I am a Forward Deployed & Systems AI Engineer who builds mission-critical systems from the metal up. I identify workflow bottlenecks in real-world environments, architect resilient software and low-latency runtimes, and ship production-grade code in Rust, Go, and Python. Fluent in Spanish and English with conversational Japanese, I have led cross-functional technical initiatives and humanitarian missions across Africa, Japan, and the Americas.',
      intro2:
        'Currently based in Japan (completing an AI Systems Diploma at Chuo Computer & Communication College in March 2027), I combine high-performance systems engineering, single-board computers (Raspberry Pi / Orange Pi / ESP32), additive manufacturing (3D CAD prototyping), and offline-first autonomous AI agents to build complete, functional products from concept to production deployment.',
      pillarsHeading: 'AREAS OF EXPERTISE & LEADERSHIP',
      pillars: [
        {
          num: 'PILLAR 01',
          title: 'Production Systems & Arch Linux Infrastructure',
          description:
            'Operating on Arch Linux as daily driver. Engineered multi-crate pure Rust workspaces, high-concurrency Axum/Tokio web backends, and low-latency background daemons. Demonstrated zero-loss data migration of 11,133 patient records from legacy Access to modern SQLite, containerized with Docker/Podman.',
          tags: ['Arch Linux', 'Rust Multi-Crate', 'Docker/Podman', 'Systemd Daemons', 'Zero-Loss Migration'],
        },
        {
          num: 'PILLAR 02',
          title: 'Robotics Education & Global Event Leadership',
          description:
            'Experienced educator and community leader. Led and taught hands-on robotics, programming, and maker workshops to children and adults of diverse multicultural backgrounds across multiple events. Directed and coordinated week-long technical events and humanitarian initiatives across 3 continents.',
          tags: ['Robotics Teaching', 'Multicultural Education', 'Week-Long Event Management', '3 Continents', 'Team Leadership'],
        },
        {
          num: 'PILLAR 03',
          title: 'Single-Board Computers & Microcontrollers',
          description:
            'Extensive hands-on engineering across single-board computers and microchips: from Raspberry Pi 5 and Pi Zero 2W to Orange Pi 6 Plus and ESP32 chips (ESP32-S3 Sense, ESP32-C3). Proficient in hardware interfacing, low-latency firmware, I2C/SPI protocols, and edge Linux optimization.',
          tags: ['Raspberry Pi 5', 'Raspberry Pi Zero 2W', 'Orange Pi 6 Plus', 'ESP32-S3 Sense', 'ESP32-C3', 'Embedded Hardware'],
        },
        {
          num: 'PILLAR 04',
          title: 'Self-Taught 3D Printing & Rapid Prototyping',
          description:
            'Self-taught in 3D CAD modeling, slicing, and additive manufacturing. Capable of designing custom robotic chassis, sensor mounting brackets, and custom device enclosures, iteratively testing and refining physical prototypes from raw ideas into functional hardware.',
          tags: ['3D Printing', 'CAD Design', 'Iterative Prototyping', 'Hardware Fabrication', 'Enclosure Design'],
        },
        {
          num: 'PILLAR 05',
          title: 'Interactive 3D Systems, Animation & Game Design',
          description:
            'Merging visual aesthetics with low-level computation. Engineered interactive 3D visualizers like the Dendrite 3D Orbital Galaxy Memory Atlas in Cynapse, crafted unique modern user interfaces, and combined design architecture with programming logic to develop complete games.',
          tags: ['3D Galaxy Animation', 'Game Development', 'UX/UI Architecture', 'Figma', 'Interactive Prototyping'],
        },
      ],
      skillsHeading: 'TECHNICAL STACK & METHODOLOGIES',
      skills: [
        {
          category: 'Systems & Core Programming',
          items: 'Rust (100% pure cores, Axum, Tokio, Rusqlite), Go, Python, C++, SIMD Vectorization (ARM NEON / AVX2), SQLite FTS5, Linux (Arch Linux daily driver, Bash, CLI tools), Docker, Podman',
        },
        {
          category: 'AI Engineering & Credentials',
          items: 'AWS Academy Graduate - Cloud Foundations (Jan 2026, 20h, Credly: https://www.credly.com/go/CE9wZXbk), SIGNATE Cloud Level 63 (879 cleared exercises: scikit-learn, Python, AI Ethics & Law), Anthropic Claude 101, Generative AI Passport (生成AIパスポート), GBNF Grammars, LLM Quantization & Streaming Inference',
        },
        {
          category: 'Hardware & Embedded Robotics',
          items: 'Raspberry Pi 5, Pi Zero 2W, Orange Pi 6 Plus, ESP32-S3 Sense, ESP32-C3, I2C/SPI Protocols, Mecanum Locomotion, YOLO Vision (30fps), 3D CAD & Additive Prototyping',
        },
        {
          category: 'Spoken Languages & Human Leadership',
          items: 'Spanish (Native), English (Business Level), Japanese (Conversational / studying for JLPT N2), French (Basic study), Japanese Red Cross First Aid Certified (赤十字救急法短期講習修了)',
        },
      ],
      stats: [
        { num: '11,133', label: 'Records Migrated' },
        { num: '1.1 GB', label: 'RAM for 70B Model' },
        { num: '301', label: 'Rust Tests Passed' },
        { num: 'Lv. 63', label: 'SIGNATE Cloud (879+ Ex)' },
      ],
      timelineHeading: 'ACADEMIC & PROFESSIONAL JOURNEY',
      timeline: [
        {
          period: '2025 – 2027',
          title: 'Chuo Computer & Communication College (中央情報専門学校)',
          role: 'Associate Degree / Senmonshi (専門士) in AI Systems',
          desc: 'Expected graduation March 31, 2027. Specializing in computer science, low-level inference runtimes, edge robotics, and autonomous agent architectures. Full work visa sponsorship parity under Japanese Immigration Law.',
        },
        {
          period: '2023 – 2025',
          title: 'ISI Language School, Takadanobaba, Tokyo (ISIランゲージスクール 高田馬場校)',
          role: 'Japanese Language Immersion',
          desc: 'Graduated March 2025. Intensive Japanese language training, intercultural communication, and professional conduct.',
        },
        {
          period: '2020 – 2023',
          title: 'Dalian Medical University (大連医科大学, China)',
          role: 'Clinical Medicine & Physiological Systems',
          desc: 'Completed June 2023. Acquired deep clinical intuition in interconnected biological systems, pharmacology, and high-pressure emergency care.',
        },
        {
          period: '2018 – 2019',
          title: 'South Western University (Philippines)',
          role: 'Pre-Medical Curriculum',
          desc: 'Undergraduate pre-medical coursework in Cebu before transferring to Dalian Medical University in 2020.',
        },
        {
          period: '2014 – 2017',
          title: 'Gaborone International School (Botswana)',
          role: 'Secondary Education Graduate',
          desc: 'Multilingual international schooling foundation in Southern Africa.',
        },
        {
          period: '2018 – 2023',
          title: 'E&P Medical Centre (Gaborone, Botswana)',
          role: 'Medical Administration & Core IT Systems Modernizer',
          desc: 'Handled clinical reception, triage intake, and spearheaded modernization of clinic infrastructure: successfully migrated 89 tables and 11,133 records from Access to an air-gapped Rust/SQLite single-binary system.',
        },
      ],
      volunteerHeading: 'VOLUNTEER & HUMANITARIAN LEADERSHIP',
      volunteerSubtext: 'Over a decade of hands-on youth technology education, international camp operations, and overseas medical triage and surgical support across 3 continents.',
      volunteerCategories: [
        {
          category: 'Community & Educational Leadership in Japan (Tokyo International Church & Beyond / 2025–2026)',
          items: [
            'Planned and instructed classes in crafts, survival skills, filmmaking, programming, and robotics for children and adults',
            'Managed event planning and operations, youth camp coordination, and safety management',
            'Directed media and public relations: designed posters, video thumbnails, and website architecture',
            'Served as a bilingual English-Japanese interpreter supporting multi-generational and international community activities',
          ],
        },
        {
          category: 'Technical & Engineering Leadership (CCMC / 2025–2026)',
          items: [
            'Led robotics architectural strategy and design decisions for the robotics development team at Chuo Computer & Communication College (CCMC)',
            'Supported and consulted on robotics manufacturing and coding projects across classes and departments',
            'Mentored classmates in software development workflows, tooling, and low-level engineering',
          ],
        },
        {
          category: 'Global Medical & Community Outreach (Botswana & Philippines / 2015, 2018–2019)',
          items: [
            'Botswana (2015): Accompanied multidisciplinary medical team at age 15; conducted health checkups for 100+ community members including blood pressure, pulse, and ABO/Rh blood typing',
            'Leyte Island, Philippines (2018–2019): Trekked 6+ hours through mountainous terrain to deliver essential medicine to remote indigenous settlements; supported field consultations and care as part of medical team',
            'Mindanao, Philippines (2018–2019): Supported medical triage, vital sign monitoring, and diagnostic blood typing as part of mobile healthcare team',
            'Philippines (2018–2019): Clinical assistance in surgical suturing, wound dressing/gauze management, and circumcision surgical support (German and Philippine methods)',
            'Cebu, Philippines (2018–2019): Environmental cleanup and community beautification initiatives',
          ],
        },
      ],
    },
    contact: {
      label: 'CONTACT',
      heading: "Let's engineer something extraordinary.",
      subtext: 'Open to Forward Deployed Engineering, AI Systems, Backend, and Robotics opportunities in Japan.',
      email: 'c250469@ccg.ac.jp',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: {
      name: 'ROMERO ALEJANDRO',
      year: '2026',
    },
  },
  jp: {
    nav: {
      name: 'ROMERO ALEJANDRO',
      work: '作品',
      about: '自己紹介',
      contact: '連絡先',
    },
    hero: {
      label: 'フォワードデプロイド ＆ システムAIエンジニア',
      titleLine1: '洗練された堅牢なシステムを設計し、',
      titleLine2: '低レイヤの基盤から極限まで実装する。',
      subtitle:
        '1.1GB RAMで70Bモデルを推論する純粋Rust製ストリーミング基盤から、11,133件の患者データを移行・実運用した医療機関バックエンド、自律ロボティクス、シナプス型グラフメモリまで。10以上の独自プロジェクトを開発。現在、日本を拠点に活動中。',
      ctaProjects: '作品を見る',
      ctaContact: '連絡する',
      scroll: 'スクロール',
    },
    work: {
      label: '主要プロジェクト',
      heading: '構想から高性能システムへ',
      subtext: '妥協のない設計と高い技術力で構築された10のフラッグシップ作品',
      viewDetails: '詳細を見る →',
      projects: [
        {
          num: 'プロジェクト 01',
          title: 'Cynapse',
          slug: 'cynapse',
          description:
            '100%純粋Rust＋Leafcutter C製オフラインAIエージェント基盤。統合4層Leafcutterエンジン（T1高速推論・T2/T3省メモリ連続ストリーミング・T4 GPU Vulkan/CUDA/Metal）、PTQ1_0三値カーネル、Herdr型マルチペインSubagentグリッド、Songe型Dream自己学習、250MB未満F16 GGUF学習器（Caveman省トークン部分空間・OPi 6+で6.5 tok/s）を搭載。',
          tags: ['純粋Rust', '4層エンジン', 'Herdrスウォーム', 'F16 GGUF学習器', 'Orange Pi 6+'],
        },
        {
          num: 'プロジェクト 02',
          title: 'LeafcutterLLM',
          slug: 'leafcutterllm',
          description:
            '100%純粋なRustで構築されたメモリ最適化適応型LLMランタイム。3層ストリーミング機構により、ディスクリートGPU不要で40.3GBの70BモデルをピークRAMわずか1.1GBで推論。Qwen2.5-1.5B推論でAirLLM比21.6倍の高速化を実証。',
          tags: ['Rust', 'LLMエンジン', 'SIMD', 'オープンソース', '省メモリ推論'],
        },
        {
          num: 'プロジェクト 03',
          title: 'E&P Medical Management System',
          slug: 'ep-medical',
          description:
            'ボツワナ共和国の民間診療所にて実運用中の医療機関向け基幹業務システム。レガシーな96MBのMicrosoft Accessデータベースから89テーブル・11,133件の患者データを完全移行。外部依存ゼロのRust製単一バイナリとSQLiteで本番稼働。',
          tags: ['Rust', 'SQLite', '医療本番稼働', 'データ移行', 'Axum'],
        },
        {
          num: 'プロジェクト 04',
          title: 'The Pathfinder Eye',
          slug: 'pathfinder-eye',
          description:
            'ネイティブGo/Rustの頭脳、全方向メカナム移動、顔認識セキュリティ権限管理、Raspberry Pi 5上で30fps動作するリアルタイムYOLOビジョン、マルチモーダルAI推論を搭載した自律型ロボティクスプラットフォーム。',
          tags: ['Rust', 'Go', 'ロボティクス', 'コンピュータビジョン', 'Raspberry Pi 5'],
        },
        {
          num: 'プロジェクト 05',
          title: 'Paraclea',
          slug: 'paraclea',
          description:
            '純粋なRustによる完全オフラインAIコンパニオン兼インテリジェント司書エンジン。パーソナライズされたDendrite v2知識グラフメモリ、30言語219版の聖書データベース、211章に及ぶサバイバル・医療・専門ライブラリ、Reticulum LoRaメッシュ通信を統合。',
          tags: ['Rust', 'AI司書', '知識エンジン', 'Reticulumメッシュ'],
        },
        {
          num: 'プロジェクト 06',
          title: 'Mazzaroth',
          slug: 'mazzaroth',
          description:
            'Rust（Axum＋SQLite FTS5）とTypeScript/Reactで全面刷新された6本柱の主権オフライン知識＆天体スイート。Nebula（3D銀河）、Astrolabe（PMTiles地球儀＆天体ドーム）、Vesper（聖書66巻＋EGW122冊＋JYM）、Spectra（ライブSQL＆Pythonノートブック）、Solstice（習慣＆学習）、Nova（3D制作）を統合し、SHA-256検証付き自動更新・AppImage/.exe配布・内蔵llama.cppを実現。',
          tags: ['Rust + React/TS', '6本柱スイート', 'オフラインSQLite', 'PMTiles＆3D', 'AppImage/.exe'],
        },
        {
          num: 'プロジェクト 07',
          title: 'Hikarigo',
          slug: 'hikarigo',
          description:
            'Go言語とクリーンなHTML/CSSで構築された、プライバシー最優先のオープンソース言語学習・認知的反復学習プラットフォーム。外部トラッキングゼロ、SM-2間隔反復記憶アルゴリズム、ローカルSQLite永続化により10ms未満の応答速度を実現。',
          tags: ['Go', 'プライバシー最優先', '学習プラットフォーム', '分散学習', 'SQLite'],
        },
        {
          num: 'プロジェクト 08',
          title: 'Myelin',
          slug: 'myelin',
          description:
            '純粋なRust標準ライブラリのみでコンパイルされたモジュール式・トークン最適化AIエージェントスキル群（Cargo/Python依存ゼロ）。graph-index・rtk-squish・skill-scanバイナリと動的プログレッシブ・ディスクロージャー・ルーターにより、6つの専門スキルをオンデマンド起動しトークン浪費とAIスロップを排除。',
          tags: ['Rust標準ライブラリ', 'エージェントスキル', 'トークン最適化', 'グラフ索引', 'セキュリティ'],
        },
        {
          num: 'プロジェクト 09',
          title: 'Vision',
          slug: 'vision',
          description:
            'WASM・Three.js・MediaPipeモデルを完全ローカル内蔵した100%オフライン・エアギャップ対応3D解剖学・診断ビジョンプラットフォーム。没入型X-Rayミラーモード、多断面デプススライサー、サーマルストレスシェーダー、顔面rPPG心拍計測、3D空間音響ソニフィケーションを搭載。',
          tags: ['3Dビジョン', 'X-Rayモード', 'MediaPipe', 'Three.js', 'エアギャップ'],
        },
        {
          num: 'プロジェクト 10',
          title: 'Nephron（実験的プロジェクト）',
          slug: 'nephron',
          description:
            'ARM64 SBC＆デスクトップ向け実験的ローカルファーストRust GUI AIワークスペース（17/17テスト合格・Clippy警告ゼロ）。1,500星の3D MindCorpusブレイン、成長するCynapse/Ollamaエージェント、常駐アニメデスクトップペット、CUAスウォームカーソル、Perplexicaウェブ検索、whisper.cpp＋pocket-tts音声、純粋RustパラメトリックCADを統合。',
          tags: ['Rust GUI', 'CUAスウォーム', 'デスクトップペット', '3Dブレイン', '実験的ケーススタディ'],
        },
      ],
    },
    about: {
      label: '自己紹介',
      heading: 'デザイン思考、ハードウェア技術、深層システム工学の融合',
      intro1:
        '私は、現場の泥臭い課題からハードウェアの基盤まで一貫して構築できるフォワードデプロイド（FDE）＆ システムAIエンジニアです。業務現場のボトルネックを特定し、耐障害性の高いアーキテクチャや低遅延ランタイムを自ら設計し、Rust、Go、Pythonで実運用レベルのコードを提供します。スペイン語と英語はネイティブ、日本語は日常会話レベル。アフリカ、日本、アメリカの3大陸で多国籍チームや人道支援プロジェクトを率いてきました。',
      intro2:
        '現在は日本を拠点に活動中（中央情報専門学校 AIプロジェクト学科にて2027年3月に「専門士」取得見込）。シングルボードコンピュータ（Raspberry Pi / Orange Pi / ESP32）、3Dプリンティングによる機構試作、完全閉域で自律稼働するAIエージェント、高並行Webバックエンドを融合させ、構想から現場本番稼働まで一貫したプロダクト開発を行っています。',
      pillarsHeading: '専門領域 ＆ リーダーシップ実績',
      pillars: [
        {
          num: '領域 01',
          title: '実運用システム開発 ＆ Arch Linuxインフラ基盤',
          description:
            '日々のメインOSとしてArch Linuxを運用。マルチクレート構成の純粋Rustシステム、高並行Axum/Tokioバックエンド、低遅延バックグラウンドデーモンを構築。ボツワナの医療現場において11,133件の患者データを完全移行し、Docker/Podmanコンテナ仮想化も実務で活用。',
          tags: ['Arch Linux', 'Rustマルチクレート', 'Docker/Podman', 'Systemdデーモン', 'データ移行実務'],
        },
        {
          num: '領域 02',
          title: 'ロボティクス指導 ＆ 大規模イベント統括',
          description:
            '豊富な教育・指導実績。子どもから大人まで多様な国籍・文化背景を持つ生徒を対象に、複数のイベントでロボティクスやプログラミングの実践講座を主導・指導。また、1週間に及ぶ大規模技術イベントの企画・運営や3大陸にわたる多国籍プロジェクトを統括。',
          tags: ['ロボティクス教室指導', '多国籍・多文化教育', '週間イベント運営', '3大陸統括', 'チームリーダーシップ'],
        },
        {
          num: '領域 03',
          title: 'シングルボードコンピュータ（SBC）＆ マイコン開発',
          description:
            'SBCおよびマイコンにおける豊富な実機開発実績：Raspberry Pi 5、Pi Zero 2W、Orange Pi 6 Plus、ESP32シリーズ（ESP32-S3 Sense、ESP32-C3）。低遅延ファームウェア、I2C/SPI通信、センサー統合、エッジLinux最適化に精通。',
          tags: ['Raspberry Pi 5', 'Raspberry Pi Zero 2W', 'Orange Pi 6 Plus', 'ESP32-S3 Sense', 'ESP32-C3', '組み込みハードウェア'],
        },
        {
          num: '領域 04',
          title: '独学による3Dプリンティング ＆ 迅速な試作検証',
          description:
            '3D CADモデリングからスライス、3Dプリント製造までを独学で習得。ロボットシャーシ、センサーマウント、専用デバイスケースを自ら設計し、物理的なプロトタイプの迅速な試作と反復検証を実行可能。',
          tags: ['3Dプリント', 'CAD設計', '反復プロトタイピング', '筐体設計', 'ハードウェア製作'],
        },
        {
          num: '領域 05',
          title: '対話型3Dシステム、アニメーション ＆ ゲーム開発',
          description:
            '視覚表現と低レイヤープログラミングの融合。Cynapse/Dendriteにおける3D軌道銀河メモリアトラスのリアルタイム可視化、独自UIシステムの設計、デザインとプログラミングを融合させたゲーム開発を実現。',
          tags: ['3D銀河アニメーション', 'ゲーム開発', 'UI/UXアーキテクチャ', 'Figma', 'インタラクティブ試作'],
        },
      ],
      skillsHeading: '技術スタック ＆ 手法',
      skills: [
        {
          category: 'システム ＆ コアプログラミング',
          items: 'Rust（100%純粋コア、Axum、Tokio、Rusqlite）、Go、Python、C++、SIMD最適化（ARM NEON / AVX2）、グラフメモリ（SQLite FTS5）、Linux（Arch Linux日常運用、Bash、CLI）、Docker、Podman',
        },
        {
          category: 'AIエンジニアリング ＆ 認定資格',
          items: 'AWS Academy Graduate - Cloud Foundations（2026年1月修了・20時間・Credly: https://www.credly.com/go/CE9wZXbk）、SIGNATE Cloud レベル63（879演習完了：scikit-learn、Python、AI倫理・法規）、Anthropic Claude 101修了、生成AIパスポート（2025年10月合格）、GBNF文法制約、LLM量子化＆ストリーミング推論',
        },
        {
          category: 'ハードウェア ＆ 組み込みロボティクス',
          items: 'Raspberry Pi 5、Pi Zero 2W、Orange Pi 6 Plus、ESP32-S3 Sense、ESP32-C3、I2C/SPI通信、メカナム移動制御、YOLO物体検出（30fps）、3D CADモデリング＆光造形/FDM試作',
        },
        {
          category: '言語能力 ＆ 対人コミュニケーション',
          items: 'スペイン語（母語・ネイティブ）、英語（ビジネスレベル）、日本語（日常会話／日本語能力試験N2取得に向けて学習中）、フランス語（基礎学習中）、日本赤十字社救急法短期講習修了（東京都支部）',
        },
      ],
      stats: [
        { num: '11,133件', label: '実患者データ移行' },
        { num: '1.1 GB', label: '70B推論ピークRAM' },
        { num: '301件', label: 'テスト全件合格' },
        { num: 'Lv. 63', label: 'SIGNATE Cloud (879演習)' },
      ],
      timelineHeading: '学歴・経歴・資格年表',
      timeline: [
        {
          period: '2025年 – 2027年',
          title: '中央情報専門学校（CCMC）',
          role: 'AIプロジェクト学科（専門士取得見込）',
          desc: '2027年3月31日卒業見込。AI・コンピュータサイエンス、低レイヤ推論基盤、組込みロボティクスを専攻。出入国在留管理局の就労ビザ要件を満たす。',
        },
        {
          period: '2023年 – 2025年',
          title: 'ISIランゲージスクール 高田馬場校',
          role: '日本語本科 卒業',
          desc: '2025年3月卒業。日本語運用力、異文化コミュニケーション、ビジネス習慣を習得。',
        },
        {
          period: '2020年 – 2023年',
          title: '大連医科大学 / Dalian Medical University（中国）',
          role: '臨床医学・人体生理機能 修了',
          desc: '2023年6月修了。有機的な人体系・薬理相互作用・過酷な医療現場における防御的思考の基礎を確立。',
        },
        {
          period: '2018年 – 2019年',
          title: 'South Western University（フィリピン・セブ）',
          role: '医学進学課程（中途退学）',
          desc: '大連医科大学への進学のため中途退学。',
        },
        {
          period: '2014年 – 2017年',
          title: 'Gaborone International School（ボツワナ）',
          role: '中等教育 卒業',
          desc: 'ボツワナ共和国における多国籍・英語環境での教育基盤。',
        },
        {
          period: '2018年 – 2023年',
          title: 'E&P Medical Centre（ボツワナ）',
          role: '医療事務・受付、後にWeb開発・基幹IT業務システム刷新担当',
          desc: '日々の受付・トリアージ業務に加え、89テーブル・11,133件の患者データをAccessから完全移行し、Rust製単一バイナリシステムを本番稼働。',
        },
      ],
      volunteerHeading: 'ボランティア・社会活動実績',
      volunteerSubtext: '日本国内での青少年向け技術・工作指導から、海外での医療チーム帯同・救急処置支援まで、10年以上にわたる現場実践と社会貢献実績。',
      volunteerCategories: [
        {
          category: '日本での活動（東京インターナショナルチャーチ ほか／2025年〜2026年）',
          items: [
            '子どもから大人までを対象に、工作、サバイバルスキル、映像制作、プログラミング、ロボティクスの授業を企画・指導',
            'イベントの企画・運営、キャンプの運営と安全管理を担当',
            'ポスター、動画サムネイル、ウェブサイトの制作など、広報・メディア面を担当',
            '英語と日本語の通訳として、子どもと大人の活動を支援',
          ],
        },
        {
          category: '技術・リーダーシップ面の活動（2025年〜2026年）',
          items: [
            '学校（中央情報専門学校）のロボット開発チームで、ロボットの設計方針をまとめる役割を担当',
            '他のクラスや学校のロボット制作プロジェクトを支援',
            'クラスメイトにソフトウェア開発やツールの使い方を教え、制作を後押し',
          ],
        },
        {
          category: '海外での医療・地域支援',
          items: [
            'ボツワナ（2015年）：15歳のとき、医師・看護師など多職種の医療チームに帯同。血圧・脈拍の計測、血液型（ABO型・Rh型）検査を含む健康診断を100名以上に実施',
            'フィリピン・レイテ島（2018年〜2019年）：先住民の集落へ医薬品を届けるため、6時間以上の徒歩移動と山登りを行い、医療チームの一員として健康診断と処置のサポートを実施',
            'フィリピン・ミンダナオ島（2018年〜2019年）：医療チームの一員として、血圧・脈拍計測、血液型検査などの健康診断補助を実施',
            'フィリピン（2018年〜2019年）：縫合処置、ガーゼ交換・包帯処置、および割礼処置（ドイツ式・フィリピン式）のサポートを担当',
            'フィリピン・セブ島（2018年〜2019年）：地域の清掃活動に参加',
          ],
        },
      ],
    },
    contact: {
      label: '連絡先',
      heading: '現場を動かす確かなシステムを、共に創り出しましょう。',
      subtext: '日本国内でのFDE（AIソリューション）、システム開発、バックエンド、ロボティクス領域の機会を歓迎します。',
      email: 'c250469@ccg.ac.jp',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: {
      name: 'ROMERO ALEJANDRO',
      year: '2026',
    },
  },
}

export const projectDetails: Record<string, Record<Language, ProjectDetail>> = {
  cynapse: {
    en: {
      architecture: [
        '100% Pure Rust Multi-Crate Architecture: Decoupled modular workspace comprising cynapse-harness, cynapse-tui, cynapse-core, cynapse-memory, cynapse-engine, and leafcutter_core for blazing speed and zero memory leaks',
        'Dendrite 4-Tier Synaptic Graph Memory: SQLite FTS5 full-text indexing + BM25 relevance ranking that organically forms neural connections between concepts, sessions, and facts',
        'Unified Hybrid Multi-Engine: Native Leafcutter Rust tensor core for raw GGUF & Safetensors execution combined with Tier-1 llama.cpp / Ollama high-speed streaming',
        'Retro-Futuristic Interactive TUI Harness: Ratatui visual terminal interface with 3D Orbital Galaxy Memory Atlas visualizer (/memory), interactive Dendrite drawer inspector (Tab), and live reasoning toggle (/thinking)',
        'GBNF Grammar Engine & Autonomous Tooling: Strict grammar-constrained JSON output parsing for deterministic tool calling and multi-step autonomous agent loops',
        'Persona & SOUL Configuration Engine: Dynamic personality injection supporting IDENTITY, SOUL.md, and custom persona prompts for bespoke interaction styles',
        'Self-Healing Doctor Subsystem: Built-in hardware diagnostics (cynapse doctor --fix) verifying SIMD availability, database integrity, and storage health across 13 core subsystems',
        'Unified Leafcutter 4-Tier Engine & PTQ1_0 Ternary Kernel: T1 Fast (sovereign llama-server, q8_0 KV, --cpu-moe, ngram-simple drafting), T2/T3 pure-Rust GGUF/Safetensors streaming, and T4 GPU (Vulkan/CUDA/Metal + Blackwell .basalt routing) with auto ModelProfile dispatch',
        'Herdr Subagent Grid & Attention-Only F16 Trainer (<250 MB RAM): Multi-pane Subagent Grid (Ctrl+A / /agents), Read-Before-Edit + /plan -> /implement tiny-model coding harness, Songe Hindsight/Dreaming (--undo), and Attention-Only ConciseReasoning (Caveman) + 620 SFT/140 DPO F16 GGUF trainer (6.5 tok/s on OPi 6+)',
        'Comprehensive Test Suite: 301 verified pure-Rust unit and integration tests passing with 0 failures',
      ],
      stack: [
        { category: 'Language & Core', items: 'Rust 1.86+ — Decoupled multi-crate workspace, fearless concurrency, zero-cost abstractions' },
        { category: 'TUI & Visuals', items: 'Ratatui + Crossterm — 3D orbital galaxy visualizer, interactive modal drawers, ANSI 256/TrueColor themes' },
        { category: 'Memory Engine', items: 'DENDRITE — SQLite FTS5 full-text search, BM25 relevance scoring, bi-directional synaptic link graph' },
        { category: 'Inference Engine', items: 'Leafcutter Core (Rust GGUF/Safetensors) + Tier-1 Ollama / llama.cpp HTTP streaming' },
        { category: 'Tool Execution', items: 'GBNF grammar-constrained parser, sandboxed process execution, multi-turn agent reprompting' },
        { category: 'Themes & UX', items: 'Dark Slate, Neon Cyber, Amber CRT, Emerald Matrix retro colorways' },
        { category: 'Diagnostics', items: 'Cynapse Doctor — self-healing automated system health and database repairs' },
        { category: 'Quality & Testing', items: '301 pure-Rust unit and integration tests passing with zero failures' },
        { category: 'Deployment', items: 'Single zero-dependency static binary, automated curl installer, cross-platform Linux & macOS' },
      ],
      realWorld: [
        'Autonomous Edge Agent: 100% local, zero-cloud assistant executing complex coding, analysis, and research workflows with complete privacy',
        'Long-Term Personal Knowledge Assistant: Organic graph memory that builds associative connections across weeks of technical discussions without context loss',
        'Embedded & Air-Gapped Intelligence: Fully operational in offline environments, secure facilities, and remote edge appliances',
        'Custom Persona Research Copilot: Tailored personality prompts combined with real-time fact retrieval for domain-specific deep investigation',
        'Self-Maintaining Developer Workstation: Built-in doctor commands and session persistence for reliable continuous daily engineering',
      ],
      features: [
        'Pure Rust 100% offline-first AI agent platform',
        'Dendrite 4-tier synaptic graph memory with SQLite FTS5 and BM25 ranking',
        '3D Orbital Galaxy Memory Atlas visualizer with real-time rotation',
        'Interactive retro TUI harness built with Ratatui and customizable color palettes',
        'Integrated Leafcutter GGUF/Safetensors tensor core + llama.cpp/Ollama router',
        'Dynamic slash command menu (/model, /pull, /persona, /doctor, /memory, /drawer)',
        'Collapsible model reasoning & thinking stream blocks (/thinking or Ctrl+T)',
        'GBNF grammar-constrained autonomous tool calling engine',
        'Self-healing automated diagnostics (cynapse doctor --fix)',
        '301 passing automated tests with zero failures',
        'Session persistence and resumption by session ID',
        'Zero cloud dependency — 100% private and telemetry-free',
        'MIT Open Source License',
      ],
      githubUrl: 'https://github.com/Alartist40/cynapse-harness.git',
    },
    jp: {
      architecture: [
        '100%純粋Rustマルチクレート構成: cynapse-harness、cynapse-tui、cynapse-core、cynapse-memory、cynapse-engine、leafcutter_coreに分離された疎結合アーキテクチャにより、極限の速度とメモリ安全性を実現',
        'Dendrite 4層シナプスグラフメモリ: SQLite FTS5全文検索＋BM25適合度ランキングにより、概念・セッション・事実を有機的に結びつける神経型知識ストレージ',
        '統合型ハイブリッド推論エンジン: 独自の純粋Rust製Leafcutterテンソルコア（GGUF/Safetensors）とTier-1 llama.cpp/Ollama高速ストリーミングのシームレスな統合',
        'レトロフューチャー対話型TUIハーネス: Ratatuiで構築された美しいターミナルUI。3D軌道銀河メモリアトラス（/memory）、対話型Dendriteドロワー（Tab）、思考ブロック折りたたみ（/thinking）を搭載',
        'GBNF文法制約エンジン ＆ 自律型ツール実行: 厳密なGBNF文法パーサーによりJSONを確定的に解析し、多段階の自律ツール呼び出しループを実行',
        'ペルソナ ＆ SOUL設定エンジン: IDENTITY、SOUL.md、カスタムペルソナファイルを動的に注入し、ユーザーの好みに合わせた対話スタイルを実現',
        '自己修復型Doctorサブシステム: ハードウェア診断（cynapse doctor --fix）によりSIMD命令、DB整合性、ストレージヘルスを13のサブシステムにわたって自動検証・修復',
        '統合Leafcutter 4層エンジン ＆ PTQ1_0三値カーネル: T1高速推論（内蔵llama-server、q8_0 KV、--cpu-moe、ngram投機）、T2/T3純粋Rust GGUF/Safetensorsストリーミング、T4 GPU（Vulkan/CUDA/Metal＋Blackwell .basaltルーティング）と自動ModelProfile切替を統合',
        'Herdr型Subagentグリッド ＆ Attention特化F16学習器（<250MB RAM）: マルチペインSubagentグリッド（Ctrl+A / /agents）、Read-Before-Edit＋/plan→/implementハーネス、Songe型Dream自己学習（--undo）、Attention-Only Caveman省トークン部分空間（OPi 6+で6.5 tok/s）を実装',
        '厳密な品質保証: 301件の純粋Rust単体・結合テスト全件合格（失敗0件）',
      ],
      stack: [
        { category: '言語 ＆ コア', items: 'Rust 1.86+ — マルチクレートワークスペース、並行性保証、ゼロコスト抽象化' },
        { category: 'TUI ＆ ビジュアル', items: 'Ratatui + Crossterm — 3D軌道銀河ビジュアライザ、対話型モーダル、256色/TrueColorレトロテーマ' },
        { category: 'メモリエンジン', items: 'DENDRITE — SQLite FTS5全文検索、BM25スコアリング、双方向シナプスリンクグラフ' },
        { category: '推論エンジン', items: 'Leafcutter Core (Rust GGUF/Safetensors) ＋ Tier-1 Ollama / llama.cpp HTTPストリーミング' },
        { category: 'ツール実行', items: 'GBNF文法制約パーサー、サンドボックスプロセス実行、マルチターンリプロンプト' },
        { category: 'テーマ ＆ UX', items: 'Dark Slate、Neon Cyber、Amber CRT、Emerald Matrix の4種レトロテーマ' },
        { category: '自己診断', items: 'Cynapse Doctor — 自動システムヘルスチェック ＆ データベース自己修復' },
        { category: 'テスト ＆ 品質保証', items: '301件の自動単体・統合テスト全件合格（失敗0件）' },
        { category: 'デプロイ', items: '依存関係ゼロの単一静的バイナリ、自動curlインストーラー、Linux ＆ macOS対応' },
      ],
      realWorld: [
        '自律型エッジAIエージェント: クラウド通信ゼロでプライバシーを完全保護しながら、高度なコーディングや調査ワークフローを単独実行',
        '長期パーソナル知識アシスタント: 長期間にわたる技術議論や知識を有機的に関連付けて記憶し、文脈を見失わずに瞬時に想起',
        '完全オフライン・エアギャップ環境での知能運用: インターネット環境のないセキュア施設やリモートエッジ端末での安全な運用',
        'カスタムペルソナ特化型リサーチコパイロット: 専門分野に応じた性格設定と高速知識検索を組み合わせた高精度な調査支援',
        '自己修復型開発ワークステーション: Doctorコマンドとセッション永続化による高信頼な日常エンジニアリング環境',
      ],
      features: [
        '完全な純粋Rust製・100%オフライン対応の自律型AIエージェント',
        'SQLite FTS5とBM25ランキングを備えたDendrite 4層シナプスグラフメモリ',
        'リアルタイム回転可能な3D軌道銀河メモリアトラスビジュアライザ',
        'Ratatuiによる洗練されたレトロTUIハーネスと複数テーマ切替',
        'Leafcutter GGUF/Safetensorsテンソルコア ＋ llama.cpp/Ollamaルーター',
        '動的スラッシュコマンドメニュー（/model, /pull, /persona, /doctor, /memory, /drawer）',
        '思考・推論プロセスの折りたたみストリーミング表示（/thinking または Ctrl+T）',
        'GBNF文法制約による高精度な自律ツール呼び出しエンジン',
        '自動自己診断・修復機能（cynapse doctor --fix）',
        '301件のテスト全件合格による堅牢な品質保証',
        'セッションIDによる会話履歴の永続化と即時復元',
        '完全ローカル実行 — テレメトリなし・プライバシー完全保護',
        'MITオープンソースライセンス',
      ],
      githubUrl: 'https://github.com/Alartist40/cynapse-harness.git',
    },
  },
  leafcutterllm: {
    en: {
      architecture: [
        'Pure Rust Native Engine: High-efficiency runtime written from scratch in 100% Rust — zero Python, zero CUDA, zero external runtimes',
        '3-Tier Adaptive Memory System: Tier 1 (Full RAM/VRAM cache), Tier 2 (Cached streaming with prefetch), and Tier 3 (Low-RAM streaming using madvise(DONTNEED) layer eviction for tight memory limits)',
        'Validated 1.5B to 70B Model Roster: Verified coherent reasoning on Ornith 1.0 9B/35B MoE, Qwen3.8-27B, Meta-Llama-3.1-70B (40.3GB file executed at 1.1GB peak RAM), Ministral-3B, and Qwen2.5-1.5B',
        'Measured 21.6x Speedup: Clocked 4.07 tok/s on Qwen2.5-1.5B, outperforming legacy CPU layer-streaming tools like AirLLM by 21.6x on identical hardware',
        'Hardware Auto-Detection & Silicon Speccing: Real-time discovery of CPU topology, big.LITTLE core configurations, ARM NEON / AVX2 SIMD features, and embedded NPU device probing',
        'Accelerated SIMD & Math Kernels: Optimized matrix multiplication kernels with ARM sdot/NEON and AVX2 vectorization',
        'Interactive Gold & Purple Terminal REPL: Rich terminal chat interface with in-session slash commands (/set, /temp, /show, /info, /stats, /clear, /source)',
        'Dual-Mode Deployment: Instant interactive CLI / REPL mode and OpenAI-compatible HTTP REST server (/v1/chat/completions)',
      ],
      stack: [
        { category: 'Core Engine', items: 'Rust 1.86+ — Native layer streamer, memory mapper, GGUF/Safetensors parser, token generator' },
        { category: 'SIMD & Math', items: 'ARM NEON / ARM sdot, x86_64 AVX2/FMA, optimized Q4_K / Q8_0 dequantization kernels' },
        { category: 'Supported Formats', items: 'Universal GGUF (v2/v3), HuggingFace Safetensors, quantized 2-bit to 8-bit formats' },
        { category: 'Tested Architectures', items: 'Qwen3.5/3.6 (DeltaNet hybrid, MoE 256 experts), LLaMA 3.1 (70B), Mistral/YaRN, Qwen2' },
        { category: 'Interfaces', items: 'Gold & Purple ANSI REPL + OpenAI-compatible HTTP REST API Server' },
        { category: 'Testing & CI', items: '202 automated unit/integration tests passing (0 failures), benchmark harness 0.5B to 70B' },
        { category: 'Containers', items: 'Multi-stage Docker & Podman container builds with sub-50MB final footprint' },
        { category: 'License', items: 'MIT Open Source License' },
      ],
      realWorld: [
        'Edge & SBC AI Deployment: Run massive 27B and 70B parameter models on low-cost ARM single-board computers (Raspberry Pi 5, Orange Pi, Rockchip) without discrete GPUs',
        'Offline Privacy-Critical Inference: Complete data security for healthcare, legal, and financial document analysis on air-gapped workstations',
        'Resource-Constrained IoT Gateways: Sub-500MB peak RAM execution of 3B models with low latency for smart appliances and field automation',
        'OpenAI API Replacement: Drop-in local replacement for cloud LLM APIs in existing developer workflows and agent pipelines',
        'Educational & Developing Regions: High-quality AI reasoning accessible on older, repurposed commodity hardware without cloud subscriptions',
      ],
      features: [
        'Run 70B models on 1.1GB peak RAM via Tier-3 layer streaming',
        '21.6x faster than AirLLM on Qwen2.5-1.5B (4.07 tok/s)',
        '100% Pure Rust codebase — zero Python, zero CUDA, single static binary',
        'End-to-end verified on Ornith 9B/35B MoE, Qwen 27B, LLaMA 70B, Mistral 3B',
        'Hardware auto-detection and CPU big.LITTLE core topology speccing',
        'Gold and purple ANSI terminal REPL with live parameter adjustment',
        'In-session slash commands (/stats, /info, /set, /temp, /clear, /source)',
        'OpenAI-compatible HTTP REST API server (/v1/chat/completions)',
        'One-line automated installation (curl -fsSL ... | bash)',
        'Live binary self-update (leafcutter update / leaf update)',
        '202 passing automated tests with zero failures',
        'MIT Open Source License',
      ],
      githubUrl: 'https://github.com/Alartist40/LeafcutterLLM.git',
    },
    jp: {
      architecture: [
        '純粋Rustネイティブエンジン: 100% Rustでゼロから開発された高効率ランタイム — Python不要、CUDA不要、外部依存ゼロ',
        '3層適応型メモリシステム: Tier 1（全RAM/VRAMキャッシュ）、Tier 2（先読み付きキャッシュストリーミング）、Tier 3（madvise(DONTNEED)による低RAMレイヤーストリーミング）',
        '15億〜700億パラメータの実証済みモデル群: Ornith 1.0 9B/35B MoE、Qwen3.8-27B、Meta-Llama-3.1-70B（40.3GBファイルをピークRAM 1.1GBで推論）、Ministral-3B、Qwen2.5-1.5Bでの安定推論を確認',
        '実測21.6倍の超高速化: Qwen2.5-1.5Bにおいて4.07 tok/sを記録し、同一環境のAirLLM等の既存CPUレイヤーストリーミングツールと比較して21.6倍の速度向上を実証',
        'ハードウェア自動検知 ＆ シリコンスペック測定: CPUトポロジ、big.LITTLEコア構成、ARM NEON/AVX2 SIMD機能、組み込みNPUの自動プローブ',
        '高速化SIMD ＆ 数学カーネル: ARM sdot/NEONおよびAVX2ベクトル命令による最適化行列乗算カーネル',
        'ゴールド＆パープルの対話型ターミナルREPL: セッション内スラッシュコマンド（/set, /temp, /show, /info, /stats, /clear, /source）を備えた美麗なチャットUI',
        'デュアルモード運用: 即座に起動できる対話型CLI/REPLモードと、OpenAI互換HTTP REST APIサーバー（/v1/chat/completions）を両立',
      ],
      stack: [
        { category: 'コアエンジン', items: 'Rust 1.86+ — ネイティブレイヤーストリーマー、メモリマッパー、GGUF/Safetensorsパーサー' },
        { category: 'SIMD ＆ 数学演算', items: 'ARM NEON / ARM sdot、x86_64 AVX2/FMA、最適化Q4_K / Q8_0逆量子化カーネル' },
        { category: '対応フォーマット', items: 'ユニバーサルGGUF (v2/v3)、HuggingFace Safetensors、2bit〜8bit各種量子化' },
        { category: '検証済みアーキテクチャ', items: 'Qwen3.5/3.6（DeltaNetハイブリッド、MoE 256エキスパート）、LLaMA 3.1（70B）、Mistral/YaRN、Qwen2' },
        { category: 'インターフェース', items: 'ゴールド＆パープルANSI REPL ＋ OpenAI互換HTTP REST APIサーバー' },
        { category: 'テスト ＆ 品質保証', items: '202件の自動テスト全件合格（失敗0件）、0.5B〜70Bベンチマークハーネス' },
        { category: 'コンテナ', items: '最終フットプリント50MB未満のマルチステージDocker / Podmanビルド' },
        { category: 'ライセンス', items: 'MITオープンソースライセンス' },
      ],
      realWorld: [
        'エッジ ＆ シングルボードAI展開: ディスクリートGPU不要で、低コストARMボード（Raspberry Pi 5、Orange Pi等）上で27B〜70Bモデルを直接実行',
        'オフライン・機密保護ローカル推論: 医療・法務・金融分野における機密文書の完全閉域ローカル解析',
        '省リソースIoTゲートウェイ: 3Bモデルを500MB未満のピークRAMで低遅延実行し、スマート家電や産業自動化へ組み込み',
        'OpenAI API互換ローカルサーバー: 既存の開発ワークフローやエージェントパイプラインでクラウドAPIの完全なローカル代替として機能',
        '教育・開発途上地域へのAI普及: 高価なクラウド契約なしで、既存のPCハードウェア上で高度なAI推論を実現',
      ],
      features: [
        'Tier-3レイヤーストリーミングにより1.1GBのピークRAMで700億パラメータモデルを実行',
        'Qwen2.5-1.5B推論でAirLLM比21.6倍（4.07 tok/s）の実測高速化',
        '100%純粋Rustによる単一静的バイナリ（Python・CUDA不要）',
        'Ornith 9B/35B MoE、Qwen 27B、LLaMA 70B、Mistral 3Bで実証された安定性',
        'CPUトポロジおよびbig.LITTLEコア構成の自動検出',
        'リアルタイムパラメータ調整が可能なゴールド＆パープルのANSI REPL',
        '豊富なスラッシュコマンド（/stats, /info, /set, /temp, /clear, /source）',
        'OpenAI互換のHTTP REST APIサーバー（/v1/chat/completions）',
        '1行コマンドによる自動インストール（curl -fsSL ... | bash）',
        'バイナリ自己更新機能（leafcutter update / leaf update）',
        '202件の自動テスト全件合格',
        'MITオープンソースライセンス',
      ],
      githubUrl: 'https://github.com/Alartist40/LeafcutterLLM.git',
    },
  },
  'ep-medical': {
    en: {
      architecture: [
        'Production Pure Rust 1.97+ Web Backend: Built with Axum, Tokio async multi-threaded runtime, and Serde, completely eliminating Python runtime overhead and external daemon dependencies',
        'Flawless Zero-Loss Data Migration Pipeline: Extracted 89 tables and 11,133 relational patient records from legacy 96MB Access database (SURGIC.mdb) into structured, portable JSON datasets and verified relational SQLite tables',
        'Static Rusqlite Storage Core: Inlined zero-dependency SQLite engine (epmed.db) with WAL journal mode, providing instant multi-token patient search with zero latency',
        'Defensive Security & Role-Based Access Control (RBAC): Strict credential separation for admin, reception, and doctor roles with SHA-256 password hashing and HTTP-level 302 route guards',
        'Medical Aid Claims & Invoicing Subsystem: Automated tariff calculation supporting SAMA procedure codes, 15% VAT auto-computation, NAPPI medication items, and split co-payments across Botswana medical aid funds (BOMAID, PULA, BPOMAS, BOTSOGO, AFA)',
        'Clinical Encounter Workflow: Structured entry for presenting complaints, physical examination, vitals, ICD-10 diagnosis codes, and prescription management',
        'Live Portable JSON DB Explorer: Built-in administrative introspection suite (/json_db) allowing instantaneous inspection and schema auditing of all 89 clinical tables',
      ],
      stack: [
        { category: 'Backend Core', items: 'Rust 1.97+ — Axum, Tokio async runtime, Serde, Tower Cookies, static compilation' },
        { category: 'Database', items: 'SQLite via Rusqlite (inlined C engine) — 89 tables, 11,133 records, WAL journaling' },
        { category: 'Frontend UX', items: 'Vanilla HTML5, CSS3 design tokens, responsive JavaScript — zero build step, instant cold start' },
        { category: 'Medical Standards', items: 'ICD-10 clinical diagnostic codes, SAMA procedure tariffs, NAPPI pharmaceutical registry' },
        { category: 'Billing Integration', items: 'Botswana Medical Aid Schemes (BOMAID, PULA, BPOMAS, BOTSOGO, AFA) + 15% VAT engine' },
        { category: 'Security & Auth', items: 'Role-Based Access Control (RBAC), SHA-256 cryptographic hashing, HTTP session protection' },
        { category: 'Deployment', items: 'Single static Linux/Windows executable running in live clinical production in Gaborone, Botswana' },
      ],
      realWorld: [
        'Live Clinical Practice Management: Serving daily outpatient consultations, triage, and doctor workflows at E&P Medical Centre in Gaborone, Botswana',
        'Zero-Downtime Legacy System Modernization: Seamlessly rescued 11,133 patient histories and financial balances trapped in an unstable 96MB Microsoft Access file',
        'Rapid Patient Registration & Triage: Instantaneous multi-token search by Botswana National ID (Omang), full name, telephone, or medical aid card number',
        'Error-Proof Medical Billing: Eliminates manual calculation errors by automating procedure tariff lookup, medication unit pricing, and insurance claim splitting',
        'Air-Gapped Privacy & Regulatory Compliance: 100% offline local deployment guaranteeing patient health information never leaks to third-party cloud servers',
      ],
      features: [
        'Pure Rust single-binary clinical practice management server',
        'Successfully migrated 89 tables and 11,133 patient records with zero data loss',
        'Role-based access control (Admin, Doctor, Reception) with SHA-256 hashed auth',
        'Instant multi-token search across Omang IDs, patient names, and phone numbers',
        'Structured clinical consultation module with ICD-10 diagnosis tracking',
        'Automated billing with SAMA procedure codes, NAPPI medications, and 15% VAT',
        'Split billing support for Botswana medical aids (BOMAID, PULA, BPOMAS, BOTSOGO, AFA)',
        'Built-in portable JSON database explorer (/json_db) for all 89 tables',
        'Lightweight zero-dependency architecture running stably on low-cost hardware',
        'Production verified in live medical clinic operation in Gaborone, Botswana',
      ],
      githubUrl: 'https://github.com/Alartist40',
    },
    jp: {
      architecture: [
        '純粋Rust 1.97+ 実運用Webバックエンド: Axum、Tokio非同期マルチスレッドランタイム、Serdeによりゼロから構築。外部デーモンやPythonランタイムへの依存を完全排除',
        'データ損失ゼロの完全マイグレーションパイプライン: 旧来の96MB Microsoft Accessデータベース（SURGIC.mdb）から89テーブル・11,133件の患者データを抽出し、移植性の高いJSON構造体およびSQLiteスキーマへ完全移行',
        '静的リンクRusqliteストレージコア: バイナリに直接静的組み込みされたSQLite（epmed.db）とWALジャーナルモードにより、ゼロ遅延のマルチトークン患者検索を実現',
        '堅牢なセキュリティ ＆ ロールベースアクセス制御（RBAC）: 管理者、受付、医師の権限分離、SHA-256暗号化パスワードハッシュ、HTTPレベルの302認証ガードを徹底',
        '医療保険請求 ＆ 診療報酬自動計算サブシステム: SAMA手技料コード、15% VAT自動計算、NAPPI医薬品マスタ、ボツワナの主要医療保険（BOMAID、PULA、BPOMAS、BOTSOGO、AFA）と患者自己負担金の自動按分計算を実装',
        '臨床カルテワークフロー: 主訴、現病歴、身体所見、バイタルサイン、ICD-10傷病名コード、処方箋発行までを一貫管理',
        'ポータブルJSONデータベースエクスプローラー: 管理者向け内部監査機能（/json_db）により、89テーブルすべてのスキーマ構造と実データを即座に閲覧・検索可能',
      ],
      stack: [
        { category: 'バックエンドコア', items: 'Rust 1.97+ — Axum、Tokio非同期ランタイム、Serde、Tower Cookies、静的単一バイナリ' },
        { category: 'データベース', items: 'SQLite（Rusqlite静的リンク） — 89テーブル、11,133件患者データ、WALジャーナリング' },
        { category: 'フロントエンドUX', items: 'Vanilla HTML5、CSS3デザイン設計、レスポンシブJavaScript — ビルド不要・超高速起動' },
        { category: '医療標準規格', items: 'ICD-10国際疾病分類コード、SAMA手技料規程、NAPPI医薬品コード' },
        { category: '請求・保険連携', items: 'ボツワナ医療保険各社（BOMAID、PULA、BPOMAS等）連携 ＋ 15% VAT自動計算' },
        { category: 'セキュリティ・認証', items: 'RBACロール権限管理、SHA-256ハッシュ暗号化、セッション分離ガード' },
        { category: '運用実績', items: 'ボツワナ・ハボローネ市のE&P Medical Centreにて本番稼働中' },
      ],
      realWorld: [
        '民間診療所での実務本番稼働: ボツワナ・ハボローネのE&P Medical Centreにて日々の外来診療、受付、医師のカルテ記入で日常運用',
        '老朽化レガシーDBのダウンタイムゼロ救出: 破損リスクの高かった96MBのMicrosoft Accessファイルから、11,133名分の診療記録・請求履歴を完全保全',
        '迅速な患者受付とトリアージ: 国民ID（Omang）、氏名、電話番号、保険証番号によるマルチトークンインクリメンタル高速検索',
        '計算ミスゼロの診療報酬請求: 複雑な手技料、医薬品単価、保険適用額と患者窓口自己負担額の自動計算により事務負担を激減',
        'エアギャップ完全秘匿・プライバシー保護: 外部クラウドへ一切患者情報を送信せず、診療所内のローカル環境で安全に完結稼働',
      ],
      features: [
        '純粋Rust製単一バイナリによる医療機関向け基幹業務システム',
        '89テーブル・患者データ11,133件をデータ損失ゼロで完全移行',
        '管理者・医師・受付のロール別権限管理（RBAC）とSHA-256暗号化認証',
        '国民ID（Omang）、氏名、電話番号による高速マルチトークン検索',
        'ICD-10コード対応の構造化カルテ・診療録入力機能',
        'SAMA手技料、NAPPI医薬品、15% VATの自動請求計算エンジン',
        'ボツワナ主要民間医療保険（BOMAID, PULA, BPOMAS等）の保険請求按分',
        '全89テーブルを即座に確認できる内部JSON DBエクスプローラー（/json_db）',
        '省リソースなローカル環境でも軽快に動作する依存関係ゼロ設計',
        'ボツワナ共和国の医療現場における確かな実稼働実績',
      ],
      githubUrl: 'https://github.com/Alartist40',
    },
  },
  'pathfinder-eye': {
    en: {
      architecture: [
        'Zero-Python Architecture: Fully native Go/Rust stack eliminates Python overhead, reclaiming 400MB RAM and 1.2GB storage',
        'Cynapse Neural-Link Memory: Graph-based knowledge engine connecting [[People]], [[Roles]], and [[Events]] with bi-directional backlinks',
        'Mecanum Locomotion System: Native support for crab-walking, tactical rotations, and 180-degree "About Turn" maneuvers',
        'Authority & Governance: Face recognition + neural-link graph restrict critical operations to authorized personnel only',
        'Go Brain (Central Intelligence): Master orchestrator handling voice commands, sensor fusion, and decision trees',
        'Rust Vision Engine: YOLO-based object detection + face recognition running at 30fps on Raspberry Pi 5',
      ],
      stack: [
        { category: 'Core Brain', items: 'Go 1.22+ — Master orchestrator, HTTP API, voice command engine' },
        { category: 'Vision', items: 'Rust — YOLO object detection, face recognition, 30fps processing' },
        { category: 'AI Inference', items: 'LeafcutterLLM + Qwen3.6-27B — 27B parameter multimodal reasoning' },
        { category: 'Memory', items: 'Cynapse DENDRITE — SQLite FTS5 graph memory with wiki-link connections' },
        { category: 'Voice', items: 'Starling STT/TTS — Offline speech recognition and synthesis' },
        { category: 'Hardware', items: 'Raspberry Pi 5 (8GB), I2C motor controllers, mecanum wheels' },
        { category: 'Containers', items: 'Podman + Docker — production container builds for the robot brain' },
        { category: 'Testing', items: '21/21 hardware tests, automated CI/CD, health check endpoints. 100+ tests across all repos' },
      ],
      realWorld: [
        'Wilderness Search & Rescue: Autonomous navigation in GPS-denied environments with voice-commanded waypoints',
        'Security Patrol: Face-authorized operation with real-time threat detection and alert broadcasting',
        'Elderly Care Companion: Voice-interactive companion with medication reminders and emergency response',
        'Educational Platform: Teaching tool for robotics, AI, and systems engineering students',
        'Disaster Response: Offline operation in communication-blackout zones with autonomous decision-making',
      ],
      features: [
        'Voice-controlled navigation with 7-second command window',
        'Real-time face recognition for multi-user authentication',
        'Graph-based memory that learns relationships between people and events',
        'Adaptive authority system — new leaders registered via voice command',
        'Autonomous obstacle avoidance with YOLO vision processing',
        'Offline operation — zero cloud dependency',
        'Health monitoring dashboard with system vitals',
        'Plug & Play AI with systemd auto-start',
      ],
      githubUrl: 'https://github.com/Alartist40/the-pathfinder-eye',
    },
    jp: {
      architecture: [
        'ゼロPythonアーキテクチャ: 完全なネイティブGo/RustスタックがPythonのオーバーヘッドを排除し、400MBのRAMと1.2GBのストレージを回収',
        'Cynapseニューラルリンクメモリ: [[人物]]、[[役割]]、[[イベント]]を双方向バックリンクで接続するグラフベースの知識エンジン',
        'メカナム移動システム: クラブウォーキング、戦術回転、180度「アバウトターン」操作のネイティブサポート',
        '権限とガバナンス: 顔認識＋ニューラルリンクグラフが重要な操作を承認された人員のみに制限',
        'Goブレイン（中央知能）: 音声コマンド、センサー融合、意思決定ツリーを処理するマスターオーケストレーター',
        'Rustビジョンエンジン: Raspberry Pi 5で30fps動作するYOLOベース物体検出＋顔認識',
      ],
      stack: [
        { category: 'コアブレイン', items: 'Go 1.22+ — マスターオーケストレーター、HTTP API、音声コマンドエンジン' },
        { category: 'ビジョン', items: 'Rust — YOLO物体検出、顔認識、30fps処理' },
        { category: 'AI推論', items: 'LeafcutterLLM + Qwen3.6-27B — 270億パラメータのマルチモーダル推論' },
        { category: 'メモリ', items: 'Cynapse DENDRITE — SQLite FTS5グラフメモリ、wiki-link接続' },
        { category: '音声', items: 'Starling STT/TTS — オフライン音声認識と合成' },
        { category: 'ハードウェア', items: 'Raspberry Pi 5 (8GB)、I2Cモーターコントローラー、メカナムホイール' },
        { category: 'コンテナ', items: 'Podman + Docker — ロボットブレインのプロダクションコンテナビルド' },
        { category: 'テスト', items: '21/21ハードウェアテスト、自動CI/CD、ヘルスチェックエンドポイント。すべてのリポジトリで100以上のテスト' },
      ],
      realWorld: [
        '荒野での捜索救助: 音声コマンド付きウェイポイントによるGPS不可環境での自律航行',
        'セキュリティパトロール: リアルタイム脅威検出と警報放送を備えた顔認証操作',
        '高齢者ケアコンパニオン: 投薬リマインダーと緊急対応を備えた音声インタラクティブコンパニオン',
        '教育プラットフォーム: ロボティクス、AI、システムエンジニアリング学生向けの教育ツール',
        '災害対応: 自律意思決定を備えた通信遮断ゾーンでのオフライン操作',
      ],
      features: [
        '7秒コマンドウィンドウでの音声制御航行',
        'マルチユーザー認証のためのリアルタイム顔認識',
        '人物とイベントの関係を学習するグラフベースメモリ',
        '音声コマンドによる新リーダー登録が可能な適応型権限システム',
        'YOLOビジョン処理による自律障害物回避',
        'オフライン操作 — クラウド依存ゼロ',
        'システムバイタル付きヘルスモニタリングダッシュボード',
        'systemd自動起動によるプラグ＆プレイAI',
      ],
      githubUrl: 'https://github.com/Alartist40/the-pathfinder-eye',
    },
  },
  paraclea: {
    en: {
      architecture: [
        'Pure Rust AI Companion & Librarian Architecture: Built entirely in pure Rust for blazing fast offline text search, multi-translation verse comparison, and intelligent recall',
        'Personalized Librarian AI & SOUL System: Managed by a tiny, adaptive local AI acting as a dedicated librarian with customizable personality profiles (SOUL.md, IDENTITY, TOOLS) that tune to individual communication styles',
        'Dendrite v2 Knowledge Graph Memory: SQLite WAL-backed graph memory tracking user study sessions, cross-domain insights, and personal notes with dynamic associative linking',
        'Massive 219-Bible Multi-Language Database: 219 formatted translations across 30 languages (covering all 66 canonical books) with 340,000 scripture cross-references (TSK) and instant verse alignment',
        '211-Chapter Multi-Category Library: Ingested full-text collections across Spiritual Literature (Ellen G. White, 174 chapters), Wilderness Survival (FM 21-76, 32 chapters), Emergency Medical Care (3 chapters), and Psychology (2 chapters)',
        'Off-Grid Reticulum Mesh Communications: Integrated LoRa / Reticulum mesh networking for decentralized peer-to-peer messaging and library sync in emergency or communication-blackout environments',
        'Dual Interface Harness: Native lightweight terminal REPL (paraclea) and dedicated Desktop Web Application GUI (paraclea-gui)',
      ],
      stack: [
        { category: 'Core & Engine', items: 'Pure Rust 1.75+ — zero external runtime dependencies, lightweight memory footprint' },
        { category: 'AI Persona & SOUL', items: 'SOUL.md / IDENTITY engine — adaptive librarian personality and customized tone' },
        { category: 'Graph Memory', items: 'Dendrite v2 — SQLite WAL-backed graph memory with associative study pattern indexing' },
        { category: 'Scripture Treasury', items: '219 Bible versions across 30 languages, 340,000 cross-references (TSK), 66 canonical books' },
        { category: 'Offline Library', items: '211 multi-chapter JSON catalog — Spiritual, Wilderness Survival, Emergency First Aid, Wellness' },
        { category: 'Off-Grid Mesh', items: 'Reticulum LoRa mesh networking stack — peer-to-peer encrypted messaging' },
        { category: 'Inference & Voice', items: 'Ollama / Ministral-3B / Qwen3.5 LLM integration + Pocket TTS speech synthesis' },
        { category: 'Interfaces', items: 'Terminal REPL CLI (paraclea) + Desktop Web GUI (paraclea-gui) + Qdrant Vector RAG' },
      ],
      realWorld: [
        'Intelligent Personal Librarian & Tutor: Instant lookup, conceptual synthesis, and conversational study across thousands of pages of historical and spiritual literature',
        'Disaster Relief & Wilderness Survival Guide: Instant offline recall of survival manuals, trauma first aid, water purification, and edible plant identification with zero internet',
        'Off-Grid Emergency Mesh Hub: Decentralized communication and knowledge distribution across LoRa radio mesh during power or telecom failures',
        'Cross-Linguistic Comparative Study: Side-by-side linguistic analysis across 30 languages including Hebrew, Greek, English, Spanish, Swahili, and Hindi',
        'Air-Gapped Private Companion: 100% local personal knowledge keeper that preserves private study notes without cloud telemetry',
      ],
      features: [
        'Pure Rust offline AI companion and intelligent librarian engine',
        'Adaptive AI librarian with customizable personality and interaction styles (SOUL.md)',
        'Dendrite v2 SQLite WAL-backed associative knowledge graph memory',
        '219 formatted Bible translations spanning 30 languages (all 66 books)',
        '340,000 scripture cross-references for instant comparative study',
        '211-chapter offline library across Spiritual, Survival, Medical, and Wellness manuals',
        'Reticulum LoRa mesh networking for decentralized off-grid communication',
        'Dual interface: Terminal CLI REPL (paraclea) & Desktop Web GUI (paraclea-gui)',
        'Integrated Pocket TTS voice synthesis and Qdrant vector RAG engine',
        'Zero cloud dependency — runs 100% locally on standard CPUs',
        'Single-line automated installer (curl -fsSL ... | bash)',
        'MIT Open Source License',
      ],
      githubUrl: 'https://github.com/Alartist40/paraclea.git',
    },
    jp: {
      architecture: [
        '純粋Rust製AIコンパニオン＆司書アーキテクチャ: 完全な純粋Rustにより構築され、超高速なオフライン文書検索、多言語訳対比、インテリジェント想起を実現',
        'パーソナライズ型AI司書 ＆ SOULシステム: 小型かつ適応力の高いローカルAIが専属司書として機能。SOUL.mdやIDENTITYにより性格や対話スタイルを自由にカスタマイズ可能',
        'Dendrite v2知識グラフメモリ: SQLite WALバックエンドによりユーザーの学習履歴、分野横断の知見、メモを動的連想リンクで記録',
        '30言語219版の大規模聖書データベース: 30言語に及ぶ219種類の聖書訳（全66巻を網羅）と34万件の相互参照（TSK）を内蔵し、瞬時に節対比を表示',
        '211章に及ぶ多分野オフラインライブラリ: 精神・霊性文献（Ellen G. White、174章）、野外サバイバル（FM 21-76、32章）、救急医療・トラウマ（3章）、心理学（2章）の全文を収録',
        'オフグリッドReticulumメッシュ通信: LoRaおよびReticulumメッシュプロトコルを統合し、通信遮断や災害時にもP2P暗号化メッセージングと知識共有が可能',
        'デュアルインターフェース構成: ネイティブの軽量ターミナルREPL（paraclea）とデスクトップWebアプリケーションGUI（paraclea-gui）の両方を提供',
      ],
      stack: [
        { category: 'コア ＆ エンジン', items: '純粋Rust 1.75+ — 外部ランタイム依存ゼロ、超軽量メモリフットプリント' },
        { category: 'AIペルソナ ＆ SOUL', items: 'SOUL.md / IDENTITYエンジン — 適応型AI司書の性格・対話トーン調整' },
        { category: 'グラフメモリ', items: 'Dendrite v2 — SQLite WALバックエンドによる連想型学習パターンインデックス' },
        { category: '聖書宝典', items: '30言語219訳、340,000件の聖書相互参照（TSK）、聖書全66巻を完全収録' },
        { category: 'オフラインライブラリ', items: '211章のJSONカタログ — 霊性、野外サバイバル、戦場救急医療、ウェルネス' },
        { category: 'オフグリッドメッシュ', items: 'Reticulum LoRaメッシュネットワークスタック — P2P暗号化通信' },
        { category: '推論 ＆ 音声', items: 'Ollama / Ministral-3B / Qwen3.5 LLM統合 ＋ Pocket TTS音声合成' },
        { category: 'インターフェース', items: 'ターミナルREPL CLI (paraclea) ＋ デスクトップWeb GUI (paraclea-gui) ＋ Qdrant RAG' },
      ],
      realWorld: [
        '知的パーソナル司書 ＆ 学習指導: 数千ページに及ぶ歴史書・古典・専門書を瞬時に横断検索し、対話形式で概念を整理・要約',
        '災害対応 ＆ 野外サバイバルガイド: 通信遮断時でもサバイバル術、応急処置、水源確保、薬用植物の判別法を即時検索',
        'オフグリッド非常用メッシュハブ: 停電や通信インフラ途絶時にもLoRa無線メッシュを介して分散型通信と知識を共有',
        '多言語横断比較研究: ヘブライ語、ギリシャ語、英語、スペイン語、スワヒリ語、ヒンディー語など30言語の原典・訳文を並列比較',
        'エアギャップ完全秘匿コンパニオン: クラウドへのデータ送信ゼロで、個人の思考や学習メモを完全にプライベートな状態で保管',
      ],
      features: [
        '純粋Rustによる完全オフラインAIコンパニオン兼インテリジェント司書エンジン',
        '個性と対話スタイルをカスタマイズ可能な適応型AI司書（SOUL.md）',
        'Dendrite v2 SQLite WALバックエンド連想型知識グラフメモリ',
        '30言語219版の聖書データベース（全66巻を網羅）',
        '即時対比が可能な340,000件の聖書相互参照データ',
        '211章に及ぶ霊性・サバイバル・救急医療・ウェルネスのオフラインライブラリ',
        '非常時通信を可能にするReticulum LoRaメッシュネットワーク統合',
        'ターミナルCLI（paraclea）とデスクトップWeb GUI（paraclea-gui）のデュアル環境',
        'Pocket TTS音声合成およびQdrantベクターRAGエンジンの統合',
        '完全ローカル実行 — 一般的なCPU上でクラウド通信なしで軽快に動作',
        '1行コマンドによる自動インストーラー（curl -fsSL ... | bash）',
        'MITオープンソースライセンス',
      ],
      githubUrl: 'https://github.com/Alartist40/paraclea.git',
    },
  },
  mazzaroth: {
    en: {
      architecture: [
        '100% Pure Rust Multi-Engine Vault: Single static binary engineered for ultra-low resource single-board computers (Raspberry Pi, Orange Pi) with zero external runtime dependencies',
        'Sub-Millisecond BM25 Retrieval Engine: Inverted index and lexical scoring running over thousands of historical, medical, and survival source documents without network access',
        '1,105-Node Interactive 3D Knowledge Graph: Spatial rendering of cross-disciplinary concepts, historical events, and references with dynamic orbit controls',
        'Source-Verified Citation Pipeline: Built-in document integrity verification ensuring all retrieved excerpts map back to verified primary texts',
        '6-Pillar Modular Workspace Suite (Nebula, Astrolabe, Vesper, Spectra, Solstice, Nova): Re-architected in Rust (Axum + SQLite FTS5) + TypeScript/React with 4 universal themes (Cream/Night/Terracotta/Amethyst), calibrated drafting rulers, EN/JP i18n, Cmd+K global search, and procedural WebAudio SFX',
        'Spectra Live SQLite/Python Notebook & 19 Immersion Features: Read-only live SQLite SQL + Python reactive workstation with ELI10 chart narrator, Star-Hopping laser guide, Eclipse/Moon lab, 3D Sanctuary walkthrough, Knot-Tying animator, Memory Echo, Mastery Seal Book, and Nova 3D .OBJ/.PNG studio',
        'Cross-Platform Releases, SHA-256 Updater & Zero-Ollama llama.cpp: GitHub Actions AppImage (x86_64/aarch64) & Windows .exe builds, ArtCraft-style SHA-256 manifest.json updater, and auto-launched local llama-server (:8081)',
        'Lightweight Memory Footprint: Runs comfortably within 256MB of RAM while indexing extensive multi-gigabyte text repositories',
      ],
      stack: [
        { category: 'Core Engine', items: 'Rust 1.86+ — Fearless concurrency, memory-mapped I/O, zero-copy deserialization' },
        { category: 'Search & Indexing', items: 'Embedded BM25 inverted index + SQLite full-text search' },
        { category: '3D Visualization', items: 'Interactive 3D graph renderer mapping 1,105 concepts and neural associative links' },
        { category: 'Offline Datasets', items: '62 countries cartographic data, historical texts, multi-domain reference libraries' },
        { category: 'Hardware Target', items: 'Raspberry Pi 4/5, Orange Pi, Rockchip SBCs, standard x86_64 Linux workstations' },
        { category: 'Deployment', items: 'Zero-dependency standalone binary, automated systemd service configuration' },
      ],
      realWorld: [
        'Air-Gapped Academic & Historical Research: Fast, reliable information retrieval in deep research environments without internet connectivity',
        'Disaster Preparedness Knowledge Node: Portable reference appliance containing survival, medical, and geographic data on low-power battery hardware',
        'Field Missions & Humanitarian Operations: Complete offline library and cartography for remote teams operating in infrastructure-denied regions',
        'Privacy-Guaranteed Study Station: Completely confidential note-taking, semantic linking, and source verification with zero telemetry',
      ],
      features: [
        'Pure Rust 100% offline digital library and knowledge vault',
        'Sub-millisecond BM25 lexical full-text search across large text corpora',
        'Interactive 1,105-node 3D knowledge graph visualizer',
        'Offline map and geographic data for 62 nations',
        'Strict source-verified quotation and citation tracking',
        'Low-memory execution under 256MB RAM on Raspberry Pi and ARM SBCs',
        'Stand-alone binary with automated service management',
        'MIT Open Source License',
      ],
      githubUrl: 'https://github.com/Alartist40/mazzaroth-harness.git',
    },
    jp: {
      architecture: [
        '100%純粋Rust製マルチエンジン保管庫: シングルボードコンピュータ（Raspberry Pi、Orange Pi等）向けに極限まで最適化された、外部依存ゼロの単一静的バイナリ',
        'サブミリ秒BM25検索エンジン: ネットワーク接続なしで数千の歴史・医療・サバイバル原典ドキュメントを横断する転置インデックスとBM25語彙スコアリング',
        '1,105ノードの対話型3D知識グラフ: 分野横断の概念、歴史的出来事、相互参照を立体空間上にリアルタイムマッピング',
        '出典完全追跡パイプライン: 検索・引用されたすべての抜粋が一次資料の正確な節や章に紐づく厳格な整合性検証機構',
        '6本柱モジュラーワークスペース（Nebula / Astrolabe / Vesper / Spectra / Solstice / Nova）: Rust（Axum＋SQLite FTS5）＋TypeScript/Reactで全面刷新。4種共通テーマ（Cream/Night/Terracotta/Amethyst）、製図ルーラー、日英i18n、⌘K横断検索、プロシージャルWebAudio効果音を統合',
        'SpectraライブSQL/Pythonノート ＆ 19種の没入学習機能: 読み取り専用SQLite SQL＆Pythonリアクティブノート（ELI10解説）、Star-Hopping誘導、日食・月食ラボ、3D聖所ウォークスルー、ロープ結びアニメーター、Memory Echo、習得スタンプ帳、Nova 3D .OBJ/.PNG出力を搭載',
        'クロスプラットフォーム配布・SHA-256自動更新・内蔵llama.cpp: Linux x86_64/aarch64 AppImage＆Windows .exe自動ビルド、manifest.jsonによるSHA-256検証付き更新、ローカルllama-server（:8081）自動起動を実現',
        '超軽量省メモリ設計: 数ギガバイト規模のテキストリポジトリをインデックス化しながら、256MB以下のRAMで安定動作',
      ],
      stack: [
        { category: 'コアエンジン', items: 'Rust 1.86+ — 並行処理保証、メモリマップI/O、ゼロコピーデシリアライズ' },
        { category: '検索 ＆ インデックス', items: '組み込みBM25転置インデックス ＋ SQLite全文検索' },
        { category: '3D可視化', items: '1,105概念と神経型連想リンクを立体描画するインタラクティブ3Dレンダラー' },
        { category: 'オフラインデータ', items: '62カ国の地図地理データ、歴史的原典、多分野レファレンスライブラリ' },
        { category: '対象ハードウェア', items: 'Raspberry Pi 4/5、Orange Pi、Rockchip SBC、x86_64 Linuxワークステーション' },
        { category: 'デプロイ', items: '依存関係ゼロのスタンドアロン静的バイナリ、systemd自動サービス構成' },
      ],
      realWorld: [
        '通信遮断環境での学術・歴史探求: インターネットが利用できない極地やエアギャップ環境でも確実・高速な文献探索を実現',
        '防災・災害対策ナレッジノード: 低消費電力のバッテリー駆動ハードウェア上でサバイバル・医療・地理情報を即座に参照可能',
        '国際人道支援・現地調査ミッション: 通信インフラが未整備の遠隔地で活動する多国籍チームへ完全オフラインの知識と地図を提供',
        '完全なプライバシーが保護された思索環境: テレメトリ送信ゼロで、個人のノート作成や連想リンク形成を安全に保護',
      ],
      features: [
        '純粋Rustによる完全オフライン対応のデジタル知識金庫',
        '大規模テキスト群を横断するサブミリ秒のBM25語彙検索',
        '1,105ノードの対話型3D知識グラフビジュアライザ',
        '62カ国のオフライン地図および地理データ内蔵',
        '原典・一次資料の厳格な出典追跡と検証機能',
        'Raspberry Pi上で256MB未満のRAMで動作する超省メモリ実行',
        '自動サービス管理を備えたスタンドアロンバイナリ',
        'MITオープンソースライセンス',
      ],
      githubUrl: 'https://github.com/Alartist40/mazzaroth-harness.git',
    },
  },
  hikarigo: {
    en: {
      architecture: [
        'Clean Go Micro-Service Architecture: High-concurrency backend written in Go, compiling to a tiny single executable with zero external server dependencies',
        'Privacy-First Local Storage Engine: Zero analytics, zero third-party telemetry, and local-first SQLite persistence storing spaced-repetition study history on the user\'s device',
        'SuperMemo SM-2 Spaced Repetition Algorithm: Mathematically optimized review scheduling that adapts to user recall speed and cognitive difficulty',
        'Minimalist Hypermedia Frontend: Semantic HTML5 and responsive modern CSS providing instant page loads with sub-10ms response times without heavy client JavaScript frameworks',
        'Modular Vocabulary & Grammar Ingestion: Fast JSON import/export pipelines supporting custom decks for Japanese (JLPT N5-N1), Spanish, and multilingual terminology',
      ],
      stack: [
        { category: 'Backend Core', items: 'Go 1.22+ — Standard library HTTP, high-concurrency goroutines, static binary build' },
        { category: 'Database', items: 'SQLite — Local WAL mode database for user progress, review intervals, and cards' },
        { category: 'Algorithm', items: 'SuperMemo SM-2 Spaced Repetition System (SRS) with adaptive ease factor calculation' },
        { category: 'Frontend', items: 'Modern Semantic HTML5, CSS3 variables, responsive vanilla JavaScript' },
        { category: 'Data Formats', items: 'JSON / CSV deck import and export, UTF-8 multilingual text processing' },
        { category: 'Deployment', items: 'Single executable, Docker container build, lightweight cross-platform Linux & macOS binary' },
      ],
      realWorld: [
        'Self-Directed Language Mastery: Accelerating Japanese and Spanish vocabulary retention through privacy-respecting spaced repetition',
        'Distraction-Free Cognitive Study: Clean, ad-free environment that maximizes learning focus without cloud notifications or engagement algorithms',
        'Classroom & Community Language Workshops: Lightweight local server deployable on a local Wi-Fi router for interactive student vocabulary drills',
        'Complete Learning Data Sovereignty: Users maintain 100% ownership of their flashcards and review metrics in a portable open SQLite file',
      ],
      features: [
        'Privacy-first Go web engine with zero external tracking or telemetry',
        'Scientifically proven SM-2 spaced repetition algorithm for optimal memory retention',
        'Sub-10ms response times with minimalist, ultra-fast hypermedia design',
        'Multilingual vocabulary support (Japanese JLPT, Spanish, English, French)',
        'Local-first SQLite storage with simple single-file backup and portability',
        'Zero npm dependencies — instant startup and minimal system resource footprint',
        'Docker containerization for effortless self-hosting on any cloud or home server',
        'MIT Open Source License',
      ],
      githubUrl: 'https://github.com/Alartist40/hikarigo',
    },
    jp: {
      architecture: [
        'クリーンなGoマイクロサービスアーキテクチャ: 高並行処理に優れたGo言語で記述され、外部サーバー依存ゼロの極小単一実行可能バイナリにコンパイル',
        'プライバシー最優先のローカルストレージ: トラッキングやアナリティクスを一切排除し、端末内のローカルSQLiteに学習履歴と分散反復データを完全保存',
        'SuperMemo SM-2 間隔反復記憶アルゴリズム: ユーザーの想起速度や難易度に合わせて復習間隔を動的に最適化する数学的スケジューリング',
        'ミニマリスト・ハイパーメディアUI: セマンティックHTML5とモダンCSSを採用し、重厚なJSフレームワークなしで10ms未満の超高速ページロードを実現',
        'モジュール式単語・文法インジェスチョン: 日本語（JLPT N5〜N1）、スペイン語、多言語専門用語の独自デッキを高速インポート・エクスポート可能',
      ],
      stack: [
        { category: 'バックエンドコア', items: 'Go 1.22+ — 標準ライブラリHTTP、軽量Goroutine並行処理、静的バイナリビルド' },
        { category: 'データベース', items: 'SQLite — 学習進捗、反復間隔、単語カードを管理するローカルWALモードDB' },
        { category: 'アルゴリズム', items: '適応型イーズファクター計算を備えたSuperMemo SM-2分散反復（SRS）' },
        { category: 'フロントエンド', items: 'セマンティックHTML5、CSS3変数、レスポンシブVanilla JavaScript' },
        { category: 'データフォーマット', items: 'JSON / CSVデッキのインポート・エクスポート、UTF-8多言語テキスト処理' },
        { category: 'デプロイ', items: '単一実行バイナリ、Dockerコンテナビルド、Linux ＆ macOSマルチプラットフォーム対応' },
      ],
      realWorld: [
        '自律型語学学習の加速: プライバシーを保護しながら、科学的な間隔反復により日本語・スペイン語単語の長期記憶定着を促進',
        '集中を妨げないミニマル学習環境: 広告やクラウド通知を排除し、純粋な学習と記憶に没頭できるクリーンなインターフェース',
        '地域・教室でのローカル語学ワークショップ: Wi-Fiルーター上のローカルサーバーとして即座に起動し、参加者全員で単語演習を実施可能',
        '学習データの完全な主権: オープンな単一SQLiteファイルとして保存され、自身の学習記録を生涯にわたって完全に所有・移行可能',
      ],
      features: [
        '外部追跡や広告が一切存在しないプライバシー最優先のGo製Webエンジン',
        '記憶定着を最大化する科学的実証済みのSM-2間隔反復アルゴリズム',
        '10ms未満の応答速度を誇るミニマルで軽量なハイパーメディア構成',
        '多言語語彙対応（日本語JLPT、スペイン語、英語、フランス語）',
        '単一ファイルで簡単にバックアップできるローカルファーストSQLiteストレージ',
        'npmパッケージ依存ゼロ — 即座に起動しシステムリソースを浪費しない設計',
        '自宅サーバーや任意のクラウドに手軽に自己ホスト可能なDocker対応',
        'MITオープンソースライセンス',
      ],
      githubUrl: 'https://github.com/Alartist40/hikarigo',
    },
  },
  myelin: {
    en: {
      architecture: [
        'Zero-Dependency Pure Rust Stdlib Tooling: Compiles three standalone binaries (graph-index, rtk-squish, skill-scan) using only rustc with zero Cargo or Python dependencies',
        'Graph-Based Codebase Mapping (graph-index): Builds and queries compact codebase relationship maps so AI coding agents locate symbols without burning context on blind searches',
        'Progressive-Disclosure Skill Router: Keeps base context lean by lazy-loading 6 specialized sub-skills only when triggered by the task',
        'Token Compression & Anti-Slop Enforcement: Integrates rtk-squish, caveman compression, and SlopMonster rules to cut verbose output and keep modules concise (<=100 lines)',
        'Pre-Test Security & Spec Gates: Combines Spec-Driven Development (spec-kit) with skillspector external skill scanning, grim-prompter threat modeling, and strix OWASP Top 10:2025 checks',
      ],
      stack: [
        { category: 'Compiled Tools', items: 'Pure Rust stdlib (rustc only) — graph_index.rs, rtk_squish.rs, skill_scan.rs' },
        { category: 'Token & Output', items: 'graphify, rtk, ponytail (<=100-line modules), caveman compression, SlopMonster anti-slop' },
        { category: 'Engineering & UI', items: 'spec-kit (Specify/Plan/Tasks/Implement), ai-design-skills native-first UI craft' },
        { category: 'AppSec & Gates', items: 'skillspector intake scanner, grim-prompter, strix (OWASP Top 10:2025), MITRE & NIST mappings' },
        { category: 'Execution', items: 'unlazy completion gates, 3-tier hierarchy, wave dispatch templates' },
      ],
      realWorld: [
        'Context-Window Preservation in Large Repos: Prevents AI agents from exhausting context budgets during multi-file refactors',
        'Pre-Install Skill & MCP Auditing: Scans third-party agent skills and MCP definitions before granting execution access',
        'Consistent Production Code Quality: Enforces spec-first planning, compact modules, and zero-slop documentation across coding harnesses',
      ],
      features: [
        'Pure stdlib Rust binaries (graph-index, rtk-squish, skill-scan) built via ./build.sh',
        'Progressive-disclosure SKILL.md router with 6 on-demand modules',
        'Automated codebase graph indexing and symbol mapping',
        'Token-squishing output filter and anti-slop prose/UI rules',
        'Built-in external skill security scanner and OWASP Top 10:2025 review gates',
      ],
      githubUrl: 'https://github.com/Alartist40',
    },
    jp: {
      architecture: [
        'ゼロ依存の純粋Rust標準ライブラリツール群: CargoもPythonも使わずrustcのみで3つの静的バイナリ（graph-index、rtk-squish、skill-scan）をコンパイル',
        'グラフベース・コードベース地図化（graph-index）: コード構造と依存関係のインデックスを構築し、AIエージェントが迷わず最小トークンで目的箇所を特定可能に設計',
        'プログレッシブ・ディスクロージャー型ルーター: 6つの専門スキルモジュールを必要時のみ遅延ロードし、モデルのコンテキスト消費を極小化',
        'トークン圧縮 ＆ 反スロップ規約: rtk-squish、caveman圧縮、SlopMonsterルールにより冗長な出力とAI特有の「スロップ」を排除',
        'テスト前セキュリティ ＆ 仕様駆動ゲート: spec-kitによる4段階開発に加え、skillspector外部スキル検査・脅威モデリング・OWASP Top 10:2025レビューを統合',
      ],
      stack: [
        { category: 'コンパイルツール', items: '純粋Rust標準ライブラリ（rustcのみ）— graph_index.rs, rtk_squish.rs, skill_scan.rs' },
        { category: 'トークン最適化', items: 'graphify, rtk, ponytail（100行以下規約）, caveman圧縮, SlopMonster' },
        { category: '開発 ＆ UI設計', items: 'spec-kit（仕様駆動4段階）, ai-design-skills' },
        { category: 'セキュリティ', items: 'skillspector検査, grim-prompter脅威分析, strix（OWASP Top 10:2025）, MITRE/NIST対応' },
        { category: 'ハーネス制御', items: 'unlazy完了ゲート、3層エージェント階層、Waveディスパッチテンプレート' },
      ],
      realWorld: [
        '大規模リポジトリでのコンテキスト節約: 複数ファイル改修時のトークン浪費と迷走を大幅に削減',
        '外部スキル・MCP導入前の自動監査: サードパーティ製スキルやMCPを安全なスキャン後に導入',
        '均一なコード品質維持: 仕様先行計画と簡潔なモジュール設計をハーネス全体で強制',
      ],
      features: [
        'rustcのみでビルド可能な静的バイナリ3種（graph-index / rtk-squish / skill-scan）',
        '6つの専門スキルをオンデマンド起動する段階的開示ルーター',
        'コードベース構造のグラフ索引化と高速マッピング',
        'コマンド出力・応答のトークン圧縮とアンチスロップ制御',
        '外部スキル静的スキャンとOWASP Top 10:2025セキュリティゲート',
      ],
      githubUrl: 'https://github.com/Alartist40',
    },
  },
  vision: {
    en: {
      architecture: [
        '100% Offline Air-Gapped Bundle: All JavaScript, WASM runtimes, MediaPipe face/hand landmarker neural models, Three.js loaders, and fonts vendored locally with zero CDN calls',
        'Immersive X-Ray Mirror Mode (xray.html): Real-time webcam hand & face tracking driving a live holographic skeletal/anatomical X-Ray overlay with procedural spatial audio',
        'Thermal Stress Shader & Depth Slicer: Interactive multi-planar cross-section slicer and thermal pressure overlay for anatomical and engineering inspection',
        'Contactless rPPG Heart Rate Vitals: Extracts real-time physiological pulse telemetry from facial landmarks alongside exportable holographic medical dossiers',
      ],
      stack: [
        { category: '3D & Shaders', items: 'Three.js (GLTF/STL loaders), custom thermal stress & X-Ray occlusion shaders' },
        { category: 'Vision & Neural', items: 'MediaPipe Tasks Vision (WASM, hand_landmarker.task, face_landmarker.task)' },
        { category: 'Telemetry & Audio', items: 'Contactless facial rPPG vitals estimation, Web Audio API 3D spatial sonification' },
        { category: 'Deployment', items: '100% air-gapped local vendor bundle, zero external network dependencies' },
      ],
      realWorld: [
        'Interactive Medical & STEM Education: Hands-free touchless X-Ray exploration of 3D anatomical structures',
        'Air-Gapped Clinical & Field Demos: Runs reliably in clinics or classrooms with zero internet connectivity',
        'Touchless CAD & Sterile Inspection: Gesture-driven 3D cross-section slicing without touching peripherals',
      ],
      features: [
        'Live interactive X-Ray Mirror mode with hand/face tracking',
        '100% offline air-gapped vendored WASM & neural models',
        'Multi-planar cross-section depth slicer & thermal stress shader',
        'Contactless facial rPPG heart rate vitals & 3D spatial audio',
        'One-click holographic medical dossier PNG export',
      ],
      githubUrl: 'https://github.com/Alartist40',
    },
    jp: {
      architecture: [
        '100%オフライン・エアギャップ構成: すべてのJS、WASM、MediaPipe顔/手ランドマークモデル、Three.jsローダー、フォントをローカル同梱し外部通信ゼロで稼働',
        '没入型X-Rayミラーモード（xray.html）: Webカメラによるリアルタイム手・顔トラッキングと連動したホログラフィックX線オーバーレイ＆プロシージャル音響',
        'サーマルストレスシェーダー ＆ 多断面デプススライサー: 解剖モデルや3Dデータの内部構造を直感的に検査できる断面スライス・熱圧力可視化',
        '非接触rPPG心拍計測 ＆ ドシエ出力: 顔ランドマークからのリアルタイム生体バイタル推定とホログラフィック診断書PNGエクスポート機能',
      ],
      stack: [
        { category: '3D ＆ シェーダー', items: 'Three.js（GLTF/STLローダー）、サーマルストレス・X-Ray深度遮蔽シェーダー' },
        { category: 'ビジョン推論', items: 'MediaPipe Tasks Vision（WASM、hand_landmarker / face_landmarkerローカル実行）' },
        { category: '生体計測 ＆ 音響', items: '非接触顔面rPPG心拍推定、Web Audio API 3D空間ソニフィケーション' },
        { category: 'デプロイ', items: '外部CDN依存ゼロの完全ローカルベンダー構成（エアギャップ環境対応）' },
      ],
      realWorld: [
        '没入型医療・STEM教育: タッチレス操作で3D人体構造をX線透視しながら直感的に学習',
        'オフライン医療・現場デモ: インターネット接続のない診療所や教室でも確実に動作',
        '非接触3D検査インターフェース: ジェスチャー操作による衛生的な3D断面スライス表示',
      ],
      features: [
        '手・顔トラッキング連動のライブX-Rayミラーモード',
        'WASM・ニューラルモデル完全ローカル同梱のエアギャップ動作',
        '多断面デプススライサー ＆ サーマルストレス可視化',
        '非接触rPPG心拍バイタル計測 ＆ 3D空間音響フィードバック',
        'ホログラフィック診断書PNGワンクリック出力',
      ],
      githubUrl: 'https://github.com/Alartist40',
    },
  },
  nephron: {
    en: {
      architecture: [
        '3D MindCorpus Kinetic Brain & Declarative A2UI Studio (nephron-app): Interactive 1,500-star batched-mesh 3D cortical brain with cognitive lobe illumination, synaptic memory hubs, declarative A2UI dashboard renderer, HabitRPG Studio, and Ctrl+K command palette',
        'Floating Animated Desktop Pets (nephron-pets): Independent always-on-top transparent companions (Cat, Chiba Dog, Sheep) synced to the active Cynapse/Ollama backend & model with voice lip-sync frames, staying active even when minimized',
        'Desktop-Wide CUA Swarm & Privacy-First Screen Vision (nephron-swarm): Always-on-top click-through overlay with spring-interpolated subagent cursors, multi-step CUA workflows (flow), and Ctrl+Shift+S local Screen Vision that deletes temp captures immediately',
        'Perplexica-Style Web Search & Native Offline Voice (nephron-bridge, nephron-voice): SearXNG/DuckDuckGo full-page web research with one-click pin to Dendrite, zero-Python whisper.cpp STT + Auto-VAD barge-in + pocket-tts multi-voice playback',
        'Full-Stage Pure-Rust Parametric CAD (nephron-cad): Interactive 3D STL orbit viewport with SDF boolean CSG, live W/D/H + Explode sliders, webcam hand-gesture control, print estimator, and 17/17 workspace tests passing with zero clippy warnings',
      ],
      stack: [
        { category: 'Workspace & GUI', items: 'Pure Rust multi-crate GUI workspace (nephron-app, bridge, voice, pets, swarm, cad) — 17/17 tests passing, 0 clippy warnings' },
        { category: 'AI & Research', items: 'Cynapse (:38265) + Ollama (:11434) dual backends, Perplexica-style SearXNG/DuckDuckGo full-page search, Dendrite memory' },
        { category: 'Voice & Speech', items: 'Native zero-Python whisper.cpp (ggml-tiny.en.bin), ALSA 16kHz Auto-VAD, kyutai-labs/pocket-tts multi-voice sidecar' },
        { category: 'Agents & CAD', items: 'Click-through CUA swarm cursor overlay, animated PNG desktop pets, pure-Rust SDF CSG STL generator & webcam hand gestures' },
      ],
      realWorld: [
        'Experimental Personal AI OS Case Study: Explores how a local-first AI agent can grow over time with visible memory, voice, web research, and swarm delegation on ARM64 SBCs (Orange Pi 6 Plus) and desktops',
        'Embodied Companion UX: Combines draggable always-on-top desktop pets and kinetic 3D brain feedback to make local AI state immediately legible',
        'Unified Local Productivity Suite: Brings web search, screen vision, parametric 3D CAD prototyping, and Pomodoro/HabitRPG workflows into one privacy-first desktop app',
      ],
      features: [
        '1,500-star 3D MindCorpus Kinetic Brain + declarative A2UI dashboard renderer',
        'Draggable always-on-top Desktop Pets (Cat, Chiba Dog, Sheep) with voice lip-sync',
        'Desktop-wide CUA Swarm Cursors & privacy-first local Screen Vision',
        'Perplexica-style live web search with one-click Dendrite memory pinning',
        'Offline native whisper.cpp STT + Auto-VAD + pocket-tts voice synthesis',
        'Pure-Rust SDF CSG parametric 3D CAD with webcam hand gestures & STL export',
        '17/17 Rust workspace tests passing with zero clippy warnings',
      ],
      githubUrl: 'https://github.com/Alartist40/nephron.git',
    },
    jp: {
      architecture: [
        '3D MindCorpusブレイン ＆ 宣言的A2UI Studio（nephron-app）: 1,500個のバッチメッシュ星群による3D大脳皮質可視化、認知葉ライティング、シナプス記憶ハブ、宣言的A2UIダッシュボード描画、HabitRPG Studio、Ctrl+Kパレットを統合',
        '常駐アニメーション・デスクトップペット（nephron-pets）: 最前面透過ウィンドウで動作するCat/Chiba Dog/Sheepコンパニオン。Cynapse/Ollamaモデル状態や音声リップシンクと連動し、最小化後も常駐稼働',
        'デスクトップ横断CUAスウォーム ＆ ローカルScreen Vision（nephron-swarm）: バネ補間サブエージェントカーソルによるマルチステップCUA自動化と、エンコード直後に一時画像を破棄するプライバシー保護Screen Vision',
        'Perplexica型ウェブ検索 ＆ 完全オフライン音声（nephron-bridge / voice）: SearXNG/DuckDuckGo全文記事取得＋Dendriteピン留め、Python不要のネイティブwhisper.cpp STT＋Auto-VAD＋pocket-tts音声合成',
        '純粋RustパラメトリックCAD（nephron-cad）: SDFブーリアンCSGによる3D STL生成、W/D/H・分解スライダー、Webカメラハンドジェスチャー操作、造形見積りを備え、17/17テスト合格・Clippy警告ゼロを実証',
      ],
      stack: [
        { category: 'ワークスペース', items: '純粋RustマルチクレートGUI（nephron-app / bridge / voice / pets / swarm / cad）— 17/17テスト合格・警告ゼロ' },
        { category: 'AI ＆ 検索', items: 'Cynapse（:38265）＋Ollama（:11434）デュアル接続、Perplexica型SearXNG/DuckDuckGo全文検索、Dendrite記憶' },
        { category: '音声パイプライン', items: 'ネイティブwhisper.cpp（ゼロPython）、ALSA 16kHz Auto-VAD、pocket-ttsマルチボイス音声合成' },
        { category: 'スウォーム ＆ CAD', items: '透過CUAスウォームカーソル、透過デスクトップペット、純粋Rust SDF CSG 3D CAD＋ハンドジェスチャー' },
      ],
      realWorld: [
        '次世代ローカルAI OS実験ケーススタディ: ARM64 SBC（Orange Pi 6 Plus）およびデスクトップ上で、記憶・音声・Web検索・スウォーム協調を備え「成長する個人AI」を検証',
        '身体性のあるコンパニオンUX: ドラッグ可能なデスクトップペットと3Dブレイン可視化により、ローカルAIの思考・稼働状態を直感的に表現',
        '統合ローカル制作環境: Webリサーチ、画面認識、3DパラメトリックCAD、HabitRPG・ポモドーロ管理を完全ローカル単一環境へ集約',
      ],
      features: [
        '1,500星群の3D MindCorpusブレイン ＋ 宣言的A2UIダッシュボード描画',
        '音声リップシンク連動の常駐デスクトップペット（Cat / Chiba Dog / Sheep）',
        'デスクトップ横断CUAスウォームカーソル ＋ プライバシー保護Screen Vision',
        'Perplexica型ライブWeb検索 ＋ Dendriteメモリへのワンクリック固定',
        'オフラインwhisper.cpp音声認識 ＋ Auto-VAD ＋ pocket-tts音声合成',
        '純粋Rust SDF CSGパラメトリック3D CAD（Webカメラジェスチャー＆STL出力）',
        'Rustワークスペース17/17テスト合格・Clippy警告ゼロ',
      ],
      githubUrl: 'https://github.com/Alartist40/nephron.git',
    },
  },
}
