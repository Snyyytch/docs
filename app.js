/* ===== ВАШИ НАСТРОЙКИ (замените значения) ===== */
const SITE = 'ДокиОнлайн';                 // ЗАМЕНИТЬ: название сайта (водяной знак, шапка)
const PAY_URL = 'https://t.me/Snyyytch'; // ссылка на оплату/связь: Telegram. Можно заменить на платёжную ссылку или mailto:
const CODES = ['DOC-38DM-BPH8', 'DOC-3PDW-U56K', 'DOC-4YQF-L6WE', 'DOC-5WYR-KV8C', 'DOC-9KWY-Q2TZ', 'DOC-A43U-7MDV', 'DOC-C5LV-SJBC', 'DOC-CUZ7-XJG5', 'DOC-CVAN-ATNE', 'DOC-DFHA-4W2Z', 'DOC-DM7F-783S', 'DOC-EG2J-QCT7', 'DOC-G97S-Q8DE', 'DOC-HJFP-6JHR', 'DOC-HP2T-PETF', 'DOC-JD8Q-D6FU', 'DOC-JSJU-XVUT', 'DOC-KSVZ-CVX7', 'DOC-L744-KNV7', 'DOC-LE6H-MN4M', 'DOC-N48E-M5QL', 'DOC-Q3N3-SQ5J', 'DOC-S32W-9XXA', 'DOC-S5A3-5H9H', 'DOC-T9QL-WC7J', 'DOC-WC7S-JX7G', 'DOC-WVTL-XT7Y', 'DOC-YHT5-E675', 'DOC-YKEV-4SDQ', 'DOC-YWYY-6L2Q'];  // ЗАМЕНИТЬ при необходимости: коды, выданные после оплаты. ТОЛЬКО ЗАГЛАВНЫМИ буквами.
// Внимание: коды видны любому, кто откроет app.js. Это временная защита «для начала».

const METRIKA_ID = 114908243; // номер счётчика Яндекс Метрики (сам код счётчика вставлен в <head> страниц, см. build.py)
const goal = n => { try { if (METRIKA_ID && window.ym) ym(METRIKA_ID, 'reachGoal', n); } catch (x) { } };
document.addEventListener('click', ev => { const a = ev.target.closest && ev.target.closest('a[href*="t.me"]'); if (a) goal('telegram'); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });

const $ = s => document.querySelector(s);
const on = (s, fn) => { const x = $(s); if (x) x.onclick = fn; };
const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = n => n.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dt = s => s ? s.split('-').reverse().join('.') : '';
const img = k => { const v = localStorage.getItem('dg_' + k); return v ? `<img class="i-${k}" src="${v}" alt="">` : ''; };
const tot = it => it.reduce((a, x) => a + (+x.q || 0) * (+x.p || 0), 0);

/* --- сумма прописью --- */
function pl(x, w) { const m = x % 100, l = x % 10; return m > 10 && m < 20 ? w[2] : l == 1 ? w[0] : l > 1 && l < 5 ? w[1] : w[2]; }
function words(n) {
  const u = [['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'], ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять']];
  const t = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
  const d = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
  const h = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];
  const tri = (x, f) => { const r = [], a = Math.floor(x / 100), b = Math.floor(x % 100 / 10), c = x % 10; if (a) r.push(h[a]); if (b == 1) r.push(t[c]); else { if (b) r.push(d[b]); if (c) r.push(u[f][c]); } return r.join(' '); };
  if (n == 0) return 'ноль';
  const r = [];
  for (const [v, w, f] of [[1e9, ['миллиард', 'миллиарда', 'миллиардов'], 0], [1e6, ['миллион', 'миллиона', 'миллионов'], 0], [1e3, ['тысяча', 'тысячи', 'тысяч'], 1]]) {
    const x = Math.floor(n / v) % 1000; if (x) r.push(tri(x, f), pl(x, w));
  }
  if (n % 1000) r.push(tri(n % 1000, 0));
  return r.join(' ');
}
function rub(s) {
  s = Math.round(s * 100); const r = Math.floor(s / 100), k = s % 100, w = words(r);
  return w[0].toUpperCase() + w.slice(1) + ' ' + pl(r, ['рубль', 'рубля', 'рублей']) + ' ' + String(k).padStart(2, '0') + ' коп.';
}

/* --- шаблоны документов --- */
const rows = it => `<table><tr><th>№</th><th>Наименование</th><th>Кол-во</th><th>Цена</th><th>Сумма</th></tr>${it.map((x, i) => `<tr><td>${i + 1}</td><td>${e(x.n)}</td><td class="r">${+x.q || 0}</td><td class="r">${fmt(+x.p || 0)}</td><td class="r">${fmt((+x.q || 0) * (+x.p || 0))}</td></tr>`).join('')}</table>`;
function payText(f, t) {
  const cl = s => String(s || '').replace(/\|/g, ' ').trim(), rs = (f.rs || '').replace(/\s/g, ''), ks = (f.ks || '').replace(/\s/g, ''), bik = (f.bik || '').replace(/\s/g, '');
  if (!f.sn || !f.bank || !/^\d{9}$/.test(bik) || !/^\d{20}$/.test(rs) || !/^\d{20}$/.test(ks)) return '';
  let s = 'ST00012|Name=' + cl(f.sn) + '|PersonalAcc=' + rs + '|BankName=' + cl(f.bank) + '|BIC=' + bik + '|CorrespAcc=' + ks;
  if (f.si) s += '|PayeeINN=' + f.si.replace(/\s/g, '');
  return s + '|Sum=' + Math.round(t * 100) + '|Purpose=' + cl('Оплата по счёту № ' + (f.num || '') + ' от ' + dt(f.date));
}
function qrUrl(txt, s) {
  try {
    const q = mk(txt, 'M'), n = q.getModuleCount(), g = 2, m = Math.max(1, Math.floor(s / (n + 2 * g))), c = document.createElement('canvas'), cx = c.getContext('2d'), o = Math.floor((s - m * n) / 2);
    c.width = c.height = s; cx.fillStyle = '#fff'; cx.fillRect(0, 0, s, s); cx.fillStyle = '#000';
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) cx.fillRect(o + k * m, o + r * m, m, m);
    return c.toDataURL('image/png');
  } catch (err) { return ''; }
}
function payBlock(f, t) {
  if (f.qrpay != '1') return '';
  const p = payText(f, t), u = p ? qrUrl(p, 240) : '';
  return u ? '<div style="margin-top:8px"><img src="' + u + '" width="110" height="110" alt="QR-код для оплаты" style="display:block"><span style="font-size:11px">Оплата по QR-коду (ГОСТ Р 56042-2014)</span></div>' : '<p style="font-size:11px">Для QR-кода заполните название, банк, БИК и два счёта по 20 цифр.</p>';
}
const R = {
  schet: (f, it) => {
    const t = tot(it), v = +f.vat || 0, vs = t * v / (100 + v);
    return `<h2>Счёт на оплату № ${e(f.num)} от ${dt(f.date)}</h2>
<table><tr><td><b>Поставщик</b></td><td>${e(f.sn)}<br>ИНН ${e(f.si)}<br>${e(f.sa)}</td></tr>
<tr><td><b>Банк</b></td><td>${e(f.bank)}, БИК ${e(f.bik)}<br>р/с ${e(f.rs)}<br>к/с ${e(f.ks)}</td></tr>
<tr><td><b>Покупатель</b></td><td>${e(f.cn)}<br>ИНН ${e(f.ci)}<br>${e(f.ca)}</td></tr></table>
${rows(it)}
<p class="r"><b>Итого: ${fmt(t)} ₽</b><br>${v ? `В том числе НДС ${v}%: ${fmt(vs)} ₽` : 'Без НДС'}<br><b>Всего к оплате: ${fmt(t)} ₽</b></p>
<p>Всего наименований ${it.length}, на сумму ${fmt(t)} руб.<br><b>${rub(t)}</b></p>
${payBlock(f, t)}
<div class="seals">${img('sig')}${img('stamp')}</div><div class="sig"><div>Руководитель / ИП (подпись)</div><div>${e(f.sn)}</div></div>`;
  },
  akt: (f, it) => {
    const t = tot(it);
    return `<h2>Акт № ${e(f.num)} от ${dt(f.date)}<br>выполненных работ (оказанных услуг)</h2>
<p>${f.basis ? 'Основание: ' + e(f.basis) + '.<br>' : ''}Исполнитель: ${e(f.en)}, ИНН ${e(f.ei)}.<br>Заказчик: ${e(f.cn)}, ИНН ${e(f.ci)}.</p>
<p>Исполнитель оказал, а Заказчик принял следующие услуги:</p>
${rows(it)}
<p class="r"><b>Итого: ${fmt(t)} ₽</b></p><p>${rub(t)}</p>
<p>Услуги оказаны в полном объёме и в срок. Заказчик претензий по объёму, качеству и срокам не имеет.</p>
<div class="seals">${img('sig')}${img('stamp')}</div><div class="sig"><div>Исполнитель (подпись) ${e(f.en)}</div><div>Заказчик (подпись) ${e(f.cn)}</div></div>`;
  },
  rospiska: f => {
    const s = +f.sum || 0;
    return `<h2>Расписка</h2><p>${e(f.city)}<span style="float:right">${dt(f.date)}</span></p>
<p>Я, ${e(f.gn) || '________'}${f.gp ? ', паспорт: ' + e(f.gp) : ''}, получил(а) от ${e(f.pn) || '________'}${f.pp ? ', паспорт: ' + e(f.pp) : ''}, денежную сумму в размере <b>${fmt(s)} руб.</b> (${rub(s)}) ${f.basis ? 'в качестве ' + e(f.basis) : ''}.</p>
${f.ret ? `<p>${e(f.ret)}</p>` : ''}
<p>Деньги получены полностью. Претензий не имею.</p>
<div class="seals">${img('sig')}${img('stamp')}</div><div class="sig"><div>Подпись ${e(f.gn)}</div><div>Дата</div></div>`;
  },
  zayavlenie: f => {
    const t = f.kind == 'uvol' ? `Прошу уволить меня по собственному желанию ${dt(f.d1) || '«__» ________ 20__ г.'}.` : f.kind == 'help' ? `Прошу оказать мне материальную помощь в связи с ${e(f.reason) || '________'}.` : `Прошу предоставить мне ежегодный оплачиваемый отпуск с ${dt(f.d1) || '________'} по ${dt(f.d2) || '________'}.`;
    return `<div style="text-align:right;margin-left:45%">${e(f.org)}<br>${e(f.boss)}<br>от ${e(f.me)}</div><h2 style="margin-top:36px">Заявление</h2><p style="text-indent:2em">${t}</p><div class="seals">${img('sig')}${img('stamp')}</div><div class="sig"><div>${dt(f.date)}</div><div>Подпись</div></div>`;
  },
  rezyume: f => {
    const li = s => s ? '<ul>' + e(s).split('\n').filter(x => x.trim()).map(x => `<li>${x}</li>`).join('') + '</ul>' : '';
    const sec = (t, b) => b ? `<h3 style="margin:14px 0 4px;border-bottom:1px solid #444">${t}</h3>${b}` : '';
    return `<h2 style="text-align:left;font-size:24px">${e(f.name) || 'Фамилия Имя Отчество'}</h2><p><b>${e(f.pos)}</b></p><p>${[f.city, f.phone, f.email].filter(Boolean).map(e).join(' · ')}</p>${sec('О себе', f.about ? `<p>${e(f.about)}</p>` : '')}${sec('Опыт работы', li(f.exp))}${sec('Образование', li(f.edu))}${sec('Навыки', li(f.skills))}`;
  },
  kp: (f, it) => {
    const t = tot(it);
    return `<h2>Коммерческое предложение${f.num ? ' № ' + e(f.num) : ''} от ${dt(f.date)}</h2><p><b>От:</b> ${e(f.en)}<br>${e(f.ec)}<br><b>Кому:</b> ${e(f.cn)}</p><p><b>${e(f.topic)}</b></p><p>${e(f.intro)}</p>${rows(it)}<p class="r"><b>Итого: ${fmt(t)} ₽</b></p>${f.terms ? `<p><b>Условия:</b> ${e(f.terms)}</p>` : ''}${f.valid ? `<p>Предложение действительно до ${dt(f.valid)}.</p>` : ''}<div class="seals">${img('sig')}${img('stamp')}</div><div class="sig"><div>${e(f.en)}</div><div>Подпись, печать</div></div>`;
  }
};

/* --- QR --- */
const mk = (txt, e) => { qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']; const q = qrcode(0, e || 'M'); q.addData(txt); q.make(); return q; };
const esc2 = s => String(s || '').replace(/([\\;,:"])/g, '\\$1');
function qrText(f) {
  const k = f.k || 'text';
  if (k == 'wifi') return f.w_ssid ? 'WIFI:T:' + (f.w_enc || 'WPA') + ';S:' + esc2(f.w_ssid) + ';' + (f.w_enc == 'nopass' ? '' : 'P:' + esc2(f.w_pass) + ';') + ';' : '';
  if (k == 'tel') return f.p_tel ? 'tel:' + f.p_tel.replace(/\s/g, '') : '';
  if (k == 'mail') return f.m_to ? 'mailto:' + f.m_to + '?subject=' + encodeURIComponent(f.m_sub || '') + '&body=' + encodeURIComponent(f.m_body || '') : '';
  if (k == 'tg') return f.g_user ? 'https://t.me/' + f.g_user.replace(/^@/, '').trim() : '';
  if (k == 'vcard') return (f.v_name || f.v_tel || f.v_mail) ? 'BEGIN:VCARD\nVERSION:3.0\nFN:' + (f.v_name || '') + '\nORG:' + (f.v_org || '') + '\nTEL:' + (f.v_tel || '') + '\nEMAIL:' + (f.v_mail || '') + '\nURL:' + (f.v_url || '') + '\nEND:VCARD' : '';
  if (k == 'geo') return (f.geo_lat && f.geo_lon) ? 'geo:' + f.geo_lat + ',' + f.geo_lon : '';
  return f.t || '';
}
const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
function qr() {
  const f = S.f, c = $('#qc'), s = +f.s || 300, x = c.getContext('2d'), txt = qrText(f), mg = +f.mg >= 0 ? +f.mg : 4, c1 = f.c1 || '#000000', c2 = f.c2 || '#ffffff';
  document.querySelectorAll('[data-qk]').forEach(d => { d.hidden = d.dataset.qk != (f.k || 'text'); });
  c.width = c.height = s; x.fillStyle = c2; x.fillRect(0, 0, s, s);
  const w = $('#qwarn');
  if (w) { const p = lum(c1), q2 = lum(c2), ratio = (Math.max(p, q2) + .05) / (Math.min(p, q2) + .05); w.textContent = ratio < 3 ? 'Низкий контраст: код может не считываться. Выберите тёмный цвет кода на светлом фоне.' : p > q2 ? 'Светлый код на тёмном фоне читается не всеми сканерами, надёжнее тёмный на светлом.' : ''; }
  if (!txt) return;
  try {
    const q = mk(txt, f.e), n = q.getModuleCount(), m = Math.max(1, Math.floor(s / (n + 2 * mg))), o = Math.floor((s - m * n) / 2);
    x.fillStyle = c1;
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect(o + k * m, o + r * m, m, m);
  } catch (err) { x.fillStyle = '#c00'; x.fillText('Слишком длинный текст, уменьшите размер данных или выберите уровень L', 10, 20); }
}

/* --- общие элементы --- */
const th = localStorage.getItem('dg_theme'); if (th) document.documentElement.dataset.theme = th;
document.querySelectorAll('.sn').forEach(x => x.textContent = SITE);
/* --- фон: «поле течений» из тонких штрихов --- */
const bg = $('#bg');
if (bg) {
  const x = bg.getContext('2d'), rm = matchMedia('(prefers-reduced-motion:reduce)').matches, S = 30;
  let W, H, last = 0;
  const init = () => { W = bg.width = innerWidth; H = bg.height = innerHeight; };
  const draw = t => {
    if (!rm && t - last < 33) return requestAnimationFrame(draw);
    last = t; x.clearRect(0, 0, W, H);
    x.strokeStyle = document.documentElement.dataset.theme == 'light' ? '#522B5B' : '#DFB6B2'; x.lineWidth = 1;
    const m = Math.min(W, H) * .35;
    for (let gx = S / 2; gx < W; gx += S) for (let gy = S / 2; gy < H; gy += S) {
      const a = Math.sin(gx / 190 + t / 4000) + Math.cos(gy / 160 - t / 5000) + Math.sin((gx + gy) / 260) + 1.2;
      const al = Math.min(1, Math.hypot(gx - W * .15, gy - H * .5) / m) * .2; if (al < .02) continue;
      x.globalAlpha = al; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + Math.cos(a) * S * .7, gy + Math.sin(a) * S * .7); x.stroke();
    }
    if (!rm) requestAnimationFrame(draw);
  };
  init(); draw(0);
  addEventListener('resize', () => { if (innerWidth != W) { init(); if (rm) draw(0); } });
}
/* --- окно «Настройки» --- */
const dlg = $('#sd');
const applyTheme = v => { const r = document.documentElement; if (v === 'auto') { delete r.dataset.theme; localStorage.removeItem('dg_theme'); } else { r.dataset.theme = v; localStorage.setItem('dg_theme', v); } };
on('#settings', () => {
  $('#thsel').value = localStorage.getItem('dg_theme') == 'light' ? 'light' : 'auto';
  $('#wmst').textContent = CODES.includes(localStorage.getItem('dg_code')) ? 'Код принят: водяной знак отключён.' : 'Водяной знак включён (код не введён).';
  dlg.showModal();
});
on('#sclose', () => dlg.close());
if (dlg) $('#thsel').onchange = ev => applyTheme(ev.target.value);
on('#clearall', () => { if (confirm('Удалить все сохранённые данные сайта (формы, код, тема)?')) { Object.keys(localStorage).filter(k => k.startsWith('dg_')).forEach(k => localStorage.removeItem(k)); location.reload(); } });
on('#exp', () => { const o = {}; Object.keys(localStorage).filter(k => k.startsWith('dg_')).forEach(k => o[k] = localStorage.getItem(k)); const a = document.createElement('a'); a.download = 'dokionline-data.json'; a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })); a.click(); });
on('#imp', () => $('#impf').click());
if ($('#impf')) $('#impf').onchange = ev => { const f = ev.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); Object.keys(o).filter(k => k.startsWith('dg_')).forEach(k => localStorage.setItem(k, o[k])); location.reload(); } catch (x) { alert('Не удалось прочитать файл.'); } }); };

/* --- страница генератора --- */
const doc = document.body.dataset.doc, K = 'dg_' + doc;
let S = {};
if (doc) {
  try { S = JSON.parse(localStorage.getItem(K)) || {}; } catch (x) { }
  S.f = S.f || {}; S.items = S.items || [{ n: '', q: 1, p: 0 }];
  const pv = $('#preview'), fm = $('#form'), box = $('#items');
  const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (x) { } };
  const wm = () => !CODES.includes(localStorage.getItem('dg_code'));
  const render = () => {
    if (doc == 'qr') return qr();
    pv.innerHTML = R[doc](S.f, S.items); pv.dataset.wm = SITE; pv.classList.toggle('wm', wm());
    const p = $('#pay'); if (p) p.style.display = wm() ? '' : 'none';
  };
  fm.querySelectorAll('[name]').forEach(el => {
    if (S.f[el.name] != null) el.value = S.f[el.name];
    else { if (el.dataset.d == 'today') el.value = new Date().toISOString().slice(0, 10); S.f[el.name] = el.value; }
    el.oninput = () => { S.f[el.name] = el.value; save(); render(); };
  });
  if (box) {
    const draw = () => box.innerHTML = S.items.map((x, i) => `<div class="row"><input data-i="${i}" data-k="n" value="${e(x.n)}" placeholder="Название"><input data-i="${i}" data-k="q" type="number" min="0" step="any" value="${x.q}"><input data-i="${i}" data-k="p" type="number" min="0" step="any" value="${x.p}"><button type="button" data-del="${i}" aria-label="Удалить">×</button></div>`).join('');
    box.oninput = ev => { const t = ev.target; S.items[t.dataset.i][t.dataset.k] = t.value; save(); render(); };
    box.onclick = ev => { const d = ev.target.dataset.del; if (d != null) { S.items.splice(d, 1); if (!S.items.length) S.items.push({ n: '', q: 1, p: 0 }); save(); draw(); render(); } };
    on('#add', () => { S.items.push({ n: '', q: 1, p: 0 }); save(); draw(); });
    draw();
  }
  const pay = $('#pay'); if (pay) pay.href = PAY_URL;
  on('#pdf', () => { goal('pdf'); window.print(); }); // в окне печати выберите «Сохранить как PDF»
  on('#clear', () => { if (confirm('Удалить все сохранённые данные этой страницы?')) { localStorage.removeItem(K); location.reload(); } });
  on('#codeb', () => {
    const v = $('#code').value.trim().toUpperCase();
    if (CODES.includes(v)) { localStorage.setItem('dg_code', v); goal('code'); render(); alert('Код принят, водяной знак убран.'); } else alert('Неверный код.');
  });
  on('#qd', () => { const a = document.createElement('a'); a.download = 'qr.png'; a.href = $('#qc').toDataURL('image/png'); a.click(); });
  const putSeal = (k, url) => { try { localStorage.setItem('dg_' + k, url); } catch (x) { alert('Не удалось сохранить: файл слишком большой.'); } render(); };
  fm.querySelectorAll('[data-seal]').forEach(inp => inp.onchange = () => {
    const f = inp.files[0]; if (!f) return; const im = new Image();
    im.onload = () => { const k = Math.min(1, 400 / im.width), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); putSeal(inp.dataset.seal, c.toDataURL('image/png')); URL.revokeObjectURL(im.src); };
    im.src = URL.createObjectURL(f);
  });
  const pad = $('#pad');
  if (pad) {
    const c = pad.getContext('2d'); c.lineWidth = 2.5; c.lineCap = 'round'; c.strokeStyle = '#000'; let d = false;
    const pos = ev => { const r = pad.getBoundingClientRect(); return [(ev.clientX - r.left) * pad.width / r.width, (ev.clientY - r.top) * pad.height / r.height]; };
    pad.onpointerdown = ev => { d = true; const [x, y] = pos(ev); c.beginPath(); c.moveTo(x, y); pad.setPointerCapture(ev.pointerId); };
    pad.onpointermove = ev => { if (!d) return; const [x, y] = pos(ev); c.lineTo(x, y); c.stroke(); };
    pad.onpointerup = () => { d = false; };
    on('#padclr', () => c.clearRect(0, 0, pad.width, pad.height));
    on('#padok', () => putSeal('sig', pad.toDataURL('image/png')));
  }
  on('#sealclr', () => { localStorage.removeItem('dg_sig'); localStorage.removeItem('dg_stamp'); render(); });
  /* --- вкладки «Форма / Документ» на телефоне --- */
  const grid = $('.grid');
  document.querySelectorAll('.tabs [data-v]').forEach(t => t.onclick = () => { grid.dataset.view = t.dataset.v; document.querySelectorAll('.tabs [data-v]').forEach(x => x.classList.toggle('on', x == t)); window.scrollTo(0, 0); });
  /* --- проверка ИНН, БИК и счетов --- */
  const innOk = v => { if (!v) return true; if (!/^(\d{10}|\d{12})$/.test(v)) return false; const d = [...v].map(Number), c = a => a.reduce((q, k, i) => q + k * d[i], 0) % 11 % 10; return v.length == 10 ? c([2, 4, 10, 3, 5, 9, 4, 6, 8]) == d[9] : c([7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) == d[10] && c([3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) == d[11]; };
  const acc = v => !v || /^\d{20}$/.test(v);
  const RULES = { si: [innOk, 'ИНН: 10 или 12 цифр, проверьте номер'], ci: [innOk, 'ИНН: 10 или 12 цифр, проверьте номер'], ei: [innOk, 'ИНН: 10 или 12 цифр, проверьте номер'], bik: [v => !v || /^\d{9}$/.test(v), 'БИК: 9 цифр'], rs: [acc, 'Счёт: 20 цифр'], ks: [acc, 'Счёт: 20 цифр'] };
  const check = el => { const r = RULES[el.name]; if (!r) return; const ok = r[0](el.value.replace(/\s/g, '')); el.classList.toggle('bad', !ok); el.title = ok ? '' : r[1]; };
  fm.querySelectorAll('[name]').forEach(el => { check(el); el.addEventListener('input', () => check(el)); });
  /* --- «Показать пример» --- */
  const td = new Date().toISOString().slice(0, 10);
  const DEMO = {
    schet: { f: { num: '15', date: td, sn: 'ООО «Ромашка»', sa: 'г. Москва, ул. Лесная, 5', bank: 'АО «Банк»', bik: '044525000', rs: '40702810000000000001', ks: '30101810000000000000', cn: 'ИП Петров П. П.', ca: 'г. Казань, ул. Мира, 10', vat: '0' }, items: [{ n: 'Разработка сайта', q: 1, p: 45000 }, { n: 'Хостинг, 12 месяцев', q: 1, p: 6000 }] },
    akt: { f: { num: '7', date: td, basis: 'Договор № 3 от 01.11.2026', en: 'ИП Сидоров С. С.', cn: 'ООО «Ромашка»' }, items: [{ n: 'Консультация', q: 2, p: 3000 }] },
    rospiska: { f: { city: 'Москва', date: td, sum: '25000', basis: 'арендная плата за месяц', gn: 'Иванов Иван Иванович', pn: 'Петров Пётр Петрович' } },
    zayavlenie: { f: { kind: 'otpusk', date: td, d1: td, d2: td, org: 'ООО «Ромашка»', boss: 'Директору Иванову И. И.', me: 'менеджера Петрова П. П.' } },
    rezyume: { f: { name: 'Иванов Иван Иванович', pos: 'Менеджер по продажам', city: 'Москва', phone: '+7 900 000-00-00', email: 'ivan@example.com', about: 'Опыт в продажах 3 года.', exp: '2023–2026: ООО «Ромашка», менеджер\n2021–2023: ИП Сидоров, продавец', edu: 'Экономический факультет', skills: 'Переговоры\nCRM\nExcel' } },
    kp: { f: { num: '1', date: td, topic: 'Разработка сайта-визитки', en: 'ИП Сидоров С. С.', ec: 'sidorov@example.com', cn: 'ООО «Ромашка», Иванов И. И.', intro: 'Предлагаем разработать сайт под ключ.', terms: 'Срок 14 дней, предоплата 50%.' }, items: [{ n: 'Сайт-визитка', q: 1, p: 30000 }] }
  };
  on('#demo', () => { const x = DEMO[doc]; if (!x || !confirm('Заменить введённые данные примером?')) return; S.f = Object.assign({}, x.f); S.items = x.items || S.items; save(); location.reload(); });
  /* --- счёт → акт --- */
  on('#toakt', () => { const f = S.f; localStorage.setItem('dg_akt', JSON.stringify({ f: { num: f.num, date: f.date, basis: 'Счёт № ' + (f.num || '') + ' от ' + dt(f.date), en: f.sn, ei: f.si, cn: f.cn, ci: f.ci }, items: S.items })); location.href = 'akt.html'; });
  /* --- скачать Word (бесплатно) --- */
  on('#word', () => {
    goal('word');
    const h = '<html><head><meta charset="utf-8"><style>body{font-family:"Times New Roman";font-size:12pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #000;padding:4px}</style></head><body>' + pv.innerHTML + '</body></html>';
    const a = document.createElement('a'); a.download = doc + '.doc'; a.href = URL.createObjectURL(new Blob(['\ufeff' + h], { type: 'application/msword' })); a.click();
  });
  /* --- «Мои компании» --- */
  const CK = ['sn', 'si', 'sa', 'bank', 'bik', 'rs', 'ks', 'ec'], AL = { en: 'sn', ei: 'si' }, cmp = $('#cmp');
  if (cmp) {
    const load = () => { try { return JSON.parse(localStorage.getItem('dg_cmp')) || {}; } catch (x) { return {}; } };
    const fill = () => { cmp.innerHTML = '<option value="">— выбрать —</option>' + Object.keys(load()).map(k => `<option>${e(k)}</option>`).join(''); };
    fill();
    cmp.onchange = () => { const q = load()[cmp.value]; if (!q) return; fm.querySelectorAll('[name]').forEach(el => { const k = AL[el.name] || el.name; if (CK.includes(k) && q[k] != null) { el.value = q[k]; S.f[el.name] = el.value; check(el); } }); save(); render(); };
    on('#cmpsave', () => { const n = prompt('Название компании (для списка)'); if (!n) return; const q = {}; fm.querySelectorAll('[name]').forEach(el => { const k = AL[el.name] || el.name; if (CK.includes(k)) q[k] = el.value; }); const c = load(); c[n] = q; localStorage.setItem('dg_cmp', JSON.stringify(c)); fill(); cmp.value = n; });
    on('#cmpdel', () => { const c = load(); if (cmp.value && confirm('Удалить «' + cmp.value + '»?')) { delete c[cmp.value]; localStorage.setItem('dg_cmp', JSON.stringify(c)); fill(); } });
    on('#nextdoc', () => { const n = fm.querySelector('[name=num]'), d = fm.querySelector('[name=date]'); if (n) { n.value = (parseInt(n.value) || 0) + 1; S.f.num = n.value; } if (d) { d.value = td; S.f.date = td; } save(); render(); });
  }
  /* --- QR: тип по умолчанию на страницах-вариантах и скачивание SVG --- */
  const dk = document.body.dataset.defk;
  if (dk) { S.f.k = dk; const sel = fm.querySelector('[name=k]'); if (sel) sel.value = dk; }
  on('#qs', () => {
    const f = S.f, t = qrText(f); if (!t) return;
    try {
      const q = mk(t, f.e), n = q.getModuleCount(), g = +f.mg >= 0 ? +f.mg : 4, d = n + 2 * g; let p = '';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) p += 'M' + (c + g) + ' ' + (r + g) + 'h1v1h-1z';
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + d + ' ' + d + '" shape-rendering="crispEdges"><rect width="' + d + '" height="' + d + '" fill="' + (f.c2 || '#ffffff') + '"/><path d="' + p + '" fill="' + (f.c1 || '#000000') + '"/></svg>';
      const a2 = document.createElement('a'); a2.download = 'qr.svg'; a2.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); a2.click(); goal('qr_svg');
    } catch (e2) { }
  });
  /* --- значения по умолчанию для страниц под узкие запросы --- */
  try {
    const setf = (k, v) => { S.f[k] = v; const el = fm.querySelector('[name=' + k + ']'); if (el) el.value = v; };
    const df = document.body.dataset.def, ff = document.body.dataset.force;
    if (df) { const o = JSON.parse(df); Object.keys(o).forEach(k => { if (!S.f[k]) setf(k, o[k]); }); }
    if (ff) { const o = JSON.parse(ff); Object.keys(o).forEach(k => setf(k, o[k])); }
  } catch (e3) { }
  render();
}
