/**
 * 終末的實驗・IF 線 線上排行榜（Google Apps Script）
 * 使用方式請看同資料夾的「排行榜設定教學.txt」
 * 注意：SALT 必須和遊戲 sketch.js 裡的 IF_ONLINE_SALT 一樣
 */
const SHEET = '排行榜';
const SALT = 'ztsy-if-2026';

function doGet(e) {
  const p = (e && e.parameter) || {};
  let out;
  try {
    if (p.action === 'submit') out = submit_(p);
    else if (p.action === 'top') out = top_(p);
    else out = { ok: true, msg: '終末的實驗 排行榜運作中' };
  } catch (err) {
    out = { ok: false, err: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(['時間', '名字', '房間', '分數', '波數', '答對率(%)', '教堂秒數', '職業', '版本']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function hash_(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(36);
}
function clean_(s, n) { return String(s == null ? '' : s).replace(/[<>=\n\r\t|]/g, '').trim().slice(0, n); }
function safe_(s) { return /^[+\-@]/.test(s) ? "'" + s : s; }   // 避免被試算表當成公式

function submit_(p) {
  const name = clean_(p.name, 12) || '玩家', room = clean_(p.room, 16);
  const score = Math.floor(+p.score || 0), wave = Math.floor(+p.wave || 0), acc = Math.floor(+p.acc || 0), ct = Math.floor(+p.ct || 0);
  const cls = clean_(p.cls, 8), ver = clean_(p.v, 12);
  if (hash_([name, room, score, wave, acc, ct, cls, SALT].join('|')) !== p.sig) return { ok: false, err: '資料驗證失敗' };
  if (score < 0 || score > 1e12 || wave < 0 || wave > 10000 || acc < 0 || acc > 100 || ct < 0 || ct > 36000) return { ok: false, err: '數值不合理' };
  const cache = CacheService.getScriptCache(), key = 't_' + hash_(name + '|' + room);
  if (cache.get(key)) return { ok: false, err: '送出太頻繁，請稍等' };
  cache.put(key, '1', 15);
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try { sheet_().appendRow([new Date(), safe_(name), safe_(room), score, wave, acc, ct, cls, ver]); }
  finally { lock.releaseLock(); }
  const t = top_({ room: room, n: 50 });
  const rank = t.rows.findIndex(r => r.name === name && r.score === score) + 1;
  return { ok: true, rank: rank || null, total: t.total };
}

function top_(p) {
  const room = clean_(p.room, 16), n = Math.min(50, Math.max(1, +p.n || 10));
  const v = sheet_().getDataRange().getValues().slice(1);
  const best = {};
  v.forEach(r => {
    const nm = String(r[1]).replace(/^'/, ''), rm = String(r[2]).replace(/^'/, '');
    if (room && rm !== room) return;
    const k = nm + '|' + rm;
    if (!best[k] || +r[3] > +best[k][3]) best[k] = r;
  });
  const rows = Object.values(best).sort((a, b) => b[3] - a[3]).slice(0, n).map(r => ({
    name: String(r[1]).replace(/^'/, ''), room: String(r[2]).replace(/^'/, ''), score: +r[3], wave: +r[4], acc: +r[5], ct: +r[6], cls: String(r[7]),
    date: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Taipei', 'MM/dd') : ''
  }));
  return { ok: true, rows: rows, total: Object.keys(best).length };
}
