/* ============================================================
   YT688 — i18n engine + SEA language pack
   English / Bahasa Indonesia / ไทย / Tiếng Việt / Bahasa Melayu / Filipino
   Static text uses data-i18n (textContent) and data-i18n-ph
   (placeholder). Dynamic strings call t(key, vars).
   ============================================================ */

const LANGS = [
  { code: 'en',  label: 'English' },
  { code: 'zh',  label: '简体中文' },
  { code: 'zht', label: '繁體中文' },
  { code: 'id',  label: 'Bahasa Indonesia' },
  { code: 'th',  label: 'ไทย' },
  { code: 'vi',  label: 'Tiếng Việt' },
  { code: 'ms',  label: 'Bahasa Melayu' },
  { code: 'fil', label: 'Filipino' }
];

const I18N = {
  en: {
    nav_home: 'Home', nav_rank: 'Ranking', nav_genres: 'Genres', nav_mylist: 'My List',
    search_ph: 'Search dramas…', coins: 'coins',
    watch_now: 'Start Watching', more_info: 'More Info',
    sec_continue: 'Continue Watching', sec_trending: '🔥 Trending Now',
    sec_new: '✨ New This Week', sec_done: '✅ Binge Complete Series', sec_top10: '🏆 Top 10 Today',
    see_all: 'See all',
    tab_popular: 'Most Popular', tab_rating: 'Highest Rated', tab_new: 'New Releases',
    views: 'views',
    browse_title: 'Browse by Genre', mylist_title: 'My List',
    empty_mylist: 'Nothing here yet. Tap the ♥ on any drama to save it.',
    empty_grid: 'No dramas match. Try another genre.',
    no_results: 'No results for “{q}”',
    ep_free: 'Free', ep_unlocked: 'Unlocked', eps_short: 'EPs', eps_total: 'episodes',
    status_ongoing: 'Ongoing', status_completed: 'Completed',
    rating: 'rating',
    add_list: 'Add to My List', in_list: 'In My List', share: 'Share', link_copied: '🔗 Link copied',
    added_list: '❤️ Added to My List', removed_list: 'Removed from My List',
    episodes_h: 'Episodes', free_hint: 'Episodes 1–{n} are free. Unlock the rest with coins.',
    prev_ep: '‹ Prev', next_ep: 'Next ›',
    getapp: 'Get the App',
    getapp_sub: 'Install YT688 on your phone — full-screen, fast, and free.',
    banner_sub: 'Full-screen. Fast. Free.',
    apk_download: 'Download APK',
    apk_note: 'Allow installs from unknown sources when prompted.',
    apk_missing: 'APK is being packaged — install the web app meanwhile.',
    install_pwa: 'Install App',
    ios_step1: 'Open yt688 in Safari',
    ios_step2: 'Tap the Share button',
    ios_step3: 'Choose “Add to Home Screen”',
    pwa_note: 'The home-screen app runs full-screen with your icon and works like a native app.',
    scan_qr: 'Scan to open on your phone',
    feat_full: 'Full-screen vertical player',
    feat_fast: 'Launches instantly, works offline',
    feat_update: 'New episodes every day',
    free_with_ads: 'Libre ang lahat ng episodes.',
    ad_label: 'Ad',
    ad_skip_in: 'Skip in {n}s',
    ad_skip_now: 'Skip Ad ›',
    ad_demo_note: 'Ad slot — connect your network in js/ads.js',
    dl_mac: 'Download for Mac',
    mac_note: 'Unzip and drag YT688.app to Applications. Unsigned app: right-click → Open on first launch.',
    mac_missing: 'Mac build is being packaged — use the web app meanwhile.',
    win_pwa_note: 'Click Install in your browser (address-bar icon) — YT688 opens in its own window like a native app.',
    dl_ipa: 'Download IPA',
    dl_win: 'Download for Windows',
    tutorial_h: '📖 Installation Guide',
    tut_android_1: 'Tap “Download APK” in the card above.',
    tut_android_2: 'When your phone asks, allow “Install unknown apps” for your browser.',
    tut_android_3: 'Open the downloaded file and tap Install.',
    tut_android_4: 'YT688 appears on your home screen — tap to watch.',
    tut_android_faq: 'Can’t install? Make sure no other download is running, then try again. The APK is safe — it only loads the official YT688 site.',
    tut_ios_4: 'Tap Add — the YT688 icon appears on your home screen. Open it for the full-screen app.',
    tut_ios_faq: 'Use Safari for these steps — other browsers don’t support home-screen apps on iOS.',
    tut_mac_1: 'Click “Download for Mac” in the card above.',
    tut_mac_2: 'Unzip the downloaded file.',
    tut_mac_3: 'Drag YT688.app into your Applications folder.',
    tut_mac_4: 'First launch: right-click the app → Open (one-time confirmation for unsigned apps).',
    tut_mac_faq: 'Requires macOS 11+ on Apple Silicon. Intel Macs: use the browser “Install” option instead.',
    tut_win_1: 'Open the YT688 site in Chrome or Edge.',
    tut_win_2: 'Click the install icon in the address bar (or menu ⋯ → Apps → Install this site as an app).',
    tut_win_3: 'Confirm Install — YT688 opens in its own window and gets its own Start-menu icon.',
    tut_win_faq: 'Don’t see the install icon? You’re likely already running the installed app — enjoy!',
    badge_trending: 'TRENDING', badge_hot: 'HOT', badge_new: 'NEW',
    ep_n: 'Episode {n}',
    sub_android: 'APK · direct install', sub_ios: 'Home-screen app · no App Store',
    sub_mac: 'macOS 11+ · Apple Silicon', sub_win: 'Windows 10/11 · Chrome or Edge',
    biz_h: 'Business Contact',
    biz_tg: 'Telegram',
    biz_line: 'LINE',
    biz_note: 'For content licensing, cooperation and promotion — reach us anytime.',
    biz_copy: 'Copy',
    biz_show: 'Show account',
    auth_login: 'Log in', auth_register: 'Sign up', auth_email: 'Email',
    auth_pass: 'Password (min 6)', auth_go: 'Continue as guest', auth_logout: 'Log out',
    auth_welcome: 'Welcome', auth_bad: 'Wrong email or password', auth_exists: 'Email already registered',
    share_h: 'Share with friends', share_sub: 'Send the link — they watch free, you look like a hero.',
    share_copy: 'Copy link', share_native: 'More ways to share', share_nav: 'Share',
    tap_play: 'Tap to play',
    auto_next: "Autoplay next episode",
    next_show: "Up next",
    next_show_play: "Play in {n}s",
    cancel: "Cancel",
    player_play: "Play",
    player_pause: "Pause",
    enter_fullscreen: "Enter fullscreen",
    exit_fullscreen: "Exit fullscreen",
    play_failed: "Unable to play this episode. Please try again.",
    fullscreen_failed: "Unable to enter or exit fullscreen. Please try again.",
    ios_d1: 'STEP 1 · Open yt688.app in Safari (type it in the address bar)',
    ios_d2: 'STEP 2 · Wait for the page to fully load (you will see drama posters)',
    ios_d3: 'STEP 3 · Tap the Share button at the bottom center of the screen (icon: square with arrow up)',
    ios_d4: 'STEP 4 · Swipe down in the menu and tap “Add to Home Screen”',
    ios_d5: 'STEP 5 · Tap “Add” in the top right — the YT688 icon now sits on your home screen',
    ios_faq_1: 'Q: I can’t find “Add to Home Screen”? — A: This option only exists in Safari. Other browsers (Chrome, Quark…) don’t support it on iPhone.',
    ios_faq_2: 'Q: The app opens with English text? — A: Tap the globe icon in the top bar to switch language (Chinese, Thai, Indonesian and more).',
    ios_faq_3: 'Q: How do I delete it? — A: Long-press the home-screen icon → Remove App. Nothing on your phone is affected.',
    and_faq_h: 'Installation problems?',
    and_faq_1: 'Install blocked by phone manager? Choose “Install anyway”. The APK is safe — it only loads the official YT688 site.',
    and_faq_2: 'Don’t want to install? Open the site in Chrome → menu ⋮ → “Add to Home screen” for the same full-screen experience.',
    lang_title: 'Language',
    foot_about: 'AI-animated micro dramas, made for your phone. New episodes every day — binge a whole love story in your lunch break.',
    foot_explore: 'Explore', foot_company: 'Company', foot_support: 'Support', foot_follow: 'Follow Us',
    f_all: 'All Dramas', f_about: 'About Us', f_creator: 'Creator Program', f_careers: 'Careers',
    f_press: 'Press Kit', f_help: 'Help Center', f_terms: 'Terms of Service', f_privacy: 'Privacy Policy',
    f_contact: 'Contact', f_lang: 'English (US)',
    copyright: '© 2026 YT688. All dramas are AI-generated originals.',
    ep_label: 'EP {n}',
    ai_original: 'AI ORIGINAL'
  },
  zh: {
    nav_home: '首页', nav_rank: '排行榜', nav_genres: '分类', nav_mylist: '我的收藏',
    search_ph: '搜索短剧…',
    watch_now: '立即观看', more_info: '了解更多',
    sec_continue: '继续观看', sec_trending: '🔥 热播中',
    sec_new: '✨ 本周上新', sec_done: '✅ 已完结剧', sec_top10: '🏆 今日 Top 10',
    see_all: '查看全部',
    tab_popular: '最热门', tab_rating: '最高评分', tab_new: '最新上线',
    views: '次观看',
    browse_title: '按分类浏览', mylist_title: '我的收藏',
    empty_mylist: '这里还空空的。点任意短剧的 ♥ 收藏它。',
    empty_grid: '没有匹配的短剧，换个分类试试。',
    no_results: '未找到“{q}”的相关结果',
    ep_free: '免费', eps_short: '集', eps_total: '集',
    status_ongoing: '连载中', status_completed: '已完结',
    rating: '评分',
    add_list: '加入收藏', in_list: '已收藏', share: '分享', link_copied: '🔗 链接已复制',
    added_list: '❤️ 已加入收藏', removed_list: '已取消收藏',
    episodes_h: '剧集',
    prev_ep: '‹ 上一集', next_ep: '下一集 ›',
    getapp: '下载 APP',
    getapp_sub: '在手机上安装 YT688——全屏畅看，极速免费。',
    banner_sub: '全屏 · 极速 · 免费',
    apk_download: '下载 APK',
    apk_note: '安装时请允许“安装未知应用”。',
    apk_missing: 'APK 打包中——可先安装网页版 APP。',
    install_pwa: '安装 APP',
    ios_step1: '在 Safari 中打开 toonreel',
    ios_step2: '点击“分享”按钮',
    ios_step3: '选择“添加到主屏幕”',
    pwa_note: '主屏幕 APP 全屏运行、使用专属图标，体验与原生应用一致。',
    scan_qr: '扫码在手机上打开',
    feat_full: '竖屏全屏播放',
    feat_fast: '秒开体验，离线可用',
    feat_update: '每天更新剧集',
    free_with_ads: '全部剧集免费观看。',
    ad_label: '广告',
    ad_skip_in: '{n} 秒后可跳过',
    ad_skip_now: '跳过广告 ›',
    ad_demo_note: '广告位——在 js/ads.js 中接入你的广告网络',
    dl_mac: '下载 Mac 版',
    mac_note: '解压后将 YT688.app 拖入“应用程序”。未签名应用首次打开请右键 → 打开。',
    mac_missing: 'Mac 版打包中——可先使用网页版。',
    win_pwa_note: '在浏览器中点击“安装”（地址栏图标）——YT688 将以独立窗口运行，体验如同原生应用。',
    dl_ipa: '下载 IPA',
    dl_win: '下载 Windows 版',
    tutorial_h: '📖 安装教程',
    tut_android_1: '点击上方卡片中的“下载 APK”。',
    tut_android_2: '手机提示时，允许浏览器“安装未知应用”。',
    tut_android_3: '打开下载的文件，点击“安装”。',
    tut_android_4: 'YT688 出现在主屏幕——点开即可观看。',
    tut_android_faq: '装不上？确认没有其他下载任务后重试。APK 是安全的——它只加载官方 YT688 站点。',
    tut_ios_4: '点击“添加”——主屏幕出现 YT688 图标，打开即是全屏 APP。',
    tut_ios_faq: '请使用 Safari 操作——iOS 上其他浏览器不支持添加主屏幕。',
    tut_mac_1: '点击上方卡片中的“下载 Mac 版”。',
    tut_mac_2: '解压下载的文件。',
    tut_mac_3: '将 YT688.app 拖入“应用程序”文件夹。',
    tut_mac_4: '首次打开：右键点击 APP → 打开（未签名应用的一次性确认）。',
    tut_mac_faq: '需要 Apple Silicon 的 macOS 11+。Intel 芯片的 Mac 请使用浏览器“安装”方式。',
    tut_win_1: '在 Chrome 或 Edge 中打开 YT688 站点。',
    tut_win_2: '点击地址栏中的安装图标（或菜单 ⋯ → 应用 → 将此站点作为应用安装）。',
    tut_win_3: '确认安装——YT688 将以独立窗口运行，并出现在开始菜单。',
    tut_win_faq: '看不到安装图标？你可能已经在使用安装好的 APP 了——尽情观看吧！',
    badge_trending: '热播', badge_hot: '热门', badge_new: '新剧',
    ep_n: '第 {n} 集',
    sub_android: 'APK · 直接安装', sub_ios: '主屏幕 APP · 免 App Store',
    sub_mac: 'macOS 11+ · Apple 芯片', sub_win: 'Windows 10/11 · Chrome 或 Edge',
    biz_h: '商务联系',
    biz_tg: '飞机',
    biz_line: 'LINE',
    biz_note: '内容合作、版权洽谈、推广引流——随时联系。',
    biz_copy: '复制',
    biz_show: '查看账号',
    auth_login: '登录', auth_register: '注册', auth_email: '邮箱',
    auth_pass: '密码（至少 6 位）', auth_go: '游客继续观看', auth_logout: '退出登录',
    auth_welcome: '欢迎', auth_bad: '邮箱或密码错误', auth_exists: '该邮箱已注册',
    share_h: '分享给好友', share_sub: '把链接发给他——他免费看，你最有面子。',
    share_copy: '复制链接', share_native: '更多分享方式', share_nav: '分享',
    tap_play: '点击播放',
    auto_next: "自动播放下一集",
    next_show: "即将播放下一部",
    next_show_play: "{n} 秒后自动播放",
    cancel: "取消",
    player_play: "播放",
    player_pause: "暂停",
    enter_fullscreen: "进入全屏",
    exit_fullscreen: "退出全屏",
    play_failed: "本集播放失败，请重试。",
    fullscreen_failed: "无法进入或退出全屏，请重试。",
    ios_d1: '第 1 步 · 用手机自带的 Safari 浏览器打开 yt688.app（在地址栏直接输入）',
    ios_d2: '第 2 步 · 等页面完全加载（能看到短剧封面为止）',
    ios_d3: '第 3 步 · 点击屏幕底部中间的“分享”按钮（图标：方框加向上箭头）',
    ios_d4: '第 4 步 · 在弹出的菜单里向下滑动，找到“添加到主屏幕”并点击',
    ios_d5: '第 5 步 · 点右上角“添加”完成——回到桌面就能看到 YT688 图标',
    ios_faq_1: '问：找不到“添加到主屏幕”？——答：此功能只有 Safari 支持，Chrome、夸克等其他浏览器在 iPhone 上不支持，请务必用 Safari。',
    ios_faq_2: '问：打开后是英文界面？——答：点网站顶栏的地球图标即可切换语言（中文、泰语、印尼语等 8 种）。',
    ios_faq_3: '问：想删除怎么办？——答：长按桌面图标选“删除 APP”即可，不会影响手机其他内容。',
    and_faq_h: '安装遇到问题？',
    and_faq_1: '被手机管家拦截？选择“仍要安装”即可。APK 是安全的——它只加载 YT688 官方网站。',
    and_faq_2: '不想安装 APK？也可以用 Chrome 打开本站 → 菜单 → “添加到主屏幕”，同样可以全屏使用。',
    lang_title: '语言',
    foot_about: '专为手机打造的 AI 动画短剧平台。每天更新——一顿午餐时间刷完一整部甜宠剧。',
    foot_explore: '探索', foot_company: '公司', foot_support: '支持', foot_follow: '关注我们',
    f_all: '全部短剧', f_about: '关于我们', f_creator: '创作者计划', f_careers: '加入我们',
    f_press: '媒体资料', f_help: '帮助中心', f_terms: '服务条款', f_privacy: '隐私政策',
    f_contact: '联系我们', f_lang: '简体中文',
    copyright: '© 2026 YT688. 全部短剧均为 AI 原创内容。',
    ep_label: '第 {n} 集',
    ai_original: 'AI 原创'
  },
  zht: {
    nav_home: '首頁', nav_rank: '排行榜', nav_genres: '分類', nav_mylist: '我的收藏',
    search_ph: '搜尋短劇…',
    watch_now: '立即觀看', more_info: '瞭解更多',
    sec_continue: '繼續觀看', sec_trending: '🔥 熱播中',
    sec_new: '✨ 本週上新', sec_done: '✅ 已完結劇', sec_top10: '🏆 今日 Top 10',
    see_all: '查看全部',
    tab_popular: '最熱門', tab_rating: '最高評分', tab_new: '最新上線',
    views: '次觀看',
    browse_title: '依分類瀏覽', mylist_title: '我的收藏',
    empty_mylist: '這裡還空空的。點任意短劇的 ♥ 收藏它。',
    empty_grid: '沒有符合的短劇，換個分類試試。',
    no_results: '找不到「{q}」的相關結果',
    ep_free: '免費', eps_short: '集', eps_total: '集',
    status_ongoing: '連載中', status_completed: '已完結',
    rating: '評分',
    add_list: '加入收藏', in_list: '已收藏', share: '分享', link_copied: '🔗 連結已複製',
    added_list: '❤️ 已加入收藏', removed_list: '已取消收藏',
    episodes_h: '劇集',
    prev_ep: '‹ 上一集', next_ep: '下一集 ›',
    getapp: '下載 APP',
    getapp_sub: '在手機上安裝 YT688——全螢幕暢看，極速免費。',
    banner_sub: '全螢幕 · 極速 · 免費',
    apk_download: '下載 APK',
    apk_note: '安裝時請允許「安裝未知應用」。',
    apk_missing: 'APK 打包中——可先安裝網頁版 APP。',
    install_pwa: '安裝 APP',
    ios_step1: '在 Safari 開啟 toonreel',
    ios_step2: '點一下「分享」按鈕',
    ios_step3: '選擇「加入主畫面」',
    pwa_note: '主畫面 APP 以全螢幕執行、使用專屬圖示，體驗與原生應用一致。',
    scan_qr: '掃描 QR 碼在手機上開啟',
    feat_full: '豎屏全螢幕播放',
    feat_fast: '秒開體驗，離線可用',
    feat_update: '每天更新劇集',
    free_with_ads: '全部劇集免費觀看。',
    ad_label: '廣告',
    ad_skip_in: '{n} 秒後可跳過',
    ad_skip_now: '跳過廣告 ›',
    ad_demo_note: '廣告版位——在 js/ads.js 串接你的廣告聯播網',
    dl_mac: '下載 Mac 版',
    mac_note: '解壓縮後將 YT688.app 拖入「應用程式」。未簽名 App 首次開啟請右鍵 → 打開。',
    mac_missing: 'Mac 版打包中——可先使用網頁版。',
    win_pwa_note: '在瀏覽器中點「安裝」（網址列圖示）——YT688 會以獨立視窗執行，體驗如同原生應用。',
    dl_ipa: '下載 IPA',
    dl_win: '下載 Windows 版',
    tutorial_h: '📖 安裝教學',
    tut_android_1: '點上方卡片中的「下載 APK」。',
    tut_android_2: '手機提示時，允許瀏覽器「安裝未知應用」。',
    tut_android_3: '開啟下載的檔案，點「安裝」。',
    tut_android_4: 'YT688 出現在主畫面——點開即可觀看。',
    tut_android_faq: '裝不起來？確認沒有其他下載任務後重試。APK 是安全的——它只載入官方 YT688 網站。',
    tut_ios_4: '點「加入」——主畫面出現 YT688 圖示，開啟即是全螢幕 APP。',
    tut_ios_faq: '請使用 Safari 操作——iOS 上其他瀏覽器不支援加入主畫面。',
    tut_mac_1: '點上方卡片中的「下載 Mac 版」。',
    tut_mac_2: '解壓縮下載的檔案。',
    tut_mac_3: '將 YT688.app 拖入「應用程式」資料夾。',
    tut_mac_4: '首次開啟：右鍵點 APP → 打開（未簽名 App 的一次性確認）。',
    tut_mac_faq: '需要 Apple Silicon 的 macOS 11+。Intel 晶片的 Mac 請使用瀏覽器「安裝」方式。',
    tut_win_1: '在 Chrome 或 Edge 開啟 YT688 網站。',
    tut_win_2: '點網址列的安裝圖示（或選單 ⋯ → 應用程式 → 將此網站安裝為應用程式）。',
    tut_win_3: '確認安裝——YT688 將以獨立視窗執行，並出現在開始選單。',
    tut_win_faq: '看不到安裝圖示？你可能已經在使用安裝好的 APP 了——盡情觀看吧！',
    badge_trending: '熱播', badge_hot: '熱門', badge_new: '新劇',
    ep_n: '第 {n} 集',
    sub_android: 'APK · 直接安裝', sub_ios: '主畫面 APP · 免 App Store',
    sub_mac: 'macOS 11+ · Apple 晶片', sub_win: 'Windows 10/11 · Chrome 或 Edge',
    biz_h: '商務聯繫',
    biz_tg: '飛機',
    biz_line: 'LINE',
    biz_note: '內容合作、版權洽談、推廣引流——隨時聯繫。',
    biz_copy: '複製',
    biz_show: '查看帳號',
    auth_login: '登入', auth_register: '註冊', auth_email: '信箱',
    auth_pass: '密碼（至少 6 位）', auth_go: '訪客繼續觀看', auth_logout: '登出',
    auth_welcome: '歡迎', auth_bad: '信箱或密碼錯誤', auth_exists: '該信箱已註冊',
    share_h: '分享給好友', share_sub: '把連結發給他——他免費看，你最有面子。',
    share_copy: '複製連結', share_native: '更多分享方式', share_nav: '分享',
    tap_play: '點擊播放',
    auto_next: "自動播放下一集",
    next_show: "即將播放下一部",
    next_show_play: "{n} 秒後自動播放",
    cancel: "取消",
    player_play: "播放",
    player_pause: "暫停",
    enter_fullscreen: "進入全螢幕",
    exit_fullscreen: "退出全螢幕",
    play_failed: "本集播放失敗，請重試。",
    fullscreen_failed: "無法進入或退出全螢幕，請重試。",
    ios_d1: '第 1 步 · 用手機自帶的 Safari 瀏覽器開啟 yt688.app（在網址列直接輸入）',
    ios_d2: '第 2 步 · 等頁面完全載入（能看到短劇封面為止）',
    ios_d3: '第 3 步 · 點螢幕底部中間的「分享」按鈕（圖示：方框加向上箭頭）',
    ios_d4: '第 4 步 · 在彈出的選單裡向下滑動，找到「加入主畫面」並點擊',
    ios_d5: '第 5 步 · 點右上角「加入」完成——回到桌面就能看到 YT688 圖示',
    ios_faq_1: '問：找不到「加入主畫面」？——答：此功能只有 Safari 支援，Chrome、誇克等其他瀏覽器在 iPhone 上不支援，請務必用 Safari。',
    ios_faq_2: '問：開啟後是英文介面？——答：點網站頂欄的地球圖示即可切換語言（中文、泰語、印尼語等 8 種）。',
    ios_faq_3: '問：想刪除怎麼辦？——答：長按桌面圖示選「刪除 APP」即可，不會影響手機其他內容。',
    and_faq_h: '安裝遇到問題？',
    and_faq_1: '被手機管家攔截？選擇「仍要安裝」即可。APK 是安全的——它只載入 YT688 官方網站。',
    and_faq_2: '不想安裝 APK？也可以用 Chrome 開啟本站 → 選單 → 「加入主畫面」，同樣可以全螢幕使用。',
    lang_title: '語言',
    foot_about: '專為手機打造的 AI 動畫短劇平台。每天更新——一個午餐時間刷完一整部甜寵劇。',
    foot_explore: '探索', foot_company: '公司', foot_support: '支援', foot_follow: '追蹤我們',
    f_all: '全部短劇', f_about: '關於我們', f_creator: '創作者計畫', f_careers: '加入我們',
    f_press: '媒體資料', f_help: '說明中心', f_terms: '服務條款', f_privacy: '隱私權政策',
    f_contact: '聯絡我們', f_lang: '繁體中文',
    copyright: '© 2026 YT688. 全部短劇均為 AI 原創內容。',
    ep_label: '第 {n} 集',
    ai_original: 'AI 原創'
  },
  id: {
    nav_home: 'Beranda', nav_rank: 'Peringkat', nav_genres: 'Genre', nav_mylist: 'Daftarku',
    search_ph: 'Cari drama…', coins: 'koin',
    watch_now: 'Tonton Sekarang', more_info: 'Selengkapnya',
    sec_continue: 'Lanjut Tonton', sec_trending: '🔥 Sedang Tren',
    sec_new: '✨ Baru Minggu Ini', sec_done: '✅ Series Tamat', sec_top10: '🏆 10 Besar Hari Ini',
    see_all: 'Lihat semua',
    tab_popular: 'Terpopuler', tab_rating: 'Rating Tertinggi', tab_new: 'Terbaru',
    views: 'ditonton',
    browse_title: 'Jelajahi per Genre', mylist_title: 'Daftarku',
    empty_mylist: 'Masih kosong. Sentuh ♥ di drama mana pun untuk menyimpannya.',
    empty_grid: 'Tidak ada drama yang cocok. Coba genre lain.',
    no_results: 'Tidak ada hasil untuk “{q}”',
    ep_free: 'Gratis', ep_unlocked: 'Terbuka', eps_short: 'Ep', eps_total: 'episode',
    status_ongoing: 'Berlangsung', status_completed: 'Tamat',
    rating: 'rating',
    add_list: 'Tambah ke Daftarku', in_list: 'Di Daftarku', share: 'Bagikan', link_copied: '🔗 Tautan disalin',
    added_list: '❤️ Ditambahkan ke Daftarku', removed_list: 'Dihapus dari Daftarku',
    episodes_h: 'Episode', free_hint: 'Episode 1–{n} gratis. Buka sisanya dengan koin.',
    prev_ep: '‹ Sebelumnya', next_ep: 'Berikutnya ›',
    getapp: 'Dapatkan Aplikasi',
    getapp_sub: 'Pasang YT688 di ponselmu — layar penuh, cepat, dan gratis.',
    banner_sub: 'Layar penuh. Cepat. Gratis.',
    apk_download: 'Unduh APK',
    apk_note: 'Izinkan instalasi dari sumber tidak dikenal saat diminta.',
    apk_missing: 'APK sedang dikemas — pasang dulu aplikasi webnya.',
    install_pwa: 'Pasang Aplikasi',
    ios_step1: 'Buka toonreel di Safari',
    ios_step2: 'Ketuk tombol Bagikan',
    ios_step3: 'Pilih “Tambahkan ke Layar Utama”',
    pwa_note: 'Aplikasi layar utama berjalan layar penuh dengan ikonmu seperti aplikasi native.',
    scan_qr: 'Pindai untuk membuka di ponsel',
    feat_full: 'Pemutar vertikal layar penuh',
    feat_fast: 'Terbuka instan, bisa offline',
    feat_update: 'Episode baru setiap hari',
    free_with_ads: 'Semua episode gratis — didukung iklan.',
    ad_label: 'Iklan',
    ad_skip_in: 'Lewati dalam {n}s',
    ad_skip_now: 'Lewati Iklan ›',
    ad_demo_note: 'Slot iklan — hubungkan jaringan Anda di js/ads.js',
    dl_mac: 'Unduh untuk Mac',
    mac_note: 'Ekstrak dan seret YT688.app ke Applications. Aplikasi tanpa tanda tangan: klik kanan → Open saat pertama.',
    mac_missing: 'Build Mac sedang dikemas — gunakan aplikasi web dulu.',
    win_pwa_note: 'Klik Pasang di browser (ikon bilah alamat) — YT688 terbuka di jendela sendiri seperti aplikasi native.',
    dl_ipa: 'Unduh IPA',
    dl_win: 'Unduh untuk Windows',
    tutorial_h: '📖 Panduan Instalasi',
    tut_android_1: 'Ketuk “Unduh APK” di kartu di atas.',
    tut_android_2: 'Saat diminta, izinkan “Install unknown apps” untuk browser Anda.',
    tut_android_3: 'Buka file yang diunduh dan ketuk Install.',
    tut_android_4: 'YT688 muncul di layar utama — ketuk untuk menonton.',
    tut_android_faq: 'Tidak bisa dipasang? Pastikan tidak ada unduhan lain berjalan, lalu coba lagi. APK aman — hanya memuat situs resmi YT688.',
    tut_ios_4: 'Ketuk Tambah — ikon YT688 muncul di layar utama. Buka untuk aplikasi layar penuh.',
    tut_ios_faq: 'Gunakan Safari untuk langkah ini — browser lain tidak mendukung aplikasi layar utama di iOS.',
    tut_mac_1: 'Klik “Unduh untuk Mac” di kartu di atas.',
    tut_mac_2: 'Ekstrak file yang diunduh.',
    tut_mac_3: 'Seret YT688.app ke folder Applications.',
    tut_mac_4: 'Peluncuran pertama: klik kanan aplikasi → Open (konfirmasi sekali untuk aplikasi tanpa tanda tangan).',
    tut_mac_faq: 'Membutuhkan macOS 11+ Apple Silicon. Mac Intel: gunakan opsi “Install” di browser.',
    tut_win_1: 'Buka situs YT688 di Chrome atau Edge.',
    tut_win_2: 'Klik ikon install di bilah alamat (atau menu ⋯ → Apps → Install this site as an app).',
    tut_win_3: 'Konfirmasi Install — YT688 terbuka di jendelanya sendiri dan mendapat ikon di Start menu.',
    tut_win_faq: 'Tidak melihat ikon install? Anda mungkin sudah menjalankan aplikasi terpasang — selamat menonton!',
    badge_trending: 'Populer', badge_hot: 'HOT', badge_new: 'Baru',
    ep_n: 'Episode {n}',
    sub_android: 'APK · instal langsung', sub_ios: 'App layar utama · tanpa App Store',
    sub_mac: 'macOS 11+ · Apple Silicon', sub_win: 'Windows 10/11 · Chrome atau Edge',
    biz_h: 'Kontak Bisnis',
    biz_tg: 'Telegram',
    biz_line: 'LINE',
    biz_note: 'Untuk lisensi konten, kerja sama dan promosi — hubungi kami kapan saja.',
    biz_copy: 'Salin',
    biz_show: 'Lihat akun',
    auth_login: 'Masuk', auth_register: 'Daftar', auth_email: 'Email',
    auth_pass: 'Kata sandi (min 6)', auth_go: 'Lanjut sebagai tamu', auth_logout: 'Keluar',
    auth_welcome: 'Selamat datang', auth_bad: 'Email atau kata sandi salah', auth_exists: 'Email sudah terdaftar',
    share_h: 'Bagikan ke teman', share_sub: 'Kirim tautannya — dia nonton gratis, kamu tampak hebat.',
    share_copy: 'Salin tautan', share_native: 'Cara berbagi lainnya', share_nav: 'Bagikan',
    tap_play: 'Ketuk untuk play',
    auto_next: "Putar episode berikutnya otomatis",
    next_show: "Berikutnya",
    next_show_play: "Putar dalam {n} dtk",
    cancel: "Batal",
    player_play: "Putar",
    player_pause: "Jeda",
    enter_fullscreen: "Layar penuh",
    exit_fullscreen: "Keluar layar penuh",
    play_failed: "Episode ini tidak dapat diputar. Coba lagi.",
    fullscreen_failed: "Tidak dapat masuk atau keluar layar penuh. Coba lagi.",
    ios_d1: 'LANGKAH 1 · Buka yt688.app di Safari (ketik di bilaman alamat)',
    ios_d2: 'LANGKAH 2 · Tunggu halaman dimuat penuh (sampai poster drama terlihat)',
    ios_d3: 'LANGKAH 3 · Ketuk tombol Bagikan di tengah bawah layar (ikon: kotak dengan panah ke atas)',
    ios_d4: 'LANGKAH 4 · Geser ke bawah di menu dan ketuk “Tambahkan ke Layar Utama”',
    ios_d5: 'LANGKAH 5 · Ketuk “Tambah” di kanan atas — ikon YT688 kini ada di layar utama',
    ios_faq_1: 'T: Tidak menemukan “Tambahkan ke Layar Utama”? — J: Opsi ini hanya ada di Safari. Browser lain (Chrome, Quark…) tidak mendukungnya di iPhone.',
    ios_faq_2: 'T: Aplikasi terbuka dalam bahasa Inggris? — J: Ketuk ikon globe di bilaman atas untuk ganti bahasa (8 bahasa tersedia).',
    ios_faq_3: 'T: Cara menghapus? — Tahan lama ikon di layar utama → Hapus App. Tidak mempengaruhi ponsel Anda.',
    and_faq_h: 'Ada masalah saat instal?',
    and_faq_1: 'Diblokir oleh manajer ponsel? Pilih “Tetap instal”. APK aman — hanya memuat situs resmi YT688.',
    and_faq_2: 'Tidak ingin instal APK? Buka situs di Chrome → menu → “Tambahkan ke Layar Utama” untuk pengalaman layar penuh yang sama.',
    lang_title: 'Bahasa',
    foot_about: 'Drama mikro animasi AI, dibuat untuk ponselmu. Episode baru setiap hari — tuntaskan satu kisah cuma dalam waktu makan siang.',
    foot_explore: 'Jelajahi', foot_company: 'Perusahaan', foot_support: 'Bantuan', foot_follow: 'Ikuti Kami',
    f_all: 'Semua Drama', f_about: 'Tentang Kami', f_creator: 'Program Kreator', f_careers: 'Karier',
    f_press: 'Kit Pers', f_help: 'Pusat Bantuan', f_terms: 'Ketentuan Layanan', f_privacy: 'Kebijakan Privasi',
    f_contact: 'Kontak', f_lang: 'Bahasa Indonesia',
    copyright: '© 2026 YT688. Semua drama adalah karya asli AI.',
    ep_label: 'EP {n}',
    ai_original: 'AI ORISINAL'
  },
  th: {
    nav_home: 'หน้าแรก', nav_rank: 'อันดับ', nav_genres: 'หมวดหมู่', nav_mylist: 'รายการของฉัน',
    search_ph: 'ค้นหาซีรีส์…', coins: 'เหรียญ',
    watch_now: 'เริ่มดูเลย', more_info: 'ดูเพิ่มเติม',
    sec_continue: 'ดูต่อ', sec_trending: '🔥 กำลังมาแรง',
    sec_new: '✨ ใหม่ประจำสัปดาห์', sec_done: '✅ จบครบชุด', sec_top10: '🏆 10 อันดับวันนี้',
    see_all: 'ดูทั้งหมด',
    tab_popular: 'ยอดนิยม', tab_rating: 'คะแนนสูงสุด', tab_new: 'ใหม่ล่าสุด',
    views: 'ครั้ง',
    browse_title: 'เลือกตามหมวดหมู่', mylist_title: 'รายการของฉัน',
    empty_mylist: 'ยังไม่มีรายการ แตะ ♥ ที่ซีรีส์ที่ชอบเพื่อบันทึก',
    empty_grid: 'ไม่พบซีรีส์ ลองหมวดหมู่อื่น',
    no_results: 'ไม่พบผลลัพธ์สำหรับ “{q}”',
    ep_free: 'ฟรี', ep_unlocked: 'ปลดล็อกแล้ว', eps_short: 'ตอน', eps_total: 'ตอน',
    status_ongoing: 'กำลังฉาย', status_completed: 'จบแล้ว',
    rating: 'คะแนน',
    add_list: 'เพิ่มในรายการของฉัน', in_list: 'อยู่ในรายการแล้ว', share: 'แชร์', link_copied: '🔗 คัดลอกลิงก์แล้ว',
    added_list: '❤️ เพิ่มในรายการแล้ว', removed_list: 'นำออกจากรายการแล้ว',
    episodes_h: 'ตอน', free_hint: 'ตอนที่ 1–{n} ฟรี ปลดล็อกตอนอื่นด้วยเหรียญ',
    prev_ep: '‹ ก่อนหน้า', next_ep: 'ถัดไป ›',
    getapp: 'ดาวน์โหลดแอป',
    getapp_sub: 'ติดตั้ง YT688 บนมือถือ — เต็มจอ เร็ว และฟรี',
    banner_sub: 'เต็มจอ เร็ว ฟรี',
    apk_download: 'ดาวน์โหลด APK',
    apk_note: 'อนุญาตการติดตั้งจากแหล่งที่ไม่รู้จักเมื่อระบบถาม',
    apk_missing: 'กำลังจัดทำ APK — ติดตั้งเวอร์ชันเว็บไปพลางๆ ก่อน',
    install_pwa: 'ติดตั้งแอป',
    ios_step1: 'เปิด toonreel ใน Safari',
    ios_step2: 'แตะปุ่มแชร์',
    ios_step3: 'เลือก “เพิ่มลงในหน้าจอโฮม”',
    pwa_note: 'แอปหน้าจอโฮมทำงานเต็มจอพร้อมไอคอนของคุณ เหมือนแอปแท้',
    scan_qr: 'สแกนเพื่อเปิดบนมือถือ',
    feat_full: 'เครื่องเล่นแนวตั้งเต็มจอ',
    feat_fast: 'เปิดทันที ใช้งานออฟไลน์ได้',
    feat_update: 'ตอนใหม่ทุกวัน',
    free_with_ads: 'ดูได้ครบทุกตอนฟรี สนับสนุนด้วยโฆษณา',
    ad_label: 'โฆษณา',
    ad_skip_in: 'ข้ามใน {n}s',
    ad_skip_now: 'ข้ามโฆษณา ›',
    ad_demo_note: 'พื้นที่โฆษณา — เชื่อมต่อเครือข่ายของคุณใน js/ads.js',
    dl_mac: 'ดาวน์โหลดสำหรับ Mac',
    mac_note: 'แตกไฟล์แล้วลาก YT688.app ไปที่ Applications แอปไม่ได้ลงนาม: คลิกขวา → Open เมื่อเปิดครั้งแรก',
    mac_missing: 'กำลังจัดทำเวอร์ชัน Mac — ใช้เวอร์ชันเว็บไปพลางๆ',
    win_pwa_note: 'คลิกติดตั้งในเบราว์เซอร์ (ไอคอนในแถบที่อยู่) — YT688 จะเปิดในหน้าต่างของตัวเอง เหมือนแอปเนทีฟ',
    dl_ipa: 'ดาวน์โหลด IPA',
    dl_win: 'ดาวน์โหลดสำหรับ Windows',
    tutorial_h: '📖 คู่มือติดตั้ง',
    tut_android_1: 'แตะ “ดาวน์โหลด APK” ในการ์ดด้านบน',
    tut_android_2: 'เมื่อโทรศัพท์ถาม ให้อนุญาต “Install unknown apps” ให้เบราว์เซอร์',
    tut_android_3: 'เปิดไฟล์ที่ดาวน์โหลดแล้วแตะ Install',
    tut_android_4: 'YT688 จะปรากฏบนหน้าจอโฮม — แตะเพื่อดูได้เลย',
    tut_android_faq: 'ติดตั้งไม่ได้? ตรวจสอบว่าไม่มีการดาวน์โหลดอื่นค้าง แล้วลองใหม่ APK ปลอดภัย — โหลดเฉพาะเว็บไซต์ทางการของ YT688',
    tut_ios_4: 'แตะ เพิ่ม — ไอคอน YT688 จะปรากฏบนหน้าจอโฮม เปิดเพื่อใช้แอปเต็มจอ',
    tut_ios_faq: 'ใช้ Safari ทำขั้นตอนนี้ — เบราว์เซอร์อื่นบน iOS ไม่รองรับการเพิ่มหน้าจอโฮม',
    tut_mac_1: 'คลิก “ดาวน์โหลดสำหรับ Mac” ในการ์ดด้านบน',
    tut_mac_2: 'แตกไฟล์ที่ดาวน์โหลดมา',
    tut_mac_3: 'ลาก YT688.app ไปที่โฟลเดอร์ Applications',
    tut_mac_4: 'เปิดครั้งแรก: คลิกขวาที่แอป → Open (ยืนยันครั้งเดียวสำหรับแอปที่ไม่ได้ลงนาม)',
    tut_mac_faq: 'ต้องใช้ macOS 11+ บน Apple Silicon Mac Intel: ใช้วิธี “ติดตั้ง” ในเบราว์เซอร์แทน',
    tut_win_1: 'เปิดเว็บ YT688 ใน Chrome หรือ Edge',
    tut_win_2: 'คลิกไอคอนติดตั้งในแถบที่อยู่ (หรือเมนู ⋯ → Apps → Install this site as an app)',
    tut_win_3: 'ยืนยันการติดตั้ง — YT688 จะเปิดในหน้าต่างของตัวเองและมีไอคอนใน Start menu',
    tut_win_faq: 'ไม่เห็นไอคอนติดตั้ง? คุณอาจกำลังใช้แอปที่ติดตั้งแล้ว — ดูได้เลย!',
    badge_trending: 'มาแรง', badge_hot: 'ฮิต', badge_new: 'ใหม่',
    ep_n: 'ตอนที่ {n}',
    sub_android: 'APK · ติดตั้งโดยตรง', sub_ios: 'แอปหน้าจอโฮม · ไม่ต้องใช้ App Store',
    sub_mac: 'macOS 11+ · Apple Silicon', sub_win: 'Windows 10/11 · Chrome หรือ Edge',
    biz_h: 'ติดต่อธุรกิจ',
    biz_tg: 'Telegram',
    biz_line: 'LINE',
    biz_note: 'สนใจลิขสิทธิ์คอนเทนต์ ร่วมมือ หรือโปรโมชัน — ติดต่อเราได้ตลอดเวลา',
    biz_copy: 'คัดลอก',
    biz_show: 'ดูบัญชี',
    auth_login: 'เข้าสู่ระบบ', auth_register: 'สมัครสมาชิก', auth_email: 'อีเมล',
    auth_pass: 'รหัสผ่าน (อย่างน้อย 6 ตัว)', auth_go: 'ดูต่อแบบผู้เยี่ยมชม', auth_logout: 'ออกจากระบบ',
    auth_welcome: 'ยินดีต้อนรับ', auth_bad: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง', auth_exists: 'อีเมลนี้สมัครแล้ว',
    share_h: 'แชร์ให้เพื่อน', share_sub: 'ส่งลิงก์ให้เพื่อน — เพื่อนดูฟรี คุณก็เท่ขึ้น',
    share_copy: 'คัดลอกลิงก์', share_native: 'วิธีแชร์เพิ่มเติม', share_nav: 'แชร์',
    tap_play: 'แตะเพื่อเล่น',
    auto_next: "เล่นตอนถัดไปอัตโนมัติ",
    next_show: "ถัดไป",
    next_show_play: "เล่นในอีก {n} วินาที",
    cancel: "ยกเลิก",
    player_play: "เล่น",
    player_pause: "หยุดชั่วคราว",
    enter_fullscreen: "เต็มหน้าจอ",
    exit_fullscreen: "ออกจากเต็มหน้าจอ",
    play_failed: "ไม่สามารถเล่นตอนนี้ได้ โปรดลองอีกครั้ง",
    fullscreen_failed: "ไม่สามารถเข้าหรือออกจากเต็มหน้าจอได้ โปรดลองอีกครั้ง",
    ios_d1: 'ขั้นที่ 1 · เปิด yt688.app ด้วย Safari (พิมพ์ในช่องที่อยู่)',
    ios_d2: 'ขั้นที่ 2 · รอให้หน้าเว็บโหลดเสร็จ (เห็นโปสเตอร์ซีรีส์)',
    ios_d3: 'ขั้นที่ 3 · แตะปุ่มแชร์ตรงกลางล่างของหน้าจอ (ไอคอน: กล่องมีลูกศรขึ้น)',
    ios_d4: 'ขั้นที่ 4 · เลื่อนเมนูลงล่างแล้วแตะ “เพิ่มลงในหน้าจอโฮม”',
    ios_d5: 'ขั้นที่ 5 · แตะ “เพิ่ม” ด้านขวาบน — ไอคอน YT688 จะอยู่บนหน้าจอโฮม',
    ios_faq_1: 'ถาม: หา “เพิ่มลงในหน้าจอโฮม” ไม่เจอ? — ตอบ: ตัวเลือกนี้มีเฉพาะใน Safari เบราว์เซอร์อื่นบน iPhone ไม่รองรับ',
    ios_faq_2: 'ถาม: เปิดแล้วเป็นภาษาอังกฤษ? — ตอบ: แตะไอคอนโลกด้านบนเพื่อเปลี่ยนภาษา (8 ภาษา)',
    ios_faq_3: 'ถาม: จะลบทำอย่างไร? — กดค้างไอคอนบนหน้าจอโฮม → ลบแอป',
    and_faq_h: 'ติดตั้งมีปัญหา?',
    and_faq_1: 'ถูกโปรแกรมรักษาความปลอดภัยบล็อก? เลือก “ติดตั้งต่อ” APK ปลอดภัย — โหลดเว็บทางการของ YT688 เท่านั้น',
    and_faq_2: 'ไม่อยากติดตั้ง APK? เปิดเว็บใน Chrome → เมนู → “เพิ่มลงในหน้าจอโฮม” ก็ใช้แบบเต็มจอได้เช่นกัน',
    lang_title: 'ภาษา',
    foot_about: 'ซีรีส์สั้นแอนิเมชัน AI สำหรับมือถือโดยเฉพาะ ตอนใหม่ทุกวัน ดูจบเรื่องรักได้ในพักเที่ยง',
    foot_explore: 'สำรวจ', foot_company: 'บริษัท', foot_support: 'ช่วยเหลือ', foot_follow: 'ติดตามเรา',
    f_all: 'ซีรีส์ทั้งหมด', f_about: 'เกี่ยวกับเรา', f_creator: 'โปรแกรมครีเอเตอร์', f_careers: 'ร่วมงานกับเรา',
    f_press: 'สื่อมวลชน', f_help: 'ศูนย์ช่วยเหลือ', f_terms: 'เงื่อนไขการใช้บริการ', f_privacy: 'นโยบายความเป็นส่วนตัว',
    f_contact: 'ติดต่อเรา', f_lang: 'ไทย',
    copyright: '© 2026 YT688 ซีรีส์ทั้งหมดสร้างโดย AI',
    ep_label: 'EP {n}',
    ai_original: 'AI ต้นฉบับ'
  },
  vi: {
    nav_home: 'Trang chủ', nav_rank: 'Xếp hạng', nav_genres: 'Thể loại', nav_mylist: 'Danh sách của tôi',
    search_ph: 'Tìm phim…', coins: 'xu',
    watch_now: 'Xem ngay', more_info: 'Xem thêm',
    sec_continue: 'Xem tiếp', sec_trending: '🔥 Đang thịnh hành',
    sec_new: '✨ Mới tuần này', sec_done: '✅ Đã hoàn thành', sec_top10: '🏆 Top 10 hôm nay',
    see_all: 'Xem tất cả',
    tab_popular: 'Phổ biến nhất', tab_rating: 'Điểm cao nhất', tab_new: 'Mới nhất',
    views: 'lượt xem',
    browse_title: 'Duyệt theo thể loại', mylist_title: 'Danh sách của tôi',
    empty_mylist: 'Chưa có gì. Chạm ♥ trên phim để lưu lại.',
    empty_grid: 'Không có phim phù hợp. Thể loại khác nhé.',
    no_results: 'Không tìm thấy “{q}”',
    ep_free: 'Miễn phí', ep_unlocked: 'Đã mở', eps_short: 'Tập', eps_total: 'tập',
    status_ongoing: 'Đang phát sóng', status_completed: 'Hoàn thành',
    rating: 'điểm',
    add_list: 'Thêm vào danh sách', in_list: 'Đã trong danh sách', share: 'Chia sẻ', link_copied: '🔗 Đã sao chép liên kết',
    added_list: '❤️ Đã thêm vào danh sách', removed_list: 'Đã xóa khỏi danh sách',
    episodes_h: 'Tập', free_hint: 'Tập 1–{n} miễn phí. Mở các tập sau bằng xu.',
    prev_ep: '‹ Trước', next_ep: 'Sau ›',
    getapp: 'Tải ứng dụng',
    getapp_sub: 'Cài YT688 lên điện thoại — toàn màn hình, nhanh và miễn phí.',
    banner_sub: 'Toàn màn hình. Nhanh. Miễn phí.',
    apk_download: 'Tải APK',
    apk_note: 'Cho phép cài đặt từ nguồn không xác định khi được hỏi.',
    apk_missing: 'APK đang được đóng gói — cài bản web trong lúc chờ.',
    install_pwa: 'Cài ứng dụng',
    ios_step1: 'Mở toonreel trong Safari',
    ios_step2: 'Chạm nút Chia sẻ',
    ios_step3: 'Chọn “Thêm vào Màn hình chính”',
    pwa_note: 'Ứng dụng màn hình chính chạy toàn màn hình với biểu tượng riêng như app thật.',
    scan_qr: 'Quét để mở trên điện thoại',
    feat_full: 'Trình phát dọc toàn màn hình',
    feat_fast: 'Mở tức thì, dùng được offline',
    feat_update: 'Tập mới mỗi ngày',
    free_with_ads: 'Tất cả tập đều miễn phí — được tài trợ bởi quảng cáo.',
    ad_label: 'Quảng cáo',
    ad_skip_in: 'Bỏ qua sau {n}s',
    ad_skip_now: 'Bỏ qua quảng cáo ›',
    ad_demo_note: 'Vị trí quảng cáo — kết nối mạng của bạn trong js/ads.js',
    dl_mac: 'Tải cho Mac',
    mac_note: 'Giải nén và kéo YT688.app vào Applications. App chưa ký: nhấp chuột phải → Open khi mở lần đầu.',
    mac_missing: 'Bản Mac đang được đóng gói — dùng bản web trong lúc chờ.',
    win_pwa_note: 'Nhấp Cài đặt trong trình duyệt (biểu tượng trên thanh địa chỉ) — YT688 mở trong cửa sổ riêng như ứng dụng thật.',
    dl_ipa: 'Tải IPA',
    dl_win: 'Tải cho Windows',
    tutorial_h: '📖 Hướng dẫn cài đặt',
    tut_android_1: 'Nhấp “Tải APK” trong thẻ phía trên.',
    tut_android_2: 'Khi điện thoại hỏi, cho phép “Install unknown apps” cho trình duyệt.',
    tut_android_3: 'Mở file đã tải và nhấp Install.',
    tut_android_4: 'YT688 xuất hiện trên màn hình chính — chạm để xem.',
    tut_android_faq: 'Không cài được? Đảm bảo không có tải xuống nào đang chạy rồi thử lại. APK an toàn — chỉ tải trang chính thức của YT688.',
    tut_ios_4: 'Chạm Thêm — biểu tượng YT688 xuất hiện trên màn hình chính. Mở để dùng ứng dụng toàn màn hình.',
    tut_ios_faq: 'Dùng Safari cho các bước này — các trình duyệt khác trên iOS không hỗ trợ thêm màn hình chính.',
    tut_mac_1: 'Nhấp “Tải cho Mac” trong thẻ phía trên.',
    tut_mac_2: 'Giải nén file đã tải.',
    tut_mac_3: 'Kéo YT688.app vào thư mục Applications.',
    tut_mac_4: 'Mở lần đầu: nhấp chuột phải vào app → Open (xác nhận một lần cho app chưa ký).',
    tut_mac_faq: 'Yêu cầu macOS 11+ trên Apple Silicon. Mac Intel: dùng tùy chọn “Cài đặt” trong trình duyệt.',
    tut_win_1: 'Mở trang YT688 trong Chrome hoặc Edge.',
    tut_win_2: 'Nhấp biểu tượng cài đặt trên thanh địa chỉ (hoặc menu ⋯ → Apps → Install this site as an app).',
    tut_win_3: 'Xác nhận Cài đặt — YT688 mở trong cửa sổ riêng và có biểu tượng trong Start menu.',
    tut_win_faq: 'Không thấy biểu tượng cài đặt? Có thể bạn đang chạy ứng dụng đã cài rồi — xem thỏa thích nhé!',
    badge_trending: 'Thịnh hành', badge_hot: 'HOT', badge_new: 'Mới',
    ep_n: 'Tập {n}',
    sub_android: 'APK · cài trực tiếp', sub_ios: 'Ứng dụng màn hình chính · không cần App Store',
    sub_mac: 'macOS 11+ · Apple Silicon', sub_win: 'Windows 10/11 · Chrome hoặc Edge',
    biz_h: 'Liên hệ hợp tác',
    biz_tg: 'Telegram',
    biz_line: 'LINE',
    biz_note: 'Cấp phép nội dung, hợp tác và quảng bá — liên hệ bất cứ lúc nào.',
    biz_copy: 'Sao chép',
    biz_show: 'Xem tài khoản',
    auth_login: 'Đăng nhập', auth_register: 'Đăng ký', auth_email: 'Email',
    auth_pass: 'Mật khẩu (tối thiểu 6)', auth_go: 'Xem tiếp với tư cách khách', auth_logout: 'Đăng xuất',
    auth_welcome: 'Chào mừng', auth_bad: 'Email hoặc mật khẩu sai', auth_exists: 'Email đã được đăng ký',
    share_h: 'Chia sẻ cho bạn bè', share_sub: 'Gửi liên kết — họ xem miễn phí, bạn ngầu hơn.',
    share_copy: 'Sao chép liên kết', share_native: 'Cách chia sẻ khác', share_nav: 'Chia sẻ',
    tap_play: 'Chạm để phát',
    auto_next: "Tự động phát tập tiếp theo",
    next_show: "Xem tiếp",
    next_show_play: "Phát sau {n}s",
    cancel: "Hủy",
    player_play: "Phát",
    player_pause: "Tạm dừng",
    enter_fullscreen: "Toàn màn hình",
    exit_fullscreen: "Thoát toàn màn hình",
    play_failed: "Không thể phát tập này. Vui lòng thử lại.",
    fullscreen_failed: "Không thể bật hoặc thoát toàn màn hình. Vui lòng thử lại.",
    ios_d1: 'BƯỚC 1 · Mở yt688.app bằng Safari (nhập vào thanh địa chỉ)',
    ios_d2: 'BƯỚC 2 · Chờ trang tải xong (thấy poster các bộ phim)',
    ios_d3: 'BƯỚC 3 · Nhấn nút Chia sẻ ở giữa đáy màn hình (biểu tượng: ô vuông mũi tên lên)',
    ios_d4: 'BƯỚC 4 · Kéo xuống trong menu và nhấn “Thêm vào Màn hình chính”',
    ios_d5: 'BƯỚC 5 · Nhấn “Thêm” ở góc phải — biểu tượng YT688 xuất hiện trên màn hình chính',
    ios_faq_1: 'H: Không thấy “Thêm vào Màn hình chính”? — Đ: Chỉ Safari mới có tính năng này, các trình duyệt khác trên iPhone không hỗ trợ.',
    ios_faq_2: 'H: Ứng dụng mở bằng tiếng Anh? — Đ: Nhấn biểu tượng quả cầu trên đầu trang để đổi ngôn ngữ (8 ngôn ngữ).',
    ios_faq_3: 'H: Muốn xóa? — Nhấn giữ biểu tượng trên màn hình chính → Xóa app.',
    and_faq_h: 'Cài đặt gặp lỗi?',
    and_faq_1: 'Bị trình quản lý chặn? Chọn “Vẫn cài đặt”. APK an toàn — chỉ tải trang chính thức của YT688.',
    and_faq_2: 'Không muốn cài APK? Mở trang bằng Chrome → menu → “Thêm vào Màn hình chính” để dùng toàn màn hình.',
    lang_title: 'Ngôn ngữ',
    foot_about: 'Phim ngắn hoạt hình AI, xem trên điện thoại. Tập mới mỗi ngày — cạn một chuyện tình chỉ trong giờ nghỉ trưa.',
    foot_explore: 'Khám phá', foot_company: 'Công ty', foot_support: 'Hỗ trợ', foot_follow: 'Theo dõi chúng tôi',
    f_all: 'Tất cả phim', f_about: 'Về chúng tôi', f_creator: 'Chương trình Creator', f_careers: 'Tuyển dụng',
    f_press: 'Báo chí', f_help: 'Trung tâm trợ giúp', f_terms: 'Điều khoản dịch vụ', f_privacy: 'Chính sách riêng tư',
    f_contact: 'Liên hệ', f_lang: 'Tiếng Việt',
    copyright: '© 2026 YT688. Toàn bộ phim là nội dung gốc AI.',
    ep_label: 'Tập {n}',
    ai_original: 'AI NGUYÊN BẢN'
  },
  ms: {
    nav_home: 'Laman Utama', nav_rank: 'Kedudukan', nav_genres: 'Genre', nav_mylist: 'Senarai Saya',
    search_ph: 'Cari drama…', coins: 'koin',
    watch_now: 'Tonton Sekarang', more_info: 'Maklumat Lanjut',
    sec_continue: 'Sambung Menonton', sec_trending: '🔥 Sedang Trending',
    sec_new: '✨ Baharu Minggu Ini', sec_done: '✅ Siap Sepenuhnya', sec_top10: '🏆 Top 10 Hari Ini',
    see_all: 'Lihat semua',
    tab_popular: 'Paling Popular', tab_rating: 'Penarafan Tertinggi', tab_new: 'Terbaharu',
    views: 'tontonan',
    browse_title: 'Layar mengikut Genre', mylist_title: 'Senarai Saya',
    empty_mylist: 'Masih kosong. Tekan ♥ pada mana-mana drama untuk simpan.',
    empty_grid: 'Tiada drama sepadan. Cuba genre lain.',
    no_results: 'Tiada hasil untuk “{q}”',
    ep_free: 'Percuma', ep_unlocked: 'Terbuka', eps_short: 'Ep', eps_total: 'episod',
    status_ongoing: 'Sedang Berjalan', status_completed: 'Siap',
    rating: 'penarafan',
    add_list: 'Tambah ke Senarai Saya', in_list: 'Dalam Senarai Saya', share: 'Kongsi', link_copied: '🔗 Pautan disalin',
    added_list: '❤️ Ditambah ke Senarai Saya', removed_list: 'Dibuang dari Senarai Saya',
    episodes_h: 'Episod', free_hint: 'Episod 1–{n} percuma. Buka yang lain dengan koin.',
    prev_ep: '‹ Sebelum', next_ep: 'Seterusnya ›',
    getapp: 'Dapatkan Aplikasi',
    getapp_sub: 'Pasang YT688 di telefon anda — skrin penuh, laju dan percuma.',
    banner_sub: 'Skrin penuh. Laju. Percuma.',
    apk_download: 'Muat Turun APK',
    apk_note: 'Benarkan pemasangan dari sumber tidak diketahui bila diminta.',
    apk_missing: 'APK sedang dibungkus — pasang aplikasi web dahulu.',
    install_pwa: 'Pasang Aplikasi',
    ios_step1: 'Buka toonreel dalam Safari',
    ios_step2: 'Tekan butang Kongsi',
    ios_step3: 'Pilih “Tambah ke Skrin Utama”',
    pwa_note: 'Aplikasi skrin utama berjalan skrin penuh dengan ikon anda seperti aplikasi sebenar.',
    scan_qr: 'Imbas untuk buka di telefon',
    feat_full: 'Pemain menegak skrin penuh',
    feat_fast: 'Terbuka serta-merta, boleh offline',
    feat_update: 'Episod baharu setiap hari',
    free_with_ads: 'Semua episod percuma — disokong oleh iklan.',
    ad_label: 'Iklan',
    ad_skip_in: 'Langkau dalam {n}s',
    ad_skip_now: 'Langkau Iklan ›',
    ad_demo_note: 'Slot iklan — sambungkan rangkaian anda dalam js/ads.js',
    dl_mac: 'Muat Turun untuk Mac',
    mac_note: 'Nyahzip dan seret YT688.app ke Applications. App tanpa tandatangan: klik kanan → Open pada pelancaran pertama.',
    mac_missing: 'Bina Mac sedang dibungkus — guna aplikasi web dahulu.',
    win_pwa_note: 'Klik Pasang dalam pelayar (ikon bar alamat) — YT688 dibuka dalam tetingkap sendiri seperti aplikasi asli.',
    dl_ipa: 'Muat Turun IPA',
    dl_win: 'Muat Turun untuk Windows',
    tutorial_h: '📖 Panduan Pemasangan',
    tut_android_1: 'Ketuk “Muat Turun APK” dalam kad di atas.',
    tut_android_2: 'Apabila telefon bertanya, benarkan “Install unknown apps” untuk pelayar anda.',
    tut_android_3: 'Buka fail yang dimuat turun dan ketuk Install.',
    tut_android_4: 'YT688 muncul di skrin utama — ketuk untuk menonton.',
    tut_android_faq: 'Tidak dapat dipasang? Pastikan tiada muat turun lain berjalan, kemudian cuba lagi. APK selamat — ia hanya memuatkan laman rasmi YT688.',
    tut_ios_4: 'Ketuk Tambah — ikon YT688 muncul di skrin utama. Buka untuk aplikasi skrin penuh.',
    tut_ios_faq: 'Gunakan Safari untuk langkah ini — pelayar lain di iOS tidak menyokong penambahan skrin utama.',
    tut_mac_1: 'Klik “Muat Turun untuk Mac” dalam kad di atas.',
    tut_mac_2: 'Nyahzip fail yang dimuat turun.',
    tut_mac_3: 'Seret YT688.app ke folder Applications.',
    tut_mac_4: 'Pelancaran pertama: klik kanan app → Open (pengesahan sekali untuk app tanpa tandatangan).',
    tut_mac_faq: 'Memerlukan macOS 11+ Apple Silicon. Mac Intel: gunakan pilihan “Pasang” dalam pelayar.',
    tut_win_1: 'Buka laman YT688 dalam Chrome atau Edge.',
    tut_win_2: 'Klik ikon pasang dalam bar alamat (atau menu ⋯ → Apps → Install this site as an app).',
    tut_win_3: 'Sahkan Pemasangan — YT688 dibuka dalam tetingkap sendiri dan mendapat ikon Start menu.',
    tut_win_faq: 'Tidak nampak ikon pasang? Anda mungkin sudah menjalankan app yang dipasang — tontonlah!',
    badge_trending: 'Trending', badge_hot: 'HOT', badge_new: 'Baru',
    ep_n: 'Episod {n}',
    sub_android: 'APK · pasang terus', sub_ios: 'App skrin utama · tanpa App Store',
    sub_mac: 'macOS 11+ · Apple Silicon', sub_win: 'Windows 10/11 · Chrome atau Edge',
    biz_h: 'Hubungi Perniagaan',
    biz_tg: 'Telegram',
    biz_line: 'LINE',
    biz_note: 'Untuk pelesenan kandungan, kerjasama dan promosi — hubungi kami bila-bila masa.',
    biz_copy: 'Salin',
    biz_show: 'Lihat akaun',
    auth_login: 'Log Masuk', auth_register: 'Daftar', auth_email: 'Emel',
    auth_pass: 'Kata laluan (min 6)', auth_go: 'Teruskan sebagai tetamu', auth_logout: 'Log Keluar',
    auth_welcome: 'Selamat datang', auth_bad: 'Emel atau kata laluan salah', auth_exists: 'Emel sudah didaftarkan',
    share_h: 'Kongsi dengan rakan', share_sub: 'Hantar pautan — dia tonton percuma, anda nampak hebat.',
    share_copy: 'Salin pautan', share_native: 'Cara kongsi lain', share_nav: 'Kongsi',
    tap_play: 'Ketuk untuk main',
    auto_next: "Main episod seterusnya secara automatik",
    next_show: "Seterusnya",
    next_show_play: "Main dalam {n} saat",
    cancel: "Batal",
    player_play: "Main",
    player_pause: "Jeda",
    enter_fullscreen: "Skrin penuh",
    exit_fullscreen: "Keluar skrin penuh",
    play_failed: "Episod ini tidak dapat dimainkan. Cuba lagi.",
    fullscreen_failed: "Tidak dapat masuk atau keluar skrin penuh. Cuba lagi.",
    ios_d1: 'LANGKAH 1 · Buka yt688.app dalam Safari (taip di bar alamat)',
    ios_d2: 'LANGKAH 2 · Tunggu halaman dimuatkan sepenuhnya (poster drama kelihatan)',
    ios_d3: 'LANGKAH 3 · Ketuk butang Kongsi di tengah bawah skrin (ikon: kotak dengan anak panah ke atas)',
    ios_d4: 'LANGKAH 4 · Leret ke bawah dalam menu dan ketuk “Tambah ke Skrin Utama”',
    ios_d5: 'LANGKAH 5 · Ketuk “Tambah” di kanan atas — ikon YT688 kini di skrin utama anda',
    ios_faq_1: 'S: Tak jumpa “Tambah ke Skrin Utama”? — J: Pilihan ini hanya ada dalam Safari. Browser lain pada iPhone tidak menyokongnya.',
    ios_faq_2: 'S: App dibuka dalam bahasa Inggeris? — J: Ketuk ikon glob di bar atas untuk tukar bahasa (8 bahasa).',
    ios_faq_3: 'S: Nak padam? — Tekan lama ikon skrin utama → Buang App.',
    and_faq_h: 'Masalah pemasangan?',
    and_faq_1: 'Disekat pengurus telefon? Pilih “Pasang juga”. APK selamat — ia hanya memuatkan laman rasmi YT688.',
    and_faq_2: 'Tak nak pasang APK? Buka laman dalam Chrome → menu → “Tambah ke Skrin Utama” untuk pengalaman skrin penuh yang sama.',
    lang_title: 'Bahasa',
    foot_about: 'Drama mikro animasi AI, dibuat khas untuk telefon anda. Episod baharu setiap hari — habiskan satu kisah cinta dalam rehat makan tengah hari.',
    foot_explore: 'Terokai', foot_company: 'Syarikat', foot_support: 'Sokongan', foot_follow: 'Ikuti Kami',
    f_all: 'Semua Drama', f_about: 'Tentang Kami', f_creator: 'Program Kreator', f_careers: 'Kerjaya',
    f_press: 'Kit Media', f_help: 'Pusat Bantuan', f_terms: 'Terma Perkhidmatan', f_privacy: 'Dasar Privasi',
    f_contact: 'Hubungi', f_lang: 'Bahasa Melayu',
    copyright: '© 2026 YT688. Semua drama ialah karya asli AI.',
    ep_label: 'EP {n}',
    ai_original: 'AI ASLI'
  },
  fil: {
    nav_home: 'Home', nav_rank: 'Ranking', nav_genres: 'Genre', nav_mylist: 'Listahan Ko',
    search_ph: 'Maghanap ng drama…', coins: 'coins',
    watch_now: 'Manood Na', more_info: 'Karagdagang Info',
    sec_continue: 'Ipagpatuloy ang Panonood', sec_trending: '🔥 Trending Ngayon',
    sec_new: '✨ Bago Ngayong Linggo', sec_done: '✅ Kumpletong Series', sec_top10: '🏆 Top 10 Ngayon',
    see_all: 'Tingnan lahat',
    tab_popular: 'Pinakasikat', tab_rating: 'Pinakamataas na Rating', tab_new: 'Mga Bago',
    views: 'views',
    browse_title: 'Mag-browse ayon sa Genre', mylist_title: 'Listahan Ko',
    empty_mylist: 'Wala pang laman. Pindutin ang ♥ sa kahit anong drama para i-save.',
    empty_grid: 'Walang tugma na drama. Sumubok ng ibang genre.',
    no_results: 'Walang resulta para sa “{q}”',
    ep_free: 'Libre', ep_unlocked: 'Naka-unlock', eps_short: 'Ep', eps_total: 'episodes',
    status_ongoing: 'Kasalukuyan', status_completed: 'Tapos na',
    rating: 'rating',
    add_list: 'Idagdag sa Listahan Ko', in_list: 'Nasa Listahan Ko', share: 'I-share', link_copied: '🔗 Nakopya ang link',
    added_list: '❤️ Naidagdag sa Listahan Ko', removed_list: 'Inalis sa Listahan Ko',
    episodes_h: 'Mga Episode', free_hint: 'Libre ang episodes 1–{n}. I-unlock ang iba gamit ang coins.',
    prev_ep: '‹ Nakaraan', next_ep: 'Susunod ›',
    getapp: 'Kunin ang App',
    getapp_sub: 'I-install ang YT688 sa mobile — full-screen, mabilis, at libre.',
    banner_sub: 'Full-screen. Mabilis. Libre.',
    apk_download: 'I-download ang APK',
    apk_note: 'Payagan ang pag-install mula sa unknown sources kapag na-prompt.',
    apk_missing: 'Inihahanda pa ang APK — i-install muna ang web version.',
    install_pwa: 'I-install ang App',
    ios_step1: 'Buksan ang toonreel sa Safari',
    ios_step2: 'Pindutin ang Share button',
    ios_step3: 'Piliin ang “Add to Home Screen”',
    pwa_note: 'Ang home-screen app ay full-screen na may sariling icon, parang native app.',
    scan_qr: 'I-scan para buksan sa mobile',
    feat_full: 'Full-screen vertical player',
    feat_fast: 'Madaragdag agad, gumagana offline',
    feat_update: 'Bagong episode araw-araw',
    free_with_ads: 'Libre ang lahat ng episodes — suportado ng ads.',
    ad_label: 'Ad',
    ad_skip_in: 'Laktawan pagkatapos ng {n}s',
    ad_skip_now: 'Laktawan ang Ad ›',
    ad_demo_note: 'Ad slot — ikonekta ang iyong network sa js/ads.js',
    dl_mac: 'I-download para sa Mac',
    mac_note: 'I-unzip at i-drag ang YT688.app sa Applications. Unsigned app: i-right-click → Open sa unang pagbukas.',
    mac_missing: 'Inihahanda pa ang Mac build — gamitin muna ang web app.',
    win_pwa_note: 'I-click ang Install sa browser (icon sa address bar) — bubuksan ang YT688 sa sariling window na parang native app.',
    dl_ipa: 'I-download ang IPA',
    dl_win: 'I-download para sa Windows',
    tutorial_h: '📖 Gabay sa Pag-install',
    tut_android_1: 'Pindutin ang “I-download ang APK” sa card sa itaas.',
    tut_android_2: 'Kapag nagtanong ang phone, payagan ang “Install unknown apps” para sa browser.',
    tut_android_3: 'Buksan ang na-download na file at pindutin ang Install.',
    tut_android_4: 'Lalabas ang YT688 sa home screen — pindutin para manood.',
    tut_android_faq: 'Hindi ma-install? Tiyaking walang ibang download na tumatakbo, subukan ulit. Ligtas ang APK — opisyal na YT688 site lang ang niloload nito.',
    tut_ios_4: 'Pindutin ang Add — lalabas ang YT688 icon sa home screen. Buksan para sa full-screen app.',
    tut_ios_faq: 'Gamitin ang Safari sa mga hakbang na ito — hindi suportado ng ibang browser sa iOS ang pagdagdag sa home screen.',
    tut_mac_1: 'I-click ang “I-download para sa Mac” sa card sa itaas.',
    tut_mac_2: 'I-unzip ang na-download na file.',
    tut_mac_3: 'I-drag ang YT688.app sa Applications folder.',
    tut_mac_4: 'Unang bukas: i-right-click ang app → Open (isang beses lang na kumpirmasyon para sa unsigned apps).',
    tut_mac_faq: 'Kailangan ng macOS 11+ sa Apple Silicon. Intel Mac: gamitin ang “Install” option sa browser.',
    tut_win_1: 'Buksan ang YT688 site sa Chrome o Edge.',
    tut_win_2: 'I-click ang install icon sa address bar (o menu ⋯ → Apps → Install this site as an app).',
    tut_win_3: 'Kumpirmahin ang Install — magbubukas ang YT688 sa sariling window at may sariling icon sa Start menu.',
    tut_win_faq: 'Walang install icon? Malamang naka-install na app ang gamit mo —Enjoy!',
    badge_trending: 'Trending', badge_hot: 'HOT', badge_new: 'Bago',
    ep_n: 'Episode {n}',
    sub_android: 'APK · direkta ang install', sub_ios: 'Home-screen app · walang App Store',
    sub_mac: 'macOS 11+ · Apple Silicon', sub_win: 'Windows 10/11 · Chrome o Edge',
    biz_h: 'Business Contact',
    biz_tg: 'Telegram',
    biz_line: 'LINE',
    biz_note: 'Para sa content licensing, cooperation at promotion — contact us anytime.',
    biz_copy: 'Kopyahin',
    biz_show: 'Ipakita ang account',
    auth_login: 'Mag-log in', auth_register: 'Mag-sign up', auth_email: 'Email',
    auth_pass: 'Password (min 6)', auth_go: 'Magpatuloy na bisita', auth_logout: 'Mag-log out',
    auth_welcome: 'Maligayang pagdating', auth_bad: 'Maling email o password', auth_exists: 'Nakarehistro na ang email',
    share_h: 'I-share sa mga kaibigan', share_sub: 'Ipadala ang link — manonood sila nang libre, magiging bida ka.',
    share_copy: 'Kopyahin ang link', share_native: 'Iba pang paraan mag-share', share_nav: 'I-share',
    tap_play: 'Pindutin para mag-play',
    auto_next: "Awtomatikong i-play ang susunod na episode",
    next_show: "Susunod",
    next_show_play: "Awtomatik sa loob ng {n} seg",
    cancel: "Kanselahin",
    player_play: "I-play",
    player_pause: "I-pause",
    enter_fullscreen: "Buong screen",
    exit_fullscreen: "Lumabas sa buong screen",
    play_failed: "Hindi ma-play ang episode na ito. Subukang muli.",
    fullscreen_failed: "Hindi mabuksan o maisara ang buong screen. Subukang muli.",
    ios_d1: 'HAKBANG 1 · Buksan ang yt688.app sa Safari (i-type sa address bar)',
    ios_d2: 'HAKBANG 2 · Hintaying mag-load nang tuloy ang pahina (makikita ang mga poster)',
    ios_d3: 'HAKBANG 3 · Pindutin ang Share button sa gitna ng ibaba (icon: square na may arrow pataas)',
    ios_d4: 'HAKBANG 4 · Mag-scroll pababa sa menu at pindutin ang “Add to Home Screen”',
    ios_d5: 'HAKBANG 5 · Pindutin ang “Add” sa kanang itaas — makikita na ang YT688 icon sa home screen',
    ios_faq_1: 'T: Hindi makita ang “Add to Home Screen”? — S: Safari lang ang may option na ito sa iPhone. Ibang browser ay hindi suportado.',
    ios_faq_2: 'T: English ang nakikita? — Pindutin ang globe icon sa itaas para magpalit ng wika (8 wika).',
    ios_faq_3: 'T: Paano burahin? — Pindutin nang matagal ang icon sa home screen → Remove App.',
    and_faq_h: 'May problema sa pag-install?',
    and_faq_1: 'Hinahadlangan ng phone manager? Piliin ang “Install anyway”. Ligtas ang APK — opisyal na YT688 site lang ang niloload.',
    and_faq_2: 'Ayaw mag-install? Buksan ang site sa Chrome → menu → “Add to Home screen” para sa parehong full-screen na karanasan.',
    lang_title: 'Wika',
    foot_about: 'Mga AI-animated micro drama para sa mobile. Bagong episode araw-araw — tapusin ang isang love story sa lunch break.',
    foot_explore: 'I-explore', foot_company: 'Kompanya', foot_support: 'Suporta', foot_follow: 'Sundan Kami',
    f_all: 'Lahat ng Drama', f_about: 'Tungkol sa Amin', f_creator: 'Creator Program', f_careers: 'Careers',
    f_press: 'Press Kit', f_help: 'Help Center', f_terms: 'Mga Tuntunin ng Serbisyo', f_privacy: 'Patakaran sa Privacy',
    f_contact: 'Makipag-ugnayan', f_lang: 'Filipino',
    copyright: '© 2026 YT688. Lahat ng drama ay AI-generated originals.',
    ep_label: 'EP {n}',
    ai_original: 'ORIHINAL NA AI'
  }
};

const VIEWER_TEXT = {
  "en": {
    "viewer_back_home": "Back to home",
    "viewer_center": "Account center",
    "viewer_library": "My library",
    "viewer_favorites": "Favorites",
    "viewer_history": "Watch history",
    "viewer_empty_history": "The series you watch will appear here.",
    "viewer_finished": "Finished",
    "viewer_account": "My account",
    "viewer_sync_note": "Keep your history and favorites across devices.",
    "viewer_name": "Username",
    "viewer_password": "Password",
    "viewer_confirm": "Confirm password",
    "viewer_import": "Import this device’s guest history and favorites",
    "viewer_imported": "History and favorites imported.",
    "viewer_close": "Close",
    "viewer_invalid_email": "Enter a valid email address.",
    "viewer_invalid_name": "Use a username of 1–60 characters.",
    "viewer_password_length": "Use a password of 8–128 printable characters.",
    "viewer_mismatch": "Passwords do not match.",
    "viewer_rate": "Too many attempts. Try again later.",
    "viewer_expired": "Your session has expired. Log in again.",
    "viewer_network": "Couldn’t reach the account service. Check your connection and try again.",
    "viewer_sync_failed": "Couldn’t sync your history or favorites. Please try again.",
    "viewer_request_failed": "Couldn’t complete this request. Please try again.",
    "viewer_storage": "Server storage is full. Your changes were not saved."
  },
  "zh": {
    "viewer_back_home": "返回首页",
    "viewer_center": "用户中心",
    "viewer_library": "我的",
    "viewer_favorites": "收藏",
    "viewer_history": "观看历史",
    "viewer_empty_history": "看过的剧会出现在这里。",
    "viewer_finished": "已看完",
    "viewer_account": "我的账号",
    "viewer_sync_note": "在不同设备上查看历史和收藏。",
    "viewer_name": "用户名",
    "viewer_password": "密码",
    "viewer_confirm": "确认密码",
    "viewer_import": "导入本机游客的历史和收藏",
    "viewer_imported": "已导入历史和收藏。",
    "viewer_close": "关闭",
    "viewer_invalid_email": "请输入有效的邮箱地址。",
    "viewer_invalid_name": "用户名需要 1 至 60 个可显示字符。",
    "viewer_password_length": "密码需要 8 至 128 个可显示字符。",
    "viewer_mismatch": "两次输入的密码不一致。",
    "viewer_rate": "尝试次数过多，请稍后再试。",
    "viewer_expired": "登录已过期，请重新登录。",
    "viewer_network": "无法连接账号服务，请检查网络后重试。",
    "viewer_sync_failed": "历史或收藏同步失败，请再试一次。",
    "viewer_request_failed": "本次操作失败，请重试。",
    "viewer_storage": "服务器空间已满，本次更改未保存。"
  },
  "zht": {
    "viewer_back_home": "返回首頁",
    "viewer_center": "使用者中心",
    "viewer_library": "我的",
    "viewer_favorites": "收藏",
    "viewer_history": "觀看紀錄",
    "viewer_empty_history": "看過的劇會出現在這裡。",
    "viewer_finished": "已看完",
    "viewer_account": "我的帳號",
    "viewer_sync_note": "在不同裝置上查看紀錄和收藏。",
    "viewer_name": "使用者名稱",
    "viewer_password": "密碼",
    "viewer_confirm": "確認密碼",
    "viewer_import": "匯入此裝置訪客的紀錄和收藏",
    "viewer_imported": "已匯入紀錄和收藏。",
    "viewer_close": "關閉",
    "viewer_invalid_email": "請輸入有效的電子郵件地址。",
    "viewer_invalid_name": "使用者名稱需有 1 至 60 個可顯示字元。",
    "viewer_password_length": "密碼需有 8 至 128 個可顯示字元。",
    "viewer_mismatch": "兩次輸入的密碼不一致。",
    "viewer_rate": "嘗試次數過多，請稍後再試。",
    "viewer_expired": "登入已過期，請重新登入。",
    "viewer_network": "無法連線到帳號服務，請檢查網路後重試。",
    "viewer_sync_failed": "紀錄或收藏同步失敗，請再試一次。",
    "viewer_request_failed": "這次操作失敗，請重試。",
    "viewer_storage": "伺服器空間已滿，這次變更未儲存。"
  },
  "id": {
    "viewer_back_home": "Kembali ke beranda",
    "viewer_center": "Pusat akun",
    "viewer_library": "Koleksi saya",
    "viewer_favorites": "Favorit",
    "viewer_history": "Riwayat tontonan",
    "viewer_empty_history": "Serial yang Anda tonton akan muncul di sini.",
    "viewer_finished": "Selesai ditonton",
    "viewer_account": "Akun saya",
    "viewer_sync_note": "Lihat riwayat dan favorit Anda di perangkat lain.",
    "viewer_name": "Nama pengguna",
    "viewer_password": "Kata sandi",
    "viewer_confirm": "Konfirmasi kata sandi",
    "viewer_import": "Impor riwayat dan favorit tamu dari perangkat ini",
    "viewer_imported": "Riwayat dan favorit berhasil diimpor.",
    "viewer_close": "Tutup",
    "viewer_invalid_email": "Masukkan alamat email yang valid.",
    "viewer_invalid_name": "Gunakan nama pengguna sepanjang 1–60 karakter.",
    "viewer_password_length": "Gunakan kata sandi sepanjang 8–128 karakter yang dapat ditampilkan.",
    "viewer_mismatch": "Kedua kata sandi tidak sama.",
    "viewer_rate": "Terlalu banyak percobaan. Coba lagi nanti.",
    "viewer_expired": "Sesi Anda telah berakhir. Silakan masuk lagi.",
    "viewer_network": "Layanan akun tidak dapat dihubungi. Periksa koneksi Anda dan coba lagi.",
    "viewer_sync_failed": "Riwayat atau favorit gagal disinkronkan. Coba lagi.",
    "viewer_request_failed": "Permintaan gagal diproses. Coba lagi.",
    "viewer_storage": "Penyimpanan server penuh. Perubahan Anda belum tersimpan."
  },
  "th": {
    "viewer_back_home": "กลับหน้าหลัก",
    "viewer_center": "ศูนย์บัญชี",
    "viewer_library": "คลังของฉัน",
    "viewer_favorites": "รายการโปรด",
    "viewer_history": "ประวัติการรับชม",
    "viewer_empty_history": "ซีรีส์ที่คุณดูจะปรากฏที่นี่",
    "viewer_finished": "ดูจบแล้ว",
    "viewer_account": "บัญชีของฉัน",
    "viewer_sync_note": "ดูประวัติและรายการโปรดบนอุปกรณ์อื่นได้",
    "viewer_name": "ชื่อผู้ใช้",
    "viewer_password": "รหัสผ่าน",
    "viewer_confirm": "ยืนยันรหัสผ่าน",
    "viewer_import": "นำเข้าประวัติและรายการโปรดของผู้เยี่ยมชมบนอุปกรณ์นี้",
    "viewer_imported": "นำเข้าประวัติและรายการโปรดแล้ว",
    "viewer_close": "ปิด",
    "viewer_invalid_email": "กรอกอีเมลให้ถูกต้อง",
    "viewer_invalid_name": "ใช้ชื่อผู้ใช้ที่มีความยาว 1–60 ตัวอักษร",
    "viewer_password_length": "ใช้รหัสผ่านที่มีอักขระที่แสดงผลได้ 8–128 ตัว",
    "viewer_mismatch": "รหัสผ่านทั้งสองช่องไม่ตรงกัน",
    "viewer_rate": "ลองหลายครั้งเกินไป โปรดลองใหม่ภายหลัง",
    "viewer_expired": "เซสชันหมดอายุแล้ว โปรดเข้าสู่ระบบอีกครั้ง",
    "viewer_network": "เชื่อมต่อบริการบัญชีไม่ได้ โปรดตรวจสอบเครือข่ายแล้วลองอีกครั้ง",
    "viewer_sync_failed": "ซิงค์ประวัติหรือรายการโปรดไม่ได้ โปรดลองอีกครั้ง",
    "viewer_request_failed": "ทำรายการไม่สำเร็จ โปรดลองอีกครั้ง",
    "viewer_storage": "พื้นที่จัดเก็บของเซิร์ฟเวอร์เต็ม ยังไม่ได้บันทึกการเปลี่ยนแปลง"
  },
  "vi": {
    "viewer_back_home": "Về trang chủ",
    "viewer_center": "Trung tâm tài khoản",
    "viewer_library": "Thư viện của tôi",
    "viewer_favorites": "Yêu thích",
    "viewer_history": "Lịch sử xem",
    "viewer_empty_history": "Phim bạn đã xem sẽ xuất hiện ở đây.",
    "viewer_finished": "Đã xem xong",
    "viewer_account": "Tài khoản của tôi",
    "viewer_sync_note": "Xem lịch sử và mục yêu thích trên các thiết bị của bạn.",
    "viewer_name": "Tên người dùng",
    "viewer_password": "Mật khẩu",
    "viewer_confirm": "Xác nhận mật khẩu",
    "viewer_import": "Nhập lịch sử và mục yêu thích của khách trên thiết bị này",
    "viewer_imported": "Đã nhập lịch sử và mục yêu thích.",
    "viewer_close": "Đóng",
    "viewer_invalid_email": "Nhập địa chỉ email hợp lệ.",
    "viewer_invalid_name": "Tên người dùng cần có từ 1 đến 60 ký tự.",
    "viewer_password_length": "Mật khẩu cần có từ 8 đến 128 ký tự hiển thị được.",
    "viewer_mismatch": "Hai mật khẩu không khớp.",
    "viewer_rate": "Bạn đã thử quá nhiều lần. Hãy thử lại sau.",
    "viewer_expired": "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
    "viewer_network": "Không thể kết nối đến dịch vụ tài khoản. Hãy kiểm tra kết nối và thử lại.",
    "viewer_sync_failed": "Không thể đồng bộ lịch sử hoặc mục yêu thích. Vui lòng thử lại.",
    "viewer_request_failed": "Không thể hoàn tất yêu cầu. Vui lòng thử lại.",
    "viewer_storage": "Bộ nhớ máy chủ đã đầy. Thay đổi của bạn chưa được lưu."
  },
  "ms": {
    "viewer_back_home": "Kembali ke laman utama",
    "viewer_center": "Pusat akaun",
    "viewer_library": "Koleksi saya",
    "viewer_favorites": "Kegemaran",
    "viewer_history": "Sejarah tontonan",
    "viewer_empty_history": "Siri yang anda tonton akan muncul di sini.",
    "viewer_finished": "Selesai ditonton",
    "viewer_account": "Akaun saya",
    "viewer_sync_note": "Lihat sejarah dan kegemaran anda pada peranti lain.",
    "viewer_name": "Nama pengguna",
    "viewer_password": "Kata laluan",
    "viewer_confirm": "Sahkan kata laluan",
    "viewer_import": "Import sejarah dan kegemaran tetamu daripada peranti ini",
    "viewer_imported": "Sejarah dan kegemaran telah diimport.",
    "viewer_close": "Tutup",
    "viewer_invalid_email": "Masukkan alamat e-mel yang sah.",
    "viewer_invalid_name": "Gunakan nama pengguna sepanjang 1–60 aksara.",
    "viewer_password_length": "Gunakan kata laluan sepanjang 8–128 aksara yang boleh dipaparkan.",
    "viewer_mismatch": "Kedua-dua kata laluan tidak sepadan.",
    "viewer_rate": "Terlalu banyak percubaan. Cuba lagi kemudian.",
    "viewer_expired": "Sesi anda telah tamat. Sila log masuk semula.",
    "viewer_network": "Perkhidmatan akaun tidak dapat dihubungi. Semak sambungan dan cuba lagi.",
    "viewer_sync_failed": "Sejarah atau kegemaran gagal disegerakkan. Sila cuba lagi.",
    "viewer_request_failed": "Permintaan gagal diproses. Sila cuba lagi.",
    "viewer_storage": "Storan pelayan penuh. Perubahan anda belum disimpan."
  },
  "fil": {
    "viewer_back_home": "Bumalik sa home",
    "viewer_center": "Aking account",
    "viewer_library": "Aklatan ko",
    "viewer_favorites": "Mga paborito",
    "viewer_history": "Kasaysayan ng panonood",
    "viewer_empty_history": "Lalabas dito ang mga seryeng pinanood mo.",
    "viewer_finished": "Natapos na",
    "viewer_account": "Account ko",
    "viewer_sync_note": "Makikita mo ang iyong history at mga paborito sa iba’t ibang device.",
    "viewer_name": "Username",
    "viewer_password": "Password",
    "viewer_confirm": "Kumpirmahin ang password",
    "viewer_import": "I-import ang history at mga paborito ng bisita sa device na ito",
    "viewer_imported": "Na-import ang history at mga paborito.",
    "viewer_close": "Isara",
    "viewer_invalid_email": "Maglagay ng wastong email address.",
    "viewer_invalid_name": "Gumamit ng username na may 1–60 character.",
    "viewer_password_length": "Gumamit ng password na may 8–128 character na maaaring ipakita.",
    "viewer_mismatch": "Hindi magkapareho ang mga password.",
    "viewer_rate": "Napakaraming pagtatangka. Subukan ulit mamaya.",
    "viewer_expired": "Nag-expire ang session mo. Mag-log in ulit.",
    "viewer_network": "Hindi makakonekta sa serbisyo ng account. Tingnan ang koneksyon at subukan ulit.",
    "viewer_sync_failed": "Hindi na-sync ang history o mga paborito. Subukan ulit.",
    "viewer_request_failed": "Hindi natuloy ang kahilingan. Subukan ulit.",
    "viewer_storage": "Puno ang storage ng server. Hindi nai-save ang iyong mga pagbabago."
  }
};
for (const [lang, strings] of Object.entries(VIEWER_TEXT)) Object.assign(I18N[lang], strings);

/* Genre names per language (keys mirror the genre strings used in SHOWS) */
const GENRE_I18N = {
  en: {},
  zh: { Romance: '爱情', Fantasy: '奇幻', Cultivation: '修仙', Action: '动作', 'Sci-Fi': '科幻', Drama: '剧情', Vampire: '吸血鬼', Revenge: '复仇', Adventure: '冒险', 'Slice of Life': '日常', Comedy: '喜剧' },
  zht: { Romance: '愛情', Fantasy: '奇幻', Cultivation: '修仙', Action: '動作', 'Sci-Fi': '科幻', Drama: '劇情', Vampire: '吸血鬼', Revenge: '復仇', Adventure: '冒險', 'Slice of Life': '日常', Comedy: '喜劇' }, /* English uses raw genre strings */
  id: { Romance: 'Romansa', Fantasy: 'Fantasi', Cultivation: 'Kultivasi', Action: 'Aksi', 'Sci-Fi': 'Fiksi Ilmiah', Drama: 'Drama', Vampire: 'Vampir', Revenge: 'Balas Dendam', Adventure: 'Petualangan', 'Slice of Life': 'Kisah Sehari-hari', Comedy: 'Komedi' },
  th: { Romance: 'โรแมนซ์', Fantasy: 'แฟนตาซี', Cultivation: 'บำเพ็ญเซียน', Action: 'แอ็กชัน', 'Sci-Fi': 'ไซไฟ', Drama: 'ดราม่า', Vampire: 'แวมไพร์', Revenge: 'แก้แค้น', Adventure: 'ผจญภัย', 'Slice of Life': 'ชีวิตประจำวัน', Comedy: 'ตลก' },
  vi: { Romance: 'Tình cảm', Fantasy: 'Giả tưởng', Cultivation: 'Tu tiên', Action: 'Hành động', 'Sci-Fi': 'Khoa huyễn', Drama: 'Chính kịch', Vampire: 'Ma cà rồng', Revenge: 'Trả thù', Adventure: 'Phiêu lưu', 'Slice of Life': 'Đời thường', Comedy: 'Hài hước' },
  ms: { Romance: 'Romansa', Fantasy: 'Fantasi', Cultivation: 'Kultivasi', Action: 'Aksi', 'Sci-Fi': 'Fiksyen Sains', Drama: 'Drama', Vampire: 'Vampir', Revenge: 'Balas Dendam', Adventure: 'Pengembaraan', 'Slice of Life': 'Kehidupan Harian', Comedy: 'Komedi' },
  fil: { Romance: 'Romansa', Fantasy: 'Pantasya', Cultivation: 'Cultivation', Action: 'Aksyon', 'Sci-Fi': 'Sci-Fi', Drama: 'Drama', Vampire: 'Bampira', Revenge: 'Paghihiganti', Adventure: 'Abentura', 'Slice of Life': 'Pang-araw-araw', Comedy: 'Komedya' }
};

const HOME_COPY = {
  en: {
    "watch_pick_episode": "Choose episode",
    "discovery_reversals": "A different life",
    "discovery_survival": "Surviving the apocalypse",
    "discovery_family": "Family stories",
    "editor_picks": "Editor's picks",
    "high_rated": "Highest rated",
    "shortest_series": "Shortest series",
    "completed_series": "Completed series",
    "nav_collections": "Collections",
    "episode_number": "Episode {n}",
    "resume_now": "Continue watching",
    "series_details": "Series details",
    "feature_section": "Featured series",
    "choose_feature": "Choose a featured series",
    "search_label": "Search series",
    "language_label": "Language",
    "theme_label": "Change theme",
    "f_contact": "Contact",
    "home_intro": "AI short dramas. Watch an episode or find your next series.",
    "watch_episode": "Watch episode {n}"
  },
  zh: {
    "watch_pick_episode": "选集",
    "discovery_reversals": "换一种人生",
    "discovery_survival": "末日求生",
    "discovery_family": "一家人的故事",
    "editor_picks": "编辑精选",
    "high_rated": "高分剧集",
    "shortest_series": "从短篇看起",
    "completed_series": "已完结剧集",
    "nav_collections": "选剧榜",
    "episode_number": "第 {n} 集",
    "resume_now": "继续观看",
    "series_details": "剧情详情",
    "feature_section": "精选剧集",
    "choose_feature": "切换推荐剧集",
    "search_label": "搜索短剧",
    "language_label": "语言",
    "theme_label": "切换主题",
    "f_contact": "联系我们",
    "home_intro": "看一集 AI 短剧，发现下一部想追的故事。",
    "watch_episode": "看第 {n} 集"
  },
  zht: {
    "watch_pick_episode": "選集",
    "discovery_reversals": "換一種人生",
    "discovery_survival": "末日求生",
    "discovery_family": "一家人的故事",
    "editor_picks": "編輯精選",
    "high_rated": "高分劇集",
    "shortest_series": "從短篇看起",
    "completed_series": "已完結劇集",
    "nav_collections": "選劇榜",
    "episode_number": "第 {n} 集",
    "resume_now": "繼續觀看",
    "series_details": "劇情詳情",
    "feature_section": "精選劇集",
    "choose_feature": "切換推薦劇集",
    "search_label": "搜尋短劇",
    "language_label": "語言",
    "theme_label": "切換主題",
    "f_contact": "聯絡我們",
    "home_intro": "看一集 AI 短劇，發現下一部想追的故事。",
    "watch_episode": "看第 {n} 集"
  },
  id: {
    "watch_pick_episode": "Pilih episode",
    "discovery_reversals": "Hidup yang berbeda",
    "discovery_survival": "Bertahan di akhir dunia",
    "discovery_family": "Kisah keluarga",
    "editor_picks": "Pilihan editor",
    "high_rated": "Rating tertinggi",
    "shortest_series": "Serial terpendek",
    "completed_series": "Serial tamat",
    "nav_collections": "Koleksi",
    "episode_number": "Episode {n}",
    "resume_now": "Lanjutkan menonton",
    "series_details": "Detail cerita",
    "feature_section": "Serial pilihan",
    "choose_feature": "Pilih serial unggulan",
    "search_label": "Cari drama",
    "language_label": "Bahasa",
    "theme_label": "Ubah tema",
    "f_contact": "Hubungi kami",
    "home_intro": "Drama pendek AI. Tonton satu episode atau temukan serial berikutnya.",
    "watch_episode": "Tonton episode {n}"
  },
  th: {
    "watch_pick_episode": "เลือกตอน",
    "discovery_reversals": "เมื่อชีวิตพลิกผัน",
    "discovery_survival": "เอาชีวิตรอดในวันสิ้นโลก",
    "discovery_family": "เรื่องราวของครอบครัว",
    "editor_picks": "บรรณาธิการแนะนำ",
    "high_rated": "คะแนนสูงสุด",
    "shortest_series": "ซีรีส์ตอนน้อย",
    "completed_series": "ซีรีส์จบแล้ว",
    "nav_collections": "รวมซีรีส์",
    "episode_number": "ตอนที่ {n}",
    "resume_now": "ดูต่อ",
    "series_details": "เรื่องย่อ",
    "feature_section": "ซีรีส์แนะนำ",
    "choose_feature": "เลือกซีรีส์แนะนำ",
    "search_label": "ค้นหาซีรีส์",
    "language_label": "ภาษา",
    "theme_label": "เปลี่ยนธีม",
    "f_contact": "ติดต่อเรา",
    "home_intro": "ซีรีส์สั้น AI ดูหนึ่งตอนแล้วค้นพบเรื่องใหม่ที่อยากติดตาม",
    "watch_episode": "ดูตอนที่ {n}"
  },
  vi: {
    "watch_pick_episode": "Chọn tập",
    "discovery_reversals": "Khi cuộc đời rẽ lối",
    "discovery_survival": "Sinh tồn thời tận thế",
    "discovery_family": "Chuyện gia đình",
    "editor_picks": "Biên tập viên chọn",
    "high_rated": "Điểm cao nhất",
    "shortest_series": "Ít tập nhất",
    "completed_series": "Phim đã hoàn thành",
    "nav_collections": "Bộ sưu tập",
    "episode_number": "Tập {n}",
    "resume_now": "Xem tiếp",
    "series_details": "Chi tiết phim",
    "feature_section": "Phim nổi bật",
    "choose_feature": "Chọn phim nổi bật",
    "search_label": "Tìm phim",
    "language_label": "Ngôn ngữ",
    "theme_label": "Đổi giao diện",
    "f_contact": "Liên hệ",
    "home_intro": "Phim ngắn AI. Xem một tập và tìm bộ phim bạn muốn theo dõi tiếp.",
    "watch_episode": "Xem tập {n}"
  },
  ms: {
    "watch_pick_episode": "Pilih episod",
    "discovery_reversals": "Hidup yang berbeza",
    "discovery_survival": "Bertahan di akhir dunia",
    "discovery_family": "Kisah keluarga",
    "editor_picks": "Pilihan editor",
    "high_rated": "Rating tertinggi",
    "shortest_series": "Siri terpendek",
    "completed_series": "Siri tamat",
    "nav_collections": "Koleksi",
    "episode_number": "Episod {n}",
    "resume_now": "Teruskan menonton",
    "series_details": "Butiran cerita",
    "feature_section": "Siri pilihan",
    "choose_feature": "Pilih siri pilihan",
    "search_label": "Cari drama",
    "language_label": "Bahasa",
    "theme_label": "Tukar tema",
    "f_contact": "Hubungi kami",
    "home_intro": "Drama pendek AI. Tonton satu episod atau temui siri seterusnya.",
    "watch_episode": "Tonton episod {n}"
  },
  fil: {
    "watch_pick_episode": "Pumili ng episode",
    "discovery_reversals": "Ibang buhay",
    "discovery_survival": "Kaligtasan sa katapusan ng mundo",
    "discovery_family": "Mga kuwento ng pamilya",
    "editor_picks": "Pinili ng editor",
    "high_rated": "Pinakamataas ang rating",
    "shortest_series": "Pinakamaikling serye",
    "completed_series": "Mga kumpletong serye",
    "nav_collections": "Mga koleksyon",
    "episode_number": "Episode {n}",
    "resume_now": "Ipagpatuloy ang panonood",
    "series_details": "Detalye ng kuwento",
    "feature_section": "Tampok na serye",
    "choose_feature": "Pumili ng tampok na serye",
    "search_label": "Maghanap ng drama",
    "language_label": "Wika",
    "theme_label": "Palitan ang tema",
    "f_contact": "Makipag-ugnayan",
    "home_intro": "Maiikling AI drama. Manood ng isang episode o hanapin ang susunod mong serye.",
    "watch_episode": "Panoorin ang episode {n}"
  }
};
for (const [lang, strings] of Object.entries(HOME_COPY)) Object.assign(I18N[lang], strings);

/* Catalog text for the published Chinese series in both supported scripts. */
const CHINESE_SHOW_COPY = {
  u01: {
    zh: {"title": "东北异事之出马诡堂", "tagline": "爷爷的徒弟守着东北堂口，最不怕的就是闹鬼。", "desc": "跟着爷爷学本事的徒弟守着东北的出马堂口。别人避之不及的鬼怪异事，是他要面对的日常。"},
    zht: {"title": "東北異事之出馬詭堂", "tagline": "爺爺的徒弟守著東北堂口，最不怕的就是鬧鬼。", "desc": "跟著爺爺學本事的徒弟守著東北的出馬堂口。別人避之不及的鬼怪異事，是他要面對的日常。"}
  },
  u02: {
    zh: {"title": "一身腱子肉，乱世做谋臣", "tagline": "穿到乱世，他偏要靠脑子吃饭。", "desc": "一身肌肉的健身青年穿越古代，给自己选的行当却是谋臣。到了动辄拔刀的乱世，力气和谋略都派上了用场。"},
    zht: {"title": "一身腱子肉，亂世做謀臣", "tagline": "穿到亂世，他偏要靠腦子吃飯。", "desc": "一身肌肉的健身青年穿越古代，給自己選的行當卻是謀臣。到了動輒拔刀的亂世，力氣和謀略都派上了用場。"}
  },
  u03: {
    zh: {"title": "乌鸦掉进凤凰窝，我成了冥凤小公主", "tagline": "一只乌鸦，成了凤凰一族的小公主。", "desc": "乌鸦误入凤凰窝，被凤凰一族养大。众人眼中的异类，竟带着冥凤的身份。"},
    zht: {"title": "烏鴉掉進鳳凰窩，我成了冥鳳小公主", "tagline": "一隻烏鴉，成了鳳凰一族的小公主。", "desc": "烏鴉誤入鳳凰窩，被鳳凰一族養大。眾人眼中的異類，竟帶著冥鳳的身份。"}
  },
  u04: {
    zh: {"title": "蚀骨罪", "tagline": "从千金到清洁工，她回来清算旧账。", "desc": "昔日千金落到从头谋生的境地。再与旧人相逢，她要把落在自己身上的伤害一笔笔讨回来。"},
    zht: {"title": "蝕骨罪", "tagline": "從千金到清潔工，她回來清算舊賬。", "desc": "昔日千金落到從頭謀生的境地。再與舊人相逢，她要把落在自己身上的傷害一筆筆討回來。"}
  },
  u05: {
    zh: {"title": "鲨口逃生", "tagline": "婚礼当天，她被扔进了鲨鱼出没的海里。", "desc": "本该是婚礼的一天，却成了一场求生。把她扔下海的人以为一切已经结束，她却从鲨口游了回来。"},
    zht: {"title": "鯊口逃生", "tagline": "婚禮當天，她被扔進了鯊魚出沒的海裡。", "desc": "本該是婚禮的一天，卻成了一場求生。把她扔下海的人以為一切已經結束，她卻從鯊口游了回來。"}
  },
  u06: {
    zh: {"title": "摊牌了我真的有系统", "tagline": "别人笑他痴人说梦，直到系统给出了第一项奖励。", "desc": "每完成一次任务，他就能从神秘系统换来改变现实的科技。曾经嘲笑他的家人还没回过神来，国家已经注意到了这些发明。"},
    zht: {"title": "攤牌了我真的有系統", "tagline": "別人笑他痴人說夢，直到系統給出了第一項獎勵。", "desc": "每完成一次任務，他就能從神秘系統換來改變現實的科技。曾經嘲笑他的家人還沒回過神來，國家已經注意到了這些發明。"}
  },
  u08: {
    zh: {"title": "永冬之下，冻土之上", "tagline": "天寒地冻，一辆破房车成了最后的堡垒。", "desc": "世界陷入漫长的寒冬。极寒里，他把一辆破旧房车当作栖身之处，开着它在冻土上求生。"},
    zht: {"title": "永冬之下，凍土之上", "tagline": "天寒地凍，一輛破房車成了最後的堡壘。", "desc": "世界陷入漫長的寒冬。極寒里，他把一輛破舊房車當作棲身之處，開著它在凍土上求生。"}
  },
  u09: {
    zh: {"title": "重生！丑小鸭逆袭成了万人迷", "tagline": "活过一次，她决定自己来写结局。", "desc": "曾经默默无闻的女孩得以重生。这次她不再按别人的规矩生活，也渐渐成为众人目光的焦点。"},
    zht: {"title": "重生！醜小鴨逆襲成了萬人迷", "tagline": "活過一次，她決定自己來寫結局。", "desc": "曾經默默無聞的女孩得以重生。這次她不再按別人的規矩生活，也漸漸成為眾人目光的焦點。"}
  },
  u10: {
    zh: {"title": "乡下来的掌上明珠", "tagline": "从乡下来，她也可以被捧在手心。", "desc": "一位来自乡下的女孩，走进与过去迥然不同的生活，成了备受疼爱的掌上明珠。"},
    zht: {"title": "鄉下來的掌上明珠", "tagline": "從鄉下來，她也可以被捧在手心。", "desc": "一位來自鄉下的女孩，走進與過去迥然不同的生活，成了備受疼愛的掌上明珠。"}
  },
  u11: {
    zh: {"title": "伪人降临！我是全场唯一预言家。", "tagline": "伪人降临，只有一个人能预知。", "desc": "当伪人出现在人群之中，一位唯一的预言家必须面对自己预见的危机。"},
    zht: {"title": "偽人降臨！我是全場唯一預言家。", "tagline": "偽人降臨，只有一個人能預知。", "desc": "當偽人出現在人群之中，一位唯一的預言家必須面對自己預見的危機。"}
  },
  u12: {
    zh: {"title": "全民双人求生：升级木屋校花贴贴", "tagline": "全民双人求生，从一座小木屋开始。", "desc": "他与校花结成求生搭档，一边升级木屋，一边在共同生活中拉近距离。"},
    zht: {"title": "全民雙人求生：升級木屋校花貼貼", "tagline": "全民雙人求生，從一座小木屋開始。", "desc": "他與校花結成求生搭檔，一邊升級木屋，一邊在共同生活中拉近距離。"}
  },
  u13: {
    zh: {"title": "全民神祗，我靠提取万物独自升级", "tagline": "人人都能成神，他靠提取万物独自升级。", "desc": "在全民神祇的世界里，他掌握了从万物中提取力量的本事，独自走上升级之路。"},
    zht: {"title": "全民神祗，我靠提取萬物獨自升級", "tagline": "人人都能成神，他靠提取萬物獨自升級。", "desc": "在全民神祇的世界里，他掌握了從萬物中提取力量的本事，獨自走上升級之路。"}
  },
  u14: {
    zh: {"title": "全球冰封：我打造了末日安全屋！", "tagline": "全球冰封，先给自己造一座安全屋。", "desc": "当极寒席卷世界，他把求生的希望寄托在亲手打造的安全屋上。"},
    zht: {"title": "全球冰封：我打造了末日安全屋！", "tagline": "全球冰封，先給自己造一座安全屋。", "desc": "當極寒席捲世界，他把求生的希望寄託在親手打造的安全屋上。"}
  },
  u15: {
    zh: {"title": "公路求生榜一说他要走到公路尽头", "tagline": "公路求生榜第一，偏要跑到终点。", "desc": "在以公路为赛场的求生世界里，排在榜首的人仍有一个目标：走到这条路的尽头。"},
    zht: {"title": "公路求生榜一說他要走到公路盡頭", "tagline": "公路求生榜第一，偏要跑到終點。", "desc": "在以公路為賽場的求生世界里，排在榜首的人仍有一個目標：走到這條路的盡頭。"}
  },
  u16: {
    zh: {"title": "凛冬末世：开着房车到处浪", "tagline": "开着房车闯进冻土尽头。", "desc": "凛冬把世界变成荒原，一辆能住也能走的房车，成了他在末世四处闯荡的依靠。"},
    zht: {"title": "凜冬末世：開著房車到處浪", "tagline": "開著房車闖進凍土盡頭。", "desc": "凜冬把世界變成荒原，一輛能住也能走的房車，成了他在末世四處闖蕩的依靠。"}
  },
  u17: {
    zh: {"title": "凡人百世书", "tagline": "凡人的一生，写进百世。", "desc": "一部围绕凡人与百世展开的奇幻短剧。"},
    zht: {"title": "凡人百世書", "tagline": "凡人的一生，寫進百世。", "desc": "一部圍繞凡人與百世展開的奇幻短劇。"}
  },
  u18: {
    zh: {"title": "反相之地", "tagline": "十一集，走进反相之地。", "desc": "一部以反相之地为题的修仙短剧，全剧共十一集。"},
    zht: {"title": "反相之地", "tagline": "十一集，走進反相之地。", "desc": "一部以反相之地為題的修仙短劇，全劇共十一集。"}
  },
  u19: {
    zh: {"title": "大将军扛楼养活百万大军", "tagline": "为了养活百万兵，他连楼都扛。", "desc": "大将军肩上的重担，是百万将士的生计。连楼都能扛走的力气，成了他养兵的本钱。"},
    zht: {"title": "大將軍扛樓養活百萬大軍", "tagline": "為了養活百萬兵，他連樓都扛。", "desc": "大將軍肩上的重擔，是百萬將士的生計。連樓都能扛走的力氣，成了他養兵的本錢。"}
  },
  u20: {
    zh: {"title": "天才机甲师", "tagline": "机甲师的天赋，要在钢铁之间见分晓。", "desc": "一位天才机甲师走进机甲的世界。这是一部融合科幻与冒险的短剧。"},
    zht: {"title": "天才機甲師", "tagline": "機甲師的天賦，要在鋼鐵之間見分曉。", "desc": "一位天才機甲師走進機甲的世界。這是一部融合科幻與冒險的短劇。"}
  },
  u21: {
    zh: {"title": "天灾末世，她囤满物资后所向披靡！", "tagline": "天灾来临前，她先把物资囤满。", "desc": "灾变打乱了原本的生活，她靠事先囤下的物资，在末世里站稳脚跟。"},
    zht: {"title": "天災末世，她囤滿物資後所向披靡！", "tagline": "天災來臨前，她先把物資囤滿。", "desc": "災變打亂了原本的生活，她靠事先囤下的物資，在末世里站穩腳跟。"}
  },
  u22: {
    zh: {"title": "天降萌娃，奶爸开店致富", "tagline": "带娃、开店，奶爸的日子一起开张。", "desc": "萌娃突然闯进生活，一位奶爸也开始了自己的开店生意。育儿和致富，从此成了同一份日程。"},
    zht: {"title": "天降萌娃，奶爸開店致富", "tagline": "帶娃、開店，奶爸的日子一起開張。", "desc": "萌娃突然闖進生活，一位奶爸也開始了自己的開店生意。育兒和致富，從此成了同一份日程。"}
  },
  u23: {
    zh: {"title": "宝星行", "tagline": "宝星行", "desc": "已完结的剧情长剧，全剧共三百一十八集。"},
    zht: {"title": "寶星行", "tagline": "寶星行", "desc": "已完結的劇情長劇，全劇共三百一十八集。"}
  },
  u24: {
    zh: {"title": "御兽时代", "tagline": "当御兽成为一个时代。", "desc": "在以御兽为主题的世界中展开的奇幻冒险，融合了科幻与御兽题材。"},
    zht: {"title": "御獸時代", "tagline": "當御獸成為一個時代。", "desc": "在以御獸為主題的世界中展開的奇幻冒險，融合了科幻與御獸題材。"}
  },
  u25: {
    zh: {"title": "御狐", "tagline": "一段关于御狐的奇幻故事。", "desc": "以御狐为题展开的奇幻长剧，全剧共二百四十集。"},
    zht: {"title": "御狐", "tagline": "一段關於御狐的奇幻故事。", "desc": "以御狐為題展開的奇幻長劇，全劇共二百四十集。"}
  },
  u26: {
    zh: {"title": "惊悚游戏：我只是有亿点点钱", "tagline": "进了惊悚游戏，亿点点钱也能派上用场。", "desc": "一位手握巨款的玩家踏进惊悚游戏，试着用自己的独特优势应付接连而来的挑战。"},
    zht: {"title": "驚悚游戲：我只是有億點點錢", "tagline": "進了驚悚游戲，億點點錢也能派上用場。", "desc": "一位手握巨款的玩家踏進驚悚游戲，試著用自己的獨特優勢應付接連而來的挑戰。"}
  },
  u27: {
    zh: {"title": "我只是大学生，办案才是副业", "tagline": "主业是读大学，副业才是办案。", "desc": "一位看似平常的大学生，在课业之外还要处理案件。校园生活与办案成了他的双重日常。"},
    zht: {"title": "我只是大學生，辦案才是副業", "tagline": "主業是讀大學，副業才是辦案。", "desc": "一位看似平常的大學生，在課業之外還要處理案件。校園生活與辦案成了他的雙重日常。"}
  },
  u28: {
    zh: {"title": "我就是丧尸之王", "tagline": "当丧尸之王成了故事的主角。", "desc": "这部末世动作短剧从丧尸之王的视角展开冒险。"},
    zht: {"title": "我就是喪屍之王", "tagline": "當喪屍之王成了故事的主角。", "desc": "這部末世動作短劇從喪屍之王的視角展開冒險。"}
  },
  u29: {
    zh: {"title": "我李长生重回八零，赶山狩猎养妻女", "tagline": "重回八十年代，进山打猎养妻女。", "desc": "李长生回到八十年代，把赶山狩猎当作谋生的手艺，要亲手撑起妻女的生活。"},
    zht: {"title": "我李長生重回八零，趕山狩獵養妻女", "tagline": "重回八十年代，進山打獵養妻女。", "desc": "李長生回到八十年代，把趕山狩獵當作謀生的手藝，要親手撐起妻女的生活。"}
  },
  u30: {
    zh: {"title": "我海洛薇兹，在韩国贵族学院假扮千金", "tagline": "她在韩国贵族学院，借了一个千金身份。", "desc": "海洛薇兹以假千金的身份进入贵族学院。校园生活里，她必须应付这个身份带来的一切。"},
    zht: {"title": "我海洛薇茲，在韓國貴族學院假扮千金", "tagline": "她在韓國貴族學院，借了一個千金身份。", "desc": "海洛薇茲以假千金的身份進入貴族學院。校園生活里，她必須應付這個身份帶來的一切。"}
  },
  u31: {
    zh: {"title": "末世度假酒店", "tagline": "末世里的度假酒店，能留住怎样的生活？", "desc": "一部以末世度假酒店为背景的科幻冒险短剧。"},
    zht: {"title": "末世度假酒店", "tagline": "末世里的度假酒店，能留住怎樣的生活？", "desc": "一部以末世度假酒店為背景的科幻冒險短劇。"}
  },
  u32: {
    zh: {"title": "末世轮回：我以尸躯化神明", "tagline": "末世轮回里，他要从尸躯走到神位。", "desc": "在不断轮回的末世中，主角以一副尸躯踏上化为神明的道路。"},
    zht: {"title": "末世輪回：我以屍軀化神明", "tagline": "末世輪回里，他要從屍軀走到神位。", "desc": "在不斷輪回的末世中，主角以一副屍軀踏上化為神明的道路。"}
  },
  u33: {
    zh: {"title": "末世选择，从解析神明开始成神", "tagline": "末世里的成神之路，从解析神明开始。", "desc": "面对末世中的选择，主角试图先理解神明的力量，再走上属于自己的成神之路。"},
    zht: {"title": "末世選擇，從解析神明開始成神", "tagline": "末世里的成神之路，從解析神明開始。", "desc": "面對末世中的選擇，主角試圖先理解神明的力量，再走上屬於自己的成神之路。"}
  },
  u34: {
    zh: {"title": "末日来临：囤货癖的她又赢麻啦！", "tagline": "末日到了，她的囤货终于派上了用场。", "desc": "面对突然降临的末日，这位爱囤货的女性靠提前备好的物资获得求生优势。"},
    zht: {"title": "末日來臨：囤貨癖的她又贏麻啦！", "tagline": "末日到了，她的囤貨終於派上了用場。", "desc": "面對突然降臨的末日，這位愛囤貨的女性靠提前備好的物資獲得求生優勢。"}
  },
  u35: {
    zh: {"title": "末日漂流：从小木筏开始无限升级", "tagline": "一块小木筏，也能一路升级。", "desc": "末日来临，主角从漂流的小木筏上起步，靠不断升级改善自己的生存条件。"},
    zht: {"title": "末日漂流：從小木筏開始無限升級", "tagline": "一塊小木筏，也能一路升級。", "desc": "末日來臨，主角從漂流的小木筏上起步，靠不斷升級改善自己的生存條件。"}
  },
  u36: {
    zh: {"title": "末日疯子：尸潮之下", "tagline": "尸潮压境，末日里还剩下什么？", "desc": "一部以尸潮下的末日求生为背景的科幻冒险短剧。"},
    zht: {"title": "末日瘋子：屍潮之下", "tagline": "屍潮壓境，末日里還剩下甚麼？", "desc": "一部以屍潮下的末日求生為背景的科幻冒險短劇。"}
  },
  u37: {
    zh: {"title": "末日觉醒，我的神级选择", "tagline": "末日觉醒之后，每一次选择都有了分量。", "desc": "主角在末日觉醒了神级选择能力，必须靠一次次抉择走出自己的生路。"},
    zht: {"title": "末日覺醒，我的神級選擇", "tagline": "末日覺醒之後，每一次選擇都有了分量。", "desc": "主角在末日覺醒了神級選擇能力，必須靠一次次抉擇走出自己的生路。"}
  },
  u38: {
    zh: {"title": "来自未来的女儿", "tagline": "眼前的女孩说，她是来自未来的女儿。", "desc": "当来自未来的女儿出现在眼前，亲情和原本的人生轨迹发生了交集。"},
    zht: {"title": "來自未來的女兒", "tagline": "眼前的女孩說，她是來自未來的女兒。", "desc": "當來自未來的女兒出現在眼前，親情和原本的人生軌跡發生了交集。"}
  },
  u39: {
    zh: {"title": "死囚营杀敌就能加点", "tagline": "困在死囚营，杀敌却能让他加点。", "desc": "身在死囚营的主角发现，击败敌人便能增强自己的能力。从此每一次交锋都和活下去有关。"},
    zht: {"title": "死囚營殺敵就能加點", "tagline": "困在死囚營，殺敵卻能讓他加點。", "desc": "身在死囚營的主角發現，擊敗敵人便能增強自己的能力。從此每一次交鋒都和活下去有關。"}
  },
  u40: {
    zh: {"title": "永夜苟神：十万住户供我发育", "tagline": "永夜降临，他靠十万住户悄悄成长。", "desc": "在漫长的黑夜里，十万住户成为主角积蓄力量、谋求生存的依靠。"},
    zht: {"title": "永夜苟神：十萬住戶供我發育", "tagline": "永夜降臨，他靠十萬住戶悄悄成長。", "desc": "在漫長的黑夜裡，十萬住戶成為主角積蓄力量、謀求生存的依靠。"}
  },
  u41: {
    zh: {"title": "满朝文武都以为我败家", "tagline": "他每花一笔，满朝文武都替他心疼。", "desc": "朝堂上人人认定他在败家，他的所作所为也由此引出一连串误会。"},
    zht: {"title": "滿朝文武都以為我敗家", "tagline": "他每花一筆，滿朝文武都替他心疼。", "desc": "朝堂上人人認定他在敗家，他的所作所為也由此引出一連串誤會。"}
  },
  u42: {
    zh: {"title": "狩猎86，兴安岭猎人传", "tagline": "回到一九八六，走进兴安岭猎人的山林。", "desc": "以一九八六年的兴安岭为舞台，讲述猎人在山林中的狩猎生涯。"},
    zht: {"title": "狩獵86，興安嶺獵人傳", "tagline": "回到一九八六，走進興安嶺獵人的山林。", "desc": "以一九八六年的興安嶺為舞台，講述獵人在山林中的狩獵生涯。"}
  },
  u43: {
    zh: {"title": "空间囤货！我有四合院末世求生", "tagline": "一座四合院，一方空间，都是末世的底气。", "desc": "面对末世，主角一边利用空间囤积物资，一边把自己的四合院经营成容身之处。"},
    zht: {"title": "空間囤貨！我有四合院末世求生", "tagline": "一座四合院，一方空間，都是末世的底氣。", "desc": "面對末世，主角一邊利用空間囤積物資，一邊把自己的四合院經營成容身之處。"}
  },
  u44: {
    zh: {"title": "穿越六零之我在山洞闷声发家", "tagline": "穿回六十年代，他把家业藏进山洞。", "desc": "穿越到六十年代的主角从山洞起步，在不声不响中积攒自己的家业。"},
    zht: {"title": "穿越六零之我在山洞悶聲發家", "tagline": "穿回六十年代，他把家業藏進山洞。", "desc": "穿越到六十年代的主角從山洞起步，在不聲不響中積攢自己的家業。"}
  },
  u45: {
    zh: {"title": "精神小妹也要修机甲吗", "tagline": "机甲坏了，这位精神小妹也能上手。", "desc": "她闯进了机甲维修的世界。一位性格鲜明的少女和冰冷的机械，碰上了同一道难题。"},
    zht: {"title": "精神小妹也要修機甲嗎", "tagline": "機甲壞了，這位精神小妹也能上手。", "desc": "她闖進了機甲維修的世界。一位性格鮮明的少女和冰冷的機械，碰上了同一道難題。"}
  },
  u46: {
    zh: {"title": "荒岛上还摆高姿态", "tagline": "困在荒岛，昔日的姿态还管用吗？", "desc": "当熟悉的生活被荒岛取代，高高在上的姿态也要经受生存的考验。"},
    zht: {"title": "荒島上還擺高姿態", "tagline": "困在荒島，昔日的姿態還管用嗎？", "desc": "當熟悉的生活被荒島取代，高高在上的姿態也要經受生存的考驗。"}
  },
  u47: {
    zh: {"title": "荒岛我为王，女神靠边站", "tagline": "到了荒岛，他要自己做主。", "desc": "困在孤岛上的主角决心掌握主动，在求生与人际关系之间作出自己的选择。"},
    zht: {"title": "荒島我為王，女神靠邊站", "tagline": "到了荒島，他要自己做主。", "desc": "困在孤島上的主角決心掌握主動，在求生與人際關係之間作出自己的選擇。"}
  },
  u48: {
    zh: {"title": "觉醒伪神：神明弃我我自为神8", "tagline": "既然被神明舍弃，他便自己成神。", "desc": "觉醒伪神之力的主角遭到神明弃置，于是踏上一条由自己决定的成神之路。"},
    zht: {"title": "覺醒偽神：神明棄我我自為神8", "tagline": "既然被神明捨棄，他便自己成神。", "desc": "覺醒偽神之力的主角遭到神明棄置，於是踏上一條由自己決定的成神之路。"}
  },
  u49: {
    zh: {"title": "让你当保安，没让你镇压SSS级诡异", "tagline": "原本只是当保安，却要镇压 SSS 级诡异。", "desc": "一份看似普通的保安工作，把主角推到了最危险的诡异面前。"},
    zht: {"title": "讓你當保安，沒讓你鎮壓SSS級詭異", "tagline": "原本只是當保安，卻要鎮壓 SSS 級詭異。", "desc": "一份看似普通的保安工作，把主角推到了最危險的詭異面前。"}
  },
  u50: {
    zh: {"title": "诡异入侵，当值者异闻录", "tagline": "诡异入侵之后，当值的人见到了什么？", "desc": "以当值者的视角，记下诡异入侵时接连出现的异闻。"},
    zht: {"title": "詭異入侵，當值者異聞錄", "tagline": "詭異入侵之後，當值的人見到了甚麼？", "desc": "以當值者的視角，記下詭異入侵時接連出現的異聞。"}
  },
  u51: {
    zh: {"title": "谁让这个文盲修仙的", "tagline": "读书识字这道关，还没拦住他修仙。", "desc": "一位不识字的修仙者闯进修行世界，带着与别人截然不同的起点踏上仙途。"},
    zht: {"title": "誰讓這個文盲修仙的", "tagline": "讀書識字這道關，還沒攔住他修仙。", "desc": "一位不識字的修仙者闖進修行世界，帶著與別人截然不同的起點踏上仙途。"}
  },
  u52: {
    zh: {"title": "逆江湖之苍生为局", "tagline": "这一局江湖，牵动的是苍生。", "desc": "一部将江湖风波与苍生命运交织在一起的奇幻修仙长剧。"},
    zht: {"title": "逆江湖之蒼生為局", "tagline": "這一局江湖，牽動的是蒼生。", "desc": "一部將江湖風波與蒼生命運交織在一起的奇幻修仙長劇。"}
  },
  u53: {
    zh: {"title": "遇春枯木生：权臣的掌上明珠", "tagline": "权臣的掌上明珠，也遇到了自己的春天。", "desc": "以权臣与掌上明珠为线索展开的爱情故事，讲述如同枯木逢春般的际遇。"},
    zht: {"title": "遇春枯木生：權臣的掌上明珠", "tagline": "權臣的掌上明珠，也遇到了自己的春天。", "desc": "以權臣與掌上明珠為線索展開的愛情故事，講述如同枯木逢春般的際遇。"}
  },
  u54: {
    zh: {"title": "重生八零渔村带妻女赶海暴富", "tagline": "重回八零渔村，一家人向海滩讨生活。", "desc": "重生回到八十年代的渔村，他带上妻女赶海，想靠潮涨潮落间的收获让一家人富足起来。"},
    zht: {"title": "重生八零漁村帶妻女趕海暴富", "tagline": "重回八零漁村，一家人向海灘討生活。", "desc": "重生回到八十年代的漁村，他帶上妻女趕海，想靠潮漲潮落間的收穫讓一家人富足起來。"}
  },
  u55: {
    zh: {"title": "重生螳螂，觉醒无限吞噬进化", "tagline": "重生成螳螂，进化从第一次吞噬开始。", "desc": "主角重生为一只螳螂，却觉醒了无限吞噬进化的能力，走上不断蜕变的道路。"},
    zht: {"title": "重生螳螂，覺醒無限吞噬進化", "tagline": "重生成螳螂，進化從第一次吞噬開始。", "desc": "主角重生為一隻螳螂，卻覺醒了無限吞噬進化的能力，走上不斷蛻變的道路。"}
  },
  u56: {
    zh: {"title": "零号小队：北辰揽星河", "tagline": "零号小队，向星河出发。", "desc": "一部以零号小队为主角的科幻冒险短剧，把故事的目光投向北辰与星河。"},
    zht: {"title": "零號小隊：北辰攬星河", "tagline": "零號小隊，向星河出發。", "desc": "一部以零號小隊為主角的科幻冒險短劇，把故事的目光投向北辰與星河。"}
  }
};

/* One-line synopses for the featured series and the three home collections. */
const HOME_SHOW_TAGLINES = {
  en: {
    u02: 'A bodybuilder lands in ancient China and takes a job as a strategist.',
    u04: 'Once an heiress, now a cleaner, she returns to settle old scores.',
    u05: 'On her wedding day, someone throws her into shark-infested waters.',
    u06: 'They laugh at his mysterious system until he earns its first reward.',
    u08: 'As the world freezes, a battered RV becomes his last refuge.',
    u09: 'Given a second life, a shy girl decides to write her own ending.',
    u14: 'When the whole world freezes, he builds his own shelter.',
    u21: 'She stocks up before disaster strikes. Now those supplies keep her alive.',
    u22: 'A baby arrives out of the blue. A new dad opens a shop.',
    u29: 'Back in the 1980s, he hunts in the mountains to feed his wife and daughter.',
    u30: 'At an elite Korean school, she passes herself off as an heiress.',
    u35: 'The world has ended. All he has is a raft he can keep upgrading.',
    u36: 'Where can anyone shelter when the zombie hordes close in?',
    u38: 'A girl arrives from the future and says she is their daughter.',
    u43: 'A hidden dimension holds the supplies. An old courtyard house offers shelter.',
    u54: 'Back in an ’80s fishing village, his family makes a living at low tide.'
  },
  id: {
    u02: 'Seorang binaragawan terlempar ke Tiongkok kuno dan memilih jadi ahli strategi.',
    u04: 'Dulu pewaris kaya, kini petugas kebersihan. Ia kembali untuk menuntut balas.',
    u05: 'Pada hari pernikahannya, ia dilempar ke laut yang penuh hiu.',
    u06: 'Mereka menertawakannya sampai sistem misterius itu memberi hadiah pertama.',
    u08: 'Saat dunia membeku, mobil kemah usang menjadi tempat berlindung terakhirnya.',
    u09: 'Terlahir kembali, gadis pendiam itu memilih jalan hidupnya sendiri.',
    u14: 'Saat dunia membeku, ia membangun tempat perlindungannya sendiri.',
    u21: 'Ia menimbun perbekalan sebelum bencana datang. Kini itulah bekal hidupnya.',
    u22: 'Seorang bayi tiba-tiba hadir. Sang ayah baru pun membuka toko.',
    u29: 'Kembali ke tahun 80-an, ia berburu di gunung demi istri dan putrinya.',
    u30: 'Di sekolah elite Korea, ia menyamar sebagai putri keluarga kaya.',
    u35: 'Di tengah kiamat, ia hanya punya rakit kecil yang bisa terus ditingkatkan.',
    u36: 'Ke mana harus berlindung saat gerombolan zombi kian mendekat?',
    u38: 'Seorang gadis dari masa depan muncul dan mengaku sebagai putri mereka.',
    u43: 'Ia menyimpan bekal di dimensi tersembunyi dan berlindung di rumah berhalaman.',
    u54: 'Kembali ke desa nelayan tahun 80-an, keluarganya mencari nafkah saat laut surut.'
  },
  th: {
    u02: 'หนุ่มนักกล้ามย้อนเวลาไปจีนโบราณ แล้วเลือกเป็นกุนซือ',
    u04: 'จากทายาทเศรษฐีสู่แม่บ้านทำความสะอาด เธอกลับมาทวงแค้น',
    u05: 'ในวันแต่งงาน เธอถูกโยนลงทะเลที่เต็มไปด้วยฉลาม',
    u06: 'ใคร ๆ ก็หัวเราะเยาะเขา จนระบบลึกลับมอบรางวัลชิ้นแรกให้',
    u08: 'เมื่อโลกกลายเป็นน้ำแข็ง รถบ้านเก่า ๆ กลายเป็นที่พึ่งสุดท้ายของเขา',
    u09: 'เมื่อได้เกิดใหม่ เด็กสาวเงียบขรึมขอเลือกเส้นทางชีวิตด้วยตัวเอง',
    u14: 'เมื่อความหนาวแช่แข็งทั้งโลก เขาลงมือสร้างที่หลบภัยด้วยตัวเอง',
    u21: 'เธอกักตุนเสบียงก่อนภัยพิบัติจะมาถึง ตอนนี้เสบียงนั้นช่วยให้เธอรอด',
    u22: 'จู่ ๆ ก็มีลูกน้อยเข้ามาในชีวิต คุณพ่อมือใหม่จึงเปิดร้านไปด้วยเลี้ยงลูกไปด้วย',
    u29: 'เขาย้อนกลับไปยุค 80 เข้าป่าล่าสัตว์เพื่อเลี้ยงภรรยาและลูกสาว',
    u30: 'เธอสวมรอยเป็นลูกสาวเศรษฐีในโรงเรียนชนชั้นสูงของเกาหลี',
    u35: 'วันสิ้นโลกมาถึง เขามีเพียงแพไม้เล็ก ๆ ที่อัปเกรดได้ไม่รู้จบ',
    u36: 'จะหนีไปหลบที่ไหน เมื่อฝูงซอมบี้กำลังบุกเข้ามา?',
    u38: 'เด็กสาวจากอนาคตปรากฏตัว พร้อมบอกว่าเธอคือลูกสาว',
    u43: 'เขาเก็บเสบียงไว้ในมิติลับ แล้วใช้บ้านล้อมลานเป็นที่หลบภัย',
    u54: 'เขาย้อนกลับไปหมู่บ้านประมงยุค 80 พาครอบครัวหาของทะเลยามน้ำลง'
  },
  vi: {
    u02: 'Chàng trai mê thể hình xuyên về cổ đại và chọn làm quân sư.',
    u04: 'Từ tiểu thư thành lao công, cô trở về đòi lại món nợ cũ.',
    u05: 'Ngay ngày cưới, cô bị ném xuống vùng biển đầy cá mập.',
    u06: 'Ai cũng cười nhạo anh, cho đến khi hệ thống trao phần thưởng đầu tiên.',
    u08: 'Giữa thế giới đóng băng, chiếc xe dã ngoại cũ là nơi trú ẩn cuối cùng của anh.',
    u09: 'Được sống lại, cô gái nhút nhát quyết tự viết cái kết cho mình.',
    u14: 'Khi cả thế giới đóng băng, anh tự tay xây nơi trú ẩn.',
    u21: 'Cô tích trữ nhu yếu phẩm trước thiên tai. Giờ số hàng ấy giúp cô sống sót.',
    u22: 'Một em bé bất ngờ xuất hiện. Ông bố trẻ vừa mở tiệm vừa chăm con.',
    u29: 'Trở về những năm 80, anh lên núi săn thú để nuôi vợ con.',
    u30: 'Ở ngôi trường dành cho giới thượng lưu Hàn Quốc, cô giả làm tiểu thư nhà giàu.',
    u35: 'Giữa ngày tận thế, anh chỉ có một chiếc bè gỗ có thể nâng cấp mãi.',
    u36: 'Còn nơi nào để trốn khi bầy xác sống đang tràn đến?',
    u38: 'Một cô bé từ tương lai xuất hiện và nhận mình là con gái của họ.',
    u43: 'Cất đồ trong không gian riêng, anh tìm chỗ trú trong căn nhà tứ hợp viện.',
    u54: 'Trở về làng chài thập niên 80, cả nhà ra bãi kiếm sống mỗi khi triều rút.'
  },
  ms: {
    u02: 'Seorang ahli bina badan terdampar di China purba lalu memilih menjadi ahli strategi.',
    u04: 'Dahulu pewaris harta, kini tukang cuci. Dia kembali untuk membalas dendam.',
    u05: 'Pada hari perkahwinannya, dia dicampak ke laut yang dipenuhi jerung.',
    u06: 'Semua orang mentertawakannya sehinggalah sistem misteri itu memberi ganjaran pertama.',
    u08: 'Ketika dunia membeku, sebuah van perkhemahan usang menjadi tempat terakhirnya berlindung.',
    u09: 'Diberi peluang hidup sekali lagi, gadis pendiam itu memilih jalannya sendiri.',
    u14: 'Apabila seluruh dunia membeku, dia membina tempat perlindungannya sendiri.',
    u21: 'Dia mengumpul bekalan sebelum bencana melanda. Kini bekalan itulah yang menyelamatkannya.',
    u22: 'Seorang bayi tiba-tiba hadir. Si ayah membuka kedai sambil menjaga anak.',
    u29: 'Kembali ke tahun 80-an, dia berburu di gunung untuk menyara isteri dan anak perempuannya.',
    u30: 'Di sekolah elit Korea, dia menyamar sebagai anak keluarga berada.',
    u35: 'Dunia dilanda malapetaka. Yang ada cuma rakit kayu yang boleh terus dinaik taraf.',
    u36: 'Ke mana hendak berlindung apabila gerombolan zombi semakin hampir?',
    u38: 'Seorang gadis dari masa depan muncul dan mengaku sebagai anak mereka.',
    u43: 'Dia menyimpan bekalan di dimensi tersembunyi dan berlindung di rumah berhalaman.',
    u54: 'Kembali ke kampung nelayan tahun 80-an, sekeluarga mencari rezeki ketika air surut.'
  },
  fil: {
    u02: 'Napadpad sa sinaunang Tsina ang isang bodybuilder at piniling maging tagapayo sa digmaan.',
    u04: 'Dating tagapagmana, ngayon ay tagalinis. Bumalik siya para maningil.',
    u05: 'Sa araw ng kasal niya, itinapon siya sa dagat na puno ng pating.',
    u06: 'Pinagtawanan siya ng lahat hanggang sa ibigay ng sistema ang unang gantimpala.',
    u08: 'Sa mundong nagyeyelo, isang lumang camper van ang huli niyang kanlungan.',
    u09: 'Nabigyan ng pangalawang buhay ang mahiyaing dalaga. Siya na ang pipili ng sarili niyang landas.',
    u14: 'Habang nagyeyelo ang buong mundo, nagtatayo siya ng sariling kanlungan.',
    u21: 'Nag-ipon siya ng suplay bago dumating ang sakuna. Iyon na ang bumubuhay sa kaniya.',
    u22: 'Biglang may sanggol sa buhay niya. Nagbukas ng tindahan ang bagong tatay.',
    u29: 'Balik sa dekada 80, nangangaso siya sa bundok para sa kaniyang asawa at anak.',
    u30: 'Sa isang paaralan para sa mayayaman sa Korea, nagpapanggap siyang tagapagmana.',
    u35: 'Sa katapusan ng mundo, paulit-ulit niyang pinatitibay ang munting balsa niya.',
    u36: 'Saan pa makapagtatago kapag papalapit na ang sangkaterbang zombie?',
    u38: 'Dumating ang isang dalaga mula sa hinaharap at nagpakilalang anak nila.',
    u43: 'May tagong dimensiyon para sa suplay at bahay na may patyo para masilungan.',
    u54: 'Balik sa nayon ng mga mangingisda noong dekada 80, sa dalampasigan kumakayod ang pamilya tuwing kati.'
  }
};

let currentLang = 'en';

function displayShowTitle(show) {
  const localized = CHINESE_SHOW_COPY[show.id]?.[currentLang];
  return localized?.title || ((currentLang === 'zh' || currentLang === 'zht') && show.titleZh) || show.title;
}
function displayShowTagline(show) {
  return CHINESE_SHOW_COPY[show.id]?.[currentLang]?.tagline ||
    HOME_SHOW_TAGLINES[currentLang]?.[show.id] || show.tagline || '';
}
function displayShowDesc(show) {
  const chinese = CHINESE_SHOW_COPY[show.id]?.[currentLang];
  if (chinese) return chinese.desc;
  return show.desc || '';
}
function showSearchTerms(show) {
  const variants = CHINESE_SHOW_COPY[show.id];
  return [show.title, show.titleZh, show.tagline, variants?.zh.title, variants?.zht.title,
    ...show.genres, ...show.genres.map(trGenre), ...(show.aliases || [])].filter(Boolean);
}
function showDetailsUrl(show) {
  return 'drama/' + encodeURIComponent(show.id) + '.html?lang=' + encodeURIComponent(currentLang);
}
function watchUrl(show, episode, { play = false } = {}) {
  const params = new URLSearchParams({ id: show.id, ep: episode, lang: currentLang });
  if (play) params.set('autoplay', '1');
  return 'watch.html?' + params;
}


function t(key, vars) {
  let s = (I18N[currentLang] && I18N[currentLang][key]) ?? I18N.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

function trGenre(g) {
  return (GENRE_I18N[currentLang] && GENRE_I18N[currentLang][g]) || g;
}

function trGenres(show) {
  return show.genres.map(trGenre).join(' · ');
}

function detectLang() {
  /* URL parameter wins (SEO landing + shareable language links) */
  try {
    const urlLang = new URLSearchParams(location.search).get('lang');
    if (urlLang && Object.hasOwn(I18N, urlLang)) {
      if (store.get('lang', null) !== urlLang) store.set('lang', urlLang);
      return urlLang;
    }
  } catch (e) {}
  const saved = store.get('lang', null);
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('zh')) {
    return /-tw|-hk|-mo|hant/i.test(nav) ? 'zht' : 'zh';
  }
  if (nav.startsWith('id')) return 'id';
  if (nav.startsWith('th')) return 'th';
  if (nav.startsWith('vi')) return 'vi';
  if (nav.startsWith('ms') || nav.startsWith('my')) return 'ms';
  if (nav.startsWith('fil') || nav.startsWith('tl')) return 'fil';
  return 'en';
}

/* Replace text of all [data-i18n] / [data-i18n-ph] nodes */
function applyI18n() {
  document.documentElement.lang = currentLang === 'zht' ? 'zh-Hant' : currentLang;
  document.dispatchEvent(new CustomEvent('yt688:langchange'));
  /* reflect language in the URL for shareable/crawlable links */
  try {
    const u = new URL(location.href);
    u.searchParams.set('lang', currentLang);
    history.replaceState(null, '', u.toString());
  } catch (e) {}
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !/(?:\/(?:index|download|watch|privacy)\.html|\/drama\/u\d+\.html|\/)$/.test(url.pathname)) return;
    url.searchParams.set('lang', currentLang);
    link.setAttribute('href', url.pathname + url.search + url.hash);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  if (document.getElementById('view-home')) {
    document.title = currentLang === 'zh' ? 'YT688 · AI 短剧' :
      currentLang === 'zht' ? 'YT688 · AI 短劇' : 'YT688 · AI Micro Dramas';
    document.querySelector('meta[name="description"]').content = t('home_intro');
  }
}

function initLang(onChange) {
  currentLang = detectLang();
  const btn = document.getElementById('langBtn');
  const menu = document.getElementById('langMenu');
  if (btn && menu) {
    const renderMenu = () => {
      menu.innerHTML = `<div class="lang-head">${t('lang_title')}</div>` + LANGS.map(l => `
        <button class="lang-opt ${l.code === currentLang ? 'on' : ''}" data-lang="${l.code}">
          <span>${l.label}</span>${l.code === currentLang ? '<span class="check">✓</span>' : ''}
        </button>`).join('');
      menu.querySelectorAll('.lang-opt').forEach(o =>
        o.addEventListener('click', () => {
          currentLang = o.dataset.lang;
          store.set('lang', currentLang);
          renderMenu();
          updateLangBtn();
          applyI18n();
          onChange?.();
          menu.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        })
      );
    };
    const updateLangBtn = () => {
      document.getElementById('langCode').textContent = currentLang.toUpperCase();
    };
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderMenu();
      btn.setAttribute('aria-expanded', String(menu.classList.toggle('open')));
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lang-wrap')) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
    updateLangBtn();
  }
  applyI18n();
}
