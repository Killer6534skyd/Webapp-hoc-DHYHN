// =========================================================================
// THEME STUDIO (10 COLOR PALETTES + 8 DREAMY SKY WALLPAPERS + ONE-HANDED MODE)
// Features: #26 Warm Sepia Paper Theme, #27 Mobile One-Handed Thumb Mode,
// + Curated Trending & Dreamy Sky Themes
// =========================================================================

const UI_WALLPAPER_STORAGE_KEY = 'hmu_ui_wallpaper_v1';
const UI_WP_OPACITY_STORAGE_KEY = 'hmu_ui_wp_opacity_v1';
const UI_ONE_HANDED_STORAGE_KEY = 'hmu_ui_one_handed_v1';

const APP_THEMES_CATALOG = [
  {
    id: 'light',
    name: 'Sáng Chuẩn Y khoa',
    icon: '☀️',
    mode: 'light',
    metaColor: '#0f766e',
    desc: 'Sạch sẽ, độ tương phản cao — mặc định ĐHYHN',
    swatches: ['#f5f7f6', '#ffffff', '#0f766e', '#a7f3d0'],
    recommendedWp: 'none'
  },
  {
    id: 'dark',
    name: 'Tối Đêm (Slate Dark)',
    icon: '🌙',
    mode: 'dark',
    metaColor: '#0c1218',
    desc: 'Nền tối trung tính dịu mắt khi học khuya',
    swatches: ['#0c1218', '#131c24', '#14b8a6', '#324658'],
    recommendedWp: 'none'
  },
  {
    id: 'sepia',
    name: 'Giấy Ấm (Warm Sepia)',
    icon: '📜',
    mode: 'light',
    metaColor: '#8c5828',
    desc: 'Nền giấy kem ấm giảm ánh sáng xanh khi đọc lâu',
    swatches: ['#faf3e3', '#fffcf4', '#8c5828', '#fdda76'],
    recommendedWp: 'none'
  },
  {
    id: 'matcha',
    name: 'Xanh Matcha Rừng',
    icon: '🍵',
    mode: 'light',
    metaColor: '#023336',
    desc: 'Bảng màu xanh lá tươi mát thư giãn mắt',
    swatches: ['#eaf8e7', '#c1e6ba', '#4da674', '#023336'],
    recommendedWp: 'none'
  },
  {
    id: 'sage',
    name: 'Lá Xô Thơm (Sage)',
    icon: '🌿',
    mode: 'light',
    metaColor: '#5d6c44',
    desc: 'Tông olive-sage cổ điển nhẹ nhàng cho bài dài',
    swatches: ['#e7f5dc', '#cfe1b9', '#98a77c', '#728156'],
    recommendedWp: 'none'
  },
  {
    id: 'rose',
    name: 'Thạch Anh Hồng',
    icon: '🌸',
    mode: 'light',
    metaColor: '#3e3c6e',
    desc: 'Hồng đào pastel phối xanh tím thanh lịch',
    swatches: ['#f6e8df', '#feae97', '#fe979b', '#3e3c6e'],
    recommendedWp: 'sky_peach_dawn'
  },
  {
    id: 'sky',
    name: 'Mây Trời Pastel',
    icon: '☁️',
    mode: 'light',
    metaColor: '#6d54b5',
    desc: 'Tím oải hương & xanh mây bồng bềnh nhẹ nhàng',
    swatches: ['#f4e7fb', '#f6bcba', '#c8a8e9', '#c3c7f4'],
    recommendedWp: 'sky_lilac_pastel'
  },
  {
    id: 'aurora',
    name: 'Cực Quang Biển Sâu',
    icon: '🌌',
    mode: 'dark',
    metaColor: '#0c2333',
    desc: 'Chế độ tối xanh ngọc biển sâu & cực quang mint',
    swatches: ['#213a58', '#0c6478', '#09d1c7', '#80ee98'],
    recommendedWp: 'sky_starry_teal'
  },
  {
    id: 'berry',
    name: 'Hoàng Hôn Tím Đậm',
    icon: '🍇',
    mode: 'dark',
    metaColor: '#321428',
    desc: 'Chế độ tối mận chín ấm áp kết hợp cam san hô',
    swatches: ['#4c1d3d', '#852e4e', '#dc586d', '#ffbb94'],
    recommendedWp: 'sky_rose_sunset'
  },
  {
    id: 'starry',
    name: 'Đêm Sao Mộng Mơ',
    icon: '🌠',
    mode: 'dark',
    metaColor: '#161f38',
    desc: 'Bầu trời đêm đầy sao xanh chàm & ánh trăng dịu',
    swatches: ['#141a2e', '#344273', '#7ea8e6', '#d48fb8'],
    recommendedWp: 'sky_midnight_moon'
  }
];

const APP_WALLPAPERS_CATALOG = [
  { id: 'none', name: 'Nền màu phẳng', icon: '🎨', path: '', mood: 'Tối giản, tập trung tối đa' },
  { id: 'sky_clear_clouds', name: 'Mây Trời Xanh', icon: '☁️', path: 'assets/themes/sky_clear_clouds.jpg', mood: 'Sáng nhẹ, trong trẻo' },
  { id: 'sky_lilac_pastel', name: 'Mây Tím Pastel', icon: '💜', path: 'assets/themes/sky_lilac_pastel.jpg', mood: 'Mộng mơ, dịu mắt' },
  { id: 'sky_peach_dawn', name: 'Bình Minh Ấm', icon: '🍑', path: 'assets/themes/sky_peach_dawn.jpg', mood: 'Kem đào ấm áp' },
  { id: 'sky_rose_sunset', name: 'Hoàng Hôn Hồng', icon: '🌅', path: 'assets/themes/sky_rose_sunset.jpg', mood: 'Chiều hồng lãng mạn' },
  { id: 'sky_whale_gold', name: 'Cá Voi Mây Chiều', icon: '🐋', path: 'assets/themes/sky_whale_gold.jpg', mood: 'Nghệ thuật, sáng tạo' },
  { id: 'sky_starry_teal', name: 'Đêm Sao Ngọc', icon: '✨', path: 'assets/themes/sky_starry_teal.jpg', mood: 'Tối dịu xanh ngọc' },
  { id: 'sky_midnight_moon', name: 'Trăng Đêm Mộng Mơ', icon: '🌙', path: 'assets/themes/sky_midnight_moon.jpg', mood: 'Đêm tím đầy sao' },
  { id: 'sky_moon_gold', name: 'Trăng Vàng Đêm Sao', icon: '🌟', path: 'assets/themes/sky_moon_gold.jpg', mood: 'Huyền ảo, ấm áp' }
];

const APP_THEME_PRESET_COMBOS = [
  { label: '☁️ Sáng Mây Xanh', theme: 'light', wp: 'sky_clear_clouds', opacity: 32 },
  { label: '💜 Mây Tím Mộng Mơ', theme: 'sky', wp: 'sky_lilac_pastel', opacity: 34 },
  { label: '📜 Giấy Ấm Cổ Điển', theme: 'sepia', wp: 'none', opacity: 25 },
  { label: '🍵 Matcha Thanh Mát', theme: 'matcha', wp: 'none', opacity: 25 },
  { label: '✨ Đêm Sao Cực Quang', theme: 'aurora', wp: 'sky_starry_teal', opacity: 30 },
  { label: '🌙 Trăng Đêm Mộng Mơ', theme: 'starry', wp: 'sky_midnight_moon', opacity: 34 },
  { label: '🌅 Hoàng Hôn Tím Ấm', theme: 'berry', wp: 'sky_rose_sunset', opacity: 28 },
  { label: '🐋 Cá Voi Mây Chiều', theme: 'sepia', wp: 'sky_whale_gold', opacity: 28 }
];

function getThemeMetaById(themeId) {
  return APP_THEMES_CATALOG.find(t => t.id === themeId) || APP_THEMES_CATALOG[0];
}

function getCurrentAppThemeId() {
  try {
    const saved = localStorage.getItem(UI_THEME_STORAGE_KEY);
    if (saved && APP_THEMES_CATALOG.some(t => t.id === saved)) return saved;
  } catch (e) {}
  return 'light';
}

function getCurrentAppWallpaperId() {
  try {
    const saved = localStorage.getItem(UI_WALLPAPER_STORAGE_KEY);
    if (saved && APP_WALLPAPERS_CATALOG.some(w => w.id === saved)) return saved;
  } catch (e) {}
  return 'none';
}

function getCurrentAppWallpaperOpacity() {
  try {
    const raw = parseInt(localStorage.getItem(UI_WP_OPACITY_STORAGE_KEY) || '30', 10);
    if (!Number.isNaN(raw)) return Math.max(12, Math.min(65, raw));
  } catch (e) {}
  return 30;
}

function applyAppWallpaper(wpId, opacityPct) {
  const wp = APP_WALLPAPERS_CATALOG.find(w => w.id === wpId) || APP_WALLPAPERS_CATALOG[0];
  const op = typeof opacityPct === 'number' ? Math.max(12, Math.min(65, opacityPct)) : getCurrentAppWallpaperOpacity();
  const root = document.documentElement;
  if (wp.id !== 'none' && wp.path) {
    root.style.setProperty('--app-wallpaper-url', 'url("' + wp.path + '")');
    root.style.setProperty('--app-wallpaper-opacity', (op / 100).toFixed(2));
    document.body.classList.add('has-sky-wallpaper');
  } else {
    root.style.removeProperty('--app-wallpaper-url');
    root.style.removeProperty('--app-wallpaper-opacity');
    document.body.classList.remove('has-sky-wallpaper');
  }
  try {
    localStorage.setItem(UI_WALLPAPER_STORAGE_KEY, wp.id);
    localStorage.setItem(UI_WP_OPACITY_STORAGE_KEY, String(op));
  } catch (e) {}
}

function applyAppTheme(themeId, silent) {
  const theme = getThemeMetaById(themeId);
  const root = document.documentElement;
  if (theme.mode === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
  if (theme.id === 'light' || theme.id === 'dark') {
    root.removeAttribute('data-palette');
  } else {
    root.setAttribute('data-palette', theme.id);
  }
  try {
    localStorage.setItem(UI_THEME_STORAGE_KEY, theme.id);
  } catch (e) {}
  syncThemeToggleButtonsUI();
  if (!silent && typeof showToast === 'function') {
    showToast(theme.icon + ' Đã chuyển giao diện: ' + theme.name);
  }
}

function applyThemePresetCombo(themeId, wpId, opacityPct) {
  applyAppTheme(themeId, true);
  applyAppWallpaper(wpId, opacityPct);
  const t = getThemeMetaById(themeId);
  const w = APP_WALLPAPERS_CATALOG.find(x => x.id === wpId);
  if (typeof showToast === 'function') {
    showToast('✨ Đã áp dụng phong cách: ' + t.name + (w && w.id !== 'none' ? (' + ' + w.name) : ''));
  }
  renderThemeStudioModalBody();
}

// Upgrade base state.js theme hooks seamlessly
function syncThemeToggleButtonsUI() {
  const theme = getThemeMetaById(getCurrentAppThemeId());
  const isDark = theme.mode === 'dark';
  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    const iconEl = btn.querySelector('.theme-toggle-icon');
    const labelEl = btn.querySelector('.theme-toggle-label');
    if (iconEl) iconEl.textContent = theme.icon;
    if (labelEl) labelEl.textContent = theme.name;
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  });
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme.metaColor || (isDark ? '#0c1218' : '#0f766e'));
}

function initAppTheme() {
  applyAppTheme(getCurrentAppThemeId(), true);
  applyAppWallpaper(getCurrentAppWallpaperId(), getCurrentAppWallpaperOpacity());
  initOneHandedMode();
}

function toggleAppTheme() {
  const cur = getThemeMetaById(getCurrentAppThemeId());
  if (cur.mode === 'dark') {
    applyAppTheme('light', false);
  } else {
    applyAppTheme('dark', false);
  }
}

// -------------------------------------------------------------------------
// #27. MOBILE ONE-HANDED THUMB MODE
// -------------------------------------------------------------------------
function isOneHandedModeEnabled() {
  try {
    return localStorage.getItem(UI_ONE_HANDED_STORAGE_KEY) === '1';
  } catch (e) {
    return false;
  }
}

function initOneHandedMode() {
  const enabled = isOneHandedModeEnabled();
  document.body.classList.toggle('one-handed-mode', enabled);
  syncOneHandedButtonsUI();
}

function toggleOneHandedMode(forceVal) {
  const next = typeof forceVal === 'boolean' ? forceVal : !isOneHandedModeEnabled();
  document.body.classList.toggle('one-handed-mode', next);
  try {
    localStorage.setItem(UI_ONE_HANDED_STORAGE_KEY, next ? '1' : '0');
  } catch (e) {}
  syncOneHandedButtonsUI();
  if (typeof showToast === 'function') {
    showToast(next
      ? '👍 Đã BẬT Chế độ Một tay (Nút lớn dễ bấm bằng ngón cái trên điện thoại)'
      : '📱 Đã TẮT Chế độ Một tay');
  }
}

function syncOneHandedButtonsUI() {
  const on = isOneHandedModeEnabled();
  document.querySelectorAll('.one-handed-toggle-btn').forEach(btn => {
    btn.classList.toggle('bg-teal-700', on);
    btn.classList.toggle('text-white', on);
    btn.classList.toggle('border-teal-700', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

// -------------------------------------------------------------------------
// THEME STUDIO POP-UP MODAL
// -------------------------------------------------------------------------
function openThemeStudioModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !footerEl) return;
  titleEl.textContent = '🎨 Kho Giao diện, Bảng màu & Hình nền Mây Trời (10 Theme • 8 Hình nền)';
  renderThemeStudioModalBody();
  footerEl.innerHTML =
    '<button type="button" onclick="applyThemePresetCombo(\'light\', \'none\', 30)" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold">↺ Về mặc định</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Xong</button>';
  modal.classList.remove('hidden');
}

function renderThemeStudioModalBody() {
  const bodyEl = document.getElementById('customDataModalBody');
  if (!bodyEl) return;
  const curTheme = getCurrentAppThemeId();
  const curWp = getCurrentAppWallpaperId();
  const curOp = getCurrentAppWallpaperOpacity();
  const oneHand = isOneHandedModeEnabled();

  const combosHtml = APP_THEME_PRESET_COMBOS.map(c =>
    '<button type="button" onclick="applyThemePresetCombo(\'' + c.theme + '\', \'' + c.wp + '\', ' + c.opacity + ')" class="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/70 text-[11px] font-bold text-slate-800 transition">' + escapeHtml(c.label) + '</button>'
  ).join('');

  const themesHtml = APP_THEMES_CATALOG.map(t => {
    const active = curTheme === t.id;
    const dots = t.swatches.map(hex => '<span class="w-4 h-4 rounded-full border border-black/15 inline-block" style="background:' + hex + '"></span>').join('');
    return '<button type="button" onclick="applyAppTheme(\'' + t.id + '\'); renderThemeStudioModalBody();" class="text-left p-3 rounded-xl border transition space-y-1.5 ' + (active ? 'border-teal-600 ring-2 ring-teal-500/40 bg-teal-50/40' : 'border-slate-200 bg-white hover:border-teal-300') + '">' +
      '<div class="flex items-center justify-between gap-2">' +
        '<span class="text-xs font-extrabold text-slate-900 flex items-center gap-1.5"><span>' + t.icon + '</span><span>' + escapeHtml(t.name) + '</span></span>' +
        '<span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold uppercase ' + (t.mode === 'dark' ? 'bg-slate-800 text-slate-100' : 'bg-amber-50 text-amber-800 border border-amber-200') + '">' + (t.mode === 'dark' ? 'Tối' : 'Sáng') + '</span>' +
      '</div>' +
      '<div class="flex items-center gap-1">' + dots + '</div>' +
      '<div class="text-[11px] text-slate-500 leading-snug">' + escapeHtml(t.desc) + '</div>' +
    '</button>';
  }).join('');

  const wpsHtml = APP_WALLPAPERS_CATALOG.map(w => {
    const active = curWp === w.id;
    const preview = w.path
      ? '<div class="h-16 w-full rounded-lg bg-cover bg-center border border-black/10" style="background-image:url(\'' + w.path + '\')"></div>'
      : '<div class="h-16 w-full rounded-lg bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-lg">🎨</div>';
    return '<button type="button" onclick="applyAppWallpaper(\'' + w.id + '\'); renderThemeStudioModalBody();" class="text-left p-2 rounded-xl border transition space-y-1.5 ' + (active ? 'border-teal-600 ring-2 ring-teal-500/40 bg-teal-50/40' : 'border-slate-200 bg-white hover:border-teal-300') + '">' +
      preview +
      '<div class="text-[11px] font-extrabold text-slate-800 truncate">' + w.icon + ' ' + escapeHtml(w.name) + '</div>' +
      '<div class="text-[10px] text-slate-500 truncate">' + escapeHtml(w.mood) + '</div>' +
    '</button>';
  }).join('');

  bodyEl.innerHTML = '<div class="space-y-4">' +
    '<div class="space-y-2">' +
      '<div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">✨ Phối sẵn 1 chạm (Theme + Mây Trời)</div>' +
      '<div class="flex flex-wrap gap-1.5">' + combosHtml + '</div>' +
    '</div>' +
    '<div class="space-y-2">' +
      '<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">🎨 10 Bảng màu Giao diện (Sáng • Giấy Ấm • Botanical • Pastel • Tối)</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">' + themesHtml + '</div>' +
    '</div>' +
    '<div class="space-y-2.5 pt-2 border-t border-slate-200">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">☁️ Hình nền Mây Trời Mộng Mơ (Tùy chọn phủ mờ sau khung kính)</div>' +
        '<label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">' +
          '<span>Độ hiện rõ nền: <strong id="themeWpOpacityVal" class="font-mono text-teal-700">' + curOp + '%</strong></span>' +
          '<input type="range" min="12" max="65" step="2" value="' + curOp + '" oninput="document.getElementById(\'themeWpOpacityVal\').textContent=this.value+\'%\'; applyAppWallpaper(getCurrentAppWallpaperId(), Number(this.value));" class="w-28 accent-teal-700" />' +
        '</label>' +
      '</div>' +
      '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">' + wpsHtml + '</div>' +
    '</div>' +
    '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">' +
      '<div>' +
        '<div class="text-xs font-extrabold text-slate-900">👍 Chế độ Một Tay trên Điện thoại (One-Handed Thumb Mode)</div>' +
        '<div class="text-[11px] text-slate-500">Phóng to nút đáp án A/B/C/D &amp; dồn thao tác chính xuống tầm ngón cái khi cầm dọc.</div>' +
      '</div>' +
      '<button type="button" onclick="toggleOneHandedMode(); renderThemeStudioModalBody();" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ' + (oneHand ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100') + '">' + (oneHand ? '✅ Đang BẬT' : 'Đang TẮT') + '</button>' +
    '</div>' +
  '</div>';
}
