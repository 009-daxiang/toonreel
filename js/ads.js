/* ============================================================
   YT688 — ad monetization layer
   ------------------------------------------------------------
   Site is free-to-watch. Two independent monetization slots,
   both OFF until you fill in real credentials:

   1. PREROLL (video ad before each episode)
      → set preroll.vastTagUrl to a VAST 2.0/3.0/4.0 tag.
        VAST tags are what most networks give you: Adsterra,
        BidMachine, Galaksion, or a direct-sold campaign.
      → a light VAST parser picks the video file and plays it
        in the player (skippable, auto-continues the episode),
        firing the VAST impression/start/error pixels so the
        network actually records the ad.

   2. DISPLAY BANNERS (home + watch pages)
      → set banners.adsense.client + slot ids from AdSense.
        The AdSense loader script is injected automatically.
        (Other networks: override adBannerHtml() with their tag.)

   Developer preview: provider 'demo' shows placeholder ads.

   Revenue model (typical, entertainment/streaming traffic):
     display banners   ~$1–4 CPM (SEA), ~$4–10 (US/EU)
     video preroll     ~$3–15 CPM depending on geo + network
     → earnings = impressions / 1000 × CPM
   ============================================================ */

/* Adsterra Smartlink(asiafilm.org)已于 2026-12-31 移除:强制位无填充时
   不再弹外链按钮,安静继续播放。收益来源回归纯视频贴片 + 横幅。 */

/* ---------- 自助广告(自有店铺推广)----------
   无 VAST 源或源无填充时,轮播自有商品视频;点击画面打开商品页(新窗口)。
   video: 竖版轮播视频 720x1280;link: 虾皮商品页;title/price: 画面下方信息条 */
const SELF_ADS = [
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-01.mp4',
    link: 'https://shopee.tw/product/1118762993/45610747697/',
    title: '運動休閒鞋 · 多色可選',
    price: 'NT$808'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-02.mp4',
    link: 'https://shopee.tw/product/1118762993/25780074006/',
    title: '潮流拖鞋 · 多色可選',
    price: 'NT$337-406'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-03.mp4',
    link: 'https://shopee.tw/product/1118762993/28603904783/',
    title: '軟皮娃娃鞋 · 黑/米兩色',
    price: 'NT$309'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-04.mp4',
    link: 'https://shopee.tw/product/1118762993/25379630233/',
    title: '帆布休閒鞋 · 多色可選',
    price: 'NT$536'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-05.mp4',
    link: 'https://shopee.tw/product/1118762993/49711241727/',
    title: '復古運動鞋 · 多色可選',
    price: 'NT$548'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-06.mp4',
    link: 'https://shopee.tw/product/1118762993/52968598752/',
    title: '民族風繡花老爹鞋 · 多色',
    price: 'NT$433'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-07.mp4',
    link: 'https://shopee.tw/product/1118762993/24382874342/',
    title: '軟皮樂福鞋 · 白/黑兩色',
    price: 'NT$276'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-08.mp4',
    link: 'https://shopee.tw/product/1118762993/51711760469/',
    title: '動漫主題斜背包 · 黑/白兩色',
    price: 'NT$510'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-09.mp4',
    link: 'https://shopee.tw/product/1118762993/27995128995/',
    title: '漆皮細跟高跟鞋 · 黑/裸兩色',
    price: 'NT$630'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-10.mp4',
    link: 'https://shopee.tw/product/1118762993/28945223029/',
    title: '可愛小熊厚底拖鞋 · 夏新款',
    price: 'NT$500'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-11.mp4',
    link: 'https://shopee.tw/product/1118762993/25681353594/',
    title: '大碼帆布一腳蹬 · 35-43碼',
    price: 'NT$403'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-12.mp4',
    link: 'https://shopee.tw/product/1118762993/52860718181/',
    title: '時尚防水雨靴 · 男女款',
    price: 'NT$255'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-13.mp4',
    link: 'https://shopee.tw/product/1118762993/25929471829/',
    title: '短筒防水雨靴 · 加棉保暖',
    price: 'NT$266'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-14.mp4',
    link: 'https://shopee.tw/product/1118762993/28203777733/',
    title: '透氣網面媽媽鞋 · 黑色',
    price: 'NT$361'
  },
  {
    video: 'https://video.yt688.app/uploads/ads/shopee-15.mp4',
    link: 'https://shopee.tw/product/1118762993/49171089136/',
    title: '旅行健身折叠包 · 大容量',
    price: 'NT$118'
  }
];

const AD_CONFIG = {
  /* developer preview only; 'none' = ads fully off */
  provider: 'none',

  preroll: {
    enabled: true,
    skipAfter: 3,                       /* seconds before Skip appears */
    /* VAST 瀑布流:按顺序请求,无填充时自动落到下一个源。
       HilltopAds 已于 2026-12-31 移除(站点申请被拒:流量质量差,无法重审)。
       当前源列表为空 = 强制位暂不播广告,等虾皮自广告或新 VAST 源接入后填入:
       vastTags: [ '你的 VAST tag URL', ... ] */
    vastTags: []
  },

  banners: {
    enabled: true,
    adsense: {
      client: '',                       /* ← ca-pub-XXXXXXXXXXXXXXXX */
      slotHome: '',                     /* ← home banner slot id */
      slotWatch: ''                     /* ← watch page banner slot id */
    }
  }
};

/* SMARTLINK popup: retired. Live format since 2026-12: free-TV ad gate —
   skippable ad on the session's first playback, then one mandatory ad
   every 6 playbacks; Smartlink partner page covers mandatory no-fill. */

/* ============================================================
   PREROLL
   ============================================================ */

/* ---------- SESSION AD GATE: free-TV model ----------
   All episodes play free — ads ride on playback instead of unlocks:
   · 1st playback of a browsing session → skippable ad (5s skip)
   · every AD_EVERY_Nth playback afterwards (7th, 13th, …) → mandatory
     non-skippable ad; if the network returns no fill, continue via the
     Smartlink partner page so the slot never stalls playback. */
const AD_EVERY_N = 6;
const AD_SESSION_KEY = 'yt688:ad_playbacks';

function nextSessionPlayback() {
  let n = 0;
  try { n = parseInt(sessionStorage.getItem(AD_SESSION_KEY) || '0', 10) || 0; } catch (e) { /* storage unavailable */ }
  n += 1;
  try { sessionStorage.setItem(AD_SESSION_KEY, String(n)); } catch (e) { /* private mode */ }
  return n;
}

/* 台湾访客识别:设备时区 = Asia/Taipei(人在台湾才能收货下单)。
   不用语言判断——大陆/海外用户的浏览器也可能带繁体语言,会误判。 */
function isTwVisitor() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz === 'Asia/Taipei';
  } catch (e) { return false; }
}

/* Runs before each episode playback; resolves once the ad slot is done.
   广告优先级:VAST 瀑布流(所有地区)→ 虾皮自助广告(仅台湾访客)。
   都不适用 → 安静继续播放。 */
async function playbackAdGate(signal) {
  const hasVast = AD_CONFIG.preroll.vastTags.filter(Boolean).length > 0;
  if (!hasVast && !SELF_ADS.length) return;
  const n = nextSessionPlayback();
  const mandatory = n > 1 && (n - 1) % AD_EVERY_N === 0;
  if (!mandatory && n !== 1) return;
  if (hasVast) {
    await vastPreroll(signal, { skippable: !mandatory });
    return;
  }
  if (signal.aborted) return;
  /* 虾皮自广告仅展示给台湾访客(蝦皮台灣無法跨境下單) */
  if (!isTwVisitor()) return;
  /* 轮换独立计数:每播一条自广告就 +1,保证每个产品都能轮到
     (不能用 (n-1)%N——6 恰好能被产品数整除,会导致永远播第一个) */
  let rot = 0;
  try { rot = parseInt(sessionStorage.getItem('yt688:selfad_rot') || '0', 10) || 0; } catch (e) { /* private mode */ }
  const ad = SELF_ADS[rot % SELF_ADS.length];
  try { sessionStorage.setItem('yt688:selfad_rot', String(rot + 1)); } catch (e) { /* private mode */ }
  await playSelfAd(ad, signal, { skippable: true });
}

/* 自助广告播放器:商品视频轮播 + 信息条(名称/价格/引导语),
   点击画面打开商品页(新窗口);skippable 时 5 秒后可跳过。 */
function playSelfAd(adData, signal, opts = {}) {
  const player = document.getElementById('player');
  const skippable = opts.skippable !== false;
  return new Promise(resolve => {
    const layer = document.createElement('div');
    layer.className = 'ad-layer ad-video';
    layer.innerHTML =
      '<span class="ad-tag"></span>' +
      '<video class="ad-video-el selfad-video" playsinline style="cursor:pointer"></video>' +
      '<div class="selfad-info" style="position:absolute;left:0;right:0;bottom:12%;display:flex;flex-direction:column;align-items:center;gap:4px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.72));padding:18px 12px 12px;pointer-events:none">' +
      '<b class="selfad-title" style="color:#fff;font-size:15px;font-weight:700"></b>' +
      '<span class="selfad-price" style="color:#ffd75e;font-size:21px;font-weight:800"></span>' +
      '<span class="selfad-cta" style="color:rgba(255,255,255,.85);font-size:12px">點擊畫面前往蝦皮購買 · Shopee</span>' +
      '</div>' +
      '<button type="button" class="ad-skip" disabled></button>';
    const video = layer.querySelector('video');
    const skip = layer.querySelector('button');
    const tagEl = layer.querySelector('.ad-tag');
    const info = layer.querySelector('.selfad-info');
    let left = AD_CONFIG.preroll.skipAfter;
    let timer = null;
    let finished = false;
    function translate() {
      tagEl.textContent = t('ad_label');
      info.querySelector('.selfad-title').textContent = adData.title;
      info.querySelector('.selfad-price').textContent = adData.price;
      skip.textContent = left > 0 ? t('ad_skip_in', { n: left }) : t('ad_skip_now');
    }
    /* 倒计时:广告标签实时显示剩余秒数(元数据就绪后按视频时长计算) */
    function showRemain() {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        tagEl.textContent = `${t('ad_label')} · ${Math.max(0, Math.ceil(video.duration - video.currentTime))}s`;
      } else {
        tagEl.textContent = t('ad_label');
      }
    }
    video.addEventListener('loadedmetadata', showRemain);
    video.addEventListener('timeupdate', showRemain);
    translate();
    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      signal.removeEventListener('abort', finish);
      document.removeEventListener('yt688:langchange', translate);
      video.pause();
      video.removeAttribute('src');
      video.load();
      layer.remove();
      resolve();
    }
    translate();
    timer = setInterval(() => {
      left -= 1;
      skip.disabled = left > 0;
      translate();
      if (left <= 0) clearInterval(timer);
    }, 1000);
    video.addEventListener('click', () => {
      window.YTVisitorAnalytics?.track?.('smartlink_open');
      window.open(adData.link, '_blank', 'noopener');
    });
    skip.addEventListener('click', () => { if (!finished) window.YTVisitorAnalytics?.track?.('ad_skip'); finish(); });
    video.addEventListener('ended', () => { if (!finished) window.YTVisitorAnalytics?.track?.('ad_complete'); finish(); }, { once: true });
    video.addEventListener('error', () => {
      if (!finished) { window.YTVisitorAnalytics?.track?.('ad_error'); console.warn('[Player] Self-ad media failed; continuing playback.', video.error); }
      finish();
    }, { once: true });
    if (skippable) document.addEventListener('yt688:langchange', translate);
    signal.addEventListener('abort', finish, { once: true });
    /* 广告播放期间强制暂停正片(双保险:loadEp 已暂停,这里再保一次) */
    var mainVideo = document.getElementById('video');
    if (mainVideo && !mainVideo.paused) { try { mainVideo.pause(); } catch (e) {} }
    video.src = adData.video;
    player.appendChild(layer);
    const startPlayback = () => { window.YTVisitorAnalytics?.track?.('ad_play'); };
    video.play().then(startPlayback).catch(() => {
      if (finished) return;
      video.muted = true;
      video.play().then(startPlayback).catch(error => {
        if (!finished) console.warn('[Player] Self-ad playback failed; continuing.', error);
        finish();
      });
    });
  });
}

async function vastPreroll(signal, opts = {}) {
  const player = document.getElementById('player');
  const skippable = opts.skippable !== false;
  /* VAST 瀑布流:主源无填充时依次尝试备用源,拿到广告才播;
     每个源自己的 303 错误上报发给自己的平台,互不污染 */
  let adData = null;
  for (const tag of AD_CONFIG.preroll.vastTags.filter(Boolean)) {
    try {
      adData = await resolveVastAd(tag, signal);
    } catch (error) {
      if (!signal.aborted) console.warn('[Player] Ad request failed; trying next source.', error);
      adData = null;
    }
    if (signal.aborted) return false;
    if (adData && adData.mediaUrl) break;
    fireVastErrors(adData && adData.errorUrls, 303);
    adData = null;
  }
  if (!adData || !adData.mediaUrl) {
    window.YTVisitorAnalytics?.track?.('ad_nofill');
    return false;
  }

  const adShown = await new Promise(resolve => {
    const layer = document.createElement('div');
    layer.className = 'ad-layer ad-video';
    layer.innerHTML = '<span class="ad-tag"></span><video class="ad-video-el" playsinline></video><button type="button" class="ad-skip" disabled></button>';
    const ad = layer.querySelector('video');
    const skip = layer.querySelector('button');
    const tagEl = layer.querySelector('.ad-tag');
    let left = AD_CONFIG.preroll.skipAfter;
    let timer = null;
    function translate() {
      tagEl.textContent = t('ad_label');
      skip.textContent = left > 0 ? t('ad_skip_in', { n: left }) : t('ad_skip_now');
    }
    if (skippable) {
      translate();
      timer = setInterval(() => {
        left -= 1;
        skip.disabled = left > 0;
        translate();
        if (left <= 0) clearInterval(timer);
      }, 1000);
    } else {
      /* mandatory slot: no skip, show remaining seconds instead */
      skip.hidden = true;
      const showRemain = () => {
        tagEl.textContent = Number.isFinite(ad.duration) && ad.duration > 0
          ? `${t('ad_label')} · ${Math.max(0, Math.ceil(ad.duration - ad.currentTime))}s`
          : t('ad_label');
      };
      ad.addEventListener('loadedmetadata', showRemain);
      ad.addEventListener('timeupdate', showRemain);
      showRemain();
    }
    let finished = false;
    let played = false;
    let reported = false;
    /* VAST impression + start tracking: fire once, only when playback truly starts */
    function reportShown() {
      if (reported) return;
      reported = true;
      adData.impressions.forEach(fireVastBeacon);
      adData.startUrls.forEach(fireVastBeacon);
    }
    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      signal.removeEventListener('abort', finish);
      document.removeEventListener('yt688:langchange', translate);
      ad.pause();
      ad.removeAttribute('src');
      ad.load();
      layer.remove();
      resolve(played);
    }
    if (skippable) document.addEventListener('yt688:langchange', translate);
    signal.addEventListener('abort', finish, { once: true });
    ad.addEventListener('ended', () => {
      if (!finished) {
        /* 完整看完才发 complete 上报(跳过不发),提高平台质量评分 */
        if (played) adData.completeUrls.forEach(fireVastBeacon);
        window.YTVisitorAnalytics?.track?.('ad_complete');
      }
      finish();
    }, { once: true });
    ad.addEventListener('error', () => {
      if (!finished) { fireVastErrors(adData.errorUrls, 503); window.YTVisitorAnalytics?.track?.('ad_error'); }
      if (!finished) console.warn('[Player] Ad media failed; continuing playback.', ad.error);
      finish();
    }, { once: true });
    if (adData.clickThrough) {
      ad.style.cursor = 'pointer';
      ad.addEventListener('click', () => window.open(adData.clickThrough, '_blank', 'noopener'));
    }
    skip.addEventListener('click', () => { if (!finished) window.YTVisitorAnalytics?.track?.('ad_skip'); finish(); });
    var mainVideo = document.getElementById('video');
    if (mainVideo && !mainVideo.paused) { try { mainVideo.pause(); } catch (e) {} }
    ad.src = adData.mediaUrl;
    player.appendChild(layer);
    const startPlayback = () => { if (!played) { played = true; reportShown(); window.YTVisitorAnalytics?.track?.('ad_play'); } };
    ad.play().then(startPlayback).catch(() => {
      if (finished) return;
      ad.muted = true;
      ad.play().then(startPlayback).catch(error => {
        if (!finished) { fireVastErrors(adData.errorUrls, 503); console.warn('[Player] Ad playback failed; continuing playback.', error); }
        finish();
      });
    });
  });
  return !!adShown;
}

/* ---------- VAST beacon helpers ----------
   A bare <video> playback never tells the network the ad ran: VAST requires
   firing the <Impression>/<Tracking event="start"> pixel URLs ourselves.
   Without them the platform records zero impressions (and zero revenue). */
function fireVastBeacon(url) {
  if (!url) return;
  try { new Image().src = url; } catch {}
}
function fireVastErrors(urls, code) {
  (urls || []).forEach(url => fireVastBeacon(url.replace('[ERRORCODE]', String(code))));
}

async function resolveVastAd(tagUrl, signal, depth = 0) {
  const response = await fetch(tagUrl, { cache: 'no-store', signal });
  if (!response.ok) throw Error(`Ad tag returned HTTP ${response.status}`);
  const doc = new DOMParser().parseFromString(await response.text(), 'application/xml');
  const urlsOf = (scope, tag) => [...scope.querySelectorAll(tag)].map(n => n.textContent.trim()).filter(Boolean);
  const trackingUrlsOf = (scope, event) => [...scope.querySelectorAll('Tracking')]
    .filter(n => (n.getAttribute('event') || '').toLowerCase() === event)
    .map(n => n.textContent.trim()).filter(Boolean);
  /* root-level <Error> pixels (outside any Ad/Wrapper) report chain-wide failures */
  const rootErrorUrls = () => [...doc.querySelectorAll('Error')]
    .filter(n => !n.closest('Ad') && !n.closest('Wrapper'))
    .map(n => n.textContent.trim()).filter(Boolean);
  if (depth < 2) {
    const wrapper = doc.querySelector('Wrapper VASTAdTagURI');
    if (wrapper) {
      const inner = await resolveVastAd(wrapper.textContent.trim(), signal, depth + 1);
      const wrapperNode = doc.querySelector('Wrapper');
      /* wrapper-level Error pixels cover the whole chain (incl. downstream no-fill) */
      const errorUrls = [...new Set(urlsOf(wrapperNode, 'Error').concat(rootErrorUrls()))];
      if (!inner || !inner.mediaUrl) {
        return { mediaUrl: null, impressions: [], startUrls: [], completeUrls: [], clickThrough: null, errorUrls };
      }
      return {
        mediaUrl: inner.mediaUrl,
        impressions: [...new Set(urlsOf(wrapperNode, 'Impression').concat(inner.impressions))],
        startUrls: [...new Set(trackingUrlsOf(wrapperNode, 'start').concat(inner.startUrls))],
        completeUrls: [...new Set(trackingUrlsOf(wrapperNode, 'complete').concat(inner.completeUrls))],
        clickThrough: inner.clickThrough,
        errorUrls
      };
    }
  }
  const files = [...doc.querySelectorAll('Linear MediaFile')];
  const best = files.find(f => (f.getAttribute('type') || '').includes('mp4'))
           || files.find(f => (f.getAttribute('delivery') || 'progressive') === 'progressive')
           || files[0];
  if (!best) {
    return { mediaUrl: null, impressions: [], startUrls: [], completeUrls: [], clickThrough: null,
             errorUrls: rootErrorUrls() };
  }
  /* in a pod of several <Ad> nodes, only the ad actually played may report */
  const owner = best.closest('Ad') || doc;
  return {
    mediaUrl: best.textContent.trim(),
    impressions: urlsOf(owner, 'Impression'),
    startUrls: trackingUrlsOf(owner, 'start'),
    completeUrls: trackingUrlsOf(owner, 'complete'),
    clickThrough: owner.querySelector('ClickThrough')?.textContent.trim() || null,
    errorUrls: [...new Set(urlsOf(owner, 'Error').concat(rootErrorUrls()))]
  };
}

/* demo preroll (placeholder creative, skippable) */
function demoPreroll(onDone) {
  const player = document.getElementById('player');
  if (!player) { onDone(); return; }
  const total = 3;
  const layer = document.createElement('div');
  layer.className = 'ad-layer';
  layer.innerHTML = `
    <span class="ad-tag">${t('ad_label')}</span>
    <div class="ad-creative">
      <div class="ad-brand">Your Ad Here</div>
      <div class="ad-sub">${t('ad_demo_note')}</div>
    </div>
    <button class="ad-skip" disabled>${t('ad_skip_in', { n: total })}</button>`;
  player.appendChild(layer);
  const skip = layer.querySelector('.ad-skip');
  let left = total;
  const close = () => { layer.remove(); clearInterval(timer); onDone(); };
  const timer = setInterval(() => {
    left -= 1;
    if (left <= 0) { close(); return; }
    if (total - left >= 1) { skip.disabled = false; skip.textContent = t('ad_skip_now'); }
    else skip.textContent = t('ad_skip_in', { n: left });
  }, 1000);
  skip.addEventListener('click', () => { if (!skip.disabled) close(); });
}

/* ============================================================
   DISPLAY BANNERS
   ============================================================ */

let adsenseLoaded = false;
function loadAdsense(client) {
  if (adsenseLoaded) return;
  adsenseLoaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  s.crossOrigin = 'anonymous';
  document.head.appendChild(s);
}

function adBannerHtml(slotId) {
  const a = AD_CONFIG.banners;
  if (!a.enabled) return '';
  if (a.adsense.client && a.adsense[slotId]) {
    loadAdsense(a.adsense.client);
    return `<ins class="adsbygoogle ad-adsense" style="display:block"
      data-ad-client="${a.adsense.client}" data-ad-slot="${a.adsense[slotId]}"
      data-ad-format="auto" data-full-width-responsive="true"></ins>`;
    /* the (adsbygoogle = window.adsbygoogle || []).push({}) is issued
       by fillBanner() after the <ins> is in the DOM */
  }
  if (AD_CONFIG.provider === 'demo') {
    return `
      <div class="ad-banner-slot" data-slot="${slotId}">
        <span class="ad-tag">${t('ad_label')}</span>
        <span class="ad-banner-note">${t('ad_demo_note')}</span>
      </div>`;
  }
  /* TODO (other networks): return your banner tag for slotId here */
  return '';
}

function fillBanner(id, slotId) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = adBannerHtml(slotId);
  /* adsbygoogle push needs to run after the <ins> is in the DOM */
  try { (adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
}

/* ============================================================
   ADSTERRA DISPLAY BANNER (300x250) — 每页一个，位置：播放器下方
   （watch 页）或页脚上方（index 等无播放器页面）。沙箱 iframe
   挂载，规避 Adsterra 脚本的 document.write 限制。
   ============================================================ */
const ADSTERRA_BANNERS = {
  desktop: {
    key: '8f72de595a2ad974f99a6e26fe1a827c',
    src: 'https://bancadeltempoidea.org/22/8f72de595a2ad974f99a6e26fe1a827c',
    width: 300,
    height: 250
  },
  mobile: {
    key: '683567b57d68f89e53925d3f46c8ea02',
    src: 'https://bancadeltempoidea.org/22/683567b57d68f89e53925d3f46c8ea02',
    width: 320,
    height: 50
  }
};

function adsterraBannerNode() {
  const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
  const unit = vw < 640 ? ADSTERRA_BANNERS.mobile : ADSTERRA_BANNERS.desktop;
  const wrap = document.createElement('div');
  wrap.className = 'ad-banner-slot';
  wrap.style.cssText = 'margin:14px auto;text-align:center;max-width:' + (unit.width + 20) + 'px';
  const conf = JSON.stringify({
    key: unit.key, format: 'iframe',
    height: unit.height, width: unit.width, params: {}
  });
  const inner = '<scr' + 'ipt>atOptions = ' + conf + ';</scr' + 'ipt>' +
                '<scr' + 'ipt src="' + unit.src + '"></scr' + 'ipt>';
  const frame = document.createElement('iframe');
  frame.width = String(unit.width);
  frame.height = String(unit.height);
  frame.setAttribute('scrolling', 'no');
  frame.setAttribute('frameborder', '0');
  frame.setAttribute('title', 'advertisement');
  frame.style.cssText = 'border:0;display:block;margin:0 auto';
  /* setAttribute stores the raw string and escapes it itself; pre-escaping with
     &quot; here double-escapes, so the iframe parses a script src wrapped in
     literal quotes (a relative 404 URL) and the banner never loads. */
  frame.setAttribute('srcdoc', inner);
  wrap.appendChild(frame);
  return wrap;
}

/* 展示密度(2026-12-30 起):每页最多 2 位
   · watch 页:播放器下方 + 页脚上方
   · drama 列表页:第一组分集之后 + 页脚上方
   · index/分类页:页脚上方 1 位 */
function mountAdsterraBanners() {
  try {
    const player = document.getElementById('player');
    const footer = document.querySelector('footer');
    /* watch 页:播放器正下方 */
    if (player) player.insertAdjacentElement('afterend', adsterraBannerNode());
    /* 全站:页脚上方;无 <footer> 的页面(如 watch)落在 body 末尾 */
    if (footer) footer.insertAdjacentElement('beforebegin', adsterraBannerNode());
    else document.body.appendChild(adsterraBannerNode());
    /* drama 列表页:插入第一组分集(如 1–40)之后,接住长列表滚动 */
    if (!player) {
      const picker = document.querySelector('.episode-picker');
      const firstGroup = picker && picker.querySelector('details.episode-group');
      if (firstGroup) firstGroup.insertAdjacentElement('afterend', adsterraBannerNode());
    }
  } catch (e) { console.warn('[Ads] banner mount skipped:', e); }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAdsterraBanners);
} else {
  mountAdsterraBanners();
}
