(function () {
  const SUPPORTED = ["en", "zh-Hans", "zh-Hant", "ja", "ko", "de", "fr", "es-MX"];
  const STORAGE_KEY = "ps_lang";

  const I18N = {
    en: {
      "nav.features": "Features",
      "nav.platforms": "Platforms",
      "nav.safety": "Safety",
      "nav.pricing": "Pricing",
      "nav.help": "Help",
      "nav.privacy": "Privacy",
      "hero.eyebrow": "Spatial & Motion Blade Action",
      "hero.title": "Turn your iPhone into a blade across every Apple screen.",
      "hero.lead": "Swing through 6 global warrior realms on Apple Vision Pro, Mac, and Apple TV—paired over 100Hz local UDP with your iPhone as a haptic motion hilt. Zero ads, zero subscriptions, play safe.",
      "hero.cta_try": "Try the Browser Slice Demo",
      "hero.cta_help": "Setup & Safety Guide",
      "hero.trust1": "Free Trial (Stages 1–2)",
      "hero.trust2": "One-Time Unlock · Family Sharing",
      "hero.trust3": "100% On-Device Sensors",
      "demo.title": "Interactive Blade Sandbox",
      "demo.score": "Score",
      "demo.combo": "Combo",
      "demo.hint": "Swipe or drag across fruits to slice →",
      "plat.eyebrow": "One Universal Purchase · Four Native Experiences",
      "plat.title": "Built natively for every Apple device you own",
      "plat.sub": "Adaptive Light and Dark Mode across every screen, real-time Bonjour pairing, and seamless handoff between couch play and spatial sanctuary.",
      "plat.tab_vision": "Vision Pro",
      "plat.tab_mac": "Mac",
      "plat.tab_tv": "Apple TV",
      "plat.tab_ios": "iPhone Hilt",
      "plat.vision_title": "Windowless 360° Spatial Sanctuary",
      "plat.vision_desc": "Auto-enters a borderless 3D realm with Digital Crown progressive immersion, optional Mixed-Reality Wall Portal, hand tracking, and passthrough safety guardian.",
      "plat.mac_title": "Crisp Native 3D Desktop Dojo",
      "plat.mac_desc": "Full-bleed RealityKit viewport with mouse/trackpad drag-slashing, keyboard dodges (A/D/S), Esc dojo menu, and adaptive Light & Dark translucent UI.",
      "plat.tv_title": "Living-Room 4K Party Console",
      "plat.tv_desc": "Play solo with Siri Remote or gamepads, or pair two iPhones for Couch Co-op and 60s Versus duels. Push 1080×1350 share posters straight to iPhone.",
      "plat.ios_title": "100Hz Physical Motion Hilt",
      "plat.ios_desc": "CoreMotion gyroscope streaming, lightsaber ignition animation, multi-material Core Haptics, Left/Right hand mirrored thumb-arc deck, and 1.5s hold anti-misstouch guards.",
      "feat.eyebrow": "Designed With Craft",
      "feat.title": "Precision swordplay meets honest indie software",
      "feat.sub": "Every system—from swept-blade physics to local audio synthesis—runs locally with zero tracking SDKs.",
      "feat.f1_t": "6 Global Warrior Realms (115→145 BPM)",
      "feat.f1_d": "Journey from Dawn Bamboo Pavilion and Desert Oasis to Aurora Valhalla, Aegean Storm Temple, Obsidian Volcano, and Celestial Cloud Shrine—each with unique architecture, music scale, and chapter Boss.",
      "feat.f2_t": "5-Tier Evolving Weapon Forge",
      "feat.f2_d": "Unlock distinct 3D blade silhouettes: Bamboo Straight Sword, Damascus Scimitar, Obsidian Greatsword, Aurora Rune Blade, and Thunder Twin-Prong Halberd.",
      "feat.f3_t": "Zero-Latency Local UDP & SharePlay",
      "feat.f3_d": "Instant Bonjour discovery over Wi-Fi connects your iPhone hilt at 100Hz. Play remote co-op or 60s versus with friends via FaceTime SharePlay.",
      "feat.f4_t": "6-Axis Skill Radar & Practice Dojo",
      "feat.f4_d": "Post-run radar charts score Precision, Armor Break, Parry, Footwork, Rhythm, and Focus—plus adaptive invulnerable drills for any weak spot.",
      "feat.f5_t": "Adaptive Light & Dark Mode",
      "feat.f5_d": "Every menu, hilt, and safety sheet seamlessly respects your system appearance day and night with tuned contrast.",
      "safety.eyebrow": "Play Safe First",
      "safety.title": "Clear your space before you swing",
      "safety.sub": "We built physical safety into the pairing gate, 1.5s hold controls, and Vision Pro passthrough guardian.",
      "safety.cta": "Read Full Safety Guide →",
      "safety.s1_t": "2m × 2m Clear Area",
      "safety.s1_d": "Stay clear of TVs, monitors, glass doors, ceiling lights, furniture, pets, and bystanders.",
      "safety.s2_t": "Wrist Strap & Firm Grip",
      "safety.s2_d": "Always use a lanyard on iPhone and swing with light wrist flicks—never hurl your phone toward objects or people.",
      "safety.s3_t": "1.5m+ Two-Player Spacing",
      "safety.s3_d": "In couch co-op or versus mode, keep clear swing lanes so arms, phones, and headsets never collide.",
      "price.eyebrow": "Honest Pricing",
      "price.title": "Try free. Unlock once forever.",
      "price.sub": "No ads, no energy timers, no subscriptions, no dark patterns.",
      "price.free_t": "Free Trial",
      "price.free_p": "$0",
      "price.free_1": "Stages 1 & 2 completely playable",
      "price.free_2": "Practice Dojo & adaptive drills",
      "price.free_3": "iPhone 100Hz Motion Hilt app included",
      "price.full_t": "Full Game Unlock",
      "price.full_p": "$6.99",
      "price.full_1": "All 6 global warrior realms & chapter bosses",
      "price.full_2": "Endless Runner & Game Center leaderboards",
      "price.full_3": "All 5 weapon tiers & Family Sharing across Apple devices",
      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Do I need an Apple Vision Pro to play?",
      "faq.a1": "No! You can play Pulp Samurai standalone on Mac (mouse/keyboard) or Apple TV (Siri Remote/gamepad), and optionally pair any iPhone as a wireless motion hilt.",
      "faq.q2": "Does Pulp Samurai collect personal data or show ads?",
      "faq.a2": "Never. There are zero ads, zero analytics trackers, and zero accounts. Motion, hand tracking, and local Wi-Fi packets stay strictly on your devices.",
      "faq.q3": "What if my phone feels unsafe to swing?",
      "faq.a3": "Always attach a wrist strap, clear 2m × 2m around you, and use gentle wrist flicks. You can also play comfortably with mouse, keyboard, gamepad, or Siri Remote.",
      "footer.note": "Universal Bundle ID: com.luopeike.pulpsamurai · Contact: cameoshell09@gmail.com",
      "help.title": "Help Center & Safety Guide",
      "help.sub": "Everything you need for safe play, iPhone Bonjour pairing, controls across all 4 platforms, and troubleshooting.",
      "privacy.title": "Privacy Policy",
      "privacy.sub": "Effective December 21, 2026 · Zero ads, zero tracking, zero personal data sold or uploaded to developer servers."
    },
    "zh-Hans": {
      "nav.features": "核心特色",
      "nav.platforms": "多平台",
      "nav.safety": "安全守则",
      "nav.pricing": "定价",
      "nav.help": "帮助",
      "nav.privacy": "隐私",
      "hero.eyebrow": "空间与体感光剑动作游戏",
      "hero.title": "把你的 iPhone，变成跨越 Apple 全家桶的体感光剑。",
      "hero.lead": "在 Apple Vision Pro、Mac 与 Apple TV 上纵横全球六大文明武士圣境；通过局域网 100Hz 低延迟 UDP 将 iPhone 化身为带触觉反馈的实体剑柄。零广告、零订阅、安全畅玩。",
      "hero.cta_try": "在浏览器试刀体验",
      "hero.cta_help": "配对与安全指南",
      "hero.trust1": "前 2 关免费畅玩",
      "hero.trust2": "一次买断 · 家人共享",
      "hero.trust3": "传感器数据 100% 本地处理",
      "demo.title": "浏览器交互试刀沙盒",
      "demo.score": "得分",
      "demo.combo": "连击",
      "demo.hint": "滑动鼠标或手指切开水果 →",
      "plat.eyebrow": "一次购买 · 四大原生体验",
      "plat.title": "为每一台 Apple 设备原生打造",
      "plat.sub": "全平台自适应 Light 与 Dark 外观，Bonjour 秒级配对，客厅同屏与空间圣境无缝衔接。",
      "plat.tab_vision": "Vision Pro",
      "plat.tab_mac": "Mac",
      "plat.tab_tv": "Apple TV",
      "plat.tab_ios": "iPhone 剑柄",
      "plat.vision_title": "无窗 360° 空间圣境",
      "plat.vision_desc": "冷启动直入无边框 3D 圣境，支持数码表冠渐进沉浸、可选破墙传送门、空手手部追踪与超界现实透视安全圈。",
      "plat.mac_title": "原生 3D 桌面道场",
      "plat.mac_desc": "满屏 RealityKit 视口，支持鼠标/触控板滑动挥剑、A/D/S 键闪避、Esc 道场菜单及自适应明暗毛玻璃界面。",
      "plat.tv_title": "客厅 4K 聚会主机",
      "plat.tv_desc": "单人用 Siri Remote 或蓝牙手柄即可独立畅玩，也支持双 iPhone 同屏协作与 60 秒对决，并将 1080×1350 战报海报一键推送至手机。",
      "plat.ios_title": "100Hz 实体体感剑柄",
      "plat.ios_desc": "CoreMotion 陀螺仪直连、光剑展开动效、多材质 Core Haptics 触觉、左右手镜像单手拇指扇区与 1.5 秒长按防误触安全栏。",
      "feat.eyebrow": "匠心打磨",
      "feat.title": "爽快剑术手感与诚实透明的独立软件",
      "feat.sub": "从连续扫掠碰撞检测到实时合成配乐，所有计算均在本地完成，无任何追踪 SDK。",
      "feat.f1_t": "全球六大文明圣境（115→145 BPM）",
      "feat.f1_d": "横跨华夏翠竹剑阁、丝路大漠金城、北欧极光英灵殿、爱琴雷霆神庙、玛雅黑曜火山坛与云顶万象圣殿，每关独立建筑、民族音阶与镇关 Boss。",
      "feat.f2_t": "五阶进化神兵锻造坊",
      "feat.f2_d": "从初心青竹剑、大马士革弯刀、黑曜重刃进化至极光卢恩圣剑与天罚雷神双叉刃，造型、光效与触觉逐阶升级。",
      "feat.f3_t": "零延迟局域网 UDP 与 SharePlay",
      "feat.f3_d": "同 Wi-Fi 下 Bonjour 自动发现并建立 100Hz 体感直连，也可通过 FaceTime SharePlay 与异地好友协作或 60 秒奇袭。",
      "feat.f4_t": "六维雷达战报与无敌练习道场",
      "feat.f4_d": "结算自动生成精准、破甲、弹反、身法、节奏、定力六维雷达图，并提供自适应无敌特训。",
      "feat.f5_t": "自适应 Light / Dark 模式",
      "feat.f5_d": "所有菜单、剑柄控制端与安全须知均随系统浅色/深色模式自动切换，昼夜高对比清晰舒适。",
      "safety.eyebrow": "安全第一",
      "safety.title": "挥剑之前，先确认周边安全",
      "safety.sub": "我们在配对门槛、1.5 秒长按防误触与 Vision Pro 现实透视安全圈中都内置了物理安全设计。",
      "safety.cta": "查看完整 6 条安全守则 →",
      "safety.s1_t": "至少 2m × 2m 净空空间",
      "safety.s1_d": "远离电视、显示器、玻璃门窗、吊灯、茶几家具、宠物与旁观者。",
      "safety.s2_t": "佩戴腕带、轻甩防脱手",
      "safety.s2_d": "请务必给 iPhone 系上腕带并稳固握持，轻巧甩腕发力，切勿把手机砸向物体或人。",
      "safety.s3_t": "双人同屏保持 ≥ 1.5m",
      "safety.s3_d": "协作或对决时请拉开至少 1.5 米间距与各自挥剑通道，避免手臂或设备碰撞。",
      "price.eyebrow": "诚实定价",
      "price.title": "免费试玩，一次买断永久拥有",
      "price.sub": "零广告、零体力限制、零订阅陷阱。",
      "price.free_t": "免费试玩版",
      "price.free_p": "¥0",
      "price.free_1": "第 1、2 关完整畅玩",
      "price.free_2": "练习道场与自适应特训",
      "price.free_3": "含 iPhone 100Hz 实体剑柄端",
      "price.full_t": "完整版买断",
      "price.full_p": "¥48 / $6.99",
      "price.full_1": "解锁全部六大文明圣境与镇关 Boss",
      "price.full_2": "无尽疾走模式与 Game Center 全球榜",
      "price.full_3": "全部五阶神兵 · 支持家人共享与全平台通用",
      "faq.title": "常见问题",
      "faq.q1": "没有 Apple Vision Pro 也能玩吗？",
      "faq.a1": "完全可以！你可以在 Mac（键鼠/触控板）或 Apple TV（Siri Remote/手柄）上独立畅玩，也可以选配任意 iPhone 作为无线体感剑柄。",
      "faq.q2": "会收集隐私数据或投放广告吗？",
      "faq.a2": "绝不会。零广告、零第三方统计追踪、无需注册账号；体感、手部追踪与局域网通信均仅在你的设备本地处理。",
      "faq.q3": "担心甩手机不安全怎么办？",
      "faq.a3": "请务必佩戴腕带、清理 2m × 2m 周边空间并用轻甩手腕发力；不便挥动时也可直接用键鼠、手柄或遥控器游玩。",
      "footer.note": "通用 Bundle ID：com.luopeike.pulpsamurai · 联系邮箱：cameoshell09@gmail.com",
      "help.title": "帮助中心与安全守则",
      "help.sub": "涵盖四平台操控指南、Bonjour 局域网配对排障与完整 6 条物理安全游玩守则。",
      "privacy.title": "隐私政策",
      "privacy.sub": "生效日期：2026 年 12 月 21 日 · 零广告、零追踪、零个人数据上传至开发者服务器。"
    },
    "zh-Hant": {
      "nav.features": "核心特色", "nav.platforms": "多平台", "nav.safety": "安全守則", "nav.pricing": "定價", "nav.help": "幫助", "nav.privacy": "隱私",
      "hero.eyebrow": "空間與體感光劍動作遊戲",
      "hero.title": "將你的 iPhone，變成橫跨 Apple 生態的體感光劍。",
      "hero.lead": "在 Apple Vision Pro、Mac 與 Apple TV 體驗六大文明武士聖境，透過區域網路 100Hz UDP 將 iPhone 化身為觸覺劍柄。零廣告、零訂閱。",
      "hero.cta_try": "在瀏覽器試刀體驗", "hero.cta_help": "配對與安全指南",
      "hero.trust1": "前 2 關免費暢玩", "hero.trust2": "一次買斷 · 家人共享", "hero.trust3": "感測器資料 100% 本機處理",
      "demo.title": "瀏覽器互動試刀沙盒", "demo.score": "得分", "demo.combo": "連擊", "demo.hint": "滑動滑鼠或手指切開水果 →",
      "plat.eyebrow": "一次購買 · 四大原生體驗", "plat.title": "為每一台 Apple 裝置原生打造", "plat.sub": "全平台自適應淺色與深色模式，Bonjour 即時配對。",
      "plat.tab_vision": "Vision Pro", "plat.tab_mac": "Mac", "plat.tab_tv": "Apple TV", "plat.tab_ios": "iPhone 劍柄",
      "plat.vision_title": "無窗 360° 空間聖境", "plat.vision_desc": "支援數位錶冠漸進沉浸、破牆傳送門與超界現實透視安全圈。",
      "plat.mac_title": "原生 3D 桌面道場", "plat.mac_desc": "滑鼠/觸控板滑動揮劍、A/D/S 閃避與自適應明暗介面。",
      "plat.tv_title": "客廳 4K 派對主機", "plat.tv_desc": "Siri Remote、藍牙手把與雙 iPhone 同屏協作/對決。",
      "plat.ios_title": "100Hz 實體體感劍柄", "plat.ios_desc": "左右手鏡像單手拇指扇區、多材質觸覺與 1.5 秒長按防誤觸。",
      "safety.eyebrow": "安全第一", "safety.title": "揮劍前先確認周圍安全", "safety.sub": "務必配戴腕帶並預留 2m × 2m 空間，避免砸傷他人或物品。", "safety.cta": "查看完整 6 項安全守則 →",
      "safety.s1_t": "2m × 2m 淨空空間", "safety.s1_d": "遠離電視、玻璃、燈具、家具、寵物與旁觀者。",
      "safety.s2_t": "配戴腕帶防脫手", "safety.s2_d": "以輕甩手腕發力，切勿猛力揮臂或將手機砸向物體或人。",
      "safety.s3_t": "雙人保持 1.5m+", "safety.s3_d": "雙人同屏請保持至少 1.5 公尺安全距離。",
      "price.eyebrow": "誠實定價", "price.title": "免費試玩，一次買斷永久擁有", "price.sub": "零廣告、零訂閱。",
      "price.free_t": "免費試玩版", "price.free_p": "$0", "price.free_1": "第 1、2 關完整暢玩", "price.free_2": "練習道場特訓", "price.free_3": "含 iPhone 劍柄 App",
      "price.full_t": "完整版買斷", "price.full_p": "$6.99", "price.full_1": "解鎖六大文明聖境與 Boss", "price.full_2": "無盡模式與全球排行榜", "price.full_3": "五階神兵與家人共享",
      "footer.note": "Bundle ID：com.luopeike.pulpsamurai · 聯絡信箱：cameoshell09@gmail.com",
      "help.title": "幫助中心與安全守則", "help.sub": "四平台操控、配對排障與 6 項物理安全守則。",
      "privacy.title": "隱私權政策", "privacy.sub": "生效日期：2026 年 12 月 21 日 · 零廣告、零追蹤。"
    },
    ja: {
      "nav.features": "特徴", "nav.platforms": "対応環境", "nav.safety": "安全ガイド", "nav.pricing": "価格", "nav.help": "ヘルプ", "nav.privacy": "プライバシー",
      "hero.eyebrow": "空間・モーション剣戟アクション",
      "hero.title": "iPhone を、すべての Apple 画面で使える光剣に。",
      "hero.lead": "Apple Vision Pro・Mac・Apple TV の6つの文明ステージを、100Hz UDP 接続の iPhone 剣柄で爽快に斬り抜こう。広告なし・サブスクなし。",
      "hero.cta_try": "ブラウザで試し斬り", "hero.cta_help": "接続・安全ガイド",
      "hero.trust1": "ステージ1・2無料", "hero.trust2": "買い切り・ファミリー共有", "hero.trust3": "センサーは完全ローカル",
      "demo.title": "ブラウザ試し斬りデモ", "demo.score": "スコア", "demo.combo": "コンボ", "demo.hint": "スワイプ／ドラッグでフルーツを斬る →",
      "plat.eyebrow": "1つの購入で4プラットフォーム", "plat.title": "すべての Apple デバイスに最適化", "plat.sub": "ライト／ダークモードに自動対応し、Bonjour で瞬時に接続。",
      "plat.tab_vision": "Vision Pro", "plat.tab_mac": "Mac", "plat.tab_tv": "Apple TV", "plat.tab_ios": "iPhone 剣柄",
      "plat.vision_title": "枠なし 360° 空間サンクチュアリ", "plat.vision_desc": "Digital Crown 没入調整、ポータルモード、安全境界パススルー対応。",
      "plat.mac_title": "ネイティブ 3D デスクトップ道場", "plat.mac_desc": "マウス／トラックパッド操作、A/D/S 回避、明暗適応 UI。",
      "plat.tv_title": "リビング 4K パーティー対応", "plat.tv_desc": "Siri Remote・ゲームパッド・2台の iPhone で協力／60秒対戦。",
      "plat.ios_title": "100Hz モーション剣柄", "plat.ios_desc": "左右手ミラー片手操作、触覚フィードバック、1.5秒長押し誤操作防止。",
      "safety.eyebrow": "安全第一", "safety.title": "振る前に周囲を確認しましょう", "safety.sub": "ストラップ装着と 2m×2m のスペース確保で安全にプレイ。", "safety.cta": "安全ガイド全文（6項目）→",
      "safety.s1_t": "周囲 2m × 2m を確保", "safety.s1_d": "テレビ・ガラス・家具・ペット・周囲の人から離れてプレイ。",
      "safety.s2_t": "ストラップ必須", "safety.s2_d": "軽く手首を返して振り、スマホを離したり人や物に当てたりしないでください。",
      "safety.s3_t": "2人プレイは 1.5m 以上", "safety.s3_d": "協力・対戦時は腕や端末の衝突を防ぐ間隔を確保してください。",
      "price.eyebrow": "シンプルな価格", "price.title": "無料で試して、1回の購入で永久解放", "price.sub": "広告・サブスク一切なし。",
      "price.free_t": "無料トライアル", "price.free_p": "¥0", "price.free_1": "ステージ1・2をフルプレイ", "price.free_2": "練習道場", "price.free_3": "iPhone 剣柄アプリ同梱",
      "price.full_t": "フル版アンロック", "price.full_p": "買い切り", "price.full_1": "全6ステージ＆ボス戦", "price.full_2": "エンドレス＆ランキング", "price.full_3": "全5階武器＆ファミリー共有",
      "footer.note": "Bundle ID: com.luopeike.pulpsamurai · お問い合わせ: cameoshell09@gmail.com",
      "help.title": "ヘルプ・安全ガイド", "help.sub": "4プラットフォーム操作、接続トラブル解決、安全6項目。",
      "privacy.title": "プライバシーポリシー", "privacy.sub": "発効日：2026年12月21日・広告なし・トラッキングなし。"
    },
    ko: {
      "nav.features": "기능", "nav.platforms": "플랫폼", "nav.safety": "안전 안내", "nav.pricing": "가격", "nav.help": "도움말", "nav.privacy": "개인정보",
      "hero.eyebrow": "공간·모션 블레이드 액션",
      "hero.title": "iPhone을 모든 Apple 화면의 모션 광선검으로.",
      "hero.lead": "Apple Vision Pro, Mac, Apple TV에서 6개 문명 스테이지를 100Hz UDP iPhone 모션 힐트로 베어 보세요. 광고·구독 없음.",
      "hero.cta_try": "브라우저에서 직접 베기", "hero.cta_help": "연결 및 안전 가이드",
      "hero.trust1": "1~2스테이지 무료", "hero.trust2": "1회 구매 · 가족 공유", "hero.trust3": "센서 100% 기기 내 처리",
      "demo.title": "브라우저 슬라이스 샌드박스", "demo.score": "점수", "demo.combo": "콤보", "demo.hint": "드래그하거나 스와이프해 과일을 베세요 →",
      "plat.eyebrow": "한 번 구매 · 네 가지 네이티브 경험", "plat.title": "모든 Apple 기기에 맞춤 제작", "plat.sub": "라이트/다크 모드 자동 적응 및 Bonjour 즉시 연결.",
      "plat.tab_vision": "Vision Pro", "plat.tab_mac": "Mac", "plat.tab_tv": "Apple TV", "plat.tab_ios": "iPhone 힐트",
      "safety.eyebrow": "안전 최우선", "safety.title": "휘두르기 전에 주변을 확인하세요", "safety.sub": "손목 스트랩 착용과 2m×2m 공간 확보를 꼭 지켜주세요.", "safety.cta": "전체 6가지 안전 수칙 →",
      "safety.s1_t": "2m × 2m 공간 확보", "safety.s1_d": "TV, 유리, 가구, 반려동물, 주변 사람과 거리를 두세요.",
      "safety.s2_t": "손목 스트랩 필수", "safety.s2_d": "가벼운 손목 스냅으로 휘두르고 휴대폰을 놓치지 마세요.",
      "safety.s3_t": "2인 1.5m+ 거리 유지", "safety.s3_d": "충돌 방지를 위해 서로 충분한 간격을 두고 플레이하세요.",
      "price.eyebrow": "투명한 가격", "price.title": "무료 체험, 1회 구매로 영구 소장", "price.sub": "광고·구독 없음.",
      "price.free_t": "무료 체험", "price.free_p": "$0", "price.free_1": "1·2스테이지 전체 플레이", "price.free_2": "연습 도장", "price.free_3": "iPhone 힐트 포함",
      "price.full_t": "정식판 잠금 해제", "price.full_p": "$6.99", "price.full_1": "전체 6스테이지 & 보스", "price.full_2": "무한 모드 & 리더보드", "price.full_3": "5단계 무기 & 가족 공유",
      "footer.note": "Bundle ID: com.luopeike.pulpsamurai · 문의: cameoshell09@gmail.com",
      "help.title": "도움말 및 안전 수칙", "help.sub": "조작법, Bonjour 연결 문제 해결, 6가지 안전 안내.",
      "privacy.title": "개인정보 처리방침", "privacy.sub": "시행일: 2026년 12월 21일 · 광고 및 추적 없음."
    },
    de: {
      "nav.features": "Features", "nav.platforms": "Plattformen", "nav.safety": "Sicherheit", "nav.pricing": "Preis", "nav.help": "Hilfe", "nav.privacy": "Datenschutz",
      "hero.eyebrow": "Räumliche Bewegungs-Action",
      "hero.title": "Dein iPhone wird zur Klinge für jeden Apple-Bildschirm.",
      "hero.lead": "Erlebe 6 globale Krieger-Welten auf Apple Vision Pro, Mac und Apple TV — per 100Hz UDP mit deinem iPhone als haptischem Bewegungsgriff. Keine Werbung, kein Abo.",
      "hero.cta_try": "Demo im Browser testen", "hero.cta_help": "Einrichtung & Sicherheit",
      "hero.trust1": "Level 1–2 kostenlos", "hero.trust2": "Einmalkauf · Familienfreigabe", "hero.trust3": "100% lokal auf dem Gerät",
      "demo.title": "Interaktive Klingen-Sandbox", "demo.score": "Punkte", "demo.combo": "Kombo", "demo.hint": "Wischen oder ziehen zum Schneiden →",
      "safety.eyebrow": "Sicherheit zuerst", "safety.title": "Erst Platz schaffen, dann schwingen", "safety.sub": "Handschlaufe nutzen und 2m × 2m Abstand zu Objekten und Personen halten.", "safety.cta": "Alle 6 Sicherheitsregeln →",
      "footer.note": "Bundle ID: com.luopeike.pulpsamurai · Kontakt: cameoshell09@gmail.com",
      "help.title": "Hilfe-Center & Sicherheit", "help.sub": "Steuerung, Bonjour-Verbindung & 6 Sicherheitsregeln.",
      "privacy.title": "Datenschutzerklärung", "privacy.sub": "Gültig ab 21. Dezember 2026 · Keine Werbung, kein Tracking."
    },
    fr: {
      "nav.features": "Fonctions", "nav.platforms": "Plateformes", "nav.safety": "Sécurité", "nav.pricing": "Tarif", "nav.help": "Aide", "nav.privacy": "Confidentialité",
      "hero.eyebrow": "Action spatiale et gestuelle",
      "hero.title": "Transformez votre iPhone en sabre sur chaque écran Apple.",
      "hero.lead": "Parcourez 6 royaumes sur Apple Vision Pro, Mac et Apple TV avec votre iPhone en poignée haptique UDP 100Hz. Zéro pub, zéro abonnement.",
      "hero.cta_try": "Essayer la démo interactive", "hero.cta_help": "Guide & sécurité",
      "hero.trust1": "Niveaux 1–2 gratuits", "hero.trust2": "Achat unique · Partage familial", "hero.trust3": "100% local sur l’appareil",
      "demo.title": "Démo de coupe interactive", "demo.score": "Score", "demo.combo": "Combo", "demo.hint": "Glissez pour trancher les fruits →",
      "safety.eyebrow": "Sécurité d’abord", "safety.title": "Dégagez l’espace avant de jouer", "safety.sub": "Portez une dragonne et gardez 2m × 2m libres autour de vous.", "safety.cta": "Voir les 6 consignes →",
      "footer.note": "Bundle ID : com.luopeike.pulpsamurai · Contact : cameoshell09@gmail.com",
      "help.title": "Centre d’aide & sécurité", "help.sub": "Commandes, couplage Bonjour et 6 règles de sécurité.",
      "privacy.title": "Politique de confidentialité", "privacy.sub": "En vigueur le 21 décembre 2026 · Zéro pub, zéro suivi."
    },
    "es-MX": {
      "nav.features": "Funciones", "nav.platforms": "Plataformas", "nav.safety": "Seguridad", "nav.pricing": "Precio", "nav.help": "Ayuda", "nav.privacy": "Privacidad",
      "hero.eyebrow": "Acción espacial y de movimiento",
      "hero.title": "Convierte tu iPhone en espada en cada pantalla Apple.",
      "hero.lead": "Juega 6 reinos en Apple Vision Pro, Mac y Apple TV con tu iPhone como empuñadura háptica UDP de 100Hz. Sin anuncios ni suscripciones.",
      "hero.cta_try": "Probar demo en navegador", "hero.cta_help": "Guía y seguridad",
      "hero.trust1": "Niveles 1–2 gratis", "hero.trust2": "Pago único · Compartir en familia", "hero.trust3": "100% local en tu dispositivo",
      "demo.title": "Demo interactiva de corte", "demo.score": "Puntos", "demo.combo": "Combo", "demo.hint": "Desliza para cortar las frutas →",
      "safety.eyebrow": "Seguridad primero", "safety.title": "Despeja tu área antes de jugar", "safety.sub": "Usa correa de muñeca y mantén 2m × 2m libres de objetos y personas.", "safety.cta": "Ver las 6 reglas de seguridad →",
      "footer.note": "Bundle ID: com.luopeike.pulpsamurai · Contacto: cameoshell09@gmail.com",
      "help.title": "Centro de ayuda y seguridad", "help.sub": "Controles, enlace Bonjour y 6 reglas de seguridad.",
      "privacy.title": "Política de privacidad", "privacy.sub": "Vigente desde el 21 de diciembre de 2026 · Sin anuncios ni rastreo."
    }
  };

  function detectLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q && SUPPORTED.includes(q)) return q;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch {}
    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("zh-hant") || nav.startsWith("zh-tw") || nav.startsWith("zh-hk") || nav.startsWith("zh-mo")) return "zh-Hant";
    if (nav.startsWith("zh")) return "zh-Hans";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("ko")) return "ko";
    if (nav.startsWith("de")) return "de";
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("es")) return "es-MX";
    return "en";
  }

  function applyLang(lang) {
    const code = SUPPORTED.includes(lang) ? lang : "en";
    const dict = I18N[code] || I18N.en;
    const fallback = I18N.en;
    document.documentElement.lang = code;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = dict[key] ?? fallback[key];
      if (val) el.textContent = val;
    });
    const sel = document.getElementById("langSelect");
    if (sel) sel.value = code;
  }

  window.PSI18n = {
    apply: applyLang,
    set(lang) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
      applyLang(lang);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const lang = detectLang();
    applyLang(lang);
    const sel = document.getElementById("langSelect");
    if (sel) {
      sel.addEventListener("change", (e) => window.PSI18n.set(e.target.value));
    }
  });
})();
