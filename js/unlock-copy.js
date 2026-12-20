/* Translations used by the episode list and its unlock dialog. */
{
  const messages = {
    en: [
      'Watch the first 3 episodes freely. Your first unlock is free. After that, watch a short ad to unlock the episodes shown.',
      'Unlock episode {n}', 'Unlocks episodes {from}–{to}', 'Unlock for free', 'Watch an ad to unlock',
      'Back to episode {n}', 'Locked', 'Unlocked', 'Loading ad…'
    ],
    zh: [
      '前 3 集可直接观看。首次免费解锁，之后看一段短广告即可解锁提示范围内的剧集。',
      '解锁第 {n} 集', '本次解锁第 {from}–{to} 集', '免费解锁', '看短广告解锁',
      '返回第 {n} 集', '待解锁', '已解锁', '正在加载广告…'
    ],
    zht: [
      '前 3 集可直接觀看。首次免費解鎖，之後看一段短廣告即可解鎖提示範圍內的集數。',
      '解鎖第 {n} 集', '本次解鎖第 {from}–{to} 集', '免費解鎖', '看短廣告解鎖',
      '返回第 {n} 集', '待解鎖', '已解鎖', '正在載入廣告…'
    ],
    id: [
      'Tonton 3 episode pertama secara gratis. Pembukaan pertama gratis. Setelah itu, tonton iklan singkat untuk membuka episode yang ditampilkan.',
      'Buka episode {n}', 'Membuka episode {from}–{to}', 'Buka gratis', 'Tonton iklan untuk membuka',
      'Kembali ke episode {n}', 'Terkunci', 'Terbuka', 'Memuat iklan…'
    ],
    th: [
      'ดู 3 ตอนแรกได้ทันที ปลดล็อกครั้งแรกฟรี หลังจากนั้นดูโฆษณาสั้นเพื่อปลดล็อกตอนตามช่วงที่แสดง',
      'ปลดล็อกตอนที่ {n}', 'ปลดล็อกตอนที่ {from}–{to}', 'ปลดล็อกฟรี', 'ดูโฆษณาเพื่อปลดล็อก',
      'กลับไปตอนที่ {n}', 'ล็อกอยู่', 'ปลดล็อกแล้ว', 'กำลังโหลดโฆษณา…'
    ],
    vi: [
      'Xem tự do 3 tập đầu. Lần mở khóa đầu tiên miễn phí. Sau đó, xem một quảng cáo ngắn để mở các tập được hiển thị.',
      'Mở khóa tập {n}', 'Mở khóa từ tập {from} đến tập {to}', 'Mở khóa miễn phí', 'Xem quảng cáo để mở khóa',
      'Trở lại tập {n}', 'Chưa mở khóa', 'Đã mở khóa', 'Đang tải quảng cáo…'
    ],
    ms: [
      'Tonton 3 episod pertama secara percuma. Kali pertama anda membuka episod adalah percuma. Selepas itu, tonton iklan pendek untuk membuka episod yang ditunjukkan.',
      'Buka episod {n}', 'Membuka episod {from}–{to}', 'Buka secara percuma', 'Tonton iklan untuk membuka',
      'Kembali ke episod {n}', 'Terkunci', 'Dibuka', 'Memuatkan iklan…'
    ],
    fil: [
      'Mapapanood agad ang unang 3 episode. Libre ang unang pag-unlock. Pagkatapos, manood ng maikling ad para mabuksan ang mga episode na nakalista.',
      'I-unlock ang episode {n}', 'Bubuksan ang episode {from}–{to}', 'I-unlock nang libre', 'Manood ng ad para mag-unlock',
      'Bumalik sa episode {n}', 'Naka-lock', 'Naka-unlock', 'Nilo-load ang ad…'
    ]
  };
  const keys = ['unlock_rules', 'unlock_heading', 'unlock_range', 'unlock_first',
    'unlock_ad', 'unlock_back', 'ep_locked', 'ep_unlocked', 'unlock_loading'];
  const availability = {
    en: ['This series could not be found.', 'This episode has no video available. Choose another episode.'],
    zh: ['未找到这部剧。', '本集暂无视频，请选择其他集数。'],
    zht: ['找不到這部劇。', '本集暫無影片，請選擇其他集數。'],
    id: ['Serial ini tidak ditemukan.', 'Video untuk episode ini belum tersedia. Pilih episode lain.'],
    th: ['ไม่พบซีรีส์เรื่องนี้', 'ตอนนี้ยังไม่มีวิดีโอ โปรดเลือกตอนอื่น'],
    vi: ['Không tìm thấy bộ phim này.', 'Tập này chưa có video. Hãy chọn tập khác.'],
    ms: ['Siri ini tidak ditemui.', 'Video untuk episod ini belum tersedia. Pilih episod lain.'],
    fil: ['Hindi makita ang seryeng ito.', 'Walang video para sa episode na ito. Pumili ng ibang episode.']
  };
  for (const [lang, [show, episode]] of Object.entries(availability)) {
    I18N[lang].show_unavailable = show;
    I18N[lang].episode_unavailable = episode;
  }
  for (const [lang, values] of Object.entries(messages)) {
    keys.forEach((key, index) => { I18N[lang][key] = values[index]; });
  }
}
