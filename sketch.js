// 像素風火車魔王戰 - p5.js (全域模式, 直接貼進 sketch.js)
// 世界座標 192x108, 放大 S 倍顯示; 文字走真實解析度, 中文才清楚。
const DX = 96, DY = 54, W = 192 + DX, H = 108 + DY, GY = 54 + DY; // 世界座標擴大 1.5 倍
let S = 4, SX = 1, SY = 1, ox = 0, oy = 0;         // S = 世界放大倍率(整數), ox/oy = 置中偏移 (由 layout() 自動計算)
const SP = [1, 1.3, 1.6, 2, 2.4];       // 五個小遊戲的速度倍率
const NM = ['攻擊', '防禦', '能量', '血量', '金幣'], GL = ['↑', '↓', '←', '→'];
const WH = [-1, 9, 53, 63, 87, 97, 141, 151, 175, 185, 237, 247, 268, 277];
const P1 = { b: '#9b3a2c', s: '#7a2b21', h: '#c15a45', d: '#4a1a16', o: '#a84634' };
const P2 = { b: '#2f5d7c', s: '#244a63', h: '#4f86a6', d: '#142c3b', o: '#386b8c' };
let st = 'title', t = 0, sh = 0, hst = 0, endT = 0, bannerT = 0, sky, bal, fgG;
let trG = [], P, B, parts = [], proj = [], pops = [], sm = [], mi = 0, M = null;
let Bl = [], evs = [], evi = 0, qOk = true, BN = '自由戰鬥！';
let En = [], MYS = false, FD = 0, nbT = 0, RLt = 0, RLmsg = '', STARS = [], eyeG, irisG;
let AC = null, MG = null, MC = '', stp = 0, nxt = 0, MUTE = false, NBUF = null;
let TT = 0, TS = 'gate', TSel = 0; // 標題: 計時 / 狀態(gate,open,menu,intro) / 選項
// 節點順序: A=屬性(先答題再小遊戲), E=事件抉擇。想增減節點改這裡即可
const NODES = [{ t: 'A', i: 0 }, { t: 'A', i: 1 }, { t: 'E' }, { t: 'B', h: 0 }, { t: 'A', i: 2 }, { t: 'A', i: 3 }, { t: 'E' }, { t: 'B', h: 1 }, { t: 'C' }, { t: 'A', i: 4 }, { t: 'S' }]; // 最後一站為商店，購買完畢後進入魔王戰
const SUBJ = ['國文', '英文', '數學', '自然', '社會'], PN = ['簡單', '普通', '困難', '超級難', '終結技'];
const BD = [9, 12, 16, 21, 29, 24];  // 魔王五套彈幕 + 博士綠色注射彈
const BC = [['#ff7ad9', '#ffd1f5'], ['#b07aff', '#e6d4ff'], ['#ff6a6a', '#ffd0d0'], ['#ff9a3d', '#ffe2b8'], ['#ffffff', '#a24bff'], ['#46ff9a', '#d5ffe8']];
// 題庫: [題目, 正解, 錯誤1, 錯誤2, 錯誤3] (國英數自社各一組, 之後直接換成你的題目)
const QB = [
  [['「春眠不覺曉」的下一句？', '處處聞啼鳥', '夜來風雨聲', '花落知多少', '欲窮千里目'], ['〈岳陽樓記〉的作者是？', '范仲淹', '蘇軾', '杜甫', '韓愈'], ['成語「畫蛇添足」的意思？', '多此一舉', '精益求精', '功虧一簣', '一氣呵成'], ['被稱為「詩仙」的是？', '李白', '杜甫', '白居易', '王維'],
   ['「三顧茅廬」指劉備拜訪誰？', '諸葛亮', '關羽', '張飛', '曹操'], ['成語「亡羊補牢」的意思？', '出錯後設法補救', '損失慘重', '小心謹慎', '羊群走失'], ['「但願人長久」的下一句？', '千里共嬋娟', '低頭思故鄉', '一覽眾山小', '大江東去'], ['下列何者是四大名著之一？', '紅樓夢', '聊齋志異', '儒林外史', '老殘遊記'],
   ['「欲窮千里目」的下一句？', '更上一層樓', '黃河入海流', '白日依山盡', '春風又綠江南岸'], ['成語「井底之蛙」比喻？', '見識狹隘', '勤奮好學', '聰明機智', '勇敢無畏'], ['被稱為「詩聖」的是？', '杜甫', '李白', '王維', '李商隱'], ['「己所不欲」的下一句？', '勿施於人', '以德報怨', '不亦樂乎', '必有我師']],
  [['Which word means "happy"?', 'glad', 'angry', 'tired', 'hungry'], ['She ___ to school every day.', 'goes', 'go', 'going', 'gone'], ['Past tense of "buy" is?', 'bought', 'buyed', 'buys', 'buying'], ['Opposite of "difficult"?', 'easy', 'hard', 'heavy', 'high'],
   ['Which one is a fruit?', 'apple', 'carrot', 'bread', 'milk'], ['There ___ three cats.', 'are', 'is', 'am', 'be'], ['He is taller ___ me.', 'than', 'then', 'that', 'as'], ['Yesterday I ___ a movie.', 'watched', 'watch', 'watching', 'watches'],
   ['Opposite of "hot"?', 'cold', 'warm', 'spicy', 'wet'], ['Plural of "child" is?', 'children', 'childs', 'childes', 'childrens'], ['Which one is a color?', 'purple', 'pencil', 'piano', 'pillow'], ['I ___ breakfast every morning.', 'eat', 'eats', 'eating', 'ate']],
  [['12 × 8 = ?', '96', '86', '106', '88'], ['3x + 5 = 20，x = ?', '5', '4', '6', '15'], ['邊長 7 的正方形，周長是？', '28', '14', '49', '21'], ['200 的 15% 是？', '30', '15', '20', '45'],
   ['144 ÷ 12 = ?', '12', '14', '11', '13'], ['7² − 3² = ?', '40', '16', '10', '58'], ['三角形內角和是？', '180°', '90°', '360°', '270°'], ['0.5 + 0.25 = ?', '0.75', '0.7', '0.55', '1.25'],
   ['長 8 寬 5 的長方形面積？', '40', '13', '26', '45'], ['2x = 18，x = ?', '9', '8', '16', '36'], ['5 × 5 × 5 = ?', '125', '25', '75', '100'], ['1/2 + 1/4 = ?', '3/4', '2/6', '1/6', '2/4']],
  [['水的化學式是？', 'H2O', 'CO2', 'O2', 'NaCl'], ['光合作用吸收哪種氣體？', '二氧化碳', '氧氣', '氮氣', '氫氣'], ['下列何者是哺乳類？', '鯨魚', '鯊魚', '鱷魚', '章魚'], ['一大氣壓下水的沸點？', '100°C', '90°C', '120°C', '80°C'],
   ['地球自轉一圈約需？', '24 小時', '12 小時', '365 天', '30 天'], ['離太陽最近的行星是？', '水星', '金星', '地球', '火星'], ['聲音無法在哪裡傳播？', '真空', '水中', '空氣中', '鋼鐵中'], ['人體最大的器官是？', '皮膚', '肝臟', '心臟', '肺'],
   ['下列何者是再生能源？', '太陽能', '煤', '石油', '天然氣'], ['磁鐵的同極會？', '互相排斥', '互相吸引', '沒有作用', '融合'], ['水在幾度結冰？', '0°C', '10°C', '100°C', '-10°C'], ['植物主要靠什麼吸水？', '根', '葉', '花', '果實']],
  [['臺灣最高的山是？', '玉山', '雪山', '阿里山', '合歡山'], ['面積最大的洲是？', '亞洲', '非洲', '歐洲', '大洋洲'], ['三權分立：行政、立法與？', '司法', '監察', '考試', '軍事'], ['最先統一中國的朝代？', '秦朝', '漢朝', '唐朝', '宋朝'],
   ['面積最大的海洋是？', '太平洋', '大西洋', '印度洋', '北冰洋'], ['孫中山領導革命推翻了？', '清朝', '明朝', '元朝', '漢朝'], ['絲路連接中國與哪裡？', '中亞與歐洲', '南美洲', '澳洲', '北極'], ['赤道附近的氣候多屬？', '熱帶', '寒帶', '溫帶', '乾燥帶'],
   ['保障人民表達意見的是？', '言論自由', '服兵役', '繳稅', '義務教育'], ['北半球白天最長的節氣？', '夏至', '冬至', '春分', '秋分'], ['面積最小的洲是？', '大洋洲', '歐洲', '南極洲', '南美洲'], ['聯合國總部在哪個城市？', '紐約', '倫敦', '巴黎', '日內瓦']]
];

// 額外題庫：每個科目再補充題目，並與原題隨機混合
QB[0].push(['「學而不思則罔」的下一句？','思而不學則殆','三人行必有我師','溫故而知新','知之為知之'], ['「刻舟求劍」比喻？','拘泥成法，不知變通','做事非常迅速','勇於嘗試','珍惜時間'], ['《出師表》的作者是？','諸葛亮','曹操','司馬遷','陶淵明'], ['「紙上談兵」形容？','空談理論，不能解決實際問題','勤奮練習','善於溝通','勇敢作戰']);
QB[1].push(['What is the past tense of "write"?','wrote','written','writes','writing'], ['Choose the correct article: ___ apple','an','a','thee','some'], ['What is the opposite of "ancient"?','modern','old','historic','early'], ['They ___ playing football now.','are','is','am','be']);
QB[2].push(['15% of 240 = ?','36','24','30','42'], ['若 4x = 36，x = ?','9','8','12','6'], ['半徑 3 的圓，直徑是？','6','3','9','12'], ['2.5 × 4 = ?','10','8','12','6']);
QB[3].push(['植物行光合作用主要在哪個構造？','葉綠體','粒線體','細胞核','液胞'], ['地球的天然衛星是？','月球','火星','太陽','金星'], ['電流的常用單位是？','安培','伏特','瓦特','歐姆'], ['人體負責運送氧氣的血球是？','紅血球','白血球','血小板','神經細胞']);
QB[4].push(['臺灣位於哪個洋的西側？','太平洋','大西洋','印度洋','北冰洋'], ['世界上流量最大的河流是？','亞馬遜河','尼羅河','長江','密西西比河'], ['民主政治的重要原則之一是？','權力分立','世襲統治','君主專制','取消選舉'], ['地中海位於哪兩洲之間？','歐洲與非洲','亞洲與北美洲','南美洲與非洲','大洋洲與亞洲']);

// 事件: o=選項, c=金幣花費, r=可能結果(p=機率). e: hp/mhp/atk/dmax(護盾)/men/en/coins
const EV = [
  { n: '神秘商人', d: '斗篷商人攔住了你，攤開一排奇怪的瓶子…', o: [
    { l: '花 5 金幣買藥水', c: 5, r: [{ p: 1, t: '藥水沁入心脾。', e: { en: 40, hp: 15 } }] },
    { l: '搶走他的貨物', r: [{ p: .5, t: '得手了！', e: { coins: 10, atk: 1 } }, { p: .5, t: '被反擊了！', e: { hp: -15 } }] },
    { l: '禮貌離開', r: [{ p: 1, t: '商人微笑點頭。', e: { coins: 2 } }] }] },
  { n: '古老祭壇', d: '車廂縫隙中長出一座發光的祭壇…', o: [
    { l: '獻祭生命換取力量', r: [{ p: 1, t: '祭壇回應了你。', e: { hp: -20, atk: 3 } }] },
    { l: '誠心祈禱', r: [{ p: .5, t: '聖光籠罩！', e: { dmax: 6, hp: 10 } }, { p: .5, t: '毫無回應…', e: { hp: -5 } }] },
    { l: '花 8 金幣供奉', c: 8, r: [{ p: .85, t: '祭壇大放光明！', e: { dmax: 10, men: 10 } }, { p: .15, t: '供品被吞噬了。', e: {} }] }] },
  { n: '流浪劍客', d: '一名劍客坐在車頂，上下打量著你…', o: [
    { l: '切磋比試', r: [{ p: .65, t: '你領悟了劍意！', e: { atk: 4 } }, { p: .35, t: '被擊倒了…', e: { hp: -12 } }] },
    { l: '虛心請教', r: [{ p: 1, t: '獲益良多。', e: { atk: 2, men: 5 } }] },
    { l: '花 6 金幣請他喝酒', c: 6, r: [{ p: .9, t: '他傳授了秘技！', e: { atk: 3, men: 15 } }, { p: .1, t: '他喝醉睡著了。', e: {} }] }] },
  { n: '廢棄貨櫃', d: '一節脫軌的貨櫃卡在車頂旁，門半掩著…', o: [
    { l: '徒手搜索', r: [{ p: .6, t: '翻出一袋金幣！', e: { coins: 9 } }, { p: .4, t: '被機關夾傷！', e: { hp: -12 } }] },
    { l: '用劍撬開', r: [{ p: .8, t: '撬開了，裡面有補給。', e: { hp: 10, en: 20 } }, { p: .2, t: '劍刃卡住，耗費體力。', e: { en: -15 } }] },
    { l: '繞過去', r: [{ p: 1, t: '平安無事。', e: {} }] }] },
  { n: '火焰泉水', d: '車頂的裂縫湧出一汪燃燒的泉水…', o: [
    { l: '大口飲用', r: [{ p: 1, t: '熱流湧遍全身！', e: { men: 15, hp: -8 } }] },
    { l: '浸泡劍刃', r: [{ p: .7, t: '劍刃燃起火光！', e: { atk: 3 } }, { p: .3, t: '火焰反噬！', e: { hp: -14 } }] },
    { l: '離開', r: [{ p: 1, t: '你繼續前進。', e: {} }] }] },
  { n: '突擊抽考', d: '一隻戴眼鏡的幽靈攔住你：「來一題吧！」', o: [
    { l: '挑戰簡單題', r: [{ p: .9, t: '答對了！', e: { atk: 2 } }, { p: .1, t: '答錯了…', e: { hp: -5 } }] },
    { l: '挑戰困難題', r: [{ p: .45, t: '漂亮！智慧灌頂！', e: { atk: 6, men: 10 } }, { p: .55, t: '答錯被電到了！', e: { hp: -12 } }] },
    { l: '交白卷', r: [{ p: 1, t: '幽靈嘆了口氣。', e: {} }] }] },
  { n: '賭徒', d: '一個賭徒晃著骰子：「敢不敢賭一把？」', o: [
    { l: '花 5 金幣小賭', c: 5, r: [{ p: .5, t: '贏了！', e: { coins: 10 } }, { p: .5, t: '輸光了…', e: {} }] },
    { l: '花 12 金幣豪賭', c: 12, r: [{ p: .4, t: '大獲全勝！', e: { coins: 30 } }, { p: .6, t: '血本無歸…', e: {} }] },
    { l: '直接搶骰子', r: [{ p: .4, t: '骰子到手，運氣爆棚！', e: { atk: 2, coins: 6 } }, { p: .6, t: '被打了一頓！', e: { hp: -14 } }] }] },
  { n: '受傷的旅人', d: '路邊倒著一名滿身是血的旅人…', o: [
    { l: '替他包紮', r: [{ p: 1, t: '他感激地遞上一袋東西。', e: { hp: -5, coins: 8, men: 5 } }] },
    { l: '搜刮他的財物', r: [{ p: .6, t: '你拿走了他的錢。', e: { coins: 12 } }, { p: .4, t: '他拚死反抗！', e: { hp: -14 } }] },
    { l: '離開', r: [{ p: 1, t: '你頭也不回地離開。', e: {} }] }] },
  { n: '魔方碎片', d: '一枚散發紫光的碎片懸浮在半空…', o: [
    { l: '直接吸收', r: [{ p: .55, t: '力量湧入體內！', e: { dmax: 8, atk: 2 } }, { p: .45, t: '碎片反噬！', e: { hp: -18 } }] },
    { l: '用劍斬碎', r: [{ p: 1, t: '碎片化為能量。', e: { en: 50 } }] },
    { l: '花 10 金幣封印', c: 10, r: [{ p: 1, t: '封印後獲得穩定力量。', e: { dmax: 12 } }] }] },
  { n: '失控的列車員', d: '列車員瘋狂搖鈴：「前方軌道損壞！」', o: [
    { l: '協助維修', r: [{ p: .7, t: '修好了，他塞給你獎金。', e: { coins: 10 } }, { p: .3, t: '扳手砸到手…', e: { hp: -10 } }] },
    { l: '跳車繞行', r: [{ p: .5, t: '身手矯健！', e: { atk: 2 } }, { p: .5, t: '摔得很痛！', e: { hp: -12 } }] },
    { l: '無視他', r: [{ p: 1, t: '列車搖晃了一下。', e: {} }] }] }
  ,{ n: '裂界寶箱', d: '一只古老寶箱在車頂裂縫中浮現，箱內傳來低語…', o: [
    { l: '強行開啟', r: [{ p: .65, t: '寶箱噴出金幣！', e: { coins: 18, en: 10 } }, { p: .35, t: '詛咒爆發！', e: { hp: -18 } }] },
    { l: '花 8 金幣封印', c: 8, r: [{ p: 1, t: '封印穩定，獲得護佑。', e: { dmax: 12, hp: 8 } }] },
    { l: '轉身離開', r: [{ p: 1, t: '低語逐漸遠去。', e: {} }] }] },
  { n: '血月交易', d: '血月倒映在車窗上，一道聲音提出交換…', o: [
    { l: '獻出 15 生命換攻擊', r: [{ p: 1, t: '血月烙印燃起！', e: { hp: -15, atk: 5 } }] },
    { l: '獻出 12 金幣換護盾', c: 12, r: [{ p: 1, t: '紅光凝成護盾。', e: { dmax: 18 } }] },
    { l: '拒絕交易', r: [{ p: 1, t: '血月無聲退去。', e: {} }] }] },
  { n: '失落的補給車', d: '一節無人補給車與列車並行，門即將關閉！', o: [
    { l: '跳入搬運補給', r: [{ p: .7, t: '滿載而歸！', e: { hp: 12, en: 30, coins: 8 } }, { p: .3, t: '被甩出車廂！', e: { hp: -16 } }] },
    { l: '只拿金幣', r: [{ p: 1, t: '你迅速抓走錢袋。', e: { coins: 15 } }] },
    { l: '不冒險', r: [{ p: 1, t: '你穩住身形繼續前進。', e: {} }] }] }
];
const hs = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const mod = (a, n) => ((a % n) + n) % n, pk = (u, p) => 1 - Math.abs(mod(u, p) - p / 2) / (p / 2);
const R = (g, x, y, w, h, c) => { const o = g || window; o.fill(c); o.rect(Math.floor(x), Math.floor(y), w + .12, h + .12); };
function mkG(w, h, f) { const g = createGraphics(w, h); g.pixelDensity(1); g.noSmooth(); g.noStroke(); f(g); return g; }

function boxcar(g, x0, w, p, sd, v2) {
  R(g, x0, 58, w, 24, p.b);
  for (let px = x0; px < x0 + w; px += 4) { R(g, px, 60, 1, 18, p.s); R(g, px + 1, 61, 1, 16, p.o); }
  R(g, x0, 58, w, 3, p.d); R(g, x0, 58, w, 1, p.h); R(g, x0, 78, w, 4, p.d);
  R(g, x0, 77, w, 1, p.s);
  const dx = v2 ? x0 + 14 : x0 + Math.floor(w / 2) - 14;
  R(g, dx - 1, 60, 30, 19, p.d); R(g, dx, 61, 28, 17, p.o);
  for (let k = 0; k < 28; k += 4) R(g, dx + k, 61, 1, 17, p.s);
  for (let i = 0; i < 17; i++) R(g, dx + 3 + Math.floor(i * 1.4), 77 - i, 2, 1, p.d);
  R(g, dx + 22, 67, 1, 5, '#ffd878');
  for (const px of [x0 + 8, x0 + w - 8]) for (const ry of [62, 68, 74]) { R(g, px, ry, 1, 1, p.h); R(g, px, ry + 1, 1, 1, p.d); }
  // 暖光車窗（夕陽與室內微光）
  const wx = v2 ? x0 + 48 : x0 + 10;
  if (w >= 76) {
    R(g, wx - 1, 63, 12, 8, p.d); R(g, wx, 64, 10, 6, '#3a2228');
    R(g, wx + 1, 65, 8, 4, '#ffb868'); R(g, wx + 1, 65, 8, 1, '#fff0b8');
    R(g, wx + 4, 64, 1, 6, p.d);
  }
  const pl = v2 ? x0 + 68 : x0 + w - 20;
  R(g, pl, 62, 10, 6, '#f2e6c8'); for (let k = 0; k < 4; k++) R(g, pl + 1 + k * 2, 64, 1, 3, '#3a2a22');
  if (v2) for (let k = 0; k < 4; k++) R(g, x0 + 62, 63 + k * 2, 4, 1, p.d);
  for (let i = 0; i < 32; i++) R(g, x0 + Math.floor(hs(i * 3 + sd) * w), 60 + Math.floor(hs(i * 7 + sd) * 18), 1, 1 + i % 3, [p.s, '#7a4a2a', p.h][i % 3]);
  // 車頂走道與夕陽受光高光邊
  R(g, x0 - 1, 54, w + 2, 1, '#ffe3a8'); R(g, x0 - 1, 55, w + 2, 2, '#b08a5e');
  for (let px = x0 + 3; px < x0 + w; px += 7) { R(g, px, 54, 1, 3, '#6f5438'); R(g, px + 1, 54, 1, 1, '#f7d294'); }
  R(g, x0 - 1, 57, w + 2, 1, '#2a1f26'); R(g, x0 + 2, 82, w - 4, 2, '#17131f');
  for (const b of [x0 + 14, x0 + w - 14]) { R(g, b - 9, 83, 18, 2, '#120f18'); R(g, b - 7, 82, 14, 1, '#3a3248'); R(g, b - 6, 84, 3, 3, '#e0b438'); R(g, b + 4, 84, 3, 3, '#e0b438'); }
  R(g, x0 + w, 78, 6, 3, '#17131f'); R(g, x0 + w + 1, 78, 4, 1, '#483e58');
  R(g, x0 + 1, 60, 1, 22, '#17131f'); R(g, x0 + 5, 60, 1, 22, '#17131f');
  for (let k = 0; k < 7; k++) R(g, x0 + 1, 62 + k * 3, 5, 1, '#17131f');
}
function tender(g) {
  R(g, 166, 60, 20, 22, '#25232e'); R(g, 166, 58, 20, 3, '#464254'); R(g, 166, 58, 20, 1, '#7a728e');
  for (let px = 166; px < 186; px++) { const h = 6 + Math.floor(hs(px * 1.7) * 7); R(g, px, 58 - h, 1, h, '#15131b'); if (hs(px * 3.1) > .55) R(g, px, 58 - h, 1, 1, '#686282'); }
  for (let px = 168; px < 186; px += 4) for (const ry of [62, 76]) R(g, px, ry, 1, 1, '#7a758c');
  R(g, 166, 70, 20, 2, '#e6b838'); R(g, 167, 62, 2, 3, '#ff4554'); R(g, 166, 82, 20, 2, '#120f18');
  R(g, 171, 84, 3, 3, '#e0b438'); R(g, 180, 84, 3, 3, '#e0b438');
  R(g, 186, 38, 6, 46, '#2b5a3c'); R(g, 186, 38, 1, 46, '#4c9466'); R(g, 185, 34, 7, 4, '#18301f'); R(g, 185, 34, 7, 1, '#58a874');
  R(g, 188, 46, 4, 10, '#17131f'); R(g, 189, 47, 3, 8, '#ffc46b'); R(g, 189, 48, 2, 4, '#fff2b2'); R(g, 186, 62, 6, 2, '#e6b838');
}

function setup() {
  createCanvas(windowWidth, windowHeight); pixelDensity(Math.max(1, Math.floor(displayDensity())));
  document.body.style.margin = '0'; document.body.style.overflow = 'hidden'; document.body.style.background = '#07030f';
  applySet(); layout();
  const SB = [12, 26, 38, 48, 58, 68].map(v => v + DY), SC = ['#191c46', '#2f2968', '#633880', '#a24a86', '#df6476', '#f79664', '#fcc67e'];
  sky = mkG(W, H, g => {
    for (let y = 0; y < H; y++) { let i = 0; while (i < SB.length && y >= SB[i]) i++;
      for (let x = 0; x < W; x++) { let c = SC[i]; if (i < SB.length && SB[i] - y <= 3 && (x + y) % 2 === 0) c = SC[i + 1]; R(g, x, y, 1, 1, c); } }
    // 高空星點與暮色雲絲
    for (let s = 0; s < 26; s++) {
      const sx = Math.floor(hs(s * 9.1) * W), sy = Math.floor(hs(s * 4.7) * (34 + DY));
      R(g, sx, sy, 1, 1, s % 3 === 0 ? '#ffe8c8' : '#b8a8e8');
    }
    for (let dy = -34; dy <= 34; dy++) for (let dx = -34; dx <= 34; dx++) { const d = Math.hypot(dx, dy), x = 62 + dx, y = 58 + DY + dy;
      if (d <= 9) R(g, x, y, 1, 1, d < 5.5 ? '#fffbe0' : '#ffe69e');
      else if (d <= 15 && (x + y) % 2 === 0) R(g, x, y, 1, 1, '#ffd28c');
      else if (d <= 24 && x % 2 === 0 && y % 2 === 0) R(g, x, y, 1, 1, '#ffbe82');
      else if (d <= 33 && (x + y) % 4 === 0) R(g, x, y, 1, 1, '#f49a74'); }
  });
  bal = mkG(W, 16, g => { R(g, 0, 0, W, 16, '#4d3d49');
    for (let i = 0; i < 180; i++) R(g, Math.floor(hs(i * 2.3) * W), Math.floor(hs(i * 5.1) * 16), 1 + Math.floor(hs(i * 7.7) * 2), 1, ['#6b5866', '#3a2c38', '#85707a'][i % 3]);
    for (let k = 0; k < 24; k++) { R(g, k * 12 + 2, 0, 6, 5, '#2c2029'); R(g, k * 12 + 2, 0, 6, 1, '#4c3846'); } });
  fgG = mkG(W, 16, g => {
    for (let x = 0; x < W; x++) {
      const hh = 2 + Math.floor(hs(Math.floor(x / 2) * 3.3) * 5);
      R(g, x, 16 - hh, 1, hh, '#100b20');
      if (hs(x * 1.3) > .91) { R(g, x, 12 - hh, 1, 4, '#100b20'); R(g, x, 12 - hh, 1, 1, '#3a2448'); }
    }
    // 近景鐵道號誌柱與電線桿剪影
    for (const px of [44, 188]) {
      R(g, px, 0, 2, 16, '#0d091c');
      R(g, px - 3, 2, 8, 1, '#1a1230');
      R(g, px + 2, 4, 2, 2, px === 44 ? '#ff5848' : '#ffc858');
    }
  });
  trG = [mkG(W, H, g => boxcar(g, -10, 82, P1, 3, false)), mkG(W, H, g => boxcar(g, 78, 82, P2, 11, true)), mkG(W, H, g => boxcar(g, 166, 90, P1, 7, false)), mkG(W, H, g => { g.translate(DX, 0); tender(g); })];
  mkEye(); initStars();
  coverInit();
  animeLoad();
  perfApply();
  COVER.onStart = function () {
    aud();
    st = 'hub';
    if (typeof showHub3D === 'function') showHub3D();
    else comicStart();
  };
  if (typeof hideHub3D === 'function') hideHub3D();
  reset();
  bankInit(); bankDnD();
}

function applySet() { noSmooth(); noStroke(); textFont('Noto Sans TC, Microsoft JhengHei, PingFang TC, sans-serif'); }
// 真正滿版：世界座標依視窗寬高分別縮放，不再保留黑邊
function layout() { SX = width / W; SY = height / H; S = Math.min(SX, SY); ox = 0; oy = 0; }
function windowResized() { resizeCanvas(windowWidth, windowHeight); applySet(); layout(); }

function reset() {
  TRN.on = false; ARENA = false; WARP = null;
  RUN.on = false; RUN.lock = false; RUN.bossLock = false; CH = 1; ENDMSG = ''; CUT = null; camX = 0; FIN.on = false; FIN.red = 0; FIN.stage = ''; Z3.on = false; Z3.warp = 0;
  P = { x: 30, y: GY, vy: 0, hp: 150, mhp: 150, atk: 14, def: 24, en: 60, men: 120, coins: 0, sw: -1, cb: 0, cbT: 0, cast: -1, casted: false, hit: false, mv: 0, dmax: 24, inv: 0, nh: 0, pm: 1, ls: 0, invT: 1.25, pen: .25, rel: [], face: 1, er: 1, cc: 40, jc: 0, dd: 0, dcd: 0, df: 1, mm: 1, spd: .12, dr: 3, sl: 0, ec: 0, rev: 0, ck: 0, fireDmg: 0, burnDmg: 0, burnTime: 0, weaponPct: 0, equip: [] };
  B = { x: 158 + DX, y: GY - 20, hp: 2600, mhp: 2600, fl: 0, ch: 0, cd: 2, at: null, phase: 1, form: 'cube', formT: 0, dash: 0, dashCd: 2.2, dir: -1, shield: 0, touchCd: 0 };
  parts = []; proj = []; pops = []; sm = []; Bl = []; En = []; MYS = false; FD = 0; RLt = 0; RLmsg = ''; qOk = true; nbT = 0; bannerT = 0; endT = 0; hst = 0; sh = 0;
  evs = EV.slice().sort(() => random() - .5); evi = 0; mi = 0; M = null; st = 'title'; TS = AC ? 'menu' : 'gate'; TT = 6; TSel = 0;
  bankPlan(); reviewReset();
  if (COVER.pg) coverReset();
}

// ---------- 主迴圈 ----------
var GSLOW = { t: 0, k: 1, T: 0 };   // 全體慢動作（無線電出題時）
function draw() {
  if (SET.open) return;                              // 設定介面打開時：畫面定格（遊戲暫停）
  if (st !== 'hub') perfTick();
  const rdt = Math.min(.05, deltaTime / 1000); t += rdt; if (st === 'title' && TS !== 'gate') TT += rdt; if (AC) mus(musWant()); RLt = Math.max(0, RLt - rdt);
  let dt = rdt; if (GSLOW.t > 0) { GSLOW.t -= rdt; dt = rdt * (GSLOW.t < .5 ? GSLOW.k + (1 - GSLOW.k) * (1 - GSLOW.t / .5) : GSLOW.k); } if (hst > 0) { hst -= rdt; dt = 0; }
  background('#07030f');

  if (st === 'hub') {
    return;
  }
  if (st === 'title') {
    coverDraw();
    bankHud();
    if (FD > 0) { FD = Math.max(0, FD - rdt * .9); fadeDraw(FD); }
    return;
  }
  if (st === 'comic') { comicDraw(rdt); return; }

  if (RUN.on) {
    push(); zoomPunch(); translate(ox, oy); scale(SX, SY);
    if (sh > 0 && st !== 'cut') { translate(random(-sh, sh), random(-sh, sh)); sh = Math.max(0, sh - rdt * 14); }
    (Z3.on ? z3Scene : runScene)(dt, rdt, st === 'cut' || st === 'mini' || st === 'end' || st === 'lose' || st === 'fprompt' || st === 'fanim');
    pop();
  } else {
    push(); zoomPunch(); translate(ox, oy); scale(SX, SY);
    if (sh > 0) { translate(random(-sh, sh), random(-sh, sh)); sh = Math.max(0, sh - rdt * 14); }
    scene(dt, rdt);
    pop();
  }
  gradeDraw(); edgeDraw();
  if (st === 'cut') { cutDraw(rdt); if (TEAR > 0) tearDraw(rdt); perfHud(); return; }
  if (st === 'fprompt' || st === 'fanim') { finDraw(rdt); return; }
  // 場景已拉伸填滿視窗，無需繪製黑邊
  titleFx();
  if (FD > 0) { FD = Math.max(0, FD - rdt * .9); fadeDraw(FD); }
  push(); translate(ox, oy); scale(width / 768, height / 432); // UI 同步滿版
  if (st === 'mini') { updMini(rdt); if (st === 'mini' && M) drawPanel(rdt); }
  else { PANEL.a = 0; hud(rdt); }
  pop();
  if (TEAR > 0) tearDraw(rdt);
  perfHud();
}

// =====================================================================
//  終末的實驗 — 封面 / 開始畫面（p5.js）
//  所有名稱皆以 COVER / cover 開頭，避免與既有程式衝突。
// =====================================================================

const COVER = {
  W: 320, H: 180,                 // 內部像素畫布解析度（會等比放大）
  pg: null,
  t0: 0,
  sel: 0,
  page: 'main',                   // 'main' | 'intro' | 'controls'
  leaving: 0,
  embers: [],
  menuRects: [],
  menu: ['開始遊戲', '遊戲介紹', '操作說明'],
  onStart: null,
  title: '終末的實驗',
  subtitle: 'T H E   F I N A L   E X P E R I M E N T',
  introText: [
    '一列駛向渾回鎮的列車，載著被選中的人。',
    '你必須在行駛的車頂上與敵人搏鬥，穿越一個又一個節點，並在五大學科的試煉中前進。',
    '魔王只是棋子。真正的操縱者，始終躲在黑暗裡，靜靜注視著這場實驗。',
    '武器、裝備、藥水與奇物，將決定你能走多遠。'
  ],
  controlsText: [
    'A / D 或 ← / →：左右移動',
    'W / 空白鍵 或 ↑：跳躍（可二段跳）',
    'J：普攻（連按三連擊）',
    'K：火鳳凰（消耗 40 能量）',
    'F：全螢幕 M：音樂開關',
    '小遊戲 / 題目 / 事件：依提示或數字鍵操作'
  ]
};

// 幕後黑手輪廓（回眸，兜帽朝左，披風向右下垂落）
const COVER_SIL = [
  [193, 62], [191, 50], [196, 38], [206, 29], [220, 27], [233, 33],
  [241, 46], [244, 60], [250, 72], [268, 82], [282, 100], [292, 130],
  [298, 180], [130, 180], [138, 140], [150, 110], [170, 88], [190, 76], [196, 70]
];

function coverInit() {
  COVER.pg = createGraphics(COVER.W, COVER.H);
  COVER.pg.pixelDensity(1);
  COVER.pg.noSmooth();
  COVER.embers = [];
  for (let i = 0; i < 46; i++) COVER.embers.push(coverNewEmber(true));
  coverReset();
}

function coverReset() {
  COVER.t0 = millis();
  COVER.sel = 0;
  COVER.page = 'main';
  COVER.leaving = 0;
}

function coverNewEmber(randomY) {
  return {
    x: random(130, 310),
    y: randomY ? random(0, COVER.H) : COVER.H + 2,
    vy: random(0.05, 0.18),
    ph: random(TAU),
    a: random(0.3, 1)
  };
}

function coverSilhouette(g, ox, oy) {
  g.beginShape();
  for (const p of COVER_SIL) g.vertex(p[0] + ox, p[1] + oy);
  g.endShape(CLOSE);
}

// ---------------------------------------------------------------------
//  像素畫布：幕後黑手
// ---------------------------------------------------------------------
function coverRenderFigure(t) {
  const g = COVER.pg;
  const rim = coverEase(constrain((t - 2.6) / 3.0, 0, 1));
  const body = coverEase(constrain((t - 3.2) / 3.0, 0, 1));
  let open = coverEase(constrain((t - 1.4) / 1.4, 0, 1));

  // 偶爾眨眼
  const bp = t % 6.5;
  let blink = 1;
  if (t > 4 && bp > 6.2) blink = abs(bp - 6.35) / 0.15;
  blink = constrain(blink, 0.05, 1);
  open *= blink;

  // 呼吸式閃爍
  const flick = 0.86 + 0.1 * sin(t * 6.3) + 0.04 * noise(t * 9);

  g.background(0);
  g.noStroke();

  g.push();
  g.translate(14, 0);

  // 輪廓光（右側與上緣的暗紅反光）
  g.fill(210 * rim, 26 * rim, 32 * rim);
  coverSilhouette(g, 2, -1);
  g.fill(120 * rim, 12 * rim, 20 * rim);
  coverSilhouette(g, 1, 0);

  // 身體（近乎純黑）
  g.fill(lerp(0, 18, body), lerp(0, 10, body), lerp(0, 14, body));
  coverSilhouette(g, 0, 0);

  // 披風皺褶
  g.stroke(34, 14, 20, 170 * body);
  g.strokeWeight(1);
  g.line(170, 100, 160, 180);
  g.line(200, 112, 195, 180);
  g.line(235, 100, 250, 180);
  g.line(257, 92, 272, 150);
  g.line(214, 34, 231, 62);
  g.line(228, 66, 240, 98);
  g.noStroke();

  // 兜帽內的純黑陰影
  g.fill(0);
  g.ellipse(201, 54, 17, 23);

  // 眼睛位置
  const ex = 199, ey = 52;
  const eg = open * flick;

  if (eg > 0.01) {
    // 紅色光暈（加色混合）
    g.blendMode(ADD);
    const layers = [[40, 5], [30, 6], [22, 8], [15, 11], [10, 15]];
    for (const L of layers) {
      g.fill(255, 20, 20, L[1] * eg);
      g.ellipse(ex, ey, L[0] * 2, L[0] * 1.4);
    }
    // 橫向鏡頭光芒
    g.fill(255, 30, 30, 22 * eg);
    g.rect(ex - 34, ey, 68, 1);
    g.fill(255, 30, 30, 10 * eg);
    g.rect(ex - 20, ey - 1, 40, 3);
    g.blendMode(BLEND);

    // 眼球
    const h = max(0.6, 5 * open);
    g.fill(130, 0, 8);
    g.ellipse(ex, ey, 12, h + 2);
    g.fill(255, 40, 30);
    g.ellipse(ex, ey, 10, h);
    g.fill(255, 130, 95);
    g.ellipse(ex - 1, ey, 6, max(1, h - 2));
    if (h > 2.4) {
      g.fill(40, 0, 0);
      g.rect(ex - 1, ey - floor(h / 2), 1, floor(h));      // 豎瞳
    }
    g.fill(255, 235, 205);
    g.rect(ex - 3, ey - 1, 1, 1);                          // 高光

    // 壓低的眉骨陰影（讓眼神更冷酷）
    g.fill(0);
    g.quad(ex - 8, ey - 1, ex + 8, ey - 4, ex + 8, ey - 9, ex - 8, ey - 9);
    g.quad(ex - 8, ey + 4, ex + 8, ey + 3, ex + 8, ey + 9, ex - 8, ey + 9);
  }
  g.pop();

  // 飄散的暗紅餘燼
  for (const e of COVER.embers) {
    e.y -= e.vy;
    e.x += sin(t * 0.8 + e.ph) * 0.06;
    if (e.y < -2) Object.assign(e, coverNewEmber(false));
    const a = 150 * e.a * rim * (0.5 + 0.5 * sin(t * 2 + e.ph));
    if (a > 4) {
      g.fill(255, 50, 40, a);
      g.rect(floor(e.x), floor(e.y), 1, 1);
    }
  }

  // 細微顆粒雜訊
  g.fill(255, 255, 255, 9);
  for (let i = 0; i < 70; i++) g.rect(floor(random(COVER.W)), floor(random(COVER.H)), 1, 1);
}

function coverEase(x) { return x * x * (3 - 2 * x); }

// ---------------------------------------------------------------------
//  主繪製
// ---------------------------------------------------------------------
function coverDraw() {
  if (!COVER.pg) coverInit();
  const t = (millis() - COVER.t0) / 1000;

  background(0);
  coverRenderFigure(t);

  const s = min(width / COVER.W, height / COVER.H);
  const dx = (width - COVER.W * s) / 2;
  const dy = (height - COVER.H * s) / 2;

  push();
  noSmooth();
  image(COVER.pg, dx, dy, COVER.W * s, COVER.H * s);
  pop();

  const titleA = coverEase(constrain((t - 5.0) / 1.6, 0, 1));
  const menuA = coverEase(constrain((t - 6.0) / 1.2, 0, 1));

  if (COVER.page === 'main') {
    coverDrawTitle(dx, dy, s, titleA, t);
    coverDrawMenu(dx, dy, s, menuA, t);
  } else {
    coverDrawPage(dx, dy, s, t);
  }

  // 跳過提示
  if (t < 6.5 && COVER.page === 'main') {
    noStroke();
    textAlign(RIGHT, BOTTOM);
    textSize(max(10, s * 3.2));
    fill(120, 100, 100, 110);
    text('按任意鍵跳過', width - 14, height - 10);
  }

  // 離開淡出
  if (COVER.leaving > 0) {
    const k = constrain((millis() - COVER.leaving) / 800, 0, 1);
    noStroke();
    fill(0, 255 * k);
    rect(0, 0, width, height);
    if (k >= 1) {
      COVER.leaving = 0;
      coverStartGame();
    }
  }
}

function coverFont() {
  textFont("'Microsoft JhengHei','PingFang TC','Noto Sans TC','Courier New',monospace");
}

function coverGlowText(str, x, y, size, col, glow, blur, alpha) {
  const ctx = drawingContext;
  push();
  coverFont();
  textStyle(BOLD);
  textSize(size);
  noStroke();
  ctx.shadowColor = glow;
  ctx.shadowBlur = blur;
  // 暗色像素陰影
  fill(30, 0, 4, alpha);
  text(str, x + size * 0.07, y + size * 0.07);
  fill(red(col), green(col), blue(col), alpha);
  text(str, x, y);
  ctx.shadowBlur = 0;
  pop();
}

function coverDrawTitle(dx, dy, s, a, t) {
  if (a <= 0.01) return;
  const x = dx + 20 * s;
  const y = dy + 56 * s;
  const size = s * 9.5;
  const flick = 0.9 + 0.1 * sin(t * 5.1);

  push();
  textAlign(LEFT, CENTER);
  const alpha = 255 * a;

  // 偶發的故障位移
  if (random() < 0.012) {
    coverGlowText(COVER.title, x - s * 0.8, y, size, color(255, 30, 40), 'rgba(0,0,0,0)', 0, alpha * 0.5);
  }
  coverGlowText(COVER.title, x, y, size, color(214, 205, 200), 'rgba(190,0,20,' + (0.55 * flick) + ')', 18, alpha);

  // 副標題與細線
  coverFont();
  textStyle(NORMAL);
  textSize(max(8, s * 2.6));
  noStroke();
  fill(150, 30, 36, alpha * 0.9);
  text(COVER.subtitle, x, y + size * 0.95);
  stroke(120, 14, 22, alpha * 0.8);
  strokeWeight(max(1, s * 0.4));
  line(x, y + size * 0.6, x + size * 5.1, y + size * 0.6);
  pop();
}

function coverDrawMenu(dx, dy, s, a, t) {
  if (a <= 0.01) return;
  COVER.menuRects = [];
  const x = dx + 22 * s;
  const y0 = dy + 108 * s;
  const gap = 16 * s;
  const size = s * 6.2;

  push();
  textAlign(LEFT, CENTER);
  coverFont();
  textSize(size);
  for (let i = 0; i < COVER.menu.length; i++) {
    const y = y0 + i * gap;
    const w = textWidth(COVER.menu[i]) + size * 1.6;
    COVER.menuRects.push({ x: x - size * 0.4, y: y - gap * 0.45, w: w, h: gap * 0.9 });

    const on = i === COVER.sel;
    const alpha = 255 * a;
    if (on) {
      const pulse = 0.75 + 0.25 * sin(t * 6);
      coverGlowText('▶', x, y, size * 0.8, color(230, 40, 44), 'rgba(220,0,20,0.9)', 12, alpha * pulse);
      coverGlowText(COVER.menu[i], x + size * 1.2, y, size, color(238, 214, 208), 'rgba(200,0,20,0.7)', 14, alpha);
    } else {
      coverGlowText(COVER.menu[i], x + size * 1.2, y, size, color(110, 98, 98), 'rgba(0,0,0,0)', 0, alpha);
    }
  }
  pop();
}

// 遊戲介紹 / 操作說明 子頁面
function coverDrawPage(dx, dy, s, t) {
  const px = dx + 12 * s, py = dy + 14 * s;
  const pw = 150 * s, ph = 152 * s;

  push();
  noStroke();
  fill(0, 238);
  rect(px, py, pw, ph);
  noFill();
  stroke(110, 12, 22);
  strokeWeight(max(1, s * 0.5));
  rect(px, py, pw, ph);
  stroke(40, 4, 8);
  rect(px + s * 2, py + s * 2, pw - s * 4, ph - s * 4);

  noStroke();
  textAlign(LEFT, TOP);
  coverFont();

  const head = COVER.page === 'intro' ? '遊戲介紹' : '操作說明';
  coverGlowText(head, px + s * 7, py + s * 7, s * 7, color(226, 60, 60), 'rgba(200,0,20,0.8)', 12, 255);

  const size = s * 4.8;
  textSize(size);
  textStyle(NORMAL);
  fill(205, 196, 192);
  let y = py + s * 22;
  const maxW = pw - s * 14;
  const lines = COVER.page === 'intro' ? COVER.introText : COVER.controlsText;
  for (const para of lines) {
    for (const ln of coverWrap(para, maxW)) {
      text(ln, px + s * 7, y);
      y += size * 1.55;
    }
    y += size * 0.5;
  }

  textSize(max(9, s * 3.4));
  textAlign(LEFT, BOTTOM);
  fill(130, 40, 46, 150 + 80 * sin(t * 4));
  text('按 ESC 或點擊畫面返回', px + s * 7, py + ph - s * 5);
  pop();
}

// 依像素寬度自動換行（適合中文）
function coverWrap(str, maxW) {
  const out = [];
  let cur = '';
  for (const ch of str) {
    if (textWidth(cur + ch) > maxW) {
      out.push(cur);
      cur = ch;
    } else {
      cur += ch;
    }
  }
  if (cur) out.push(cur);
  return out;
}

// ---------------------------------------------------------------------
//  互動
// ---------------------------------------------------------------------
function coverStartGame() {
  if (typeof COVER.onStart === 'function') COVER.onStart();
  else if (typeof startGame === 'function') startGame();
  else console.log('[封面] 請設定 COVER.onStart 或定義 startGame()');
}

function coverSkipIntro() {
  const t = (millis() - COVER.t0) / 1000;
  if (t < 7) {
    COVER.t0 = millis() - 7000;
    return true;
  }
  return false;
}

function coverChoose(i) {
  if (COVER.leaving > 0) return;
  if (i === 0) COVER.leaving = millis();
  else if (i === 1) COVER.page = 'intro';
  else if (i === 2) COVER.page = 'controls';
}

function coverMousePressed() {
  if (COVER.leaving > 0) return true;
  if (coverSkipIntro()) return true;
  if (COVER.page !== 'main') {
    COVER.page = 'main';
    return true;
  }
  for (let i = 0; i < COVER.menuRects.length; i++) {
    const r = COVER.menuRects[i];
    if (mouseX >= r.x && mouseX <= r.x + r.w && mouseY >= r.y && mouseY <= r.y + r.h) {
      COVER.sel = i;
      coverChoose(i);
      return true;
    }
  }
  return true;
}

function coverMouseMoved() {
  if (st !== 'title' || COVER.page !== 'main') return;
  for (let i = 0; i < COVER.menuRects.length; i++) {
    const r = COVER.menuRects[i];
    if (mouseX >= r.x && mouseX <= r.x + r.w && mouseY >= r.y && mouseY <= r.y + r.h) {
      COVER.sel = i;
    }
  }
}

function coverKeyPressed() {
  if (COVER.leaving > 0) return true;
  if (coverSkipIntro()) return true;

  if (COVER.page !== 'main') {
    if (keyCode === ESCAPE || keyCode === ENTER || keyCode === BACKSPACE || key === ' ') {
      COVER.page = 'main';
    }
    return true;
  }

  const n = COVER.menu.length;
  if (keyCode === UP_ARROW || key === 'w' || key === 'W') {
    COVER.sel = (COVER.sel + n - 1) % n;
  } else if (keyCode === DOWN_ARROW || key === 's' || key === 'S') {
    COVER.sel = (COVER.sel + 1) % n;
  } else if (keyCode === ENTER || key === ' ' || key === 'j' || key === 'J') {
    coverChoose(COVER.sel);
  }
  return true;
}

if (typeof window !== 'undefined' && typeof window.mouseMoved === 'undefined') {
  window.mouseMoved = function () { coverMouseMoved(); };
}

function mousePressed() {
  if (IMP.open || SET.open) return;
  aud();
  if (st === 'comic') { comicKey(false); return; }
  if (st === 'cut') { cutKey(false); return; }
  if (st === 'fprompt') { finClick(mouseX * 768 / width, mouseY * 432 / height); return; }
  if (bankClick()) return;
  if (st === 'title' && coverMousePressed()) return;
  if (st === 'mini' && M && M.ph === 1) miniClick((mouseX * 768 / width - PANEL.x) / PANEL.s, (mouseY * 432 / height - PANEL.y) / PANEL.s); // 轉成 768x432 的 UI 座標
}
function miniClick(mx, my) { // 點到按鈕 = 按下對應數字鍵 (範圍與各 draw 函式的 rect 相同)
  const hit = (x, y, w, h) => mx >= x && mx <= x + w && my >= y && my <= y + h;
  const press = k => { const ok = key, oc = keyCode; key = '' + k; keyCode = 48 + k; miniKey(); key = ok; keyCode = oc; };
  if (M.kind === undefined && M.mv) { if (M.mv.click) M.mv.click(mx, my, hit, press); return; }
  if (M.kind === 'q') for (let k = 0; k < 4; k++) if (hit(50 + (k % 2) * 336, 200 + floor(k / 2) * 96, 320, 78)) return press(k + 1);
  if (M.kind === 'e') for (let k = 0; k < 3; k++) if (hit(74, 200 + k * 70, 620, 56)) return press(k + 1);
  if (M.kind === undefined && M.i === 3) for (let k = 0; k < 3; k++) if (hit(164 + k * 220 - 90, 220, 180, 90)) return press(k + 1);   // 血量小遊戲：點選答案
  if (M.kind === 'r') for (let k = 0; k < M.o.length; k++) if (hit(74, 150 + k * 92, 620, 80)) return press(k + 1);
  if (M.kind === 'camp') for (let k = 0; k < 2; k++) if (hit(74, 256 + k * 66, 620, 54)) return press(k + 1);
  if (M.kind === 'shop') { for (let k = 0; k < SHOP.length; k++) if (hit(36 + (k % 2) * 354, 145 + floor(k / 2) * 82, 336, 70)) return press(k + 1); if (hit(184, 392, 400, 32)) return press(0); }
}

function trees(off, p, base, mn, rg, col) {
  for (let x = 0; x < W; x++) { const u = x + off, idx = Math.floor(u / p), m = mod(u, p), half = p / 2;
    const hh = hs(idx * 1.37) > .2 ? mn + Math.floor(hs(idx * 2.9) * rg) : 0; if (!hh) continue;
    const v = Math.floor(hh * (1 - Math.abs(m - half) / half)), top = base - Math.max(0, v - (v % 3 === 0 ? 1 : 0));
    R(null, x, top, 1, base - top, col); }
}
function wheel(cx, cy, r, a) {
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const d = dx * dx + dy * dy; if (d <= r * r + 1) R(null, cx + dx, cy + dy, 1, 1, d >= r * r - 3 ? '#2e2838' : '#16121e'); }
  for (let s = 0; s < 3; s++) { const g = a + s * Math.PI / 3; for (let k = 1; k < r; k++) { const ox = Math.round(Math.cos(g) * k), oy = Math.round(Math.sin(g) * k); R(null, cx + ox, cy + oy, 1, 1, '#bfb4bb'); R(null, cx - ox, cy - oy, 1, 1, '#bfb4bb'); } }
  R(null, cx, cy, 1, 1, '#d1a42b');
}
function burst(x, y, n, cols, sp) {
  for (let i = 0; i < n; i++) { const a = random(TWO_PI), v = random(.3, 1) * sp;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: random(.3, .8), m: .8, c: random(cols), s: random() < .3 ? 2 : 1, g: 40 }); }
}

function scene(dt, rdt) {
  if (MYS || ARENA) drawMystic(rdt); else if (TRN.on) drawTrainIn(rdt); else {
  image(sky, 0, 0, W, H);
  // 黃昏斜向神光（Crepuscular Sunbeams）
  const dc = drawingContext;
  dc.save();
  dc.globalCompositeOperation = 'lighter';
  noStroke();
  for (let b = 0; b < 3; b++) {
    const sway = Math.sin(t * .45 + b * 1.7) * 6;
    const al = (.032 + .012 * Math.sin(t * .9 + b * 2.1));
    fill(255, 210, 145, al * 255);
    triangle(62, 58 + DY, 105 + b * 58 + sway, GY, 152 + b * 66 + sway, GY);
  }
  dc.restore();

  push(); translate(0, DY);
  for (const q of [[10, 14, 7, 24], [120, 24, 10, 20], [200, 36, 13, 28], [260, 18, 9, 22]]) { const x = mod(q[0] - t * q[2], W + 68) - 40;
    R(null, x, q[1], q[3], 2, '#ffc4a8'); R(null, x + 4, q[1] - 2, q[3] - 10, 2, '#ffe0c2'); R(null, x - 3, q[1] + 2, q[3] + 6, 2, '#c25f80'); }
  for (let x = 0; x < W; x++) {
    let u = x + t * 10, h = pk(u, 90) * .55 + pk(u + 23, 37) * .3 + pk(u + 5, 13) * .15, tp = Math.floor(62 - h * 38);
    R(null, x, tp, 1, 70 - tp, '#4a3168'); R(null, x, tp, 1, 1, '#c882b2');
    u = x + t * 30; h = pk(u, 60) * .5 + pk(u + 11, 23) * .5; tp = Math.floor(66 - h * 20); R(null, x, tp, 1, 66 - tp, '#33264f');
    if (tp < 54) R(null, x, tp, 1, 1, '#6a4882');
  }
  // 遠山暮靄薄霧層，拉開景深
  drawingContext.globalAlpha = .14; R(null, 0, 44, W, 22, '#e88898'); drawingContext.globalAlpha = 1;
  trees(t * 90, 18, 62, 8, 8, '#241a3c'); trees(t * 150, 26, 60, 10, 8, '#17102b');
  const bo = Math.floor(mod(t * 380, W)); image(bal, -bo, 94, W, 16); image(bal, W - bo, 94, W, 16);
  // 鋼軌與動態夕陽高光反射帶
  R(null, 0, 92, W, 1, '#cfc3c8'); R(null, 0, 93, W, 1, '#6b5b6a');
  const glx = mod(62 - t * 240, W);
  R(null, glx, 92, 26, 1, '#fff2c2'); R(null, mod(glx + 135, W), 92, 18, 1, '#ffd090');
  for (const cx of WH) wheel(cx, 88, 4, t * 20);
  trG.forEach((g, i) => image(g, 0, -(Math.floor(t * 18 + i * .5) % 2), W, H));
  // 軌道輪軸摩擦火星（增加列車高速奔馳感）
  if (random() < rdt * 24) {
    const wx = random(WH);
    parts.push({ x: wx - 2, y: GY + 37, vx: -random(95, 165), vy: -random(12, 34), l: .24, m: .24, c: random(['#fff3a0', '#ffae42', '#ff6a2a']), s: 1, g: 120 });
  }
  // 煙與火星 (來自畫面外的火車頭)
  if (random() < rdt * 18) sm.push({ x: W + 6, y: 34, a: 0, vx: -115 - random(25), vy: -7 - random(6) });
  for (let i = sm.length - 1; i >= 0; i--) { const p = sm[i]; p.a += rdt; p.x += p.vx * rdt; p.y += p.vy * rdt;
    if (p.a > 2.2) { sm.splice(i, 1); continue; }
    const z = 4 + Math.floor(p.a * 3.2); drawingContext.globalAlpha = Math.max(0, .72 - p.a / 3);
    R(null, p.x - z / 2, p.y - z / 2, z, z, `rgb(${244 - p.a * 42 | 0},${218 - p.a * 58 | 0},${214 - p.a * 42 | 0})`); }
  drawingContext.globalAlpha = 1;
  // 高空掠過的氣流速度線
  for (let k = 0; k < 3; k++) {
    const sx = W - mod(t * (310 + k * 75) + k * 97, W + 60);
    const sy = 14 + k * 14;
    drawingContext.globalAlpha = .16;
    R(null, sx, sy, 18 + k * 6, 1, '#ffe4c4');
  }
  drawingContext.globalAlpha = 1;
  pop();

  }
  if (st === 'battle' || st === 'nb') updBattle(dt);
  if (st === 'tr') updTrain(dt);
  if (st === 'warp') updWarp(rdt);
  if (B.fl > 0) B.fl -= rdt;
  if (st === 'title' && TS !== 'gate' && random() < rdt * 35) parts.push({ x: random(W), y: H + 2, vx: random(-8, 8), vy: random(-34, -12), l: 2.6, m: 2.6, c: random(['#ff9a1f', '#ffe36a', '#c58aff', '#ff3b1f']), s: random() < .3 ? 2 : 1, g: 0 });
  if (!MYS && !(TRN.on && !ARENA) && (B.hp > 0 || endT < .4)) { if (st === 'title') { push(); translate(B.x, B.y); scale(1.7); translate(-B.x, -B.y); drawBoss(); pop(); } else drawBoss(); }
  drawEnemies();
  for (const p of proj) drawPhoenix(p);
  drawPlayerW(); drawBullets();
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l -= rdt; if (p.l <= 0) { parts.splice(i, 1); continue; }
    p.vy += p.g * rdt; p.x += p.vx * rdt; p.y += p.vy * rdt;
    drawingContext.globalAlpha = Math.min(1, p.l / p.m * 1.5); R(null, p.x, p.y, p.s, p.s, p.c); }
  drawingContext.globalAlpha = 1;
  if (!MYS && !ARENA && !TRN.on) { const fo = Math.floor(mod(t * 680, W)); image(fgG, -fo, 92 + DY, W, 16); image(fgG, W - fo, 92 + DY, W, 16); }
  if (!MYS && !ARENA && !TRN.on) { drawingContext.globalAlpha = .08; R(null, 0, 0, W, H, '#ff8a50'); drawingContext.globalAlpha = 1; }
  if (MYS || ARENA) arenaFG(); else if (TRN.on) trainFG();
}

// ---------- 主角 ----------
function blade(x, y, a, len, w, c, e) { for (let i = 0; i < len; i++) R(null, x + Math.cos(a) * i, y + Math.sin(a) * i, w, w, i > len - 3 ? e : c); }
function trail(x, y, a, d, len, w, c) {
  noStroke();
  for (let k = 6; k >= 1; k--) {
    const al = (.58 - k * .08), aa = a - d * k * .21, rIn = len * .45, rOut = len + 3 - k * .4;
    const x0 = x + Math.cos(aa - d * .16) * rIn, y0 = y + Math.sin(aa - d * .16) * rIn;
    const x1 = x + Math.cos(aa) * rOut, y1 = y + Math.sin(aa) * rOut;
    const x2 = x + Math.cos(aa - d * .22) * (rOut - 1), y2 = y + Math.sin(aa - d * .22) * (rOut - 1);
    const x3 = x + Math.cos(aa - d * .32) * (rIn + 2), y3 = y + Math.sin(aa - d * .32) * (rIn + 2);
    drawingContext.globalAlpha = al;
    fill(c); quad(x0, y0, x1, y1, x2, y2, x3, y3);
    drawingContext.globalAlpha = al * .75;
    fill('#ffffff'); R(null, x1 - 1, y1 - 1, 2, 2, '#ffffff');
  }
  drawingContext.globalAlpha = 1;
}
function wSword(hx, hy, a) {
  if (P.fuse) return;
  const c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c, pu = .5 + .5 * Math.sin(t * 10);
  drawingContext.globalAlpha = .2 + .1 * pu; fill('#bfe3ff'); ellipse(hx + c * 9, hy + s * 9, 22, 9); drawingContext.globalAlpha = 1;
  blade(hx, hy, a, 17, 1, '#f4f8ff', '#ffffff');
  blade(hx + nx * .9, hy + ny * .9, a, 15, 1, '#dce9ff', '#bfe3ff');
  blade(hx - nx * .9, hy - ny * .9, a, 14, 1, '#8fa6d4', '#a8bee6');
  const gl = 3 + ((t * 28) % 12);
  R(null, hx + c * gl - .5, hy + s * gl - .5, 2, 2, '#ffffff');
  for (let k = -3; k <= 3; k++) {
    const col = Math.abs(k) === 3 ? '#fff0a0' : '#e0b030';
    R(null, hx + c * 2.2 + nx * k, hy + s * 2.2 + ny * k, 1.4, 1.4, col);
  }
  R(null, hx + c * 2.2, hy + s * 2.2, 1.8, 1.8, '#58c4ff');
  R(null, hx - c * 2, hy - s * 2, 2, 2, '#6b4423'); R(null, hx - c * 4, hy - s * 4, 2.2, 2.2, '#e0b030');
}
function kSword(hx, hy, a) {
  if (P.fuse) return;
  const c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c, pu = .5 + .5 * Math.sin(t * 9);
  drawingContext.globalAlpha = .22 + .1 * pu; fill('#a24bff'); ellipse(hx + c * 10, hy + s * 10, 26, 12); drawingContext.globalAlpha = 1;
  blade(hx, hy, a, 19, 3, '#24143b', '#d9a6ff');
  blade(hx + nx * 1.1, hy + ny * 1.1, a, 17, 1, '#7c4dff', '#f0c8ff');
  blade(hx - nx * 1.1, hy - ny * 1.1, a, 16, 1, '#150926', '#4a247a');
  for (let i = 5; i < 17; i += 3.5) {
    const on = Math.floor(t * 7 + i) % 2;
    R(null, hx + c * i + nx * 1.6, hy + s * i + ny * 1.6, 1.5, 1.5, '#180a2e');
    if (on) R(null, hx + c * i, hy + s * i, 1.5, 1.5, '#e6b8ff');
  }
  for (let k = -3; k <= 3; k++) R(null, hx + c * 1.5 + nx * k, hy + s * 1.5 + ny * k, 1.5, 1.5, Math.abs(k) === 3 ? '#c58aff' : '#5e5678');
  R(null, hx + c * 1.5, hy + s * 1.5, 1.8, 1.8, '#ff2a4a');
  R(null, hx - c * 3, hy - s * 3, 2.2, 2.2, '#2d1826'); R(null, hx - c * 5, hy - s * 5, 2.2, 2.2, '#a24bff');
}
function drawPlayer() {
  if (P.inv > 0 && !(P.dd > 0) && Math.floor(t * 16) % 2) return;
  const _skinPal = (typeof getHubSkin2D === 'function') ? getHubSkin2D() : null;
  const SK = '#f3c9a0', SS = '#d6a07a', HR = '#e9edf7', CT = _skinPal ? _skinPal.ct : '#2c3f8f', CS = _skinPal ? _skinPal.cs : '#1d2a66', CH = _skinPal ? _skinPal.ch : '#4a63c9', PT = '#262b44', BT = '#171a2b';
  if (P.dd > 0) {
    for (let g = 3; g >= 1; g--) {
      const gx = Math.floor(P.x - P.face * P.df * g * 7), gy = Math.floor(P.y);
      drawingContext.globalAlpha = .18 / g;
      R(null, gx - 4, gy - 23, 8, 17, g === 1 ? '#bfe3ff' : CT);
      R(null, gx - 3, gy - 9, 6, 9, CS);
    }
    drawingContext.globalAlpha = 1;
  }
  push(); translate(Math.floor(P.x), 0); scale(P.face, 1); translate(-Math.floor(P.x), 0);
  const x = Math.floor(P.x), y = Math.floor(P.y), sw = P.sw, air = P.y < GY - 1, mv = P.mv && !air;
  const br = !mv && !air && sw < 0 && P.cast < 0 ? Math.floor(t * 3) % 2 : 0, ph = t * 12, ux = x + (sw >= .1 && sw < .65 ? 1 : 0), uy = y - br;
  let wa = 1.1, ba = -2.5, bw = false;
  if (sw >= 0) { const e = 1 - Math.pow(1 - Math.min(1, sw / .6), 2);
    if (P.cb === 0) wa = -2.2 + 3.1 * e; else if (P.cb === 1) { ba = -2.6 + 3.3 * e; bw = true; } else { wa = -1.4 + 1.9 * e; ba = 1.4 - 1.6 * e; bw = true; } }
  if (P.cast >= 0) wa = -1.5;
  const hx = ux + 5, hy = uy - 13;
  drawingContext.globalAlpha = air ? .15 : .38; fill('#000000'); ellipse(x, GY + .5, air ? 8 : 13, 2.2); drawingContext.globalAlpha = 1;
  if (!bw) kSword(ux - 3, hy, ba);
  for (let i = 0; i < 6; i++) {
    const wy = uy - 10 + Math.floor(i * .75) + Math.round(Math.sin(t * 18 + i * .9) * (1.2 + i * .15));
    const h = i < 2 ? 3 : i < 4 ? 2 : 1;
    R(null, ux - 5 - i, wy, 2, h, i % 2 ? CS : CT);
    if (i === 5) R(null, ux - 5 - i, wy, 1, 1, CH);
  }
  if (air) { R(null, x - 3, y - 9, 3, 5, PT); R(null, x + 1, y - 8, 3, 4, PT); R(null, x - 4, y - 5, 4, 3, BT); R(null, x + 1, y - 5, 5, 3, BT); }
  else { const a = mv ? Math.round(Math.sin(ph) * 2) : 0, b = mv ? -a : 0, la = mv ? Math.max(0, Math.round(Math.cos(ph))) : 0, lb = mv ? Math.max(0, Math.round(-Math.cos(ph))) : 0;
    R(null, x - 3 + a, y - 9, 3, 5 - la, PT); R(null, x + 1 + b, y - 9, 3, 5 - lb, PT);
    R(null, x - 4 + a, y - 4 - la, 4, 4, BT); R(null, x + 1 + b, y - 4 - lb, 5, 4, BT); R(null, x - 4 + a, y - 4 - la, 4, 1, '#5868a8'); R(null, x + 1 + b, y - 4 - lb, 5, 1, '#5868a8'); }
  R(null, ux - 4, uy - 16, 8, 7, CT); R(null, ux + 2, uy - 16, 2, 7, CS); R(null, ux - 4, uy - 16, 1, 7, CH);
  R(null, ux - 1, uy - 16, 1.5, 5, '#eef0fa'); R(null, ux - 4, uy - 10, 8, 1.4, '#2a1d14'); R(null, ux - .5, uy - 10.4, 2.5, 1.8, '#e0b030');
  R(null, ux - 5.5, uy - 17.5, 3.5, 3.5, '#1b1426'); R(null, ux - 5.5, uy - 17.5, 3.5, 1.2, '#b86bff'); R(null, ux - 4.5, uy - 16, 1.5, 1, '#e0b0ff');
  R(null, ux + 2.5, uy - 17.5, 3.5, 3.5, '#eef0fa'); R(null, ux + 2.5, uy - 17.5, 3.5, 1.2, '#ffffff'); R(null, ux + 2.5, uy - 15.2, 3.5, 1.2, '#9fb0dc');
  for (let i = 0; i < 10; i++) {
    const sy = uy - 17 + (i * .55 | 0) + Math.round(Math.sin(t * 21 + i * .75) * (1.2 + i * .12));
    R(null, ux - 3 - i, sy, 2, i < 3 ? 2 : 1, i % 2 ? '#b82a36' : i === 0 ? '#ff6b78' : '#e63946');
  }
  R(null, ux - 3, uy - 23, 6, 6, SK); R(null, ux - 3, uy - 19, 6, 2, SS); R(null, ux - 5, uy - 23, 2, 5, '#b8c4e6');
  R(null, ux - 4.5, uy - 25.5, 8.5, 3, HR); R(null, ux - 4.5, uy - 25.5, 8.5, 1, '#ffffff');
  R(null, ux - 4, uy - 27.5, 2.2, 2.2, HR); R(null, ux - 1.2, uy - 28.5, 3.2, 3.2, HR); R(null, ux + 2, uy - 26.5, 2.2, 2.2, HR); R(null, ux + 1, uy - 22, 3.2, 1.2, HR);
  R(null, ux - 4, uy - 22, 8, 1.2, '#e63946'); for (let i = 0; i < 6; i++) R(null, ux - 5 - i, uy - 22 + Math.round(Math.sin(t * 25 + i) * 1.3), 1.2, 1.2, i === 0 ? '#ff7a86' : '#e63946');
  R(null, ux + 1, uy - 20.5, 1.5, 2, '#1a2a50'); R(null, ux + 2, uy - 20.5, 1.5, 1.4, '#8ee8ff'); R(null, ux + 2.2, uy - 20.3, .8, .8, '#ffffff'); R(null, ux + 1, uy - 18, 2, 1, '#b5694c');
  R(null, ux + 3, uy - 15, 3, 3, CT); R(null, ux + 3, uy - 15, 3, 1, CH); R(null, ux + 4, uy - 13, 3, 2, '#eef0fa');
  R(null, ux - 6, uy - 15, 2, 3, CS); R(null, ux - 6, uy - 13, 2, 2, '#1b1426');
  if (sw >= 0 && sw < .75) {
    if (P.cb !== 1) trail(hx, hy, wa, 1, 21, 2, '#bfe3ff');
    if (P.cb === 1) trail(hx, hy, ba, 1, 23, 3, '#a24bff');
    if (P.cb === 2) trail(hx, hy, ba, -1, 23, 3, '#a24bff');
  }
  if (bw) kSword(hx, hy, ba);
  wSword(hx, hy, wa);
  if (P.cast >= 0) { const r = 4 + P.cast * 15;
    drawingContext.globalAlpha = .25; fill('#ff7a1f'); ellipse(ux + 5, uy - 27, r * 1.4, r * .9); drawingContext.globalAlpha = 1;
    for (let k = 0; k < 24; k++) R(null, ux + 5 + Math.cos(k * .2618 + t * 6.5) * r, uy - 28 + Math.sin(k * .2618 + t * 6.5) * r * .65, k % 2 ? 2 : 1.5, k % 2 ? 2 : 1.5, k % 3 === 0 ? '#fff3a0' : k % 2 ? '#ff3b1f' : '#ffb347');
    if (random() < .65) parts.push({ x: P.x + P.face * 5 + random(-8, 8), y: uy - 8 + (P.zo || 0), vx: 0, vy: -32, l: .5, m: .5, c: '#ff9a1f', s: 1.5, g: 0 }); }
  pop();
}

function melee() { if (P.sw >= 0 || P.cast >= 0) return; P.cb = P.cbT > 0 ? (P.cb + 1) % 3 : 0; P.sw = 0; P.hit = false; P.cbT = .82; sfx(P.cb === 2 ? 'swing3' : 'swing'); P.x = constrain(P.x + P.face * (P.cb === 2 ? 5 : 3), RUN.on ? pLo() : 6, RUN.on ? pHi() : st === 'nb' ? 184 + DX : 128 + DX); }
function cast() { if (P.sw >= 0 || P.cast >= 0 || P.en < P.cc) return; P.en -= P.cc; P.cast = 0; P.casted = false; sfx('phx'); }
function hurtBoss(d, x, y, cols, big) {
  sfx(big ? 'boom' : 'hit'); const dealt = Math.max(1, Math.round(d * (B.form === 'shield' && B.phase === 2 ? .28 : 1))); B.hp = Math.max(0, B.hp - dealt); B.fl = .12; hst = big ? .1 : .05; sh = big ? 4 : 2;
  burst(x, y, big ? 90 : 14, cols, big ? 90 : 60); pops.push({ x, y: y - 6, t: 0, s: dealt + '' });
}
function meleeFx(x, y) { // 普攻命中: 回能 + 音效 + 特效
  const c = P.cb, f = P.face, g = [4, 6, 12][c] + P.ec, col = c === 1 ? ['#a24bff', '#e0b0ff', '#ffffff'] : ['#ffffff', '#bfe3ff', '#ffe36a'];
  P.en = Math.min(P.men, P.en + g); pops.push({ x: P.x, y: P.y - 36, t: 0, s: '+' + g + '能', c: '#7ad7ff' }); sfx(['hit2', 'hit2', 'hit3'][c]);
  const n = 10 + c * 6;
  for (let i = 0; i < n; i++) { const a = -1.1 + i / (n - 1) * 2.2, v = 70 + c * 25; parts.push({ x, y, vx: Math.cos(a) * v * f, vy: Math.sin(a) * v, l: .28 + c * .06, m: .34, c: random(col), s: i % 3 ? 1 : 2, g: 0 }); }
  if (c === 2) { burst(x, y, 36, col, 110); sh = Math.max(sh, 3.5); hst = Math.max(hst, .08); sfx('regen'); pops.push({ x: P.x, y: P.y - 46, t: 0, s: '三連斬！', c: '#ffd24a' });
    for (let i = 0; i < 16; i++) { const a = i / 16 * TWO_PI; parts.push({ x, y, vx: Math.cos(a) * 95, vy: Math.sin(a) * 60, l: .35, m: .35, c: '#ffffff', s: 2, g: 0 }); } }
}
function strike() {
  if (st === 'nb' || RUN.on) return strikeNB();
  if ((B.x - P.x) * P.face < -4 || Math.abs(B.x - P.x) > 40) return;
  const d = Math.round(P.atk * (1 + (P.weaponPct || 0)) * P.mm * [1.3, 2.1, 3.4][P.cb]);
  hurtBoss(d, B.x - P.face * 12, P.y - 14, P.cb === 1 ? ['#a24bff', '#e0b0ff'] : ['#ffffff', '#bfe3ff', '#ffe36a'], false);
  meleeFx(B.x - P.face * 12, P.y - 14); P.hp = Math.min(P.mhp, P.hp + P.ls);
}
function updBattle(dt) {
  const L = kd(65) || kd(LEFT_ARROW), Rr = kd(68) || kd(RIGHT_ARROW), busy = P.sw >= 0 || P.cast >= 0;
  P.mv = Rr - L; if (P.mv && P.sw < 0 && P.cast < 0) P.face = P.mv;
  // 戰鬥空檔自動面向最近敵人，避免敵人繞到背後時仍朝錯方向揮砍
  if ((st === 'nb' || RUN.on) && !P.mv && P.sw < 0 && P.cast < 0) { let near = null, nd = 72; for (const e of En) if (e.st <= 0 && Math.abs(e.x - P.x) < nd) { near = e; nd = Math.abs(e.x - P.x); } if (RUN.on && B.kind === 'doc' && Math.abs(B.x - P.x) < nd) { near = B; nd = Math.abs(B.x - P.x); } if (near) P.face = near.x < P.x ? -1 : 1; } P.x = constrain(P.x + (P.dd > 0 ? P.df * 230 : P.mv * (busy ? 20 : 68 * (1 + P.spd))) * dt, RUN.on ? pLo() : 6, RUN.on ? pHi() : st === 'nb' ? 184 + DX : 128 + DX);
  P.vy += 420 * dt; P.y += P.vy * dt; if (P.y >= GY) { P.y = GY; P.vy = 0; P.jc = 0; }
  P.en = Math.min(P.men, P.en + (1.5 + P.er) * dt);
  dodgeTick(dt); P.inv = Math.max(0, P.inv - dt); P.nh += dt; if (P.nh > 3 && P.def < P.dmax) P.def = Math.min(P.dmax, P.def + 2 * dt);
  if (st === 'battle') { if (RUN.on && B.kind === 'doc') updDoctor(dt); else updBoss(dt); }
  if (P.sw >= 0) { P.sw += dt / .3; if (P.sw >= .5 && !P.hit) { P.hit = true; strike(); } if (P.sw >= 1) P.sw = -1; }
  else P.cbT = Math.max(0, P.cbT - dt);
  if (P.cast >= 0) { P.cast += dt / .7;
    if (P.cast >= .5 && !P.casted) { P.casted = true; const fd = P.face || 1; proj.push({ x: P.x + 16 * fd, y: P.y - 18, vx: 90 * fd, dir: fd, t: 0, hit: [], dmg: 1 }); burst(P.x + 16 * fd, P.y - 18, 30, ['#ff3b1f', '#ff9a1f', '#ffe36a'], 70); sh = 2; }
    if (P.cast >= 1) P.cast = -1; }
  for (let i = proj.length - 1; i >= 0; i--) { const p = proj[i]; p.t += dt; p.vx = Math.min(260, Math.abs(p.vx) + 280 * dt) * p.dir; p.x += p.vx * dt; p.y += (phY(p) - p.y) * 3 * dt;
    for (let k = 0; k < 5; k++) parts.push({ x: p.x - 10 * p.dir + random(-3, 2), y: p.y + random(-5, 5), vx: random(-35, -8) * p.dir, vy: random(-14, 8), l: .55, m: .55, c: random(['#ff3b1f', '#ff9a1f', '#ffe36a', '#c4220f']), s: random() < .5 ? 2 : 1, g: -12 });
    (p.h = p.h || []).push({ x: p.x, y: p.y }); if (p.h.length > 6) p.h.shift();
    const d8 = Math.round(P.atk * (1 + (P.weaponPct || 0)) * 9 * P.pm + 18 + (P.fireDmg || 0)), fx = p.x + 8 * p.dir;
    if (st === 'nb' || RUN.on) {
      for (const e of En) if (e.st <= 0 && !p.hit.includes(e) && Math.abs(fx - e.x) < e.w / 2 + 8 && Math.abs(p.y - (e.y - e.h / 2)) < e.h / 2 + 10) phHit(p, e, d8);
      // 第二章博士戰：火鳳凰以世界座標命中博士，不再只檢查小怪。
      if (RUN.on && B.kind === 'doc' && st === 'battle' && !p.hb && Math.abs(fx - B.x) < 25 && Math.abs(p.y - (B.y - 8)) < 28) {
        p.hb = true; hurtDoctor(d8, B.x - 14 * p.dir, p.y, true);
      }
    } else if (!p.hb && (B.x - p.x) * p.dir <= 29 && (B.x - p.x) * p.dir > -17) { p.hb = true; if (P.burnDmg > 0) { B.burn = 3; B.burnTick = 0; } hurtBoss(d8, B.x - 17 * p.dir, p.y, ['#ff3b1f', '#ff9a1f', '#ffe36a', '#ffffff'], true); }
    const leftEdge = RUN.on ? camX - 28 : -28, rightEdge = RUN.on ? camX + W + 28 : W + 28;
    if (p.x > rightEdge || p.x < leftEdge) proj.splice(i, 1); }
  if (st === 'nb' || RUN.on) updEnemies(dt);
  if (st === 'battle' && random() < dt * 6) parts.push({ x: B.x + random(-18, 18), y: B.y + 18, vx: 0, vy: -14, l: 1, m: 1, c: '#c58aff', s: 1, g: 0 });
  if (st === 'battle' && B.hp <= 0) { Bl = []; hst = .2; sh = 6; burst(B.x, B.y, 120, ['#c58aff', '#a24bff', '#ffffff', '#6a2cc8'], 120); if (!RUN.on) { if (TRN.on) trainBossWon(); else cutStart('ch1end'); } else { st = 'end'; endT = 0; ENDMSG = '第二章　完'; } }
}
function feather(sx, sy, a, L, cols) { const n = cols.length; for (let i = 0; i < L; i++) { const w = i < L * .55 ? 2 : 1; R(null, sx + Math.cos(a) * i, sy + Math.sin(a) * i, w, w, cols[Math.min(n - 1, Math.floor(i / L * n))]); } }
function pwing(sx, sy, base, dir, sc, cols, mem, n) {
  const e2 = base + dir * (n - 1) * .17;
  fill(mem); triangle(sx, sy, sx + Math.cos(base) * 19 * sc, sy + Math.sin(base) * 19 * sc, sx + Math.cos(e2) * 11 * sc, sy + Math.sin(e2) * 11 * sc);
  for (let k = 0; k < n; k++) feather(sx, sy, base + dir * k * .17 + Math.sin(t * 22 + k * .6) * .03, (20 - k * 1.8) * sc, cols);
}
function drawPhoenix(p) {
  const fa = Math.sin(p.t * 22) * .5 + .5, x = Math.floor(p.x), y = Math.floor(p.y), h = p.h || [], dir = p.dir || 1;
  push(); translate(x, y); scale(dir * (p.big ? 1.9 : 1.2), p.big ? 1.9 : 1.2); translate(-x, -y);
  h.forEach((q, i) => { const lx = x + (q.x - p.x) * dir / 1.2, ly = y + (q.y - p.y) / 1.2; drawingContext.globalAlpha = .06 + i * .035; R(null, lx - 10, ly - 5, 20, 10, '#ff7a1f'); R(null, lx - 4, ly - 8, 10, 4, '#ffe36a'); });
  drawingContext.globalAlpha = .16; fill('#ff3b1f'); ellipse(x - 2, y - 1, 56, 30);
  drawingContext.globalAlpha = .24; fill('#ffb347'); ellipse(x + 2, y - 1, 36, 18); drawingContext.globalAlpha = 1;
  noStroke();
  pwing(x - 2, y, 3.0 - fa * 1.4, -1, .84, ['#3a0503', '#6e0d05', '#a81808', '#e8441a', '#ff8a1f', '#ffd24a'], 'rgba(110,13,5,0.55)', 7);
  const pc = ['#7a0d05', '#c4220f', '#ff4a1f', '#ff8a1f', '#ffd24a', '#fff3a0'];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) { const s2 = j < 4 ? 3 : j < 8 ? 2 : 1;
    R(null, x - 8 - j * 3.1, y + (i - 3.5) * j * .65 + Math.sin(t * 14 - j * .8 + i) * j * .35, s2, s2, pc[Math.min(5, Math.floor(j / 2))]); }
  R(null, x - 8, y - 3, 16, 8, '#a81808'); R(null, x - 7, y - 4, 14, 7, '#e8261a'); R(null, x - 3, y - 1, 9, 4, '#ff8a1f'); R(null, x + 1, y, 5, 2, '#ffd24a');
  for (let k = 0; k < 4; k++) R(null, x - 6 + k * 3, y - 3 + (k % 2), 2, 1, '#ff6a1f');
  drawingContext.globalAlpha = .42 + .22 * Math.sin(p.t * 18); R(null, x - 1, y - 2, 8, 5, '#fff6c8'); drawingContext.globalAlpha = 1;
  R(null, x + 6, y - 7, 5, 6, '#e8261a'); R(null, x + 8, y - 9, 6, 6, '#ff3b1f'); R(null, x + 9, y - 9, 4, 2, '#ff7a1f');
  R(null, x + 11, y - 7, 2.2, 2.2, '#ffffff'); R(null, x + 12, y - 7, 1.1, 1.1, '#2a0800'); R(null, x + 10, y - 4, 3, 1.2, '#ffe36a');
  fill('#ffe27a'); triangle(x + 14, y - 7.5, x + 21, y - 5, x + 14, y - 2.5); fill('#c98a10'); triangle(x + 14, y - 5, x + 20, y - 5, x + 14, y - 2.5);
  R(null, x - 1, y + 5, 1.2, 3.2, '#ffd24a'); R(null, x + 3, y + 5, 1.2, 3.2, '#ffd24a');
  for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) { const s2 = j > 3 ? 1 : 2; R(null, x + 9 - j * (.8 + i * .35) + Math.sin(t * 20 + j + i) * .8, y - 9 - j * (1 + i * .1), s2, s2, ['#ff3b1f', '#ff9a1f', '#ffe36a'][Math.min(2, j >> 1)]); }
  pwing(x - 2, y - 3, -3.0 + fa * 1.4, 1, 1.04, ['#6e0d05', '#b81808', '#ff4a1f', '#ff9a1f', '#ffd24a', '#fff3a0'], 'rgba(184,24,8,0.6)', 8);
  for (let k = 0; k < 6; k++) R(null, x - 12 - random(20), y + random(-11, 11), 1.4, 1.4, random(['#fff6c8', '#ffe36a', '#ff9a1f']));
  pop();
}

// ---------- 魔王: 旋轉的紫色魔方 ----------
// ---------- 魔王第二階段：精緻巨劍 / 盾牌 ----------
const SHD = [[-21,-24],[-9,-27],[0,-24],[9,-27],[21,-24],[22,-2],[17,11],[9,21],[0,28],[-9,21],[-17,11],[-22,-2]];
const SHL = [[0,-24],[-9,-27],[-21,-24],[-22,-2],[-17,11],[-9,21],[0,28]];
const SHR = [[0,-24],[9,-27],[21,-24],[22,-2],[17,11],[9,21],[0,28]];
function shp(pts, s, x, y) { beginShape(); for (const p of pts) vertex(x + p[0] * s, y + p[1] * s); endShape(CLOSE); }

function bossSword(cx, cy, ang, al) {
  const gl = drawingContext.globalAlpha, pu = .5 + .5 * Math.sin(t * 5);
  push(); translate(cx, cy); rotate(ang); noStroke();
  drawingContext.globalAlpha = gl * al;
  fill(162, 75, 255, 44 + pu * 16); ellipse(0, -14, 42, 76);
  fill(255, 74, 106, 24 + pu * 14); ellipse(0, -16, 24, 60);
  fill('#1a0a36');
  for (let k = 0; k < 5; k++) { const y = -30 + k * 7; triangle(6.5, y, 10.6, y + 3.5, 6.5, y + 7); triangle(-6.5, y, -10.6, y + 3.5, -6.5, y + 7); }
  fill('#241044'); beginShape(); vertex(0,-47); vertex(6.5,-35); vertex(7,6); vertex(-7,6); vertex(-6.5,-35); endShape(CLOSE);
  fill('#7e55d8'); beginShape(); vertex(0,-47); vertex(-6.5,-35); vertex(-7,6); vertex(0,6); endShape(CLOSE);
  fill('#3a1c78'); beginShape(); vertex(0,-47); vertex(6.5,-35); vertex(7,6); vertex(0,6); endShape(CLOSE);
  fill('#12062a'); rect(-1.4, -36, 2.8, 41);
  fill(235, 195, 255, 150 + pu * 100); rect(-.5, -36, 1, 41);
  stroke('#f4eaff'); strokeWeight(.8); line(-6.3, -34, -6.8, 5); noStroke();
  fill('#ffffff'); triangle(0, -47, 2.4, -39, -2.4, -39);
  for (let k = 0; k < 5; k++) { fill(230, 175, 255, 95 + 150 * Math.max(0, Math.sin(t * 5.5 + k))); rect(k % 2 ? 2.5 : -5, -30 + k * 7, 2.5, 1.3); }
  fill('#7a5a10'); beginShape(); vertex(-17,5); vertex(-8,3); vertex(8,3); vertex(17,5); vertex(13,11); vertex(4,10); vertex(-4,10); vertex(-13,11); endShape(CLOSE);
  fill('#d9b441'); beginShape(); vertex(-17,5); vertex(-8,3); vertex(8,3); vertex(17,5); vertex(13,8); vertex(-13,8); endShape(CLOSE);
  fill('#ffe58a'); rect(-8, 3, 16, 1.3);
  fill('#e6be4a'); triangle(-17, 5, -22.5, 0.5, -13, 9); triangle(17, 5, 22.5, 0.5, 13, 9);
  fill('#ff2a4a'); ellipse(0, 6.5, 6, 6); fill('#ffb0b8'); ellipse(-.9, 5.6, 2, 2);
  fill('#2a160e'); rect(-2.3, 10, 4.6, 13);
  fill('#6a3a22'); for (let k = 0; k < 4; k++) rect(-2.3, 11 + k * 3, 4.6, 1.1);
  fill('#7a5a10'); ellipse(0, 25, 8.4, 8.4); fill('#d9b441'); ellipse(0, 24.6, 7.2, 7.2);
  fill('#c58aff'); ellipse(0, 24.6, 3.6, 3.6); fill('#fff'); ellipse(-.6, 24, 1.1, 1.1);
  drawingContext.globalAlpha = gl; pop();
}

function bossShield(cx, cy) {
  const pu = .5 + .5 * Math.sin(t * 4); noStroke();
  fill(80, 200, 255, 30 + pu * 30); ellipse(cx, cy + 1, 74, 78);
  fill(150, 240, 255, 22); ellipse(cx, cy + 1, 56, 60);
  fill('#d9b441'); triangle(cx-22, cy-24, cx-28, cy-37, cx-13, cy-26); triangle(cx+22, cy-24, cx+28, cy-37, cx+13, cy-26);
  fill('#2a1c05'); shp(SHD, 1.13, cx, cy);
  fill('#b88a1e'); shp(SHD, 1.06, cx, cy);
  fill('#f2d46a'); shp(SHD, 1.0, cx - .6, cy - .6);
  fill('#6a4c0c'); shp(SHD, .93, cx, cy);
  fill('#2a7cc4'); shp(SHL, .88, cx, cy); fill('#164a80'); shp(SHR, .88, cx, cy);
  fill('#3c98e0'); shp(SHL, .72, cx, cy); fill('#1d5a9a'); shp(SHR, .72, cx, cy);
  fill('#eaf8ff'); rect(cx - 2.5, cy - 20, 5, 38); rect(cx - 13, cy - 9, 26, 5);
  fill('#8cc4e8'); rect(cx + .5, cy - 20, 2, 38); rect(cx - 13, cy - 5, 26, 1.4);
  fill('#3d5164'); ellipse(cx, cy - 7, 14, 14); fill('#9fb4c8'); ellipse(cx, cy - 7, 11, 11);
  fill('#ffffff'); ellipse(cx - 1.5, cy - 8.5, 3.5, 3.5);
  fill(120, 240, 255, 160 + pu * 95); ellipse(cx, cy - 7, 4.8, 4.8);
  fill('#fff2b0'); for (const p of SHD) ellipse(cx + p[0] * .97, cy + p[1] * .97, 2.3, 2.3);
  stroke('#08182c'); strokeWeight(.8);
  line(cx+5, cy+3, cx+9, cy+9); line(cx+9, cy+9, cx+8, cy+15); line(cx+9, cy+9, cx+14, cy+11); line(cx-10, cy+8, cx-6, cy+14);
  noStroke(); fill(255, 255, 255, 48); quad(cx-17, cy-20, cx-9, cy-20, cx-13, cy+4, cx-19, cy+1);
  noFill(); stroke(150, 240, 255, 165); strokeWeight(1.3);
  for (let k = 0; k < 4; k++) arc(cx, cy + 1, 66, 70, t * 2.1 + k * HALF_PI, t * 2.1 + k * HALF_PI + .65);
  noStroke();
}
function drawBoss() {
  const cx = B.x, cy = B.y + Math.sin(t * 1.6) * 2;
  if (B.phase === 2) {
    const glow = B.form === 'shield' ? '#45bfff' : '#ff4a6a';
    drawingContext.globalAlpha = .24; fill(glow); ellipse(cx, cy, 52, 52); drawingContext.globalAlpha = 1;
    noStroke();
    for (let k = 0; k < 6; k++) {
      const an = t * 2.2 + k * (TWO_PI / 6), orbR = 26 + Math.sin(t * 4 + k) * 3;
      const sx = cx + Math.cos(an) * orbR, sy = cy + Math.sin(an) * orbR * .65;
      drawingContext.globalAlpha = .55; fill(B.form === 'shield' ? '#7ad7ff' : '#c58aff');
      quad(sx, sy - 3, sx + 2.5, sy, sx, sy + 3, sx - 2.5, sy);
    }
    drawingContext.globalAlpha = 1;
    if (B.ds === 1) {
      drawingContext.globalAlpha = .14 + .14 * Math.sin(t * 45); R(null, 0, GY - 22, W, 24, '#ff2a4a');
      drawingContext.globalAlpha = .68; fill('#ff6a7a');
      for (let k = 0; k < 6; k++) { const ax = cx + B.dir * (26 + k * 22); triangle(ax, GY - 12, ax - B.dir * 7, GY - 18, ax - B.dir * 7, GY - 6); }
      drawingContext.globalAlpha = 1;
    }
    if (B.form === 'sword') {
      const dsh = B.ds === 1 || B.ds === 2, ang = dsh ? B.dir * 1.45 : -.25 + Math.sin(t * 5) * .08;
      if (B.ds === 2) for (let k = 4; k >= 1; k--) bossSword(cx - B.dir * k * 9, cy + 12, ang, .08 * (5 - k));
      bossSword(cx, cy + 12, ang, 1);
    } else bossShield(cx, cy);
    for (let k = 0; k < 6; k++) R(null, cx - 22 + k * 8.8, cy + 30 + Math.sin(t * 8 + k) * 2.2, 3, 2, k % 2 ? '#e0b0ff' : '#c58aff');
    return;
  }
  const a = t * .85, b = t * 1.15, c = t * .45, RR = 17, V = [], WOut = [];
  const lowHp = B.mhp && (B.hp / B.mhp) < .62, pulse = .5 + .5 * Math.sin(t * 5.5), enraged = B.at && B.at.k === 4;
  noStroke();
  for (const [r, al] of [[42, 16], [32, 24], [23, 34]]) {
    if (enraged) fill(255, 65, 50, al + 16); else fill(160, 60, 255, al);
    ellipse(cx, cy, r * 2 + Math.sin(t * 3) * 3, r * 2 + Math.sin(t * 3) * 3);
  }
  // 雙向傾斜星軌能量環
  noFill(); stroke(210, 140, 255, 95 + pulse * 60); strokeWeight(.9);
  for (let ring = 0; ring < 2; ring++) {
    const dirR = ring ? -1 : 1, rot = t * (1.2 + ring * .5) * dirR, rx = 29 + ring * 7, ry = 10 + ring * 4;
    push(); translate(cx, cy); rotate(.25 * dirR); ellipse(0, 0, rx * 2, ry * 2);
    for (let n = 0; n < 6; n++) {
      const th = rot + n * (TWO_PI / 6);
      fill(ring ? '#ffd24a' : '#e0b0ff'); noStroke();
      ellipse(Math.cos(th) * rx, Math.sin(th) * ry, 2.6, 2.6);
      noFill(); stroke(210, 140, 255, 110); strokeWeight(.9);
    }
    pop();
  }
  noStroke();
  // 計算內核立方體與外層反向超立方體（Tesseract）頂點
  const oa = -t * .65, ob = -t * .9, oc = t * .55, OR = 24.5 + pulse * 1.5;
  for (let i = 0; i < 8; i++) {
    const x = i & 1 ? 1 : -1, y = i & 2 ? 1 : -1, z = i & 4 ? 1 : -1;
    const x1 = x * Math.cos(b) + z * Math.sin(b), z1 = -x * Math.sin(b) + z * Math.cos(b);
    const y1 = y * Math.cos(a) - z1 * Math.sin(a), z2 = y * Math.sin(a) + z1 * Math.cos(a);
    const persp = 1 / (1 - z2 * .18);
    V.push([(x1 * Math.cos(c) - y1 * Math.sin(c)) * persp, (x1 * Math.sin(c) + y1 * Math.cos(c)) * persp, z2]);

    const ox1 = x * Math.cos(ob) + z * Math.sin(ob), oz1 = -x * Math.sin(ob) + z * Math.cos(ob);
    const oy1 = y * Math.cos(oa) - oz1 * Math.sin(oa), oz2 = y * Math.sin(oa) + oz1 * Math.cos(oa);
    const opersp = 1 / (1 - oz2 * .16);
    WOut.push([cx + (ox1 * Math.cos(oc) - oy1 * Math.sin(oc)) * OR * opersp, cy + (ox1 * Math.sin(oc) + oy1 * Math.cos(oc)) * OR * opersp, oz2]);
  }
  const EDGES = [[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];
  // 外層線框投影：先畫背面線框
  for (const [u, v] of EDGES) {
    const zm = (WOut[u][2] + WOut[v][2]) * .5;
    if (zm < 0) {
      stroke(enraged ? color(255, 110, 90, 95) : color(175, 110, 255, 85)); strokeWeight(.75);
      line(WOut[u][0], WOut[u][1], WOut[v][0], WOut[v][1]);
    }
  }
  noStroke();
  // 內層稜鏡折射面片（帶四象限高光折面）
  const F = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]]
    .map(f => ({ f, z: f.reduce((s, i) => s + V[i][2], 0) / 4 })).sort((p, q) => p.z - q.z);
  for (const { f, z } of F) {
    const br = map(z, -1.2, 1.2, .45, 1.2), fl = B.fl > 0 ? 1 : 0;
    const baseC = enraged ? [220 * br, 55 * br, 135 * br] : [145 * br, 58 * br, 235 * br];
    const col = baseC.map(v => lerp(Math.min(255, v), 255, fl));
    const px = f.map(i => [cx + V[i][0] * RR, cy + V[i][1] * RR]);
    const mx = px.reduce((s, p) => s + p[0], 0) / 4, my = px.reduce((s, p) => s + p[1], 0) / 4;
    fill(col[0], col[1], col[2], 235);
    stroke(240, 190, 255, 185 + Math.sin(t * 4) * 55); strokeWeight(.95);
    beginShape(); px.forEach(p => vertex(p[0], p[1])); endShape(CLOSE); noStroke();
    // 稜鏡內部雙層晶面與能量導線
    fill(Math.min(255, col[0] + 62), Math.min(255, col[1] + 62), 255, 205);
    beginShape(); px.forEach(p => vertex(mx + (p[0] - mx) * .56, my + (p[1] - my) * .56)); endShape(CLOSE);
    stroke(255, 235, 255, 95); strokeWeight(.55);
    line(px[0][0], px[0][1], mx, my); line(px[2][0], px[2][1], mx, my); noStroke();
    if (lowHp && z > -.1) {
      stroke(255, 110, 160, 180 + pulse * 75); strokeWeight(.9);
      line(mx, my, px[1][0], px[1][1]); line(mx, my, px[3][0], px[3][1]); noStroke();
    }
  }
  // 外層線框投影：再畫正面線框與頂點能量節點
  for (const [u, v] of EDGES) {
    const zm = (WOut[u][2] + WOut[v][2]) * .5;
    if (zm >= 0) {
      stroke(enraged ? color(255, 160, 120, 165) : color(230, 185, 255, 155)); strokeWeight(.95);
      line(WOut[u][0], WOut[u][1], WOut[v][0], WOut[v][1]);
    }
  }
  noStroke();
  for (const pt of WOut) {
    if (pt[2] > -.2) {
      fill(enraged ? '#ffd24a' : '#f4eaff');
      ellipse(pt[0], pt[1], pt[2] > .2 ? 2.6 : 1.8, pt[2] > .2 ? 2.6 : 1.8);
    }
  }
  // 深淵魔方之眼（杏仁幾何眼瞼＋豎瞳虹膜＋自然眨眼與視線追蹤）
  const lookA = Math.atan2((P.y - 14) - cy, P.x - cx);
  const blinkPhase = t % 5.4;
  let eyeOpen = 1;
  if (blinkPhase > 5.15) eyeOpen = Math.max(0.08, Math.abs(blinkPhase - 5.275) / 0.125);
  if (enraged) eyeOpen *= 0.82;
  const ew = 8.2, eh = 4.6 * eyeOpen;
  const ex = cx + Math.cos(lookA) * 2.1, ey = cy + Math.sin(lookA) * 1.1 * eyeOpen;

  // 外層暗影眼眶與尖角眼瞼
  fill('#11031e');
  beginShape();
  vertex(cx - ew - 1.2, cy);
  bezierVertex(cx - ew * 0.45, cy - eh - 1.4, cx + ew * 0.45, cy - eh - 1.4, cx + ew + 1.2, cy);
  bezierVertex(cx + ew * 0.45, cy + eh + 1.4, cx - ew * 0.45, cy + eh + 1.4, cx - ew - 1.2, cy);
  endShape(CLOSE);

  // 裁切眼白與虹膜於上下眼瞼之間，避免眼球凸出眼眶
  const dc = drawingContext;
  dc.save();
  dc.beginPath();
  dc.moveTo(cx - ew, cy);
  dc.bezierCurveTo(cx - ew * 0.45, cy - eh, cx + ew * 0.45, cy - eh, cx + ew, cy);
  dc.bezierCurveTo(cx + ew * 0.45, cy + eh, cx - ew * 0.45, cy + eh, cx - ew, cy);
  dc.closePath();
  dc.clip();

  // 深邃暗紅紫鞏膜底色
  fill('#260738');
  rect(cx - ew - 1, cy - eh - 1, (ew + 1) * 2, (eh + 1) * 2);

  // 多層發光虹膜
  fill(enraged ? '#ff4a1f' : lowHp ? '#d9163a' : '#8f194b');
  ellipse(ex, ey, 7.6, 7.6);
  fill(enraged ? '#ff9a2e' : lowHp ? '#ff385c' : '#d9468f');
  ellipse(ex, ey, 5.4, 5.4);
  fill(enraged ? '#ffe36a' : '#ffb8dc');
  ellipse(ex, ey, 3.2, 3.2);

  // 銳利豎瞳（狂暴或低血量時收縮為細長豎瞳）
  const slitW = (enraged || lowHp) ? 1.05 : 1.45;
  const slitH = 5.4 * eyeOpen;
  fill('#090112');
  beginShape();
  vertex(ex, ey - slitH);
  vertex(ex + slitW, ey);
  vertex(ex, ey + slitH);
  vertex(ex - slitW, ey);
  endShape(CLOSE);

  // 精緻雙高光點
  fill('#ffffff');
  ellipse(ex - 1.2, ey - 1.1 * eyeOpen, 1.35, 1.35);
  fill('#ffd9ec');
  ellipse(ex + 1.0, ey + 0.9 * eyeOpen, 0.8, 0.8);
  dc.restore();

  // 金紫幾何眼瞼邊框與眉骨稜線
  noFill();
  stroke(enraged ? '#ffd24a' : '#e0b0ff');
  strokeWeight(0.95);
  beginShape();
  vertex(cx - ew, cy);
  bezierVertex(cx - ew * 0.45, cy - eh, cx + ew * 0.45, cy - eh, cx + ew, cy);
  endShape();
  stroke(enraged ? '#ff6a4a' : '#a24bff');
  strokeWeight(0.75);
  beginShape();
  vertex(cx - ew, cy);
  bezierVertex(cx - ew * 0.45, cy + eh, cx + ew * 0.45, cy + eh, cx + ew, cy);
  endShape();
  noStroke();
  for (let k = 0; k < 8; k++) {
    const an = t * 2.1 + k * (HALF_PI / 2), isCorner = k % 2 === 0;
    const ox = cx + Math.cos(an) * (isCorner ? 32 : 28), oy = cy + Math.sin(an) * (isCorner ? 16.5 : 13.5);
    const sz = isCorner ? 3.8 + pulse * .8 : 2.5;
    fill(isCorner ? '#e0b0ff' : '#ffd24a');
    quad(ox, oy - sz, ox + sz * .8, oy, ox, oy + sz, ox - sz * .8, oy);
  }
}

// ---------- 音樂 (Web Audio 合成, 不需要任何音檔) ----------
const mf = n => 440 * Math.pow(2, (n - 69) / 12);
const SG = { // bpm / r=每小節和弦根音 / q=0小調 1大調 / d=鼓型 / L=旋律(16步x4小節, 0=休止)
  hot: { bpm: 160, r: [57, 53, 55, 52], q: [0, 1, 1, 1], d: 0, L: [[81,0,84,0,86,0,84,81,83,0,81,0,79,0,76,0],[77,0,81,0,84,0,81,77,79,0,77,0,76,0,72,0],[79,0,83,0,86,0,83,79,81,0,79,0,77,0,74,0],[76,0,80,0,83,0,80,76,81,83,84,0,83,0,80,0]] },
  battle: { bpm: 176, r: [50, 46, 48, 45], q: [0, 1, 1, 1], d: 1, L: [[74,0,77,81,86,0,81,77,74,0,77,0,81,0,79,77],[70,0,74,77,82,0,77,74,70,0,74,0,77,0,74,70],[72,0,76,79,84,0,79,76,72,0,76,0,79,0,76,72],[69,0,73,76,81,0,76,73,81,0,84,0,85,84,81,0]] },
  ult: { bpm: 196, r: [47, 43, 45, 42], q: [0, 1, 1, 1], d: 2, L: null },
  mys: { bpm: 84, r: [45, 41, 43, 40], q: [0, 1, 1, 1], d: 3, L: null },
  home: { bpm: 76, r: [48, 45, 41, 43], q: [1, 0, 1, 1], d: 0, L: null }, // 家：溫馨緩和
  title: { bpm: 104, r: [57, 53, 55, 52], q: [0, 1, 1, 1], d: 4, L: [[81,0,0,0,84,0,0,0,88,0,0,0,86,0,84,0],[84,0,0,0,81,0,0,0,89,0,0,0,88,0,84,0],[83,0,0,0,86,0,0,0,91,0,0,0,88,0,86,0],[88,0,0,0,84,0,83,0,80,0,83,0,88,0,0,0]] }
};
function aud() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); const c = AC.createDynamicsCompressor(); MG = AC.createGain(); MG.gain.value = MUTE ? 0 : .35;
    MG.connect(c); c.connect(AC.destination); nxt = AC.currentTime + .1; setInterval(schedule, 40); } catch (e) { AC = null; } }
  if (AC && AC.state === 'suspended') AC.resume();
  audBus();
}
function tone(f, t0, d, type, v, sl) {
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0); if (sl) o.frequency.exponentialRampToValueAtTime(sl, t0 + d);
  g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g); g.connect(ROUTE || SFXG || MG); o.start(t0); o.stop(t0 + d + .02);
}
// 柔和音色：緩慢起音 + 長尾音，搭配低通濾波，聽起來像音樂盒／電鋼琴
function softTone(f, t0, d, type, v, att, lp) {
  const o = AC.createOscillator(), g = AC.createGain(), fl = AC.createBiquadFilter();
  o.type = type; o.frequency.setValueAtTime(f, t0);
  fl.type = 'lowpass'; fl.frequency.value = lp || 2400; fl.Q.value = .3;
  att = Math.min(att || .02, d * .5);
  g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(v, t0 + att); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
  o.connect(fl); fl.connect(g); g.connect(ROUTE || SFXG || MG); o.start(t0); o.stop(t0 + d + .05);
}
// 家：8 小節循環 Cmaj7 - Am7 - Fmaj7 - G6 - Cmaj7 - Em7 - Fmaj7 - Gsus（每小節 16 步）
const HOME_CH = [
  { b: 48, p: [60, 64, 67, 71] }, { b: 45, p: [57, 60, 64, 67] },
  { b: 41, p: [57, 60, 64, 65] }, { b: 43, p: [55, 59, 62, 64] },
  { b: 48, p: [60, 64, 67, 71] }, { b: 40, p: [59, 62, 64, 67] },
  { b: 41, p: [57, 60, 64, 65] }, { b: 43, p: [55, 59, 62, 67] }
];
const HOME_L = [
  [76,0,0,0,79,0,0,0,84,0,0,0,83,0,79,0], [81,0,0,0,76,0,0,0,72,0,0,0,76,0,0,0],
  [77,0,0,0,81,0,0,0,84,0,0,0,81,0,77,0], [79,0,0,0,76,0,74,0,72,0,0,0,0,0,0,0],
  [76,0,0,0,79,0,0,0,84,0,0,0,88,0,84,0], [83,0,0,0,79,0,0,0,76,0,0,0,79,0,83,0],
  [81,0,0,0,77,0,0,0,81,0,0,0,84,0,0,0], [83,0,0,0,79,0,0,0,74,0,0,0,79,0,0,0]
];
function homeStep(s2, t0) {
  const bar = Math.floor(s2 / 16) % 8, k = s2 % 16, C = HOME_CH[bar], sd = 60 / SG.home.bpm / 4;
  if (k === 0) { // 暖暖的和弦鋪底 + 低音
    C.p.forEach((n, i) => softTone(mf(n), t0, sd * 16, 'sine', .03 - i * .003, 1.1, 1400));
    softTone(mf(C.b), t0, sd * 8, 'sine', .12, .08, 500);
  }
  if (k === 8) softTone(mf(C.b + 7), t0, sd * 8, 'sine', .08, .08, 500);
  if (k % 2 === 0) { // 輕柔琶音（音樂盒）
    const n = C.p[[0, 1, 2, 3, 2, 1, 2, 1][k / 2]] + 12;
    softTone(mf(n), t0, sd * 5, 'triangle', .032, .01, 2200);
    softTone(mf(n + 12), t0, sd * 2.5, 'sine', .006, .005, 3000);
  }
  const ml = HOME_L[bar][k]; // 搖籃曲般的主旋律
  if (ml) {
    softTone(mf(ml), t0, sd * 6, 'sine', .07, .03, 2600);
    softTone(mf(ml + 12), t0, sd * 3, 'sine', .012, .02, 3200);
  }
  if (k === 12 && bar % 2 === 1) nz(t0, .5, .004, 3500); // 極輕的空氣感
}
function nz(t0, d, v, hp) {
  if (!NBUF) { NBUF = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const a = NBUF.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
  const s2 = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter(); s2.buffer = NBUF; f.type = 'highpass'; f.frequency.value = hp;
  g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); s2.connect(f); f.connect(g); g.connect(ROUTE || SFXG || MG); s2.start(t0); s2.stop(t0 + d + .02);
}
function playStep(n, s2, t0) {
  if (n === 'fin') return finStep(s2, t0);
  if (n === 'rock') return rockStep(s2, t0);
  if (n === 'home') return homeStep(s2, t0);
  if (M2[n]) return M2[n](s2, t0);
  const S2 = SG[n], bar = Math.floor(s2 / 16) % 4, k = s2 % 16, r = S2.r[bar], T = [[0, 3, 7], [0, 4, 7]][S2.q[bar]], sd = 60 / S2.bpm / 4;
  if (n === 'mys') { // 神秘: 低音鋪底 + 稀疏鈴聲 + 心跳
    if (k === 0) { tone(mf(r - 12), t0, sd * 15, 'triangle', .2); tone(mf(r), t0, sd * 15, 'sine', .1); tone(mf(r + 7), t0, sd * 15, 'sine', .06); }
    if (k % 2 === 0) { const i = (s2 * 7 + bar * 3) % 5; tone(mf(r + 24 + T[i % 3] + (i > 2 ? 12 : 0)), t0, sd * 5, 'sine', .07); }
    if (k === 0 || k === 6) tone(70, t0, .25, 'sine', .3, 35);
    if (k === 8 && bar % 2) tone(mf(r + 25), t0, sd * 7, 'sine', .035);
    return;
  }
  if (n === 'title') { // 史詩: 低音鋪底 + 慢速鈴琴 + 戰鼓
    if (k === 0) { tone(mf(r - 12), t0, sd * 15, 'triangle', .22); tone(mf(r), t0, sd * 15, 'sawtooth', .025); tone(mf(r + T[1]), t0, sd * 15, 'sawtooth', .02); }
    if (k % 2 === 0) tone(mf(r + 12 + T[(k >> 1) % 3]), t0, sd * 1.6, 'triangle', .07);
    const tl = S2.L[bar][k]; if (tl) tone(mf(tl), t0, sd * 3.8, 'square', .075);
    if (k === 0 || k === 8) tone(110, t0, .3, 'sine', .55, 35);
    if (k === 12) { nz(t0, .18, .22, 1200); tone(180, t0, .1, 'triangle', .15); }
    if (bar === 3 && k >= 10 && k % 2 === 0) nz(t0, .08, .16, 1800);
    return;
  }
  if (k % 2 === 0) tone(mf(r - 12 + (k % 4 === 2 ? 12 : 0)), t0, sd * 1.8, 'triangle', .22);
  tone(mf(r + 12 + T[[0, 1, 2, 1][k % 4]]), t0, sd * .9, 'square', .045);
  const ln = S2.L ? S2.L[bar][k] : r + 24 + T[[0, 1, 2, 1, 0, 1, 2, 0, 2, 1, 0, 1, 2, 0, 2, 1][k]];
  if (ln) tone(mf(ln), t0, sd * 1.9, 'square', .09);
  const d = S2.d, kick = d === 0 ? k % 4 === 0 : d === 1 ? [0, 4, 8, 10, 12].includes(k) : k % 2 === 0;
  if (kick) tone(150, t0, .12, 'sine', .45, 40);
  if (k === 4 || k === 12 || (d === 2 && bar === 3 && k > 13)) { nz(t0, .1, .22, 1500); tone(190, t0, .07, 'triangle', .15); }
  if (d === 0 ? k % 2 === 0 : true) nz(t0, .03, d === 0 ? .06 : .035, 6000);
}
function schedule() { if (!AC || !MC) return; const sd = 60 / (SG[MC].bpm * (MC === 'hot' && st === 'mini' ? 1 + mi * .03 : 1)) / 4; while (nxt < AC.currentTime + .25) { ROUTE = MUSG; try { playStep(MC, stp, Math.max(nxt, AC.currentTime)); } finally { ROUTE = null; } nxt += sd; stp++; } }
function mus(n) { if (n === MC) return; MC = n; stp = 0; if (AC) nxt = AC.currentTime + .05; }
function musWant() { if (Z3.on && Z3.mus != null && st !== 'lose' && !FIN.on) return Z3.mus === 'none' ? '' : Z3.mus; return (FIN.on && st !== 'lose') ? 'fin' : (st === 'title' || st === 'comic' || st === 'cut') ? 'title' : (MYS || st === 'run') ? 'mys' : (st === 'battle' || st === 'z3' || st === 'end' || st === 'lose') ? (B.at && B.at.k === 4 ? 'ult' : 'battle') : st === 'hub' ? (HUBSONG || 'home') : st === 'tr' ? 'train' : st === 'warp' ? 'mys' : 'hot'; }
function sfx(n) {
  if (!AC || MUTE) return; const t0 = AC.currentTime;
  if (n === 'hit') { tone(220, t0, .08, 'square', .18, 90); nz(t0, .06, .15, 2000); }
  if (n === 'swing') nz(t0, .09, .1, 4000);
  if (n === 'phx') { tone(300, t0, .4, 'sawtooth', .13, 1000); tone(150, t0, .4, 'square', .08, 500); }
  if (n === 'boom') { nz(t0, .4, .3, 300); tone(120, t0, .35, 'sine', .4, 30); }
  if (n === 'good') { tone(660, t0, .1, 'square', .12); tone(990, t0 + .09, .18, 'square', .12); }
  if (n === 'bad') tone(180, t0, .25, 'sawtooth', .13, 90);
  if (n === 'hurt') { tone(260, t0, .22, 'sawtooth', .16, 70); nz(t0, .12, .15, 800); }
  if (n === 'kill') tone(500, t0, .15, 'square', .12, 150);
  if (n === 'pick') [523, 659, 784, 1047].forEach((f, i) => tone(f, t0 + i * .07, .14, 'square', .1));
  if (n === 'tick') tone(1200, t0, .05, 'square', .07);
  if (n === 'tele') { tone(100, t0, .7, 'sine', .22, 1200); nz(t0, .5, .08, 3000); }
  if (n === 'hit2') { tone(330, t0, .09, 'square', .2, 120); tone(700, t0, .06, 'triangle', .12, 240); nz(t0, .08, .18, 2500); }
  if (n === 'hit3') { tone(110, t0, .22, 'sawtooth', .24, 40); tone(520, t0, .14, 'square', .14, 160); nz(t0, .2, .26, 1200); }
  if (n === 'swing3') { nz(t0, .14, .14, 2500); tone(200, t0, .14, 'sawtooth', .1, 600); }
  if (n === 'regen') { tone(880, t0, .07, 'square', .09); tone(1320, t0 + .06, .1, 'square', .09); }
  if (n === 'jump') tone(420, t0, .1, 'square', .1, 820);
}

// ---------- 奇物 ----------
const RELIC = [
  { n: '利息卡', d: '進入每個節點 +5 金幣', node: () => { P.coins += 5; return '+5 金幣'; } },
  { n: '啞鈴', d: '進入每個節點 +3 攻擊', node: () => { P.atk += 3; return '+3 攻擊'; } },
  { n: '烤肉串', d: '最大生命 +5 並回復 5', on: () => { P.mhp += 5; P.hp += 5; } },
  { n: '能量電池', d: '能量上限 +20，進入節點 +10 能量', on: () => { P.men += 20; }, node: () => { P.en = Math.min(P.men, P.en + 10); return '+10 能量'; } },
  { n: '護盾水晶', d: '護盾上限 +8', on: () => { P.dmax += 8; P.def += 8; } },
  { n: '鳳凰羽', d: '火鳳凰傷害 +30%', on: () => { P.pm += .3; } },
  { n: '吸血獠牙', d: '普攻命中回復 1 生命', on: () => { P.ls += 1; } },
  { n: '幸運硬幣', d: '答錯的獎勵損失降為 -50%', on: () => { P.pen = .5; } },
  { n: '黑曜護符', d: '受傷後無敵時間 +0.5 秒', on: () => { P.invT += .5; } },
  { n: '煉金燈', d: '進入每個節點 +3 護盾', node: () => { P.dmax += 3; P.def += 3; return '+3 護盾'; } },
  { n: '鋼盔', d: '護盾上限 +12', on: () => { P.dmax += 12; P.def += 12; } },
  { n: '熱血咖啡', d: '能量每秒多回復 2 點', on: () => { P.er += 2; } },
  { n: '火焰之心', d: '火鳳凰消耗 -10 能量', on: () => { P.cc = Math.max(10, P.cc - 10); } },
  { n: '狂戰士護腕', d: '普攻傷害 +25%', on: () => { P.mm += .25; } },
  { n: '錢袋', d: '立刻獲得 20 金幣', on: () => { P.coins += 20; } },
  { n: '聖水', d: '進入每個節點回復 8 生命', node: () => { P.hp = Math.min(P.mhp, P.hp + 8); return '+8 生命'; } },
  { n: '黃金鎧', d: '每次受到傷害 -2', on: () => { P.dr += 2; } },
  { n: '疾風靴', d: '移動速度 +20%', on: () => { P.spd += .2; } },
  { n: '魔方鏡片', d: '魔王終結技衝能變慢 40%', on: () => { P.sl = Math.min(.8, P.sl + .4); } },
  { n: '連擊手套', d: '普攻命中多回復 2 能量', on: () => { P.ec += 2; } },
  { n: '復活羽毛', d: '死亡時復活一次（回復一半生命）', on: () => { P.rev += 1; } },
  { n: '小錢罐', d: '擊敗小怪 +1 金幣', on: () => { P.ck += 1; } },
  { n: '龍之心', d: '最大生命 +25，立即回復 25', on: () => { P.mhp += 25; P.hp = Math.min(P.mhp, P.hp + 25); } },
  { n: '時之沙漏', d: '移動速度 +35%，能量回復 +2/秒', on: () => { P.spd += .35; P.er += 2; } },
  { n: '赤焰核心', d: '火鳳凰傷害再 +50%', on: () => { P.pm += .5; } },
  { n: '亡者硬幣', d: '擊殺敵人回復 3 生命', on: () => { P.kh = (P.kh || 0) + 3; } },
  { n: '星界護盾', d: '護盾上限 +20，立即補滿新增護盾', on: () => { P.dmax += 20; P.def += 20; } },
  { n: '貪婪寶石', d: '每次進入節點獲得 8 金幣', node: () => { P.coins += 8; return '+8 金幣'; } },
  { n: '戰意徽章', d: '普攻傷害 +40%', on: () => { P.mm += .4; } }
];
function openRelic() {
  st = 'mini'; const pool = RELIC.map((r, i) => i).filter(i => !P.rel.includes(i)).sort(() => random() - .5).slice(0, 3);
  if (!pool.length) { nextNode(); return; }
  M = { kind: 'r', o: pool, ph: 1, pt: 0, sel: -1 }; sfx('pick');
}
function drawRelic() {
  tx('獲得奇物！選擇一個', 384, 100, 44, '#ffd24a');
  M.o.forEach((ri, k) => { const r = RELIC[ri], on = M.ph === 2 && M.sel === k;
    fill(on ? '#2f8f55' : '#2a2550'); rect(74, 150 + k * 92, 620, 80, 12);
    tx(`${k + 1}. ${r.n}`, 100, 178 + k * 92, 28, '#ffd24a', LEFT); tx(r.d, 100, 212 + k * 92, 20, '#fff', LEFT); });
  if (M.ph === 2) tx(`獲得「${RELIC[M.o[M.sel]].n}」`, 384, 424, 24, '#7dff9a');
}

// ---------- 神秘空間 ----------
function initStars() { for (let i = 0; i < 110; i++) STARS.push({ x: Math.random() * W, y: Math.random() * (GY - 2), v: .8 + Math.random() * 4, ph: Math.random() * 6.28, tw: 1 + Math.random() * 2.5, sz: Math.random() < .12 ? 2 : 1 }); }
function mkEye() {
  const hw = 62, hh = 24, cx = 65, cy = 35, TH = [.3, .5, .7, .88], SC = ['#a30e1a', '#7c0914', '#560610', '#38040b', '#1f0308'];
  const top = x => Math.floor(hh * (1 - (x / hw) * (x / hw)));
  eyeG = mkG(130, 70, g => {
    for (let x = -hw; x <= hw; x++) { const tp = top(x);
      for (let y = -tp; y <= tp; y++) { const d = Math.hypot(x / hw, y / hh); let c = SC[TH.filter(v => d > v).length], e = tp - Math.abs(y);
        if (e <= 1) c = '#d82032'; else if (e <= 2) c = '#8a0c1a'; R(g, cx + x, cy + y, 1, 1, c); } }
    for (let i = 0; i < 40; i++) { const a = hs(i * 7.7) * TWO_PI;
      for (let s2 = 0; s2 < 18; s2++) { const rr = .98 - s2 * .032, px = Math.round(Math.cos(a) * rr * hw + Math.sin(s2 * .9 + i) * 1.2), py = Math.round(Math.sin(a) * rr * hh * .95);
        if (Math.abs(py) <= top(px)) R(g, cx + px, cy + py, 1, 1, '#c0182a'); } }
    for (let x = -hw; x <= hw; x++) { const tp = top(x); R(g, cx + x, cy - tp - 3, 1, 1, '#3a0610'); R(g, cx + x, cy - tp - 6, 1, 1, '#1c0309'); R(g, cx + x, cy + tp + 3, 1, 1, '#2a0409');
      if (x % 5 === 0) for (let k = 0; k < 2 + Math.floor(hs(x) * 3); k++) R(g, cx + x, cy - tp - 1 - k, 1, 1, '#0a0102'); }
  });
  irisG = mkG(40, 40, g => { for (let dy = -19; dy <= 19; dy++) for (let dx = -19; dx <= 19; dx++) { const d = Math.hypot(dx, dy); if (d > 19) continue;
    const ai = Math.floor((Math.atan2(dy, dx) + Math.PI) / (TWO_PI / 56)); let c = d > 17 ? '#2a0000' : d > 14 ? '#7a0808' : d > 9 ? '#d01818' : '#ff4a22';
    if (d > 6 && d <= 17 && hs(ai * 3.3) > .62) c = d > 12 ? '#e63a2a' : '#ff8a4a'; if (d < 6) c = '#ff7a3a'; R(g, 20 + dx, 20 + dy, 1, 1, c); } });
}
function drawMystic(rdt) {
  R(null, 0, 0, W, H, '#020004');
  for (let y = 0; y < GY; y += 6) { drawingContext.globalAlpha = y / GY * .6; R(null, 0, y, W, 6, '#1a0a2e'); } drawingContext.globalAlpha = 1;
  for (const [r, a] of [[190, 9], [140, 13], [105, 17]]) { fill(255, 20, 20, a * (.75 + .25 * Math.sin(t * 1.7))); ellipse(W / 2, GY - 18, r, r * .42); }
  mysLayers();
  if (ARENA) drawBH(W / 2, GY - 48, 24 + Math.sin(t * 2) * 1.5, 1); else {
  const bp = t % 7.5, open = bp > 7.1 ? Math.max(.06, Math.abs(1 - 2 * (bp - 7.1) / .4)) : 1;
  const ix = Math.round(constrain((P.x - W / 2) / 9, -11, 11) + Math.sin(t * 3) * .7), iy = Math.round(constrain((P.y - GY + 14) / 10, -2, 2));
  push(); translate(W / 2, GY - 18); scale(1, open);
  image(eyeG, -65, -35); image(irisG, ix - 20, iy - 20);
  for (let dy = -14; dy <= 14; dy++) { const hw = Math.max(1, Math.round(4 * Math.pow(1 - Math.abs(dy) / 15, .6) * (1 + .25 * Math.sin(t * 2)))); R(null, ix - hw, iy + dy, hw * 2, 1, '#050000'); }
  R(null, ix - 8, iy - 9, 3, 3, '#fff6e0'); R(null, ix + 5, iy + 5, 2, 2, '#ffb0a0');
  pop(); }
  for (let i = 0; i < 8; i++) { const x = mod(i * 41 - t * (3 + i % 3 * 2), W + 90) - 45; fill(6, 2, 12, 120 + (i % 3) * 25); ellipse(x, 18 + i * 5.5, 80 + i * 6, 8 + i % 3 * 3); }
  for (const s2 of STARS) { s2.x -= s2.v * rdt; if (s2.x < -2) s2.x += W + 4; const y = s2.y + Math.sin(t * .6 + s2.ph) * 2, br = .45 + .55 * Math.sin(t * s2.tw + s2.ph);
    drawingContext.globalAlpha = Math.max(.1, br); R(null, s2.x, y, s2.sz, s2.sz, '#ffffff');
    if (s2.sz > 1) { drawingContext.globalAlpha = br * .5; R(null, s2.x - 1, y + .5, 4, 1, '#cfd8ff'); R(null, s2.x + .5, y - 1, 1, 4, '#cfd8ff'); } }
  drawingContext.globalAlpha = 1;
  R(null, 0, GY, W, 1, '#6a3fb0'); R(null, 0, GY + 1, W, 2, '#2a1650'); R(null, 0, GY + 3, W, H - GY - 3, '#07040f');
  for (let i = 0; i < 26; i++) { drawingContext.globalAlpha = (.4 + .6 * Math.sin(t * 2 + i)) * .7; R(null, hs(i * 9.1) * W, GY + 4 + Math.floor(hs(i * 3.7) * 14), 1 + Math.floor(hs(i * 5) * 3), 1, '#9a5aff'); }
  drawingContext.globalAlpha = 1; fill(40, 10, 70, 40); ellipse(W / 2 + Math.sin(t * .4) * 20, GY + 3, 220, 8);
}

// ---------- 戰鬥節點: 小怪 / 煙霧小 boss ----------
function mkEn(tp, d) { const b = tp === 'b'; return { tp, x: random(60, 182 + DX), y: b ? GY - 10 : GY, w: b ? 22 : 10, h: b ? 20 : 10, hp: b ? 720 : 95, mhp: b ? 720 : 95, v: b ? 38 : random(18, 31), d: random() < .5 ? -1 : 1, dt: random(.4, 1.5), f: 0, ph: random(TWO_PI), dash: 0, dcd: 3, st: d }; }
function startNB(h) {
  MYS = true; FD = 1; M = null; st = 'nb'; nbT = 0; proj = []; parts = []; Bl = []; P.x = 30; P.y = GY; P.vy = 0; P.sw = -1; P.cast = -1; P.inv = 0; P.face = 1;
  P.en = Math.min(P.men, P.en + 30); burst(P.x, P.y - 10, 50, ['#c58aff', '#ffffff', '#7a3cff'], 80); sfx('tele');
  const n = 5 + floor(random(6)); En = []; for (let i = 0; i < n; i++) En.push(mkEn('m', i * .12)); if (h) En.push(mkEn('b', 1.2));
  BN = h ? '困難戰鬥！' : '普通戰鬥！'; bannerT = 1.6;
}
function phY(p) {
  if (st === 'battle' && (B.x - p.x) * p.dir > 0 && (!RUN.on || B.kind !== 'doc' || B.vis >= .6)) return B.y;
  if (st !== 'nb' && !(RUN.on && En.length)) return p.y;
  let b = null; for (const e of En) if (e.st <= 0 && !p.hit.includes(e) && (e.x - p.x) * p.dir > -6 && (!b || Math.abs(e.x - p.x) < Math.abs(b.x - p.x))) b = e;
  return b ? b.y - b.h / 2 : p.y;
}
function strikeNB() {
  const d = Math.round(P.atk * (1 + (P.weaponPct || 0)) * P.mm * [1.3, 2.1, 3.4][P.cb]); let n = 0;
  for (const e of En) { if (e.st > 0) continue; const dx = (e.x - P.x) * P.face;
    if (dx > -6 && dx < 36 + e.w / 2 && Math.abs((e.y - e.h / 2) - (P.y - 12)) < e.h / 2 + 13) { e.hp -= d; e.f = .12; e.x += P.face * (P.cb === 2 ? 7 : 3); n++;
      pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: d + '', cr: P.cb === 2 }); burst(e.x, e.y - e.h / 2, 10, P.cb === 1 ? ['#a24bff', '#e0b0ff'] : ['#ffffff', '#bfe3ff', '#ffe36a'], 55); } }
  // 博士是第二章獨立 Boss，不在 En 陣列中；加入近戰碰撞判定。
  if (RUN.on && B.kind === 'doc' && st === 'battle') {
    const dx = (B.x - P.x) * P.face;
    if (dx > -8 && dx < 38 && Math.abs(B.y - (P.y - 12)) < 34 && B.vis > .2) {
      hurtDoctor(d, B.x - P.face * 12, P.y - 14, false); n++;
    }
  }
  if (n) { hst = .05; sh = 1.5; meleeFx(P.x + P.face * 14, P.y - 14); P.hp = Math.min(P.mhp, P.hp + P.ls); }
}
function phHit(p, e, d) { p.hit.push(e); e.hp -= d; if (P.burnDmg > 0) { e.burn = Math.max(e.burn || 0, 3); e.burnTick = 0; } e.f = .15; e.x += p.dir * 5; hst = .06; sh = 3; sfx('boom'); pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: d + '' }); burst(e.x, e.y - e.h / 2, 40, ['#ff3b1f', '#ff9a1f', '#ffe36a', '#ffffff'], 80); }
function aoe(x, y) {
  const d = Math.round(P.atk * 4 * P.pm); hst = .1; sh = 4; sfx('boom'); burst(x, y, 90, ['#ff3b1f', '#ff9a1f', '#ffe36a', '#ffffff'], 90);
  for (const e of En) if (e.st <= 0 && Math.hypot(e.x - x, e.y - e.h / 2 - y) < 28) { e.hp -= d; e.f = .15; pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: d + '' }); }
}
function updEnemies(dt) {
  for (let i = En.length - 1; i >= 0; i--) { const e = En[i];
    if (e.st > 0) { e.st -= dt; if (e.st <= 0) burst(e.x, e.y - 6, 18, ['#c58aff', '#7a3cff', '#ffffff'], 50); continue; }
    e.f = Math.max(0, e.f - dt); e.ph += dt * 6; e.dt -= dt; if (e.burn > 0) { e.burn -= dt; e.burnTick = (e.burnTick || 0) + dt; if (e.burnTick >= .5) { e.burnTick = 0; e.hp -= P.burnDmg; pops.push({ x:e.x, y:e.y-e.h-5, t:0, s:'灼燒 '+P.burnDmg, c:'#ff9a1f' }); } }
    if (e.dt <= 0) { e.dt = random(.8, 2.2); e.d = random() < .65 ? (Math.sign(P.x - e.x) || 1) : (random() < .5 ? -1 : 1); }
    let sp = e.v;
    if (e.tp === 'b') { e.dcd -= dt; if (e.dcd <= 0) { e.dcd = random(3, 4.5); e.dash = .5; e.d = Math.sign(P.x - e.x) || 1; } if (e.dash > 0) { e.dash -= dt; sp = 110; } e.y = GY - 10 + Math.sin(e.ph * .5) * 8;
      if (dt > 0) for (let k = 0; k < 2; k++) parts.push({ x: e.x + random(-13, 13), y: e.y - e.h / 2 + random(-11, 11), vx: random(-12, 12), vy: random(-28, -8), l: .9, m: .9, c: random(['#1c1030', '#2e1a50', '#0a0612', '#5a3a9a']), s: random() < .4 ? 3 : 2, g: 0 }); }
    if (e.tp === 's' || e.tp === 'X') sp = enAI(e, dt, sp);
    e.x += e.d * sp * dt;
    const emin = RUN.on ? RUN.lo + 4 : 8, emax = RUN.on ? RUN.hi - 4 : 184 + DX;
    if (e.x < emin) { e.x = emin; e.d = 1; } if (e.x > emax) { e.x = emax; e.d = -1; }
    if (P.inv <= 0 && Math.abs(e.x - P.x) < e.w / 2 + 3 && Math.abs((e.y - e.h / 2) - (P.y - 10)) < e.h / 2 + 9) hitPlayer(enDmg(e));
    if (e.tp === 'X') e.hp = e.mhp;
    if (e.tp === 'z' && e.hp <= 0) splitBlob(e);
    if (e.hp <= 0) { const b = e.tp === 'b'; burst(e.x, e.y - e.h / 2, b ? 100 : 24, b ? ['#1c1030', '#5a3a9a', '#c58aff', '#0a0612'] : ['#7a3cff', '#c58aff', '#ff3a3a'], b ? 100 : 60); sfx('kill'); shatter(e.x, e.y - e.h / 2, e.w, e.h, b ? ['#1c1030', '#5a3a9a', '#c58aff', '#2e1a50'] : ['#7a3cff', '#c58aff', '#ff3a3a', '#2a1040']); P.coins += P.ck; P.hp = Math.min(P.mhp, P.hp + (P.kh || 0)); if (b) { sh = 5; hst = .12; } En.splice(i, 1); }
  }
  if (st === 'nb' && !En.length) { nbT += dt; if (nbT > 1.4) openRelic(); }
}
function drawEnemies() {
  for (const e of En) { if (e.st > 0) continue; enDrawFx(e);
    if (e.tp === 'X') continue;
    const bw = e.tp === 'b' ? 28 : e.tp === 'g' ? 18 : e.tp === 'z' ? 6 + (3 - (e.gen || 0)) * 3 : 12, by = e.tp === 'b' ? e.y - e.h - 8 : e.tp === 'z' ? e.y - e.h - 5 : e.y - (e.tp === 'g' ? 26 : e.tp === 's' ? 25 : 16), x = Math.floor(e.x - bw / 2);
    R(null, x - 1, by - 1, bw + 2, 4, '#0a0610'); R(null, x, by, bw, 2, '#3a1020'); R(null, x, by, Math.max(0, bw * e.hp / e.mhp), 2, '#e8445a'); R(null, x, by, Math.max(0, bw * e.hp / e.mhp), 1, '#ff8a98'); }
}
function drawImp(e) {
  const x = Math.floor(e.x), y = Math.floor(e.y), bob = Math.round(Math.sin(e.ph)), f = e.f > 0, a = f ? '#ffffff' : '#2a1346', b = f ? '#ffffff' : '#4a2380', c = f ? '#ffffff' : '#120820', d = e.d;
  R(null, x - 5, y - 8 + bob, 10, 7, a); R(null, x - 4, y - 9 + bob, 8, 1, a); R(null, x - 6, y - 6 + bob, 1, 4, a); R(null, x + 5, y - 6 + bob, 1, 4, a);
  R(null, x - 5, y - 8 + bob, 4, 2, b); R(null, x - 5, y - 4 + bob, 10, 2, c);
  R(null, x - 5, y - 11 + bob, 1, 3, c); R(null, x - 4, y - 12 + bob, 1, 2, c); R(null, x + 4, y - 11 + bob, 1, 3, c); R(null, x + 3, y - 12 + bob, 1, 2, c);
  drawingContext.globalAlpha = .35; R(null, x - 5 + d, y - 8 + bob, 10, 4, '#ff3a3a'); drawingContext.globalAlpha = 1;
  R(null, x - 3 + d, y - 7 + bob, 2, 2, '#ff3a3a'); R(null, x + 1 + d, y - 7 + bob, 2, 2, '#ff3a3a'); R(null, x - 3 + d, y - 7 + bob, 1, 1, '#ffd0d0'); R(null, x + 1 + d, y - 7 + bob, 1, 1, '#ffd0d0');
  for (let k = 0; k < 4; k++) R(null, x - 3 + k * 2, y - 4 + bob, 1, 1, '#d8c8f0');
  const w = Math.floor(e.ph) % 2; R(null, x - 4, y - 1, 2, 1 + w, c); R(null, x + 2, y - 1, 2, 2 - w, c);
}
function drawSmoke(e) {
  const cx = e.x, cy = e.y - e.h / 2;
  for (let i = 0; i < 20; i++) { const a = e.ph * (.5 + hs(i) * .7) + i * 1.9, r = 3 + hs(i * 3) * 9, s2 = 5 + Math.floor(hs(i * 5) * 8);
    drawingContext.globalAlpha = .7; R(null, cx + Math.cos(a) * r * 1.4 - s2 / 2, cy + Math.sin(a * 1.3) * r - s2 / 2, s2, s2, i % 3 ? '#07040d' : '#170a28'); }
  drawingContext.globalAlpha = 1; R(null, cx - 6, cy - 6, 12, 12, '#020104');
  if (e.f > 0) { drawingContext.globalAlpha = .55; R(null, cx - 11, cy - 11, 22, 22, '#c58aff'); drawingContext.globalAlpha = 1; }
}

// ---------- 事件結算 / 緊張氛圍 ----------
function evPick(o) {
  if (o.c) P.coins -= o.c; const rl = random(); let c = 0, out = o.r[o.r.length - 1]; for (const z of o.r) { c += z.p; if (rl < c) { out = z; break; } }
  M.res = out.t; M.sum = applyEff(out.e); M.ph = 2; M.pt = 0; sfx(out.e && out.e.hp < 0 ? 'hurt' : 'pick');
}
function evTimeout() { const ok = M.ev.o.filter(o => !o.c || P.coins >= o.c); evPick(random(ok)); M.res = '時間到！命運替你選擇… ' + M.res; }
function tcol() { const r = 1 - M.t / M.T; return r > .5 ? '#46d17a' : r > .25 ? '#ffd24a' : '#ff3a3a'; }
function drawMini() { // 混亂與緊張: 畫面抖動、碎片飄落、時間不足時紅光閃爍
  const tl = M.ph === 1 && M.T ? 1 - M.t / M.T : 1, tn = Math.pow(1 - tl, 2);
  push(); translate(random(-3, 3) * tn, random(-3, 3) * tn);
  drawMini0();
  for (let i = 0; i < 26; i++) { drawingContext.globalAlpha = .12 + .1 * hs(i * 9.3); fill(i % 3 ? '#ff4a6a' : '#9a5aff'); rect(hs(i * 3.1) * 768, mod(hs(i * 7.7) * 452 + t * (50 + hs(i) * 190), 452) - 10, 3 + hs(i * 2) * 5, 3 + hs(i * 5) * 12); }
  drawingContext.globalAlpha = 1; pop();
  if (tl < .35) { drawingContext.globalAlpha = (.35 - tl) * (.6 + .4 * Math.sin(t * 14)); fill('#d01028'); rect(0, 0, 768, 30); rect(0, 402, 768, 30); rect(0, 0, 30, 432); rect(738, 0, 30, 432); drawingContext.globalAlpha = 1; }
}
function titleFx() { // 開幕: 黑幕漸亮 + 閃電
  if (st !== 'title' || TS === 'gate') return;
  const a = Math.max(0, 1 - (TT - .6) / 2.6); if (a > 0) { fill(0, 0, 0, a * 255); rect(0, 0, width, height); }
  if ((TT > 2.35 && TT < 2.5) || (TT > 2.62 && TT < 2.68)) { fill(255, 240, 255, 190); rect(0, 0, width, height); }
}
function titleKey() {
  if (TS === 'open' && TT >= 5.2) TS = 'menu';
  if (TS === 'gate') { TS = 'open'; TT = 0; return; }
  if (TS === 'open') { TT = Math.max(TT, 5.6); return; }
  if (TS === 'intro') { if (keyCode === ENTER || keyCode === ESCAPE || keyCode === BACKSPACE || key === ' ') TS = 'menu'; return; }
  if (key === 'w' || key === 'W' || key === 's' || key === 'S' || keyCode === UP_ARROW || keyCode === DOWN_ARROW) { TSel = 1 - TSel; sfx('tick'); }
  if (keyCode === ENTER || key === ' ') { sfx('pick'); if (TSel === 0) { st = 'mini'; mi = 0; startNode(); } else TS = 'intro'; }
}

// ---------- 彈幕 ----------
const angD = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
function fire(a, sp, tr) { Bl.push({ x: B.x, y: B.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, tr }); }
function ring(n, off, sp, tr, gap) { // gap: 朝玩家附近留一道缺口(越難越小)
  const aim = Math.atan2(P.y - 9 - B.y, P.x - B.x) + random(-.7, .7);
  for (let i = 0; i < n; i++) { const a = off + i * TWO_PI / n; if (gap && angD(a, aim) < gap) continue; fire(a, sp, tr); }
}
function atkStep(dt) {
  const a = B.at, k = a.k, aim = Math.atan2(P.y - 9 - B.y, P.x - B.x); a.t += dt; a.a += dt; a.b += dt;
  if (k === 0 && a.a >= 1.1) { a.a = 0; ring(12, a.n++ % 2 ? .26 : 0, 36, 0, .5); }                       // 簡單: 慢速環形
  if (k === 1 && a.a >= .09) { a.a = 0; a.g += .33; for (let i = 0; i < 3; i++) fire(a.g + i * TWO_PI / 3, 44, 1); } // 普通: 三臂螺旋
  if (k === 2) { if (a.a >= 1) { a.a = 0; ring(20, a.n++ * .16, 42, 2, .3); } if (a.b >= .55) { a.b = 0; for (let i = -2; i <= 2; i++) fire(aim + i * .2, 62, 2); } } // 困難: 環形+瞄準扇形
  if (k === 3) { if (a.a >= .08) { a.a = 0; a.g += .31; fire(a.g, 50, 3); fire(Math.PI - a.g, 50, 3); } if (a.b >= .85) { a.b = 0; ring(26, random(TWO_PI), 48, 3, .14); } } // 超級難: 雙向反轉螺旋+密環
  if (k === 4) { const ph = Math.floor(a.t / 3), arms = ph === 2 ? 5 : 3;                                  // 終結技: 三階段
    if (a.a >= .06) { a.a = 0; a.g += ph === 1 ? .2 : .27; for (let i = 0; i < arms; i++) fire(a.g + i * TWO_PI / arms, ph === 2 ? 46 : 55, 4); }
    if (a.b >= (ph === 1 ? .5 : .7)) { a.b = 0; ring(ph === 1 ? 36 : 30, random(TWO_PI), 42 + ph * 6, 4, .1); if (ph === 1) for (let i = -3; i <= 3; i++) fire(aim + i * .16, 70, 4); } }
  if (a.t >= [4, 4.5, 5, 6, 9][k]) { B.at = null; B.cd = [1.4, 1.2, 1, .9, 2][k]; }
}
function updBoss(dt) {
  if (B.burn > 0) { B.burn -= dt; B.burnTick = (B.burnTick || 0) + dt; if (B.burnTick >= .5) { B.burnTick = 0; B.hp = Math.max(0, B.hp - P.burnDmg); pops.push({x:B.x,y:B.y-20,t:0,s:'灼燒 '+P.burnDmg,c:'#ff9a1f'}); } }
  const phase2 = B.hp <= B.mhp * .5;
  phaseWatch(B, '魔方的光芒開始不穩定……');
  if (phase2 && B.phase !== 2) { B.phase = 2; B.ds = 0; B.combo = false; B.form = 'sword'; B.formT = 1.5; B.dashCd = .8; BN = '魔王第二階段：魔方解體！'; bannerT = 2; phaseFx(); sh = 6; burst(B.x, B.y, 70, ['#c58aff','#ff4a6a','#ffffff'], 90); }
  if (B.phase === 2) {
    B.formT -= dt; B.dashCd -= dt; B.touchCd = Math.max(0, B.touchCd - dt);
    if (B.formT <= 0 && !B.ds) { B.form = B.form === 'sword' ? 'shield' : 'sword'; B.formT = B.form === 'shield' ? 2.8 : 2.0; BN = B.form === 'shield' ? '魔王化為盾牌：攻擊被削弱！' : '魔王化為巨劍：衝撞！'; bannerT = 1; }
    if (B.form === 'sword' || B.ds) {
      if (!B.ds && B.dashCd <= 0) { B.ds = 1; B.wt = .65; B.combo = false; B.dir = Math.sign(P.x - B.x) || -1; sfx('tele'); }
      if (B.ds === 1) { // 蓄力預警（顫抖 + 壓低到地面）
        B.wt -= dt; B.x += random(-.5, .5); B.y += (GY - 14 - B.y) * Math.min(1, dt * 8);
        if (B.wt <= 0) { B.ds = 2; sh = 3; sfx('boom'); }
      } else if (B.ds === 2) { // 全場衝刺（可穿過玩家，跳起可閃）
        B.x += B.dir * 250 * dt; B.y += (GY - 14 - B.y) * Math.min(1, dt * 12);
        for (let k = 0; k < 3; k++) parts.push({ x: B.x - B.dir * random(0, 14), y: B.y + random(-14, 16), vx: -B.dir * random(10, 40), vy: random(-12, 12), l: .4, m: .4, c: random(['#a24bff', '#e0b0ff', '#ff4a6a']), s: random() < .4 ? 2 : 1, g: 0 });
        if (B.touchCd <= 0 && P.inv <= 0 && (P.x - B.x) * B.dir > -14 && (P.x - B.x) * B.dir < 40 && P.y > B.y - 4) {
          B.touchCd = .6; hitPlayer(38); P.x = constrain(P.x + B.dir * 16, 5, 128 + DX);
        }
        if ((B.dir > 0 && B.x >= 182 + DX) || (B.dir < 0 && B.x <= 8)) {
          B.x = constrain(B.x, 8, 182 + DX); sh = 4; sfx('boom'); burst(B.x, B.y + 10, 30, ['#c58aff', '#ffffff', '#ff4a6a'], 80);
          if (!B.combo && random() < .6) { B.combo = true; B.ds = 1; B.wt = .3; B.dir = -B.dir; } // 連擊：反向再衝
          else { B.combo = false; B.ds = 3; B.dashCd = 1.8; }
        }
      } else if (B.ds === 3) { // 回位
        B.x += (158 + DX - B.x) * Math.min(1, dt * 2.5); B.y += (GY - 20 - B.y) * Math.min(1, dt * 4);
        if (Math.abs(B.x - (158 + DX)) < 5) B.ds = 0;
      } else { // 平常：緩慢逼近 + 接觸傷害
        B.x += Math.sign(P.x - B.x) * 13 * dt; B.x = constrain(B.x, Math.min(178 + DX, P.x + 12), 178 + DX); B.y += (GY - 20 - B.y) * Math.min(1, dt * 4);
        if (B.touchCd <= 0 && P.inv <= 0 && Math.abs(B.x - P.x) < 13) { B.touchCd = 1.1; hitPlayer(32); P.x = constrain(P.x + (P.x < B.x ? -1 : 1) * 15, 5, 184 + DX); }
      }
    } else { B.x += (158 + DX - B.x) * Math.min(1, dt * .8); B.y += (GY - 20 - B.y) * Math.min(1, dt * 4); }
  }
  if (!(B.at && B.at.k === 4)) B.ch = Math.min(100, B.ch + dt * (1 - P.sl));
  if (!B.at) {
    B.cd -= dt;
    if (B.ch >= 100) { B.at = { k: 4, t: 0, a: 0, b: 0, n: 0, g: 0 }; B.ch = 0; BN = '終結技！'; bannerT = 1.4; sh = 4; }
    else if (B.cd <= 0) { const tr = Math.min(3, Math.floor((1 - B.hp / B.mhp) * 4)); let k = random() < .5 ? tr : Math.max(0, tr - 1); if (B.phase === 2 && k !== 0) k = 0; B.at = { k, t: 0, a: 0, b: 0, n: 0, g: random(TWO_PI) }; }
  } else atkStep(dt);
  for (let i = Bl.length - 1; i >= 0; i--) { const b = Bl[i]; b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.x < -6 || b.x > W + 6 || b.y < -6 || b.y > GY + 3) { Bl.splice(i, 1); continue; }
    if (P.inv <= 0 && Math.abs(b.x - P.x) < 3.5 && Math.abs(b.y - (P.y - 15)) < 13) { hitPlayer(BD[b.tr]); Bl.splice(i, 1); } }
}

function hitPlayer(d) {
  d = Math.max(1, d - P.dr);
  P.inv = P.invT; P.wf = .12; sfx('hurt'); P.nh = 0; const ab = Math.min(P.def, d); P.def -= ab; P.hp -= d - ab; // 先抵銷護盾, 再扣血
  B.ch = Math.min(100, B.ch + 3); sh = 2; hst = .05; burst(P.x, P.y - 9 + (P.zo || 0), 16, ['#ff6a6a', '#ffffff'], 60);
  pops.push({ x: P.x, y: P.y - 26 + (P.zo || 0), t: 0, s: '-' + d, c: '#ff8080' });
  if (P.hp <= 0) { if (P.rev > 0) { P.rev--; P.hp = Math.ceil(P.mhp / 2); P.inv = 2.5; burst(P.x, P.y - 9, 40, ['#9fffb0', '#ffffff'], 80); pops.push({ x: P.x, y: P.y - 26, t: 0, s: '復活！', c: '#9fffb0' }); sfx('pick'); } else { P.hp = 0; st = 'lose'; endT = 0; } }
}
function drawBullets() {
  for (const b of Bl) { const c = BC[b.tr], x = Math.floor(b.x), y = Math.floor(b.y);
    drawingContext.globalAlpha = .28; R(null, x - 3, y - 3, 6, 6, c[0]); drawingContext.globalAlpha = 1;
    R(null, x - 2, y - 1, 5, 3, c[0]); R(null, x - 1, y - 2, 3, 5, c[0]); R(null, x - 1, y - 1, 2, 2, c[1]); }
}

// ---------- 節點: 答題 / 事件 ----------
function applyEff(e) {
  const LB = { hp: '生命', mhp: '生命上限', atk: '攻擊', dmax: '護盾', men: '能量上限', en: '能量', coins: '金幣' }, out = [];
  for (const k in e) { const v = e[k];
    if (k === 'hp') P.hp = constrain(P.hp + v, 1, P.mhp);
    if (k === 'mhp') { P.mhp += v; P.hp += v; }
    if (k === 'atk') P.atk += v;
    if (k === 'dmax') { P.dmax += v; P.def += v; }
    if (k === 'men') { P.men += v; P.en = Math.min(P.men, P.en + v); }
    if (k === 'en') P.en = constrain(P.en + v, 0, P.men);
    if (k === 'coins') P.coins = Math.max(0, P.coins + v);
    out.push(`${LB[k]} ${v > 0 ? '+' : ''}${v}`); }
  return out.join('   ') || '沒有變化';
}
function relicNode() { const m = []; for (const i of P.rel) { const r = RELIC[i]; if (r.node) m.push(r.n + ' ' + r.node()); } RLmsg = m.join('   '); RLt = m.length ? 3 : 0; }
function drawRL() { if (RLt > 0 && RLmsg) tx(RLmsg, 384, 92, 20, '#9fe8ff'); }
function startNode(nodeOverride) {
  // 第二章節點由 LAB_BEATS 明確傳入，不可再讀取第一章的全域索引 mi。
  const n = nodeOverride || NODES[mi];
  if (!n) { console.warn('[節點] 找不到節點資料，返回目前關卡'); nextNode(); return; }
  relicNode();
  if (n.t === 'A') startQuiz(n.i);
  else if (n.t === 'E') M = { kind: 'e', ev: evs[evi++ % evs.length], ph: 1, pt: 0, t: 0, T: 6.2 };
  else if (n.t === 'S') { M = { kind: 'shop', ph: 1, pt: 0, bought: [], stock: [0,1,2,3,4,5], msg: '', mt: 0 }; BN = '終戰補給商店'; bannerT = 1.4; }
  else if (n.t === 'C') M = { kind: 'camp', ph: 1, pt: 0, t: 0, T: 9 };
  else startNB(n.h);
}
function nextNode() {
  const wasMys = MYS;
  if (MYS) { MYS = false; FD = 1; P.x = 30; P.y = GY; P.vy = 0; P.sw = -1; P.cast = -1; proj = []; parts = []; En = []; }
  // 第二章的節點結束後，回到實驗室地圖繼續前進；不再推進第一章 NODES/mi。
  if (RUN.on) {
    M = null; st = 'run'; RUN.lock = false; RUN.bossLock = false;
    RUN.go = 1; RUN.goX = P.x; runBounds();
    return;
  }
  if (TRN.on) { trainNodeDone(wasMys); return; }   // 第一章：節點完成 → 回到車廂，走向下一節
  mi++;
  if (mi >= NODES.length) { st = 'battle'; BN = '自由戰鬥！'; bannerT = 1.6; M = null; B.cd = 2; }
  else startNode();
}
function drawQuiz() {
  const sub = SUBJ[M.s];
  if (M.ph === 0) { tx(`${sub}題`, 384, 210, 56, '#ffd24a'); tx(`答對才能拿滿獎勵（答錯 -${Math.round((1 - P.pen) * 100)}%）`, 384, 280, 24, '#cfc8ff'); return; }
  txw(`【${sub}】${M.q}`, 384, 130, 700, 30, '#ffd24a', 3, 84);
  for (let k = 0; k < 4; k++) { const x = 50 + (k % 2) * 336, y = 200 + floor(k / 2) * 96, ch = M.ph === 2, good = M.o[k] === M.ans;
    fill(ch ? (good ? '#2f8f55' : k === M.sel ? '#a8324a' : '#2a2550') : '#2a2550'); rect(x, y, 320, 78, 12);
    txw(`${k + 1}. ${M.o[k]}`, x + 160, y + 39, 296, 26, '#fff', 3, 70); }
  if (M.ph === 2) tx(M.ok ? '答對了！獎勵全額' : `答錯…獎勵 -${Math.round((1 - P.pen) * 100)}%`, 384, 400, 28, M.ok ? '#7dff9a' : '#ff8a8a');
  else { fill('#2a2550'); rect(84, 408, 600, 10); fill(tcol()); rect(84, 408, 600 * (1 - M.t / M.T), 12); }
  if (M.ph === 2 && M.exp) { fill(12, 8, 32, 235); rect(40, 186, 688, 196, 14); tx('正解：' + M.ans, 384, 212, 24, '#7dff9a'); txw('解析：' + M.exp, 384, 292, 640, 24, '#fff', 5, 140); tx('按任意鍵繼續', 384, 366, 14, '#8a84b8'); }
}
function drawEvent() {
  const e = M.ev; tx(`事件：${e.n}`, 384, 100, 44, '#ffd24a'); tx(`金幣 ${P.coins}`, 740, 34, 18, '#ffd24a', RIGHT);
  if (M.ph === 1) { tx(e.d, 384, 150, 22, '#cfc8ff');
    e.o.forEach((o, k) => { const ok = !o.c || P.coins >= o.c; fill(ok ? '#2a2550' : '#1a1636'); rect(74, 200 + k * 70, 620, 56, 12); tx(`${k + 1}. ${o.l}`, 384, 228 + k * 70, 24, ok ? '#fff' : '#6a6590'); }); }
  else { tx(M.res, 384, 200, 34, '#fff'); tx(M.sum, 384, 270, 30, '#7dff9a'); }
  if (M.ph === 1) { fill('#2a2550'); rect(84, 408, 600, 12); fill(tcol()); rect(84, 408, 600 * (1 - M.t / M.T), 12); }
}

// ---------- 最終商店 ----------
const SHOP = [
  { n:'烈焰雙刃', d:'普通攻擊傷害 +10%', c:18, type:0 },
  { n:'鳳凰核心', d:'火鳳凰額外傷害 +35，命中附加燃燒', c:28, type:1 },
  { n:'龍鱗重甲', d:'護盾上限 +30，受到傷害 -3', c:24, type:2 },
  { n:'生命藥水', d:'恢復 45 生命，生命上限 +10', c:16, type:3 },
  { n:'能量藥水', d:'能量上限 +25，立即恢復 50 能量', c:15, type:4 },
  { n:'古代奇物', d:'隨機獲得一件尚未持有的奇物', c:32, type:5 }
];
function buyShop(k) {
  const it = SHOP[k]; if (!it || M.bought.includes(k) || P.coins < it.c) return;
  P.coins -= it.c; M.bought.push(k);
  if (it.type === 0) P.weaponPct += .10;
  if (it.type === 1) { P.fireDmg += 35; P.burnDmg += 8; }
  if (it.type === 2) { P.dmax += 30; P.def += 30; P.dr += 3; P.equip.push('龍鱗重甲'); }
  if (it.type === 3) { P.mhp += 10; P.hp = Math.min(P.mhp, P.hp + 45); }
  if (it.type === 4) { P.men += 25; P.en = Math.min(P.men, P.en + 50); }
  if (it.type === 5) { const pool = RELIC.map((r,i)=>i).filter(i=>!P.rel.includes(i)); if (pool.length) { const id = random(pool); P.rel.push(id); if (RELIC[id].on) RELIC[id].on(); } else { P.atk += 3; } }
  sfx('pick'); M.msg = '購買成功：' + it.n; M.mt = 1.4;
}
function drawShop() {
  tx('終戰補給商店',384,72,48,'#ffd24a'); tx('魔王就在前方。購買即裝備；每項限購一次。',384,112,22,'#d8c8ff');
  tx('持有金幣：'+P.coins,690,42,20,'#ffd24a',RIGHT);
  for (let k=0;k<SHOP.length;k++) { const it=SHOP[k], x=36+(k%2)*354, y=145+Math.floor(k/2)*82, bought=M.bought.includes(k), afford=P.coins>=it.c;
    fill(bought?'#173d36':afford?'#29234b':'#171426'); rect(x,y,336,70,9); fill(bought?'#7dff9a':afford?'#ffd24a':'#756d86'); rect(x,y,5,70);
    tx(`${k+1}. ${it.n}${bought?'（已購買）':''}`,x+168,y+20,22,bought?'#7dff9a':'#fff');
    tx(it.d,x+168,y+43,15,'#cfc8ff'); tx(bought?'完成':`價格 ${it.c}`,x+300,y+58,13,afford?'#ffd24a':'#ff7777',RIGHT);
  }
  if (M.mt > 0) tx(M.msg, 384, 388, 18, '#7dff9a');
  tx('按 1–6 或點擊購買　按 0 / Enter 或點此處離開並挑戰魔王',384,408,18,'#ffffff');
}

// ---------- 小遊戲 ----------
function startMini(i) {
  const s = SP[i]; M = { i, ph: 0, pt: 0, t: 0, s, sc: 0, bad: 0, fl: 0, T: [2.5, 3.7, 4.1, 5.2, 4.8][i] / Math.pow(s, .7) };
  if (i === 0) M.need = 20;
  if (i === 1) { M.q = Array.from({ length: 6 }, () => floor(random(4))); M.k = 0; }
  if (i === 2) { M.zn = random(.25, .75); M.zw = .24 - .02 * i; M.n = 0; M.hits = 0; }
  if (i === 3) { M.k = 0; M.ok = 0; newQ(); }
  if (i === 4) { M.x = .5; M.it = []; M.sp = 0; }
  mvStart();
}
function newQ() {
  const a = floor(random(2, 10)), b = floor(random(2, 10)), m = random() < .5, ans = m ? a + b : a * b;
  M.o = [ans, ans + floor(random(1, 4)), ans - floor(random(1, 4))].sort(() => random() - .5); M.ans = ans; M.txt = `${a} ${m ? '+' : '×'} ${b} = ?`;
}
function endMini() {
  const i = M.i, f = qOk ? 1 : P.pen, r = x => Math.round(x * f); let v; // 答錯: 獎勵 -75% (四捨五入)
  if (i === 0) { v = r(1 + Math.round(3 * Math.min(1, M.sc / M.need))); P.atk += v; M.rt = `攻擊力 +${v}`; }
  if (i === 1) { v = r(3 * (1 + floor(M.k / 2))); P.dmax += v; P.def += v; M.rt = `防禦護盾 +${v}`; }
  if (i === 2) { v = r(5 * M.hits); P.men += v; P.en = Math.min(P.men, P.en + r(15 * M.hits)); M.rt = `能量上限 +${v}`; }
  if (i === 3) { v = r(8 * M.ok); P.mhp += v; P.hp = Math.min(P.mhp, P.hp + v); M.rt = `生命上限 +${v}`; }
  if (i === 4) { v = r(M.sc); P.coins += v; M.rt = `金幣 +${v}`; }
  if (!qOk) M.rt += `（答錯 -${Math.round((1 - P.pen) * 100)}%）`;
  M.ph = 2; M.pt = 0;
}
function miniKey() {
  if (M.kind === 'r') { const k = '123'.indexOf(key); if (key.length === 1 && k >= 0 && k < M.o.length) { const r = RELIC[M.o[k]]; P.rel.push(M.o[k]); if (r.on) r.on(); M.sel = k; M.ph = 2; M.pt = 0; sfx('pick'); } return; }
  if (M.kind === 'q') { const k = '1234'.indexOf(key); if (key.length === 1 && k >= 0) { M.sel = k; M.ok = M.o[k] === M.ans; qOk = M.ok; reviewLog(); sfx(M.ok ? 'good' : 'bad'); M.ph = 2; M.pt = 0; } return; }
  if (M.kind === 'e') { const k = '123'.indexOf(key), o = key.length === 1 && k >= 0 && M.ev.o[k]; if (!o || (o.c && P.coins < o.c)) return; evPick(o); return; }
  if (M.kind === 'camp') { campPick(key.length === 1 ? '12'.indexOf(key) : -1); return; }
   if (M.kind === 'shop') { if (key === '0' || keyCode === ENTER) { nextNode(); return; } const k = '123456'.indexOf(key); if (k >= 0) buyShop(k); return; }
  if (M.mv) { if (M.mv.key) M.mv.key(M); return; }
  const i = M.i, A = [UP_ARROW, DOWN_ARROW, LEFT_ARROW, RIGHT_ARROW];
  if (i === 0 && key === ' ') M.sc++;
  if (i === 1) { const wk = key.length === 1 ? { w: 0, s: 1, a: 2, d: 3 }[key.toLowerCase()] : undefined, ak = A.indexOf(keyCode), dir = ak >= 0 ? ak : wk === undefined ? -1 : wk;   // 方向鍵 或 W上 S下 A左 D右
    if (dir >= 0) { if (dir === M.q[M.k]) { M.k++; if (M.k >= 6) endMini(); } else { M.bad = .25; M.t += .4; } } }
  if (i === 2 && key === ' ') { const c = Math.abs((M.t * 1.2 * M.s) % 2 - 1), ok = Math.abs(c - M.zn) < M.zw / 2;
    M.n++; if (ok) M.hits++; (M.res = M.res || []).push(ok); M.fl = .25; M.fc = ok; M.zn = random(.2, .8); if (M.n >= 3) endMini(); }
  if (i === 3 && '123'.includes(key)) { if (M.o[+key - 1] === M.ans) M.ok++; M.k++; if (M.k >= 3) endMini(); else newQ(); }
}
function updMini(dt) {
  if (M.ph === 1 && M.T && 1 - M.t / M.T < .3) { M.tk = (M.tk || 0) + dt; if (M.tk > .4) { M.tk = 0; sfx('tick'); } }
  if (M.kind === 'q') { M.pt += dt; if (M.ph === 0 && M.pt > .5) { M.ph = 1; M.pt = 0; } else if (M.ph === 1) { M.t += dt; if (M.t >= M.T) { qOk = false; M.ok = false; reviewLog(); M.ph = 2; M.pt = 0; } } else if (M.ph === 2 && M.pt > (M.exp ? 14 : .9)) startMini(M.i); return; }
  if (M.kind === 'e') { if (M.ph === 1) { M.t += dt; if (M.t >= M.T) evTimeout(); } if (M.ph === 2) { M.pt += dt; if (M.pt > 2.4) nextNode(); } return; }
  if (M.kind === 'r') { if (M.ph === 2) { M.pt += dt; if (M.pt > 1.4) nextNode(); } return; }
  if (M.kind === 'shop') { M.mt = Math.max(0, (M.mt || 0) - dt); return; }
  if (M.kind === 'camp') { campUpd(dt); return; }
  M.bad = Math.max(0, M.bad - dt); M.fl = Math.max(0, M.fl - dt);
  if (M.ph === 0) { M.pt += dt; if (M.pt > .6) M.ph = 1; return; }
  if (M.ph === 2) { M.pt += dt; if (M.pt > .8) nextNode(); return; }
  M.t += dt; if (M.t >= M.T) { endMini(); return; }
  if (M.mv) { M.mv.upd(M, dt); return; }
  if (M.i === 4) {
    const L = kd(65) || kd(LEFT_ARROW), Rr = kd(68) || kd(RIGHT_ARROW);
    M.x = constrain(M.x + (Rr - L) * 1.3 * dt, .06, .94); M.sp += dt;
    while (M.sp > .28 / M.s * 1.6) { M.sp -= .28 / M.s * 1.6; M.it.push({ x: random(.06, .94), y: 0, v: .6 + .2 * M.s, bad: random() < .25 }); }
    for (let k = M.it.length - 1; k >= 0; k--) { const o = M.it[k]; o.y += o.v * dt;
      if (o.y > .82 && o.y < .95 && Math.abs(o.x - M.x) < .08) { M.sc = Math.max(0, M.sc + (o.bad ? -1 : 1)); M.it.splice(k, 1); }
      else if (o.y > 1) M.it.splice(k, 1); }
  }
}
function tx(s, x, y, sz, c, al) { fill(c || '#fff'); textAlign(al || CENTER, CENTER); textSize(sz); text(s, x, y); }
function drawMini0() {
  panelBG();
  for (let k = 0; k < NODES.length; k++) { const cx = 384 + (k - (NODES.length - 1) / 2) * Math.min(80, 700 / (NODES.length - 1)), nd = NODES[k];
    fill(k < mi ? '#ffd24a' : k === mi ? '#ff6a3d' : '#3a3560'); circle(cx, 34, k === mi ? 28 : 20); tx(nd.t === 'A' ? NM[nd.i] : nd.t === 'E' ? '事件' : nd.t === 'S' ? '商店' : nd.t === 'C' ? '營火' : nd.h ? '困難' : '戰鬥', cx, 64, 15, k === mi ? '#fff' : '#8a84b8'); }
  drawRL();
  if (M.kind === 'r') { drawRelic(); return; }
  if (M.kind === 'q') { drawQuiz(); return; }
  if (M.kind === 'e') { drawEvent(); return; }
  if (M.kind === 'shop') { drawShop(); return; }
  if (M.kind === 'camp') { drawCamp(); return; }
  if (M.ph === 0) { tx(`${NM[M.i]}小遊戲${M.mv ? '・' + M.mv.n : ''}`, 384, 220, 52 + (1 - M.pt / .6) * 20 - (M.mv ? 8 : 0), '#ffd24a'); tx(M.mv ? M.mv.h : ['狂按 空白鍵', '依序按 方向鍵 或 WASD', '空白鍵 命中綠區', '按 1 2 3 或點擊答題', '← → 接金幣'][M.i], 384, 285, M.mv ? 22 : 26, '#cfc8ff'); return; }
  if (M.ph === 2) { tx(M.rt, 384, 220, 56, '#7dff9a'); return; }
  if (M.mv) { M.mv.draw(M); fill('#2a2550'); rect(84, 408, 600, 10); fill(tcol()); rect(84, 408, 600 * (1 - M.t / M.T), 12); return; }
  const i = M.i;
  if (i === 0) { tx('狂按 空白鍵！', 384, 130, 40, '#ffd24a'); fill('#2a2550'); rect(124, 230, 520, 34); fill('#ff6a3d'); rect(124, 230, 520 * Math.min(1, M.sc / M.need), 34); tx(`${M.sc} / ${M.need}`, 384, 300, 28); }
  if (i === 1) { for (let k = 0; k < 6; k++) { const x = 144 + k * 96; fill(k < M.k ? '#2f8f55' : k === M.k ? '#ff6a3d' : '#2a2550'); rect(x - 38, 180, 76, 76, 10); tx(GL[M.q[k]], x, 218, 44, k < M.k ? '#a8ffc8' : '#fff'); }
    tx('照順序按 方向鍵 / WASD', 384, 120, 30, '#ffd24a'); tx('W↑　S↓　A←　D→', 384, 300, 18, '#8a84b8'); if (M.bad > 0) { fill(255, 40, 40, 90); rect(0, 0, 768, 432); } }
  if (i === 2) { const c = Math.abs((M.t * 1.2 * M.s) % 2 - 1); tx('空白鍵：停在綠色區域', 384, 140, 32, '#ffd24a');
    fill('#2a2550'); rect(124, 214, 520, 34); fill('#2fbf6a'); rect(124 + M.zn * 520 - M.zw * 260, 214, M.zw * 520, 34);
    fill('#fff'); rect(124 + c * 520 - 4, 202, 8, 58);
    for (let k = 0; k < 3; k++) { fill(k < M.n ? (M.res[k] ? '#2fbf6a' : '#e8445a') : '#2a2550'); circle(324 + k * 60, 320, 20); }
    if (M.fl > 0) tx(M.fc ? '命中！' : '失誤', 384, 360, 30, M.fc ? '#7dff9a' : '#ff6a6a'); }
  if (i === 3) { tx(M.txt, 384, 150, 64, '#ffd24a');
    for (let k = 0; k < 3; k++) { const x = 164 + k * 220, mx = mouseX * 768 / width, my = mouseY * 432 / height, hv = mx >= x - 90 && mx <= x + 90 && my >= 220 && my <= 310; fill(hv ? '#4a4290' : '#2a2550'); rect(x - 90, 220, 180, 90, 12); tx(`${k + 1}`, x - 62, 240, 20, '#8a84b8'); tx(M.o[k], x + 6, 268, 48); }
    tx(`${M.k + 1} / 3`, 384, 350, 24, '#cfc8ff'); }
  if (i === 4) { tx(`金幣 ${M.sc}  (避開紫色方塊)`, 384, 110, 28, '#ffd24a');
    for (const o of M.it) { if (o.bad) { fill('#9a4cff'); rect(o.x * 768 - 14, o.y * 432 - 14, 28, 28); } else { fill('#ffd24a'); circle(o.x * 768, o.y * 432, 28); fill('#fff3a0'); circle(o.x * 768 - 4, o.y * 432 - 4, 8); } }
    fill('#c15a45'); rect(M.x * 768 - 44, 380, 88, 22, 4); fill('#7a2b21'); rect(M.x * 768 - 44, 396, 88, 6); }
  fill('#2a2550'); rect(84, 408, 600, 10); fill(tcol()); rect(84, 408, 600 * (1 - M.t / M.T), 12);
}

// ---------- 介面 ----------
function bar(x, y, w, h, v, c, bg) { fill(bg || '#1a1636'); rect(x, y, w, h); fill(c); rect(x, y, w * constrain(v, 0, 1), h); }
function hud(rdt) {
  if (P.hp / P.mhp < .3 && st !== 'lose') { drawingContext.globalAlpha = .22 + .14 * Math.sin(t * 8); fill('#c01020'); rect(0, 0, 768, 26); rect(0, 406, 768, 26); rect(0, 0, 26, 432); rect(742, 0, 26, 432); drawingContext.globalAlpha = 1; }
  bar(16, 14, 240, 16, P.hp / P.mhp, '#e8445a'); tx(`HP ${Math.ceil(P.hp)}/${P.mhp}`, 22, 22, 13, '#fff', LEFT);
  bar(16, 34, 240, 9, P.dmax ? P.def / P.dmax : 0, '#ffd24a'); tx(`護盾 ${Math.ceil(P.def)}/${P.dmax}`, 22, 39, 11, '#222', LEFT);
  bar(16, 46, 240, 9, P.en / P.men, '#3aa0ff'); tx(`能量 ${Math.floor(P.en)}/${P.men}`, 22, 51, 11, '#fff', LEFT);
  tx(`攻擊 ${P.atk}   金幣 ${P.coins}`, 16, 72, 14, '#ffd24a', LEFT);
  if (P.rel.length) tx('奇物：' + P.rel.map(i => RELIC[i].n).join(' '), 16, 94, 13, '#9fe8ff', LEFT);
  if (st === 'nb' || st === 'run' || (st === 'z3' && !Z3.boss)) tx(st === 'z3' ? `剩餘敵人 ${z3Left()}` : st === 'run' && !RUN.lock ? ZN[zoneIdx(camX + W / 2)] : `剩餘敵人 ${En.length}`, 592, 22, 20, '#ffb0a0'); else { bar(432, 14, 320, 16, B.hp / B.mhp, B.kind === 'doc' ? '#46ff9a' : B.kind === 'father' ? '#e8445a' : '#a24bff'); tx(`${B.kind === 'doc' ? '博士' : B.kind === 'father' ? (B.lab || '父親') : '魔王'} ${Math.ceil(B.hp)}/${B.mhp}`, 592, 22, 13);
  if (B.kind !== 'doc' && B.kind !== 'father' && st !== 'tr' && st !== 'warp' && st !== 'nb') { bar(432, 34, 320, 10, B.ch / 100, '#ff6a3d'); tx(`終結技衝能 ${Math.floor(B.ch)}%`, 592, 39, 11); tx(B.at ? '彈幕：' + PN[B.at.k] : '', 592, 60, 14, '#ffb0a0'); } }
  z3cHud(rdt);
  trainHud();
  uiExtra(rdt);
  tx(st === 'z3' ? 'WASD 移動（含前後）　空白 跳（可二段）　J 普攻　K 火鳳凰　Shift/L 閃避' : `A/D 移動  W/空白 跳(可二段)  J 普攻  K 火鳳凰(${P.cc})  Shift/L 閃避  F 全螢幕  M 音樂`, 384, 418, 14, '#cfc8ff'); drawRL();
  for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.t += rdt; if (p.t > .8) { pops.splice(i, 1); continue; }
    drawPop(p); }
  if (bannerT > 0) { bannerT -= rdt; tx(BN, 384, 200, 56, '#ffd24a'); }
  if (st === 'run' && RUN.go) { drawingContext.globalAlpha = .55 + .45 * Math.sin(t * 8); tx('GO ▶', 690, 190, 44, '#ffd24a'); drawingContext.globalAlpha = 1; }
  if (st === 'end' || st === 'lose') { endT += rdt;
    if (endT > 1.2) { fill(10, 8, 32, 220); rect(0, 0, 768, 432); tx(st === 'end' ? (ENDMSG || (RUN.on ? '第二章　完' : '勝利！魔王倒下了')) : '挑戰失敗…', 384, 150, 54, '#ffd24a');
      tx(`攻擊 ${P.atk}   防禦 ${P.def}   金幣 ${P.coins}`, 384, 235, 26); tx(st === 'end' ? '按 R 領取實驗代幣並返回 3D 臥室' : '按 R 返回 3D 臥室', 384, 310, 24, '#cfc8ff'); reviewHint(); } }
}
function keyPressed() {
  if (IMP.open) return;
  if (SET.open || keyCode === ESCAPE) return false;
  aud();
  if (key === 'm' || key === 'M') { MUTE = !MUTE; volApply(); return false; }
  if (key === 'f' || key === 'F') { fsToggle(); return false; }
  if (bankHotkey()) return false;
  if (st === 'comic') { comicKey(keyCode === ESCAPE || keyCode === 9); return false; }
  if (st === 'cut') { cutKey(keyCode === ESCAPE || keyCode === 9); return false; }
  if (st === 'fprompt') { if (key === 'n' || key === 'N') finPress(); return false; }
  if (st === 'fanim') return false;
  keyRemap();
  if (st === 'title' && coverKeyPressed()) {
    if ([32, 37, 38, 39, 40].includes(keyCode)) return false;
    return;
  }
  if (st === 'title') titleKey();
  else if ((st === 'end' || st === 'lose') && (key === 'r' || key === 'R')) {
    const won = (st === 'end');
    if (!hubFinish(won)) {
      if (typeof onStageReturnToHub === 'function') onStageReturnToHub(won, !!RUN.on, typeof WRONG !== 'undefined' ? WRONG : []); else reset();
    }
  }
  else if ((st === 'end' || st === 'lose') && (key === 'v' || key === 'V')) reviewOpen();
  else if (st === 'mini' && M && M.ph === 1) miniKey();
  else if (st === 'z3') z3Key();
  else if (st === 'tr') { if ((key === 'w' || key === 'W' || key === ' ' || keyCode === UP_ARROW) && P.jc < 2) { P.vy = P.jc ? -140 : -150; P.jc++; sfx('jump'); } }
  else if (st === 'battle' || st === 'nb' || st === 'run') {
    if (key === 'j' || key === 'J') melee();
    if (key === 'k' || key === 'K') cast();
    if (key === 'l' || key === 'L' || keyCode === SHIFT) dodge();
    if ((key === 'w' || key === 'W' || key === ' ' || keyCode === UP_ARROW) && P.jc < 2) { P.vy = P.jc ? -140 : -150; if (P.jc) { burst(P.x, P.y, 14, ['#bfe3ff', '#ffffff', '#a24bff'], 50); sfx('jump'); } P.jc++; }
  }
  if ([32, 37, 38, 39, 40].includes(keyCode)) return false;
}

// ===================== 漫畫風開場動畫 =====================
// 先在 320x180 的像素畫布上畫分格漫畫, 再放大到全螢幕; 字幕走真實解析度(中文才清楚)。
// 流程: 封面「開始遊戲」→ comicStart() → 7 頁漫畫 → comicEnd() → 原本的第一個節點。
const CMW = 320, CMH = 180;
let CM = { pg: null, i: 0, t: 0, shk: 0, fl: 0, fired: {}, cache: {}, sp: {}, jobs: [] };

// ---- 小工具 ----
function cmD(g, cx, cy, r, c) { for (let dy = -r; dy <= r; dy++) { const w = Math.floor(Math.sqrt(r * r - dy * dy + .5)); R(g, cx - w, cy + dy, w * 2 + 1, 1, c); } }
function cmL(g, x0, y0, x1, y1, c, w) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)); for (let i = 0; i <= n; i++) R(g, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, w || 1, w || 1, c); }
function cmA(g, a) { g.drawingContext.globalAlpha = a; }
function cmSky(g, w, h) { // 夜空漸層 + 星點 (沿用遊戲天空配色)
  const SC = ['#1f2250', '#363072', '#6a3f86', '#a64f8a', '#e0687a'];
  for (let y = 0; y < h; y++) { const f = y / h * 4.99, i = Math.floor(f); R(g, 0, y, w, 1, SC[i]); if (i < 4 && f - i > .7) for (let x = y % 2; x < w; x += 2) R(g, x, y, 1, 1, SC[i + 1]); }
  for (let i = 0; i < 36; i++) R(g, hs(i * 3.1) * w, hs(i * 5.3) * h * .55, 1, 1, i % 5 ? '#8a84b8' : '#fff7d0');
}
function cmFog(g, x, y, w, h, c) { for (let dy = -h; dy <= h; dy++) { const hw = w * Math.sqrt(Math.max(0, 1 - dy * dy / (h * h + .01))); R(g, x - hw, y + dy, hw * 2, 1, c); } } // 扁平霧帶
function cmHt(g, x, y, w, h, c, dir) { // 網點陰影: 由一側往另一側漸密
  for (let j = 0; j < h; j += 3) for (let i = (j / 3 % 2) * 2; i < w; i += 4) { const k = dir === 'r' ? i / w : dir === 'l' ? 1 - i / w : dir === 'd' ? j / h : 1 - j / h; if (k > .55) R(g, x + i, y + j, k > .85 ? 2 : 1, k > .85 ? 2 : 1, c); }
}
function cmSpd(g, cx, cy, n, c, t, r0, r1) { // 放射速度線
  for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + hs(i) * .3, s = r0 + ((t * 40 + i * 7) % 14); cmL(g, cx + Math.cos(a) * s, cy + Math.sin(a) * s * .8, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 * .8, c); }
}
function cmHero(g, x, y, s, f) { // 主角 (配色/形狀同遊戲內精靈): x,y=腳底中心, s=放大倍率, f=朝向
  const r = (dx, dy, w, h, c) => R(g, f > 0 ? x + dx * s : x - (dx + w) * s, y + dy * s, w * s, h * s, c);
  r(-3, -9, 3, 5, '#262b44'); r(1, -9, 3, 5, '#262b44'); r(-4, -4, 4, 4, '#171a2b'); r(1, -4, 5, 4, '#171a2b');
  r(-4, -16, 8, 7, '#2c3f8f'); r(2, -16, 2, 7, '#1d2a66'); r(-4, -16, 1, 7, '#4a63c9'); r(-4, -10, 8, 1, '#2a1d14'); r(0, -10, 2, 1, '#e0b030');
  r(-3, -23, 6, 6, '#f3c9a0'); r(-3, -19, 6, 2, '#d6a07a'); r(-5, -23, 2, 5, '#aab4d4'); r(-4, -25, 8, 3, '#e9edf7');
  r(-4, -27, 2, 2, '#e9edf7'); r(-1, -28, 3, 3, '#e9edf7'); r(2, -26, 2, 2, '#e9edf7');
  r(-4, -22, 8, 1, '#e63946'); for (let i = 0; i < 6; i++) r(-5 - i, -22 + (i >> 1), 2, 1, '#e63946');
  r(1, -20, 1, 2, '#1a2a50'); r(2, -20, 1, 1, '#7ad7ff');
}
function cmMan(g, x, y, s, f) { // 團長: 深色長大衣, 眼睛微紅 (此時還沒披上黑斗篷)
  const r = (dx, dy, w, h, c) => R(g, f > 0 ? x + dx * s : x - (dx + w) * s, y + dy * s, w * s, h * s, c);
  r(-3, -10, 3, 10, '#15121c'); r(1, -10, 3, 10, '#15121c'); r(-4, -2, 4, 2, '#0c0a10'); r(1, -2, 5, 2, '#0c0a10');
  r(-6, -27, 12, 19, '#3a3a4a'); r(-6, -27, 2, 19, '#2a2a38'); r(4, -27, 2, 19, '#4c4c60'); r(-6, -9, 12, 8, '#2e2e3c');
  r(-5, -30, 10, 3, '#4c4c60'); r(-3, -36, 6, 7, '#d8b698'); r(-4, -38, 8, 3, '#18121e'); r(-4, -36, 1, 4, '#18121e');
  r(-2, -33, 2, 1, '#ff5a5a'); r(1, -33, 2, 1, '#ff5a5a'); r(-1, -30, 2, 1, '#a8785a');
}
function cmHand(g, x, y, s, f) { // 佈滿大小疤痕的手: x,y=手腕, 朝 f 方向伸出
  const r = (dx, dy, w, h, c) => R(g, f > 0 ? x + dx * s : x - (dx + w) * s, y + dy * s, w * s, h * s, c);
  r(-6, 0, 6, 7, '#3a3a4a'); r(0, 0, 12, 7, '#d8b698'); r(0, 6, 12, 1, '#b8987a'); r(2, -3, 6, 3, '#d8b698');
  for (let i = 0; i < 4; i++) { r(12, i * 2, 7, 1, '#d8b698'); r(12, i * 2 + 1, 7, 1, '#b8987a'); }
  for (let i = 0; i < 9; i++) { const sx = hs(i * 2.3) * 14, sy = hs(i * 4.1) * 6; r(sx, sy, 3 + i % 3, 1, '#9a4a4a'); if (i % 2) r(sx + 1, sy - 1, 1, 3, '#c49080'); }
}
function cmCloak(g, x, y, s, t) { // 黑斗篷、猩紅雙眼 (照片中的人)
  for (let i = 0; i < 34; i++) { const hw = 5 + i * .28; R(g, x - hw * s, y - (34 - i) * s, hw * 2 * s, s, i % 6 === 5 ? '#1c1430' : '#0b0814'); }
  cmD(g, x, y - 38 * s, 6 * s, '#0b0814'); R(g, x - 3 * s, y - 41 * s, 6 * s, 5 * s, '#000000');
  cmA(g, .3 + .15 * Math.sin(t * 6)); cmD(g, x - 2 * s, y - 39 * s, 3 * s, '#ff2a3a'); cmD(g, x + 2 * s, y - 39 * s, 3 * s, '#ff2a3a'); cmA(g, 1);
  R(g, x - 3 * s, y - 40 * s, 2 * s, s, '#ff2a3a'); R(g, x + s, y - 40 * s, 2 * s, s, '#ff2a3a');
}
function cmCube(g, cx, cy, r, t) { // 魔王方塊: 紫色發光立方體
  cmA(g, .2 + .08 * Math.sin(t * 3)); cmD(g, cx, cy, r + 10, '#a24bff'); cmA(g, .14); cmD(g, cx, cy, r + 20, '#a24bff'); cmA(g, 1);
  for (let y = cy - r; y <= cy; y++) { const hw = r * (1 - Math.abs(y - (cy - r / 2)) / (r / 2)); R(g, cx - hw, y, hw * 2, 1, '#c58aff'); }
  for (let x = 0; x < r; x++) { R(g, cx - r + x, cy - r / 2 + x / 2, 1, r, '#7a3cff'); R(g, cx + x, cy - x / 2, 1, r, '#4a1fa0'); }
  cmL(g, cx - r, cy - r / 2, cx, cy, '#e0b0ff'); cmL(g, cx, cy, cx + r, cy - r / 2, '#e0b0ff'); cmL(g, cx, cy, cx, cy + r, '#e0b0ff');
  R(g, cx + r * .3, cy + r * .1, r * .45, 2, '#ff4a6a');
}


// ---- 點陣緩衝: 預先畫好的大圖直接寫像素陣列 (比逐格 rect 快很多), 再轉成圖片貼上 ----
const cmK = {}, cmRGB = c => cmK[c] || (cmK[c] = [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]);
const cmBuf = (w, h) => ({ w, h, d: new Uint8ClampedArray(w * h * 4) });
function bP(b, x, y, c, a) {
  x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= b.w || y >= b.h) return;
  const i = (y * b.w + x) * 4, k = cmRGB(c), d = b.d;
  if (a === undefined || a >= 1) { d[i] = k[0]; d[i + 1] = k[1]; d[i + 2] = k[2]; d[i + 3] = 255; return; }
  const da = d[i + 3] / 255, oa = a + da * (1 - a); for (let j = 0; j < 3; j++) d[i + j] = (k[j] * a + d[i + j] * da * (1 - a)) / oa; d[i + 3] = oa * 255;
}
function bD(b, cx, cy, r, c, a) { const r2 = r * r + .3, n = Math.ceil(r); for (let dy = -n; dy <= n; dy++) for (let dx = -n; dx <= n; dx++) if (dx * dx + dy * dy <= r2) bP(b, cx + dx, cy + dy, c, a); }
function bL(b, x0, y0, x1, y1, c, w, a) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (w > 1) bD(b, x, y, w / 2, c, a); else bP(b, x, y, c, a); } }
const cmImg = b => { const im = createImage(b.w, b.h); im.loadPixels(); im.pixels.set(b.d); im.updatePixels(); return im; };
const cmCache = (key, w, h, fn) => CM.cache[key] || (CM.cache[key] = mkG(w, h, gg => fn(gg, w, h)));

// 羽毛配色: 根(暗紅) → 尖(淡黃)
const CM_FP = ['#4a0804', '#a8140a', '#e0301a', '#ff6a1f', '#ffa82e', '#ffe27a', '#fff6c8'];
function bFeather(b, x0, y0, x1, y1, bend, w, sh) { // 尖頭羽毛: 外框 → 漸層 → 受光面 → 羽軸
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.ceil(L); let nx = -(y1 - y0) / L, ny = (x1 - x0) / L; if (ny > 0) { nx = -nx; ny = -ny; } // 法線朝上
  const pt = u => [x0 + (x1 - x0) * u + nx * bend * Math.sin(Math.PI * u), y0 + (y1 - y0) * u + ny * bend * Math.sin(Math.PI * u)];
  const rad = u => w * Math.pow(Math.sin(Math.PI * Math.pow(u, .72)), .85), ci = u => Math.min(6, Math.floor(u * 5.2 + (sh || 0)));
  for (let i = 0; i <= n; i++) { const u = i / n, p = pt(u); bD(b, p[0], p[1], rad(u) + 1.1, CM_FP[0]); }
  for (let i = 0; i <= n; i++) { const u = i / n, p = pt(u); bD(b, p[0], p[1], rad(u), CM_FP[Math.max(1, ci(u))]); }
  for (let i = 0; i <= n; i++) { const u = i / n, p = pt(u), r = rad(u); if (r > 1.4) bD(b, p[0] + nx * r * .35, p[1] + ny * r * .35, r * .55, CM_FP[Math.max(2, Math.min(6, ci(u) + 1))]); }
  for (let i = 3; i <= n - 2; i++) { const u = i / n, p = pt(u); bP(b, p[0], p[1], CM_FP[Math.min(6, ci(u) + 2)]); }
}
function bPhoenix(flap, open) { // 火鳳凰精靈 (正面, 312x172 透明點陣); open: 0=收翼 ~ 1=全展
  open = open === undefined ? 1 : open; const b = cmBuf(312, 172), cx = 156, cy = 80, FP = CM_FP;
  for (let k = 0; k < 5; k++) { const th = Math.PI / 2 + (k - 2) * .2, L = 104 - Math.abs(k - 2) * 12, x0 = cx + (k - 2) * 2, y0 = cy + 26; bFeather(b, x0, y0, x0 + Math.cos(th) * L, y0 + Math.sin(th) * L, (k % 2 ? 1 : -1) * 12, k === 2 ? 6.5 : 5, .7); } // 尾羽
  for (const sd of [-1, 1]) { const sx = cx + sd * 9, sy = cy + 2;
    const W = (th, L, bend, w, sh, oy) => { const t2 = -1.45 + (th + 1.45) * open + flap, y0 = sy + oy, LL = L * (.7 + .3 * open); bFeather(b, sx, y0, sx + sd * Math.cos(t2) * LL, y0 + Math.sin(t2) * LL, bend, w, sh); };
    for (let k = 0; k < 9; k++) W(-.92 + k * .13, 96 + 28 * Math.sin(Math.PI * (k + .6) / 9.2), 14, 7, 0, 0);   // 主飛羽 (長)
    for (let k = 0; k < 8; k++) W(-.7 + k * .16, 58 + 18 * Math.sin(Math.PI * (k + .6) / 8.2), 9, 6, .5, 6);    // 次級飛羽
    for (let k = 0; k < 10; k++) W(-.9 + k * .15, 28 + 8 * Math.sin(Math.PI * (k + .6) / 10.2), 4, 4.5, 1.3, 2); } // 覆羽 (短)
  for (let pass = 0; pass < 2; pass++) for (let dy = -22; dy <= 30; dy++) { const u = (dy + 22) / 52, hw = 12 * Math.pow(Math.sin(Math.PI * Math.min(1, u * .95 + .05)), .75) + (pass ? 0 : 1.3); // 身體
    for (let dx = -Math.ceil(hw); dx <= hw; dx++) { if (Math.abs(dx) > hw) continue; if (!pass) { bP(b, cx + dx, cy + dy, FP[0]); continue; }
      const e = Math.abs(dx) / (hw + .01), k = Math.min(6, Math.max(1, Math.floor(1 + (1 - e) * 2.4 + u * 1.6))); bP(b, cx + dx, cy + dy, (dx + dy) % 3 === 0 && e < .8 ? FP[Math.max(1, k - 1)] : FP[k]); } }
  bD(b, cx, cy + 8, 5, '#fff6c8', .65);
  bL(b, cx, cy - 16, cx + 3, cy - 30, FP[0], 10); bL(b, cx, cy - 16, cx + 3, cy - 30, FP[3], 8); bL(b, cx - 1, cy - 16, cx + 2, cy - 30, FP[4], 4); // 頸
  const hx = cx + 4, hy = cy - 32;
  bD(b, hx, hy, 8.5, FP[0]); bD(b, hx, hy, 7.2, FP[3]); bD(b, hx + 1, hy - 1, 5.2, FP[4]); bD(b, hx + 2, hy - 2, 3, FP[5]); // 頭
  bL(b, hx + 6, hy, hx + 16, hy + 3, '#7a4a0a', 4); bL(b, hx + 6, hy - .5, hx + 15, hy + 2, '#ffd24a', 3); bP(b, hx + 17, hy + 4, '#c8801a'); bP(b, hx + 16, hy + 5, '#c8801a'); // 喙
  bD(b, hx + 2, hy - 2, 2.4, '#ffffff'); bP(b, hx + 3, hy - 2, '#2a0810'); bP(b, hx + 3, hy - 3, '#2a0810'); bL(b, hx - 3, hy - 6, hx + 6, hy - 4, FP[0], 1); // 眼
  bFeather(b, hx - 3, hy - 6, hx - 28, hy - 22, 7, 3.4, 1); bFeather(b, hx - 1, hy - 8, hx - 14, hy - 38, 5, 3.4, 1.2); bFeather(b, hx + 2, hy - 8, hx + 3, hy - 40, -4, 3.4, 1.4); // 冠羽
  return b;
}
function bSpeed(i) { // 放射速度線 (預先畫 3 張輪流播放, 有漫畫「抖動」感)
  const b = cmBuf(312, 172), cs = ['#ff3b1f', '#ff9a1f', '#ffe36a'];
  for (let j = 0; j < 80; j++) { const a = j / 80 * 6.2832 + hs(j + i * 17) * .22, r0 = 36 + hs(j * 3.1 + i * 5) * 46; bL(b, 156 + Math.cos(a) * r0, 80 + Math.sin(a) * r0 * .8, 156 + Math.cos(a) * 230, 80 + Math.sin(a) * 230 * .8, cs[j % 3], 1, .85); }
  return b;
}
const cmPhxV = (key, flap, open) => CM.sp[key] || (CM.sp[key] = cmImg(bPhoenix(flap, open)));
const CM_FLAP = [-.1, 0, .17], cmPhx = i => CM.sp['p' + i] || (CM.sp['p' + i] = cmImg(bPhoenix(CM_FLAP[i]))), cmSpdL = i => CM.sp['s' + i] || (CM.sp['s' + i] = cmImg(bSpeed(i)));
function cmBlade(g, x0, y0, x1, y1, w, col) { // 劍刃: col(u,v) 回傳顏色, u=沿刃長度 0~1, v=橫向 0(刃口)~1(刀背)
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), nx = -(y1 - y0) / n, ny = (x1 - x0) / n;
  for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, ww = i > n - 7 ? Math.max(1, w * (n - i) / 7) : w; for (let j = 0; j < ww; j += .7) R(g, x + nx * (j - ww / 2), y + ny * (j - ww / 2), 2, 2, col(u, j / Math.max(1, ww - 1))); }
}
function cmHeroSp(g) { // 鳳凰頁的主角 + 雙刃 (靜態, 只畫一次)
  cmBlade(g, 142, 130, 78, 48, 7, (u, v) => u < .4 ? (v < .3 ? '#ffd24a' : '#ff6a1f') : v < .25 ? '#c58aff' : v > .8 ? '#17102a' : '#2a1d40'); cmL(g, 134, 130, 150, 120, '#e0b030', 3);
  cmHero(g, 156, 164, 2, 1); cmL(g, 163, 130, 174, 134, '#2c3f8f', 3); R(g, 173, 131, 4, 4, '#f3c9a0'); cmL(g, 149, 130, 142, 132, '#2c3f8f', 3); R(g, 139, 130, 4, 4, '#f3c9a0');
  cmBlade(g, 176, 132, 240, 50, 4, (u, v) => v < .3 ? '#ffffff' : u < .3 ? '#ffe27a' : '#cfe6ff'); cmL(g, 170, 128, 182, 138, '#e0b030', 3);
}

// ---- 分格內容: bg(g,w,h)=靜態背景(只畫一次) f(g, 本格開始後的秒數, 寬, 高)=動態部分 ----
const CP = [
  { // 第 1 頁: 日常 (序章)
    P: [
      { x: 4, y: 4, w: 152, h: 172, at: 0, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#1a1224'); for (let x = 0; x < w; x += 12) R(g, x, 0, 6, h, '#211832');
        const cx = 76, cy = 84; cmD(g, cx, cy + 3, 66, '#0a0610'); cmD(g, cx, cy, 64, '#3a2c38'); cmD(g, cx, cy, 60, '#e8dcc0'); cmD(g, cx, cy, 57, '#f3ead2');
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; R(g, cx + Math.cos(a) * 50 - 1, cy + Math.sin(a) * 50 - 1, i % 3 ? 2 : 3, i % 3 ? 2 : 3, '#2a1f26'); }
        const am = t * 2.4 - 1.57, ah = t * .2 - 1.57; cmL(g, cx, cy, cx + Math.cos(ah) * 30, cy + Math.sin(ah) * 30, '#2a1f26', 3); cmL(g, cx, cy, cx + Math.cos(am) * 46, cy + Math.sin(am) * 46, '#2a1f26', 2); cmD(g, cx, cy, 4, '#e63946');
        cmHt(g, 0, 0, w, h, '#0a0610', 'l'); } },
      { x: 160, y: 4, w: 156, h: 84, at: .9, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#2a1f3c'); R(g, 98, 8, 42, 34, '#3a2c38'); R(g, 100, 10, 38, 30, '#1f2250'); cmD(g, 124, 22, 6, '#fff7d0'); R(g, 118, 10, 2, 30, '#3a2c38'); R(g, 100, 24, 38, 2, '#3a2c38');
        R(g, 26, 2, 5, 62, '#f4f8ff'); R(g, 26, 2, 1, 62, '#bfe3ff'); R(g, 27, 0, 3, 3, '#f4f8ff'); R(g, 22, 54, 13, 3, '#e0b030'); R(g, 27, 57, 3, 10, '#7a5a30');
        R(g, 0, 62, w, 22, '#4a3a2e'); R(g, 0, 62, w, 2, '#6a5440');
        R(g, 46, 51, 64, 11, '#4a3a78'); R(g, 46, 58, 64, 4, '#2a1d40'); R(g, 46, 51, 64, 2, '#c58aff'); R(g, 62, 55, 3, 2, '#4a3a2e'); R(g, 84, 59, 4, 3, '#4a3a2e'); R(g, 108, 55, 16, 3, '#6a6a7a');
        cmA(g, .16); cmD(g, 130, 60, 34, '#ffb85c'); cmA(g, 1); R(g, 128, 56, 4, 8, '#3a2c38'); } },
      { x: 160, y: 92, w: 156, h: 84, at: 1.8, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#1a1830'); R(g, 86, 6, 60, 56, '#0f1230'); R(g, 84, 4, 64, 2, '#3a2c38'); R(g, 84, 62, 64, 2, '#3a2c38'); R(g, 114, 6, 2, 56, '#3a2c38');
        for (let i = 0; i < 16; i++) R(g, 88 + hs(i) * 56, 6 + (t * 90 + hs(i * 3) * 60) % 56, 1, 5, '#6a7fb0');
        R(g, 0, 64, w, 6, '#4a3a2e'); R(g, 14, 26, 38, 34, '#6a5440'); R(g, 17, 29, 32, 28, '#c9b48a');
        R(g, 22, 40, 7, 17, '#2a3a6a'); cmD(g, 25, 36, 3, '#d8b698'); R(g, 34, 48, 5, 9, '#7a4a3a'); cmD(g, 36, 45, 2, '#d8b698');
        R(g, 70, 54, 15, 10, '#e8dcc0'); R(g, 72, 57, 11, 1, '#9a8a6a'); R(g, 72, 60, 8, 1, '#9a8a6a'); R(g, 0, 70, w, h - 70, '#120f18'); cmHt(g, 0, 0, w, h, '#0a0610', 'r'); } },
    ],
    C: [
      { k: 'n', at: .5, x: 8, y: 8, w: 100, s: '鐘錶的指針，週而復始。' },
      { k: 'fx', at: .5, x: 120, y: 150, s: '滴答…', c: '#e8dcc0', sz: 11, rot: -.12 },
      { k: 'n', at: 1.3, x: 164, y: 8, w: 148, s: '父親送的白色長刃，與那把還來不及送出的黑色大劍。' },
      { k: 'n', at: 2.3, x: 164, y: 96, w: 148, s: '父親在「實驗體戰爭」中失去聯繫，生死未卜。' },
    ] },
  { // 第 2 頁: 母親病倒
    P: [
      { x: 4, y: 4, w: 150, h: 172, at: 0, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#1f1a32'); R(g, 96, 10, 44, 52, '#3a2c38'); R(g, 98, 12, 40, 48, '#0f1230'); cmD(g, 118, 30, 8, '#fff7d0'); R(g, 117, 12, 2, 48, '#3a2c38'); R(g, 98, 34, 40, 2, '#3a2c38');
        R(g, 0, 146, w, 26, '#17131f'); R(g, 8, 96, 6, 60, '#4a3a2e'); R(g, 8, 128, 134, 18, '#4a3a2e'); R(g, 14, 108, 126, 22, '#c9c2d6');
        R(g, 14, 96, 30, 14, '#e8e4f0'); cmD(g, 28, 98, 8, '#e0c4a8'); R(g, 20, 88, 18, 8, '#2a1f26'); R(g, 18, 96, 4, 14, '#2a1f26'); R(g, 24, 99, 3, 1, '#7a5a50'); R(g, 31, 99, 3, 1, '#7a5a50');
        R(g, 40, 110, 100, 22, '#5a6fa0'); R(g, 40, 110, 100, 3, '#7a8fc0'); R(g, 46, 104 + Math.round(Math.sin(t * 1.8)), 40, 8, '#5a6fa0');
        R(g, 100, 112, 38, 36, '#3a2c38'); for (let i = 0; i < 5; i++) { R(g, 104 + i, 106 - i * 3, 22, 4, '#e8dcc0'); R(g, 120 + i, 107 - i * 3, 4, 2, '#e63946'); } R(g, 128, 104, 6, 8, '#ffb85c');
        cmHt(g, 0, 0, w, h, '#0a0610', 'r'); } },
      { x: 158, y: 4, w: 158, h: 172, at: 1.1, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#17131f'); for (let i = 0; i < 4; i++) { R(g, 0, 26 + i * 44, w, 4, '#3a2c38'); for (let k = 0; k < 6; k++) R(g, 8 + k * 26, 8 + i * 44 + hs(k + i) * 6, 20, 18 - hs(k + i) * 6, '#4a3a2e'); }
        cmA(g, .5); R(g, 0, 0, w, h, '#0a0610'); cmA(g, 1);
        R(g, 56, 100, 48, 36, '#b8905a'); R(g, 56, 100, 48, 5, '#d1a86a'); R(g, 78, 100, 4, 36, '#e8dcc0'); R(g, 62, 68, 38, 32, '#a8804a');
        cmHero(g, 80, 154, 4, 1); R(g, 62, 100, 48, 36, '#b8905a'); R(g, 62, 100, 48, 5, '#d1a86a'); R(g, 84, 100, 4, 36, '#e8dcc0');
        R(g, 84, 76, 12, 2, '#9a7a9a'); cmHt(g, 0, 0, w, h, '#0a0610', 'd'); } },
    ],
    C: [
      { k: 'n', at: .4, x: 8, y: 8, w: 82, s: '母親因長年操勞，終於病倒了。' },
      { k: 'n', at: 1.6, x: 162, y: 8, w: 150, s: '高昂的醫藥費，逼他放下學業，日夜打工。' },
    ] },
  { // 第 3 頁: 夜街 · 團長
    P: [
      { x: 4, y: 4, w: 312, h: 112, at: 0, bg(g, w, h) {
        cmSky(g, w, 80); for (let i = 0; i < 9; i++) { const bh = 36 + hs(i * 2.1) * 30; R(g, i * 36, 80 - bh, 34, bh + 20, '#14102a'); for (let k = 0; k < 6; k++) if (hs(i * 7 + k) > .55) R(g, i * 36 + 4 + (k % 3) * 10, 80 - bh + 6 + Math.floor(k / 3) * 12, 5, 6, '#ffb85c'); }
        R(g, 0, 96, w, 16, '#1a1428'); R(g, 0, 96, w, 1, '#3a3060'); R(g, 118, 40, 3, 58, '#2a2a38'); R(g, 111, 38, 16, 4, '#2a2a38'); cmD(g, 119, 45, 4, '#ffe39a');
        cmA(g, .1); for (let i = 0; i < 28; i++) R(g, 119 - i * .9 - 3, 46 + i * 1.8, i * 1.8 + 6, 2, '#ffd08a'); cmA(g, 1);
        cmHero(g, 84, 104, 2, 1); cmMan(g, 226, 106, 2, -1); cmHand(g, 206, 70, 2, -1); cmHt(g, 0, 0, w, h, '#0a0610', 'u'); },
        f(g, t, w, h) {
          const fl = Math.max(0, Math.sin(t * 23) * Math.sin(t * 7.3)); cmA(g, .05 + .08 * fl); cmD(g, 119, 45, 16, '#ffe39a'); cmA(g, 1); // 路燈閃爍
          cmA(g, .09); for (let i = 0; i < 8; i++) cmFog(g, (i * 47 + t * (5 + i % 3 * 3)) % (w + 120) - 60, 100 + (i % 3) * 4, 34 + i % 4 * 10, 4 + i % 2 * 2, '#9a90c0'); cmA(g, 1); // 霧氣
          cmA(g, .6); for (let i = 0; i < 70; i++) { const y = (t * 150 + hs(i * 3) * h) % h, x = (hs(i) * w + y * .25) % w; cmL(g, x, y, x - 1.5, y + 5, '#8fa0d8'); } cmA(g, 1); // 雨絲
          for (let i = 0; i < 7; i++) { const ph = (t * 1.3 + hs(i * 5)) % 1, x = 20 + hs(i * 2.1) * (w - 40), y = 100 + hs(i * 4) * 8; cmA(g, 1 - ph); R(g, x - ph * 8, y, 3, 1, '#9a90c0'); R(g, x + ph * 8, y, 3, 1, '#9a90c0'); cmA(g, 1); } } },
      { x: 4, y: 120, w: 150, h: 56, at: 1.8, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#07040f'); R(g, 14, 6, 122, 50, '#d8b698'); R(g, 10, 0, 130, 12, '#18121e'); R(g, 10, 6, 8, 30, '#18121e'); R(g, 132, 6, 8, 30, '#18121e');
        R(g, 20, 17, 38, 3, '#18121e'); R(g, 92, 17, 38, 3, '#18121e');
        for (const ex of [26, 98]) { R(g, ex, 24, 26, 9, '#f0e0d0'); R(g, ex + 8, 24, 10, 9, '#d83a4a'); R(g, ex + 11, 26, 4, 5, '#2a0810'); }
        cmA(g, .2 + .1 * Math.sin(t * 5)); R(g, 20, 20, 120, 18, '#ff2a3a'); cmA(g, 1); R(g, 62, 46, 26, 2, '#a8785a'); cmHt(g, 0, 0, w, h, '#07040f', 'd'); } },
      { x: 158, y: 120, w: 158, h: 56, at: 2.8, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#14102a'); cmHt(g, 0, 0, w, h, '#2a1f3c', 'r');
        cmHand(g, 12, 32, 2, 1); R(g, 66, 26, 40, 28, '#e8dcc0'); R(g, 66, 26, 40, 2, '#c9b48a'); R(g, 80, 32, 12, 10, '#c01020'); for (let i = 0; i < 4; i++) R(g, 79 + i * 3, 28, 2, 5, '#c01020'); R(g, 72, 46, 28, 1, '#9a8a6a'); R(g, 72, 49, 20, 1, '#9a8a6a'); } },
    ],
    C: [
      { k: 'b', at: .9, x: 190, y: 8, w: 120, s: '加入協會吧。母親、學業，我都能替你解決。', tx: 224, ty: 48 },
      { k: 'n', at: 2.1, x: 8, y: 124, w: 82, s: '他的眼睛，微微泛紅。' },
      { k: 'b', at: 3.1, x: 162, y: 123, w: 150, s: '條件只有一個：獨自搭上前往「渾回鎮」的列車。', tx: 200, ty: 152 },
    ] },
  { // 第 4 頁: 車站
    P: [
      { x: 4, y: 4, w: 312, h: 96, at: 0, bg(g, w, h) {
        cmSky(g, w, 56); for (let x = 0; x < w; x++) { const tp = Math.floor(48 - (pk(x + 40, 90) * .6 + pk(x + 9, 31) * .4) * 22); R(g, x, tp, 1, 60 - tp, '#33264f'); }
        boxcar(g, 196, 82, P1, 3, false); boxcar(g, 112, 82, P2, 11, true); boxcar(g, 28, 82, P1, 5, false);
        R(g, 0, 78, w, 18, '#2a2438'); R(g, 0, 78, w, 2, '#d1a42b'); R(g, 0, 80, w, 1, '#120f18');
        for (let i = 0; i < 7; i++) { const px = 20 + i * 42 + hs(i) * 10; if (i === 3) { cmHero(g, px, 94, 1, 1); continue; }
          R(g, px - 3, 70, 6, 14, '#1a1424'); cmD(g, px, 66, 3, '#1a1424'); R(g, px - 2, 84, 2, 10, '#120f18'); R(g, px + 1, 84, 2, 10, '#120f18'); R(g, px + 3, 74, 4, 5, '#f4eada'); R(g, px + 4, 75, 2, 2, '#c01020'); }
        R(g, 10, 36, 3, 44, '#2a2a38'); cmD(g, 12, 36, 4, '#ffe39a'); cmA(g, .12); cmD(g, 12, 40, 22, '#ffd08a'); cmA(g, 1); cmHt(g, 0, 0, w, h, '#0a0610', 'u'); },
        f(g, t, w) {
          cmA(g, .5); for (let i = 0; i < 4; i++) cmD(g, 270 - i * 14 + Math.sin(t * 2 + i) * 3, 40 - i * 7 - (t * 8) % 8, 6 + i * 2, '#e8dcd8'); cmA(g, 1); // 蒸氣
          const sw = (t * 80) % 420 - 60; cmA(g, .14); for (let y = 58; y < 82; y++) for (const o of [0, 10]) { const x = sw + o - (y - 58) * .6; if (x > 28 && x < 276) R(g, x, y, 4, 1, '#fff3d8'); } cmA(g, 1); // 車廂反光掃過
          for (const dx of [55, 126, 223]) { cmA(g, .35 + .25 * Math.sin(t * 9 + dx)); R(g, dx + 29, 61, 1, 17, '#ffd890'); cmA(g, 1); } // 門縫暖光
          cmA(g, .1); for (let i = 0; i < 9; i++) cmFog(g, (i * 43 + t * (4 + i % 3 * 3)) % (w + 120) - 60, 86 + (i % 3) * 3, 30 + i % 4 * 10, 4 + i % 2 * 2, '#b8b0d0'); cmA(g, 1); // 月台霧氣
          for (let i = 0; i < 4; i++) { const a = t * (2 + i * .7) + i * 1.9, r = 9 + i * 3; R(g, 12 + Math.cos(a) * r, 36 + Math.sin(a * 1.3) * r * .7, 1, 1, '#fff7d0'); } // 路燈飛蟲
        } },
      { x: 4, y: 104, w: 152, h: 72, at: 1.5, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#14102a'); cmHt(g, 0, 0, w, h, '#2a1f3c', 'r'); cmHero(g, 60, 150, 5, 1);
        const dd = (t * 18) % 34; R(g, 118, 22 + dd, 3, 5, '#7ad7ff'); R(g, 119, 27 + dd, 1, 2, '#bfe3ff'); } },
      { x: 160, y: 104, w: 156, h: 72, at: 2.7, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#1a1830'); for (let i = 0; i < 3; i++) { const cx = 14 + i * 40, cy = 8 + (i === 1 ? 6 : 0); R(g, cx, cy, 44, 32, '#e8dcc0'); R(g, cx, cy, 44, 2, '#c9b48a'); R(g, cx + 16, cy + 8, 12, 10, '#c01020'); for (let k = 0; k < 4; k++) R(g, cx + 15 + k * 3, cy + 4, 2, 5, '#c01020'); R(g, cx + 6, cy + 24, 32, 1, '#9a8a6a'); }
        for (let i = 0; i < 3; i++) R(g, 24 + i * 40, 46, 22, 26, '#d8b698'); cmHt(g, 0, 0, w, h, '#0a0610', 'd'); } },
    ],
    C: [
      { k: 'n', at: .5, x: 8, y: 8, w: 150, s: '深夜的車站，列車即將駛往「渾回鎮」。' },
      { k: 'n', at: 1.8, x: 8, y: 108, w: 100, s: '「你的父親，還活著。」' },
      { k: 'n', at: 3.0, x: 164, y: 108, w: 148, s: '每個人手上的邀請都一模一樣……只是巧合吧。' },
    ] },
  { // 第 5 頁: 照片
    P: [
      { x: 4, y: 4, w: 190, h: 172, at: 0, hit: 1, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#0a0610'); const px = 62, py = 8, pw = 122, ph = 156; R(g, px - 4, py - 4, pw + 8, ph + 8, '#262b44'); R(g, px - 4, py - 4, pw + 8, 2, '#4a5380');
        R(g, px, py, pw, ph, '#2a1420'); R(g, px, py + 104, pw, 52, '#180a10'); R(g, px + 6, py + 74, 62, 36, '#3a2c3c'); R(g, px + 6, py + 74, 62, 3, '#5a4a60');
        R(g, px + 14, py + 84, 48, 14, '#8a8aa8'); R(g, px + 20, py + 80, 34, 6, '#a8a8c0'); R(g, px + 74, py + 120, 10, 4, '#c85a6a'); R(g, px + 92, py + 126, 6, 5, '#6a7fb0');
        cmCloak(g, px + 92, py + 128, 2, t); cmA(g, .22); R(g, px, py, pw, ph, '#ff1a2a'); cmA(g, 1);
        cmA(g, .12); R(g, px, py + (t * 40) % ph, pw, 3, '#ffffff'); if (hs(Math.floor(t * 14)) > .8) { cmA(g, .3); R(g, px, py + hs(Math.floor(t * 14) * 3) * ph, pw, 2, '#bfe3ff'); } cmA(g, 1);
        R(g, px - 14, py + ph - 24, 22, 34, '#f3c9a0'); R(g, px - 14, py + ph - 24, 22, 3, '#d6a07a'); } },
      { x: 198, y: 4, w: 118, h: 84, at: 1.4, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#1a0510'); cmSpd(g, 60, 42, 22, '#5a1020', t, 24, 90); cmHand(g, 10, 30, 5, 1); cmHt(g, 0, 0, w, h, '#0a0610', 'l'); } },
      { x: 198, y: 92, w: 118, h: 84, at: 2.6, hit: 1, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#12060c'); cmSpd(g, 59, 42, 30, '#ff3b4a', t, 22, 90);
        R(g, 8, 22, 102, 46, '#f3c9a0'); R(g, 4, 10, 110, 16, '#e9edf7'); R(g, 4, 18, 10, 34, '#e9edf7'); R(g, 104, 18, 10, 34, '#e9edf7');
        const pu = 5 - Math.sin(t * 14) * 1; for (const ex of [18, 66]) { R(g, ex, 34, 32, 18, '#f8f4ff'); R(g, ex + 12, 36, 8, 14, '#1a2a50'); R(g, ex + 14, 38, pu / 2, pu / 2, '#7ad7ff'); }
        cmL(g, 14, 28, 50, 34, '#e9edf7', 3); cmL(g, 104, 28, 68, 34, '#e9edf7', 3); R(g, 50, 58, 20, 2, '#b5694c'); } },
    ],
    C: [
      { k: 'fx', at: .2, x: 36, y: 140, s: '嗡——', c: '#7ad7ff', sz: 9, rot: .1 },
      { k: 'n', at: .7, x: 7, y: 10, w: 52, s: '照片裡，母親倒在黑斗篷男人的腳邊。' },
      { k: 'n', at: 1.7, x: 202, y: 8, w: 110, s: '那隻手上的疤，和昨夜的團長一模一樣。' },
      { k: 'fx', at: 2.8, x: 257, y: 150, s: '……！', c: '#ff3b4a', sz: 13, rot: -.06 },
    ] },
  { // 第 6 頁: 覺醒前奏
    P: [
      { x: 4, y: 4, w: 152, h: 172, at: 0, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#140a14'); cmA(g, .1); for (let i = 1; i < 5; i++) cmD(g, 76, 142, 22 * i + Math.sin(t * 4) * 3, '#ff6a1f'); cmA(g, 1);
        cmHero(g, 76, 236, 7, 1);
        const r = Math.min(46, 8 + t * 16); cmA(g, .35); cmD(g, 76, 142, r, '#ff9a1f'); cmA(g, .5); cmD(g, 76, 142, r * .6, '#ffd24a'); cmA(g, .9); cmD(g, 76, 142, r * .28, '#fff6c8'); cmA(g, 1);
        for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832 + hs(i) * .4, l = 14 + Math.min(1, t * .6) * (30 + hs(i * 2) * 40); cmL(g, 76 + Math.cos(a) * r * .5, 142 + Math.sin(a) * r * .5, 76 + Math.cos(a) * (r * .5 + l), 142 + Math.sin(a) * (r * .5 + l), '#ffe27a'); }
        for (let i = 0; i < 24; i++) R(g, 20 + hs(i) * 112, h - (t * 46 + hs(i * 3) * h) % h, 2, 2, i % 2 ? '#ff9a1f' : '#ffe36a'); } },
      { x: 160, y: 4, w: 156, h: 84, at: 1.1, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#1a0a10'); const hv = Math.min(1.05, t * .55), u = Math.min(1, hv); cmA(g, .1 + hv * .12); cmD(g, 78, 44, 62, '#ff6a1f'); cmA(g, .12 + hv * .1); cmD(g, 78, 44, 36, '#ffb02e'); cmA(g, 1);
        cmBlade(g, 8, 20, 142, 74, 7, (q, v) => q < hv ? (q > hv - .12 ? '#fff6c8' : v > .75 ? '#ff3b1f' : '#ff6a1f') : v < .25 ? '#a24bff' : '#2a1d40');
        cmBlade(g, 8, 72, 146, 14, 4, (q, v) => q < hv ? (q > hv - .12 ? '#ffffff' : '#ffd24a') : v < .3 ? '#ffffff' : '#cfe6ff');
        cmL(g, 2, 14, 12, 28, '#e0b030', 3); cmL(g, 2, 66, 12, 78, '#e0b030', 3);
        for (let i = 0; i < 16; i++) { const a = hs(i + Math.floor(t * 12)) * 6.28, d = 3 + hs(i * 2.3) * 12, k = i % 2; R(g, (k ? 8 + 134 * u : 8 + 138 * u) + Math.cos(a) * d, (k ? 20 + 54 * u : 72 - 58 * u) + Math.sin(a) * d, 2, 2, i % 3 ? '#ffe27a' : '#ff6a1f'); }
        cmHt(g, 0, 0, w, h, '#0a0610', 'r'); } },
      { x: 160, y: 92, w: 156, h: 84, at: 2.2, hit: 1, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#12060c'); cmSpd(g, 78, 42, 16, '#ff3b4a', t, 40, 100);
        for (let dy = -18; dy <= 18; dy++) { const hw = Math.floor(58 * Math.sqrt(1 - dy * dy / 361)); R(g, 78 - hw, 42 + dy, hw * 2, 1, Math.abs(dy) > 15 ? '#e8d4c8' : '#f8f0ee'); }
        cmD(g, 78, 42, 17, '#7a1a0a'); cmD(g, 78, 42, 15, '#ff6a1f'); cmD(g, 78, 42, 11, '#ffb02e'); cmD(g, 78, 42, 6, '#12060c');
        for (let i = 0; i < 3; i++) { const fh = Math.round((i === 1 ? 14 : 9) + hs(i + Math.floor(t * 10)) * 6), fx = 72 + i * 6; for (let k = 0; k < fh; k++) { const fw = Math.max(1, Math.round(4 * (1 - k / fh) + .6)); R(g, fx - fw / 2, 46 - k, fw, 1, '#ff9a1f'); if (k < fh * .65) R(g, fx - fw / 4, 46 - k, Math.max(1, fw / 2), 1, '#fff6c8'); } }
        R(g, 88, 33, 3, 3, '#ffffff');
        for (let dx = -60; dx <= 60; dx++) { const k = Math.floor(19 * Math.sqrt(Math.max(0, 1 - dx * dx / 3364))); R(g, 78 + dx, 42 - k - 3, 1, 3, '#18121e'); R(g, 78 + dx, 42 + k, 1, 2, '#18121e'); }
        cmL(g, 18, 22, 138, 6, '#e9edf7', 5); cmL(g, 18, 25, 138, 9, '#aab4d4', 1); } },
    ],
    C: [
      { k: 'n', at: .4, x: 8, y: 8, w: 100, s: '一股灼熱，從胸口迸出。' },
      { k: 'n', at: 1.5, x: 164, y: 8, w: 142, s: '白長刃與黑大劍，在烈焰中重新鍛造。' },
      { k: 'fx', at: 2.4, x: 278, y: 108, s: '轟！', c: '#ffd24a', sz: 16, rot: .1 },
    ] },
  { // 第 7 頁: 鳳凰升起 (三條直幅, 由左到右: 火柱 → 成形 → 破體)
    P: [
      { x: 4, y: 4, w: 100, h: 172, at: 0, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#140a14'); cmA(g, .12); cmD(g, 50, 130, 64, '#ff6a1f'); cmA(g, 1);
        const gr = Math.min(1, t * .7);
        for (let y = 130; y > 130 - 134 * gr; y--) { const k = (130 - y) / 134, ww = 14 * (1 - k * .55) + Math.sin(y * .25 + t * 10) * 2.5, ox = Math.sin(y * .09 + t * 6) * 5 * k;
          R(g, 50 + ox - ww / 2, y, ww, 1, '#ff6a1f'); R(g, 50 + ox - ww * .3, y, ww * .6, 1, '#ffb02e'); R(g, 50 + ox - ww * .14, y, ww * .28, 1, '#fff6c8'); }
        cmHero(g, 50, 208, 6, 1);
        cmA(g, .5); cmD(g, 50, 130, 18 + Math.sin(t * 8) * 2, '#ff9a1f'); cmA(g, .75); cmD(g, 50, 130, 11, '#ffd24a'); cmA(g, 1); cmD(g, 50, 130, 6, '#fff6c8');
        for (let i = 0; i < 7; i++) { const fx = 24 + i * 8.7, fh = 9 + Math.round(hs(i + Math.floor(t * 10)) * 10), base = 140 - Math.abs(fx - 50) * .5; for (let k = 0; k < fh; k++) { const fw = Math.max(1, Math.round(4 * (1 - k / fh) + .5)); R(g, fx - fw / 2, base - k, fw, 1, '#ff9a1f'); if (k < fh * .6) R(g, fx - fw / 4, base - k, Math.max(1, fw / 2), 1, '#fff6c8'); } }
        for (let i = 0; i < 22; i++) R(g, 10 + hs(i) * 80, h - (t * 50 + hs(i * 3) * h) % h, 2, 2, i % 2 ? '#ff9a1f' : '#ffe36a'); } },
      { x: 108, y: 4, w: 100, h: 172, at: 1.2, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#1a0a14'); cmA(g, .16); cmD(g, 50, 80, 56, '#ff6a1f'); cmA(g, .12); cmD(g, 50, 80, 80, '#ff3b1f'); cmA(g, 1);
        const e = 1 - Math.pow(1 - Math.min(1, t / 1.3), 3), dy = Math.round(112 - 118 * e);
        cmA(g, .35 + .5 * e); g.image(cmPhxV('c0', 0, 0), -106, dy); cmA(g, 1);
        cmHero(g, 50, 250, 5, 1);
        for (let i = 0; i < 26; i++) { const u = (t * .8 + hs(i)) % 1; R(g, 50 + (hs(i * 2) - .5) * 70 * (1 - u * .4), 150 - u * 150, 2, 2, ['#ff9a1f', '#ffe36a', '#ff3b1f'][i % 3]); } } },
      { x: 212, y: 4, w: 104, h: 172, at: 2.4, hit: 1, f(g, t, w, h) {
        R(g, 0, 0, w, h, '#2a0a10'); cmSpd(g, 52, 84, 24, '#ff9a1f', t, 20, 110); cmA(g, .22); cmD(g, 52, 84, 60, '#ff6a1f'); cmA(g, 1);
        const e = Math.min(1, t / .5); g.image(cmPhxV('c1', 0, .55), -104, Math.round(14 - 10 * e));
        for (let i = 0; i < 20; i++) R(g, hs(i) * w, h - (t * 70 + hs(i * 3) * h) % h, 2, 2, '#ffe36a'); } },
    ],
    C: [
      { k: 'n', at: .4, x: 8, y: 8, w: 92, s: '火焰，在他體內沸騰。' },
      { k: 'n', at: 1.7, x: 112, y: 8, w: 92, s: '一隻火鳳凰，從他體內竄出。' },
      { k: 'fx', at: 2.6, x: 262, y: 148, s: '嘩——！', c: '#ffd24a', sz: 14, rot: -.1 },
    ] },
  { // 第 8 頁: 火鳳凰降臨 (整頁大圖)
    P: [
      { x: 4, y: 4, w: 312, h: 172, at: 0, hit: 1,
        bg(g, w, h) { for (let y = 0; y < h; y++) { const m = y / h; R(g, 0, y, w, 1, `rgb(${26 + m * 90 | 0},${6 + m * 22 | 0},${16 + m * 4 | 0})`); } cmA(g, .2); cmD(g, 156, 80, 118, '#7a2410'); cmA(g, .2); cmD(g, 156, 80, 78, '#a8341a'); cmA(g, 1); },
        f(g, t, w, h) {
          g.image(cmSpdL(Math.floor(t * 10) % 3), 0, 0);
          cmA(g, .16 + .05 * Math.sin(t * 5)); cmD(g, 156, 80, 82, '#ff6a1f'); cmA(g, .12); cmD(g, 156, 80, 118, '#ff3b1f'); cmA(g, 1);
          g.image(cmPhx([0, 1, 2, 1][Math.floor(t * 8) % 4]), 0, Math.round(Math.sin(t * 4) * 2));
          g.image(cmCache('hero7', 312, 172, cmHeroSp), 0, 0);
          for (let i = 0; i < 16; i++) { const u = (t * 1.6 + hs(i)) % 1, k = i % 2, bx = k ? 176 + 64 * u : 142 - 64 * u, by = k ? 132 - 82 * u : 130 - 82 * u; R(g, bx + (hs(i * 3) - .5) * 6, by - u * 6, 2, 3, ['#ff9a1f', '#ffe36a', '#ff3b1f'][i % 3]); }
          for (let x = 0; x < w; x += 4) { const hh = 14 + hs(x * .7 + Math.floor(t * 10)) * 20; R(g, x, h - hh, 4, hh, '#ff6a1f'); R(g, x, h - hh * .6, 4, hh * .6, '#ffb347'); R(g, x, h - hh * .3, 4, hh * .3, '#fff3a0'); }
          for (let i = 0; i < 34; i++) R(g, hs(i) * w, h - (t * 60 + hs(i * 3) * h) % h, 2, 2, '#ffe36a');
          if (t < .7) { cmA(g, 1 - t / .7); for (let a = 0; a < 6.28; a += .05) R(g, 156 + Math.cos(a) * t * 260, 90 + Math.sin(a) * t * 150, 2, 2, '#fff3a0'); cmA(g, 1); } } },
    ],
    C: [
      { k: 'fx', at: .15, x: 56, y: 44, s: '轟——！！', c: '#ffd24a', sz: 18, rot: -.15 },
      { k: 'big', at: 1.4, y: 14, s: '憤怒的火焰，淬鍊了他手中的雙刃。', c: '#fff3a0', sz: 9 },
      { k: 'n', at: 3.2, x: 8, y: 146, w: 118, s: '原來，這一切都是一個巨大的圈套。' },
    ] },
  { // 第 9 頁: 第一章 · 列車
    P: [
      { x: 4, y: 4, w: 312, h: 172, at: 0, hit: 1,
        bg(g, w, h) {
          cmSky(g, w, 130); for (let x = 0; x < w; x++) { const tp = Math.floor(118 - (pk(x + 30, 110) * .55 + pk(x + 7, 41) * .45) * 46); R(g, x, tp, 1, 130 - tp, '#4a3168'); R(g, x, tp, 1, 1, '#b0709e'); }
          R(g, 0, 132, w, 40, '#2a1f26'); R(g, 0, 130, w, 2, '#cfae7e'); R(g, 0, 132, w, 2, '#a8845a'); for (let x = 3; x < w; x += 7) R(g, x, 130, 1, 4, '#6f5438'); R(g, 0, 150, w, 2, '#17131f');
          cmL(g, 64, 100, 40, 66, '#2a1d40', 4); cmL(g, 66, 98, 56, 101, '#2c3f8f', 3); R(g, 52, 99, 4, 4, '#f3c9a0');
          cmHero(g, 74, 130, 3, 1); cmL(g, 84, 99, 98, 102, '#2c3f8f', 3); R(g, 97, 100, 4, 4, '#f3c9a0'); cmL(g, 100, 102, 138, 66, '#f4f8ff', 2); cmL(g, 96, 100, 104, 108, '#e0b030', 3); cmHt(g, 0, 0, w, h, '#0a0610', 'u'); },
        f(g, t) { cmCube(g, 244, 70 + Math.sin(t * 2) * 3, 30, t); } },
    ],
    C: [
      { k: 'big', at: .9, y: 20, s: '第一章　列車', c: '#ffd24a', sz: 11 },
      { k: 'big', at: 2.3, y: 160, s: '實驗，開始。', c: '#fff3a0', sz: 14 },
    ] },
];

// ---- 控制 ----
function comicStart() { aud(); st = 'comic'; CM.pg = CM.pg || mkG(CMW, CMH, () => {}); CM.i = 0; CM.t = 0; CM.fired = {}; CM.shk = 0; CM.fl = 0;
  CM.jobs = []; CP.forEach((p, pi) => p.P.forEach((q, k) => { if (q.bg) CM.jobs.push(() => cmCache(pi + '_' + k, q.w, q.h, q.bg)); })); // 一幀做一件, 避免卡頓
  for (let i = 0; i < 3; i++) CM.jobs.push(() => cmPhx(i), () => cmSpdL(i)); CM.jobs.push(() => cmPhxV('c0', 0, 0), () => cmPhxV('c1', 0, .55), () => cmCache('hero7', 312, 172, cmHeroSp)); }
function comicEnd() { trainStart(); }                // 漫畫結束 → 從火車車廂裡開始
function cmFull() { const p = CP[CM.i]; let m = 0; for (const q of p.P) m = Math.max(m, q.at + .35); for (const c of p.C) m = Math.max(m, c.at + (c.k === 'fx' || c.k === 'big' ? .7 : .5 + c.s.length / 22)); return m; }
function cmNext() { CM.i++; CM.t = 0; CM.fired = {}; if (CM.i >= CP.length) comicEnd(); }
function comicKey(esc) { // 任意鍵/點擊: 先把本頁顯示完, 再按一次翻下一頁; Esc 直接跳過
  if (esc) { comicEnd(); return; }
  const full = cmFull(); if (CM.t < full) { CP[CM.i].P.forEach((q, k) => { if (q.at > CM.t) CM.fired[k] = 1; }); CM.t = full; } else cmNext();
}

// ---- 繪製 ----
function cmPaint(g, pi, T, live) { // 把第 pi 頁在時間 T 的分格畫到 g (live=true 才觸發音效/震動)
  R(g, 0, 0, CMW, CMH, '#050309');
  CP[pi].P.forEach((q, k) => { const lt = T - q.at; if (lt < 0) return;
    if (live && !CM.fired[k]) { CM.fired[k] = 1; if (q.hit) { CM.shk = .5; CM.fl = .6; sfx('boom'); } else sfx('swing'); }
    const ee = 1 - Math.pow(1 - Math.min(1, lt / .28), 3), ww = Math.ceil(q.w * ee), ctx = g.drawingContext;
    ctx.save(); ctx.beginPath(); ctx.rect(q.x, q.y, ww, q.h); ctx.clip(); g.push(); g.translate(q.x, q.y); if (q.bg) g.image(cmCache(pi + '_' + k, q.w, q.h, q.bg), 0, 0); if (q.f) q.f(g, lt, q.w, q.h); g.pop(); ctx.restore();
    R(g, q.x - 1, q.y - 1, ww + 2, 1, '#f0e8d8'); R(g, q.x - 1, q.y + q.h, ww + 2, 1, '#f0e8d8'); R(g, q.x - 1, q.y - 1, 1, q.h + 2, '#f0e8d8'); R(g, q.x + ww, q.y - 1, 1, q.h + 2, '#f0e8d8'); });
}
function cmWrap(s, maxW) { const out = []; let cur = ''; for (const ch of s) { if (textWidth(cur + ch) > maxW && cur) { out.push(cur); cur = ch; } else cur += ch; } if (cur) out.push(cur); return out; }
function cmText(c, T) { // 字幕: 旁白框 / 對話泡泡 / 音效字 / 標題字 (真實解析度)
  const kx = width / CMW, ky = height / CMH, lt = T - c.at; if (lt < 0) return;
  if (c.k === 'fx' || c.k === 'big') { const pp = 1 + Math.max(0, .25 - lt) * 3; push(); translate((c.x === undefined ? CMW / 2 : c.x) * kx, c.y * ky); rotate(c.rot || 0); scale(pp); textAlign(CENTER, CENTER); textSize(c.sz * ky);
    stroke('#0a0610'); strokeWeight(ky * 1.6); strokeJoin(ROUND); fill(c.c); text(c.s, 0, 0); noStroke(); pop(); return; }
  textSize(6.2 * ky); textAlign(LEFT, TOP); const lh = 8.6 * ky, lines = cmWrap(c.s, (c.w - 6) * kx), bh = (lines.length * 8.6 + 5) * ky, x = c.x * kx, y = c.y * ky, w = c.w * kx;
  const n = Math.min(c.s.length, Math.floor(lt * 22)); if (n > (c._n || 0) && n % 2 === 0) sfx('tick'); c._n = n;
  fill(0, 0, 0, 160); rect(x + 1.2 * kx, y + 1.2 * ky, w, bh);
  stroke('#1b1426'); strokeWeight(Math.max(1, ky * .7));
  if (c.k === 'b') { fill('#ffffff'); triangle(x + w * .3, y + bh - 1, x + w * .3 + 7 * kx, y + bh - 1, c.tx * kx, c.ty * ky); rect(x, y, w, bh, 3 * ky); }
  else { fill('#f3e6b4'); rect(x, y, w, bh); }
  noStroke(); fill('#1b1426'); let rem = n; lines.forEach((ln, i) => { const part = ln.slice(0, Math.max(0, rem)); rem -= ln.length; if (part) text(part, x + 3 * kx, y + (2.5 + i * 8.6) * ky); });
}
function comicDraw(rdt) {
  const job = CM.jobs.shift(); if (job) job();
  CM.t += rdt; if (CM.t > cmFull() + 2.6) { cmNext(); if (st !== 'comic') return; }
  const g = CM.pg, kx = width / CMW, ky = height / CMH;
  cmPaint(g, CM.i, CM.t, true); background('#050309'); push();
  if (CM.shk > 0) { translate(random(-1, 1) * CM.shk * 7, random(-1, 1) * CM.shk * 7); CM.shk = Math.max(0, CM.shk - rdt * 1.6); }
  image(g, 0, 0, width, height); pop();
  for (const c of CP[CM.i].C) cmText(c, CM.t);
  if (CM.fl > 0) { fill(255, 255, 255, CM.fl * 200); rect(0, 0, width, height); CM.fl = Math.max(0, CM.fl - rdt * 2.5); }
  const fa = 1 - Math.min(1, CM.t / .4); if (fa > 0) { fill(5, 3, 9, fa * 255); rect(0, 0, width, height); }
  textSize(4.6 * ky); textAlign(RIGHT, BOTTOM); fill(255, 255, 255, 110); text('按任意鍵繼續　Tab 跳過', (CMW - 5) * kx, (CMH - 3) * ky);
}


// ===================== 題庫匯入 / 管理 =====================
// 題目格式 (每列一題): 科目, 題目, 正解, 錯誤選項1, 錯誤選項2, 錯誤選項3, 解析(選填)
// 讀取優先順序: ① 本機匯入(存在瀏覽器) → ② 網站上的 questions.csv → ③ 程式內建題庫
const BANK_KEY = 'trainboss.bank.v1', QUIZ_T = 7; // QUIZ_T: 每題基本作答秒數 (題目越長會自動加時間)
const BANK_DEFAULT = { subj: SUBJ.slice(), qb: QB.map(a => a.map(q => q.slice())) }; // 內建題庫備份
let BANK = { src: '內建題庫', n: QB.reduce((s, a) => s + a.length, 0) }, USED = {}, QSEL = [], IMP = { open: false, hit: null, ta: null, preview: null };

function bankCells(text) { // 解析 CSV / TSV: 支援引號、引號內換行、"" 跳脫; 自動判斷逗號或 Tab (Excel 貼上是 Tab)
  text = text.replace(/^\uFEFF/, ''); const d = (text.split(/\r?\n/)[0] || '').includes('\t') ? '\t' : ',', rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"' && cur === '') q = true;
    else if (c === d) { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; rows.push(row); row = []; }
    else cur += c; }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
function bankParse(text) { // → { rows: [[科目,題目,正解,錯1,錯2,錯3,解析], ...], err: ['第 N 列: ...'] }
  text = (text || '').trim(); let cells;
  if (/^[\[{]/.test(text)) { // JSON: 陣列的陣列, 或物件陣列 (科目/題目/正解/錯誤選項1~3/解析)
    try { let j = JSON.parse(text); if (!Array.isArray(j)) j = j.questions || j.題庫 || [];
      cells = j.map(o => { if (Array.isArray(o)) return o; const w = o.錯誤選項 || o.wrong || [o.錯誤選項1, o.錯誤選項2, o.錯誤選項3]; return [o.科目 || o.subject || '', o.題目 || o.q || o.question, o.正解 || o.a || o.answer, w[0], w[1], w[2], o.解析 || o.exp || '']; });
    } catch (e) { return { rows: [], err: ['JSON 格式錯誤：' + e.message] }; }
  } else cells = bankCells(text);
  const rows = [], err = [];
  cells.forEach((c, n) => { c = c.map(x => (x == null ? '' : String(x)).trim()); if (c.every(x => !x)) return;
    if (n === 0 && (/^(科目|單元|subject)$/i.test(c[0]) || /^(題目|question)$/i.test(c[1]))) return; // 標題列
    if (c.length < 5) { err.push(`第 ${n + 1} 列：欄位不足`); return; }
    if (c.length === 5) c.unshift('未分類'); // 沒有科目欄: 題目,正解,錯1,錯2,錯3
    const [s, q, a, w1, w2, w3, e] = c, w = [w1, w2, w3];
    if (!q || !a) { err.push(`第 ${n + 1} 列：缺少題目或正解`); return; }
    if (w.some(x => !x)) { err.push(`第 ${n + 1} 列：需要 3 個錯誤選項`); return; }
    if (w.includes(a) || new Set(w).size < 3) { err.push(`第 ${n + 1} 列：選項有重複`); return; }
    rows.push([s || '未分類', q, a, w1, w2, w3, e || '']); });
  return { rows, err };
}
function bankApply(rows, src, save) { // 套用題庫: 依科目分組 (科目順序 = 第一次出現的順序)
  const names = [], map = new Map(); rows.forEach(r => { if (!map.has(r[0])) { map.set(r[0], names.length); names.push(r[0]); } });
  SUBJ.length = 0; QB.length = 0; names.forEach(n => { SUBJ.push(n); QB.push([]); }); rows.forEach(r => QB[map.get(r[0])].push(r.slice(1)));
  BANK = { src, n: rows.length }; bankPlan();
  if (save) { try { localStorage.setItem(BANK_KEY, JSON.stringify({ src, rows })); } catch (e) {} }
}
function bankDefault() { // 內建題庫
  SUBJ.length = 0; SUBJ.push(...BANK_DEFAULT.subj); QB.length = 0; BANK_DEFAULT.qb.forEach(a => QB.push(a.map(q => q.slice())));
  BANK = { src: '內建題庫', n: QB.reduce((s, a) => s + a.length, 0) }; bankPlan();
}
function bankInit() { // 開機: 先看本機匯入, 沒有再讀網站上的 questions.csv, 都沒有就用內建
  try { const o = JSON.parse(localStorage.getItem(BANK_KEY) || 'null'); if (o && o.rows && o.rows.length) { bankApply(o.rows, o.src || '本機匯入', false); return; } } catch (e) {}
  fetch('questions.csv?v=' + Date.now(), { cache: 'no-store' }).then(r => { if (!r.ok) throw 0; return r.text(); })
    .then(s => { const p = bankParse(s); if (p.rows.length) bankApply(p.rows, 'questions.csv', false); }).catch(() => {});
}
function bankRestore() { try { localStorage.removeItem(BANK_KEY); } catch (e) {} bankDefault(); bankInit(); } // 清除本機匯入, 回到網站/內建題庫
function bankPlan() { // 每局開始: 決定 5 個答題站各用哪個科目 (科目超過 5 個時隨機抽 5 個), 並清空「已出過」紀錄
  const idx = QB.map((_, i) => i); if (idx.length > 5) { idx.sort(() => random() - .5); idx.length = 5; } QSEL = idx; USED = {};
}
function startQuiz(i) { // i = 答題站編號 (小遊戲仍依 i 決定); 題目取自 QSEL 對應的科目, 同一局不重複
  const s = QSEL.length ? QSEL[i % QSEL.length] : i % QB.length, pool = QB[s], u = USED[s] || (USED[s] = new Set());
  let cand = pool.filter((_, k) => !u.has(k)); if (!cand.length) { u.clear(); cand = pool.slice(); } // 全出過就重新洗牌
  const q = random(cand); u.add(pool.indexOf(q));
  M = { kind: 'q', i, s, ph: 0, pt: 0, t: 0, T: QUIZ_T + Math.floor(q[0].length / 25), q: q[0], ans: q[1], o: q.slice(1, 5).sort(() => random() - .5), exp: q[5] || QEXP[q[0]] || '', ok: false, sel: -1 }; qOk = true;
}
function txw(s, x, y, maxW, sz, c, maxLines, maxH) { // 自動換行 + 必要時縮小字級, 長題目/長選項也放得下
  maxLines = maxLines || 3; maxH = maxH || 1e9; const tk = String(s).match(/[A-Za-z0-9'’.,!?;:%+\-=\/()]+|\s+|[^]/g) || ['']; let size = sz, lines;
  for (;;) { textSize(size); lines = []; let cur = '';
    for (const w of tk) { if (textWidth(cur + w) > maxW && cur.trim()) { lines.push(cur.trim()); cur = w.trim() ? w : ''; } else cur += w; }
    if (cur.trim()) lines.push(cur.trim());
    if ((lines.length <= maxLines && lines.length * size * 1.25 <= maxH) || size <= 12) break; size -= 2; }
  if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…'; } // 縮到最小仍放不下就截斷
  fill(c || '#fff'); textAlign(CENTER, CENTER); textSize(size); const lh = size * 1.25; lines.forEach((ln, i) => text(ln, x, y + (i - (lines.length - 1) / 2) * lh));
}
function qSkip() { if (st === 'mini' && M && M.kind === 'q' && M.ph === 2 && M.exp && M.pt > .6) { M.pt = 99; return true; } return false; } // 看完解析後可按鍵/點擊略過
function bankHotkey() { if (st === 'title' && (key === 'i' || key === 'I')) { bankOpen(); return true; } return qSkip(); }
function bankClick() { const h = IMP.hit; if (st === 'title' && h && mouseX >= h.x && mouseX <= h.x + h.w && mouseY >= h.y && mouseY <= h.y + h.h) { bankOpen(); return true; } return qSkip(); }
function bankHud() { // 封面左下角: 目前題庫 + 入口 (按 I 或點這行字)
  const s = Math.max(12, height / 38), msg = `題庫：${BANK.src}（${BANK.n} 題）　按 I 匯入／管理`;
  push(); noStroke(); textStyle(NORMAL); textSize(s); textAlign(LEFT, CENTER); const w = textWidth(msg) + 20, h = s * 1.8, y = height - h - 8;
  fill(0, 0, 0, 120); rect(8, y, w, h, 4); fill(255, 255, 255, 210); text(msg, 18, y + h / 2); pop(); IMP.hit = { x: 8, y, w, h };
}
function bankCSV() { // 目前題庫 → CSV 文字 (含 BOM, Excel 開啟中文不會亂碼)
  const q = s => /[",\n\r\t]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s, out = ['科目,題目,正解,錯誤選項1,錯誤選項2,錯誤選項3,解析'];
  SUBJ.forEach((n, i) => QB[i].forEach(r => out.push([n, r[0], r[1], r[2], r[3], r[4], r[5] || ''].map(q).join(','))));
  return '\uFEFF' + out.join('\r\n');
}
function bankReadFile(f) { // 讀檔: 先當 UTF-8, 出現亂碼就改用 Big5 (Excel 的「CSV (逗號分隔)」常是 Big5)
  f.arrayBuffer().then(buf => { let s = new TextDecoder('utf-8').decode(buf); if (s.includes('\uFFFD')) { try { s = new TextDecoder('big5').decode(buf); } catch (e) {} }
    bankOpen(); IMP.ta.value = s; IMP.preview(); });
}
function bankDnD() { // 把檔案拖進視窗也能匯入
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer && e.dataTransfer.files[0]; if (f) bankReadFile(f); });
}
function bankOpen() { // 匯入視窗 (HTML 疊層, 配色沿用遊戲)
  if (IMP.open) return; IMP.open = true;
  const el = (tag, css, txt) => { const e = document.createElement(tag); e.style.cssText = css || ''; if (txt) e.textContent = txt; return e; };
  const wrap = el('div', 'position:fixed;inset:0;z-index:99;background:rgba(7,3,15,.93);display:flex;align-items:center;justify-content:center;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#e8dcc0;');
  const box = el('div', 'width:min(840px,94vw);max-height:92vh;overflow:auto;background:#14102a;border:3px solid #a24bff;box-shadow:0 0 0 3px #07030f,0 0 40px rgba(162,75,255,.35);padding:18px 20px;box-sizing:border-box;');
  const bcss = 'background:#2a2550;color:#f0e8d8;border:2px solid #6a5fb0;padding:8px 14px;margin:8px 8px 0 0;font:inherit;cursor:pointer;';
  const info = el('div', 'margin:4px 0 10px;color:#cfc8ff;'), msg = el('div', 'min-height:22px;margin-top:8px;color:#7dff9a;white-space:pre-wrap;');
  const ta = el('textarea', 'width:100%;height:210px;background:#0b0820;color:#f0e8d8;border:2px solid #6a5fb0;padding:8px;box-sizing:border-box;font:14px/1.5 monospace;resize:vertical;'); ta.placeholder = '科目\t題目\t正解\t錯誤選項1\t錯誤選項2\t錯誤選項3\t解析\n數學\t12 × 8 = ?\t96\t86\t106\t88\t12×10−12×2=96';
  const fi = el('input'); fi.type = 'file'; fi.accept = '.csv,.tsv,.txt,.json'; fi.style.display = 'none';
  const refresh = () => { info.textContent = `目前題庫：${BANK.src}　共 ${BANK.n} 題　科目：${SUBJ.join('、')}`; };
  const say = (t, bad) => { msg.textContent = t; msg.style.color = bad ? '#ff8a8a' : '#7dff9a'; };
  const preview = () => { const p = bankParse(ta.value); if (!ta.value.trim()) return say(''); const subs = new Set(p.rows.map(r => r[0])).size;
    say(`偵測到 ${p.rows.length} 題、${subs} 個科目` + (p.err.length ? `\n有 ${p.err.length} 列無法使用：\n` + p.err.slice(0, 5).join('\n') : ''), !p.rows.length); };
  const close = () => { wrap.remove(); IMP.open = false; IMP.ta = null; IMP.preview = null; };
  const btn = (t, f) => { const b = el('button', bcss, t); b.onclick = f; return b; };
  ta.addEventListener('input', preview); fi.onchange = () => { if (fi.files[0]) bankReadFile(fi.files[0]); fi.value = ''; };
  wrap.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const bar = el('div');
  bar.append(btn('選擇檔案', () => fi.click()), btn('套用題庫', () => { const p = bankParse(ta.value); if (!p.rows.length) return say('沒有可用的題目，請檢查格式。\n' + p.err.slice(0, 5).join('\n'), true);
      bankApply(p.rows, '本機匯入', true); refresh(); say(`已套用 ${p.rows.length} 題（${SUBJ.length} 個科目）。下次開啟仍會使用這份題庫。` + (p.err.length ? `\n另有 ${p.err.length} 列因格式問題被略過。` : '')); }),
    btn('匯出目前題庫', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bankCSV()], { type: 'text/csv;charset=utf-8' })); a.download = 'questions.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }),
    btn('還原（清除本機匯入）', () => { if (confirm('清除本機匯入的題庫，改回網站上的 questions.csv 或內建題庫？')) { bankRestore(); refresh(); say('已還原。若網站上有 questions.csv，會在幾秒內載入。'); } }),
    btn('關閉', close));
  box.append(el('h2', 'margin:0 0 4px;color:#ffd24a;font-size:22px;', '題庫管理'), info,
    el('div', 'font-size:14px;line-height:1.6;color:#cfc8ff;margin-bottom:8px;', '格式（每列一題）：科目、題目、正解、錯誤選項 1、2、3、解析（選填）。可直接從 Excel／Google 試算表複製貼上，或選擇 .csv／.json 檔案，也可以把檔案拖進視窗。'), ta, msg, bar, fi);
  wrap.append(box); document.body.append(wrap); IMP.ta = ta; IMP.preview = preview; refresh(); ta.focus();
}



// =====================================================================
//  第二章：實驗室（捲軸地圖 / 博士戰 / 劇情過場）
//  整段貼在 sketch.js 的「最後面」。
// =====================================================================
const HERO = '主角';   // 對話框裡主角的名字，想改這裡
let CH = 1, camX = 0, ENDMSG = '', CUT = null;
const RUN = { on: false, lw: 2300, lo: 6, hi: 2294, lock: false, bossLock: false, lx: 0, bi: 0, go: 0, goX: 0, z: -1, cl: 0, door: 0, beats: [] };
const ZN = ['保溫倉', '實驗走廊', '培養槽大廳', '異形收容區', '博士的研究室'];
BC.push(['#46ff9a', '#d8ffd0']); BD.push(14);   // 博士的綠色注射器彈幕 (tr = 5)

// ---- 關卡腳本：x = 走到這個位置觸發。想增減內容只改這裡 ----
// t: banner 顯示文字 / wave 一波敵人 [['m',3]=小怪, ['g',1]=巨怪, ['b',1]=煙霧小魔王] / node 答題・事件・商店 / relic 奇物 / boss 博士戰
const LAB_BEATS = [
  { x: 60, t: 'banner', s: '第二章　實驗室' },
  { x: 200, t: 'wave', w: [['m', 3]] },
  { x: 390, t: 'node', n: { t: 'A', i: 0 } },
  { x: 520, t: 'wave', w: [['m', 3], ['g', 1]] },
  { x: 820, t: 'node', n: { t: 'E' } },
  { x: 980, t: 'wave', w: [['g', 2], ['m', 2]] },
  { x: 1190, t: 'node', n: { t: 'A', i: 3 } },
  { x: 1280, t: 'wave', w: [['m', 4], ['g', 1]] },
  { x: 1450, t: 'wave', w: [['b', 1], ['m', 2]] },
  { x: 1700, t: 'relic' },
  { x: 1800, t: 'node', n: { t: 'C' } },
  { x: 1900, t: 'node', n: { t: 'S' } },
  { x: 2025, t: 'boss' }
];

// ---------- 小工具 ----------
const lbK = {}, lbRGB = c => lbK[c] || (lbK[c] = [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]);
const rgba = (hex, a) => { const c = lbRGB(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
const mixA = (A, C, k) => 'rgb(' + (A[0] + (C[0] - A[0]) * k | 0) + ',' + (A[1] + (C[1] - A[1]) * k | 0) + ',' + (A[2] + (C[2] - A[2]) * k | 0) + ')';
const LABPAL = [
  { t: '#081820', b: '#123640', g: '#5fe0ff' },
  { t: '#0e1a1a', b: '#18302c', g: '#9affc8' },
  { t: '#071c14', b: '#0e3a26', g: '#46ff9a' },
  { t: '#1a0b0b', b: '#331414', g: '#ff5a3a' },
  { t: '#0c0714', b: '#1c1030', g: '#ff3a4a' }
];
const zoneIdx = x => Math.max(0, Math.min(4, Math.floor(x / (RUN.lw / 5))));
const pLo = () => RUN.on ? RUN.lo : 6;
const pHi = () => RUN.on ? RUN.hi : (st === 'nb' ? 184 + DX : 128 + DX);

// ---------- 開始第二章 ----------
function runStart() {
  CH = 2; RUN.on = true; RUN.beats = LAB_BEATS.map(b => Object.assign({}, b)); RUN.bi = 0; RUN.lock = false; RUN.bossLock = false; RUN.go = 0; RUN.z = -1; RUN.door = 0; RUN.cl = 0;
  camX = 0; MYS = false; M = null; En = []; Bl = []; proj = []; parts = []; pops = []; sm = [];
  P.x = 40; P.y = GY; P.vy = 0; P.sw = -1; P.cast = -1; P.inv = 0; P.face = 1; P.jc = 0;
  P.hp = P.mhp; P.en = P.men; P.def = P.dmax;                        // 保溫倉替他恢復了狀態
  B = { kind: 'none', x: -999, y: GY - 18, hp: 1, mhp: 1, fl: 0, ch: 0, at: null, phase: 1, form: 'none' };
  st = 'run'; FD = 1; runBounds();
}
function runBounds() {
  if (RUN.lock) { RUN.lo = RUN.lx + 6; RUN.hi = RUN.lx + W - 6; }
  else { RUN.lo = camX + 6; RUN.hi = RUN.lw - 6; }
}
function runCam(dt) {
  if (RUN.lock) camX += (RUN.lx - camX) * Math.min(1, dt * 5);
  else { const tg = constrain(P.x - W * .42, 0, RUN.lw - W); if (tg > camX) camX += (tg - camX) * Math.min(1, dt * 6); }   // 只往右捲
  camX = constrain(camX, 0, RUN.lw - W); runBounds();
}
function runEn(tp, i) {
  // 戰鬥區域已鎖定在目前鏡頭內，敵人直接生成於可見場地，避免落在畫面外後被舊版 184px 邊界擠走。
  const e = mkEn(tp, 0), left = RUN.lx + 42, right = RUN.lx + W - 38;
  const slots = Math.max(1, 4), x = left + (right - left) * ((i % slots) + 1) / (slots + 1);
  e.x = x; e.d = x < P.x ? 1 : -1; e.in = true;
  if (tp === 'g') { e.hp = e.mhp = 300; e.w = 16; e.h = 18; e.v = 24; }
  return e;
}
function runUpdate(dt) {
  if (st !== 'run') return;
  const z = zoneIdx(camX + W / 2);
  if (z !== RUN.z) { if (RUN.z >= 0) { BN = '— ' + ZN[z] + ' —'; bannerT = 1.6; } RUN.z = z; }
  if (RUN.lock) {
    if (!RUN.bossLock && !En.length) { RUN.cl += dt; if (RUN.cl > .9) { RUN.cl = 0; RUN.lock = false; RUN.go = 1; RUN.goX = P.x; sfx('good'); runBounds(); } }
    return;
  }
  if (RUN.go && P.x > RUN.goX + 90) RUN.go = 0;
  const bt = RUN.beats[RUN.bi];
  if (bt && P.x >= bt.x) { RUN.bi++; bt.done = true; runBeat(bt); }
}
function runBeat(bt) {
  if (bt.t === 'banner') { BN = bt.s; bannerT = 2; }
  else if (bt.t === 'wave') {
    RUN.lock = true; RUN.lx = Math.round(camX); runBounds(); BN = '戰鬥！'; bannerT = 1.2; sfx('tele');
    let i = 0; for (const [tp, n] of bt.w) for (let k = 0; k < n; k++, i++) En.push(runEn(tp, i));
  }
  else if (bt.t === 'node') { sfx('pick'); st = 'mini'; startNode(bt.n); }
  else if (bt.t === 'relic') { openRelic(); }
  else if (bt.t === 'boss') {
    RUN.lock = true; RUN.bossLock = true; RUN.lx = RUN.lw - W; camX = RUN.lx; runBounds();
    En = []; Bl = []; proj = []; P.x = RUN.lx + 70; P.y = GY; P.vy = 0; P.face = 1; P.sw = -1; P.cast = -1;
    docMake(); cutStart('docmeet');
  }
}

// ---------- 場景繪製（取代 scene()，鏡頭跟著主角） ----------
function runScene(dt, rdt, frozen) {
  if (!frozen) { runUpdate(dt); if (st === 'run' || st === 'battle') { runCam(dt); updBattle(dt); } if (B.fl > 0) B.fl -= rdt; }
  push(); translate(-Math.floor(camX), 0);
  labBG(); labProps();
  if (B.kind === 'doc' && st !== 'run' && st !== 'mini') drawDoctor();
  drawEnemies();
  for (const p of proj) drawPhoenix(p);
  drawPlayer(); drawBullets();
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l -= rdt; if (p.l <= 0) { parts.splice(i, 1); continue; }
    p.vy += p.g * rdt; p.x += p.vx * rdt; p.y += p.vy * rdt;
    drawingContext.globalAlpha = Math.min(1, p.l / p.m * 1.5); R(null, p.x, p.y, p.s, p.s, p.c); }
  drawingContext.globalAlpha = 1;
  finWorldFx();
  labFG();
  pop();
}

// 視差層：f = 捲動比例, p = 週期。fn(k, 世界x, 所屬區域)
function par(f, p, fn) {
  const off = camX * f, k0 = Math.floor(off / p) - 1, n = Math.ceil(W / p) + 3;
  for (let k = k0; k < k0 + n; k++) fn(k, Math.floor(camX + k * p - off), zoneIdx(Math.max(0, (k * p - W / 2) / f)));
}
function labPal() {
  const seg = RUN.lw / 5, f = (camX + W / 2) / seg, i = Math.max(0, Math.min(4, Math.floor(f))), fr = f - i, a = LABPAL[i], b = LABPAL[Math.min(4, i + 1)];
  const k = i < 4 && fr > .7 ? (fr - .7) / .3 : 0, mx = (u, v) => lbRGB(u).map((c, j) => c + (lbRGB(v)[j] - c) * k);
  return { t: mx(a.t, b.t), b: mx(a.b, b.b) };
}
function labBG() {
  const pl = finPal(labPal()), cx = Math.floor(camX);
  for (let y = 0; y < GY + 4; y += 6) R(null, cx, y, W + 1, 6, mixA(pl.t, pl.b, Math.min(1, y / GY)));
  finRain();
  labDeep();
  par(.25, 48, (k, x) => {
    R(null, x, 15, 1, GY - 15, 'rgba(0,0,0,.32)');
    if (hs(k * 2.3) > .55) R(null, x + 6, 40 + (k & 3) * 9, 28, 2, 'rgba(255,255,255,.06)');
    if (hs(k * 4.1) > .72) R(null, x + 12, GY - 24, 18, 1, 'rgba(140,220,255,.08)');
  });
  R(null, cx, 0, W + 1, 14, '#06090c'); R(null, cx, 14, W + 1, 1, '#2d3f48');
  R(null, cx, 4, W + 1, 3, '#1a252b'); R(null, cx, 4, W + 1, 1, '#48626c'); R(null, cx, 9, W + 1, 2, '#141c21');
  par(.5, 56, (k, x) => { R(null, x, 0, 3, 14, '#10181c'); R(null, x + 1, 10, 1, 4, '#364a52'); });
  par(.6, 70, (k, x, z) => labProp(z, k, x));
  par(.7, 96, (k, x, z) => {
    const fl = hs(k * 1.9) > .8 ? (Math.sin(t * 25 + k) > 0 ? 1 : .2) : 1, c = FIN.red > .3 ? '#ff3a4a' : z === 3 ? '#ff4030' : z === 4 ? '#ff3a4a' : '#e8fff4';
    R(null, x - 1, 15, 2, 4, '#1a2428'); R(null, x - 5, 19, 10, 3, '#4e646c'); R(null, x - 4, 22, 8, 1.4, c);
    fill(rgba(c, .11 * fl)); triangle(x - 4, 22, x + 4, 22, x + 32, GY); triangle(x - 4, 22, x + 4, 22, x - 32, GY);
    fill(rgba(c, .05 * fl)); ellipse(x, GY - 1, 44, 5);
  });
  R(null, cx, GY, W + 1, 2, '#627a84'); R(null, cx, GY + 2, W + 1, 2, '#2a383e');
  R(null, cx, GY + 4, W + 1, 8, '#10181c');
  for (let x = Math.floor(cx / 6) * 6; x < cx + W + 6; x += 6) R(null, x, GY + 4, 1, 8, '#1e2e36');
  R(null, cx, GY + 12, W + 1, 1, '#445a64'); R(null, cx, GY + 13, W + 1, H - GY - 13, '#05080a');
  const pg = LABPAL[zoneIdx(camX + W / 2)].g;
  par(.8, 52, (k, x) => { R(null, x, GY + 20 + (k & 1) * 12, 40, 3, '#0e171b'); R(null, x, GY + 20 + (k & 1) * 12, 40, 1, '#263840'); R(null, x + 6, GY + 14, 3, 8 + (k & 1) * 12, '#0e171b'); });
  R(null, cx, GY + 42, W + 1, 1.2, rgba(pg, .4 + .12 * Math.sin(t * 2))); R(null, cx, GY + 43, W + 1, 2, rgba(pg, .14));
  par(.7, 80, (k, x) => { const r = 11 + (k & 1) * 3; fill('#0b1316'); ellipse(x, GY + 40, r * 2, r * 2); fill('#030506'); ellipse(x, GY + 40, r, r); for (let i = 0; i < 6; i++) { const a = t * (k & 1 ? .8 : -.6) + i * 1.047; R(null, x + Math.cos(a) * (r + 1) - 1, GY + 40 + Math.sin(a) * (r + 1) - 1, 3, 3, '#0e181c'); } });
}
function labProp(z, k, x) {
  const h = hs(k * 3.7 + z), gl = LABPAL[z].g, by = GY - 3;
  if (z === 0) {
    R(null, x - 12, by - 60, 24, 60, '#0a1418'); R(null, x - 10, by - 58, 20, 54, rgba(gl, .2 + .08 * Math.sin(t * 2 + k)));
    if (h > .45) { R(null, x - 3, by - 46, 6, 6, '#9fc4ce'); R(null, x - 4, by - 40, 8, 26, '#7696a0'); R(null, x - 3, by - 14, 2, 10, '#587078'); R(null, x + 1, by - 14, 2, 10, '#587078'); }
    R(null, x - 12, by - 62, 24, 3, '#324650'); R(null, x - 12, by - 3, 24, 3, '#324650'); R(null, x - 10, by - 58, 1.2, 54, 'rgba(255,255,255,.18)'); R(null, x + 6, by - 52, 2.2, 2.2, h > .5 ? '#46ff9a' : '#ff4a4a');
  } else if (z === 1) {
    if (h > .5) {
      R(null, x - 14, by - 46, 28, 46, '#121c20'); R(null, x - 12, by - 44, 11, 44, '#1d2b31'); R(null, x + 1, by - 44, 11, 44, '#1a272d'); R(null, x - 1, by - 44, 2, 44, '#0a1012');
      for (let i = 0; i < 5; i++) R(null, x - 14 + i * 6, by - 8, 3, 4, i % 2 ? '#d1a42b' : '#1a1a1a');
      R(null, x + 11, by - 30, 2.2, 2.2, h > .75 ? '#46ff9a' : '#ff3a3a');
    } else {
      R(null, x - 15, by - 42, 30, 22, '#0c1418');
      for (let i = 0; i < 3; i++) { R(null, x - 13 + i * 9, by - 40, 8, 18, '#07261c'); for (let j = 0; j < 4; j++) R(null, x - 12 + i * 9, by - 38 + j * 4, 3 + ((((t * 5) | 0) + i + j * 2) % 3), 1.2, rgba(gl, .72)); }
    }
  } else if (z === 2) {
    R(null, x - 13, by - 68, 26, 4, '#1e3036'); R(null, x - 2, 14, 4, by - 82, '#16242a');
    R(null, x - 12, by - 64, 24, 58, rgba(gl, .24)); R(null, x - 12, by - 64, 2, 58, 'rgba(255,255,255,.2)');
    R(null, x - 14, by - 6, 28, 6, '#1e3036'); R(null, x - 14, by - 6, 28, 1.2, '#445e68');
    fill(rgba(gl, .14)); ellipse(x, by - 34, 36, 58);
    if (h > .3) { const cy = by - 34 + Math.sin(t * 1.2 + k) * 4; R(null, x - 4, cy - 9, 8, 7, '#031008'); R(null, x - 6, cy - 2, 12, 12, '#031008'); R(null, x - 2, cy - 7, 1.2, 1.2, '#ff3a3a'); R(null, x + 1, cy - 7, 1.2, 1.2, '#ff3a3a'); if (h > .65) { R(null, x - 10, cy, 4, 2, '#031008'); R(null, x + 6, cy + 2, 4, 2, '#031008'); } }
    for (let i = 0; i < 6; i++) R(null, x - 9 + i * 3.6, by - 8 - ((t * (8 + i * 3) + k * 13 + i * 17) % 52), 2, 2, 'rgba(255,255,255,.45)');
  } else if (z === 3) {
    R(null, x - 14, by - 46, 28, 46, '#0a0d10'); R(null, x - 13, by - 45, 26, 40, rgba(gl, .06));
    for (let i = 0; i < 6; i++) R(null, x - 13 + i * 5, by - 46, 2, 46, '#2f383e');
    R(null, x - 14, by - 46, 28, 3, '#3f4d54'); R(null, x - 14, by - 3, 28, 3, '#3f4d54');
    if (h > .35 && Math.sin(t * .8 + k * 2) > -.8) { R(null, x - 5, by - 28, 3.2, 2.2, '#ff3a2a'); R(null, x + 2, by - 28, 3.2, 2.2, '#ff3a2a'); fill(rgba('#ff2a1a', .22)); ellipse(x, by - 27, 24, 9); }
  } else {
    R(null, x - 6, 14, 12, by - 14, '#0a0612'); R(null, x - 6, 14, 1.2, by - 14, rgba(gl, .58)); R(null, x + 5, 14, 1.2, by - 14, '#361448');
    R(null, x - 1, 30 + ((h * 40) | 0), 2, 12, rgba(gl, .65 + .3 * Math.sin(t * 3 + k)));
    if (h > .5) { R(null, x - 22, 40, 14, 9, '#0c0610'); R(null, x - 21, 41, 12, 7, '#2a0a1a'); R(null, x - 20, 43, 8, 1.2, rgba(gl, .75)); }
  }
}
function labProps() {   // 世界固定的物件：起點保溫倉、各節點的互動物、博士房門
  const by = GY;
  if (camX < 140) {     // 打開的保溫倉
    R(null, 18, by - 58, 24, 58, '#0a1418'); R(null, 20, by - 56, 20, 52, rgba('#5fe0ff', .1)); R(null, 16, by - 74, 28, 5, '#2a3c44'); R(null, 16, by - 3, 28, 3, '#2a3c44');
    for (let i = 0; i < 3; i++) R(null, 24 + i * 6, by - 4 - ((t * 20 + i * 9) % 20), 1, 2, 'rgba(180,240,255,.5)');
  }
  for (const bt of RUN.beats) {
    if (bt.x < camX - 30 || bt.x > camX + W + 30) continue;
    const on = !bt.done;
    if (bt.t === 'node' && bt.n.t === 'A') {          // 資料終端機
      R(null, bt.x - 8, by - 24, 16, 24, '#18242a'); R(null, bt.x - 8, by - 24, 16, 2, '#3a505a'); R(null, bt.x - 6, by - 21, 12, 9, on ? '#0a3a28' : '#0a1612');
      if (on) { for (let j = 0; j < 4; j++) R(null, bt.x - 5, by - 20 + j * 2, 4 + ((((t * 6) | 0) + j * 2) % 5), 1, '#46ff9a'); fill(rgba('#46ff9a', .12 + .05 * Math.sin(t * 4))); ellipse(bt.x, by - 16, 40, 28); }
      R(null, bt.x - 6, by - 9, 12, 3, '#0f181c'); R(null, bt.x - 5, by - 8, 2, 1, '#d1a42b');
    } else if (bt.t === 'node' && bt.n.t === 'E') {   // 發出異光的門縫
      R(null, bt.x - 10, by - 34, 20, 34, '#10181c'); R(null, bt.x - 8, by - 32, 16, 32, on ? '#3a2a0a' : '#0a0e10');
      if (on) { fill(rgba('#ffb040', .16 + .06 * Math.sin(t * 5))); ellipse(bt.x, by - 16, 44, 36); R(null, bt.x - 1, by - 30, 2, 28, '#ffcf70'); }
    } else if (bt.t === 'node' && bt.n.t === 'S') {   // 補給櫃
      R(null, bt.x - 9, by - 28, 18, 28, '#2a3b44'); R(null, bt.x - 9, by - 28, 18, 2, '#4a6270');
      for (let j = 0; j < 3; j++) { R(null, bt.x - 7, by - 24 + j * 8, 14, 1, '#0f181c'); R(null, bt.x - 6 + j * 4, by - 22 + j * 8, 3, 5, on ? '#3aa0ff' : '#223038'); }
      if (on) { fill(rgba('#3aa0ff', .1)); ellipse(bt.x, by - 14, 36, 34); }
    } else if (bt.t === 'relic') {                    // 發光的奇物容器
      R(null, bt.x - 5, by - 8, 10, 8, '#2a3b44'); R(null, bt.x - 5, by - 8, 10, 2, '#4a6270');
      if (on) { const fy = by - 15 + Math.sin(t * 3) * 2; fill(rgba('#ffd24a', .2)); ellipse(bt.x, fy, 26, 26); R(null, bt.x - 3, fy - 3, 6, 6, '#ffd24a'); R(null, bt.x - 1, fy - 5, 2, 2, '#fff3a0'); }
    }
  }
  // 博士房間的大門
  const dx = RUN.lw - 30, o = RUN.door * 11;
  R(null, dx - 14, by - 56, 28, 56, '#0c0c12'); R(null, dx - 12, by - 54, 24, 54, '#1a0e1e');
  if (o > 0) { fill(rgba('#e8fff8', .18)); ellipse(dx, by - 28, 60, 70); R(null, dx - o, by - 54, o * 2, 54, '#e8fff8'); }
  R(null, dx - 12, by - 54, 12 - o, 54, '#2a1a32'); R(null, dx + o, by - 54, 12 - o, 54, '#2a1a32'); R(null, dx - 12, by - 58, 24, 2, Math.sin(t * 6) > 0 ? '#ff2a3a' : '#601018');
}
function labFG() {
  labAmbient();
  labNear();
  finOverlay();      // 前景：工業欄杆、電纜剪影、警戒掃描光與互動氣流粒子
  const cx = Math.floor(camX), z = zoneIdx(camX + W / 2), pg = LABPAL[z].g;
  // 懸浮生物螢光孢子／微塵粒子（隨區域主題變色）
  for (let i = 0; i < 16; i++) {
    const px = cx + mod(hs(i * 11.3) * W + Math.sin(t * .7 + i * 1.9) * 14 - camX * .18, W);
    const py = 18 + mod(hs(i * 7.9) * (GY - 22) - t * (3 + (i % 3) * 1.4), GY - 22);
    const al = .18 + .18 * Math.sin(t * 2.8 + i * 2.3);
    drawingContext.globalAlpha = al;
    R(null, px, py, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1, i % 3 === 0 ? '#ffffff' : pg);
  }
  drawingContext.globalAlpha = 1;

  // 角色移動、跳躍、衝刺或揮砍時與金屬地板產生的互動氣流與火星
  if (P && (P.mv !== 0 || P.dd > 0 || P.sw >= 0 || Math.abs(P.vy) > 30) && random() < .42) {
    const dir = P.mv || P.face || 1;
    parts.push({
      x: P.x - dir * random(2, 8),
      y: Math.min(GY - 1, P.y - random(1, 5)),
      vx: -dir * random(18, 46) + random(-8, 8),
      vy: -random(8, 26),
      l: .32, m: .32,
      c: P.dd > 0 ? '#9fe8ff' : (P.sw >= 0 ? '#ffd24a' : pg),
      s: random() < .35 ? 2 : 1,
      g: 45
    });
  }

  // 前景視差層：重型欄杆、警告斜紋與垂吊電纜剪影
  par(1.4, 150, (k, x) => {
    R(null, x, GY + 14, 4, H - GY - 14, '#030507');
    R(null, x - 36, GY + 30, 76, 2, '#06090c');
    R(null, x - 36, GY + 30, 76, 1, '#22343c');
    // 警告黃黑標記塊
    R(null, x - 1, GY + 22, 6, 3, '#1a1408');
    R(null, x, GY + 22, 2, 3, '#c89a28');
    R(null, x + 3, GY + 22, 2, 3, '#c89a28');
    // 偶爾垂落的上方電纜剪影
    if (k % 2 === 0) {
      R(null, x + 24, 0, 2, 16, '#04070a');
      R(null, x + 25, 16, 1, 7, '#18242a');
    }
  });

  // 高危區域（第3、4區或終末紅化時）前景警戒掃描微光
  if (z >= 3 || FIN.red > .2) {
    const scanAl = (.04 + .03 * Math.sin(t * 4.5));
    drawingContext.globalAlpha = scanAl;
    R(null, cx, 14, W, GY - 14, '#ff2a3a');
    drawingContext.globalAlpha = 1;
  }

  R(null, cx, 0, 22, H, 'rgba(0,0,0,.22)');
  R(null, cx + W - 22, 0, 22, H, 'rgba(0,0,0,.22)');
}

// ---------- 巨怪（實驗失敗品） ----------
function drawBrute(e) {
  const x = Math.floor(e.x), y = Math.floor(e.y), f = e.f > 0, d = e.d || 1, bob = Math.round(Math.sin(e.ph * .8)), w = Math.floor(e.ph / 2) % 2;
  const sk = f ? '#ffffff' : '#5f7d66', sd = f ? '#ffffff' : '#3f5a48', dk = f ? '#ffffff' : '#1a2620', ps = f ? '#ffffff' : '#2a2f3a', hl = f ? '#ffffff' : '#86a88c';
  R(null, x - 5, y - 6, 4, 6 - w, ps); R(null, x + 1, y - 6, 4, 5 + w, ps); R(null, x - 6, y - 1 - w, 5, 2, dk); R(null, x + 1, y - 1 + w, 5, 2, dk);
  R(null, x - 7, y - 15 + bob, 14, 10, sk); R(null, x - 7, y - 15 + bob, 14, 2, hl); R(null, x - 7, y - 7 + bob, 14, 2, sd);
  R(null, x - 2, y - 13 + bob, 1, 6, dk); R(null, x + 2, y - 12 + bob, 1, 5, dk);            // 縫線
  const ax = d > 0 ? x + 6 : x - 11;                                                          // 巨臂
  R(null, ax, y - 14 + bob, 5, 12 + w, sk); R(null, ax, y - 14 + bob, 5, 2, hl); R(null, ax - 1, y - 3 + w, 7, 4, sd);
  R(null, d > 0 ? x - 10 : x + 7, y - 13 + bob, 3, 8, sd);                                    // 小手臂
  R(null, x - 3 + d * 2, y - 20 + bob, 6, 6, sk); R(null, x - 3 + d * 2, y - 20 + bob, 6, 1, hl); // 頭
  R(null, x + d * 3, y - 18 + bob, 2, 2, f ? '#ffffff' : '#ffd24a'); R(null, x + d * 3, y - 18 + bob, 1, 1, '#a02010');
  R(null, x - 7, y - 11 + bob, 14, 1, '#7a6a4a');                                            // 束縛帶
}
function drawEnemies() {
  for (const e of En) { if (e.st > 0) continue; enDrawFx(e);
    if (e.tp === 'X') continue;
    const bw = e.tp === 'b' ? 28 : e.tp === 'g' ? 18 : e.tp === 'z' ? 6 + (3 - (e.gen || 0)) * 3 : 12, by = e.tp === 'b' ? e.y - e.h - 8 : e.tp === 'z' ? e.y - e.h - 5 : e.y - (e.tp === 'g' ? 26 : e.tp === 's' ? 25 : 16), x = Math.floor(e.x - bw / 2);
    R(null, x - 1, by - 1, bw + 2, 4, '#0a0610'); R(null, x, by, bw, 2, '#3a1020'); R(null, x, by, Math.max(0, bw * e.hp / e.mhp), 2, '#e8445a'); R(null, x, by, Math.max(0, bw * e.hp / e.mhp), 1, '#ff8a98'); }
}

// ---------- 博士 ----------
function hurtDoctor(d, x, y, big) {
  if (!B || B.kind !== 'doc' || B.hp <= 0 || B.fin) return;
  // 鎖血：傷害 >= 目前血量時，血量鎖在 1 滴（博士不會被一擊打死，才能走完所有階段）
  const raw = Math.max(1, Math.round(d)), lock = raw >= B.hp, dealt = lock ? Math.max(0, B.hp - 1) : raw;
  B.hp = lock ? 1 : B.hp - raw; B.fl = .12;
  if (lock) pops.push({ x, y: y - 22, t: 0, s: '鎖血！', c: '#ffd24a' });
  if (big && P.burnDmg > 0) { B.burn = 3; B.burnTick = 0; }
  hst = big ? .1 : .05; sh = big ? 4 : 2;
  pops.push({ x, y: y - 8, t: 0, s: dealt + '' });
  burst(x, y, big ? 65 : 18, ['#ff3b1f', '#ff9a1f', '#ffe36a', '#ffffff'], big ? 90 : 60);
  sfx(big ? 'boom' : 'hit');
}
function docMake() {
  const bx = RUN.lx + W - 52;
  B = { kind: 'doc', x: bx, bx, y: GY - 18, hp: 3200, mhp: 3200, fl: 0, ch: 0, cd: 1, at: null, phase: 1, form: 'doc', s: 'idle', sT: 0, vis: 1, face: -1, n: 0, hz: [], last: '', hit: false };
}
function docStart() {
  st = 'battle'; BN = '博士戰'; bannerT = 1.6; B.cd = 1.2; B.s = 'idle'; sfx('tele');
  proj.push({ x: P.x + 16, y: P.y - 18, vx: 90, dir: 1, t: 0, hit: [], dmg: 1, big: true });   // 主角那一劍：特大火鳳凰
  burst(P.x + 16, P.y - 18, 40, ['#ff3b1f', '#ff9a1f', '#ffe36a', '#ffffff'], 90); sh = 3;
}
function docDown() {
  B.hp = 0; B.s = 'down'; B.vis = 1; B.hz = []; Bl = []; En = []; hst = .25; sh = 6; sfx('boom');
  burst(B.x, B.y, 80, ['#46ff9a', '#ffffff', '#ff4a6a'], 100); cutStart('docdown');
}
function updBullets(dt) {
  for (let i = Bl.length - 1; i >= 0; i--) { const b = Bl[i]; b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.x < camX - 6 || b.x > camX + W + 6 || b.y < -6 || b.y > GY + 3) { Bl.splice(i, 1); continue; }
    if (P.inv <= 0 && Math.abs(b.x - P.x) < 3.5 && Math.abs(b.y - (P.y - 15)) < 13) { hitPlayer(BD[b.tr]); Bl.splice(i, 1); } }
}
// 博士外型：黑斗篷、紅眼、有疤的手握著綠色注射器。pose: 0 待機 1 施法 2 蓄力 3 跪倒 4 按按鈕
function docSprite(cx, fy, face, vis, pose, tm) {
  const a = drawingContext, top = fy - 34 + (pose === 3 ? 9 : 0), rows = pose === 3 ? 25 : 34, ex = cx + face * 2;
  a.globalAlpha = vis * .22; fill('#ff2030'); ellipse(cx, top + 17, 28, 36); a.globalAlpha = vis;
  for (let r = 0; r < rows; r++) {
    const hw = Math.round(r < 2 ? 2 + r : r < 11 ? 5 : r < 14 ? 6 + (r - 11) * 1.5 : 9 + (r - 14) * .22), wv = r > rows - 6 ? Math.round(Math.sin(tm * 5.5 + r * .85) * 1.6) : 0;
    R(null, cx - hw + wv, top + r, hw * 2, 1, r % 5 === 3 ? '#1c0f24' : '#0a060c');
    if (r > 2) R(null, cx + hw - 1 + wv, top + r, 1.2, 1, r < 20 ? '#c42234' : '#5e101c');
  }
  R(null, ex - 4, top + 4, 8, 7, '#000000');
  a.globalAlpha = vis * .48; fill('#ff2030'); ellipse(ex, top + 7, 14, 5.5); a.globalAlpha = vis;
  R(null, ex - 3, top + 7, 2.2, 1.2, '#ff2a3a'); R(null, ex + 1, top + 7, 2.2, 1.2, '#ff2a3a'); R(null, ex - 3, top + 7, 1.1, 1.1, '#ffd0c0');
  const hx = cx + face * 10, hy = top + 18 - (pose === 1 ? 8 : pose === 2 ? 5 : 0);
  R(null, face > 0 ? cx + 4 : cx - 10, top + 15, 6, 4, '#0a060c');
  R(null, hx - 1, hy, 3.2, 3.2, '#d8b49a'); R(null, hx - 1, hy, 1.1, 1.1, '#8a5a4c'); R(null, hx + 1, hy + 2, 1.1, 1.1, '#8a5a4c');
  if (pose === 4) { R(null, hx + face * 2, hy, 4, 3, '#1e2428'); R(null, hx + face * 2, hy, 1.2, 1.2, tm % .6 < .3 ? '#ff3030' : '#601010'); }
  else if (pose !== 3) {
    const x0 = face > 0 ? hx + 2 : hx - 8;
    R(null, x0, hy, 7, 2.2, '#cfe6f0'); R(null, x0 + 1, hy, 4.2, 2.2, '#46ff9a'); R(null, face > 0 ? x0 - 2 : x0 + 7, hy, 2, 2, '#8a9aa2'); R(null, face > 0 ? x0 + 7 : x0 - 3, hy, 3, 1.2, '#e8e8e8');
    if (pose === 1) { a.globalAlpha = vis * .55; fill('#46ff9a'); ellipse(face > 0 ? x0 + 9 : x0 - 3, hy, 12, 12); a.globalAlpha = vis; }
  }
  a.globalAlpha = 1;
}
function drawDoctor() {
  const D = B, cx = Math.floor(D.x), down = D.s === 'down', fy = Math.floor(GY + 1 - (D.air || 0) + (down ? 0 : -3 + Math.sin(t * 2) * 1.5)), a = drawingContext;
  for (const h of D.hz || []) {
    if (h.k === 'rain') { a.globalAlpha = .25 + .25 * Math.sin(t * 30); R(null, h.x - 1, 0, 2, GY, '#ff3a4a'); a.globalAlpha = .8; R(null, h.x - 3, GY - 3, 6, 3, '#ff3a4a'); a.globalAlpha = 1; }
    else { const on = h.t <= 0; a.globalAlpha = on ? .55 : .25 + .2 * Math.sin(t * 20); fill(on ? '#46ff9a' : '#ff3a4a'); ellipse(h.x, GY + 1, h.w, 6); a.globalAlpha = 1;
      if (on) for (let i = 0; i < 3; i++) R(null, h.x - 8 + i * 8, GY - ((t * 14 + i * 5) % 8), 2, 2, '#b8ffd8'); }
  }
  let pose = 0;
  if (down) pose = 3; else if (D.s === 'spread') pose = D.sT < .55 ? 1 : 0; else if (D.s === 'summon' || D.s === 'pool' || D.s === 'rain') pose = 1; else if (D.s === 'vanish' && D.n === 1) pose = 2;
  if (D.s === 'vanish' && D.n === 1 && D.sT > .25 && D.sT < .85) { a.globalAlpha = .35 + .3 * Math.sin(t * 40); const x0 = D.face > 0 ? cx + 4 : cx - 40; R(null, x0, fy - 22, 36, 2, '#ff2a3a'); R(null, x0, fy - 18, 36, 1, '#ff8a8a'); a.globalAlpha = 1; }
  if (D.pose !== undefined) pose = D.pose; else if (D.s === 'wave') pose = D.sT < .7 ? 2 : 0;
  R(null, cx - 9, GY, 18 - Math.min(10, (D.air || 0) / 8), 1, 'rgba(0,0,0,.4)');
  if (D.wing > 0) docWings(cx, fy, D.wing, D.face);
  docSprite(cx, fy, D.face, D.vis, pose, t);
  if (D.fl > 0) { a.globalAlpha = .45; fill('#ffffff'); ellipse(cx, fy - 17, 22, 36); a.globalAlpha = 1; }
}

// ---------- 劇情過場（文字 + 背景，之後想換成漫畫只要改 CUTS 與 cutBG） ----------
const CUTS = {
  ch1end: { bg: 'boom', L: [
    { s: '魔王方塊在火焰中碎裂。' },
    { s: '下一秒，整節車廂劇烈震動——', fx: () => { sh = 6; sfx('boom'); } },
    { s: '爆炸吞沒了一切。', fx: () => { sh = 8; sfx('boom'); } },
    { bg: 'black', s: '……' },
    { bg: 'black', s: '（意識漸漸遠去）' }],
    done: () => { if (HUBCH === 1 && hubFinish(true)) return; cutStart('ch2wake'); } },
  ch2wake: { bg: 'pod', L: [
    { s: '冰冷。' },
    { s: '不知過了多久，他在冰冷的液體中睜開了眼睛。' },
    { w: HERO, s: '這裡是……保溫倉？' },
    { s: '蓋板緩緩開啟，刺眼的白光灑了下來。', fx: () => sfx('tele') },
    { card: ['第二章', '實驗室'] }],
    done: () => runStart() },
  docmeet: { bg: 'scene', L: [
    { w: '團長', s: '真是一日不見如隔三秋啊。' },
    { w: '團長', s: '你現在的模樣，我都快分不清誰是怪物了。' },
    { w: '團長', s: '好好感謝我吧，要不是我，你早就死在那台列車下了。' },
    { s: '主角終於明白——眼前這個穿著黑斗篷的人，就是這座實驗室的主人，「博士」。' },
    { s: '主角一語不發，劍輕輕一揮。', fx: () => sfx('phx') }],
    done: () => docStart() },
  docdown: { bg: 'scene', L: [
    { s: '博士單膝跪地，嘴角卻仍掛著笑。' },
    { w: '博士', s: '咳……你以為，這樣就結束了？' },
    { s: '他身後的大門，緩緩開啟。', fx: () => { RUN.door = .01; sfx('tele'); } },
    { bg: 'father', reveal: true, s: '冰冷的手術台上，躺著一個再熟悉不過的身影。' },
    { bg: 'father', s: '——父親。' },
    { bg: 'father', pose: 4, s: '博士伸手，按下了口袋中的按鈕。', fx: () => sfx('boom') },
    { bg: 'father', pose: 4, inj: true, s: '一針綠色的液體，注入了父親的身體。', fx: () => sfx('tele') },
    { bg: 'father', pose: 4, inj: true, s: '……' }],
    done: () => { if (HUBCH === 2 && hubFinish(true)) return; cutStart('ch3a'); } }
};
function cutStart(key) {
  vnReset();
  CUT = { key, c: CUTS[key], i: 0, t: 0, _n: 0 }; st = 'cut'; FD = key === 'ch1end' ? 0 : 1;
  const l = CUT.c.L[0]; if (l.fx) l.fx();
}
function cutNext() {
  CUT.i++; CUT.t = 0; CUT._n = 0;
  if (CUT.i >= CUT.c.L.length) { const d = CUT.c.done; CUT = null; d(); return; }
  const l = CUT.c.L[CUT.i]; if (l.fx) l.fx();
}
function cutKey(esc) {
  if (!CUT) return;
  if (esc) { const d = CUT.c.done; CUT = null; d(); return; }
  const L = CUT.c.L[CUT.i]; if (L.card) return;
  if (CUT.t * 28 < L.s.length) CUT.t = 99; else cutNext();
}
function cutDraw(rdt) {
  if (!CUT) return;
  const C = CUT.c, L = C.L[CUT.i], bg = L.bg || C.bg; CUT.t += rdt;
  background(0);
  push(); scale(SX, SY);
  if (sh > 0) { translate(random(-sh, sh), random(-sh, sh)); sh = Math.max(0, sh - rdt * 14); }
  cutBG(bg, L, CUT.t, rdt);
  pop();
  push(); scale(width / 768, height / 432);
  if (L.card) {
    const a = Math.min(1, CUT.t / .6);
    titleCard(L.card, CUT.t);
    if (CUT.t > 3.2) { pop(); cutNext(); return; }
  } else {
    const n = Math.min(L.s.length, Math.floor(CUT.t * 28));
    if (n > CUT._n && n % 3 === 0) sfx('tick'); CUT._n = n;
    if (!vnDraw(L, CUT.t) && L.w) cutPortrait(L.w, CUT.t, L);
    noStroke(); fill(6, 4, 12, 228); rect(40, 296, 688, 116, 10);
    stroke('#a82030'); strokeWeight(2); noFill(); rect(40, 296, 688, 116, 10); noStroke();
    if (L.w) { const nw = 28 + L.w.length * 24, nx = vnRight(L) ? 712 - nw : 56; fill('#a82030'); rect(nx, 280, nw, 30, 6); tx(L.w, nx + 14, 295, 20, '#ffffff', LEFT); }
    textSize(26); textAlign(LEFT, TOP); fill('#f0e8e0');
    let rem = n; cmWrap(L.s, 640).forEach((ln, i) => { const part = ln.slice(0, Math.max(0, rem)); rem -= ln.length; if (part) text(part, 62, 322 + i * 36); });
    if (n >= L.s.length && Math.floor(t * 2) % 2) tx('▼', 704, 392, 18, '#ffd24a');
    tx('Tab 跳過', 722, 424, 13, 'rgba(255,255,255,.4)', RIGHT);
  }
  pop();
  if (FD > 0) { FD = Math.max(0, FD - rdt * .9); fadeDraw(FD); }
}
function cutBG(bg, L, T, rdt) {
  if (bg === 'scene') { if (RUN.door > 0 && RUN.door < 1) RUN.door = Math.min(1, RUN.door + rdt * .6); if (FIN.red > 0 && !FIN.on) FIN.red = Math.max(0, FIN.red - rdt * .6); (Z3.on ? z3Scene : runScene)(0, 0, true); if (L.glow) { push(); translate(-Math.floor(camX), 0); finGlow(T, Math.min(1, T / 1.2)); pop(); } return; }
  if (bg === 'father') { drawFather(L, T); return; }
  if (bg === 'docroom') { drawDocRoom(L, T); return; }
  if (bg === 'blast') { drawBlast(T); return; }
  if (bg === 'tvwall') { drawTvWall(T); return; }
  if (bg === 'skyduel') { drawSkyDuel(L, T); return; }
  if (bg === 'void') { drawVoid(L, T); return; }
  if (bg === 'revive') { drawRevive(L, T); return; }
  if (bg === 'mind') { drawMind(L, T); return; }
  if (bg === 'finale') { drawFinale(L, T); return; }
  if (bg === 'clashdim') { Z3.clash.dim = Math.min(1, T * .45); push(); translate(-Math.floor(camX), 0); z3SkyBG(); z3ClashDraw(.016); pop(); return; }
  if (bg === 'white') { R(null, 0, 0, W, H, '#ffffff'); lightBloom(W / 2, H / 2, 200, .35, '255,248,220', '255,230,180'); return; }
  if (bg === 'boom') {
    R(null, 0, 0, W, H, '#14040a');
    for (let i = 0; i < 46; i++) { const sp = 20 + hs(i * 3) * 50, y = H - ((T * sp + hs(i * 7) * H) % H), x = hs(i * 1.7) * W; R(null, x, y, 2, 2, i % 3 ? '#ff7a2a' : '#ffd24a'); }
    fill(255, 120, 40, Math.max(0, 1 - T * .7) * 200); rect(0, 0, W, H);
  } else if (bg === 'pod') {
    for (let y = 0; y < H; y += 6) R(null, 0, y, W, 6, mixA([4, 20, 26], [13, 64, 72], y / H));
    for (let i = 0; i < 34; i++) { const y = H - ((T * (10 + hs(i) * 25) + hs(i * 5) * H) % H); fill('rgba(180,240,255,.5)'); ellipse(hs(i * 2.1) * W, y, 1 + Math.floor(hs(i * 9) * 3), 1 + Math.floor(hs(i * 9) * 3)); }
    R(null, 20, 0, 3, H, 'rgba(255,255,255,.1)'); R(null, W - 23, 0, 3, H, 'rgba(255,255,255,.1)');
    const op = CUT.i >= 3 ? Math.min(1, T / 1.5) : 0; if (op > 0) { fill(255, 255, 255, 190 * op); rect(0, 0, W, H); }
  }
}
// 手術台上的父親（博士房間的門後）

// ===================== 功能包：閃避 / 營火 / 錯題回顧 / 血條階段刻度 =====================
let WRONG = [], QDONE = 0, FL = 0; // WRONG: 本局答錯的題目; QDONE: 本局作答題數; FL: 全螢幕閃白 (階段轉換用)

// ---- ① 閃避 (Shift / L): 往移動方向(沒移動就往面向方向)衝刺 0.25 秒, 期間無敵; 冷卻 1.2 秒 ----
function dodge() {
  if (P.dcd > 0 || P.dd > 0 || P.hp <= 0) return;
  P.df = P.mv || P.face || 1; P.face = P.df; P.dd = .25; P.dcd = 1.2; P.inv = Math.max(P.inv, .25);
  if (P.sw >= 0) P.sw = -1; // 衝刺可以取消揮砍後搖
  sfx('swing'); burst(P.x, P.y - 4, 10, ['#9fe8ff', '#ffffff'], 40);
}
function dodgeTick(dt) { // 每幀: 計時 + 衝刺殘影
  P.dd = Math.max(0, P.dd - dt); P.dcd = Math.max(0, P.dcd - dt);
  if (P.dd > 0) for (let k = 0; k < 2; k++) parts.push({ x: P.x - P.df * random(0, 8), y: P.y + (P.zo || 0) - random(3, 22), vx: -P.df * random(20, 55), vy: random(-6, 6), l: .3, m: .3, c: random(['#9fe8ff', '#ffffff', '#7ad7ff']), s: random() < .4 ? 2 : 1, g: 0 });
}

// ---- ④ 魔王/博士血條的 50% 階段刻度 + 預告 + 轉換特效 ----
function phaseWatch(b, msg) { // 血量降到 60%: 先預告「快要進入第二階段」
  if (!b.warn && b.phase !== 2 && b.hp <= b.mhp * .6 && b.hp > b.mhp * .5) { b.warn = true; BN = msg; bannerT = 1.6; sfx('tele'); }
}
function phaseFx() { FL = 1; hst = Math.max(hst, .35); sh = 8; sfx('boom'); } // 階段轉換: 閃白 + 短暫停格 + 震動
function uiExtra(rdt) { // 每幀 UI: 閃避冷卻條 / 血條的階段刻度 / 閃白
  if (st === 'battle' || st === 'nb' || st === 'run') { const rd = P.dcd <= 0; bar(16, 58, 240, 5, rd ? 1 : 1 - P.dcd / 1.2, rd ? '#9fe8ff' : '#5a6fa0'); tx('閃避', 262, 61, 10, rd ? '#9fe8ff' : '#8a84b8', LEFT); }
  if (st === 'battle' && B) { const on = B.phase >= 2, near = !on && B.hp <= B.mhp * .62;
    drawingContext.globalAlpha = near ? .6 + .4 * Math.sin(t * 10) : 1; fill(on ? '#ffd24a' : '#ffffff'); rect(591, 8, 3, 8); rect(591, 28, 3, 6); drawingContext.globalAlpha = 1; // 條長 320、起點 432 → 50% 在 x=592; 只畫上下兩個缺口, 不蓋住中間的血量文字
    tx(B.phase === 3 ? '最終階段' : on ? '第二階段' : 'P2', 592, 4, 10, on ? '#ffd24a' : '#cfc8ff'); }
  if (FL > 0) { fill(255, 255, 255, FL * 230); rect(0, 0, 768, 432); FL = Math.max(0, FL - rdt * 2.4); }
}

// ---- ② 營火 (休息站): 二選一 回復 30% 生命 / 能量上限 +15 ----
function campPick(i) {
  if (i < 0 || i > 1 || M.ph !== 1) return; M.ph = 2; M.pt = 0; sfx('pick');
  if (i === 0) { const b = P.hp; P.hp = Math.min(P.mhp, P.hp + Math.ceil(P.mhp * .3)); M.res = `生命 +${Math.round(P.hp - b)}`; }
  else { P.men += 15; P.en = Math.min(P.men, P.en + 15); M.res = '能量上限 +15'; }
}
function campUpd(dt) { if (M.ph === 1) { M.t += dt; if (M.t >= M.T) campPick(0); } else { M.pt += dt; if (M.pt > 1.6) nextNode(); } } // 時間到預設休息
function drawCamp() {
  tx('營火', 384, 100, 44, '#ffd24a'); const fx = 384, fy = 196;
  fill('#4a3322'); rect(fx - 46, fy + 12, 92, 10, 3); fill('#6a4a2e'); rect(fx - 38, fy + 5, 76, 10, 3); // 木柴
  for (let i = 0; i < 3; i++) { const h = 42 - i * 12 + Math.sin(t * 9 + i * 2) * 5, w = 46 - i * 14; fill(['#ff6a1f', '#ffb02e', '#fff3a0'][i]); rect(fx - w / 2, fy + 8 - h, w, h); rect(fx - w / 4, fy + 8 - h - 10, w / 2, 10); } // 三層火焰
  for (let i = 0; i < 9; i++) { fill(i % 2 ? '#ffe36a' : '#ff9a1f'); rect(fx + (hs(i) - .5) * 44 + Math.sin(t * 3 + i) * 6, fy - ((t * 38 + hs(i * 3) * 64) % 64) - 14, 3, 3); } // 火星
  if (M.ph === 1) { tx(`目前生命 ${Math.ceil(P.hp)}/${P.mhp}　能量上限 ${P.men}`, 384, 236, 18, '#cfc8ff');
    [`1. 休息：回復 30% 生命（+${Math.ceil(P.mhp * .3)}）`, '2. 修練：能量上限 +15（並回復 15 能量）'].forEach((s, k) => { fill('#2a2550'); rect(74, 256 + k * 66, 620, 54, 12); tx(s, 384, 283 + k * 66, 24, '#fff'); });
    fill('#2a2550'); rect(84, 408, 600, 12); fill(tcol()); rect(84, 408, 600 * (1 - M.t / M.T), 12); }
  else tx(M.res, 384, 290, 44, '#7dff9a');
}

// ---- ③ 錯題回顧: 記錄 → 結算畫面按 V 查看 / 匯出成可再匯入的練習題庫 ----
function reviewReset() { WRONG = []; QDONE = 0; }
function reviewLog() { // 每答完一題呼叫一次 (答對只計數, 答錯存起來)
  QDONE++; if (M.ok) return;
  WRONG.push({ s: SUBJ[M.s] || '', q: M.q, ans: M.ans, mine: M.sel >= 0 ? M.o[M.sel] : '（時間到）', w: M.o.filter(x => x !== M.ans), e: M.exp || '' });
}
function reviewHint() { // 結算畫面的提示行
  if (WRONG.length) tx(`本局答錯 ${WRONG.length} 題　按 V 查看錯題回顧`, 384, 360, 20, '#ffb0a0');
  else if (QDONE) tx(`本局 ${QDONE} 題全部答對！`, 384, 360, 20, '#7dff9a');
}
function reviewOpen() {
  if (IMP.open || !WRONG.length) return; IMP.open = true;
  const el = (tag, css, txt) => { const e = document.createElement(tag); e.style.cssText = css || ''; if (txt) e.textContent = txt; return e; };
  const wrap = el('div', 'position:fixed;inset:0;z-index:99;background:rgba(7,3,15,.93);display:flex;align-items:center;justify-content:center;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#e8dcc0;');
  const box = el('div', 'width:min(840px,94vw);max-height:92vh;overflow:auto;background:#14102a;border:3px solid #a24bff;box-shadow:0 0 0 3px #07030f,0 0 40px rgba(162,75,255,.35);padding:18px 20px;box-sizing:border-box;');
  const bcss = 'background:#2a2550;color:#f0e8d8;border:2px solid #6a5fb0;padding:8px 14px;margin:8px 8px 0 0;font:inherit;cursor:pointer;';
  const close = () => { wrap.remove(); IMP.open = false; }, btn = (t, f) => { const b = el('button', bcss, t); b.onclick = f; return b; };
  box.append(el('h2', 'margin:0 0 4px;color:#ffd24a;font-size:22px;', `本局錯題回顧（${WRONG.length} / ${QDONE} 題）`));
  WRONG.forEach((r, i) => { const c = el('div', 'border:2px solid #3a3470;background:#0f0b26;padding:10px 12px;margin:8px 0;');
    c.append(el('div', 'color:#8a84b8;font-size:13px;', `${i + 1}．${r.s || '未分類'}`), el('div', 'color:#ffd24a;font-size:17px;margin:2px 0 6px;white-space:pre-wrap;', r.q), el('div', 'color:#ff8a8a;', '你的答案：' + r.mine), el('div', 'color:#7dff9a;', '正確答案：' + r.ans));
    if (r.e) c.append(el('div', 'color:#cfc8ff;margin-top:4px;font-size:14px;white-space:pre-wrap;', '解析：' + r.e)); box.append(c); });
  box.append(btn('匯出錯題（CSV，可直接匯入當練習題庫）', () => {
    const q = s => /[",\n\r\t]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s, out = ['科目,題目,正解,錯誤選項1,錯誤選項2,錯誤選項3,解析'];
    WRONG.forEach(r => out.push([r.s, r.q, r.ans, r.w[0], r.w[1], r.w[2], r.e].map(x => q(x || '')).join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + out.join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = 'wrong_questions.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }), btn('關閉', close));
  wrap.tabIndex = -1; wrap.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }); wrap.append(box); document.body.append(wrap); wrap.focus();
}

// =====================================================================
//  博士戰：第三階段 + 終末之戰（天降雷射 / 三波敵人 / 終結技「光輝之刃」）
//  整段貼在 sketch.js 的「最後面」。舊的 function updDoctor 要整個刪掉（已改成下面這份）。
// =====================================================================
const DOC_AIR = 52;                                              // 博士在空中的高度（單位）
const FIN = { on: false, stage: '', t: 0, red: 0, wave: 0, lz: [], q: [], lt: 0, cl: 0, surv: 0, col: false, at: 0, pt: 0, ev: {}, sl: null, sx: 0, sy: 0, ang: 0, dist: 0, xd: 50, dv: null };

// ---------- 小工具 ----------
const dirv = a => [Math.cos(a), -Math.sin(a)];                  // a：逆時針角度(弧度)，螢幕 y 軸向下
function hsv(h, s, v) {
  const i = Math.floor(h * 6) % 6, f = h * 6 - Math.floor(h * 6), p = v * (1 - s), q = v * (1 - f * s), r = v * (1 - (1 - f) * s);
  const m = [[v, r, p], [q, v, p], [p, v, r], [p, q, v], [r, p, v], [v, p, q]][i];
  return 'rgb(' + Math.round(m[0] * 255) + ',' + Math.round(m[1] * 255) + ',' + Math.round(m[2] * 255) + ')';
}

// ---------- 第三階段判定（每個階段只會觸發一次） ----------
function docPhase3(D) {
  if (D.phase === 2 && D.hp <= D.mhp * .1) {                    // 第二階段血量垂危 → 回復到一半，進入第三階段
    D.phase = 3; D.hp = D.mhp * .5; D.s = 'idle'; D.sT = 0; D.cd = .8; D.hz = []; D.vis = 1; D.burn = 0; D.rep = 0; D.hit = false; Bl = [];
    BN = '博士：「這點程度……還不夠！」'; bannerT = 2.2; phaseFx(); burst(D.x, D.y, 90, ['#ff2a3a', '#ffffff', '#46ff9a'], 110);
    pops.push({ x: D.x, y: D.y - 28, t: 0, s: '完全回復！', c: '#ff6a7a' });
    return false;
  }
  if (D.phase === 3 && !D.fin && D.hp <= D.mhp * .1) {          // 第三階段血量 ≤10% → 終末劇情（D.fin 保證只進一次，不會再回血）
    D.fin = true; D.s = 'idle'; D.hz = []; D.vis = 1; D.burn = 0; D.hp = Math.max(1, D.hp); Bl = []; En = [];
    cutStart('docfin1'); return true;
  }
  return false;
}

// ---------- 博士 AI（取代舊版 updDoctor：加入第三階段加速與新招） ----------
function shockwave(x) { for (const sg of [-1, 1]) Bl.push({ x: x + sg * 6, y: GY - 4, vx: sg * 105, vy: 0, tr: 5 }); }
function updDoctor(dt) {
  const D = B, lo = RUN.lo + 14, hi = RUN.hi - 14, ts = D.phase === 3 ? 1.45 : 1;
  if (D.fin) { D.burn = 0; return finUpdate(dt); }
  if (D.burn > 0) { D.burn -= dt; D.burnTick = (D.burnTick || 0) + dt; if (D.burnTick >= .5) { D.burnTick = 0; D.hp = Math.max(1, D.hp - P.burnDmg); pops.push({ x: D.x, y: D.y - 20, t: 0, s: '灼燒 ' + P.burnDmg, c: '#ff9a1f' }); } }
  D.sT += dt * ts; D.face = P.x < D.x ? -1 : 1; D.y = GY - 18;
  if (D.hp <= 0 && D.phase < 3) D.hp = 1;                        // 保險：一擊打到 0 也要先走階段轉換
  phaseWatch(D, '博士的神情變了……');
  if (D.phase === 1 && D.hp <= D.mhp * .5) { D.phase = 2; D.s = 'idle'; D.sT = 0; D.cd = 1.2; D.hz = []; D.vis = 1; BN = '博士：「還沒結束……」'; bannerT = 2; phaseFx(); sh = 6; burst(D.x, D.y, 70, ['#46ff9a', '#ffffff', '#ff4a6a'], 90); updBullets(dt); return; }   // 階段一次只轉一格，下一幀再判定第三階段
  if (docPhase3(D)) return;
  const f2 = D.phase >= 2, f3 = D.phase === 3, s = D.s;
  if (s === 'idle') {
    D.vis = Math.min(1, D.vis + dt * 4); D.x += (D.bx - D.x) * Math.min(1, dt * 2.5); D.cd -= dt * ts;
    if (D.cd <= 0) {
      const ops = f3 ? ['spread', 'rain', 'vanish', 'summon', 'pool', 'wave'] : f2 ? ['spread', 'rain', 'vanish', 'summon', 'pool'] : ['spread', 'rain', 'vanish'];
      let k = random(ops); if (k === D.last) k = random(ops); if (k === 'summon' && En.length >= 4) k = 'spread';
      D.last = k; D.s = k; D.sT = 0; D.n = 0; D.rep = 0; sfx('tele');
      if (k === 'rain') for (let i = 0; i < (f3 ? 10 : f2 ? 7 : 5); i++) D.hz.push({ k: 'rain', x: constrain(P.x + (i - 2) * 22 + random(-8, 8), RUN.lo, RUN.hi), t: (f3 ? .55 : .7) + i * (f3 ? .09 : .12) });
      if (k === 'pool') for (let i = 0; i < (f3 ? 5 : 3); i++) D.hz.push({ k: 'pool', x: constrain(P.x + (i - (f3 ? 2 : 1)) * (f3 ? 36 : 50) + random(-14, 14), RUN.lo + 10, RUN.hi - 10), t: 1, life: 4.5, w: f3 ? 32 : 28 });
    }
  } else if (s === 'spread') {                                   // 綠色注射器扇形彈
    const T = [.55, 1.0, 1.45, 1.9, 2.35], vol = f3 ? 5 : f2 ? 4 : 3;
    while (D.n < vol && D.sT >= T[D.n]) { D.n++; const aim = Math.atan2(P.y - 12 - D.y, P.x - D.x), k = f3 ? 4 : f2 ? 3 : 2; for (let i = -k; i <= k; i++) fire(aim + i * (f3 ? .19 : .21), (f2 ? 70 : 62) * (f3 ? 1.2 : 1), 5); sfx('swing3'); }
    if (D.sT > (f3 ? 2.75 : f2 ? 2.3 : 1.95)) { D.s = 'idle'; D.cd = f3 ? .55 : f2 ? .7 : 1.1; }
  } else if (s === 'rain') {                                     // 天降針雨（地面先出現紅色預警）
    if (D.sT > (f3 ? 2.1 : 1.6) + (f2 ? .4 : 0)) { D.s = 'idle'; D.cd = f3 ? .6 : f2 ? .8 : 1.2; }
  } else if (s === 'vanish') {                                   // 黑袍瞬移到背後斬擊（第三階段連斬兩次）
    if (D.n === 0) { D.vis = Math.max(0, D.vis - dt * 3.2 * ts); if (D.vis <= 0) { D.n = 1; D.sT = 0; D.x = constrain(P.x - P.face * 34, lo, hi); D.bx = D.x; D.face = P.x < D.x ? -1 : 1; sfx('tele'); } }
    else if (D.n === 1) { D.vis = Math.min(1, D.vis + dt * 4 * ts); if (D.sT > .85) { D.n = 2; D.sT = 0; } }
    else if (D.n === 2) {
      if (!D.hit) { D.hit = true; sh = 3; sfx('boom'); if ((P.x - D.x) * D.face > -6 && Math.abs(P.x - D.x) < 38 && P.y > GY - 12 && P.inv <= 0) hitPlayer(f3 ? 40 : 34); burst(D.x + D.face * 22, GY - 18, 22, ['#ff2a3a', '#ffffff'], 80); }
      if (D.sT > .5) { D.hit = false; if (f3 && D.rep < 1) { D.rep++; D.n = 0; D.sT = 0; } else { D.rep = 0; D.s = 'idle'; D.cd = f3 ? .5 : f2 ? .6 : 1; } }
    }
  } else if (s === 'summon') {                                   // 召喚實驗失敗品
    if (D.n === 0 && D.sT > .8) { D.n = 1; for (let i = 0; i < (f3 ? 3 : 2); i++) { const e = mkEn('m', 0); e.x = constrain(RUN.lo + 10 + (RUN.hi - RUN.lo - 20) * (i / (f3 ? 2 : 1)), RUN.lo + 10, RUN.hi - 10); e.in = true; En.push(e); } burst(D.x, D.y, 30, ['#46ff9a', '#ffffff'], 70); sfx('tele'); }
    if (D.sT > 1.5) { D.s = 'idle'; D.cd = f3 ? .6 : .9; }
  } else if (s === 'pool') {                                     // 地面毒池
    if (D.sT > 1.2) { D.s = 'idle'; D.cd = f3 ? .7 : 1.0; }
  } else if (s === 'wave') {                                     // 第三階段新招：貼地衝擊波（要跳起或閃避）
    if (D.n === 0 && D.sT > .7) { D.n = 1; shockwave(D.x); sfx('boom'); sh = 3; }
    if (D.n === 1 && D.sT > 1.25) { D.n = 2; shockwave(D.x); sfx('boom'); sh = 3; }
    if (D.sT > 1.9) { D.s = 'idle'; D.cd = .6; }
  }
  for (let i = D.hz.length - 1; i >= 0; i--) { const h = D.hz[i]; h.t -= dt * ts;
    if (h.k === 'rain') { if (h.t <= 0) { Bl.push({ x: h.x, y: -4, vx: 0, vy: f3 ? 100 : 88, tr: 5 }); D.hz.splice(i, 1); } }
    else if (h.t <= 0) { h.life -= dt; if (h.life <= 0) { D.hz.splice(i, 1); continue; } if (P.inv <= 0 && P.y >= GY - 2 && Math.abs(P.x - h.x) < h.w / 2) hitPlayer(16); } }
  updBullets(dt);
}

// ---------- 終末之戰：流程 ----------
function finBegin() {                                            // 劇情結束後：博士飛上天空
  const D = B, F = FIN; F.on = true; F.stage = 'ascend'; F.t = 0; F.red = 0; F.wave = 0; F.lz = []; F.q = []; F.lt = 2; F.cl = 0; F.surv = 0; F.col = false; F.at = 0; F.sl = null; F.ev = {};
  D.fin = true; D.s = 'fly'; D.sT = 0; D.vis = 1; D.hz = []; D.air = 0; D.wing = 0; D.pose = 1; D.n = 0;
  Bl = []; En = []; proj = []; st = 'battle'; BN = '終末之戰'; bannerT = 2.2; sh = 6; FL = 1; sfx('boom');
}
function finWave(n) {
  const F = FIN, lo = RUN.lo + 20, hi = RUN.hi - 20; F.wave = n; F.cl = 0; F.lt = 1.2; bannerT = 1.4;
  const px = () => { let x = random(lo, hi); for (let k = 0; k < 8 && Math.abs(x - P.x) < 30; k++) x = random(lo, hi); return x; };
  if (n === 1) { BN = '第一波'; for (let i = 0; i < 6; i++) F.q.push({ d: i ? .6 : .3, x: px(), tp: 'm' }); }
  if (n === 2) { BN = '第二波'; for (let i = 0; i < 4; i++) F.q.push({ d: i ? .8 : .3, x: px(), tp: 's' }); F.q.push({ d: 1, x: (lo + hi) / 2, tp: 'z', gen: 0 }); }
  if (n === 3) { BN = '第三波'; P.hp = Math.max(P.hp, P.mhp * .6); P.def = P.dmax; pops.push({ x: P.x, y: P.y - 36, t: 0, s: '傷口癒合', c: '#bfe3ff' }); F.col = false; F.surv = 0; F.q.push({ d: .6, x: P.x < (lo + hi) / 2 ? hi - 30 : lo + 30, tp: 'X' }); }
}
function setBlob(e, g) {                                         // 分裂體：第 g 代（0~3），共 1+2+4+8 隻
  const sz = [20, 15, 11, 8][g]; e.tp = 'z'; e.gen = g; e.hp = e.mhp = [260, 130, 70, 35][g]; e.w = sz; e.h = sz; e.v = [20, 28, 38, 52][g]; e.y = GY;
}
function splitBlob(e) {
  if (e.gen >= 3) return;
  for (let k = 0; k < 2; k++) { const c = mkEn('m', 0); setBlob(c, e.gen + 1); c.x = e.x + (k ? 9 : -9); c.d = k ? 1 : -1; c.in = true; c.f = .1; En.push(c); }
  sfx('hit'); burst(e.x, e.y - e.h / 2, 24, ['#b04a6a', '#7a2a4a', '#ffffff'], 70);
}
function finSpawn(z) {                                           // 雷射落地 → 敵人在光柱底部現身
  const e = mkEn('m', 0); e.x = z.x; e.y = GY; e.in = true; e.d = z.x < P.x ? 1 : -1;
  if (z.tp === 's') { e.tp = 's'; e.hp = e.mhp = 60; e.w = 9; e.h = 14; e.v = 36; }
  if (z.tp === 'z') setBlob(e, z.gen || 0);
  if (z.tp === 'X') { e.tp = 'X'; e.hp = e.mhp = 9999; e.w = 40; e.h = 54; e.v = 20; e.sx = 'walk'; e.sT = 0; e.sc = 3.5; FIN.col = true; sh = 6; }
  En.push(e); burst(z.x, GY - 10, z.tp === 'X' ? 70 : 30, ['#ff6a7a', '#ffffff', '#ffd24a'], 90);
}
function finUpdate(dt) {                                         // 終末之戰：博士在空中，雷射與三波敵人
  const D = B, F = FIN, lo = RUN.lo + 10, hi = RUN.hi - 10; F.t += dt; D.face = P.x < D.x ? -1 : 1;
  if (F.stage === 'ascend') {
    const u = Math.min(1, F.t / 2.4), e = u * u * (3 - 2 * u);
    D.air = DOC_AIR * e; D.wing = constrain((F.t - .5) / 1.6, 0, 1); F.red = Math.min(1, F.t / 2.2); D.pose = F.t < 1.9 ? 1 : 0;
    if (dt > 0 && F.t > .4) for (let k = 0; k < 2; k++) parts.push({ x: D.x + random(-9, 9), y: GY - D.air - random(0, 30), vx: random(-10, 10), vy: random(-30, -8), l: .7, m: .7, c: random(['#ff2a3a', '#a01a28', '#ffd0d0']), s: random() < .4 ? 2 : 1, g: 0 });
    if (F.t >= 2.6) { F.stage = 'w1'; F.t = 0; D.pose = 0; finWave(1); }
  } else {
    D.air = DOC_AIR + Math.sin(t * 2.2) * 3; D.wing = 1; D.pose = F.q.length ? 1 : 0; D.bx = RUN.lx + W * .62 + Math.sin(t * .6) * 38; D.x += (D.bx - D.x) * Math.min(1, dt * 1.2);
    if (F.q.length) { const q = F.q[0]; q.d -= dt; if (q.d <= 0) { F.q.shift(); F.lz.push({ x: q.x, t: q.tp === 'X' ? 1.3 : .9, life: .4, tp: q.tp, gen: q.gen, big: q.tp === 'X' }); sfx('tele'); } }
    F.lt -= dt;
    if (F.lt <= 0) { F.lt = [0, 2.3, 1.8, 1.4][F.wave] || 2; const n = F.wave === 3 ? 2 : 1; for (let i = 0; i < n; i++) F.lz.push({ x: constrain(i ? random(lo, hi) : P.x + random(-30, 30), lo, hi), t: .85, life: .35 }); }
    for (let i = F.lz.length - 1; i >= 0; i--) { const z = F.lz[i]; z.t -= dt;
      if (z.t <= 0) {
        if (z.tp && !z.done) { z.done = true; finSpawn(z); }
        z.life -= dt;
        if (!z.hit && z.life > 0 && Math.abs(P.x - z.x) < (z.big ? 11 : 6) && P.inv <= 0) { z.hit = true; hitPlayer(z.big ? 38 : 28); }
        if (z.life <= 0) F.lz.splice(i, 1);
      } }
    const pend = F.q.length || F.lz.some(z => z.tp && !z.done);
    if (F.stage === 'w1' || F.stage === 'w2') {
      if (!pend && !En.length) { F.cl += dt; if (F.cl > 1.6) { F.cl = 0; const nx = F.stage === 'w1' ? 2 : 3; F.stage = 'w' + nx; F.t = 0; finWave(nx); } } else F.cl = 0;
    } else if (F.stage === 'w3' && F.col) { F.surv += dt; if (F.surv >= 20) finDespair(); }   // 撐過 20 秒（不顯示）
  }
  updBullets(dt);
}
function finDespair() {                                          // 撐滿 20 秒 → 絕境劇情
  FIN.stage = 'despair'; FIN.lz = []; Bl = []; cutStart('docfin2');
}
function finPrompt() {                                           // 劇情結束 → 出現「終結技」按鈕，時間靜止
  const F = FIN, D = B, hx = RUN.lx + 84;
  P.x = hx; P.y = GY; P.vy = 0; P.face = 1; P.sw = -1; P.cast = -1; P.inv = 0; P.fuse = false;
  const X = En.find(e => e.tp === 'X'); if (X) { X.x = hx + 44; X.d = -1; X.sx = 'wind'; X.sT = .5; }
  En = En.filter(e => e.tp === 'X'); Bl = []; proj = []; F.lz = [];
  D.x = RUN.lx + 212; D.bx = D.x; D.air = DOC_AIR; D.wing = 1; D.pose = 1;
  F.sx = P.x + 6; F.sy = P.y - 22; const dy = GY - DOC_AIR - 19, dx = D.x - F.sx;
  F.ang = Math.atan2(F.sy - dy, dx); F.dist = Math.hypot(dx, F.sy - dy); F.xd = X ? (X.x - F.sx) / Math.cos(F.ang) : 50;
  F.stage = 'prompt'; F.pt = 0; F.sl = null; F.ev = {}; F.dv = null; st = 'fprompt'; FD = .7;
}
function finPress() {                                            // 按下終結技（N 或點按鈕）
  if (st !== 'fprompt') return;
  const F = FIN; F.stage = 'anim'; F.at = 0; F.ev = {}; F.sl = null; F.dv = null; st = 'fanim'; P.fuse = true; sfx('tele');
}
function finClick(mx, my) { if (Math.hypot(mx - 384, my - 335) < 74) finPress(); }
function finEnd() {                                              // 動畫結束 → 博士倒下 → 接原本的劇情
  const F = FIN, D = B; F.on = false; F.stage = ''; P.fuse = false; En = []; Bl = []; proj = []; F.lz = []; F.sl = null;
  D.wing = 0; D.air = 0; D.pose = undefined; D.fl = 0; D.vis = 1;
  docDown();
}
// 終結技動畫：每幀依時間軸觸發事件
function finAnimStep(at, rdt) {
  const F = FIN, D = B, ev = F.ev, X = En.find(e => e.tp === 'X'), hx = P.x + 5, hy = P.y - 14;
  if (at > 1.9 && !ev.fuse) { ev.fuse = true; FL = 1; sh = 6; sfx('boom'); burst(hx, hy - 34, 70, ['#ffffff', '#ffd24a', '#ffb0ff', '#9fe8ff'], 120); }
  if (at > 3.2 && !ev.rel) { ev.rel = true; F.sl = { d: 0 }; sh = 9; FL = .6; sfx('phx'); sfx('boom'); }
  if (F.sl) {
    const u = Math.max(0, (at - 3.2) / 1.1); F.sl.d = (F.dist + 50) * Math.pow(Math.min(1, u), 1.35);
    const px = F.sx + Math.cos(F.ang) * F.sl.d, py = F.sy - Math.sin(F.ang) * F.sl.d;
    if (rdt > 0) for (let k = 0; k < 4; k++) parts.push({ x: px + random(-8, 8), y: py + random(-10, 10), vx: random(-30, 30), vy: random(-30, 30), l: .5, m: .5, c: hsv(random(), .6, 1), s: random() < .4 ? 2 : 1, g: 0 });
    if (X && !ev.col && F.sl.d >= F.xd - 6) {                    // 實驗體粉碎
      ev.col = true; En = En.filter(e => e !== X); FL = 1; sh = 12; sfx('boom'); hst = .12;
      burst(X.x, X.y - 26, 130, ['#ffffff', '#ffd24a', '#ff9ad0', '#9fe8ff'], 150);
      for (let i = 0; i < 44; i++) parts.push({ x: X.x + random(-18, 18), y: X.y - random(4, 54), vx: random(-90, 90), vy: random(-130, -20), l: random(.8, 1.6), m: 1.6, c: random(['#6b4c6e', '#9a2a3a', '#1a0e1e', '#ffffff']), s: random() < .4 ? 4 : 3, g: 160 });
    }
    if (!ev.doc && F.sl.d >= F.dist - 12) {                      // 博士重創：翅膀碎裂、被打飛
      ev.doc = true; FL = 1; sh = 14; hst = .15; sfx('boom'); D.fl = .6; D.wing = 0; D.pose = 0;
      burst(D.x, GY - D.air - 17, 120, ['#ffffff', '#ffd24a', '#ffb0ff', '#9fe8ff', '#ff2a3a'], 160);
      for (let i = 0; i < 56; i++) parts.push({ x: D.x + random(-30, 30), y: GY - D.air - random(10, 40), vx: random(-80, 80), vy: random(-90, 30), l: random(.9, 1.7), m: 1.7, c: random(['#1a0408', '#5a0a14', '#b01a2a', '#ff3a4a']), s: random() < .5 ? 3 : 2, g: 120 });
      F.dv = { vx: 58, vy: -70, x: D.x, y: GY - D.air };
    }
  }
  if (F.dv && !ev.land) {                                        // 博士墜落
    const v = F.dv; v.vy += 260 * rdt; v.x += v.vx * rdt; v.y += v.vy * rdt; D.x = Math.min(RUN.hi - 14, v.x); D.air = Math.max(0, GY - v.y);
    D.vis = Math.floor(at * 24) % 2 ? .55 : 1;
    if (v.y >= GY) { ev.land = true; D.air = 0; D.vis = 1; D.pose = 3; sh = 10; sfx('boom'); burst(D.x, GY - 2, 50, ['#aaaaaa', '#ffffff', '#ff6a7a'], 100); }
  }
  F.red = at > 4.3 ? Math.max(0, 1 - (at - 4.3) / 1.3) : 1;
}
function finDraw(rdt) {                                          // 終結技提示 / 動畫的 UI 層（場景已在 draw() 畫好）
  const F = FIN;
  push(); translate(ox, oy); scale(width / 768, height / 432);
  if (st === 'fprompt') {
    F.pt += rdt; const a = Math.min(1, F.pt / .6), pu = .5 + .5 * Math.sin(F.pt * 6);
    if (random() < .65) parts.push({ x: P.x + random(-10, 12), y: P.y - random(0, 26), vx: random(-8, 8), vy: random(-42, -16), l: .9, m: .9, c: random(['#ffffff', '#ffd24a', '#bfe3ff']), s: random() < .4 ? 2 : 1, g: 0 });
    drawingContext.globalAlpha = a;
    tx('身體深處的力量，正在甦醒……', 384, 112, 28, '#ffffff');
    noFill(); stroke(255, 210, 74, 255 * a); strokeWeight(4); ellipse(384, 335, 140 + pu * 10, 140 + pu * 10);
    stroke(255, 255, 255, 120 * a); strokeWeight(2); ellipse(384, 335, 122 + pu * 14, 122 + pu * 14); noStroke();
    fill(255, 255, 255, (40 + pu * 70) * a); ellipse(384, 335, 118, 118);
    drawingContext.shadowColor = 'rgba(255,210,74,.9)'; drawingContext.shadowBlur = 16; tx('終結技', 384, 324, 38, '#ffffff'); drawingContext.shadowBlur = 0;
    tx('［ N ］', 384, 364, 22, '#ffd24a'); tx('按下 N，或點一下按鈕', 384, 412, 16, '#cfc8ff');
    drawingContext.globalAlpha = 1;
  } else {
    F.at += rdt; finAnimStep(F.at, rdt);
    const barK = F.at < .35 ? F.at / .35 : F.at > 5.3 ? Math.max(0, (5.9 - F.at) / .6) : 1;
    if (barK > 0) { fill(0, 0, 0, 215 * barK); rect(0, 0, 768, 36); rect(0, 396, 768, 36); }
    if (F.at > 1.95 && F.at < 3.4) {
      const k = Math.min(1, (F.at - 1.95) / .35) * (F.at > 3.1 ? Math.max(0, (3.4 - F.at) / .3) : 1);
      drawingContext.globalAlpha = k; drawingContext.shadowColor = 'rgba(255,220,120,.95)'; drawingContext.shadowBlur = 24;
      tx('光輝之刃', 384, 106, 66, '#fff6d0'); drawingContext.shadowBlur = 0;
      tx('RADIANT BLADE', 384, 144, 15, '#ffd24a'); drawingContext.globalAlpha = 1;
    }
    if (F.at >= 5.9) { pop(); finEnd(); return; }
  }
  if (FL > 0) { fill(255, 255, 255, FL * 230); rect(0, 0, 768, 432); FL = Math.max(0, FL - rdt * 2.4); }
  pop();
  if (FD > 0) { FD = Math.max(0, FD - rdt * .9); fadeDraw(FD); }
}

// ---------- 終末之戰：世界座標的特效（在 runScene 內呼叫，與場景同一個鏡頭/震動） ----------
function finWorldFx() {
  const F = FIN; if (!F.on) return;
  const a = drawingContext;
  for (const z of F.lz) {                                        // 天降雷射
    if (z.t > 0) { a.globalAlpha = .3 + .3 * Math.sin(t * 30); R(null, z.x - 1, 0, 2, GY, '#ff3a4a'); a.globalAlpha = .8; R(null, z.x - 4, GY - 2, 8, 2, '#ff3a4a'); if (z.tp) { a.globalAlpha = .35; fill('#ffffff'); ellipse(z.x, GY, z.big ? 34 : 22, 6); } a.globalAlpha = 1; }
    else { const k = Math.max(0, z.life / .4), w = z.big ? 11 : 6; a.globalAlpha = .35 * k; R(null, z.x - w - 3, 0, (w + 3) * 2, GY, '#ff2a3a'); a.globalAlpha = .9 * k; R(null, z.x - w / 2, 0, w, GY, '#ff6a7a'); a.globalAlpha = k; R(null, z.x - 1, 0, 2, GY, '#ffffff'); a.globalAlpha = .6 * k; fill('#ffd0d0'); ellipse(z.x, GY, w * 3, 10); a.globalAlpha = 1; }
  }
  if (st === 'fprompt') finGlow(F.pt + 2, 1);
  if (st === 'fanim') finAnimFx(F.at);
}
function bladeQuad(x, y, a, len, w, col) {                       // 一把直劍：從 (x,y) 往角度 a，長 len，寬 w
  const [dx, dy] = dirv(a), nx = -dy, ny = dx, e = len * .86;
  fill(col); quad(x + nx * w / 2, y + ny * w / 2, x - nx * w / 2, y - ny * w / 2, x + dx * e - nx * w * .35, y + dy * e - ny * w * .35, x + dx * e + nx * w * .35, y + dy * e + ny * w * .35);
  triangle(x + dx * e + nx * w * .35, y + dy * e + ny * w * .35, x + dx * e - nx * w * .35, y + dy * e - ny * w * .35, x + dx * len, y + dy * len);
}

// 細緻的劍（本地座標：握柄在 (0,0) 下方，刃朝上；kind 0 = 白長刃，1 = 黑大劍）
function swordDetail(x, y, a, len, kind, al) {
  const g = drawingContext, k = len / 30, pu = .5 + .5 * Math.sin(t * 9 + kind * 2), L = len;
  const poly = (c, pts) => { fill(c); beginShape(); for (const q of pts) vertex(q[0], q[1]); endShape(CLOSE); };
  push(); translate(x, y); rotate(HALF_PI - a); noStroke();
  if (kind === 0) {                                                                    // ── 白色長刃：銀白刃身、血槽、金護手、藍寶石
    const bw = 2.7 * k, sh0 = -2 * k, tip = -L * .86;
    g.globalAlpha = al * (.16 + .1 * pu); fill('#bfe3ff'); ellipse(0, -L * .5, bw * 6, L * 1.2);
    g.globalAlpha = al * (.3 + .15 * pu); fill('#ffffff'); ellipse(0, -L * .5, bw * 3, L * 1.05);
    g.globalAlpha = al;
    poly('#4a5a82', [[-bw - .8, sh0], [-bw - .8, tip], [0, -L - 1], [bw + .8, tip], [bw + .8, sh0]]);          // 外框
    poly('#f4f8ff', [[-bw, sh0], [-bw, tip], [0, -L], [0, sh0]]);                                                   // 受光面
    poly('#9fb4d6', [[bw, sh0], [bw, tip], [0, -L], [0, sh0]]);                                                     // 背光面
    poly('#6f86b0', [[-.55 * k, -3 * k], [-.55 * k, -L * .78], [0, -L * .84], [.55 * k, -L * .78], [.55 * k, -3 * k]]);   // 血槽
    fill('#ffffff'); rect(-bw + .25, tip + 2, .7, -sh0 - tip - 4);                                               // 刃口高光
    fill('#c6d6f0'); rect(bw - .8, tip + 2, .6, -sh0 - tip - 4);
    const gl = -((t * 34) % (L * .9)) - 3 * k; g.globalAlpha = al * .9; fill('#ffffff'); rect(-bw, gl, bw * 2, 1.6); g.globalAlpha = al;   // 流動光澤
    poly('#6a4a0c', [[-8 * k, -.5 * k], [-10.5 * k, 2 * k], [-6.5 * k, 3.6 * k], [-2 * k, 2.6 * k], [0, 3.2 * k], [2 * k, 2.6 * k], [6.5 * k, 3.6 * k], [10.5 * k, 2 * k], [8 * k, -.5 * k], [0, -2.2 * k]]);   // 護手
    poly('#e0b030', [[-7.4 * k, -.2 * k], [-9.4 * k, 1.8 * k], [-6.2 * k, 3 * k], [-1.6 * k, 2 * k], [1.6 * k, 2 * k], [6.2 * k, 3 * k], [9.4 * k, 1.8 * k], [7.4 * k, -.2 * k], [0, -1.7 * k]]);
    fill('#fff0a0'); rect(-6 * k, -.6 * k, 12 * k, .7);
    fill('#3a8ae0'); ellipse(0, .6 * k, 2.8 * k, 2.8 * k); fill('#bfe8ff'); ellipse(-.4 * k, .1 * k, 1.1 * k, 1.1 * k);   // 寶石
    fill('#4a2c18'); rect(-1.15 * k, 2.6 * k, 2.3 * k, 7 * k); fill('#8a5a30'); for (let i = 0; i < 4; i++) rect(-1.15 * k, 3.2 * k + i * 1.7 * k, 2.3 * k, .55 * k);   // 握柄纏繩
    fill('#6a4a0c'); ellipse(0, 10.6 * k, 3.8 * k, 3.8 * k); fill('#e0b030'); ellipse(0, 10.4 * k, 3.1 * k, 3.1 * k); fill('#bfe8ff'); ellipse(0, 10.4 * k, 1.3 * k, 1.3 * k);   // 劍首
  } else {                                                                             // ── 黑色大劍：寬刃、鋸齒、紫色魔紋、血紅寶石
    const bw = 4.8 * k, sh0 = -2.4 * k, tip = -L * .82;
    g.globalAlpha = al * (.2 + .12 * pu); fill('#a24bff'); ellipse(0, -L * .5, bw * 5, L * 1.2);
    g.globalAlpha = al * (.2 + .12 * pu); fill('#e0b0ff'); ellipse(0, -L * .5, bw * 2.4, L * 1.05);
    g.globalAlpha = al;
    for (let i = 0; i < 5; i++) { const yy = -L * .22 - i * L * .115; poly('#120824', [[bw + .5, yy], [bw + 2.8 * k, yy - 1.4 * k], [bw + .5, yy - 2.6 * k]]); poly('#120824', [[-bw - .5, yy], [-bw - 2.8 * k, yy - 1.4 * k], [-bw - .5, yy - 2.6 * k]]); }   // 鋸齒
    poly('#07030f', [[-bw - .9, sh0], [-bw - .9, tip], [0, -L - 1.2], [bw + .9, tip], [bw + .9, sh0]]);          // 外框
    poly('#3a2070', [[-bw, sh0], [-bw, tip], [0, -L], [0, sh0]]);                                                   // 受光面
    poly('#1a0d36', [[bw, sh0], [bw, tip], [0, -L], [0, sh0]]);                                                     // 背光面
    poly('#0a0418', [[-1.3 * k, -3 * k], [-1.3 * k, -L * .76], [0, -L * .84], [1.3 * k, -L * .76], [1.3 * k, -3 * k]]);   // 深血槽
    g.globalAlpha = al * (.55 + .45 * pu); fill('#c58aff'); rect(-.35, -L * .78, .7, L * .72); g.globalAlpha = al;   // 血槽發光
    fill('#a24bff'); rect(-bw + .2, tip + 2, .9, -sh0 - tip - 4); fill('#e0b0ff'); rect(-bw + .2, tip + 2, .4, -sh0 - tip - 4);   // 紫色刃口
    for (let i = 0; i < 5; i++) { g.globalAlpha = al * (.35 + .65 * Math.max(0, Math.sin(t * 5 + i * 1.3))); fill('#e0a0ff'); rect(i % 2 ? 1.6 * k : -3.4 * k, -L * .16 - i * L * .13, 1.8 * k, 1.1 * k); g.globalAlpha = al; }   // 符文
    poly('#14101e', [[-10 * k, -1 * k], [-13 * k, 2.6 * k], [-9 * k, 4.2 * k], [-3 * k, 3.4 * k], [0, 4.2 * k], [3 * k, 3.4 * k], [9 * k, 4.2 * k], [13 * k, 2.6 * k], [10 * k, -1 * k], [0, -3 * k]]);   // 護手
    poly('#3a3a52', [[-9.2 * k, -.6 * k], [-11.8 * k, 2.4 * k], [-8.6 * k, 3.4 * k], [-2.6 * k, 2.6 * k], [2.6 * k, 2.6 * k], [8.6 * k, 3.4 * k], [11.8 * k, 2.4 * k], [9.2 * k, -.6 * k], [0, -2.4 * k]]);
    fill('#a24bff'); rect(-8 * k, -.4 * k, 16 * k, .8); poly('#a24bff', [[-13 * k, 2.6 * k], [-15 * k, -1 * k], [-11 * k, 1 * k]]); poly('#a24bff', [[13 * k, 2.6 * k], [15 * k, -1 * k], [11 * k, 1 * k]]);   // 紫邊與尖角
    g.globalAlpha = al * (.3 + .25 * pu); fill('#ff2a4a'); ellipse(0, .8 * k, 6 * k, 6 * k); g.globalAlpha = al;
    fill('#ff2a4a'); ellipse(0, .8 * k, 3.2 * k, 3.2 * k); fill('#ffb0b8'); ellipse(-.5 * k, .3 * k, 1.1 * k, 1.1 * k);   // 血紅寶石
    fill('#1a0e10'); rect(-1.4 * k, 3.2 * k, 2.8 * k, 8.4 * k); fill('#8a1a2a'); for (let i = 0; i < 4; i++) rect(-1.4 * k, 3.8 * k + i * 2 * k, 2.8 * k, .7 * k);   // 握柄
    fill('#2a2a3a'); ellipse(0, 12.6 * k, 4.8 * k, 4.8 * k); fill('#a24bff'); ellipse(0, 12.5 * k, 3.4 * k, 3.4 * k); fill('#e0b0ff'); ellipse(-.4 * k, 12 * k, 1.2 * k, 1.2 * k);   // 劍首魔球
  }
  g.globalAlpha = 1; pop();
}
function radiantBlade(x, y, a, len, al) {                        // 光輝之刃：彩虹光暈 + 聖光翼刃 + 金色刃身 + 白色刃芯
  const g = drawingContext, [dx, dy] = dirv(a), nx = -dy, ny = dx, pu = .5 + .5 * Math.sin(t * 20);
  // 外層七彩稜鏡光暈
  for (let k = 0; k < 7; k++) { const off = (k - 3) * 2.1; g.globalAlpha = al * (.34 + .12 * pu); bladeQuad(x + nx * off, y + ny * off, a, len * (1 + .06 * Math.sin(t * 9 + k)), 3.4, hsv((k / 7 + t * .7) % 1, .75, 1)); }
  // 護手處展開的聖光側翼（Seraphic Light Wings）
  g.globalAlpha = al * (.42 + .18 * pu);
  for (const s of [-1, 1]) {
    fill('#ffe885');
    triangle(x + dx * 2, y + dy * 2, x + nx * s * 16 - dx * 5, y + ny * s * 16 - dy * 5, x + nx * s * 8 + dx * 12, y + ny * s * 8 + dy * 12);
    fill('#ffffff');
    triangle(x + dx * 2, y + dy * 2, x + nx * s * 11 - dx * 3, y + ny * s * 11 - dy * 3, x + nx * s * 5 + dx * 8, y + ny * s * 5 + dy * 8);
  }
  g.globalAlpha = al * .92; bladeQuad(x, y, a, len, 7.8, '#ffd24a');
  g.globalAlpha = al; bladeQuad(x, y, a, len * .98, 4.2, '#fff6d0'); bladeQuad(x, y, a, len * .96, 1.9, '#ffffff');
  // 劍尖十字星芒
  const tx = x + dx * len, ty = y + dy * len;
  g.globalAlpha = al * .65; fill('#ffffff'); ellipse(tx, ty, 12 + pu * 4, 12 + pu * 4);
  g.globalAlpha = al * .85;
  triangle(tx - nx * 9, ty - ny * 9, tx + nx * 9, ty + ny * 9, tx + dx * 7, ty + dy * 7);
  triangle(tx - nx * 9, ty - ny * 9, tx + nx * 9, ty + ny * 9, tx - dx * 4, ty - dy * 4);
  g.globalAlpha = al; push(); translate(x, y); rotate(HALF_PI - a); noStroke();                                    // 護手：雙翼金護手 + 寶石 + 握柄 + 劍首
  const gp = (c, pts) => { fill(c); beginShape(); for (const q of pts) vertex(q[0], q[1]); endShape(CLOSE); };
  gp('#7a5410', [[-10, -1.5], [-14, 3], [-8, 5], [0, 3.4], [8, 5], [14, 3], [10, -1.5], [0, -3.2]]);
  gp('#ffd24a', [[-9, -1], [-12.5, 2.6], [-7.6, 4], [0, 2.6], [7.6, 4], [12.5, 2.6], [9, -1], [0, -2.4]]);
  fill('#fff6d0'); rect(-7, -1, 14, .9); gp('#ffd24a', [[-14, 3], [-16, -1.5], [-11.5, 1.2]]); gp('#ffd24a', [[14, 3], [16, -1.5], [11.5, 1.2]]);
  g.globalAlpha = al * (.35 + .3 * pu); fill('#ff5a9a'); ellipse(0, .9, 8, 8); g.globalAlpha = al; fill('#ff3a7a'); ellipse(0, .9, 4, 4); fill('#ffe0f0'); ellipse(-.7, .2, 1.4, 1.4);
  fill('#3a2210'); rect(-1.5, 3.4, 3, 9); fill('#ffd24a'); for (let i = 0; i < 4; i++) rect(-1.5, 4 + i * 2.2, 3, .7);
  fill('#7a5410'); ellipse(0, 14.2, 5.6, 5.6); fill('#ffd24a'); ellipse(0, 14, 4.6, 4.6); fill('#ffffff'); ellipse(0, 14, 1.8, 1.8);
  pop();
  for (let i = 0; i < 20; i++) { const u = (t * 1.4 + hs(i * 1.9)) % 1, off = (hs(i * 3.3) - .5) * 14; g.globalAlpha = al * (1 - u) * .92; R(null, x + dx * len * u + nx * off - .5, y + dy * len * u + ny * off - .5, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? '#ffffff' : '#ffe27a'); }   // 光粒沿刃飄散
  g.globalAlpha = 1;
}
function slashWave(cx, cy, a, R0, al) {                          // 劍氣：新月形，白芯 + 金邊 + 彩虹外暈 + 空間裂隙星塵
  const g = drawingContext, [dx, dy] = dirv(a), nx = -dy, ny = dx, N = 16, am = 1.25;
  const layers = [[R0 * 1.14, 28, 0, .52], [R0, 17, 1, .92], [R0 * .96, 8.5, 2, 1]];
  for (const [rr, th, kind, la] of layers) {
    for (let i = 0; i < N; i++) {
      const a0 = -am + 2 * am * i / N, a1 = -am + 2 * am * (i + 1) / N;
      const P0 = al_ => [cx + dx * rr * Math.cos(al_) + nx * rr * Math.sin(al_), cy + dy * rr * Math.cos(al_) + ny * rr * Math.sin(al_)];
      const T0 = al_ => th * Math.cos(al_ * (Math.PI / 2) / am);
      const o0 = P0(a0), o1 = P0(a1), t0 = T0(a0), t1 = T0(a1);
      g.globalAlpha = al * la; fill(kind === 0 ? hsv((i / N + t * .8) % 1, .75, 1) : kind === 1 ? '#ffd24a' : '#ffffff');
      quad(o0[0], o0[1], o1[0], o1[1], o1[0] - dx * t1, o1[1] - dy * t1, o0[0] - dx * t0, o0[1] - dy * t0);
    }
  }
  // 劍氣外緣飛散的菱形光晶碎片
  for (let k = 0; k < 6; k++) {
    const angK = -1.0 + k * .4 + Math.sin(t * 18 + k) * .08;
    const bx = cx + dx * (R0 * .95) * Math.cos(angK) + nx * (R0 * .95) * Math.sin(angK);
    const by = cy + dy * (R0 * .95) * Math.cos(angK) + ny * (R0 * .95) * Math.sin(angK);
    g.globalAlpha = al * .85;
    fill(k % 2 ? '#ffffff' : '#ffd24a');
    quad(bx, by - 2.5, bx + 2, by, bx, by + 2.5, bx - 2, by);
  }
  g.globalAlpha = 1;
}
function finAnimFx(at) {                                         // 終結技動畫的世界層：暗場 → 光之螺旋 → 兩劍融合 → 揮砍 → 劍氣
  const F = FIN, g = drawingContext, cx = Math.floor(camX), hx = P.x + 5, hy = P.y - 14, pu = .5 + .5 * Math.sin(at * 14);
  const dk = at < 3.2 ? Math.min(.62, at * .65) : Math.max(0, .62 - (at - 3.2) * .5);
  lightVignette(dk * 1.25);
  lightBloom(hx, hy - 6, 54, .42 + .15 * pu, '255,255,255', '255,226,150'); lightPillar(hx, 0, P.y + 2, 10 + 3.5 * pu, .28);                         // 全身白光
  if (at < 2.0) {                                                                         // 光之螺旋：雙股螺旋往主角匯聚
    for (let i = 0; i < 42; i++) { const u = (at * .85 + i / 42) % 1, an = i * .85 + at * 5.4, r = 64 * (1 - u); g.globalAlpha = Math.min(1, u * 2) * (at < 1.8 ? 1 : Math.max(0, (2 - at) / .2)); R(null, hx + Math.cos(an) * r - 1, hy - 10 + Math.sin(an) * r * .7 - 1, 2, 2, i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#ffd24a' : '#d8b4ff'); }
    g.globalAlpha = 1;
  }
  if (at < 2.4) {                                                                         // 腳下六芒星魔法陣（融合時逐漸亮起、旋轉）
    const ma = Math.min(1, at / .5) * (at > 2.0 ? Math.max(0, (2.4 - at) / .4) : 1), ry = 8.5 + pu * 1.3;
    g.globalAlpha = ma * .76; noFill(); stroke(255, 210, 74); strokeWeight(.95); ellipse(hx, P.y, 68, ry * 2); stroke(190, 150, 255); ellipse(hx, P.y, 46, ry * 1.35);
    // 旋轉雙三角星陣刻線
    for (let tri = 0; tri < 2; tri++) {
      beginShape();
      for (let v = 0; v < 3; v++) {
        const angV = at * 1.4 + tri * (Math.PI / 3) + v * (TWO_PI / 3);
        vertex(hx + Math.cos(angV) * 31, P.y + Math.sin(angV) * ry * .92);
      }
      endShape(CLOSE);
    }
    noStroke();
    for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6 + at * (1.2 + at * .6); R(null, hx + Math.cos(an) * 34 - 1, P.y + Math.sin(an) * ry - 1, 2, 2, i % 2 ? '#ffd24a' : '#e0b0ff'); }
    g.globalAlpha = 1;
  }
  if (at < 1.95) {                                                                        // 兩把劍：白長刃 + 黑大劍 —— 環繞 → 加速旋轉 → 交纏合一
    const fadeIn = Math.min(1, at / .45), u = at < 1.0 ? 0 : Math.min(1, (at - 1.0) / .9), e = u * u * (3 - 2 * u);
    const r = 19 * (1 - e), ph = at * 3 + e * e * 26, cs = Math.cos(ph), sn = Math.sin(ph);
    const by = hy - 30 + Math.sin(at * 3.2) * 1.8 * (1 - e) + 30 * Math.pow(e, 4);
    const W0 = { x: hx + cs * r, d: sn, a: HALF_PI - .24 * (1 - e) * cs, kind: 0, len: 30 }, K0 = { x: hx - cs * r, d: -sn, a: HALF_PI + .24 * (1 - e) * cs, kind: 1, len: 32 };
    g.globalAlpha = .34 * (1 - e); noFill(); stroke(210, 175, 255); strokeWeight(.9); ellipse(hx, by - 14, r * 2 + 8, 10); noStroke(); g.globalAlpha = 1;
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const sign = sIdx === 0 ? 1 : -1, ribbonCol = sIdx === 0 ? '#bfe8ff' : '#c58aff';
      for (let seg = 0; seg < 16; seg++) {
        const pSeg = ph - seg * .15, rx = hx + Math.cos(pSeg) * r * sign, ry = by - 14 + Math.sin(pSeg) * 5 - seg * .45;
        g.globalAlpha = fadeIn * (1 - seg / 16) * .46;
        R(null, rx - 1, ry - 1, 2.3, 2.3, ribbonCol);
      }
    }
    g.globalAlpha = 1;
    for (const q of [W0, K0].sort((p1, p2) => p1.d - p2.d)) {
      const al = fadeIn * (.72 + .28 * (q.d + 1) / 2);
      for (let k = 1; k <= 4; k++) { const pp = ph - k * (.12 + e * .25), px = hx + Math.cos(pp) * r * (q.kind ? -1 : 1); swordDetail(px, by, q.a, q.len, q.kind, al * .11 * (5 - k) * (1 - e * .6)); }
      swordDetail(q.x, by, q.a, q.len, q.kind, al);
      for (let i = 0; i < 9; i++) { const uu = (at * 1.3 + hs(i * 2.1 + q.kind * 5)) % 1; g.globalAlpha = fadeIn * (1 - uu) * .85; R(null, q.x + (hs(i * 3.7) - .5) * 9 - .5, by - q.len * uu - 1, i % 3 ? 1 : 2, i % 3 ? 1 : 2, q.kind ? (i % 2 ? '#e0b0ff' : '#a24bff') : (i % 2 ? '#ffffff' : '#bfe3ff')); }
    }
    g.globalAlpha = 1;
    if (e > 0) {
      const cr = 4 + 28 * Math.pow(e, 3);
      g.globalAlpha = .32 * e; fill('#ffd24a'); ellipse(hx, by - 16, cr * 2, cr * 2); g.globalAlpha = .62 * e; fill('#ffffff'); ellipse(hx, by - 16, cr, cr * 1.3); g.globalAlpha = 1;
      for (let i = 0; i < 12; i++) { const an = i * (TWO_PI / 12) + at * 9.5, rr = 44 * (1 - e) + 6; g.globalAlpha = e; R(null, hx + Math.cos(an) * rr - 1, by - 16 + Math.sin(an) * rr * .7 - 1, 2, 2, i % 2 ? '#ffffff' : '#ffd24a'); } g.globalAlpha = 1;
    }
  }
  if (at >= 1.85 && at < 2.8) {                                                           // 融合爆發：十字耀斑 + 放射光芒 + 多重光環
    const u = Math.min(1, (at - 1.85) / .95), ca = 1 - u, bx = hx, by2 = hy - 20;
    g.globalAlpha = ca * .52; fill('#fff6d0'); ellipse(bx, by2, 210 * (0.2 + u * 0.8), 16 + 14 * u);
    g.globalAlpha = ca * .38; fill('#ffffff'); ellipse(bx, by2, 14 + 12 * u, 130 * (0.2 + u * 0.8));
    for (let i = 0; i < 18; i++) { const an = i * Math.PI / 9 + .1, L1 = 32 + (i % 3) * 24 + 115 * u, wd = .06 + (i % 2) * .03; g.globalAlpha = ca * .58; fill(i % 2 ? '#ffffff' : '#ffe27a'); triangle(bx, by2, bx + Math.cos(an - wd) * L1, by2 + Math.sin(an - wd) * L1, bx + Math.cos(an + wd) * L1, by2 + Math.sin(an + wd) * L1); }
    noFill(); for (let k = 0; k < 3; k++) { const uu = Math.max(0, u - k * .12); g.globalAlpha = (1 - uu) * (1 - k * .25); stroke(k === 0 ? color(255, 255, 255) : k === 1 ? color(255, 210, 74) : color(190, 150, 255)); strokeWeight(2.4 - k * .5); ellipse(bx, by2, 20 + 195 * uu, 20 + 195 * uu); } noStroke(); g.globalAlpha = 1;
  }
  if (at >= 1.9) {                                                                        // 光輝之刃：舉起 → 後拉 → 揮出
    const deg = a_ => a_ * Math.PI / 180, ang0 = F.ang * 180 / Math.PI, ease = u => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 2);
    let ang = 90, len = 30 + 20 * Math.min(1, (at - 1.9) / .8);
    if (at >= 2.7 && at < 3.1) ang = 90 + 55 * ease((at - 2.7) / .4);
    else if (at >= 3.1) ang = 145 + (ang0 - 145) * ease((at - 3.1) / .18);
    if (at >= 3.1 && at < 3.5) for (let k = 5; k >= 1; k--) { const pa = 145 + (ang0 - 145) * ease((at - 3.1 - k * .02) / .18); radiantBlade(hx, hy, deg(Math.min(145, Math.max(ang0, pa))), len, .12 * (6 - k)); }
    const fade = at > 3.7 ? Math.max(0, 1 - (at - 3.7) / .5) : 1;
    radiantBlade(hx, hy, deg(ang), len, fade);
  }
  if (F.sl) {                                                                             // 劍氣 + 空間裂隙軌跡
    const sd = F.sl.d, [sdx, sdy] = dirv(F.ang), snx = -sdy, sny = sdx;
    for (let k = 4; k >= 0; k--) { const d = Math.max(0, sd - k * 13), px = F.sx + Math.cos(F.ang) * d, py = F.sy - Math.sin(F.ang) * d; slashWave(px, py, F.ang, 31, k ? .16 * (5 - k) : 1); }
    const px = F.sx + Math.cos(F.ang) * sd, py = F.sy - Math.sin(F.ang) * sd;
    g.globalAlpha = .42; fill('#fff6d0'); quad(F.sx, F.sy - 2, F.sx, F.sy + 2, px, py + 2, px, py - 2);
    g.globalAlpha = .75; fill('#ffffff'); quad(F.sx, F.sy - .7, F.sx, F.sy + .7, px, py + .7, px, py - .7);
    for (let s = 1; s <= 6; s++) {
      const u = s / 7, rx = F.sx + (px - F.sx) * u, ry = F.sy + (py - F.sy) * u + Math.sin(t * 25 + s * 2) * 3;
      g.globalAlpha = .65 * (1 - u * .4); fill(s % 2 ? '#ffd24a' : '#bfe8ff');
      quad(rx + snx * 5, ry + sny * 5, rx + sdx * 3, ry + sdy * 3, rx - snx * 5, ry - sny * 5, rx - sdx * 3, ry - sdy * 3);
    }
    g.globalAlpha = 1;
  }
}

// ---------- 背景：紅色氛圍 + 亂碼雨 ----------
function finPal(p) {
  const k = FIN.red; if (k <= 0) return p;
  const mx = (A, C) => A.map((v, i) => v + (C[i] - v) * k);
  return { t: mx(p.t, [46, 4, 12]), b: mx(p.b, [118, 14, 30]) };
}
function finRain() {                                             // 一串一串亂碼在背景後面跑動
  const F = FIN; if (F.red <= .02) return;
  const cx = Math.floor(camX), a = drawingContext, cols = 16, step = W / cols;
  for (let i = 0; i < cols; i++) {
    const x = cx + Math.floor(i * step + 3 + hs(i * 3.3) * 8), sp = 26 + hs(i * 7.1) * 46, len = 6 + Math.floor(hs(i * 5.9) * 5), cyc = H + len * 9;
    const head = ((t * sp + hs(i * 2.2) * cyc) % cyc) - len * 2;
    for (let r = 0; r < len; r++) {
      const y = Math.floor(head - r * 9); if (y < -8 || y > GY) continue;
      const seed = i * 131 + r * 17 + Math.floor(t * 7 + r * .3), al = (1 - r / len) * F.red, col = r === 0 ? '#ffb0b8' : '#c8283a';
      a.globalAlpha = Math.min(1, al * (r === 0 ? 1.1 : .8));
      for (let b = 0; b < 9; b++) if (hs(seed * 1.7 + b * 3.1) > .5) R(null, x + (b % 3) * 2, y + Math.floor(b / 3) * 2, 2, 2, col);
    }
  }
  a.globalAlpha = 1;
}
function finOverlay() {                                          // 紅光 + 上下暗邊
  const F = FIN; if (F.red <= .02) return; const cx = Math.floor(camX);
  fill(255, 20, 40, 34 * F.red + 8 * F.red * Math.sin(t * 5)); rect(cx, 0, W, H);
  fill(40, 0, 8, 70 * F.red); rect(cx, 0, W, 10); rect(cx, H - 10, W, 10);
}

// ---------- 博士的暗紅翅膀 ----------
function docWings(cx, fy, wing, face) {
  const g = drawingContext, flap = Math.sin(t * 5) * .12, sy = fy - 26;
  g.globalAlpha = .24 * wing; fill('#ff2030'); ellipse(cx, fy - 20, 82 * wing, 54 * wing); g.globalAlpha = 1;
  for (const s of [-1, 1]) {
    const sx = cx + s * 3, tips = [];
    for (let i = 0; i < 7; i++) {
      const an = -Math.PI / 2 + s * (.52 + i * .23 + flap), L = (38 - i * 2.4) * wing, tx = sx + Math.cos(an) * L, ty = sy + Math.sin(an) * L, pn = [-Math.sin(an), Math.cos(an)];
      tips.push([tx, ty]);
      fill('#1a0408'); triangle(sx + pn[0] * 3.6, sy + pn[1] * 3.6, sx - pn[0] * 3.6, sy - pn[1] * 3.6, tx, ty);
      fill('#5a0a14'); triangle(sx + pn[0] * 2.3, sy + pn[1] * 2.3, sx - pn[0] * 2.3, sy - pn[1] * 2.3, sx + (tx - sx) * .92, sy + (ty - sy) * .92);
      fill('#c42234'); triangle(sx + pn[0] * 1.2, sy + pn[1] * 1.2, sx - pn[0] * 1.2, sy - pn[1] * 1.2, sx + (tx - sx) * .82, sy + (ty - sy) * .82);
    }
    g.globalAlpha = .58; fill('#2a050c'); for (let i = 0; i < tips.length - 1; i++) triangle(sx, sy + 4, tips[i][0], tips[i][1], tips[i + 1][0], tips[i + 1][1]); g.globalAlpha = 1;
    fill('#ff4a5a'); for (let i = 0; i < tips.length; i += 2) ellipse(tips[i][0], tips[i][1], 2.8, 2.8);
  }
}

// ---------- 新敵人：黑影 / 分裂體 / 大型實驗體 ----------
const enDmg = e => ({ b: 30, g: 26, s: 16, z: 10 + (3 - (e.gen || 0)) * 3, X: 34 }[e.tp] || 18);
function enAI(e, dt, sp) {
  if (e.tp === 's') {                                            // 黑影：忽快忽慢，會突然衝刺
    e.dcd = (e.dcd === undefined ? random(.6, 1.4) : e.dcd) - dt; sp = 36;
    if (e.dcd <= 0) { e.dcd = random(1.4, 2.4); e.dash = .38; e.d = Math.sign(P.x - e.x) || 1; sfx('swing'); }
    if (e.dash > 0) { e.dash -= dt; sp = 175; if (dt > 0) parts.push({ x: e.x - e.d * random(0, 8), y: e.y - random(2, 14), vx: -e.d * 20, vy: random(-8, 8), l: .25, m: .25, c: random(['#1c0a20', '#5a1030', '#ff2a3a']), s: 2, g: 0 }); }
  } else if (e.tp === 'X') {                                     // 大型實驗體：追擊、揮爪、跺地衝擊波
    e.sx = e.sx || 'walk'; e.sT = (e.sT || 0) + dt; const dx = P.x - e.x;
    if (e.sx === 'walk') { sp = 20; e.d = dx < 0 ? -1 : 1; e.sc = (e.sc === undefined ? 3.5 : e.sc) - dt; if (Math.abs(dx) < 36) { e.sx = 'wind'; e.sT = 0; sfx('tele'); } else if (e.sc <= 0) { e.sx = 'slamw'; e.sT = 0; sfx('tele'); } }
    else if (e.sx === 'wind') { sp = 0; if (e.sT > .75) { e.sx = 'swing'; e.sT = 0; sh = 3; sfx('boom'); if (Math.abs(P.x - e.x) < 50 && (P.x - e.x) * e.d > -12 && P.y > GY - 22 && P.inv <= 0) hitPlayer(40); burst(e.x + e.d * 26, GY - 14, 16, ['#ffffff', '#ff6a7a'], 70); } }
    else if (e.sx === 'swing') { sp = 0; if (e.sT > .45) { e.sx = 'walk'; e.sT = 0; } }
    else if (e.sx === 'slamw') { sp = 0; if (e.sT > .9) { e.sx = 'slam'; e.sT = 0; sh = 6; sfx('boom'); for (const sg of [-1, 1]) Bl.push({ x: e.x + sg * 12, y: GY - 4, vx: sg * 100, vy: 0, tr: 5 }); } }
    else if (e.sx === 'slam') { sp = 0; if (e.sT > .5) { e.sx = 'walk'; e.sT = 0; e.sc = random(4, 5.5); } }
  }
  return sp;
}
function drawShadow(e) {
  const x = Math.floor(e.x), y = Math.floor(e.y), a = drawingContext, f = e.f > 0, d = e.d || 1, c = f ? '#ffffff' : '#07030c', c2 = f ? '#ffffff' : '#240c34';
  if (e.dash > 0) for (let k = 1; k <= 4; k++) { a.globalAlpha = .24 / k; R(null, x - d * k * 7 - 4, y - 14, 8, 12, '#3a1054'); }
  a.globalAlpha = f ? 1 : .84 + .1 * Math.sin(e.ph * 1.3);
  R(null, x - 4, y - 14, 8, 8, c); R(null, x - 5, y - 11, 10, 4, c2); R(null, x - 3, y - 19, 6, 6, c);
  for (let k = 0; k < 4; k++) R(null, x - 4 + k * 2 + (Math.floor(e.ph + k) % 2), y - 6 + k, 2, 6 - k, c);
  R(null, x + d * 4 - (d < 0 ? 4 : 0), y - 13, 5, 2.2, c); R(null, x + d * 9 - (d < 0 ? 1 : 0), y - 14, 2.2, 1.4, '#c58aff');
  R(null, x - 2, y - 17, 2.2, 1.2, '#ff2a3a'); R(null, x + 1, y - 17, 2.2, 1.2, '#ff2a3a');
  a.globalAlpha = 1;
}
function drawBlob(e) {
  const g = e.gen || 0, r = [10, 7.5, 5.5, 4][g], x = Math.floor(e.x), y = Math.floor(e.y), sq = Math.sin(e.ph * 1.2) * .12, f = e.f > 0;
  const c1 = f ? '#ffffff' : '#7a2a4a', c2 = f ? '#ffffff' : '#b84874', c3 = f ? '#ffffff' : '#4a1230', rr = Math.round(r * (1 + sq)), ry = Math.max(2, Math.round(r * (1 - sq)));
  for (let dy = 0; dy <= 2 * ry; dy++) { const yy = dy - ry, w = Math.floor(rr * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry + .1)))); R(null, x - w, y - 2 * ry + dy, w * 2 + 1, 1, dy < ry * .6 ? c2 : dy > ry * 1.4 ? c3 : c1); }
  if (!f) R(null, x - Math.max(1, Math.round(rr * .55)), y - ry * 2 + 2, 2, 2, 'rgba(255,220,235,.55)');
  const ex = Math.max(1, Math.round(rr * .42)), ey = y - ry - 1;
  R(null, x - ex - 1, ey - 1, 2.2, 2.2, '#ffffff'); R(null, x + ex - 1, ey - 1, 2.2, 2.2, '#ffffff'); R(null, x - ex, ey, 1.1, 1.1, '#a02010'); R(null, x + ex, ey, 1.1, 1.1, '#a02010');
  if (g < 2) R(null, x - ex, ey + 3, ex * 2 + 1, 1.2, '#1a0610');
}
function drawColossus(e) {
  const x = Math.floor(e.x), y = Math.floor(e.y), f = e.f > 0, d = e.d || 1, br = Math.round(Math.sin(e.ph * .5)), sx = e.sx || 'walk';
  const sk = f ? '#ffffff' : '#6b4c6e', sd = f ? '#ffffff' : '#43304a', hl = f ? '#ffffff' : '#a47eaa', fl = f ? '#ffffff' : '#a82e40', fd = f ? '#ffffff' : '#5a1220', dk = f ? '#ffffff' : '#1a0e1e';
  if (sx === 'wind' || sx === 'slamw') { drawingContext.globalAlpha = .2 + .14 * Math.sin(t * 30); fill('#ff2a3a'); ellipse(x, y - 30, 78, 88); drawingContext.globalAlpha = 1; }
  const raise = sx === 'wind' ? Math.min(1, (e.sT || 0) / .7) : sx === 'slamw' ? Math.min(1, (e.sT || 0) / .9) : sx === 'swing' ? -.4 : 0, ao = Math.round(-raise * 24);
  R(null, x - 16, y - 16, 11, 16, sd); R(null, x + 5, y - 16, 11, 16, sd); R(null, x - 18, y - 4, 14, 4, dk); R(null, x + 4, y - 4, 14, 4, dk);
  R(null, x - 20, y - 44 + br, 40, 30, sk); R(null, x - 20, y - 44 + br, 40, 3, hl); R(null, x - 20, y - 18, 40, 4, sd);
  for (let k = 0; k < 5; k++) R(null, x - d * 22 - (d > 0 ? 4 : -2), y - 46 + k * 7 + br, 4, 3, dk);
  R(null, x - 8, y - 40 + br, 16, 20, dk); R(null, x - 7, y - 39 + br, 14, 18, f ? '#ffffff' : '#247854');
  for (let k = 0; k < 4; k++) R(null, x - 5.5 + k * 3.5, y - 22 - ((t * 11 + k * 7) % 14) + br, 2, 2, 'rgba(195,255,220,.78)');
  for (let k = 0; k < 3; k++) { R(null, x - 18, y - 36 + k * 5 + br, 8, 1, fd); R(null, x + 10, y - 36 + k * 5 + br, 8, 1, fd); }
  R(null, x - 3, y - 30 + br, 1.2, 12, fl); R(null, x + 2, y - 28 + br, 1.2, 10, fl);
  const ax = d > 0 ? x + 17 : x - 29;
  R(null, ax, y - 44 + br + (ao > 0 ? 0 : ao), 12, 28, sk); R(null, ax, y - 44 + br + ao, 12, 3, hl); R(null, ax - 1, y - 18 + ao, 14, 6, sd);
  for (let k = 0; k < 3; k++) R(null, ax + k * 4 - 1, y - 12 + ao, 3.2, 8.5, f ? '#ffffff' : '#f0e8d8');
  R(null, d > 0 ? x - 30 : x + 20, y - 40 + br, 8, 22, sd);
  R(null, x - 9 + d * 3, y - 60 + br, 18, 15, sk); R(null, x - 9 + d * 3, y - 60 + br, 18, 2, hl); R(null, x - 8 + d * 3, y - 49 + br, 16, 4, dk);
  for (let k = 0; k < 5; k++) R(null, x - 7 + d * 3 + k * 3, y - 50 + br, 1.2, 2, '#f0e8d8');
  R(null, x - 6 + d * 3, y - 57 + br, 3, 3, f ? '#ffffff' : '#ffd24a'); R(null, x + d * 3, y - 57 + br, 3, 3, f ? '#ffffff' : '#ffd24a'); R(null, x + 5 + d * 3, y - 56 + br, 3, 3, f ? '#ffffff' : '#ff3a3a');
  R(null, x - 5 + d * 3, y - 56 + br, 1.1, 1.1, '#a02010'); R(null, x + 1 + d * 3, y - 56 + br, 1.1, 1.1, '#a02010');
  R(null, x - 10, y - 58 + br, 1.4, 14, '#46a27c'); R(null, x + 10, y - 58 + br, 1.4, 14, '#46a27c');
}

// ---------- 音樂：「fin」——超級熱血的終末戰曲（188 BPM，A 小調英雄進行） ----------
SG.fin = { bpm: 188, r: [57, 53, 55, 52], q: [0, 1, 1, 1], d: 2, L: [
  [81, 0, 84, 0, 88, 0, 84, 81, 83, 0, 81, 0, 79, 81, 0, 0],
  [77, 0, 81, 0, 84, 0, 81, 77, 79, 0, 77, 0, 76, 77, 0, 0],
  [79, 0, 83, 0, 86, 0, 83, 79, 81, 0, 79, 0, 78, 79, 0, 0],
  [80, 0, 83, 0, 88, 0, 86, 83, 84, 0, 83, 0, 80, 83, 84, 86]] };
function finStep(s2, t0) {
  const S2 = SG.fin, bar = Math.floor(s2 / 16) % 4, k = s2 % 16, r = S2.r[bar], T = [[0, 3, 7], [0, 4, 7]][S2.q[bar]], sd = 60 / S2.bpm / 4;
  if (k % 2 === 0) tone(mf(r - 12), t0, sd * 1.8, 'sawtooth', .15);
  if (k % 4 === 0) tone(mf(r - 24), t0, sd * 3.2, 'triangle', .26);
  if ([0, 3, 6, 8, 10, 12, 14].includes(k)) { tone(mf(r), t0, sd * 1.4, 'sawtooth', .06); tone(mf(r + T[2]), t0, sd * 1.4, 'sawtooth', .05); tone(mf(r + 12), t0, sd * 1.4, 'square', .035); }
  const ln = S2.L[bar][k];
  if (ln) { tone(mf(ln), t0, sd * 2.1, 'square', .085); tone(mf(ln - 12), t0, sd * 2.1, 'sawtooth', .04); if (k % 4 === 0) tone(mf(ln + 12), t0, sd * 1.2, 'square', .025); }
  tone(mf(r + 24 + T[[0, 1, 2, 1][k % 4]]), t0, sd * .7, 'triangle', .035);
  if (k % 4 === 0 || k === 6 || k === 10) tone(150, t0, .12, 'sine', .5, 40);
  if (k === 4 || k === 12) { nz(t0, .12, .25, 1500); tone(190, t0, .08, 'triangle', .16); }
  nz(t0, .03, .05, 7000); if (k % 4 === 2) nz(t0, .09, .05, 6000);
  if (k === 0 && bar === 0) nz(t0, .8, .16, 2500);
  if (bar === 3 && k >= 12) nz(t0, .06, .18, 1800);
}

// ---------- 劇情 ----------
CUTS.docfin1 = { bg: 'scene', L: [
  { w: '博士', s: '你比我想的再難纏一點。' },
  { w: '博士', s: '你讓我有些心急了。' },
  { w: '博士', s: '你身上那張底牌，還不願意揭開嗎？' },
  { w: '博士', s: '為了讓你我的戰鬥得以盡興——' },
  { w: '博士', s: '我就壓上我全部的籌碼吧。', fx: () => { sh = 6; sfx('boom'); } }],
  done: () => finBegin() };
CUTS.docfin2 = { bg: 'scene', L: [
  { s: '實驗體的巨爪重重落下，主角被轟飛，撞上了牆壁。', fx: () => { sh = 8; sfx('boom'); } },
  { w: HERO, s: '……咳……' },
  { w: '博士', s: '結束了。你的力量，不過如此。' },
  { s: '面前是遮天蔽日的實驗體，頭頂是展翼的博士——主角已經無路可退。' },
  { glow: true, s: '就在意識模糊的那一刻，一股溫熱的白光，從他身體深處湧了上來。', fx: () => sfx('tele') },
  { glow: true, s: '母親。父親。那些被騙上列車的人們……' },
  { glow: true, w: HERO, s: '還不能……倒在這裡。' }],
  done: () => finPrompt() };

// =====================================================================
//  精修包：題目詳解 / 柔光特效 / 爸爸場景重畫 / 每個屬性節點 3 種小遊戲
//  整段貼在 sketch.js 的「最後面」。舊的 function drawFather、function finGlow 要整個刪掉（已改成下面這份）。
// =====================================================================
// ---------- 題目詳解（以題目文字為鍵；questions.csv 的「解析」欄有填就優先用 CSV） ----------
const QEXP = {
"「春眠不覺曉」的下一句？": "出自孟浩然〈春曉〉：「春眠不覺曉，處處聞啼鳥。夜來風雨聲，花落知多少。」春天睡得香甜，不知不覺天已亮，到處都聽得到鳥鳴。「夜來風雨聲」是第三句；「欲窮千里目」則是王之渙〈登鸛雀樓〉。",
"〈岳陽樓記〉的作者是？": "〈岳陽樓記〉是北宋范仲淹的名作，名句「先天下之憂而憂，後天下之樂而樂」表現士大夫的胸懷。蘇軾寫〈赤壁賦〉，杜甫是唐代詩人，韓愈寫〈師說〉。",
"成語「畫蛇添足」的意思？": "出自《戰國策》：有人比賽畫蛇，先畫好的人又替蛇添上腳，反而輸了。比喻做多餘的事，反而弄巧成拙。精益求精是已經很好還要更好；功虧一簣是差最後一點而失敗；一氣呵成是一口氣完成。",
"被稱為「詩仙」的是？": "李白詩風豪放飄逸，被稱為「詩仙」；杜甫則被稱為「詩聖」。",
"「三顧茅廬」指劉備拜訪誰？": "東漢末年，劉備三次親自拜訪隱居隆中的諸葛亮，才請他出山輔佐，諸葛亮在〈出師表〉中寫下「三顧臣於草廬之中」。後來比喻誠心誠意、一再邀請賢才。關羽、張飛是劉備的結義兄弟，曹操則是對手。",
"成語「亡羊補牢」的意思？": "羊跑掉後才去修補羊圈，比喻出了差錯之後趕快設法補救，還來得及避免更大的損失。",
"「但願人長久」的下一句？": "出自蘇軾〈水調歌頭〉：「人有悲歡離合，月有陰晴圓缺，此事古難全。但願人長久，千里共嬋娟。」意思是只願彼此平安長久，即使相隔千里，也能共賞同一輪明月。「低頭思故鄉」是李白〈靜夜思〉，「一覽眾山小」是杜甫〈望嶽〉。",
"下列何者是四大名著之一？": "四大名著是《紅樓夢》《西遊記》《三國演義》《水滸傳》。《聊齋志異》是蒲松齡的誌怪短篇小說，《儒林外史》諷刺科舉制度，《老殘遊記》是晚清的遊記體小說，都很有名，但不在四大名著之列。",
"「欲窮千里目」的下一句？": "出自王之渙〈登鸛雀樓〉：「白日依山盡，黃河入海流。欲窮千里目，更上一層樓。」想看得更遠，就要再登上一層樓，比喻要有更高的視野，就得更加努力。「春風又綠江南岸」是王安石〈泊船瓜洲〉的詩句。",
"成語「井底之蛙」比喻？": "出自《莊子．秋水》：住在井底的青蛙，只看見井口大的一片天，就以為天只有那麼大。比喻見識狹小、自以為是的人。",
"被稱為「詩聖」的是？": "杜甫的詩反映戰亂與百姓疾苦，被稱為「詩史」，他本人被尊為「詩聖」。李白豪放飄逸，是「詩仙」；王維山水詩充滿禪意，被稱為「詩佛」；李商隱的詩典雅含蓄。",
"「己所不欲」的下一句？": "出自《論語．衛靈公》，孔子說「己所不欲，勿施於人」：自己不願意承受的事，就不要加在別人身上，這是儒家「恕道」的精神。「不亦樂乎」出自〈學而〉，「必有我師」出自「三人行，必有我師焉」。",
"「學而不思則罔」的下一句？": "出自《論語．為政》：只讀書而不思考，會迷惘而沒有收穫（罔）；只空想而不讀書，會疲困而沒有根據（殆）。強調學習與思考必須並重。",
"「刻舟求劍」比喻？": "出自《呂氏春秋》：楚人坐船渡江，劍掉進水裡，他在船舷刻下記號，船靠岸後才照記號下水找劍。比喻拘泥舊法、不知隨情勢變通。",
"《出師表》的作者是？": "《出師表》是三國時蜀漢丞相諸葛亮出兵北伐前，上給後主劉禪的奏章，文中自述「臣本布衣，躬耕於南陽」，表達對先帝的感恩與忠誠。曹操寫〈短歌行〉，司馬遷寫《史記》，陶淵明寫〈桃花源記〉。",
"「紙上談兵」形容？": "出自《史記》：趙括只會背兵書、空談兵法，不懂實戰，長平之戰大敗。比喻只會空談理論，無法解決實際問題。",
"Which word means \"happy\"?": "glad 意思是「高興的」，和 happy 同義。angry 是生氣的，tired 是疲倦的，hungry 是飢餓的。",
"She ___ to school every day.": "主詞 She 是第三人稱單數，現在簡單式的動詞要加 s 或 es，go 要變成 goes。go 用在 I / you / we / they；going 和 gone 不能單獨當動詞使用。",
"Past tense of \"buy\" is?": "buy 是不規則動詞，過去式是 bought。",
"Opposite of \"difficult\"?": "difficult（困難的）的反義詞是 easy（容易的）。hard 和 difficult 意思相近，不是反義；heavy 是重的，high 是高的。",
"Which one is a fruit?": "apple（蘋果）是水果。carrot（紅蘿蔔）是蔬菜，bread（麵包）是主食，milk（牛奶）是飲品。",
"There ___ three cats.": "There be 句型的 be 動詞要和後面的名詞單複數一致。three cats 是複數，所以用 are；is 用在單數名詞，am 只和 I 搭配。",
"He is taller ___ me.": "比較級後面要用 than 引出比較的對象，taller than me 是「比我高」。then 是「然後」，that 是「那個」，as 要成對使用（as ... as）。",
"Yesterday I ___ a movie.": "Yesterday（昨天）表示過去，動詞要用過去式。watch 是規則動詞，字尾加 ed 變成 watched。watch 是原形，watching 是進行式，watches 是第三人稱單數現在式。",
"Opposite of \"hot\"?": "hot（熱的）的反義詞是 cold（冷的）。warm（溫暖的）介於兩者之間，不是反義；spicy 是辣的，wet 是濕的。",
"Plural of \"child\" is?": "child 是不規則名詞，複數是 children。childs、childes 都是錯誤拼法，childrens 則是多加了 s（children 本身已是複數）。",
"Which one is a color?": "purple（紫色）是顏色。pencil（鉛筆）、piano（鋼琴）、pillow（枕頭）雖然都以 p 開頭，但都不是顏色。",
"I ___ breakfast every morning.": "every morning（每天早上）表示習慣，要用現在簡單式。主詞 I 搭配動詞原形 eat；eats 用在第三人稱單數；eating 缺少 be 動詞；ate 是過去式。",
"What is the past tense of \"write\"?": "write 是不規則動詞，三態變化是 write – wrote – written。過去式是 wrote；written 是過去分詞，要搭配 have / has 或被動語態才能使用。",
"Choose the correct article: ___ apple": "apple 的第一個音是母音 /æ/，前面的不定冠詞要用 an（an apple）。a 用在子音開頭的字（a book）；thee 是古英文；some 不能直接放在單數可數名詞前。",
"What is the opposite of \"ancient\"?": "ancient（古代的）的反義詞是 modern（現代的）。old 和 historic 都和「老舊、歷史」有關，early 是「早的」，都不是反義。",
"They ___ playing football now.": "now（現在）表示現在進行式，結構是 be 動詞 + V-ing。主詞 They 是複數，be 動詞用 are。is 搭配單數，am 只搭配 I。",
"12 × 8 = ?": "12 × 8 = 12 × 10 − 12 × 2 = 120 − 24 = 96。",
"3x + 5 = 20，x = ?": "兩邊先減 5 得 3x = 15，再除以 3 得 x = 5。",
"邊長 7 的正方形，周長是？": "正方形四邊等長，周長 = 邊長 × 4 = 7 × 4 = 28。14 是 7 × 2，49 是面積 7 × 7，都不是周長。",
"200 的 15% 是？": "15% = 15 ÷ 100 = 0.15，200 × 0.15 = 30。也可以心算：10% 是 20，5% 是 10，相加得 30。",
"144 ÷ 12 = ?": "除法可以用乘法檢驗：12 × 12 = 144，所以 144 ÷ 12 = 12。",
"7² − 3² = ?": "先算平方再相減：7² = 7 × 7 = 49，3² = 3 × 3 = 9，49 − 9 = 40。別把平方誤當成乘以 2，否則會算出 14 − 6 = 8。",
"三角形內角和是？": "任何三角形的三個內角相加都是 180°。",
"0.5 + 0.25 = ?": "小數點對齊再相加：0.50 + 0.25 = 0.75。也可以換成分數：1/2 + 1/4 = 3/4 = 0.75。",
"長 8 寬 5 的長方形面積？": "長方形面積 = 長 × 寬 = 8 × 5 = 40。13 是 8 + 5，26 是周長 2 × (8 + 5)，都不是面積。",
"2x = 18，x = ?": "2x = 18，兩邊同時除以 2，得 x = 9。驗算：2 × 9 = 18，成立。",
"5 × 5 × 5 = ?": "5 × 5 × 5 = 5³：先算 5 × 5 = 25，再乘 5 得 125。25 只是 5²，少乘了一次。",
"1/2 + 1/4 = ?": "分母不同要先通分：1/2 = 2/4，所以 2/4 + 1/4 = 3/4。不能把分子分母各自相加（那樣會得到錯誤的 2/6）。",
"15% of 240 = ?": "15% = 0.15，240 × 0.15 = 36。心算：10% 是 24，5% 是 12，24 + 12 = 36。",
"若 4x = 36，x = ?": "4x = 36，兩邊同時除以 4，得 x = 9。驗算：4 × 9 = 36，成立。",
"半徑 3 的圓，直徑是？": "直徑 = 半徑 × 2 = 3 × 2 = 6。9 是半徑的平方（3 × 3），12 是 3 × 4，都不是直徑。",
"2.5 × 4 = ?": "2.5 × 4 = (2 + 0.5) × 4 = 8 + 2 = 10。也可以先算 25 × 4 = 100，再把小數點往左移一位。",
"水的化學式是？": "水分子由 2 個氫原子與 1 個氧原子組成，所以是 H2O。",
"光合作用吸收哪種氣體？": "植物吸收二氧化碳與水，利用光能製造養分，並釋出氧氣。",
"下列何者是哺乳類？": "鯨魚用肺呼吸、胎生、哺乳，是哺乳類。鯊魚是魚類（用鰓呼吸），鱷魚是爬蟲類，章魚是軟體動物。",
"一大氣壓下水的沸點？": "在一大氣壓（海平面）下，水的沸點是 100°C。氣壓變低（例如高山上）沸點會下降，所以 90°C、80°C 不是標準值；120°C 需要加壓才能達到。",
"地球自轉一圈約需？": "地球自轉一圈約 24 小時，造成晝夜交替。365 天是公轉一圈（一年），月球繞地球一圈約 29.5 天，12 小時不是自轉週期。",
"離太陽最近的行星是？": "八大行星由近到遠依序是水星、金星、地球、火星、木星、土星、天王星、海王星，最靠近太陽的是水星。",
"聲音無法在哪裡傳播？": "聲音靠介質（空氣、水、固體）振動傳遞，真空中沒有介質，所以無法傳播。",
"人體最大的器官是？": "皮膚是人體面積最大的器官，成人約 1.5～2 平方公尺，負責保護身體、調節體溫與感覺。肝臟是最大的內臟器官，但比皮膚小。",
"下列何者是再生能源？": "再生能源能在短時間內由自然界補充，例如太陽能、風力、水力、地熱。煤、石油、天然氣是化石燃料，要經過千萬年形成，用完很難再生，燃燒時還會排放二氧化碳。",
"磁鐵的同極會？": "磁鐵「同名極相斥、異名極相吸」：N 極與 N 極會互相排斥，N 極與 S 極才會互相吸引。",
"水在幾度結冰？": "一大氣壓下，水的凝固點是 0°C。",
"植物主要靠什麼吸水？": "根（尤其是根毛）負責吸收水分和礦物質，再經由莖運送到葉。葉主要進行光合作用和蒸散，花負責生殖，果實用來保護種子。",
"植物行光合作用主要在哪個構造？": "葉綠體含有葉綠素，能吸收光能製造葡萄糖，是光合作用的場所。粒線體負責細胞呼吸產生能量，細胞核存放遺傳物質，液胞儲存水分與物質。",
"地球的天然衛星是？": "月球繞著地球公轉，是地球唯一的天然衛星。火星、金星是行星，太陽是恆星。",
"電流的常用單位是？": "電流的單位是安培（A）。伏特（V）是電壓的單位，瓦特（W）是功率，歐姆（Ω）是電阻。",
"人體負責運送氧氣的血球是？": "紅血球含有血紅素，能結合氧氣並運送到全身。白血球負責對抗病菌，血小板幫助血液凝固，神經細胞則負責傳遞訊息。",
"臺灣最高的山是？": "玉山主峰海拔約 3,952 公尺，是臺灣第一高峰。",
"面積最大的洲是？": "亞洲面積約 4,400 萬平方公里，約占全球陸地的三成，也是人口最多的洲。非洲面積第二，大洋洲則是七大洲中最小的。",
"三權分立：行政、立法與？": "三權指行政、立法、司法，彼此分立、互相制衡。",
"最先統一中國的朝代？": "西元前 221 年，秦始皇統一六國，建立中國第一個中央集權的統一王朝，並統一文字、貨幣與度量衡。漢朝是繼秦而起，唐、宋都更晚。",
"面積最大的海洋是？": "太平洋面積約 1.65 億平方公里，比全球所有陸地加起來還大，約占海洋面積的一半。大西洋是第二大，北冰洋最小。",
"孫中山領導革命推翻了？": "孫中山領導革命，1911 年辛亥革命（武昌起義）爆發，推翻了清朝的統治，1912 年建立中華民國，結束兩千多年的帝制。明朝與元朝在更早的時代就已滅亡。",
"絲路連接中國與哪裡？": "漢代張騫出使西域後，絲路逐漸形成：從長安出發，經中亞、西亞通往歐洲，運送絲綢、茶葉與香料，也傳播了宗教與文化。絲路不通往南美洲、澳洲或北極。",
"赤道附近的氣候多屬？": "赤道附近陽光直射，終年炎熱多雨，多屬熱帶氣候（如熱帶雨林）。寒帶在高緯度的極地，溫帶在中緯度，乾燥帶多在副熱帶與內陸。",
"保障人民表達意見的是？": "言論自由是基本人權，我國憲法第 11 條保障人民的言論、講學、著作及出版自由。服兵役、繳稅與接受國民教育是國民的義務，不是權利的保障。",
"北半球白天最長的節氣？": "夏至（約 6 月 21 日）太陽直射北回歸線，北半球白天最長、黑夜最短。冬至相反，白天最短；春分與秋分則晝夜幾乎等長。",
"面積最小的洲是？": "七大洲面積由大到小：亞洲、非洲、北美洲、南美洲、南極洲、歐洲、大洋洲。大洋洲約 850 萬平方公里，是最小的洲。",
"聯合國總部在哪個城市？": "聯合國總部位於美國紐約。日內瓦設有聯合國歐洲辦事處，是重要的分部，但不是總部；倫敦和巴黎也不是。",
"臺灣位於哪個洋的西側？": "臺灣位於亞洲大陸的東南方，東邊是廣闊的太平洋，西邊隔著臺灣海峽與中國大陸相望，所以是在太平洋的西側。",
"世界上流量最大的河流是？": "亞馬遜河位於南美洲，流量居世界第一，約占全球河川入海水量的五分之一，流域孕育了廣大的熱帶雨林。尼羅河以長度著稱，但流量遠小於亞馬遜河。",
"民主政治的重要原則之一是？": "民主政治的重要原則包括主權在民、權力分立、法治、保障人權與定期公平選舉。世襲統治、君主專制與取消選舉都違背民主精神。",
"地中海位於哪兩洲之間？": "地中海被歐洲、非洲與亞洲環繞，北岸是歐洲，南岸是非洲，位在歐洲與非洲之間。"
};

// ---------- 柔光特效：光暈 / 光柱 / 光芒 / 地面光環 / 暗角（用 canvas 漸層 + 加色混合，邊緣全是柔邊） ----------
function lightBloom(x, y, r, a, inner, outer) {                    // 柔和光暈：中心最亮，往外漸淡
  const c = drawingContext; c.save(); c.globalAlpha = 1; c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, 'rgba(' + inner + ',' + Math.min(1, a) + ')'); g.addColorStop(.4, 'rgba(' + outer + ',' + Math.min(1, a * .42) + ')'); g.addColorStop(1, 'rgba(' + outer + ',0)');
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
function lightPillar(x, yTop, yBot, w, a) {                        // 往上延伸的光柱：中間亮、兩側與頂端漸隱
  const c = drawingContext; c.save(); c.globalAlpha = 1; c.globalCompositeOperation = 'lighter';
  const gx = c.createLinearGradient(x - w, 0, x + w, 0); gx.addColorStop(0, 'rgba(255,240,200,0)'); gx.addColorStop(.5, 'rgba(255,255,255,' + Math.min(1, a) + ')'); gx.addColorStop(1, 'rgba(255,240,200,0)');
  c.fillStyle = gx; c.beginPath(); c.moveTo(x - w, yBot); c.lineTo(x - w * .3, yTop); c.lineTo(x + w * .3, yTop); c.lineTo(x + w, yBot); c.closePath(); c.fill();
  const gy = c.createLinearGradient(0, yBot, 0, yTop); gy.addColorStop(0, 'rgba(255,255,255,' + Math.min(1, a * .5) + ')'); gy.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = gy; c.fillRect(x - w * .22, yTop, w * .44, yBot - yTop); c.restore();
}
function lightStreaks(x, y, T, k) {                                // 緩慢旋轉的細長光芒（尖端漸隱）
  const c = drawingContext; c.save(); c.globalAlpha = 1; c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) {
    const an = i * Math.PI * 2 / 9 + T * .22, L = 62 + 22 * Math.sin(T * 1.7 + i * 2.1), hw = .045 + .02 * Math.sin(T * 2.3 + i);
    const g = c.createLinearGradient(x, y, x + Math.cos(an) * L, y + Math.sin(an) * L); g.addColorStop(0, 'rgba(255,248,220,' + .3 * k + ')'); g.addColorStop(1, 'rgba(255,248,220,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an - hw) * L, y + Math.sin(an - hw) * L); c.lineTo(x + Math.cos(an + hw) * L, y + Math.sin(an + hw) * L); c.closePath(); c.fill();
  }
  c.restore();
}
function lightRings(x, y, T, k) {                                  // 從腳下擴散的扁平光環
  const c = drawingContext; c.save(); c.globalAlpha = 1; c.globalCompositeOperation = 'lighter'; c.lineWidth = 1.1;
  for (let i = 0; i < 3; i++) { const u = (T * .65 + i / 3) % 1, rx = 8 + u * 46; c.strokeStyle = 'rgba(255,245,210,' + (1 - u) * .55 * k + ')'; c.beginPath(); c.ellipse(x, y, rx, rx * .26, 0, 0, Math.PI * 2); c.stroke(); }
  c.restore();
}
function lightVignette(a) {                                        // 暗角：中間保持明亮，只把四周壓暗
  const c = drawingContext, cx = camX + W / 2; c.save(); c.globalAlpha = 1;
  const g = c.createRadialGradient(cx, H * .52, 24, cx, H * .52, W * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + Math.min(.9, a) + ')');
  c.fillStyle = g; c.fillRect(camX, 0, W, H); c.restore();
}
function finGlow(T, k) {                                           // 主角覺醒的白光：光柱 + 光暈 + 光芒 + 光環 + 核心
  const hx = P.x + 3, hy = P.y - 14, pu = .5 + .5 * Math.sin(T * 5);
  lightVignette(.6 * k);
  lightPillar(hx, 0, P.y + 2, 12 + 3 * pu, .4 * k);
  lightBloom(hx, hy - 4, 54 + 6 * pu, .5 * k, '255,255,255', '255,226,150');
  lightStreaks(hx, hy - 6, T, k);
  lightRings(hx, P.y + 1, T, k);
  lightBloom(hx, hy - 8, 18, (.2 + .12 * pu) * k, '255,255,255', '255,255,255');
}

// ---------- 光錐 ----------
function lightCone(x0, y0, w0, x1, y1, w1, a, rgb) {              // 由 (x0,y0) 往 (x1,y1) 的柔和光錐，越遠越淡
  const c = drawingContext; c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(x0 - w0, y0); c.lineTo(x0 + w0, y0); c.lineTo(x1 + w1, y1); c.lineTo(x1 - w1, y1); c.closePath(); c.fill(); c.restore();
}

// ---------- 手術台上的父親（博士房間的門後） ----------
function fanPoly(pts, col) {                                       // 以重心為中心的三角扇，畫實心多邊形
  let cx = 0, cy = 0; for (const p of pts) { cx += p[0]; cy += p[1]; } cx /= pts.length; cy /= pts.length; fill(col);
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; triangle(cx, cy, a[0], a[1], b[0], b[1]); }
}
function outPoly(pts, col, outc) {                                  // 帶 1 像素外框的多邊形
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) fanPoly(pts.map(p => [p[0] + dx, p[1] + dy]), outc);
  fanPoly(pts, col);
}
function limb(x0, y0, x1, y1, w0, w1, col, outc) {                  // 一段手臂：兩端粗細不同的連續方塊，兩端各補圓頭，所以不會斷開
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (const [pad, c] of [[1.2, outc], [0, col]]) {
    fill(c); quad(x0 + nx * (w0 / 2 + pad), y0 + ny * (w0 / 2 + pad), x0 - nx * (w0 / 2 + pad), y0 - ny * (w0 / 2 + pad), x1 - nx * (w1 / 2 + pad), y1 - ny * (w1 / 2 + pad), x1 + nx * (w1 / 2 + pad), y1 + ny * (w1 / 2 + pad));
    ellipse(x0, y0, w0 + pad * 2, w0 + pad * 2); ellipse(x1, y1, w1 + pad * 2, w1 + pad * 2);
  }
}
function drawFather(L, T) {
  const g = drawingContext, inj = L.inj ? Math.min(1, T / 2.4) : 0, br = Math.sin(t * (inj > .55 ? 7 : 1.3)) * (inj > .55 ? 1 : .5), tw = inj > .6 ? Math.sin(T * 38) * .7 : 0;
  const SK = '#d9b394', SKO = '#8a6650', HAIR = '#1d1511', GOWN = '#8fb4c4', GOWNO = '#4f7280', SHEET = '#cdd9de', SHEETO = '#6f8892', MAT = '#34525e';
  // 房間
  R(null, 0, 0, W, 112, '#0a1317'); R(null, 0, 112, W, 50, '#0e171b'); R(null, 0, 146, W, 16, '#070d10'); R(null, 0, 146, W, 1, '#223239');
  for (let x = 0; x < W; x += 24) R(null, x, 0, 1, 146, '#0e1c21');
  // 心電圖
  R(null, 12, 38, 46, 34, '#070b0e'); R(null, 14, 40, 42, 30, '#06231a');
  let py0 = 55; for (let i = 0; i < 40; i++) { const ph = (i + T * 30) % 40; let yv = ph > 15 && ph < 17 ? -9 : ph >= 17 && ph < 19 ? 7 : ph >= 25 && ph < 28 ? -3 : 0; if (inj > .55) yv += Math.round(Math.sin(i * 1.7 + T * 40) * 4 * inj); const yy = 55 + yv; R(null, 15 + i, Math.min(py0, yy), 1, Math.abs(yy - py0) + 1, '#46ff9a'); py0 = yy; }
  // 手術燈與光錐
  R(null, 149, 0, 2, 20, '#2a363c'); fill('#2a363c'); ellipse(150, 25, 64, 12); fill('#46585e'); ellipse(150, 24, 58, 8);
  lightCone(150, 28, 26, 150, 112, 70, .2, '210,235,255');
  // 手術台：台面、墊子、底座
  R(null, 138, 118, 24, 30, '#243238'); R(null, 140, 118, 3, 30, '#34464e'); R(null, 118, 144, 64, 4, '#1a262b'); fill('#10181c'); ellipse(124, 150, 10, 10); ellipse(176, 150, 10, 10);
  R(null, 48, 112, 192, 7, '#5a7681'); R(null, 48, 112, 192, 1, '#a9c0c9'); R(null, 48, 118, 192, 1, '#2a3a42');
  fanPoly([[52, 108], [54, 105], [236, 105], [238, 108], [236, 112], [54, 112]], MAT); R(null, 54, 105, 182, 1, '#5c8494');
  // 身體在墊子上的陰影
  g.globalAlpha = .45; fill('#04080a'); ellipse(142, 108, 176, 4); g.globalAlpha = 1;
  // 枕頭
  outPoly([[54, 105], [56, 100], [66, 98], [82, 99], [86, 103], [86, 105]], '#e8eef0', '#7c8e96');
  // 脖子 + 頭（仰躺，臉朝上，從側面看）
  R(null, 80, 99, 8, 6, SK); R(null, 80, 104, 8, 1, SKO);
  outPoly([[63, 98], [64, 91], [69, 87], [76, 86], [82, 89], [85, 94], [84, 100], [78, 103], [69, 103]], SK, SKO);
  fanPoly([[63, 98], [62, 91], [67, 85], [76, 83], [83, 86], [81, 90], [74, 89], [68, 93], [66, 99]], HAIR);               // 頭髮
  R(null, 70, 96, 5, 1, SKO); R(null, 70, 97, 2, 1, '#3a2a22');                                                           // 閉著的眼
  R(null, 76, 92, 3, 2, SKO); R(null, 83, 96, 1, 2, SKO);                                                                  // 鼻、耳
  for (let i = 0; i < 6; i++) R(null, 74 + i * 2, 100 + (i & 1), 1, 1, '#5a4636');                                          // 鬍渣
  R(null, 77, 99, 4, 1, '#7a4a42');                                                                                       // 嘴
  // 病人服（上半身），隨呼吸起伏
  const cb = br;
  outPoly([[84, 105], [85, 100], [94, 96 - cb], [108, 94 - cb], [122, 95 - cb], [132, 98], [138, 104], [138, 108], [84, 108]], GOWN, GOWNO);
  R(null, 96, 99 - cb, 24, 1, '#b6d3de'); R(null, 100, 102, 30, 1, GOWNO);
  for (const ex of [104, 112, 120]) { fill('#d8e4e8'); ellipse(ex, 99 - cb + (ex === 112 ? -1 : 1), 3, 3); }                  // 電極貼片
  stroke('#2a3a42'); strokeWeight(.8); for (const ex of [104, 112, 120]) line(ex, 98 - cb, 112, 90); line(112, 90, 110, 80); line(110, 80, 92, 74); line(92, 74, 60, 71); noStroke();       // 導線集成一束，繞過頭部連到心電圖
  // 被單（蓋住腰部到腳）
  outPoly([[124, 108], [126, 100], [138, 97], [162, 98], [184, 99], [206, 99], [216, 96], [224, 92], [230, 95], [232, 108]], SHEET, SHEETO);
  for (const fx of [148, 172, 196]) R(null, fx, 99, 1, 9, '#b4c4cb');
  R(null, 124, 100, 18, 1, '#e8f0f3');
  // 約束帶
  for (const sx of [114, 188, 214]) { R(null, sx, sx === 114 ? 94 : 96, 5, 14, '#1c2a30'); R(null, sx, sx === 114 ? 94 : 96, 5, 1, '#4a6068'); R(null, sx + 2, 100, 1, 2, '#9aa'); }
  // 手臂：肩 → 手肘 → 手腕 → 手，一路連在一起，平放在被單上
  const ax0 = 96, ay0 = 100, ax1 = 118, ay1 = 103 + cb * .3, ax2 = 142, ay2 = 102.5 + tw;
  limb(ax0, ay0, ax1, ay1, 6, 5, GOWN, GOWNO);                                  // 袖子（上臂）
  limb(ax1, ay1, ax2, ay2, 4.6, 3.8, SK, SKO);                                  // 前臂
  outPoly([[ax2 - 1, ay2 - 2.4], [ax2 + 7, ay2 - 2.6], [ax2 + 9, ay2 - 1.2], [ax2 + 9, ay2 + 1.6], [ax2 + 6, ay2 + 2.6], [ax2 - 1, ay2 + 2.2]], SK, SKO);   // 手掌
  for (let i = 0; i < 4; i++) { R(null, ax2 + 8, ay2 - 2 + i * 1.3, 4 - (i & 1), 1, SK); R(null, ax2 + 11 - (i & 1), ay2 - 2 + i * 1.3, 1, 1, SKO); }       // 手指
  R(null, ax2 + 2, ay2 - 3.3, 5, 1.2, SK);                                                                                    // 拇指
  R(null, ax2 - 3, ay2 - 2.6, 3, 5.4, '#f0f0e8'); R(null, ax2 - 3, ay2 - 2.6, 3, 1, '#c8c8c0');                               // 固定針頭的膠帶
  // 點滴架 + 軟管（連到手背的針頭）
  R(null, 252, 38, 2, 108, '#4a5a62'); R(null, 244, 144, 18, 3, '#2a3a42'); fill('#10181c'); ellipse(246, 150, 6, 6); ellipse(260, 150, 6, 6);
  R(null, 241, 38, 18, 4, '#6a7e86'); outPoly([[241, 42], [259, 42], [258, 66], [250, 70], [242, 66]], 'rgba(70,255,150,.62)', '#7aa89a');
  R(null, 244, 46 + (1 - inj) * 4, 12, 2, 'rgba(210,255,225,.7)');
  const tube = [[250, 70], [248, 82], [240, 92], [214, 101], [180, 106], [150, 104], [ax2 - 2, ay2]];
  stroke('#5a8a78'); strokeWeight(1.4); for (let i = 0; i + 1 < tube.length; i++) line(tube[i][0], tube[i][1], tube[i + 1][0], tube[i + 1][1]); noStroke();
  // 注射：綠色液體沿管線流向手背，再沿手臂與胸口擴散
  if (inj > 0) {
    const k = Math.min(1, inj * 1.5), seg = k * (tube.length - 1), si = Math.min(tube.length - 2, Math.floor(seg)), su = seg - si, px_ = tube[si][0] + (tube[si + 1][0] - tube[si][0]) * su, py_ = tube[si][1] + (tube[si + 1][1] - tube[si][1]) * su;
    g.globalAlpha = .45; fill('#46ff9a'); ellipse(px_, py_, 9, 9); g.globalAlpha = 1; R(null, px_ - 1, py_ - 1, 3, 3, '#d8ffd0');
    stroke('#46ff9a'); strokeWeight(1.6); for (let i = 0; i < si; i++) line(tube[i][0], tube[i][1], tube[i + 1][0], tube[i + 1][1]); line(tube[si][0], tube[si][1], px_, py_); noStroke();
    if (inj > .55) {
      const u = Math.min(1, (inj - .55) / .45), pulse = .6 + .4 * Math.sin(T * 12);
      g.globalAlpha = u * pulse; stroke('#46ff9a'); strokeWeight(1.4);
      line(ax2, ay2, ax1, ay1); line(ax1, ay1, ax0, ay0); line(ax0, ay0, 108, 96 - cb); line(108, 96 - cb, 122, 97 - cb); line(108, 96 - cb, 100, 101);   // 血管發出綠光，一路爬上胸口
      noStroke(); g.globalAlpha = 1;
      lightBloom(ax2 + 2, ay2, 26, .5 * u, '120,255,190', '70,255,150'); lightBloom(110, 99, 34 + 8 * pulse, .45 * u, '120,255,190', '70,255,150');
      fill(70, 255, 150, 24 * u); rect(0, 0, W, H);
    }
  }
  // 博士的背影（前景，手裡握著按鈕）
  if (!L.nodoc) docSprite(36, 158, 1, 1, L.pose || 0, T);
  const op = L.reveal ? Math.min(1, T / 1.6) : 1; if (op < 1) { fill(0, 0, 0, 255 * (1 - op)); rect(0, 0, W, H); }
}

// =====================================================================
//  每個屬性節點的小遊戲：從 1 種增加到 3 種（原本的 + 2 種新的，進節點時隨機抽一種）
//    攻擊：狂按空白鍵 / 蓄力斬 / 反應斬
//    防禦：依序按方向鍵 / 格擋 / 護盾記憶
//    能量：命中綠區 / 能量環 / 密碼破解
//    血量：心算選答案 / 心跳節拍 / 數數看
//    金幣：接金幣 / 猜杯子 / 金幣地鼠
//  新遊戲算出來的成績，會填進原本的獎勵公式（M.sc / M.k / M.hits / M.ok），所以 endMini() 完全不用改。
// =====================================================================
let MV_FORCE;                                                    // 測試用：指定第幾種(0=原版)，平常保持 undefined
function mvStart() {                                             // 在 startMini() 結尾呼叫：抽一種玩法
  const i = M.i, v = (typeof MV_FORCE === 'number') ? MV_FORCE : floor(random(3));
  M.v = v; M.mv = null; if (v === 0) return;
  const d = MV[i][v - 1]; M.mv = d; M.T = d.T; M.msg = ''; M.mt = 0; M.fc = false; d.init(M);
}
function mvPress(kc, k) { const ok = key, oc = keyCode; key = k; keyCode = kc; miniKey(); key = ok; keyCode = oc; }   // 把「點擊」轉成按鍵
function mvDir() {                                               // 方向鍵或 WASD → 0 上 1 下 2 左 3 右，其他 -1
  const A = [UP_ARROW, DOWN_ARROW, LEFT_ARROW, RIGHT_ARROW], ak = A.indexOf(keyCode); if (ak >= 0) return ak;
  const wk = key.length === 1 ? { w: 0, s: 1, a: 2, d: 3 }[key.toLowerCase()] : undefined; return wk === undefined ? -1 : wk;
}
const mvSpace = () => key === ' ';
const mvNum = () => (key.length === 1 && key >= '0' && key <= '9') ? +key : -1;
function mvHead(title, hint) { tx(title, 384, 112, 34, '#ffd24a'); tx(hint, 384, 150, 20, '#cfc8ff'); }
function mvMsg(M, y) { if (M.mt > 0) tx(M.msg, 384, y, 26, M.fc ? '#7dff9a' : '#ffb0a0'); }
function mvTick(M, dt) { M.mt = Math.max(0, M.mt - dt); }
const mvBox3 = (hit, press, ok) => { for (let k = 0; k < 3; k++) if ((!ok || ok()) && hit(164 + k * 220 - 90, 220, 180, 90)) return press(k + 1); };

const MV = [
  [ // ───────── 攻擊 ─────────
    { n: '蓄力斬', h: '按住 空白鍵（或滑鼠）蓄力，在金色區放開', T: 8,
      init(M) { M.need = 20; M.sc = 0; M.r = 0; M.h = false; M.ht = 0; M.pw = 0; M.zc = random(.55, .88); M.zw = .18; },
      upd(M, dt) {
        mvTick(M, dt); const dn = kd(32) || mouseIsPressed;
        if (dn) { if (!M.h) { M.h = true; M.ht = 0; } M.ht += dt * 1.1 * Math.pow(M.s, .5); M.pw = 1 - Math.abs(M.ht % 2 - 1); }
        else if (M.h) {
          M.h = false; const d = Math.abs(M.pw - M.zc), perfect = d <= M.zw / 2, gq = Math.max(0, 1 - Math.max(0, d - M.zw / 2) / .3);
          M.sc += Math.round(M.need / 3 * gq); M.msg = perfect ? '完美！' : gq > .5 ? '不錯' : '偏了…'; M.mt = .8; M.fc = perfect; M.fl = .25; sfx(perfect ? 'good' : 'hit');
          M.r++; M.pw = 0; M.zc = random(.5, .9); M.zw = Math.max(.1, M.zw - .03); if (M.r >= 3) endMini();
        }
      },
      draw(M) {
        mvHead('蓄力斬', '按住 空白鍵 蓄力，在金色區放開');
        fill(255, 210, 74, 30 + 110 * M.pw); ellipse(384, 218, 50 + M.pw * 100, 50 + M.pw * 100);
        fill('#f4f8ff'); rect(380, 178, 8, 78); triangle(380, 178, 388, 178, 384, 164); fill('#e0b030'); rect(366, 256, 36, 6, 3);
        fill('#2a2550'); rect(124, 290, 520, 30, 6); fill('#ffd24a'); rect(124 + (M.zc - M.zw / 2) * 520, 286, M.zw * 520, 38, 4);
        fill(255, 106, 61, 220); rect(124, 290, 520 * M.pw, 30, 6); fill('#fff'); rect(124 + M.pw * 520 - 2, 282, 4, 46);
        for (let k = 0; k < 3; k++) { fill(k < M.r ? '#ffd24a' : '#2a2550'); circle(344 + k * 40, 348, 16); }
        mvMsg(M, 384);
      } },
    { n: '反應斬', h: '箭頭一出現，立刻按下同方向（方向鍵 / WASD）', T: 9,
      init(M) { M.need = 20; M.sc = 0; M.pn = 0; M.pr = null; M.gap = .6; },
      upd(M, dt) {
        mvTick(M, dt);
        if (M.pr) { M.pr.t += dt; if (M.pr.t >= M.pr.win) { M.pr = null; M.msg = '太慢了'; M.fc = false; M.mt = .5; M.gap = random(.25, .6); } }
        else { M.gap -= dt; if (M.gap <= 0) { if (M.pn >= 10) endMini(); else { M.pn++; M.pr = { d: floor(random(4)), t: 0, win: Math.max(.5, .95 - .03 * M.pn) / Math.pow(M.s, .35) }; } } }
      },
      key(M) {
        const d = mvDir(); if (d < 0) return;
        if (!M.pr) { M.msg = '太早了'; M.fc = false; M.mt = .4; M.sc = Math.max(0, M.sc - 1); sfx('bad'); return; }
        if (d === M.pr.d) { M.sc = Math.min(M.need, M.sc + 2); M.msg = '命中！'; M.fc = true; sfx('good'); } else { M.msg = '按錯了'; M.fc = false; sfx('bad'); }
        M.mt = .5; M.fl = .2; M.pr = null; M.gap = random(.25, .6);
      },
      click(mx, my, hit, press) { const d = my < 190 ? 0 : my > 320 ? 1 : mx < 384 ? 2 : 3; mvPress([38, 40, 37, 39][d], ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'][d]); },
      draw(M) {
        mvHead('反應斬', '箭頭一出現，立刻按下同方向（方向鍵 / WASD）');
        fill('#2a2550'); circle(384, 252, 130);
        if (M.pr) { const u = 1 - M.pr.t / M.pr.win; fill(255, 106, 61, 90); circle(384, 252, 70 + 80 * u); tx(GL[M.pr.d], 384, 252, 84, '#ffd24a'); }
        else tx('…', 384, 252, 60, '#4a4290');
        fill('#2a2550'); rect(244, 340, 280, 14, 6); fill('#ff6a3d'); rect(244, 340, 280 * M.sc / M.need, 14, 6); tx(`${M.pn} / 10`, 384, 372, 20, '#cfc8ff');
        mvMsg(M, 196);
      } }
  ],
  [ // ───────── 防禦 ─────────
    { n: '格擋', h: '光彈逼近盾牌時，按 ← →（或 A D）擋下', T: 9,
      init(M) { M.k = 0; M.pj = []; M.ps = 0; M.sp = .5; M.guard = 0; M.done = 0; },
      upd(M, dt) {
        mvTick(M, dt); M.guard = Math.max(0, M.guard - dt); M.sp -= dt;
        if (M.ps < 6 && M.sp <= 0) { M.ps++; M.pj.push({ side: random() < .5 ? -1 : 1, t: 0, dur: 1.15 / Math.pow(M.s, .5) * (1 - .04 * M.ps), res: 0 }); M.sp = .85 / Math.pow(M.s, .35); }
        for (const p of M.pj) { p.t += dt; if (!p.res && p.t >= p.dur + .12) { p.res = -1; M.done++; M.bad = .25; M.fc = false; M.msg = '被擊中！'; M.mt = .5; sfx('hurt'); } }
        if (M.done >= 6) endMini();
      },
      key(M) {
        const d = mvDir(); if (d !== 2 && d !== 3) return; const side = d === 2 ? -1 : 1, p = M.pj.find(q => !q.res && q.side === side && q.t / q.dur >= .6);
        if (p) { p.res = 1; M.k++; M.done++; M.guard = .25; M.msg = '格擋！'; M.fc = true; M.mt = .4; sfx('good'); } else { M.t += .35; M.msg = '太早了'; M.fc = false; M.mt = .4; }
      },
      click(mx) { mvPress(mx < 384 ? 37 : 39, mx < 384 ? 'ArrowLeft' : 'ArrowRight'); },
      draw(M) {
        mvHead('格擋', '光彈逼近盾牌時，按 ← →（或 A D）擋下'); const cy = 262;
        fill(M.guard > 0 ? 'rgba(255,255,255,.45)' : 'rgba(120,200,255,.16)'); circle(384, cy, 120 + M.guard * 160);
        fill('#245a8b'); quad(356, cy - 34, 412, cy - 34, 404, cy + 22, 364, cy + 22); triangle(364, cy + 22, 404, cy + 22, 384, cy + 46); fill('#9fe8ff'); rect(382, cy - 30, 4, 70); rect(362, cy - 8, 44, 4);
        fill('rgba(255,255,255,.1)'); rect(240, cy - 30, 24, 60); rect(504, cy - 30, 24, 60); tx('←', 150, cy, 44, '#8a84b8'); tx('→', 618, cy, 44, '#8a84b8');
        for (const p of M.pj) { if (p.res === 1) continue; const x = 384 + p.side * (1 - Math.min(1, p.t / p.dur)) * 300; fill(p.res === -1 ? 'rgba(255,60,60,.5)' : '#ff7ad9'); circle(x, cy, 26); fill('#ffd1f5'); circle(x - 3, cy - 3, 8); }
        tx(`${M.done} / 6`, 384, 346, 22, '#cfc8ff'); mvMsg(M, 384); if (M.bad > 0) { fill(255, 40, 40, 70); rect(0, 0, 768, 432); }
      } },
    { n: '護盾記憶', h: '記住亮起的順序，再依序按 1 2 3', T: 18,
      init(M) { M.k = 0; M.rd = 0; M.len = [3, 4, 5]; M.flash = 0; M.fk = -1; mvSeq(M); },
      upd(M, dt) {
        mvTick(M, dt); M.flash = Math.max(0, M.flash - dt);
        if (M.mode === 'show') { M.st -= dt; if (M.st <= 0) { if (M.lit >= 0) { M.lit = -1; M.si++; M.st = .2; } else if (M.si < M.seq.length) { M.lit = M.seq[M.si]; M.st = .5; sfx('tick'); } else M.mode = 'in'; } }
      },
      key(M) {
        const n = mvNum(); if (M.mode !== 'in' || n < 1 || n > 3) return; M.flash = .25; M.fk = n - 1;
        if (n - 1 === M.seq[M.inp]) { M.inp++; sfx('tick'); if (M.inp >= M.seq.length) { M.k += 2; M.rd++; sfx('good'); if (M.rd >= 3) endMini(); else mvSeq(M); } }
        else { M.bad = .3; sfx('bad'); endMini(); }
      },
      click(mx, my, hit, press) { mvBox3(hit, press, () => M.mode === 'in'); },
      draw(M) {
        mvHead('護盾記憶', M.mode === 'show' ? '記住亮起的順序……' : '輪到你了！依序按下 1 2 3'); const cols = ['#c0392b', '#2e86de', '#27ae60'], lit = M.mode === 'show' ? M.lit : (M.flash > 0 ? M.fk : -1);
        for (let k = 0; k < 3; k++) { const x = 164 + k * 220, on = lit === k; drawingContext.globalAlpha = on ? 1 : .55; fill(on ? '#ffffff' : cols[k]); rect(x - 90, 220, 180, 90, 14); drawingContext.globalAlpha = 1; tx(`${k + 1}`, x, 265, 40, on ? '#222' : '#fff'); }
        const n = M.len[M.rd]; for (let k = 0; k < n; k++) { fill(k < M.inp ? '#7dff9a' : '#2a2550'); circle(384 + (k - (n - 1) / 2) * 30, 348, 12); }
        tx(`第 ${M.rd + 1} / 3 關`, 384, 380, 18, '#8a84b8'); if (M.bad > 0) { fill(255, 40, 40, 70); rect(0, 0, 768, 432); }
      } }
  ],
  [ // ───────── 能量 ─────────
    { n: '能量環', h: '光點轉到亮弧內時，按 空白鍵', T: 8,
      init(M) { M.hits = 0; M.n = 0; M.ang = 0; M.zc = random(TWO_PI); M.zw = .52; M.res = []; },
      upd(M, dt) { mvTick(M, dt); M.ang = (M.ang + dt * (3.4 + M.n * .6) * Math.pow(M.s, .4)) % TWO_PI; },
      key(M) {
        if (!mvSpace()) return; let d = (M.ang - M.zc) % TWO_PI; if (d > Math.PI) d -= TWO_PI; if (d < -Math.PI) d += TWO_PI; const ok = Math.abs(d) < M.zw / 2;
        M.n++; if (ok) M.hits++; M.res.push(ok); M.fl = .25; M.fc = ok; M.msg = ok ? '命中！' : '失誤'; M.mt = .5; sfx(ok ? 'good' : 'bad');
        M.zc = random(TWO_PI); M.zw = Math.max(.3, M.zw - .08); if (M.n >= 3) endMini();
      },
      click() { mvPress(32, ' '); },
      draw(M) {
        mvHead('能量環', '光點轉到亮弧內時，按 空白鍵'); const cx = 384, cy = 272, r = 86, seg = (a0, a1, c, w) => { stroke(c); strokeWeight(w); line(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, cx + Math.cos(a1) * r, cy + Math.sin(a1) * r); };
        for (let k = 0; k < 48; k++) seg(k * TWO_PI / 48, (k + 1) * TWO_PI / 48, '#2a2550', 10);
        for (let k = 0; k < 18; k++) seg(M.zc - M.zw / 2 + M.zw * k / 18, M.zc - M.zw / 2 + M.zw * (k + 1) / 18, '#2fbf6a', 14);
        noStroke(); fill('#fff'); circle(cx + Math.cos(M.ang) * r, cy + Math.sin(M.ang) * r, 20);
        for (let k = 0; k < 3; k++) { fill(k < M.n ? (M.res[k] ? '#2fbf6a' : '#e8445a') : '#2a2550'); circle(cx + (k - 1) * 34, cy, 22); }
        mvMsg(M, 384);
      } },
    { n: '密碼破解', h: '用數字鍵輸入畫面上的 4 位密碼（共 3 組）', T: 12,
      init(M) { M.hits = 0; M.n = 0; mvCode(M); },
      upd(M, dt) { mvTick(M, dt); },
      key(M) {
        const n = mvNum(); if (n < 0) return;
        if (n === M.code[M.pos]) { M.pos++; sfx('tick'); if (M.pos >= 4) { M.hits++; M.n++; M.fc = true; M.msg = '破解成功！'; M.mt = .6; M.fl = .25; sfx('good'); if (M.n >= 3) endMini(); else mvCode(M); } }
        else { M.pos = 0; M.bad = .25; M.fc = false; M.msg = '輸入錯誤，重來'; M.mt = .6; sfx('bad'); }
      },
      click(mx, my, hit, press) { for (let d = 0; d < 10; d++) { const idx = d === 0 ? 9 : d - 1; if (hit(384 + (idx % 5 - 2) * 88 - 36, 280 + floor(idx / 5) * 58, 72, 48)) return press(d); } },
      draw(M) {
        mvHead('密碼破解', '用數字鍵輸入畫面上的 4 位密碼（共 3 組）');
        for (let k = 0; k < 4; k++) { const x = 384 + (k - 1.5) * 84; fill(k < M.pos ? '#2f8f55' : '#2a2550'); rect(x - 34, 172, 68, 80, 10); tx(M.code[k], x, 212, 56, k < M.pos ? '#a8ffc8' : '#ffd24a'); }
        for (let d = 0; d < 10; d++) { const idx = d === 0 ? 9 : d - 1, x = 384 + (idx % 5 - 2) * 88 - 36, y = 280 + floor(idx / 5) * 58; fill('#2a2550'); rect(x, y, 72, 48, 8); tx(`${d}`, x + 36, y + 24, 26, '#cfc8ff'); }
        tx(`第 ${Math.min(3, M.n + 1)} / 3 組`, 384, 262, 16, '#8a84b8'); mvMsg(M, 396); if (M.bad > 0) { fill(255, 40, 40, 70); rect(0, 0, 768, 432); }
      } }
  ],
  [ // ───────── 血量 ─────────
    { n: '心跳節拍', h: '心跳訊號滑到心臟上時，按 空白鍵', T: 9,
      init(M) { M.ok = 0; M.hit = 0; M.hb = []; M.hn = 0; M.dn = 0; M.hsp = .5; M.hbf = 0; },
      upd(M, dt) {
        mvTick(M, dt); M.hbf = Math.max(0, M.hbf - dt); M.hsp -= dt;
        if (M.hn < 6 && M.hsp <= 0) { M.hn++; M.hb.push({ t: 0, res: 0 }); M.hsp = random(.8, 1.25); }
        for (const b of M.hb) { b.t += dt * .9 * Math.pow(M.s, .4); if (!b.res && b.t > 1.18) { b.res = -1; M.dn++; M.fc = false; M.msg = '漏拍了'; M.mt = .5; } }
        if (M.dn >= 6) { M.ok = Math.round(M.hit * 3 / 6); endMini(); }
      },
      key(M) {
        if (!mvSpace()) return; const b = M.hb.find(q => !q.res && Math.abs(q.t - 1) < .16);
        if (b) { b.res = 1; M.hit++; M.dn++; M.hbf = .3; M.fc = true; M.msg = '心跳同步！'; M.mt = .5; sfx('good'); } else { M.msg = '節奏不對'; M.fc = false; M.mt = .4; sfx('bad'); }
        if (M.dn >= 6) { M.ok = Math.round(M.hit * 3 / 6); endMini(); }
      },
      click() { mvPress(32, ' '); },
      draw(M) {
        mvHead('心跳節拍', '心跳訊號滑到心臟上時，按 空白鍵'); const cy = 262;
        fill(70, 255, 150, 26); rect(68, cy - 40, 164, 80, 8); stroke('#1d4a38'); strokeWeight(3); line(60, cy, 700, cy); noStroke();
        const hs_ = 1 + M.hbf * .6; fill('#e8445a'); circle(150 - 9 * hs_, cy - 4, 20 * hs_); circle(150 + 9 * hs_, cy - 4, 20 * hs_); triangle(150 - 19 * hs_, cy, 150 + 19 * hs_, cy, 150, cy + 24 * hs_);
        for (const b of M.hb) { if (b.res === 1) continue; const x = 660 - b.t * 510; stroke(b.res === -1 ? '#5a2a30' : '#46ff9a'); strokeWeight(4); line(x - 14, cy, x - 6, cy); line(x - 6, cy, x - 3, cy - 26); line(x - 3, cy - 26, x + 2, cy + 20); line(x + 2, cy + 20, x + 6, cy); line(x + 6, cy, x + 14, cy); noStroke(); }
        tx(`${M.dn} / 6`, 384, 346, 22, '#cfc8ff'); mvMsg(M, 384);
      } },
    { n: '數數看', h: '記住藥水的數量，再按 1 2 3 選答案', T: 14,
      init(M) { M.ok = 0; M.k = 0; mvCount(M); },
      upd(M, dt) { mvTick(M, dt); if (M.mode === 'show') { M.st -= dt; if (M.st <= 0) M.mode = 'ask'; } },
      key(M) {
        const n = mvNum(); if (M.mode !== 'ask' || n < 1 || n > 3) return; const right = M.o[n - 1] === M.cnt;
        if (right) { M.ok++; sfx('good'); } else sfx('bad'); M.fc = right; M.msg = right ? '答對了！' : `答錯了，正確是 ${M.cnt} 瓶`; M.mt = .8; M.fl = .25; M.k++;
        if (M.k >= 3) endMini(); else mvCount(M);
      },
      click(mx, my, hit, press) { mvBox3(hit, press, () => M.mode === 'ask'); },
      draw(M) {
        const NC = ['紅', '藍', '綠'], CL = ['#e84a5f', '#3aa0ff', '#46d17a'];
        mvHead('數數看', M.mode === 'show' ? '記住每種藥水有幾瓶！' : `剛剛有幾瓶【${NC[M.tc]}色】藥水？`);
        if (M.mode === 'show') for (const it of M.items) { fill('#cfd8e0'); rect(it.x - 3, it.y - 7, 6, 6); fill(CL[it.c]); rect(it.x - 8, it.y - 1, 16, 18, 4); fill('rgba(255,255,255,.4)'); rect(it.x - 5, it.y + 2, 3, 10); }
        else for (let k = 0; k < 3; k++) { const x = 164 + k * 220; fill('#2a2550'); rect(x - 90, 220, 180, 90, 12); tx(`${k + 1}`, x - 62, 240, 20, '#8a84b8'); tx(M.o[k], x + 6, 268, 48); }
        tx(`${Math.min(3, M.k + 1)} / 3`, 384, 350, 22, '#cfc8ff'); mvMsg(M, 384);
      } }
  ],
  [ // ───────── 金幣 ─────────
    { n: '猜杯子', h: '盯緊金幣在哪個杯子，洗牌後按 1 2 3 選', T: 20,
      init(M) { M.sc = 0; M.rd = 0; mvCups(M); },
      upd(M, dt) {
        mvTick(M, dt); M.ct += dt;
        if (M.cm === 'show') { if (M.ct > 1.1) { M.cm = 'shuf'; M.ct = 0; } }
        else if (M.cm === 'shuf') {
          if (!M.an) { if (M.swn >= M.sw) { M.cm = 'pick'; M.ct = 0; } else { const a = floor(random(3)); let b = floor(random(3)); if (b === a) b = (a + 1) % 3; M.an = { a, b, u: 0 }; M.swn++; } }
          else { M.an.u += dt * 2.8 * Math.pow(M.s, .5); if (M.an.u >= 1) { for (const c of M.cp) { if (c.s === M.an.a) c.s = M.an.b; else if (c.s === M.an.b) c.s = M.an.a; } M.an = null; } }
        } else if (M.cm === 'rev' && M.ct > 1.0) { M.rd++; if (M.rd >= 3) endMini(); else mvCups(M); }
      },
      key(M) {
        const n = mvNum(); if (M.cm !== 'pick' || n < 1 || n > 3) return; const c = M.cp.find(q => q.s === n - 1); M.pk = n - 1; M.cm = 'rev'; M.ct = 0;
        if (c.c) { M.sc += 5; M.msg = '猜中！ +5 金幣'; M.fc = true; sfx('good'); } else { M.msg = '猜錯了…'; M.fc = false; sfx('bad'); } M.mt = 1;
      },
      click(mx, my, hit, press) { for (let k = 0; k < 3; k++) if (M.cm === 'pick' && hit(164 + k * 220 - 60, 200, 120, 130)) return press(k + 1); },
      draw(M) {
        mvHead('猜杯子', M.cm === 'show' ? '看清楚金幣在哪裡！' : M.cm === 'shuf' ? '洗牌中……盯緊它！' : M.cm === 'pick' ? '金幣在哪個杯子？按 1 2 3' : '揭曉！');
        const e = M.an ? M.an.u * M.an.u * (3 - 2 * M.an.u) : 0;
        for (const c of M.cp) {
          let x = 164 + c.s * 220, dy = 0;
          if (M.an) { if (c.s === M.an.a) { x = 164 + (M.an.a + (M.an.b - M.an.a) * e) * 220; dy = -Math.sin(e * Math.PI) * 24; } else if (c.s === M.an.b) { x = 164 + (M.an.b + (M.an.a - M.an.b) * e) * 220; dy = Math.sin(e * Math.PI) * 24; } }
          const up = (M.cm === 'show' && c.c) || (M.cm === 'rev' && (c.c || c.s === M.pk)), lift = up ? -46 : 0, y0 = 232 + dy + lift;
          if (c.c && (up || M.cm === 'show')) { fill('#ffd24a'); circle(x, 292, 30); fill('#fff3a0'); circle(x - 5, 287, 9); }
          fill('#c98a3a'); quad(x - 38, y0, x + 38, y0, x + 50, y0 + 68, x - 50, y0 + 68); fill('#e0a85a'); rect(x - 42, y0 - 4, 84, 8, 3); fill('rgba(255,255,255,.18)'); rect(x - 30, y0 + 8, 8, 50);
        }
        for (let k = 0; k < 3; k++) tx(`${k + 1}`, 164 + k * 220, 346, 22, '#8a84b8');
        tx(`第 ${Math.min(3, M.rd + 1)} / 3 回　金幣 ${M.sc}`, 384, 382, 18, '#cfc8ff'); mvMsg(M, 196);
      } },
    { n: '金幣地鼠', h: '金幣冒出來就按 1 2 3，別碰紫色炸彈！', T: 7.5,
      init(M) { M.sc = 0; M.hl = [null, null, null]; M.sp = .4; },
      upd(M, dt) {
        mvTick(M, dt); M.sp -= dt;
        for (let k = 0; k < 3; k++) { const h = M.hl[k]; if (h) { h.t += dt; if (h.t > h.life) M.hl[k] = null; } }
        if (M.sp <= 0) { M.sp = .5 / Math.pow(M.s, .4); const free = [0, 1, 2].filter(k => !M.hl[k]); if (free.length) M.hl[random(free)] = { t: 0, life: Math.max(.55, .95 / Math.pow(M.s, .5)), bad: random() < .25 }; }
      },
      key(M) {
        const n = mvNum(); if (n < 1 || n > 3) return; const h = M.hl[n - 1]; if (!h) return; M.hl[n - 1] = null;
        if (h.bad) { M.sc = Math.max(0, M.sc - 1); M.msg = '炸彈！ -1'; M.fc = false; M.bad = .25; sfx('bad'); } else { M.sc++; M.msg = '+1'; M.fc = true; sfx('good'); } M.mt = .4;
      },
      click(mx, my, hit, press) { for (let k = 0; k < 3; k++) if (hit(164 + k * 220 - 70, 230, 140, 120)) return press(k + 1); },
      draw(M) {
        mvHead('金幣地鼠', '金幣冒出來就按 1 2 3，別碰紫色炸彈！');
        for (let k = 0; k < 3; k++) {
          const x = 164 + k * 220, h = M.hl[k]; fill('#120e24'); ellipse(x, 320, 130, 34);
          if (h) { const p = h.t / h.life, pop = p < .2 ? p / .2 : p > .8 ? (1 - p) / .2 : 1, y = 318 - 46 * pop;
            if (h.bad) { fill('#9a4cff'); circle(x, y, 34); fill('#e0c0ff'); circle(x - 6, y - 6, 8); fill('#ffd24a'); rect(x - 2, y - 24, 4, 8); } else { fill('#ffd24a'); circle(x, y, 36); fill('#fff3a0'); circle(x - 6, y - 6, 10); } }
          fill('#1a1636'); rect(x - 66, 322, 132, 18, 6); tx(`${k + 1}`, x, 352, 22, '#8a84b8');
        }
        tx(`金幣 ${M.sc}`, 384, 200, 30, '#ffd24a'); mvMsg(M, 392); if (M.bad > 0) { fill(255, 40, 40, 60); rect(0, 0, 768, 432); }
      } }
  ]
];
function mvSeq(M) { M.seq = Array.from({ length: M.len[M.rd] }, () => floor(random(3))); M.mode = 'show'; M.si = 0; M.st = .7; M.inp = 0; M.lit = -1; }
function mvCode(M) { M.code = Array.from({ length: 4 }, () => floor(random(10))); M.pos = 0; }
function mvCount(M) {
  const slots = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) slots.push([164 + c * 62 - 4, 176 + r * 50]); slots.sort(() => random() - .5);
  let items, tc, cnt; do { const n = 9 + floor(random(5)); items = slots.slice(0, n).map(s => ({ x: s[0] + random(-6, 6), y: s[1] + random(-4, 4), c: floor(random(3)) })); tc = floor(random(3)); cnt = items.filter(q => q.c === tc).length; } while (cnt < 2 || cnt > 6);
  M.items = items; M.tc = tc; M.cnt = cnt; const set = new Set([cnt]); while (set.size < 3) set.add(Math.max(0, cnt + floor(random(-2, 3)))); M.o = [...set].sort(() => random() - .5); M.mode = 'show'; M.st = 2.0;
}
function mvCups(M) { M.cp = [0, 1, 2].map(s => ({ s, c: false })); M.cp[floor(random(3))].c = true; M.cm = 'show'; M.ct = 0; M.sw = 4 + M.rd * 2; M.swn = 0; M.an = null; M.pk = -1; }


// ===================== 3D 臥室主基地外部啟動接口 =====================
// ---------- 3D 臥室據點串接：章節進出 + 主角成長保留 ----------
let HUBCH = 0;                                      // 目前從據點進入的章節（0 = 不是從據點進入）
let HUBP = null, HUBP0 = null;                       // 主角成長存檔（通關後更新；失敗則退回該章開始時的狀態）
const HUBP_KEYS = ['mhp', 'atk', 'def', 'dmax', 'men', 'coins', 'pm', 'ls', 'invT', 'pen', 'rel', 'er', 'cc', 'mm', 'spd', 'dr', 'sl', 'ec', 'rev', 'ck', 'fireDmg', 'burnDmg', 'burnTime', 'weaponPct', 'equip'];
function hubSnapP() { const o = {}; for (const k of HUBP_KEYS) if (P[k] !== undefined) o[k] = JSON.parse(JSON.stringify(P[k])); return o; }
function hubRestoreP() {
  if (HUBP) { Object.assign(P, JSON.parse(JSON.stringify(HUBP))); P.def = P.dmax; P.hp = P.mhp; P.en = Math.round(P.men / 2); }
  HUBP0 = hubSnapP();
}
function hubStartChapter(ch) {                       // hub3d.js 的傳送門呼叫
  if (typeof hideHub3D === 'function') hideHub3D();
  aud(); reset(); HUBCH = ch; TEAR = .6; try { hubActiveInteract = null; } catch (e) {}
  hubRestoreP();
  if (ch === 1) comicStart();
  else if (ch === 2) cutStart('ch2wake');            // 第二章：保溫倉醒來 → 「第二章 實驗室」→ 開始
  else {
    if (!HUBP) { P.mhp = P.hp = Math.max(P.mhp, 240); P.atk = Math.max(P.atk, 24); P.def = P.dmax = Math.max(P.def, 40); P.men = Math.max(P.men, 160); P.en = P.men; }   // 沒打過前面章節就直接進第三章時的保底數值
    cutStart('ch3a');
  }
}
function hubFinish(won) {                            // 通關 / 失敗 → 回 3D 臥室
  if (!HUBCH || typeof onStageReturnToHub !== 'function') return false;
  const wl = WRONG.slice(), c = HUBCH; HUBCH = 0;
  HUBP = won ? hubSnapP() : (HUBP0 || HUBP);
  if (won && c === 3 && typeof HUB_SAVE !== 'undefined') HUB_SAVE.ch3Clear = true;
  reset(); st = 'hub'; FD = 0;
  try { hubActiveInteract = null; hubModalOpen = false; for (const k in hubKeys) hubKeys[k] = false; } catch (e) {}
  setTimeout(() => { try { hubActiveInteract = null; } catch (e) {} onStageReturnToHub(won, c >= 2, wl); }, 450);   // 延遲顯示，吃掉最後一次按鍵
  return true;
}

// =====================================================================
//  第三章 第一部分：開場劇情 + 3D（縱深）戰鬥 + 天降實驗體三波
//  整段貼在 sketch.js 的「最後面」。需要先套用過「精修包」（會用到 fanPoly / outPoly / limb / lightBloom / lightPillar / lightCone）。
//
//  3D 戰鬥的做法：角色與敵人多了一個「縱深」z（= 腳底在螢幕上的 y 座標，z 越大越靠近鏡頭）。
//   · A D / ← →：左右；W S / ↑ ↓：前後移動；空白鍵：跳（可二段）；J 普攻；K 火鳳凰；Shift / L 閃避（可往任意方向）
//   · 攻擊與技能只有在「縱深接近」時才打得到，所以可以繞到敵人側面，也能用前後走位躲開攻擊
// =====================================================================
const CH3_TITLE = '團圓';                                         // 第三章副標題，之後想改這裡
const Z3 = { on: false, zmin: 100, zmax: 142, wave: 0, q: [], lz: [], rings: [], rest: 0, cl: 0, warp: 0, rumble: 3, flash: 0 };
const Z3W = [                                                    // 三波天降實驗體：[種類, 數量]  m 小怪 / s 黑影 / g 巨怪 / z 分裂體
  { n: '第一波', l: [['m', 5]] },
  { n: '第二波', l: [['m', 4], ['s', 3], ['g', 1]] },
  { n: '第三波', l: [['g', 2], ['s', 3], ['m', 3], ['z', 1]] }
];
const Z3E = {                                                    // reach 攻擊距離 / wind 前搖秒數 / rec 後搖 / dmg 傷害 / cd 攻擊間隔
  m: { v: 36, reach: 17, wind: .45, rec: .6, dmg: 14, cd: [.7, 1.4] },
  s: { v: 42, reach: 22, wind: .32, rec: .5, dmg: 16, cd: [1.0, 1.9] },
  g: { v: 22, reach: 28, wind: .8, rec: .9, dmg: 26, cd: [1.4, 2.4] },
  z: { v: 26, reach: 14, wind: .4, rec: .6, dmg: 12, cd: [.9, 1.8] }
};

// ---------- 流程 ----------
function z3Prep() {                                              // 把戰鬥房準備好（劇情過場的背景會用到）
  Z3.on = true; Z3.wave = 0; Z3.q = []; Z3.lz = []; Z3.rings = []; Z3.rest = 0; Z3.cl = 0; Z3.warp = 0; Z3.rumble = 2.4; Z3.flash = 0; Z3.boss = null; Z3.father = true; Z3.sky = 0; Z3.expT = undefined; Z3.brings = []; Z3.pools = []; Z3.th = 0; Z3.thT = 0; Z3.storm = 0; Z3.mus = null; Z3.clash = null; Z3.bolt = null;
  RUN.on = true; RUN.lock = true; RUN.bossLock = true; RUN.lx = RUN.lw - W; camX = RUN.lx; runBounds();
  En = []; Bl = []; proj = []; parts = []; pops = [];
  P.x = RUN.lx + 70; P.z = 122; P.zo = P.z - GY; P.y = GY; P.vy = 0; P.jc = 0; P.sw = -1; P.cast = -1; P.inv = 0; P.dd = 0; P.face = 1;
  B = { kind: 'none', x: -999, y: GY - 18, hp: 1, mhp: 1, fl: 0, ch: 0, at: null, phase: 1, form: 'none' };
}
function z3Start() {                                             // 劇情結束 → 天降實驗體開始
  if (!Z3.on) z3Prep();
  Z3.mus = 'swarm'; st = 'z3'; FD = .6; z3Wave(0); sh = 5; sfx('boom');
}
function z3Wave(n) {
  Z3.wave = n; Z3.q = []; Z3.cl = 0; BN = Z3W[n].n; bannerT = 1.5; let i = 0;
  for (const [tp, c] of Z3W[n].l) for (let k = 0; k < c; k++) Z3.q.push({ d: i++ ? .5 : .9, tp });
  sfx('tele');
}
function z3Left() { return En.length + Z3.q.length + Z3.lz.filter(z => z.tp && !z.done).length; }
function z3Cleared() { P.hp = Math.min(P.mhp, P.hp + P.mhp * .1); cutStart('ch3b'); }
function ch3Part1End() { st = 'end'; endT = 0; ENDMSG = '第三章　第一部分　完（後續製作中）'; }

// ---------- 場景（取代 runScene，並且可以在凍結狀態下繪製給過場使用） ----------
function z3Scene(dt, rdt, frozen) {
  if (Z3.boss && Z3.expT !== undefined && Z3.boss.s !== 'rise') Z3.boss.sc = 1.25 + .45 * Math.min(1, (t - Z3.expT) / 6);
  if (!frozen && st === 'z3') z3Update(dt, rdt);
  push(); translate(-Math.floor(camX), 0);
  z3BG(); if (Z3.clash) z3ClashDraw(rdt); else z3Draw(rdt);
  pop();
}

// ---------- 更新 ----------
function z3Update(dt, rdt) {
  if (Z3.clash) { z3ClashUpdate(dt); return; }
  z3Player(dt);
  // 房間震動、落灰
  Z3.rumble -= dt; if (Z3.rumble <= 0) { Z3.rumble = random(2.4, 4.2); sh = Math.max(sh, 1.8); Z3.flash = .5; for (let i = 0; i < 16; i++) parts.push({ x: RUN.lx + 96 + random(0, 96), y: random(2, 18), vx: random(-8, 8), vy: random(10, 40), l: random(.6, 1.4), m: 1.4, c: random(['#2a3a40', '#46585e', '#8a9aa2']), s: random() < .4 ? 2 : 1, g: 60 }); }
  Z3.flash = Math.max(0, Z3.flash - dt * 2);
  // 排程：雷射預警 → 光柱 → 實驗體從天而降
  const alive = En.length + Z3.lz.filter(z => z.tp && !z.done).length;
  if (Z3.q.length && alive < 8) { const q = Z3.q[0]; q.d -= dt; if (q.d <= 0) { Z3.q.shift(); const [x, z] = z3Landing(); Z3.lz.push({ x, z, t: .72, life: .5, tp: q.tp, gen: 0 }); sfx('tele'); } }
  for (let i = Z3.lz.length - 1; i >= 0; i--) { const z = Z3.lz[i]; z.t -= dt;
    if (z.t <= 0) { if (!z.done) { z.done = true; const e = z3Mk(z.tp, z.x, z.z, z.gen); e.fy = 150; e.vy = 60; En.push(e); } z.life -= dt; if (z.life <= 0) Z3.lz.splice(i, 1); } }
  for (let i = Z3.rings.length - 1; i >= 0; i--) { Z3.rings[i].t += dt; if (Z3.rings[i].t > .6) Z3.rings.splice(i, 1); }
  // 敵人
  for (const e of En) z3Enemy(e, dt);
  for (let i = 0; i < En.length; i++) for (let j = i + 1; j < En.length; j++) { const a = En[i], b = En[j]; if (a.fy > 0 || b.fy > 0) continue; const dx = a.x - b.x, dz = a.z - b.z;
    if (Math.abs(dx) < 9 && Math.abs(dz) < 4) { const px = (dx >= 0 ? 1 : -1) * 20 * dt, pz = (dz >= 0 ? 1 : -1) * 14 * dt; a.x += px; b.x -= px; a.z += pz; b.z -= pz; z3Clamp(a); z3Clamp(b); } }
  for (let i = En.length - 1; i >= 0; i--) { const e = En[i]; e.y = e.z; if (e.hp <= 0) z3Kill(e, i); }
  if (Z3.boss) z3BossUpdate(dt);
  // 勝利判定
  if (st === 'z3' && !Z3.boss && !z3Left()) { Z3.cl += dt;
    if (Z3.cl > 1.6) { if (Z3.wave + 1 < Z3W.length) { P.hp = Math.min(P.mhp, P.hp + P.mhp * .15); P.en = Math.min(P.men, P.en + 20); z3Wave(Z3.wave + 1); } else z3Cleared(); } } else Z3.cl = 0;
}
function z3Landing() {                                           // 不貼著主角的落點
  let x, z; for (let k = 0; k < 14; k++) { x = random(pLo() + 12, pHi() - 12); z = random(Z3.zmin + 2, Z3.zmax - 2); if (Math.abs(x - P.x) > 36 || Math.abs(z - P.z) > 16) break; }
  return [x, z];
}
function z3Clamp(e) { e.x = constrain(e.x, pLo() + 4, pHi() - 4); e.z = constrain(e.z, Z3.zmin, Z3.zmax); e.y = e.z; }
function z3Mk(tp, x, z, gen) {
  const e = { tp, x, y: z, z, w: 10, h: 10, hp: 95, mhp: 95, v: 30, d: 1, f: 0, ph: random(TWO_PI), st: 0, fy: 0, vy: 0, as: '', at: 0, cd: random(.4, 1.2), stn: 0, zo: random(-3, 3), in: true, gen: gen || 0 };
  if (tp === 's') { e.hp = e.mhp = 60; e.w = 9; e.h = 14; }
  if (tp === 'g') { e.hp = e.mhp = 300; e.w = 16; e.h = 18; }
  if (tp === 'z') { setBlob(e, gen || 0); e.y = z; e.z = z; }
  e.d = x < P.x ? 1 : -1; return e;
}
function z3Land(e) {                                             // 落地：衝擊波 + 短暫僵直，正下方的主角會被壓到
  Z3.rings.push({ x: e.x, z: e.z, t: 0 }); sh = Math.max(sh, 2.5); sfx('boom'); e.stn = .35;
  burst(e.x, e.z - 4, e.tp === 'g' ? 36 : 18, ['#bfe8ff', '#ffffff', '#6a8a98'], 70);
  if (Math.abs(P.x - e.x) < 17 && Math.abs(P.z - e.z) < 9 && P.y > GY - 8 && P.inv <= 0) { hitPlayer(18); P.x = constrain(P.x + (P.x < e.x ? -10 : 10), pLo(), pHi()); }
}
function z3Enemy(e, dt) {
  e.ph += dt * 6; e.f = Math.max(0, e.f - dt);
  if (e.burn > 0) { e.burn -= dt; e.burnTick = (e.burnTick || 0) + dt; if (e.burnTick >= .5) { e.burnTick = 0; e.hp -= P.burnDmg; pops.push({ x: e.x, y: e.z - e.h - 5, t: 0, s: '灼燒 ' + P.burnDmg, c: '#ff9a1f' }); } }
  if (e.fy > 0) { e.vy += 900 * dt; e.fy -= e.vy * dt; if (e.fy <= 0) { e.fy = 0; z3Land(e); } return; }
  if (e.stn > 0) { e.stn -= dt; return; }
  const T = Z3E[e.tp], dx = P.x - e.x, dz = P.z - e.z; e.cd = Math.max(0, e.cd - dt);
  if (e.as === 'wind') { e.at += dt; if (e.at >= T.wind) { z3Hit(e, T); e.as = 'rec'; e.at = 0; } return; }
  if (e.as === 'rec') { e.at += dt; if (e.at >= T.rec) e.as = ''; return; }
  if (e.as === 'dash') {                                         // 黑影：朝主角當前位置突進
    e.at += dt; e.x += e.dsx * 175 * dt; e.z += e.dsz * 120 * dt; z3Clamp(e);
    if (dt > 0) parts.push({ x: e.x - e.d * random(0, 8), y: e.z - random(2, 14), vx: -e.d * 20, vy: random(-8, 8), l: .25, m: .25, c: random(['#1c0a20', '#5a1030', '#ff2a3a']), s: 2, g: 0 });
    if (e.at >= .28) { e.dash = 0; z3Hit(e, T); e.as = 'rec'; e.at = 0; } return;
  }
  e.d = dx < 0 ? -1 : 1;
  const gz = P.z + e.zo, ddx = (P.x - e.d * (T.reach - 5)) - e.x, ddz = gz - e.z;
  if (Math.abs(ddx) > 2) e.x += Math.sign(ddx) * Math.min(Math.abs(ddx), T.v * dt);
  if (Math.abs(ddz) > 1.5) e.z += Math.sign(ddz) * Math.min(Math.abs(ddz), T.v * .7 * dt);
  z3Clamp(e);
  if (e.cd <= 0) {
    if (e.tp === 's' && Math.abs(dx) < 90 && Math.abs(dx) > T.reach) { const L = Math.hypot(dx, dz) || 1; e.as = 'dash'; e.at = 0; e.dash = .28; e.dsx = dx / L; e.dsz = dz / L; sfx('swing'); }
    else if (Math.abs(dx) <= T.reach + 2 && Math.abs(dz) <= 5) { e.as = 'wind'; e.at = 0; if (e.tp === 'g') sfx('tele'); }
  }
}
function z3Hit(e, T) {                                           // 敵人的攻擊結算：縱深要對上、不能跳太高
  e.cd = random(T.cd[0], T.cd[1]); const dmg = e.tp === 'z' ? [16, 13, 10, 8][e.gen || 0] : T.dmg;
  burst(e.x + e.d * 10, e.z - 8, 8, ['#ffffff', '#ff6a7a'], 50);
  if (Math.abs(P.x - e.x) < T.reach + 6 && (P.x - e.x) * e.d > -6 && Math.abs(P.z - e.z) < 7 && P.y > GY - 14 && P.inv <= 0) { hitPlayer(dmg); P.x = constrain(P.x + e.d * 6, pLo(), pHi()); }
}
function z3Kill(e, i) {
  burst(e.x, e.z - e.h / 2, e.tp === 'g' ? 40 : 20, e.tp === 's' ? ['#1c0a20', '#5a1030', '#ff2a3a'] : ['#7a3cff', '#c58aff', '#ff3a3a'], 60); sfx('kill'); shatter(e.x, e.z - (e.h || 12) / 2, e.w || 12, e.h || 12, e.tp === 's' ? ['#1c0a20', '#5a1030', '#ff2a3a'] : ['#7a3cff', '#c58aff', '#ff3a3a', '#2a1040']);
  P.coins += P.ck; P.hp = Math.min(P.mhp, P.hp + (P.kh || 0));
  if (e.tp === 'z' && e.gen < 3) for (let k = 0; k < 2; k++) { const c = z3Mk('z', e.x + (k ? 9 : -9), e.z, e.gen + 1); c.f = .1; c.stn = .2; En.push(c); }
  En.splice(i, 1);
}

// ---------- 主角 ----------
function z3Player(dt) {
  const Lf = kd(65) || kd(LEFT_ARROW), Rt = kd(68) || kd(RIGHT_ARROW), Up = kd(87) || kd(UP_ARROW), Dn = kd(83) || kd(DOWN_ARROW), busy = P.sw >= 0 || P.cast >= 0;
  P.mv = Rt - Lf; const mz = Dn - Up; if (P.mv && !busy) P.face = P.mv;
  if (!P.mv && !busy) { let near = null, nd = 72; for (const e of En) if (e.fy <= 0 && Math.abs(e.x - P.x) < nd && Math.abs(e.z - P.z) < 16) { near = e; nd = Math.abs(e.x - P.x); } if (near) P.face = near.x < P.x ? -1 : 1; }
  if (P.dd > 0) { P.x += P.df * 230 * dt; P.z += (P.dzf || 0) * 140 * dt; }
  else { P.x += P.mv * (busy ? 20 : 68 * (1 + P.spd)) * dt; P.z += mz * (busy ? 14 : 44) * dt; }
  P.x = constrain(P.x, pLo(), pHi()); P.z = constrain(P.z, Z3.zmin, Z3.zmax); P.zo = P.z - GY;
  P.vy += 420 * dt; P.y += P.vy * dt; if (P.y >= GY) { P.y = GY; P.vy = 0; P.jc = 0; }
  P.en = Math.min(P.men, P.en + (1.5 + P.er) * dt);
  dodgeTick(dt); P.inv = Math.max(0, P.inv - dt); P.nh += dt; if (P.nh > 3 && P.def < P.dmax) P.def = Math.min(P.dmax, P.def + 2 * dt);
  if (P.sw >= 0) { P.sw += dt / .3; if (P.sw >= .5 && !P.hit) { P.hit = true; z3Strike(); } if (P.sw >= 1) P.sw = -1; } else P.cbT = Math.max(0, P.cbT - dt);
  if (P.cast >= 0) { P.cast += dt / .7;
    if (P.cast >= .5 && !P.casted) { P.casted = true; const fd = P.face || 1; proj.push({ x: P.x + 16 * fd, y: P.y - 18, z: P.z, vx: 90 * fd, dir: fd, t: 0, hit: [], dmg: 1, big: !!P.gold }); burst(P.x + 16 * fd, P.z - 18 - (GY - P.y), 30, ['#ff3b1f', '#ff9a1f', '#ffe36a'], 70); sh = 2; }
    if (P.cast >= 1) P.cast = -1; }
  for (let i = proj.length - 1; i >= 0; i--) { const p = proj[i]; p.t += dt; p.vx = Math.min(260, Math.abs(p.vx) + 280 * dt) * p.dir; p.x += p.vx * dt;
    const sy = p.y + (p.z - GY);
    for (let k = 0; k < 5; k++) parts.push({ x: p.x - 10 * p.dir + random(-3, 2), y: sy + random(-5, 5), vx: random(-35, -8) * p.dir, vy: random(-14, 8), l: .55, m: .55, c: random(['#ff3b1f', '#ff9a1f', '#ffe36a', '#c4220f']), s: random() < .5 ? 2 : 1, g: -12 });
    (p.h = p.h || []).push({ x: p.x, y: p.y }); if (p.h.length > 6) p.h.shift();
    const d8 = Math.round(P.atk * (1 + (P.weaponPct || 0)) * 9 * P.pm + 18 + (P.fireDmg || 0)), fx = p.x + 8 * p.dir;
    for (const e of En) if (e.fy <= 0 && !p.hit.includes(e) && Math.abs(fx - e.x) < e.w / 2 + 8 && Math.abs(p.z - e.z) < 12) phHit(p, e, d8);
    { const bo = Z3.boss; if (bo && !p.hb && bo.s !== 'rise' && bo.s !== 'end' && Math.abs(fx - bo.x) < bo.w / 2 + 10 && Math.abs(p.z - bo.z) < 16) { p.hb = true; if (P.burnDmg > 0) { bo.burn = 3; bo.burnTick = 0; } hurtBoss(d8, bo.x, bo.z - 26, ['#ff3b1f', '#ff9a1f', '#ffe36a', '#ffffff'], true); } }
    if (p.x > RUN.lx + W + 28 || p.x < RUN.lx - 28) proj.splice(i, 1); }
}
function z3Strike() {                                            // 普攻：前方 30 單位內、縱深差 9 以內的敵人
  const d = Math.round(P.atk * (1 + (P.weaponPct || 0)) * P.mm * [1, 1.7, 2.8][P.cb]); let n = 0;
  for (const e of En) { if (e.fy > 0) continue; const dx = (e.x - P.x) * P.face;
    if (dx > -6 && dx < 30 + e.w / 2 && Math.abs(e.z - P.z) < 9) {
      e.hp -= d; e.f = .12; e.x = constrain(e.x + P.face * (P.cb === 2 ? 7 : 3), pLo() + 4, pHi() - 4); if (e.as === 'wind' && (e.tp === 'm' || e.tp === 'z' || P.cb === 2)) { e.as = ''; e.cd = .7; } n++;       // 小怪與分裂體的前搖會被打斷；黑影、巨怪要用第三連擊才打得斷
      pops.push({ x: e.x, y: e.z - e.h - 6, t: 0, s: d + '', cr: P.cb === 2 }); burst(e.x, e.z - e.h / 2, 10, P.cb === 1 ? ['#a24bff', '#e0b0ff'] : ['#ffffff', '#bfe3ff', '#ffe36a'], 55); } }
  const bo = Z3.boss;
  if (bo && bo.s !== 'rise' && bo.s !== 'end') { const bx = (bo.x - P.x) * P.face; if (bx > -6 && bx < 30 + bo.w / 2 && Math.abs(bo.z - P.z) < 14) { hurtBoss(Math.round(d * (bo.vul > 0 ? 1.5 : 1)), bo.x - P.face * 12, bo.z - 26, P.cb === 1 ? ['#a24bff', '#e0b0ff'] : ['#ffffff', '#bfe3ff', '#ffe36a'], false); n++; } }
  if (n) { hst = .05; sh = 1.5; P.en = Math.min(P.men, P.en + 3 + P.ec); P.hp = Math.min(P.mhp, P.hp + P.ls); sfx('hit'); }
}
function z3Dodge() {                                             // 閃避：可往任何方向（含前後）衝刺
  if (P.dcd > 0 || P.dd > 0 || P.hp <= 0) return;
  const Lf = kd(65) || kd(LEFT_ARROW), Rt = kd(68) || kd(RIGHT_ARROW), Up = kd(87) || kd(UP_ARROW), Dn = kd(83) || kd(DOWN_ARROW), mv = Rt - Lf, mz = Dn - Up;
  P.df = mv || (mz ? 0 : (P.face || 1)); P.dzf = mz; if (mv) P.face = mv; P.dd = .25; P.dcd = 1.2; P.inv = Math.max(P.inv, .25);
  if (P.sw >= 0) P.sw = -1; sfx('swing'); burst(P.x, P.z - 4, 10, ['#9fe8ff', '#ffffff'], 40);
}
function z3Key() {                                               // 3D 戰鬥的按鍵（W/S 是前後，所以跳躍只用空白鍵）
  if (Z3.clash) { z3ClashKey(); return; }
  if (key === 'j' || key === 'J') melee();
  if (key === 'k' || key === 'K') cast();
  if (key === 'l' || key === 'L' || keyCode === SHIFT) z3Dodge();
  if (key === ' ' && P.jc < 2) { P.vy = P.jc ? -140 : -150; if (P.jc) { burst(P.x, P.z - (GY - P.y), 14, ['#bfe3ff', '#ffffff', '#a24bff'], 50); sfx('jump'); } P.jc++; }
}

// ---------- 繪製 ----------
function z3Draw(rdt) {
  const a = drawingContext;
  z3BossFloor();
  for (const z of Z3.lz) if (z.t > 0) {                           // 落點預警：地面上縮小的紅圈
    const k = 1 - z.t / .95; a.globalAlpha = .3 + .3 * Math.sin(t * 22); fill('#ff3a4a'); ellipse(z.x, z.z, 26 - 10 * k, 7 - 3 * k); a.globalAlpha = .9; fill('#ffd0d0'); ellipse(z.x, z.z, 6, 2); a.globalAlpha = 1; }
  for (const r of Z3.rings) { const u = r.t / .6; a.globalAlpha = (1 - u) * .7; noFill(); stroke('#bfe8ff'); strokeWeight(1); ellipse(r.x, r.z, 8 + u * 44, 2 + u * 12); noStroke(); a.globalAlpha = 1; }
  const items = [{ z: P.z, d: () => { push(); translate(0, P.z - GY); if (P.gold) z3Aura(); drawPlayer(); pop(); } }];
  for (const e of En) items.push({ z: e.z, d: () => z3DrawEnemy(e) });
  for (const p of proj) items.push({ z: p.z, d: () => { push(); translate(0, p.z - GY); if (P.gold) lightBloom(p.x, p.y, 30, .55, '255,240,170', '255,170,40'); drawPhoenix(p); pop(); } });
  if (Z3.boss) z3BossItems(items);
  items.sort((p, q) => p.z - q.z); for (const it of items) it.d();
  for (const z of Z3.lz) if (z.t <= 0) { const k = Math.max(0, z.life / .5); lightPillar(z.x, 0, z.z, 10, .75 * k); a.globalAlpha = k; fill('#ffffff'); ellipse(z.x, z.z, 24, 6); a.globalAlpha = 1; }
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l -= rdt; if (p.l <= 0) { parts.splice(i, 1); continue; }
    p.vy += p.g * rdt; p.x += p.vx * rdt; p.y += p.vy * rdt;
    a.globalAlpha = Math.min(1, p.l / p.m * 1.5); R(null, p.x, p.y, p.s, p.s, p.c); }
  a.globalAlpha = 1;
  if (Z3.bolt) { const b = Z3.bolt, c = drawingContext; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, b.t * 4); stroke('#e8f0ff'); strokeWeight(1.6); let bx = b.x, by = 0; for (let i = 0; i < 9; i++) { const nx = bx + hs(i * 3.7 + b.x) * 22 - 11, ny = by + 14; line(bx, by, nx, ny); bx = nx; by = ny; } noStroke(); c.restore(); }
  if (Z3.flash > 0) { fill(255, 255, 255, 22 * Z3.flash); rect(Math.floor(camX), 0, W, H); }
}
function z3DrawEnemy(e) {
  const a = drawingContext, k = e.fy > 0 ? Math.max(.25, 1 - e.fy / 160) : 1;
  a.globalAlpha = .38 * k; fill('#000000'); ellipse(e.x, e.z, (e.w + 5) * k, 3 * k); a.globalAlpha = 1;
  const oy = e.y; e.y = e.z - (e.fy || 0);
  if (e.tp === 'g') drawBrute(e); else if (e.tp === 's') drawShadow(e); else if (e.tp === 'z') drawBlob(e); else drawImp(e);
  e.y = oy;
  if (e.fy > 0) { a.globalAlpha = .55; R(null, e.x - 1, e.z - e.fy - 34, 2, 34, '#cfe8ff'); a.globalAlpha = 1; return; }
  const bw = e.tp === 'g' ? 18 : e.tp === 'z' ? 6 + (3 - (e.gen || 0)) * 3 : 12, by = e.tp === 'z' ? e.z - e.h - 5 : e.z - (e.tp === 'g' ? 26 : e.tp === 's' ? 25 : 16), x = Math.floor(e.x - bw / 2);
  R(null, x - 1, by - 1, bw + 2, 4, '#0a0610'); R(null, x, by, bw, 2, '#3a1020'); R(null, x, by, Math.max(0, bw * e.hp / e.mhp), 2, '#e8445a'); R(null, x, by, Math.max(0, bw * e.hp / e.mhp), 1, '#ff8a98');
  if (e.as === 'wind' || e.as === 'dash') { a.globalAlpha = .4 + .4 * Math.sin(t * 30); R(null, e.x - 1, by - 9, 2, 5, '#ff3a3a'); R(null, e.x - 1, by - 3, 2, 2, '#ff3a3a'); fill('#ff3a4a'); ellipse(e.x, e.z, (Z3E[e.tp].reach + 8) * 2, 8); a.globalAlpha = 1; }
}

// ---------- 房間：背後的牆、天花板破洞、手術台上的父親、透視地板 ----------
function z3BG() {
  if (Z3.sky) return z3SkyBG();
  const L = Math.floor(RUN.lx), a = drawingContext, al = .5 + .5 * Math.sin(t * 3);
  for (let y = 0; y < 94; y += 4) R(null, L, y, W, 4, mixA([9, 18, 24], [22, 46, 54], y / 94));
  for (let x = 0; x < W; x += 36) { R(null, L + x, 16, 1, 78, 'rgba(0,0,0,.35)'); R(null, L + x + 1, 16, 1, 78, 'rgba(255,255,255,.04)'); }
  R(null, L, 14, W, 2, '#050a0c'); R(null, L, 92, W, 2, '#050a0c'); R(null, L, 93, W, 1, '#2a3c44');
  // 左右的設備與關上的門
  R(null, L + 14, 30, 26, 62, '#0d171b'); R(null, L + 16, 32, 22, 58, '#13222a'); R(null, L + 26, 32, 2, 58, '#0a1216'); R(null, L + 33, 58, 2, 2, '#ff3a4a');
  for (let i = 0; i < 3; i++) { R(null, L + 236, 36 + i * 18, 34, 14, '#0a1216'); R(null, L + 238, 38 + i * 18, 30, 10, '#08231a'); for (let j = 0; j < 3; j++) R(null, L + 240, 40 + i * 18 + j * 3, 8 + (((t * 4) | 0) + i + j * 2) % 14, 1, 'rgba(70,255,150,.55)'); }
  // 天花板破洞：露出暗紅的天空
  const hole = [[96, 0], [104, 11], [112, 7], [122, 21], [134, 13], [146, 27], [158, 15], [170, 23], [182, 9], [192, 0]].map(p => [L + p[0], p[1]]);
  fanPoly(hole.concat([[L + 144, 0]]), '#3a0a14'); a.globalAlpha = .35 + .3 * Z3.flash; fanPoly(hole.concat([[L + 144, 0]]), '#ff5a3a'); a.globalAlpha = 1;
  for (let i = 0; i + 1 < hole.length; i++) { stroke('#050a0c'); strokeWeight(2); line(hole[i][0], hole[i][1], hole[i + 1][0], hole[i + 1][1]); } noStroke();
  lightBloom(L + 144, 10, 60, .22 + .12 * Z3.flash, '255,120,90', '255,60,40');
  // 手術台上昏迷的父親（背景裡的道具）
  z3Table(L + 144, 100);
  // 透視地板
  for (let i = 0; i < 9; i++) { const y0 = 94 + 68 * Math.pow(i / 9, 1.6), y1 = 94 + 68 * Math.pow((i + 1) / 9, 1.6); R(null, L, y0, W, y1 - y0 + 1, i % 2 ? '#0f1a1f' : '#0c161a'); R(null, L, y0, W, 1, 'rgba(120,170,185,.10)'); }
  stroke('rgba(120,170,185,.12)'); strokeWeight(.7); for (let k = -9; k <= 9; k++) line(L + 144 + k * 15, 94, L + 144 + k * 46, 162); noStroke();
  lightBloom(L + 40, 150, 70, .08 + .05 * al, '255,70,60', '255,40,40'); lightBloom(L + 250, 150, 70, .08 + .05 * al, '255,70,60', '255,40,40');
}
function z3Table(cx, fy) {                                       // 小型手術台 + 躺著的父親（高度約 22）
  const g = drawingContext, w = Z3.warp, tr = w > 0 ? Math.sin(t * 40) * .5 * w : 0, br = Math.sin(t * (w > 0 ? 7 : 1.3)) * (w > 0 ? 1 : .4);
  R(null, cx - 6, fy - 12, 12, 12, '#243238'); R(null, cx - 22, fy - 2, 44, 2, '#1a262b');
  lightCone(cx, 28, 14, cx, fy - 10, 40, .12, '210,235,255');
  R(null, cx - 44, fy - 16, 88, 4, '#5a7681'); R(null, cx - 44, fy - 16, 88, 1, '#a9c0c9'); R(null, cx - 44, fy - 18, 88, 2, '#34525e');
  g.globalAlpha = .4; fill('#04080a'); ellipse(cx, fy - 18, 80, 2); g.globalAlpha = 1;
  const SK = '#d9b394', SKO = '#8a6650', HAIR = '#1d1511', GOWN = '#8fb4c4', GOWNO = '#4f7280', SHEET = '#cdd9de', SHEETO = '#6f8892';
  if (Z3.father === false) { g.globalAlpha = .55; fill('#2a6a4a'); ellipse(cx - 8, fy - 19, 64, 4); g.globalAlpha = 1; for (let i = 0; i < 4; i++) R(null, cx - 30 + i * 18, fy - 19, 2, 2, 'rgba(120,255,190,.7)'); R(null, cx - 14, fy - 21, 3, 6, '#1c2a30'); R(null, cx + 14, fy - 21, 3, 6, '#1c2a30'); return; }
  outPoly([[cx - 42, fy - 18], [cx - 41, fy - 21], [cx - 33, fy - 22], [cx - 28, fy - 19]], '#e8eef0', '#7c8e96');
  outPoly([[cx - 38, fy - 21 + tr], [cx - 38, fy - 26 + tr], [cx - 34, fy - 28 + tr], [cx - 29, fy - 26 + tr], [cx - 28, fy - 21 + tr]], SK, SKO);
  fanPoly([[cx - 38, fy - 24 + tr], [cx - 37, fy - 28 + tr], [cx - 33, fy - 30 + tr], [cx - 29, fy - 27 + tr], [cx - 33, fy - 27 + tr]], HAIR);
  outPoly([[cx - 28, fy - 19], [cx - 27, fy - 23 - br * .5], [cx - 18, fy - 25 - br], [cx - 8, fy - 24 - br], [cx - 4, fy - 19]], GOWN, GOWNO);
  outPoly([[cx - 8, fy - 18], [cx - 8, fy - 22], [cx + 8, fy - 23], [cx + 22, fy - 22], [cx + 34, fy - 24], [cx + 40, fy - 23], [cx + 42, fy - 18]], SHEET, SHEETO);
  limb(cx - 22, fy - 21, cx - 8, fy - 19, 3, 2.6, SK, SKO);
  if (w > 0) { const u = Math.min(1, w), pu = .6 + .4 * Math.sin(t * 12); lightBloom(cx - 10, fy - 22, 40 + 8 * pu, .35 * u, '120,255,190', '70,255,150'); g.globalAlpha = u * pu; stroke('#46ff9a'); strokeWeight(.9); line(cx - 22, fy - 21, cx - 8, fy - 19); line(cx - 22, fy - 21, cx - 16, fy - 24); line(cx - 16, fy - 24, cx - 6, fy - 22); noStroke(); g.globalAlpha = 1; }
}

// ---------- 劇情 ----------
CUTS.ch3a = { bg: 'father', L: [
  { bg: 'black', card: ['第三章', CH3_TITLE] },
  { nodoc: true, s: '主角衝進房間，撲到了手術台前。' },
  { nodoc: true, s: '他轉頭一看——博士早已不見蹤影，身後的門，默默地關上了。', fx: () => { sh = 4; sfx('boom'); } },
  { nodoc: true, w: '父親', s: '你……怎麼來了。你沒事吧？' },
  { nodoc: true, w: HERO, s: '爸，母親她……' },
  { nodoc: true, w: '父親', s: '你沒事就好。你母親也一定是這麼想的。' },
  { nodoc: true, w: '父親', s: '快走吧，不要再插手這裡的事。博士他……' },
  { nodoc: true, s: '說罷，主角的父親便陷入了昏迷。' },
  { bg: 'scene', s: '就在這時，天花板外傳來一陣一陣沉悶的聲響。', fx: () => { z3Prep(); sh = 6; sfx('boom'); } },
  { bg: 'scene', s: '一道又一道光柱貫穿了天頂——大量的實驗體，從空中降了下來。', fx: () => { sh = 8; Z3.flash = 1; sfx('boom'); } }],
  done: () => z3Start() };
CUTS.ch3b = { bg: 'scene', L: [
  { s: '最後一隻實驗體倒下，房間終於安靜了下來。' },
  { s: '主角拼盡全力撐著身子，望向手術台——他以為，自己可以帶著父親，徹底躲起來。' },
  { s: '然而，身後傳來了一陣壓抑的嗚咽聲。', fx: () => { Z3.warp = .5; sh = 4; sfx('tele'); } },
  { s: '他回過頭——父親的身體，正在一點一點地扭曲。', fx: () => { Z3.warp = 1; sh = 7; sfx('boom'); } }],
  done: () => cutStart('ch3c') };

// =====================================================================
//  第三章 第二部分：父親（異形）Boss 戰 + 廣播 + 爆炸 + 博士直播
// =====================================================================
// ---------- 父親（異形）：一半還是人，一半已經是怪物 ----------
// pose: idle / wind(舉爪) / swing(揮下) / crouch(蓄力衝撞) / charge(衝刺) / leap(躍起) / slam(砸地) / stagger(硬直) / roar(咆哮)
function fatherSprite(cx, fy, face, pose, ph, T, fl, sc) {
  const g = drawingContext, p2 = ph >= 2, br = Math.sin(T * (p2 ? 4 : 2.4)), pu = .5 + .5 * Math.sin(T * (p2 ? 7 : 4));
  const SK = fl ? '#ffffff' : '#7b5e72', SKO = fl ? '#ffffff' : '#3a2433', HUM = fl ? '#ffffff' : '#d9b394', HUMO = '#8a6650', PANT = fl ? '#ffffff' : '#6f8794', PANTO = '#3e5560', BONE = fl ? '#ffffff' : '#e8e0d0', DK = '#1a0e1c', GL = '#46ff9a';
  let lean = 0, arm = 0, crouch = 0, hd = 0, hx = 0;
  if (pose === 'wind') { arm = 1; lean = -2; } else if (pose === 'swing') { arm = -.5; lean = 5; } else if (pose === 'crouch') { crouch = 8; lean = 7; arm = .2; hd = 2; }
  else if (pose === 'charge') { lean = 13; crouch = 4; arm = -.3; hd = 3; } else if (pose === 'leap') { arm = .9; lean = -3; crouch = -3; } else if (pose === 'slam') { arm = -.85; lean = 8; crouch = 5; hd = 3; }
  else if (pose === 'stagger') { lean = 8; hd = 7; crouch = 4; } else if (pose === 'roar') { arm = 1; lean = -7; hd = -4; hx = -2; }
  push(); translate(cx, fy); scale(face * sc, sc);
  const hy = -18 + crouch * .6, tb = br * .6;
  // 背後的觸手（第二階段）
  if (p2) for (let k = 0; k < 4; k++) { let px = -12 + lean * .4, py = -38 + crouch; for (let s = 0; s < 6; s++) { const a = -2.95 + k * .3 + Math.sin(T * 3 + k + s * .5) * .28, nx = px + Math.cos(a) * 7, ny = py + Math.sin(a) * 7; limb(px, py, nx, ny, 5 - s * .6, 4.4 - s * .6, SK, SKO); px = nx; py = ny; }
    fill(GL); ellipse(px, py, 3, 3); }
  // ===== [強化] 背脊骨刺 / 肩角 =====
  const bkx = y => { const y1 = -30 + crouch, y2 = -45 + crouch; if (y >= y1) { const u = (hy - y) / (hy - y1); return (-14 + lean * .3) + ((-17 + lean * .5) - (-14 + lean * .3)) * u; } const u = (y1 - y) / (y1 - y2); return (-17 + lean * .5) + ((-13 + lean) - (-17 + lean * .5)) * u; };
  if (ph >= 2) limb(-8 + lean * .5, -44 + crouch, -23 + lean * .6, -59 + crouch, 5.5, 1.5, fl ? '#ffffff' : BONE, SKO);
  { const n = ph >= 3 ? 10 : ph >= 2 ? 8 : 6;
    for (let k = 0; k < n; k++) { const u = k / (n - 1), by = hy - 4 + (-47 + crouch - hy + 4) * u, bx = bkx(by) - 1, hh = (6 + 6 * Math.sin(u * 3.14)) * (ph >= 3 ? 1.4 : 1) + Math.sin(T * 3 + k) * .5;
      fill(fl ? '#ffffff' : BONE); stroke(SKO); strokeWeight(.5); triangle(bx + 1, by + 2.2, bx - 2 - hh * .75, by - hh * .55, bx + 1.5, by - 2); noStroke();
      if (ph >= 2) { g.globalAlpha = .35 + .3 * Math.sin(T * 4 + k); fill(GL); ellipse(bx - hh * .45, by - hh * .3, 1.8, 1.8); g.globalAlpha = 1; } } }
  // 背側的人類手臂（細小、顫抖）
  const tr = Math.sin(T * 30) * (pose === 'stagger' ? 1.2 : .4);
  limb(-7 + lean, -41 + crouch, -13 + tr, -26 + crouch * .5, 4.4, 3.8, HUM, HUMO); limb(-13 + tr, -26 + crouch * .5, -11, -15 + crouch * .3, 3.8, 3.2, HUM, HUMO);
  // 腿
  outPoly([[-12, hy], [-2, hy], [-3, -3], [-1, 0], [-14, 0], [-12, -3]], PANT, PANTO); outPoly([[1, hy], [11, hy], [12, -3], [15, 0], [2, 0], [1, -3]], PANT, PANTO);
  R(null, -14, -1, 6, 1, DK); R(null, 2, -1, 14, 1, DK);
  for (let k = 0; k < 3; k++) { fill(BONE); triangle(14 + k * 2, 0, 15 + k * 2, -2, 17 + k * 2, 0); }
  { fill(fl ? '#ffffff' : BONE); triangle(-12, hy + 4, -19, hy + 9, -11, hy + 12); triangle(12, hy + 4, 19, hy + 8, 11, hy + 12);
    g.globalAlpha = .35 * (.5 + pu); R(null, -9, hy + 6, 1, 8, GL); R(null, 8, hy + 6, 1, 8, GL); g.globalAlpha = 1; }
  // 軀幹
  const torso = [[-14 + lean * .3, hy], [-17 + lean * .5, -30 + crouch], [-13 + lean, -45 + crouch], [4 + lean, -48 + crouch], [14 + lean, -41 + crouch], [13 + lean * .6, -26 + crouch * .6], [10, hy]];
  outPoly(torso, SK, SKO);
  fanPoly([[-15 + lean * .3, hy + 2], [-17 + lean * .5, -28 + crouch], [-5 + lean * .4, -30 + crouch], [0, -22], [5, -12], [10, hy + 2]], fl ? '#ffffff' : '#7f98a6');
  R(null, -15, hy - 2, 24, 1, '#4f7280');
  // ===== [強化] 軀幹：隆起的背肌 / 肌肉陰影、外露肋骨、胸口魔核、縫合線 =====
  if (ph >= 2) { outPoly([[-14 + lean, -44 + crouch], [-12 + lean, -57 + crouch], [-2 + lean, -58 + crouch], [8 + lean, -50 + crouch], [4 + lean, -45 + crouch]], SK, SKO); fanPoly([[-12 + lean, -52 + crouch], [-4 + lean, -57 + crouch], [4 + lean, -51 + crouch]], fl ? '#ffffff' : 'rgba(255,220,240,.16)'); }
  fanPoly([[-15 + lean * .3, hy + 2], [-16 + lean * .4, -16 + crouch * .5], [9, -18 + crouch * .5], [10, hy + 2]], fl ? '#ffffff' : 'rgba(18,6,26,.42)');
  fanPoly([[-12 + lean * .8, -40 + crouch], [-2 + lean * .5, -46 + crouch], [10 + lean * .6, -40 + crouch], [2 + lean * .5, -36 + crouch]], fl ? '#ffffff' : 'rgba(255,220,240,.14)');
  stroke(SKO); strokeWeight(.7); g.globalAlpha = .75;
  line(-8 + lean * .5, -44 + crouch, -3 + lean * .5, -33 + crouch); line(2 + lean * .6, -45 + crouch, 3 + lean * .5, -38 + crouch); line(-14 + lean * .4, -26 + crouch * .7, -6, -20 + crouch * .5); line(4, -22 + crouch * .5, 9, -16);
  g.globalAlpha = 1; noStroke();
  if (ph >= 2) for (let k = 0; k < 5; k++) { const yy = -41 + crouch + k * 5.2, x0 = bkx(yy) + 1; stroke(SKO); strokeWeight(2.2); line(x0, yy, x0 + 9 + lean * .1, yy + 2.6); stroke(fl ? '#ffffff' : BONE); strokeWeight(1.2); line(x0, yy, x0 + 9 + lean * .1, yy + 2.6); noStroke(); }
  { const cx0 = 4 + lean * .6, cy0 = -33 + crouch, wd = ph >= 3 ? 7 : 5;
    fill('#06140c'); ellipse(cx0, cy0, wd * 1.5, wd * 1.8); g.globalAlpha = .55 + .4 * pu; fill(GL); ellipse(cx0, cy0, wd, wd * 1.25); g.globalAlpha = 1; fill('#eafff2'); ellipse(cx0, cy0, wd * .4, wd * .5);
    g.globalAlpha = .6; stroke(GL); strokeWeight(.6); for (let k = 0; k < 5; k++) { const a = k * 1.25 + .4; line(cx0 + Math.cos(a) * wd * .8, cy0 + Math.sin(a) * wd, cx0 + Math.cos(a) * (wd + 5 + 3 * pu), cy0 + Math.sin(a) * (wd + 6 + 3 * pu)); } noStroke(); g.globalAlpha = 1; }
  stroke(DK); strokeWeight(.6); for (let k = 0; k < 4; k++) line(-9 + lean * .2 + k * 4.4, -9, -9 + lean * .2 + k * 4.4, -5); line(-10 + lean * .2, -7, 6 + lean * .2, -7); noStroke();
  for (let i = 0; i < 4; i++) { fill(DK); triangle(-16 + lean * .4, -43 + crouch + i * 7, -21 + lean * .4, -41 + crouch + i * 7, -16 + lean * .4, -38 + crouch + i * 7); }
  g.globalAlpha = .55 + .4 * pu; stroke(GL); strokeWeight(.9);
  line(2 + lean * .6, -42 + crouch, 4 + lean * .6, -33 + crouch, 1 + lean * .5, -25 + crouch * .8); line(4 + lean * .6, -33 + crouch, 9 + lean * .5, -28 + crouch); line(-7 + lean * .5, -39 + crouch, -10 + lean * .4, -29 + crouch, -6 + lean * .4, -21 + crouch * .7); noStroke(); g.globalAlpha = 1;
  lightBloom(3 + lean * .6, -33 + crouch, p2 ? 22 : 16, (p2 ? .55 : .35) * (.6 + .4 * pu), '150,255,200', '70,255,150');
  // 前側的巨大左臂（爪）
  const sxp = 10 + lean, syp = -42 + crouch, lerp_ = (a, b, k) => a + (b - a) * k;
  const key = { up: [8, -10, 2, -26], down: [8, 14, 14, 28], swing: [14, 8, 30, 16], slam: [10, 16, 16, 32] };
  const A = arm >= 0 ? [lerp_(key.down[0], key.up[0], arm), lerp_(key.down[1], key.up[1], arm), lerp_(key.down[2], key.up[2], arm), lerp_(key.down[3], key.up[3], arm)] : (arm > -.7 ? [lerp_(key.down[0], key.swing[0], -arm / .5), lerp_(key.down[1], key.swing[1], -arm / .5), lerp_(key.down[2], key.swing[2], -arm / .5), lerp_(key.down[3], key.swing[3], -arm / .5)] : key.slam);
  const ex = sxp + A[0], ey = syp + A[1], wx = sxp + A[2], wy = syp + A[3];
  limb(sxp, syp, ex, ey, 9, 10, SK, SKO); limb(ex, ey, wx, wy, 11, 13, SK, SKO);
  g.globalAlpha = .6 + .3 * pu; stroke(GL); strokeWeight(.8); line(ex, ey, (ex + wx) / 2 + 1, (ey + wy) / 2); noStroke(); g.globalAlpha = 1;
  const dx = wx - ex, dy = wy - ey, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  for (let k = -1; k <= 1; k++) { const bx = wx + (-uy) * k * 4, by = wy + ux * k * 4; fill(BONE); triangle(bx + uy * 2, by - ux * 2, bx - uy * 2, by + ux * 2, bx + ux * 15 + uy * k * 2, by + uy * 15 - ux * k * 2); }
  // ===== [強化] 巨爪：肩甲骨刺、前臂骨刃、翠綠血管、指節骨刺 =====
  { const nx = uy, ny = -ux;
    fill(fl ? '#ffffff' : BONE); stroke(SKO); strokeWeight(.5); triangle(sxp - 6, syp + 2, sxp - 3, syp - 8, sxp + 2, syp - 1); triangle(sxp - 1, syp + 1, sxp + 3, syp - 9, sxp + 7, syp - 1); triangle(sxp + 3, syp + 1, sxp + 9, syp - 7, sxp + 10, syp + 2); noStroke();
    for (let k = 1; k <= 3; k++) { const u = .15 + k * .22, px = ex + (wx - ex) * u + nx * 4.5, py = ey + (wy - ey) * u + ny * 4.5; fill(fl ? '#ffffff' : BONE); stroke(SKO); strokeWeight(.5); triangle(px - ux * 2, py - uy * 2, px + ux * 2, py + uy * 2, px + nx * (5 + k * 1.6) + ux * 4, py + ny * (5 + k * 1.6) + uy * 4); noStroke(); }
    g.globalAlpha = .55 + .4 * pu; stroke(GL); strokeWeight(.7); for (let k = -1; k <= 1; k += 2) line(sxp + 1, syp + 3 + k, ex + nx * k * 1.5, ey + ny * k * 1.5); line(ex, ey, wx - nx * 2, wy - ny * 2); noStroke(); g.globalAlpha = 1;
    for (let k = -1; k <= 1; k++) { const bx = wx + (-uy) * k * 4, by = wy + ux * k * 4; fill(fl ? '#ffffff' : '#d6ccb6'); stroke(SKO); strokeWeight(.5); triangle(bx - ux * 2, by - uy * 2, bx + nx * 2.6, by + ny * 2.6, bx + ux * 4, by + uy * 4); noStroke(); }
    if (ph >= 3) { limb(sxp - 4, syp + 2, sxp - 14 - lean * .2, syp + 22, 7, 8, SK, SKO); limb(sxp - 14 - lean * .2, syp + 22, sxp - 16, syp + 36, 8, 10, SK, SKO); for (let k = -1; k <= 1; k++) { fill(fl ? '#ffffff' : BONE); triangle(sxp - 18 + k * 3, syp + 36, sxp - 15 + k * 3, syp + 36, sxp - 20 + k * 4, syp + 46); } }
  }
  // 頭：左半邊還是爸爸，右半邊已經是怪物
  const cxh = 12 + lean + hx, cyh = -53 + crouch + hd;
  const head = [[cxh - 7, cyh + 4], [cxh - 8, cyh - 4], [cxh - 3, cyh - 9], [cxh + 5, cyh - 9], [cxh + 9, cyh - 3], [cxh + 9, cyh + 3], [cxh + 4, cyh + 8], [cxh - 3, cyh + 8]];
  outPoly(head, HUM, SKO); fanPoly([[cxh + 1, cyh - 9], [cxh + 5, cyh - 9], [cxh + 9, cyh - 3], [cxh + 9, cyh + 3], [cxh + 4, cyh + 8], [cxh + 1, cyh + 8]], SK);
  if (!p2) fanPoly([[cxh - 8, cyh - 4], [cxh - 3, cyh - 10], [cxh + 3, cyh - 11], [cxh + 1, cyh - 7], [cxh - 4, cyh - 5]], fl ? '#ffffff' : '#1d1511');
  R(null, cxh - 3, cyh - 2, 4, 2, '#f4efe8'); R(null, cxh - 2, cyh - 2, 2, 2, '#3a2418'); R(null, cxh - 3, cyh - 3, 4, 1, '#1d1511');
  R(null, cxh - 2, cyh + 1 + (T * 9) % 6, 1, 1, '#bfe3ff');                                                   // 還在流淚的人類眼睛
  R(null, cxh + 4, cyh - 3, 4, 4, fl ? '#ffffff' : '#ffd24a'); R(null, cxh + 6, cyh - 3, 1, 4, '#a02010'); g.globalAlpha = .4; fill('#ffd24a'); ellipse(cxh + 6, cyh - 1, 10, 8); g.globalAlpha = 1;
  R(null, cxh + 1, cyh + 3, 8, 4, DK); for (let k = 0; k < 4; k++) R(null, cxh + 2 + k * 2, cyh + 3, 1, 2, BONE);
  if (p2) { R(null, cxh + 3, cyh - 8, 1, 6, DK); R(null, cxh - 6, cyh - 7, 2, 2, SKO); }
  // ===== [強化] 頭部：骨角、冠冕、多眼、下顎、翠綠火焰 =====
  { limb(cxh + 2, cyh - 8, cxh - 4 - (p2 ? 3 : 0), cyh - 17, 3.4, 1.3, fl ? '#ffffff' : BONE, SKO);
    if (p2) { limb(cxh + 6, cyh - 7, cxh + 10, cyh - 17, 3, 1.2, fl ? '#ffffff' : BONE, SKO); limb(cxh - 4, cyh - 17, cxh - 10, cyh - 21, 2, 1, fl ? '#ffffff' : BONE, SKO); }
    if (ph >= 3) { for (let k = 0; k < 3; k++) limb(cxh - 1 + k * 3, cyh - 9, cxh - 5 + k * 5, cyh - 23 - (k % 2) * 4, 2.4, 1, fl ? '#ffffff' : BONE, SKO);
      for (let k = 0; k < 3; k++) R(null, cxh + 5 + (k % 2) * 2, cyh + k * 2.4 - 1, 1.6, 1.6, '#ffd24a'); }
    if (pose === 'roar' || pose === 'stagger') { g.globalAlpha = .9; fill('#06140c'); ellipse(cxh + 6, cyh + 7, 11, 7); g.globalAlpha = .6 + .3 * pu; fill(GL); ellipse(cxh + 6, cyh + 7, 6, 4); g.globalAlpha = 1; for (let k = 0; k < 5; k++) R(null, cxh + 2 + k * 2, cyh + 4, 1, 2.4, BONE); for (let k = 0; k < 4; k++) R(null, cxh + 3 + k * 2, cyh + 10, 1, 2, BONE); }
    else { fill(DK); rect(cxh + 1, cyh + 7, 8, 2.5); for (let k = 0; k < 4; k++) R(null, cxh + 2 + k * 2, cyh + 8, 1, 2.5, BONE); }
    if (ph >= 4) { for (let k = 0; k < 7; k++) { const fx = cxh - 8 + k * 3, fh = 7 + 6 * hs(k * 3.1 + Math.floor(T * 9)); g.globalAlpha = .5; fill(k % 2 ? '#46ff9a' : '#b0ffd0'); triangle(fx - 1.5, cyh - 10, fx + 1.5, cyh - 10, fx + Math.sin(T * 6 + k) * 1.5, cyh - 10 - fh); } g.globalAlpha = 1; } }
  if (ph >= 2) { for (let i = 0; i < 10; i++) { const yy = -((T * (12 + i * 1.7) + i * 11) % 78), xx = -22 + hs(i * 3.3) * 46 + Math.sin(T * 1.7 + i) * 3; g.globalAlpha = .38 * (1 - -yy / 78); R(null, xx, yy, 1.6, 1.6, '#46ff9a'); } g.globalAlpha = 1; }
  if (pose === 'stagger') for (let k = 0; k < 3; k++) { const a = T * 4 + k * 2.1; R(null, cxh + Math.cos(a) * 10 - 1, cyh - 14 + Math.sin(a) * 3, 2, 2, '#ffd24a'); }
  pop();
}

// =====================================================================
//  第三章 第二部分：父親（異形）戰鬥 1、2 階段 → 博士廣播 → 炸毀實驗室、房間被炸上天空
//  整段貼在 sketch.js 的「最後面」（需先套用第三章第一部分）。
//  父親會的招式：揮爪、衝撞（沿著一條縱深車道）、躍起砸地；第二階段多了骨刺、酸液球，動作加快。
// =====================================================================

// ---------- Boss：建立 / 開戰 / 結尾 ----------

// ---------- Boss：每幀更新 ----------

// ---------- Boss：繪製 ----------

// ---------- 過場畫面：博士的控制室 / 爆炸 / 全世界的螢幕 / 天空中的平台 ----------
function drawDocRoom(L, T) {                                     // 博士視角：一整面監視牆，他把手指放到大紅按鈕上
  const g = drawingContext, pr = L.press ? Math.min(1, T / .45) : 0, bx = 150;
  R(null, 0, 0, W, H, '#05080b');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = 14 + c * 43, y = 8 + r * 26, k = c * 3 + r; R(null, x, y, 40, 23, '#0b1216'); R(null, x + 2, y + 2, 36, 19, '#06231a');
    for (let j = 0; j < 4; j++) R(null, x + 4, y + 4 + j * 4, 6 + ((((T * 5) | 0) + k + j * 3) % 24), 1, 'rgba(70,255,150,.5)'); }
  R(null, 84, 8, 120, 78, '#0b1216'); R(null, 87, 11, 114, 72, '#050b0e'); R(null, 87, 60, 114, 23, '#0e1a20');
  fatherSprite(152, 78, -1, 'idle', 2, T, false, .3); R(null, 116, 68, 3, 9, '#2c3f8f'); R(null, 116, 65, 3, 3, '#e9edf7');
  for (let y = 11; y < 83; y += 3) R(null, 87, y, 114, 1, 'rgba(0,0,0,.28)'); R(null, 92, 15, 4, 4, Math.sin(T * 6) > 0 ? '#ff2a2a' : '#601010'); R(null, 99, 16, 14, 2, '#b8c8d0');
  lightBloom(144, 50, 130, .1, '120,220,255', '60,160,200');
  docSprite(206, 162, -1, 1, 0, T);
  R(null, 0, 136, W, 26, '#0a0f12'); R(null, 0, 136, W, 2, '#2a3a42'); for (let i = 0; i < 14; i++) R(null, 8 + i * 20, 144 + (i % 3) * 5, 8, 2, i % 4 ? '#1a2a30' : '#c9a02b');
  R(null, bx - 15, 130, 30, 8, '#1a2428'); g.globalAlpha = .9; fill('#2a3a42'); ellipse(bx, 130, 26, 12); g.globalAlpha = 1;      // 玻璃罩
  fill(pr > .5 ? '#ff3a3a' : '#b81818'); ellipse(bx, 130 + pr * 2, 18, 8 - pr * 3); fill('#ffb0a0'); ellipse(bx - 3, 128 + pr * 2, 6, 2);
  lightBloom(bx, 128, 34 + 30 * pr, .3 + .4 * pr, '255,90,70', '255,40,30');
  limb(200, 146, bx + 12, 126 + pr * 3, 4.6, 4, '#2a1a30', '#0a060c'); R(null, bx + 8, 124 + pr * 3, 6, 4, '#d8b49a'); R(null, bx + 9, 124 + pr * 3, 1, 1, '#8a5a4c');
  if (pr >= 1) { g.globalAlpha = Math.max(0, 1 - (T - .45) * 3); fill(255, 255, 255, 110); rect(0, 0, W, H); g.globalAlpha = 1; }
}
function drawBlast(T) {                                          // 實驗室爆炸：白光 → 火球 → 衝擊環 → 碎片
  const g = drawingContext, cx = 144, cy = 104;
  R(null, 0, 0, W, H, '#14040a');
  for (let i = 0; i < 70; i++) { const an = hs(i) * 6.283, sp = 40 + hs(i * 3) * 160, d = T * sp, x = cx + Math.cos(an) * d, y = cy + Math.sin(an) * d * .8 + T * T * 30 * hs(i * 5); g.globalAlpha = Math.max(0, 1 - T / 3.2); R(null, x, y, 2 + (i % 3), 2 + (i % 2), i % 3 ? '#ff9a1f' : '#3a2a2a'); } g.globalAlpha = 1;
  lightBloom(cx, cy, 50 + T * 95, Math.max(0, .95 - T * .22), '255,240,200', '255,120,40'); lightBloom(cx, cy, 24 + T * 55, Math.max(0, .9 - T * .32), '255,255,255', '255,230,160');
  noFill(); stroke(255, 200, 120, Math.max(0, 1 - T / 2.2) * 255); strokeWeight(2); ellipse(cx, cy, 20 + T * 280, (20 + T * 280) * .5); noStroke();
  fill(255, 255, 255, Math.max(0, 1 - T * 1.1) * 230); rect(0, 0, W, H);
}
function tvFace(x, y, w, h, T, k) {                              // 螢幕裡的博士：黑兜帽、紅眼睛、雜訊與掃描線
  R(null, x - 1, y - 1, w + 2, h + 2, '#10181c'); R(null, x, y, w, h, '#05080c');
  for (let j = 0; j < h; j += 3) { const n = hs(j * 1.3 + Math.floor(T * 12) + k); if (n > .6) R(null, x, y + j, w * (.2 + n * .8), 1, 'rgba(160,200,220,.2)'); }
  push(); translate(x + w / 2, y + h * .62); const s = Math.min(w, h) / 34; scale(s, s);
  fanPoly([[-13, 20], [-11, 0], [-7, -12], [0, -18], [7, -12], [11, 0], [13, 20]], '#0a060c'); R(null, -5, -8, 10, 9, '#000000'); R(null, -4, -5, 3, 1, '#ff2a3a'); R(null, 1, -5, 3, 1, '#ff2a3a');
  lightBloom(0, -4, 14, .35, '255,70,70', '255,30,40'); pop();
  for (let j = 0; j < h; j += 2) R(null, x, y + j, w, 1, 'rgba(0,0,0,.2)');
}
function drawTvWall(T) {                                         // 全世界的電視、手機、廣告看板，同時出現博士的臉
  const g = drawingContext;
  for (let y = 0; y < H; y += 6) R(null, 0, y, W, 6, mixA([4, 6, 14], [12, 18, 34], y / H));
  for (let i = 0; i < 12; i++) { const bx = i * 26 - 6, bh = 50 + hs(i * 2.7) * 56; R(null, bx, 132 - bh, 24, bh, '#070b14'); for (let j = 0; j < 12; j++) if (hs(i * 9 + j * 1.7) > .55) R(null, bx + 3 + (j % 3) * 7, 136 - bh + Math.floor(j / 3) * 12, 3, 4, 'rgba(255,214,120,.55)'); }
  R(null, 0, 132, W, 30, '#080d12'); g.globalAlpha = .12; fill('#9fe8ff'); ellipse(144, 150, 220, 18); g.globalAlpha = 1;
  R(null, 142, 84, 4, 50, '#10181c'); R(null, 80, 12, 128, 74, '#0b1216'); tvFace(84, 16, 120, 66, T, 0); R(null, 88, 20, 22, 6, '#c01818'); R(null, 91, 21, 2, 4, '#ffffff');
  R(null, 8, 70, 72, 62, '#0a1016'); R(null, 8, 70, 72, 4, '#1a262c'); tvFace(16, 82, 56, 34, T, 3); R(null, 8, 124, 72, 8, '#0e161c');
  for (let i = 0; i < 16; i++) { const x = 4 + i * 18 + (i % 3) * 3, h = 12 + (i % 4) * 3, up = i % 5 === 0; fill('#04070a'); ellipse(x, 142 - h + 2, 8, 8); R(null, x - 6, 144 - h + 4, 12, h + 14, '#04070a'); R(null, x + 3, 140 - h, 1, h * .8, 'rgba(120,200,230,.35)'); if (up) { R(null, x + 5, 134 - h, 5, 8, '#04070a'); R(null, x + 6, 135 - h, 3, 5, 'rgba(160,230,255,.7)'); } }
  R(null, 214, 60, 44, 84, '#06090c'); tvFace(218, 66, 36, 62, T, 7); R(null, 222, 134, 28, 24, '#c9a07e'); R(null, 214, 140, 44, 22, '#06090c');
  lightBloom(144, 50, 120, .16, '120,220,255', '60,160,200'); lightBloom(44, 100, 70, .12, '120,220,255', '60,160,200'); lightBloom(236, 100, 60, .14, '120,220,255', '60,160,200');
  if (Math.sin(T * 9) > .85) { fill(255, 255, 255, 18); rect(0, 0, W, H); }
}
function z3SkyBG() {                                             // 被炸上高空的平台：往下捲動的雲、星空、腳下的火光
  const L = Math.floor(RUN.lx), a = drawingContext;
  const SO = Z3.storm ? 1 : 0;
  for (let y = 0; y < H; y += 4) R(null, L, y, W, 4, mixA(SO ? [6, 8, 24] : [4, 6, 18], SO ? [30, 20, 60] : [62, 14, 24], Math.pow(y / H, 1.6)));
  for (let i = 0; i < 40; i++) { a.globalAlpha = .35 + .5 * Math.sin(t * 2 + i); R(null, L + hs(i * 3.1) * W, hs(i * 5.3) * 80, 1, 1, '#ffffff'); } a.globalAlpha = 1;
  for (let i = 0; i < 10; i++) { const y = ((t * (34 + i * 12) + i * 41) % (H + 30)) - 15, x = L + ((i * 83) % (W + 80)) - 40, w = 70 + (i % 3) * 30; a.globalAlpha = .1 + .06 * (i % 3); R(null, x, y, w, 6, '#7a8aa8'); R(null, x + 10, y - 4, w - 24, 5, '#8a9ab8'); } a.globalAlpha = 1;
  skyRush(L, SO);
  lightBloom(L + 144, H + 24, 130, .4, '255,120,60', '255,60,30');
  if (Z3.flash > 0) { fill(255, 255, 255, 40 * Z3.flash); rect(L, 0, W, H); }
  const sy = (y) => y + Math.sin(t * 1.3) * .6;                    // 平台微微晃動
  for (let i = 0; i < 9; i++) { const y0 = sy(94 + 62 * Math.pow(i / 9, 1.6)), y1 = sy(94 + 62 * Math.pow((i + 1) / 9, 1.6)), k0 = (y0 - 94) / 62, k1 = (y1 - 94) / 62; const xl = 22 - 20 * k0, xr = 266 + 20 * k0; R(null, L + xl, y0, xr - xl, y1 - y0 + 1, i % 2 ? '#10191e' : '#0d161b'); R(null, L + xl, y0, xr - xl, 1, 'rgba(120,170,185,.12)'); }
  stroke('rgba(120,170,185,.12)'); strokeWeight(.7); for (let k = -9; k <= 9; k++) line(L + 144 + k * 13, 94, L + 144 + k * 28, 156); noStroke();
  fill('#0a1115'); quad(L + 2, sy(156), L + 286, sy(156), L + 280, sy(162), L + 8, sy(162)); R(null, L + 2, sy(156), 284, 1, '#2a3c44');
  for (let i = 0; i < 6; i++) { R(null, L + 20 + i * 48, sy(160), 2, 3, '#1a262c'); }
  const sky = (y) => mixA([4, 6, 18], [62, 14, 24], Math.pow(Math.min(1, y / H), 1.6));
  fill(sky(98)); triangle(L + 22, 94, L + 44, 94, L + 20, 104); fill(sky(100)); triangle(L + 266, 94, L + 244, 94, L + 268, 106); fill(sky(150)); triangle(L + 120, sy(156), L + 150, sy(156), L + 134, sy(162));
}

// ---------- 劇情 ----------
CUTS.ch3c = { bg: 'scene', L: [
  { s: '手術台上，父親緩緩地坐了起來。', fx: () => { z3BossMake(); sh = 4; sfx('tele'); } },
  { s: '他的左臂撕裂了病人服，膨脹成一隻巨大的爪。', fx: () => { sh = 6; sfx('boom'); } },
  { w: '父親', s: '……對不起啊。' },
  { w: '父親', s: '我也很想跟你一起活下去，但此時，我無比希望……自己死了。' },
  { w: '父親', s: '請不要心軟。帶著我跟你媽的明天，打倒我吧。' },
  { s: '父親的眼眶裡淌下了淚水——而另一隻眼睛，已經不再屬於人類。', fx: () => sfx('tele') }],
  done: () => z3BossStart() };
CUTS.ch3d = { bg: 'scene', L: [
  { s: '父親單膝跪倒在地，劇烈地喘息著。主角也已搖搖欲墜。', fx: () => { sh = 5; } },
  { s: '就在這時，擴音器裡響起了刺耳的電流聲——一個熟悉的笑聲，傳遍了整間房間。', fx: () => sfx('tele') },
  { w: '廣播', s: '真是感人的父子情節啊。', fx: () => sfx('tele') },
  { bg: 'docroom', s: '——另一個地方。' },
  { bg: 'docroom', w: '博士', s: '我再為你們填一把最旺的火吧。' },
  { bg: 'docroom', press: true, s: '博士按下了按鈕。', fx: () => { sfx('boom'); sh = 6; } },
  { bg: 'blast', s: '足以摧毀實驗室數量的炸藥，同時炸開——連同整座實驗室，化為一團吞噬一切的火球。', fx: () => { Z3.mus = 'ascend'; FL = 1; sh = 10; sfx('boom'); } },
  { bg: 'scene', s: '主角所在的房間，被炸向了高空。巨大的引力，壓得他幾乎喘不過氣。', fx: () => z3Sky(1) },
  { bg: 'tvwall', s: '與此同時，大街小巷的電視、手機與廣告看板，全被博士駭入了。', fx: () => sfx('tele') },
  { bg: 'tvwall', w: '博士（直播）', s: '各位觀眾們，看啊。我多麼完美的造物。' },
  { bg: 'tvwall', w: '博士（直播）', s: '十一聲雷聲之後，我將宣判一個世界的毀滅。' },
  { bg: 'tvwall', w: '博士（直播）', s: '萬事萬物，都將進入我的傑作口中。' },
  { bg: 'tvwall', w: '博士（直播）', s: '現在——逃吧。' },
  { bg: 'tvwall', w: '博士（直播）', s: '哈哈哈哈哈哈哈——！', fx: () => { sh = 3; sfx('tele'); } },
  { bg: 'scene', s: '畫面回到天空之上。主角艱難地撐起身子——而父親的身軀，仍在不斷地膨脹。', fx: () => { Z3.expT = t; sh = 5; sfx('boom'); } }],
  done: () => cutStart('ch3e') };

// =====================================================================
//  劇情補完包：新增漫畫頁（母親的字條／候車室）+ 過場台詞補強
//  整段貼在 sketch.js「最底部」（要在 CP 與 CUTS 都定義之後）
// =====================================================================

// ---------- 新角色：母親、小女孩（漫畫用；x,y=腳底中心，s=倍率，f=朝向）----------
function cmMom(g, x, y, s, f, tired, calm) {
  const r = (dx, dy, w, h, c) => R(g, f > 0 ? x + dx * s : x - (dx + w) * s, y + dy * s, w * s, h * s, c);
  r(-3, -9, 3, 9, '#2a2236'); r(1, -9, 3, 9, '#2a2236'); r(-4, -2, 4, 2, '#15101c'); r(1, -2, 5, 2, '#15101c');
  r(-6, -26, 12, 18, tired ? '#8a7aa0' : '#b07a8a'); r(-6, -26, 2, 18, tired ? '#6a5a80' : '#8a5a6a'); r(4, -26, 2, 18, tired ? '#a090b8' : '#c892a2');
  r(-6, -10, 12, 4, '#e8dcc0'); r(-7, -24, 2, 12, tired ? '#8a7aa0' : '#b07a8a'); r(5, -24, 2, 12, tired ? '#8a7aa0' : '#b07a8a');
  r(-3, -33, 6, 7, '#f0cfae'); r(-5, -35, 10, 4, '#2a1f26'); r(-5, -34, 2, 14, '#2a1f26'); r(3, -34, 2, 10, '#2a1f26');
  if (calm) { r(-2, -30, 2, 1, '#2a1f26'); r(1, -30, 2, 1, '#2a1f26'); r(-1, -28, 3, 1, '#c06a6a'); r(3, -29, 1, 2, '#bfe3ff'); } else { r(-1, -30, 1, 1, '#2a1f26'); r(2, -30, 1, 1, '#2a1f26'); r(0, -28, 2, 1, tired ? '#a07070' : '#c06a6a'); }
}
function cmGirl(g, x, y, s, f) {
  const r = (dx, dy, w, h, c) => R(g, f > 0 ? x + dx * s : x - (dx + w) * s, y + dy * s, w * s, h * s, c);
  r(-2, -6, 2, 6, '#f0cfae'); r(1, -6, 2, 6, '#f0cfae'); r(-3, -1, 3, 1, '#c01020'); r(1, -1, 3, 1, '#c01020');
  r(-4, -16, 8, 11, '#f4eada'); r(-4, -16, 8, 2, '#e8c0d0'); r(-4, -8, 8, 3, '#e8c0d0');
  r(-3, -23, 6, 7, '#f0cfae'); r(-4, -25, 8, 3, '#5a3a2a'); r(-5, -24, 2, 6, '#5a3a2a'); r(3, -24, 2, 6, '#5a3a2a'); r(-6, -20, 2, 3, '#e63946'); r(4, -20, 2, 3, '#e63946');
  r(-1, -20, 1, 1, '#1a1a2a'); r(2, -20, 1, 1, '#1a1a2a');
  r(2, -13, 6, 8, '#c8a070'); r(3, -16, 4, 3, '#c8a070'); r(3, -15, 1, 1, '#1a1a2a'); r(5, -15, 1, 1, '#1a1a2a'); r(2, -9, 6, 1, '#e63946'); // 玩偶
}
function cmPass(g, px, py, s, col, f) { // 乘客剪影（有臉）
  R(g, px - 3 * s, py - 14 * s, 6 * s, 14 * s, col); cmD(g, px, py - 17 * s, 3 * s, '#d8b698'); R(g, px - 3 * s, py - 20 * s, 6 * s, 2 * s, '#18121e');
  R(g, px + (f > 0 ? 1 : -2) * s, py - 17 * s, s, s, '#1a1a2a');
}

// ---------- 第 A 頁：母親的湯與字條（放在「日常」之後）----------
const CP_NOTE = {
  P: [
    { x: 4, y: 4, w: 312, h: 84, at: 0, bg(g, w, h) {
      R(g, 0, 0, w, h, '#1d1626'); for (let x = 0; x < w; x += 16) R(g, x, 0, 1, 60, '#241b2e');
      R(g, 210, 8, 52, 40, '#3a2c38'); R(g, 212, 10, 48, 36, '#0f1230'); cmD(g, 236, 26, 7, '#fff7d0'); R(g, 235, 10, 2, 36, '#3a2c38'); R(g, 212, 28, 48, 2, '#3a2c38');
      R(g, 0, 58, w, 26, '#16111d'); R(g, 40, 54, 200, 5, '#7a5a3a'); R(g, 40, 54, 200, 1, '#a07a50'); R(g, 48, 59, 5, 24, '#4a3320'); R(g, 226, 59, 5, 24, '#4a3320');
      cmA(g, .17); cmD(g, 118, 50, 52, '#ffc070'); cmA(g, 1);
      R(g, 112, 36, 2, 16, '#17101f'); R(g, 106, 30, 14, 7, '#e0b030'); R(g, 106, 30, 14, 1, '#ffe27a');
      R(g, 128, 44, 22, 10, '#e8dcc0'); R(g, 130, 54, 18, 1, '#9a8a6a'); // 碗
      R(g, 130, 44, 18, 3, '#d08a3a'); R(g, 136, 47, 14, 6, '#e8dcc0');
      R(g, 150, 52, 22, 3, '#f3ead2'); R(g, 152, 53, 16, 1, '#9a8a6a'); // 字條
      cmHt(g, 0, 0, w, h, '#0a0610', 'l'); },
      f(g, t) { cmA(g, .45); for (let i = 0; i < 4; i++) cmD(g, 139 + Math.sin(t * 2 + i * 1.7) * 3, 41 - ((t * 9 + i * 7) % 26), 2 + i % 2, '#f4eee4'); cmA(g, 1); } },
    { x: 4, y: 92, w: 152, h: 84, at: 1.2, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#1a1428'); R(g, 0, 66, w, 18, '#120f18'); R(g, 14, 30, 4, 36, '#2a2a38'); cmA(g, .2 + .03 * Math.sin(t * 3)); cmD(g, 32, 30, 34, '#ffc070'); cmA(g, 1);
      R(g, 20, 52, 54, 6, '#4a3320'); R(g, 24, 58, 4, 10, '#3a2614'); R(g, 66, 58, 4, 10, '#3a2614');
      cmBlade(g, 30, 50, 82, 47, 4, (u, v) => v < .3 ? '#8a8aa8' : u < .3 ? '#3a3a52' : '#262638'); cmL(g, 24, 50, 36, 49, '#e0b030', 3);
      cmHero(g, 46, 70, 1.6, 1); cmL(g, 50 + Math.sin(t * 6) * 2, 50, 66, 49, '#f3c9a0', 2);
      R(g, 96, 20, 40, 62, '#241b2e'); R(g, 94, 18, 44, 3, '#3a2c38'); cmMom(g, 116, 82, 1.5, -1, true);
      cmHt(g, 0, 0, w, h, '#0a0610', 'd'); } },
    { x: 160, y: 92, w: 156, h: 84, at: 2.4, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#14102a'); R(g, 98, 8, 44, 38, '#3a2c38'); R(g, 100, 10, 40, 34, '#0f1230'); cmD(g, 122, 24, 6, '#fff7d0'); R(g, 119, 10, 2, 34, '#3a2c38');
      R(g, 0, 70, w, 14, '#120f18'); R(g, 20, 52, 60, 3, '#4a3320'); R(g, 28, 55, 3, 12, '#4a3320'); R(g, 70, 55, 3, 12, '#4a3320');
      const pu = .35 + .35 * Math.sin(t * 2.6);
      cmBlade(g, 18, 46, 84, 14, 5, (u, v) => v < .25 ? '#ffffff' : u < .3 ? '#dfeaff' : '#bcd4f0');
      cmL(g, 12, 48, 24, 44, '#e0b030', 3);
      cmA(g, pu * .5); cmD(g, 50, 32, 30, '#cfe6ff'); cmA(g, pu); R(g, 48, 33, 2, 2, '#ffffff'); R(g, 62, 26, 1, 1, '#ffffff'); R(g, 36, 40, 1, 1, '#ffffff'); cmA(g, 1);
      cmHt(g, 0, 0, w, h, '#0a0610', 'r'); } },
  ],
  C: [
    { k: 'n', at: .4, x: 8, y: 8, w: 108, s: '母親病倒之前，每晚都會在桌上留一碗熱湯，旁邊壓著一張字條。' },
    { k: 'b', at: 1.6, x: 6, y: 96, w: 100, s: '等你爸回來，你自己交給他。媽媽可不幫你代送。', tx: 78, ty: 140 },
    { k: 'n', at: 3.0, x: 164, y: 96, w: 148, s: '那是他記得的，母親最後一次這樣笑。' },
    { k: 'n', at: 4.0, x: 164, y: 142, w: 148, s: '夜深時，父親的白色長刃偶爾會閃過一絲微光——像是他還守在某處。' },
  ] };

// ---------- 第 B 頁：候車室（放在「車站」之後）----------
const CP_WAIT = {
  P: [
    { x: 4, y: 4, w: 312, h: 84, at: 0, bg(g, w, h) {
      R(g, 0, 0, w, h, '#1a1626'); R(g, 0, 0, w, 52, '#221a30'); for (let x = 0; x < w; x += 26) R(g, x, 0, 1, 52, '#1a1424');
      R(g, 24, 6, 56, 30, '#0f1230'); R(g, 22, 4, 60, 2, '#3a2c38'); R(g, 22, 36, 60, 2, '#3a2c38'); R(g, 51, 6, 2, 30, '#3a2c38'); cmD(g, 40, 18, 4, '#fff7d0');
      R(g, 0, 52, w, 32, '#16111d'); R(g, 0, 52, w, 2, '#2a2438');
      for (let i = 0; i < 3; i++) { R(g, 30 + i * 76, 66, 54, 4, '#4a3320'); R(g, 34 + i * 76, 70, 4, 10, '#3a2614'); R(g, 76 + i * 76, 70, 4, 10, '#3a2614'); }
      cmA(g, .14); cmD(g, 150, 4, 60, '#ffd08a'); cmA(g, 1);
      cmPass(g, 66, 70, 1.5, '#5a4a78', 1); cmPass(g, 142, 70, 1.5, '#4a5a68', -1); cmPass(g, 222, 70, 1.5, '#6a4a4a', -1);
      cmHero(g, 282, 82, 1.4, -1); cmHt(g, 0, 0, w, h, '#0a0610', 'u'); } },
    { x: 4, y: 92, w: 152, h: 84, at: 1.8, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#1c1830'); cmHt(g, 0, 0, w, h, '#2a1f3c', 'r'); R(g, 0, 68, w, 16, '#120f18');
      cmMom(g, 108, 84, 1.9, -1, true); cmGirl(g, 60, 84, 2.1, 1);
      const bob = Math.round(Math.sin(t * 3)); R(g, 70, 56 + bob, 2, 1, '#ffffff'); cmHt(g, 0, 0, w, h, '#0a0610', 'd'); } },
    { x: 160, y: 92, w: 156, h: 84, at: 3.2, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#14102a'); R(g, 0, 60, w, 24, '#2a2438'); R(g, 0, 60, w, 2, '#d1a42b');
      R(g, 96, 8, 54, 52, '#3a3a52'); R(g, 98, 10, 50, 48, '#ffd890'); R(g, 98, 10, 50, 48, '#ffd890');
      cmA(g, .35 + .2 * Math.sin(t * 5)); R(g, 98, 10, 50, 48, '#fff3d8'); cmA(g, 1);
      R(g, 110, 14, 26, 44, '#8a6a30'); cmHero(g, 80 + Math.min(1, t * .5) * 30, 80, 1.9, 1);
      cmBlade(g, 56 + Math.min(1, t * .5) * 30, 34, 74 + Math.min(1, t * .5) * 30, 58, 3, (u, v) => v < .3 ? '#ffffff' : '#bcd4f0');
      cmHt(g, 0, 0, w, h, '#0a0610', 'l'); } },
  ],
  C: [
    { k: 'b', at: .5, x: 6, y: 8, w: 92, s: '我也是被一位穿長大衣的團長找來的。', tx: 66, ty: 50 },
    { k: 'b', at: 1.3, x: 112, y: 8, w: 92, s: '他說……會替我治好家人。', tx: 142, ty: 50 },
    { k: 'b', at: 2.0, x: 214, y: 8, w: 96, s: '我是答應讓孩子重返學校。', tx: 222, ty: 52 },
    { k: 'n', at: 2.8, x: 8, y: 96, w: 140, s: '候車室角落，一個小女孩抱著玩偶，輕聲對母親說——' },
    { k: 'b', at: 4.0, x: 8, y: 138, w: 116, s: '爸爸說，今天一定會來接我。', tx: 60, ty: 148 },
    { k: 'n', at: 4.8, x: 164, y: 96, w: 148, s: '列車進站。他獨自上車，帶著兩把劍。' },
  ] };

(function () {
  CP.splice(1, 0, CP_NOTE);                       // 原第 2 頁（母親病倒）之前
  const st4 = CP.findIndex(p => p.C.some(c => c.s && c.s.indexOf('深夜的車站') >= 0));
  CP.splice(st4 + 1, 0, CP_WAIT);                 // 車站之後、照片之前
  const c = CP[st4].C.find(c => c.s && c.s.indexOf('每個人手上的邀請') >= 0);
  if (c) c.s = '月台上，每個人手裡都捏著同一張邀請。';
})();

// ---------- 過場台詞補強 ----------
(function () {
  const A = CUTS.ch1end.L; // 爆炸之後：魔方的遲疑 + 暗處的觀察者
  A.push({ bg: 'black', s: '——戰鬥中，魔方的動作，曾短暫地遲疑過。' },
    { bg: 'black', s: '它的視線，停在車廂角落那個抱著玩偶的小女孩身上。' },
    { bg: 'black', s: '主角沒有時間去想，為什麼。' },
    { bg: 'black', s: '（黑暗之中，有人遠遠看著這場爆炸。）' },
    { bg: 'black', w: '？？？', s: '魔方失敗了……倒是個意外的倖存者。' },
    { bg: 'black', w: '？？？', s: '這孩子，也許能成為比他父親更完美的「載體」。把他帶回來。' });
  const B = CUTS.ch2wake.L; // 醒來後第一個念頭
  const k = B.findIndex(l => l.s && l.s.indexOf('保溫倉') >= 0);
  B.splice(k + 1, 0, { w: HERO, s: '其他乘客呢……那個小女孩……' });
  const D = CUTS.docdown.L; // 博士倒下前的真相
  const j = D.findIndex(l => l.s && l.s.indexOf('你以為，這樣就結束了') >= 0);
  D.splice(j + 1, 0,
    { w: '博士', s: '你以為「互幫互助團」還在嗎？你父親被我帶走的那天，它就一個人也不剩了。' },
    { w: '博士', s: '領導者？……那是我啊。' },
    { w: '博士', s: '你父親到現在，還以為他們都好好活著呢。' },
    { s: '主角握劍的手，微微發抖。' });
})();

// ---------- 音樂：「rock」——熱血沸騰的決戰搖滾（196 BPM，E 弗里吉安 / A 小調，16 小節循環）
// 1-4 小節：低音 E 的 16 分音符悶音狂奔 + 雙踩　5-8：弗里吉安主題 + 減五度重擊　9-12：加速堆疊（16 分連打小鼓、升調音階）　13-16：安德魯西亞下行副歌（Am-G-F-E）+ 嘶吼主奏
const ROCK_R = [40, 40, 41, 40, 43, 41, 46, 40, 45, 45, 43, 43, 45, 43, 41, 40];   // 每小節和弦根音（MIDI）
const ROCK_L = [                                                                    // 主旋律／主奏（16 步 × 16 小節，0 = 休止）
  [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], [0,0,0,0, 0,0,0,0, 0,0,0,0, 76,0,76,0], [0,0,0,0, 0,0,0,0, 0,0,0,0, 77,0,77,0], [0,0,0,0, 0,0,0,0, 76,77,76,0, 79,77,76,0],
  [76,0,76,77, 0,76,0,0, 79,0,77,76, 0,0,0,0], [77,0,77,79, 0,77,0,0, 81,0,79,77, 0,0,0,0], [82,0,82,0, 81,0,79,0, 77,0,76,0, 74,0,76,0], [76,0,0,0, 0,0,0,0, 83,0,82,0, 81,0,79,77],
  [81,0,81,0, 81,0,83,0, 84,0,84,0, 84,0,86,0], [81,0,81,0, 81,0,83,0, 84,0,86,0, 88,0,86,0], [79,79,79,0, 79,79,81,0, 83,83,83,0, 83,83,84,0], [86,0,86,0, 86,0,86,0, 88,88,88,88, 0,0,0,0],
  [88,0,0,0, 0,0,0,0, 86,0,84,0, 86,0,88,0], [91,0,0,0, 0,0,0,0, 88,0,86,0, 88,0,91,0], [89,0,0,0, 0,0,0,0, 88,0,86,0, 84,0,86,0], [88,0,0,0, 86,0,84,0, 83,0,81,0, 79,0,76,0]];
SG.rock = { bpm: 196, r: [57, 53, 55, 52], q: [0, 1, 1, 1], d: 2, L: null };
let DIST = null;
function distNode() {                                             // 重度破音：把鋸齒波推到極限，吉他才夠兇
  if (!DIST) { DIST = AC.createWaveShaper(); const n = 2048, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(x * 6) * .8; }
    DIST.curve = c; DIST.oversample = '4x'; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2800; lp.Q.value = .5; const g = AC.createGain(); g.gain.value = .5; const hp = AC.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 70; DIST.connect(hp); hp.connect(lp); lp.connect(g); g.connect(MUSG || MG); }
  return DIST;
}
function gtr(f, t0, d, v) {                                       // 電吉他：三支微微走音的鋸齒波 → 重破音
  for (const dt of [-9, 0, 9]) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
    g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g); g.connect(distNode()); o.start(t0); o.stop(t0 + d + .03); }
}
function lead(f, t0, d, v) {                                      // 主奏吉他：兩支微走音鋸齒波、淺顫音（延後出現）、尾端漸弱——放在中音域，不尖
  const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t0); lg.gain.linearRampToValueAtTime(f * .004, t0 + d * .7); l.connect(lg);
  for (const dt of [-6, 6]) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; lg.connect(o.frequency);
    g.gain.setValueAtTime(v * .6, t0); g.gain.setValueAtTime(v * .6, t0 + d * .6); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g); g.connect(distNode()); o.start(t0); o.stop(t0 + d + .03); }
  l.start(t0); l.stop(t0 + d + .03);
}
function rockStep(s2, t0) {
  const bar = Math.floor(s2 / 16) % 16, k = s2 % 16, r = ROCK_R[bar], sd = 60 / 196 / 4;
  const verse = bar < 8, build = bar >= 8 && bar < 12, ch = bar >= 12, last = bar === 15, bld = bar === 11;
  const pw = [mf(r), mf(r + 7), mf(r + 12)];
  // ── 吉他：低音悶音 16 分音符狂奔（重音在拍頭），副歌改為持續大和弦 ──
  if (verse || build) {
    const f = mf(r + (build ? 12 : 0));
    if (k % 4 === 0) pw.forEach(x => gtr(x, t0, sd * 1.7, .055)); else gtr(f, t0, sd * .85, .05);
    if (verse && (k === 6 || k === 14)) pw.forEach(x => gtr(x, t0, sd * 1.4, .04));          // 反拍高音重擊
  } else {
    if (k === 0 || k === 8) pw.forEach(x => gtr(x, t0, sd * 7.6, .05));                              // 副歌：兩拍一次的巨大和弦
    if (k % 4 === 0 && k !== 0 && k !== 8) pw.forEach(x => gtr(x, t0, sd * 3.5, .04));
    if (k % 2 === 1) gtr(mf(r), t0, sd * .8, .035);                                                  // 底下仍持續悶音推進
  }
  // ── 貝斯：16 分音符推進（副歌 8 分） ──
  if (verse || build || k % 2 === 0) { tone(mf(r - 12), t0, sd * 1.5, 'sawtooth', .07); tone(mf(r - 12), t0, sd * 1.7, 'triangle', .26); }
  // ── 大鼓：雙踩 ──
  const kick = verse ? [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15] : build ? [...Array(16).keys()] : last ? [0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15] : [0, 2, 3, 4, 6, 8, 10, 11, 12, 14];
  if (kick.includes(k)) tone(135, t0, .1, 'sine', .62, 36);
  if (k % 4 === 0) tone(80, t0, .05, 'square', .06);                                                 // 大鼓點擊感
  // ── 小鼓：正拍、副歌更重；堆疊段和結尾填鼓 ──
  if (k === 4 || k === 12) { nz(t0, .16, .38, 1200); tone(190, t0, .1, 'triangle', .24, 120); }
  if (bld && k >= 8) { nz(t0, .07, .16 + (k - 8) * .03, 1500); }
  if (last && k >= 8) { nz(t0, .1, .2 + (k - 8) * .03, 1300); tone(120 - (k - 8) * 6, t0, .12, 'sine', .3, 60); }
  if (build && !bld && k % 2 === 0 && k !== 4 && k !== 12) nz(t0, .06, .1, 1800);
  // ── 鈸：每段開頭炸鈸、副歌每拍 ──
  if (k === 0 && bar % 4 === 0) { nz(t0, 1.1, .26, 3000); }
  if (ch && (k === 8 || k === 4 || k === 12)) nz(t0, .35, .13, 4200);
  if (!ch && k % 2 === 0) nz(t0, .035, .05, 7500);
  // ── 升調氣流：堆疊段結尾與每輪結尾（噪音，不用尖銳的音高）──
  if ((bld || last) && k % 2 === 0) nz(t0, sd * 2, .03 + k * .006, 600 + k * 260);
  // ── 主旋律 / 主奏 ──
  const ln = ROCK_L[bar][k];
  if (ln) { const long = (ch && k % 8 === 0) ? 7 : (k % 4 === 0 ? 3.3 : 1.8); lead(mf(ln - 12), t0, sd * long, ch ? .09 : .065); if (ch && k % 8 === 0) lead(mf(ln - 24), t0, sd * 7, .05); }
}

// =====================================================================
//  第三章 第三部分：父親（異形）全面強化 + 天空平台決戰 + 異化進化戰（共三個階段，每個轉折點前都是一場硬仗）
//  tier 1 = 實驗室裡的父親（第 1、2 階段）  tier 2 = 被炸上天空後的巨大化父親  tier 3 = 博士鑽進口中後的最終形態
// =====================================================================
const BOSS_HP = 4600, T2_HP = 4600, T3_HP = 8600;                 // 各階段血量（想調難度改這裡）
const CNUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一'];
const BDM = [0, 1.15, 1.35, 1.5];                                  // 各階段傷害倍率
const reachOf = bo => Math.min(88, 44 * bo.sc + 8);               // 爪擊 / 橫掃的距離

function z3BossMake() {                                           // 父親從手術台上坐起來（過場用）
  const bo = { kind: 'father', lab: '父親', tier: 1, x: RUN.lx + 144, z: 108, y: 108, w: 34, hp: BOSS_HP, mhp: BOSS_HP, ch: 0, fl: 0, at: null, phase: 1, form: 'father', s: 'rise', sT: 0, face: -1, n: 0, ts: 1.1, cd: 1.2, vul: 0, sc: 1, t0: t, fy: 0, last: '', mk: [], sp: [], rn: [], ey: [], cn: 0, cc: 0, dbl: 0, b1: false, b2: false, b3: false };
  B = bo; Z3.boss = bo; Z3.father = false; Z3.brings = []; Z3.pools = []; En = []; Z3.q = []; Z3.lz = [];
}
function z3BossStart() { Z3.mus = 'father'; const bo = Z3.boss; bo.s = 'idle'; bo.sT = 0; bo.cd = 1.1; bo.face = P.x < bo.x ? -1 : 1; st = 'z3'; FD = .6; BN = '父親'; bannerT = 1.6; sfx('boom'); sh = 5; }
function z3Sky(on) { Z3.sky = on; Z3.father = false; sh = 6; Z3.flash = 1; }
function z3Cd(bo) { return ([0, bo.phase === 2 ? .5 : .85, .42, .32][bo.tier]) * random(.8, 1.2); }
function z3Thunder() { Z3.th = Math.min(10, Z3.th + 1); Z3.flash = 1; sh = Math.max(sh, 6); sfx('boom'); Z3.bolt = { x: RUN.lx + random(30, W - 30), t: .35 }; }
function z3Hp(bo, d) { hitPlayer(Math.round(d * BDM[bo.tier])); }

// ---------- 轉階段：第 2 階段（天空巨大化）／第 3 階段（異化進化） ----------
function z3Tier2() {                                              // 天空平台上的決戰開始
  const bo = Z3.boss; z3Sky(1); Z3.expT = undefined;
  Object.assign(bo, { tier: 2, lab: '父親・巨大化', hp: T2_HP, mhp: T2_HP, phase: 3, ts: 1.5, s: 'idle', sT: 0, cd: 1.3, sc: 1.7, vul: 0, fy: 0, sp: [], mk: [], rn: [], ey: [], cn: 0, cc: 0, dbl: 0, endd: false, x: RUN.lx + 190, z: 122 });
  Z3.brings = []; Z3.pools = []; Z3.lz = []; Z3.q = []; En = []; proj = []; Z3.mus = 'ascend'; Z3.th = Math.max(1, Z3.th); Z3.thT = 0; Z3.clash = null;
  P.hp = Math.min(P.mhp, P.hp + P.mhp * .6); P.def = P.dmax; P.en = P.men; P.inv = 1.5; P.x = RUN.lx + 60; P.z = 122; P.sw = -1; P.cast = -1;
  st = 'z3'; FD = .6; TEAR = .6; BN = '天空平台・決戰'; bannerT = 2; sfx('boom');
}
function z3Tier3() {                                              // 涅槃重生後：金色鳳凰 vs 異化進化的父親
  const bo = Z3.boss; z3Sky(1); Z3.flash = 0;
  Object.assign(bo, { tier: 3, lab: '父親・異化', hp: T3_HP, mhp: T3_HP, phase: 4, ts: 1.6, s: 'idle', sT: 0, cd: 1.1, sc: 1.7, vul: 0, fy: 0, sp: [], mk: [], rn: [], ey: [], cn: 0, cc: 0, dbl: 0, clashed: false, x: RUN.lx + 190, z: 122 });
  if (!P.gold) { P.gold = 1; P.weaponPct = (P.weaponPct || 0) + .5; P.er += 4; P.ls = (P.ls || 0) + 2; P.cc = Math.max(10, Math.ceil(P.cc * .5)); }
  Z3.brings = []; Z3.pools = []; Z3.lz = []; Z3.q = []; En = []; proj = []; Z3.mus = 'storm'; Z3.storm = 1; Z3.clash = null;
  P.hp = P.mhp; P.def = P.dmax; P.en = P.men; P.inv = 2; P.x = RUN.lx + 60; P.z = 122; P.sw = -1; P.cast = -1;
  st = 'z3'; FD = .5; TEAR = .6; BN = '金色鳳凰・涅槃'; bannerT = 2.2; sfx('boom'); sh = 6;
}

// ---------- Boss：每幀更新 ----------
function z3BossUpdate(dt) {
  const bo = Z3.boss; if (!bo || bo.s === 'rise' || bo.s === 'end' || Z3.clash) return;
  const ts = bo.ts, tr = bo.tier, p2 = bo.phase >= 2;
  bo.fl = Math.max(0, bo.fl - dt); bo.vul = Math.max(0, bo.vul - dt); bo.sT += dt * (bo.s === 'idle' ? 1 : ts); bo.y = bo.z; bo.w = 34 * bo.sc;
  if (bo.burn > 0) { bo.burn -= dt; bo.burnTick = (bo.burnTick || 0) + dt; if (bo.burnTick >= .5) { bo.burnTick = 0; bo.hp -= P.burnDmg; pops.push({ x: bo.x, y: bo.z - 40, t: 0, s: '灼燒 ' + P.burnDmg, c: '#ff9a1f' }); } }
  for (let i = Z3.brings.length - 1; i >= 0; i--) { const r = Z3.brings[i]; r.t += dt; if (r.t < 0) continue; const rad = 10 + r.t * 130;
    if (!r.hit && Math.abs(Math.hypot(P.x - r.x, (P.z - r.z) * 3) - rad) < 7 && P.y > GY - 8 && P.inv <= 0) { r.hit = true; z3Hp(bo, 12); }
    if (r.t > .65) Z3.brings.splice(i, 1); }
  for (let i = Z3.pools.length - 1; i >= 0; i--) { const p = Z3.pools[i]; p.t -= dt; p.tk -= dt;
    if (p.tk <= 0) { p.tk = .6; if (Math.abs(P.x - p.x) < 15 && Math.abs(P.z - p.z) < 7 && P.y >= GY - 2 && P.inv <= 0) z3Hp(bo, 5); }
    if (p.t <= 0) Z3.pools.splice(i, 1); }
  if (bo.s !== 'charge' && Math.abs(P.x - bo.x) < 16 * bo.sc && Math.abs(P.z - bo.z) < 7) { P.x = constrain(P.x + (P.x >= bo.x ? 1 : -1) * 70 * dt, pLo(), pHi()); }
  if (Z3.sky && tr >= 2) { Z3.thT += dt; if (Z3.thT > 24) { Z3.thT = 0; z3Thunder(); } }
  if (Z3.bolt) { Z3.bolt.t -= dt; if (Z3.bolt.t <= 0) Z3.bolt = null; }
  // —— 台詞與階段轉換 ——
  if (tr === 1) {
    if (!bo.b1 && bo.hp <= bo.mhp * .8) { bo.b1 = true; BN = '父親：不要……手下留情……'; bannerT = 2.2; }
    if (bo.phase === 1 && bo.hp <= bo.mhp * .52 && bo.s !== 'trans') { bo.s = 'trans'; bo.sT = 0; bo.vul = 0; BN = '父親：……快……趁我還認得你……'; bannerT = 2.8; sh = 8; sfx('boom'); bo.sp = []; bo.mk = []; }
    if (bo.phase === 2 && !bo.b2 && bo.hp <= bo.mhp * .3) { bo.b2 = true; BN = '父親：……快一點……我快撐不住了……'; bannerT = 2.6; bo.ts = 1.62; }
    if (bo.phase === 2 && bo.hp <= bo.mhp * .06) { bo.hp = 1; bo.s = 'end'; bo.sT = 0; bo.fy = 0; Z3.brings = []; cutStart('ch3d'); return; }
  } else if (tr === 2) {
    if (!bo.b1 && bo.hp <= bo.mhp * .7) { bo.b1 = true; BN = '父親：……別停下……'; bannerT = 1.8; }
    if (bo.hp <= bo.mhp * .35) { bo.hp = 1; bo.s = 'end'; bo.sT = 0; bo.fy = 0; Z3.brings = []; Z3.lz = []; En = []; bo.rn = []; bo.ey = []; cutStart('ch3f'); return; }
  } else if (tr === 3) {
    if (!bo.b1 && bo.hp <= bo.mhp * .8) { bo.b1 = true; BN = '博士：就憑你？'; bannerT = 1.6; }
    if (!bo.b2 && bo.hp <= bo.mhp * .7) { bo.b2 = true; bo.ts = 1.75; }
    if (!bo.clashed && bo.hp <= bo.mhp * .55) { bo.clashed = true; bo.hp = bo.mhp * .55; bo.s = 'end'; bo.sT = 0; bo.fy = 0; Z3.brings = []; Z3.lz = []; En = []; bo.rn = []; bo.ey = []; cutStart('ch3i'); return; }
  }
  bo.hp = Math.max(1, bo.hp);                                     // 父親打不死：每個轉折點由劇情接手
  const cdz = () => { bo.s = 'idle'; bo.cd = z3Cd(bo); };
  switch (bo.s) {
    case 'idle': {
      bo.face = P.x < bo.x ? -1 : 1; const mx = (P.x - bo.face * 34 * Math.min(1.3, bo.sc)) - bo.x, mz = P.z - bo.z;
      if (Math.abs(mx) > 3) bo.x += Math.sign(mx) * Math.min(Math.abs(mx), 32 * ts * dt); if (Math.abs(mz) > 2) bo.z += Math.sign(mz) * Math.min(Math.abs(mz), 24 * ts * dt);
      bo.x = constrain(bo.x, pLo() + 10, pHi() - 10); bo.z = constrain(bo.z, tr > 1 ? 116 : Z3.zmin, Z3.zmax); bo.cd -= dt * ts; if (bo.cd <= 0) z3BossPick(); break; }
    case 'claw': { const Wc = (p2 || tr > 1 ? .56 : .78) * (bo.cc ? .55 : 1); bo.wc = Wc; if (bo.sT < Wc * .6) bo.face = P.x < bo.x ? -1 : 1;
      if (bo.sT >= Wc && !bo.hit) { bo.hit = true; sh = 4; sfx('boom'); const f = bo.face, rc = reachOf(bo);
        if ((P.x - bo.x) * f > -4 && (P.x - bo.x) * f < rc && Math.abs(P.z - bo.z) < 14 + 4 * bo.sc && P.y > GY - 16 && P.inv <= 0) { z3Hp(bo, 22); P.x = constrain(P.x + f * 12, pLo(), pHi()); }
        burst(bo.x + f * rc * .7, bo.z - 14, 18, ['#ffffff', '#e8e0d0', '#ff6a7a'], 70); }
      if (bo.sT >= Wc + (bo.cn > 0 ? .2 : .5)) { if (bo.cn > 0) { bo.cn--; bo.cc = 1; bo.sT = 0; bo.hit = false; bo.face = P.x < bo.x ? -1 : 1; bo.x = constrain(bo.x + bo.face * 14, pLo() + 10, pHi() - 10); sfx('tele'); } else { bo.cc = 0; cdz(); } } break; }
    case 'charge': { const Wc = bo.cw || 1.0;
      if (bo.n === 0) { bo.face = bo.cdir; bo.z += Math.sign(bo.lane - bo.z) * Math.min(Math.abs(bo.lane - bo.z), 110 * dt); if (bo.sT >= Wc) { bo.n = 1; sfx('boom'); sh = 3; } }
      else { bo.x += bo.cdir * 290 * dt;
        if (!bo.hit && Math.abs(P.x - bo.x) < 20 * Math.min(1.4, bo.sc) && Math.abs(P.z - bo.lane) < 10 + 2 * bo.sc && P.y > GY - 14 && P.inv <= 0) { bo.hit = true; z3Hp(bo, 28); P.x = constrain(P.x + bo.cdir * 18, pLo(), pHi()); }
        if (bo.x < pLo() + 10 || bo.x > pHi() - 10) { bo.x = constrain(bo.x, pLo() + 10, pHi() - 10); sh = 7; sfx('boom'); burst(bo.x, bo.z - 20, 30, ['#aaaaaa', '#ffffff', '#ff6a7a'], 90);
          if (bo.dbl > 0) { bo.dbl--; bo.cdir *= -1; bo.lane = P.z; bo.n = 0; bo.sT = 0; bo.hit = false; bo.cw = .42; bo.face = bo.cdir; }
          else { bo.s = 'stagger'; bo.sT = 0; bo.vul = tr === 1 ? 1.3 : 1.0; } } }
      break; }
    case 'stagger': if (bo.sT >= (tr === 1 ? 1.2 : .9)) { bo.s = 'idle'; bo.cd = .35; } break;
    case 'slam': {
      if (bo.n === 0) { if (bo.sT >= .4 && !bo.tg) bo.tg = { x: P.x, z: P.z }; if (bo.sT >= .82) { bo.n = 1; bo.sT = 0; sfx('tele'); } }
      else if (bo.n === 1) { const u = Math.min(1, bo.sT / .42), tg = bo.tg || { x: P.x, z: P.z }; bo.fy = Math.sin(u * Math.PI) * 60; bo.x += (tg.x - bo.x) * Math.min(1, dt * 8); bo.z += (tg.z - bo.z) * Math.min(1, dt * 8);
        if (u >= 1) { bo.n = 2; bo.sT = 0; bo.fy = 0; bo.x = tg.x; bo.z = tg.z; z3SlamLand(bo); } }
      else if (bo.sT >= (tr === 1 ? .9 : .7)) cdz(); break; }
    case 'sweep': {                                               // 橫掃：整條縱深都在攻擊範圍內，必須跳起來（或閃避）
      const Wc = .95; if (bo.sT < Wc * .6) bo.face = P.x < bo.x ? -1 : 1;
      if (bo.sT >= Wc && !bo.hit) { bo.hit = true; sh = 6; sfx('boom'); const f = bo.face, rc = reachOf(bo) + 14;
        if ((P.x - bo.x) * f > 6 && (P.x - bo.x) * f < rc + 30 && P.y > GY - 12 && P.inv <= 0) { z3Hp(bo, 26); P.x = constrain(P.x + f * 16, pLo(), pHi()); }
        for (let i = 0; i < 6; i++) burst(bo.x + f * (rc * .4 + i * 10), Z3.zmin + i * 8, 10, ['#ffffff', '#ff6a7a'], 60); }
      if (bo.sT >= Wc + .55) cdz(); break; }
    case 'rain': {
      for (const m of bo.rn) { m.t -= dt * ts; if (m.t <= 0 && !m.done) { m.done = true; sfx('boom'); sh = Math.max(sh, 4); burst(m.x, m.z - 4, 22, ['#ff3a4a', '#ffd0d0', '#ffffff'], 80); Z3.rings.push({ x: m.x, z: m.z, t: 0 });
        if ((Math.abs(P.x - m.x) / 15) ** 2 + (Math.abs(P.z - m.z) / 7) ** 2 < 1 && P.y > GY - 8 && P.inv <= 0) z3Hp(bo, 15); } }
      if (bo.sT >= 2.4) { bo.rn = []; cdz(); } break; }
    case 'beam': {
      const Wc = .9; if (bo.sT < Wc) { bo.lane = bo.lane === undefined || bo.sT < .5 ? P.z : bo.lane; bo.face = P.x < bo.x ? -1 : 1; }
      else { bo.bt = (bo.bt || 0) + dt * ts; if (bo.bt >= .14) { bo.bt = 0; const f = bo.face;
        if ((P.x - bo.x) * f > 6 && Math.abs(P.z - bo.lane) < 8 && P.y > GY - 12 && P.inv <= 0) { z3Hp(bo, 9); P.x = constrain(P.x + f * 3, pLo(), pHi()); } } sh = Math.max(sh, 1.6); }
      if (bo.sT >= Wc + 1.0) cdz(); break; }
    case 'eye': {                                                 // 博士的綠色魔眼：三條縱深車道依序被貫穿
      for (const e of bo.ey) { e.t -= dt * ts; if (e.t <= 0 && !e.fired) { e.fired = true; e.life = .32; sfx('boom'); sh = Math.max(sh, 4);
        if (Math.abs(P.z - e.z) < 6 && P.y > GY - 12 && P.inv <= 0) z3Hp(bo, 18); } if (e.fired) e.life -= dt; }
      if (bo.sT >= 2.6) { bo.ey = []; cdz(); } break; }
    case 'summon': if (bo.sT >= 1.0) cdz(); break;
    case 'wave': if (bo.sT >= 1.9) cdz(); break;
    case 'spikes': {
      for (const s of bo.sp) { s.t -= dt * ts; if (s.t <= 0) { s.u += dt * 4; if (!s.hit && s.u > .3) { s.hit = true; sfx('hit'); burst(s.x, s.z - 4, 8, ['#e8e0d0', '#7b5e72'], 50); if (Math.abs(P.x - s.x) < 9 && Math.abs(P.z - s.z) < 6 && P.y > GY - 12 && P.inv <= 0) z3Hp(bo, 18); } } }
      if (bo.sT >= 2.8) { bo.sp = []; cdz(); } break; }
    case 'orbs': {
      if (bo.sT >= .5) for (const m of bo.mk) { m.t -= dt * ts; if (m.t <= 0 && !m.done) { m.done = true; z3OrbLand(m); } }
      if (bo.sT >= 2.4) { bo.mk = []; cdz(); } break; }
    case 'trans': bo.sc = 1 + .25 * Math.min(1, bo.sT / 1.8);
      if (bo.sT > 2.2) { bo.phase = 2; bo.ts = 1.45; bo.s = 'idle'; bo.cd = .7; bo.sc = 1.25; B.at = { k: 4 }; BN = '第二階段'; bannerT = 1.4; Z3.flash = 1; P.hp = Math.min(P.mhp, P.hp + P.mhp * .25); pops.push({ x: P.x, y: P.z - 30, t: 0, s: '+' + Math.round(P.mhp * .25), c: '#9fffb0' }); } break;
  }
}
function z3BossPick() {
  const bo = Z3.boss, tr = bo.tier, p2 = bo.phase >= 2, dx = Math.abs(P.x - bo.x), ops = [];
  if (dx < 90) ops.push('claw', 'claw', 'combo'); if (dx > 36) ops.push('charge', 'slam'); ops.push('slam', 'sweep');
  if (p2) ops.push('spikes', 'orbs', 'combo', 'charge');
  if (tr >= 2) ops.push('rain', 'beam', 'summon');
  if (tr === 3) ops.push('wave', 'wave', 'eye', 'eye');
  let k = random(ops); if (k === bo.last) k = random(ops); bo.last = k; bo.sT = 0; bo.n = 0; bo.hit = false; bo.tg = null; bo.face = P.x < bo.x ? -1 : 1; sfx('tele'); bo.cn = 0; bo.cc = 0;
  if (k === 'combo') { bo.s = 'claw'; bo.cn = tr > 1 || p2 ? 2 : 1; return; }
  bo.s = k;
  if (k === 'charge') { bo.lane = P.z; bo.cdir = P.x > bo.x ? 1 : -1; bo.cw = p2 || tr > 1 ? .8 : 1.0; bo.dbl = tr > 1 ? 1 : (p2 ? 1 : 0); }
  if (k === 'spikes') { bo.sp = []; const n = tr > 1 ? 8 : p2 ? 6 : 4; for (let i = 0; i < n; i++) bo.sp.push({ x: constrain(P.x + (i ? random(-54, 54) : 0), pLo() + 8, pHi() - 8), z: constrain(P.z + (i ? random(-18, 18) : 0), Z3.zmin + 2, Z3.zmax - 2), t: .95 + i * .15, u: 0, hit: false }); }
  if (k === 'orbs') { bo.mk = []; const n = tr > 1 ? 5 : 3; for (let i = 0; i < n; i++) { const t0 = .9 + i * .28; bo.mk.push({ x: constrain(P.x + random(-38, 38), pLo() + 10, pHi() - 10), z: constrain(P.z + random(-14, 14), Z3.zmin + 2, Z3.zmax - 2), t: t0, t0, done: false }); } }
  if (k === 'rain') { bo.rn = []; const n = tr === 3 ? 9 : 7; for (let i = 0; i < n; i++) { const t0 = .85 + i * .2; bo.rn.push({ x: constrain(P.x + (i % 3 ? random(-60, 60) : random(-8, 8)), pLo() + 8, pHi() - 8), z: constrain(P.z + random(-22, 22), Z3.zmin + 2, Z3.zmax - 2), t: t0, t0, done: false }); } }
  if (k === 'beam') { bo.lane = P.z; bo.bt = 0; }
  if (k === 'eye') { bo.ey = []; for (let i = 0; i < 3; i++) bo.ey.push({ z: constrain(i === 0 ? P.z : random(Z3.zmin + 4, Z3.zmax - 4), Z3.zmin + 3, Z3.zmax - 3), t: .8 + i * .55, fired: false, life: 0 }); }
  if (k === 'summon') { const n = tr === 3 ? 3 : 2; if (En.length < 4) for (let i = 0; i < n; i++) { const [x, z] = z3Landing(); Z3.lz.push({ x, z, t: .95 + i * .2, life: .5, tp: i === 0 && tr === 3 ? 'g' : 's', gen: 0 }); } sfx('tele'); }
  if (k === 'wave') { for (let i = 0; i < 3; i++) Z3.brings.push({ x: bo.x, z: bo.z, t: -.32 * i, hit: false }); }
}
function z3SlamLand(bo) {                                         // 砸地：落點範圍傷害 + 向外擴散的衝擊環（要跳起來躲）
  sh = 9; sfx('boom'); burst(bo.x, bo.z - 4, 40, ['#aaaaaa', '#ffffff', '#ff6a7a'], 90); bo.vul = bo.tier === 1 ? 1.0 : .7;
  if ((Math.abs(P.x - bo.x) / (24 + 8 * bo.sc)) ** 2 + (Math.abs(P.z - bo.z) / 13) ** 2 < 1 && P.y > GY - 8 && P.inv <= 0) { z3Hp(bo, 26); P.x = constrain(P.x + (P.x >= bo.x ? 1 : -1) * 12, pLo(), pHi()); }
  Z3.brings.push({ x: bo.x, z: bo.z, t: 0, hit: false }); if (bo.tier > 1 || bo.phase === 2) Z3.brings.push({ x: bo.x, z: bo.z, t: -.3, hit: false });
}
function z3OrbLand(m) {
  sfx('boom'); burst(m.x, m.z - 3, 22, ['#46ff9a', '#d8ffd0', '#7b5e72'], 70); Z3.pools.push({ x: m.x, z: m.z, t: 3.6, tk: .3 });
  if ((Math.abs(P.x - m.x) / 14) ** 2 + (Math.abs(P.z - m.z) / 7) ** 2 < 1 && P.y > GY - 8 && P.inv <= 0) z3Hp(Z3.boss, 14);
}

// ---------- Boss：地面預警 / 立體物件 / 姿勢 / 繪製 ----------
function z3BossFloor() {                                          // 畫在角色底下的預警
  const bo = Z3.boss; if (!bo || bo.s === 'rise') return; const a = drawingContext, pu = .5 + .5 * Math.sin(t * 26);
  for (const p of Z3.pools) { a.globalAlpha = Math.min(.5, p.t * .4); fill('#46ff9a'); ellipse(p.x, p.z, 30, 8); a.globalAlpha = Math.min(.6, p.t * .5); R(null, p.x - 6 + ((t * 9) % 12), p.z - 1 - ((t * 7) % 3), 2, 2, '#d8ffd0'); }
  a.globalAlpha = 1;
  if (bo.s === 'claw' && !bo.hit) { const k = Math.min(1, bo.sT / (bo.wc || .6)), rc = reachOf(bo), x0 = bo.face > 0 ? bo.x : bo.x - rc, hz = 13 + 4 * bo.sc; a.globalAlpha = .16 + .24 * k * pu + .08; fill('#ff3a4a'); rect(x0, bo.z - hz, rc, hz * 2); a.globalAlpha = 1; }
  if (bo.s === 'charge' && bo.n === 0) { const x0 = pLo(), w = pHi() - pLo(); a.globalAlpha = .16 + .22 * pu; fill('#ff3a4a'); rect(x0, bo.lane - 9, w, 18); a.globalAlpha = .6; for (let i = 0; i < 12; i++) { const cx = x0 + ((i + (t * 4) % 1) / 12) * w; R(null, bo.cdir > 0 ? cx : x0 + w - (cx - x0), bo.lane - 1, 4, 2, '#ffd0d0'); } a.globalAlpha = 1; }
  if (bo.s === 'sweep' && !bo.hit) { const rc = reachOf(bo) + 14, x0 = bo.face > 0 ? bo.x + 6 : bo.x - 6 - rc - 30; a.globalAlpha = .12 + .26 * Math.min(1, bo.sT / .95) * pu + .06; fill('#ff3a4a'); rect(x0, Z3.zmin - 2, rc + 30, Z3.zmax - Z3.zmin + 4); a.globalAlpha = .8; fill('#ffd0d0'); R(null, x0, Z3.zmin - 2, 1, Z3.zmax - Z3.zmin + 4, '#ffd0d0'); R(null, x0 + rc + 30, Z3.zmin - 2, 1, Z3.zmax - Z3.zmin + 4, '#ffd0d0'); a.globalAlpha = 1; }
  if (bo.s === 'slam' && bo.n < 2) { const tg = bo.tg || { x: P.x, z: P.z }, locked = !!bo.tg; a.globalAlpha = locked ? .3 + .3 * pu : .18; fill('#ff3a4a'); ellipse(tg.x, tg.z, 56 + 14 * bo.sc, 14); a.globalAlpha = locked ? .9 : .4; noFill(); stroke('#ffd0d0'); strokeWeight(.8); ellipse(tg.x, tg.z, 56 + 14 * bo.sc, 14); noStroke(); a.globalAlpha = 1; }
  for (const r of Z3.brings) { if (r.t < 0) continue; const rad = 10 + r.t * 130; a.globalAlpha = Math.max(0, 1 - r.t / .65) * .8; noFill(); stroke('#ff8a8a'); strokeWeight(1.4); ellipse(r.x, r.z, rad * 2, rad * 2 / 3); noStroke(); a.globalAlpha = 1; }
  if (bo.s === 'spikes') for (const s of bo.sp) if (s.t > 0) { a.globalAlpha = .35 + .35 * pu; fill('#ff3a4a'); ellipse(s.x, s.z, 18, 5); a.globalAlpha = .9; fill('#ffd0d0'); ellipse(s.x, s.z, 4, 1.5); a.globalAlpha = 1; }
  if (bo.s === 'orbs') for (const m of bo.mk) if (!m.done) { a.globalAlpha = .3 + .3 * pu; fill('#46ff9a'); ellipse(m.x, m.z, 28, 8); a.globalAlpha = 1; }
  if (bo.s === 'rain') for (const m of bo.rn) if (!m.done) { const k = 1 - m.t / m.t0; a.globalAlpha = .25 + .35 * pu; fill('#ff3a4a'); ellipse(m.x, m.z, 30 - 6 * k, 8 - 1.5 * k); a.globalAlpha = .9; noFill(); stroke('#ffd0d0'); strokeWeight(.7); ellipse(m.x, m.z, 30 * (1 - k * .6), 8 * (1 - k * .6)); noStroke(); a.globalAlpha = 1; }
  if (bo.s === 'beam' && bo.sT < .9) { const x0 = bo.face > 0 ? bo.x : pLo(), w = bo.face > 0 ? pHi() - bo.x : bo.x - pLo(); a.globalAlpha = .14 + .24 * pu; fill('#ff3a4a'); rect(x0, bo.lane - 7, w, 14); a.globalAlpha = 1; }
  if (bo.s === 'eye') for (const e of bo.ey) if (!e.fired) { a.globalAlpha = .16 + .3 * pu; fill('#46ff9a'); rect(pLo(), e.z - 6, pHi() - pLo(), 12); a.globalAlpha = 1; }
}
function z3BossItems(items) {
  const bo = Z3.boss; if (!bo) return; items.push({ z: bo.z, d: () => z3BossDraw() });
  if (bo.s === 'spikes') for (const s of bo.sp) if (s.t <= 0) items.push({ z: s.z, d: () => { const h = Math.min(1, s.u) * 22, a = drawingContext; a.globalAlpha = Math.max(0, 1 - Math.max(0, s.u - 1)); fill('#2a1a24'); triangle(s.x - 5, s.z, s.x + 5, s.z, s.x, s.z - h); fill('#e8e0d0'); triangle(s.x - 3, s.z, s.x + 2, s.z, s.x - 1, s.z - h * .9); a.globalAlpha = 1; } });
  if (bo.s === 'orbs') for (const m of bo.mk) if (!m.done && bo.sT >= .5) items.push({ z: m.z + 8, d: () => { const u = constrain(1 - m.t / m.t0, 0, 1), x = bo.x + (m.x - bo.x) * u, z = bo.z + (m.z - bo.z) * u, y = z - 30 * (1 - u) - Math.sin(u * Math.PI) * 36; lightBloom(x, y, 10, .5, '150,255,200', '70,255,150'); fill('#46ff9a'); ellipse(x, y, 7, 7); fill('#d8ffd0'); ellipse(x - 1, y - 1, 3, 3); } });
  if (bo.s === 'rain') for (const m of bo.rn) if (!m.done) items.push({ z: m.z + 6, d: () => { const u = constrain(1 - m.t / m.t0, 0, 1), y = m.z - 130 * (1 - u * u); lightBloom(m.x, y, 14, .55, '255,200,200', '255,50,70'); fill('#ff3a4a'); ellipse(m.x, y, 7, 9); fill('#ffe0e0'); ellipse(m.x, y + 1, 3, 4); R(null, m.x - 1, y - 16, 2, 14, 'rgba(255,90,100,.5)'); } });
  if (bo.s === 'beam' && bo.sT >= .9 && bo.sT < 1.95) items.push({ z: bo.lane + 1, d: () => { const f = bo.face, x0 = bo.x + f * 26 * bo.sc * .6, x1 = f > 0 ? pHi() + 20 : pLo() - 20, y = bo.lane - 12, c = drawingContext, k = Math.min(1, (bo.sT - .9) * 6) * Math.min(1, (1.95 - bo.sT) * 6);
    c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (const [w, col, al] of [[11, 'rgba(255,40,70,', .35], [6, 'rgba(255,120,140,', .6], [2.4, 'rgba(255,240,240,', .95]]) { c.strokeStyle = col + al * k + ')'; c.lineWidth = w * (1 + .1 * Math.sin(t * 40)); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); } c.restore(); lightBloom(x0, y, 16, .7 * k, '255,230,230', '255,60,80'); } });
  if (bo.s === 'eye') for (const e of bo.ey) if (e.fired && e.life > 0) items.push({ z: e.z + 1, d: () => { const c = drawingContext, k = e.life / .32, hx = bo.x + bo.face * 14 * bo.sc, hy = bo.z - 46 * bo.sc; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (const [w, col] of [[8, 'rgba(70,255,150,.35)'], [3.4, 'rgba(190,255,220,.9)']]) { c.strokeStyle = col; c.globalAlpha = k; c.lineWidth = w; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + (bo.face > 0 ? 1 : -1) * 6, e.z - 10); c.lineTo(bo.face > 0 ? pHi() + 20 : pLo() - 20, e.z - 10); c.stroke(); } c.restore(); } });
}
function z3BossPose(bo) {
  switch (bo.s) {
    case 'claw': return bo.sT < (bo.wc || .6) ? 'wind' : 'swing';
    case 'charge': return bo.n === 0 ? 'crouch' : 'charge';
    case 'slam': return bo.n === 0 ? 'crouch' : bo.n === 1 ? 'leap' : 'slam';
    case 'sweep': return bo.sT < .95 ? 'wind' : 'swing';
    case 'stagger': case 'end': return 'stagger';
    case 'trans': case 'summon': case 'wave': return 'roar';
    case 'spikes': case 'orbs': case 'rain': return bo.sT < .5 ? 'wind' : 'slam';
    case 'beam': case 'eye': return 'roar';
    default: return 'idle';
  }
}
function z3BossDraw() {
  const bo = Z3.boss, a = drawingContext; let sc = bo.sc;
  if (bo.s === 'rise') { const u = Math.min(1, (t - bo.t0) / 2.2); sc = bo.sc * (.25 + .75 * u * u * (3 - 2 * u)); }
  else if (Z3.expT !== undefined) sc = bo.sc * (1 + .015 * Math.sin(t * 9));
  a.globalAlpha = .4; fill('#000000'); ellipse(bo.x, bo.z, 46 * sc * (1 - (bo.fy || 0) / 140), 6 * sc); a.globalAlpha = 1;
  { const ph4 = bo.tier === 3, pu0 = .5 + .5 * Math.sin(t * 3); lightBloom(bo.x, bo.z - (bo.fy || 0) - 36 * sc, (ph4 ? 70 : 52) * sc * .8, (ph4 ? .42 : bo.phase >= 2 ? .3 : .14) * (.7 + .3 * pu0), ph4 ? '180,120,255' : '150,255,200', ph4 ? '90,40,160' : '60,200,120'); }
  if (bo.tier === 3) evoBack(bo, sc);
  fatherSprite(bo.x, bo.z - (bo.fy || 0), bo.face, bo.s === 'rise' ? 'crouch' : z3BossPose(bo), bo.phase, t, bo.fl > 0, sc);
  if (bo.tier === 3) evoFront(bo, sc);
  if (bo.vul > 0) { a.globalAlpha = .5 + .3 * Math.sin(t * 30); R(null, bo.x - 8, bo.z - 60 * sc - 8, 16, 3, '#ffd24a'); a.globalAlpha = 1; }
}

// ---------- 美術：進化後的父親（骨翼 + 額頭的翠綠魔眼，博士就在他體內） ----------
function evoPos(pose) {                                           // 與 fatherSprite 相同的姿勢偏移，用來把裝飾貼在身體上
  let lean = 0, crouch = 0, hd = 0, hx = 0;
  if (pose === 'wind') lean = -2; else if (pose === 'swing') lean = 5; else if (pose === 'crouch') { crouch = 8; lean = 7; hd = 2; } else if (pose === 'charge') { lean = 13; crouch = 4; hd = 3; }
  else if (pose === 'leap') { lean = -3; crouch = -3; } else if (pose === 'slam') { lean = 8; crouch = 5; hd = 3; } else if (pose === 'stagger') { lean = 8; hd = 7; crouch = 4; } else if (pose === 'roar') { lean = -7; hd = -4; hx = -2; }
  return { lean, crouch, hd, hx };
}
function evoBack(bo, sc) {
  const pose = bo.s === 'rise' ? 'crouch' : z3BossPose(bo), o = evoPos(pose), g = drawingContext, fl = Math.sin(t * 2.2) * .22;
  push(); translate(bo.x, bo.z - (bo.fy || 0)); scale(bo.face * sc, sc);
  const sx = -10 + o.lean * .4, sy = -42 + o.crouch, tips = [];
  for (let k = 0; k < 5; k++) { const a = -2.1 - k * .27 + fl - (k === 0 ? .1 : 0), L = 66 - k * 8; tips.push([sx + Math.cos(a) * L, sy + Math.sin(a) * L, a, L]); }
  g.globalAlpha = .92; for (let k = 0; k < 4; k++) { fanPoly([[sx, sy], [tips[k][0], tips[k][1]], [tips[k + 1][0], tips[k + 1][1]]], k % 2 ? '#34144a' : '#4a2062'); } g.globalAlpha = 1;
  for (let k = 0; k < 5; k++) { const [tx, ty, a, L] = tips[k]; limb(sx, sy, tx, ty, 4, 1.3, '#e8e0d0', '#5a4a58'); fill('#e8e0d0'); triangle(tx - 1.2, ty + 1, tx + 1.2, ty - 1, tx + Math.cos(a) * 6, ty + Math.sin(a) * 6); for (let j = 1; j < 3; j++) { const u = j / 3; R(null, sx + (tx - sx) * u - 1, sy + (ty - sy) * u - 1, 2, 2, '#46ff9a'); } }
  g.globalAlpha = .4 + .3 * Math.sin(t * 5); stroke('#46ff9a'); strokeWeight(.7); for (let k = 0; k < 4; k++) { const m1 = [(sx + tips[k][0]) / 2, (sy + tips[k][1]) / 2], m2 = [(sx + tips[k + 1][0]) / 2, (sy + tips[k + 1][1]) / 2]; line(m1[0], m1[1], m2[0], m2[1]); } noStroke(); g.globalAlpha = 1;
  pop();
}
function evoFront(bo, sc) {
  const pose = bo.s === 'rise' ? 'crouch' : z3BossPose(bo), o = evoPos(pose), g = drawingContext, pu = .5 + .5 * Math.sin(t * 8);
  push(); translate(bo.x, bo.z - (bo.fy || 0)); scale(bo.face * sc, sc);
  const hx = 12 + o.lean + o.hx, hy = -53 + o.crouch + o.hd;
  fill('#0a1a14'); ellipse(hx + 1, hy - 7, 7, 5); g.globalAlpha = .5 + .4 * pu; fill('#46ff9a'); ellipse(hx + 1, hy - 7, 5.4, 3.6); g.globalAlpha = 1; fill('#eafff2'); ellipse(hx + 1, hy - 7, 2.4, 2.6); fill('#06140c'); rect(hx + .5, hy - 8.6, 1, 3.2);
  g.globalAlpha = .6; stroke('#46ff9a'); strokeWeight(.7); line(hx + 1, hy - 4, hx + 3, hy + 2); line(hx - 3, hy - 6, hx - 6, hy - 2); line(hx + 5, hy - 8, hx + 8, hy - 4); noStroke(); g.globalAlpha = 1;
  lightBloom(hx + 1, hy - 7, 14, .5 * (.6 + .4 * pu), '190,255,220', '70,255,150');
  pop();
}

// ---------- 美術：金色鳳凰（把紅色鳳凰的配色換成金白色；涅槃重生、血柱對轟、終局都用它） ----------
function drawGoldPhoenix(p) {
  const fa = Math.sin(p.t * 22) * .5 + .5, x = Math.floor(p.x), y = Math.floor(p.y), h = p.h || [], dir = p.dir || 1;
  push(); translate(x, y); scale(dir * (p.big ? 1.9 : 1.2), p.big ? 1.9 : 1.2); translate(-x, -y);
  h.forEach((q, i) => { const lx = x + (q.x - p.x) * dir / 1.2, ly = y + (q.y - p.y) / 1.2; drawingContext.globalAlpha = .05 + i * .03; R(null, lx - 9, ly - 5, 18, 10, '#ffd860'); R(null, lx - 3, ly - 8, 8, 3, '#fff0b0'); });
  drawingContext.globalAlpha = .16; R(null, x - 20, y - 13, 46, 26, '#ffc83a'); R(null, x - 11, y - 8, 30, 16, '#fff0b0'); drawingContext.globalAlpha = 1;
  noStroke();
  pwing(x - 2, y, 3.0 - fa * 1.4, -1, .8, ['#5a3a05', '#8a5a0a', '#c88a14', '#f0b020', '#ffd24a', '#fff0a0'], 'rgba(150,100,10,0.55)', 7);
  const pc = ['#9a6a0a', '#e0a018', '#ffc83a', '#ffd24a', '#fff0a0'];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 11; j++) { const s2 = j < 4 ? 3 : j < 8 ? 2 : 1;
    R(null, x - 8 - j * 3, y + (i - 3) * j * .65 + Math.sin(t * 14 - j * .8 + i) * j * .35, s2, s2, pc[Math.min(4, Math.floor(j / 2.2))]); }
  R(null, x - 8, y - 3, 16, 8, '#c88a14'); R(null, x - 7, y - 4, 14, 7, '#f4c030'); R(null, x - 3, y - 1, 9, 4, '#ffd24a'); R(null, x + 1, y, 5, 2, '#fff0a0');
  for (let k = 0; k < 4; k++) R(null, x - 6 + k * 3, y - 3 + (k % 2), 2, 1, '#ffd860');
  drawingContext.globalAlpha = .35 + .2 * Math.sin(p.t * 18); R(null, x - 1, y - 2, 7, 5, '#ffffff'); drawingContext.globalAlpha = 1;
  R(null, x + 6, y - 7, 5, 6, '#f4c030'); R(null, x + 8, y - 9, 6, 6, '#ffd24a'); R(null, x + 9, y - 9, 4, 2, '#ffd860');
  R(null, x + 11, y - 7, 2, 2, '#ffffff'); R(null, x + 12, y - 7, 1, 1, '#2a0800'); R(null, x + 10, y - 4, 3, 1, '#ffffff');
  fill('#fff0a0'); triangle(x + 14, y - 7, x + 20, y - 5, x + 14, y - 3); fill('#d8a830'); triangle(x + 14, y - 5, x + 19, y - 5, x + 14, y - 3);
  R(null, x - 1, y + 5, 1, 3, '#fff0a0'); R(null, x + 3, y + 5, 1, 3, '#fff0a0');
  for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) { const s2 = j > 3 ? 1 : 2; R(null, x + 9 - j * (.8 + i * .35) + Math.sin(t * 20 + j + i) * .8, y - 9 - j * (1 + i * .1), s2, s2, ['#ffd24a', '#ffe27a', '#ffffff'][Math.min(2, j >> 1)]); }
  pwing(x - 2, y - 3, -3.0 + fa * 1.4, 1, 1, ['#8a5a0a', '#d8a014', '#ffc83a', '#ffe27a', '#fff0a0', '#ffffff'], 'rgba(220,160,20,0.6)', 8);
  for (let k = 0; k < 4; k++) R(null, x - 12 - random(18), y + random(-9, 9), 1, 1, random(['#ffffff', '#ffe27a']));
  pop();
}


// ---------- 美術：倒在地上的主角 / 父親（回憶中的模樣）----------
function heroLie(x, y, T, light) {
  const g = drawingContext; g.globalAlpha = .35; R(null, x - 18, y + 1, 52, 2, '#000000'); g.globalAlpha = 1;
  R(null, x - 17, y - 4, 4, 4, '#171a2b'); R(null, x - 14, y - 5, 11, 5, '#262b44'); R(null, x - 14, y - 5, 11, 1, '#3a4066');
  R(null, x - 5, y - 9, 13, 8, '#2c3f8f'); R(null, x - 5, y - 9, 13, 1, '#4a63c9'); R(null, x + 4, y - 9, 4, 8, '#1d2a66'); R(null, x - 5, y - 4, 13, 1, '#2a1d14'); R(null, x, y - 4, 2, 1, '#e0b030');
  R(null, x + 8, y - 11, 8, 8, '#f3c9a0'); R(null, x + 8, y - 5, 8, 2, '#d6a07a'); R(null, x + 7, y - 14, 10, 4, '#e9edf7'); R(null, x + 9, y - 16, 3, 3, '#e9edf7'); R(null, x + 13, y - 15, 3, 2, '#e9edf7'); R(null, x + 6, y - 12, 2, 4, '#aab4d4');
  R(null, x + 11, y - 8, 3, 1, '#1a2a50'); R(null, x + 9, y - 11, 8, 1, '#e63946');
  const w = Math.sin(T * 3) * 1; for (let i = 0; i < 6; i++) R(null, x + 5 - i * 2, y - 10 + (i >> 1) + w, 2, 1, i % 2 ? '#b82a36' : '#e63946');
  R(null, x + 14, y - 6, 12, 3, '#f3c9a0'); R(null, x + 14, y - 6, 12, 1, '#d6a07a'); R(null, x + 25, y - 7, 3, 4, '#f3c9a0');
  cmBlade(null, x + 20, y - 1, x + 54, y - 3, 2.4, (u, v) => v < .3 ? '#ffffff' : u < .3 ? '#ffe27a' : '#cfe6ff'); R(null, x + 17, y - 4, 4, 4, '#e0b030');
  if (light > 0) { lightBloom(x + 38, y - 3, 34 + 16 * light, .9 * light, '255,255,255', '200,225,255'); lightPillar(x + 38, -10, y - 2, 12 + 6 * light, .8 * light); }
}
function humanFather(x, y, s, f, T) {                              // 意識中的父親：舊外套、鬢角斑白、帶著疤的溫柔表情
  const r = (dx, dy, w, h, c) => R(null, f > 0 ? x + dx * s : x - (dx + w) * s, y + dy * s, w * s, h * s, c), br = Math.round(Math.sin(T * 2));
  r(-4, -12, 3, 12, '#4a3a2e'); r(1, -12, 3, 12, '#4a3a2e'); r(-5, -3, 5, 3, '#1a1410'); r(1, -3, 6, 3, '#1a1410'); r(-4, -12, 1, 9, '#6a5442');
  r(-6, -30 + br * .3, 12, 19, '#2e4a4a'); r(3, -30 + br * .3, 3, 19, '#1f3535'); r(-6, -30 + br * .3, 1, 19, '#4a6a68'); r(-6, -13, 12, 2, '#2a1d14'); r(-1, -13, 2, 2, '#e0b030'); r(-5, -31, 10, 3, '#3a5a58'); r(-2, -23, 4, 8, '#8a7a5a');
  r(-8, -29, 3, 14, '#2e4a4a'); r(5, -29, 3, 11, '#2e4a4a'); r(-8, -16, 3, 3, '#d8b698'); r(5, -19, 3, 3, '#d8b698');
  r(-2, -33, 4, 3, '#d8b698'); r(-4, -41, 8, 9, '#e0c0a0'); r(2, -41, 2, 9, '#c8a888'); r(-5, -43, 10, 4, '#2a2018'); r(-5, -41, 2, 3, '#9a9aa0'); r(3, -42, 2, 2, '#9a9aa0');
  r(-2, -38, 2, 2, '#f4efe8'); r(1, -38, 2, 2, '#f4efe8'); r(-1, -38, 1, 2, '#3a2418'); r(2, -38, 1, 2, '#3a2418'); r(-3, -34, 7, 2, '#8a7a6a'); r(0, -34, 3, 1, '#a06a5a'); r(2, -37, 1, 3, '#b8806a');
}

// ---------- 場景：天空平台上的決戰過場（倒下 / 白光 / 博士開槍 / 博士鑽進父親口中 / 進化） ----------
function drawSkyDuel(L, T) {
  const lx = Math.floor(RUN.lx), a = drawingContext; push(); translate(-Math.floor(camX), 0); Z3.sky = 1; z3SkyBG();
  const fx = lx + 204, fy = 136, hx = lx + 78, hy = 138, evo = !!L.evo, ph = evo ? 4 : 3, sc = 1.7, fp = L.fp || 'idle';
  const fb = { s: 'idle', x: fx, z: fy, fy: 0, face: -1, phase: ph, tier: evo ? 3 : 2 };
  if (evo) { fb.s = fp === 'roar' ? 'trans' : 'idle'; evoBack(fb, sc); }
  if (fp === 'roar' && !evo) fb.s = 'trans';
  fatherSprite(fx, fy, -1, fp === 'idle' ? 'idle' : fp, ph, t, false, sc);
  if (evo) evoFront(fb, sc);
  if (L.down) heroLie(hx, hy, T, L.light ? Math.min(1, T * .8) : 0); else { cmHero(null, hx, hy, 1, 1); cmBlade(null, hx + 4, hy - 16, hx + 24, hy - 30, 2, (u, v) => v < .3 ? '#ffffff' : '#cfe6ff'); }
  if (L.light && !L.down) { lightBloom(hx + 14, hy - 22, 30, .6, '255,255,255', '200,225,255'); }
  if (L.doc) {                                                    // 博士：從畫面右側飛來，懸在半空
    const u = Math.min(1, T * .9), e = 1 - Math.pow(1 - u, 3); let cx = lx + W + 30 - e * (W - 150), cy = 64 + Math.sin(T * 2.4) * 3, vis = 1;
    if (L.dive) { const k = Math.min(1, T * .75), mx = fx - 27, my = fy - 86; cx = lx + 150 + (mx - lx - 150) * k * k; cy = 64 + (my - 64) * k * k; vis = 1 - Math.max(0, k - .7) / .3; }
    docSprite(cx, cy + 34, -1, vis, 0, t);
    if (L.bullet) { const k = Math.min(1, T * 1.6); if (T < .9) { const bx = cx - 6 + (hx + 38 - cx + 6) * k, by = cy + 18 + (hy - 3 - cy - 18) * k; a.save(); a.globalCompositeOperation = 'lighter'; a.strokeStyle = 'rgba(255,230,160,.9)'; a.lineWidth = 1.4; a.beginPath(); a.moveTo(cx - 6, cy + 18); a.lineTo(bx, by); a.stroke(); a.restore(); lightBloom(cx - 8, cy + 18, 14, .9 * (1 - k), '255,240,200', '255,160,60'); lightBloom(bx, by, 10, .8, '255,255,255', '255,230,160'); } }
  }
  if (L.dive && L.doc) { const k = Math.min(1, T * .75); if (k > .75) lightBloom(fx - 27, fy - 86, 30 * (k - .75) * 4, .8, '190,255,220', '70,255,150'); }
  pop();
  if (L.bullet) { const k = constrain((T - .8) / .5, 0, 1); fill(0, 0, 0, 255 * k); rect(0, 0, W, H); if (T > .78 && T < .9) { fill(255, 255, 255, 230); rect(0, 0, W, H); } }
  if (L.flash && T < .6) { fill(255, 255, 255, 255 * (1 - T / .6)); rect(0, 0, W, H); }
}

// ---------- 場景：無聲的虛空，與母親的擁抱 ----------
function drawVoid(L, T) {
  const a = drawingContext, cx = W / 2; R(null, 0, 0, W, H, '#020204');
  const mv = L.mom ? Math.min(1, T / 1.8) : 0;
  if (mv > 0) { lightBloom(cx - 4, 82, 130, .55 * mv, '255,230,170', '255,170,90'); lightBloom(cx - 4, 90, 70, .5 * mv, '255,240,200', '255,200,120'); }
  for (let i = 0; i < 60; i++) { const sp = 4 + hs(i * 1.3) * 12, y = H - ((T * sp + hs(i * 7.7) * H) % H), x = hs(i * 3.1) * W + Math.sin(T * .8 + i) * 4; a.globalAlpha = (.15 + .5 * hs(i * 5)) * (L.gold ? 1 : .55) * Math.min(1, T); R(null, x, y, 1, 1, i % 4 ? '#ffe6a0' : '#ffffff'); } a.globalAlpha = 1;
  if (L.mom) {
    const hy = 134, hxx = cx + 10, mxx = cx - 34; a.globalAlpha = mv;
    cmMom(null, mxx, hy + 2, 3.0, 1, false, true);                  // 母親：閉著眼，帶著微笑與淚
    cmHero(null, hxx, hy + 2, 2.35, -1);                            // 主角：站在她的懷裡
    const rr = Math.min(1, (T - .8) / 1.4); if (rr > 0) { const e = rr * rr * (3 - 2 * rr), ax = mxx + 14, ay = hy - 66, bx = ax + (hxx + 3 - ax) * e, by = ay + (hy - 40 - ay) * e, cx2 = mxx + 10, cy2 = hy - 54, dx2 = cx2 + (hxx + 1 - cx2) * e, dy2 = cy2 + (hy - 32 - cy2) * e;
      limb(ax, ay, bx, by, 7, 6, '#b07a8a', '#4a2a36'); limb(cx2, cy2, dx2, dy2, 7, 6, '#c892a2', '#4a2a36'); R(null, bx - 3, by - 3, 6, 6, '#f0cfae'); R(null, dx2 - 3, dy2 - 3, 6, 6, '#f0cfae'); }
    a.globalAlpha = 1; for (let i = 0; i < 12; i++) { const y = 140 - ((T * (8 + i) + i * 17) % 120), x = cx - 40 + (i * 13) % 80 + Math.sin(T + i) * 3; a.globalAlpha = .6 * mv; R(null, x, y, 1, 2, '#ffe6a0'); } a.globalAlpha = 1;
  }
  if (L.gold) { const k = Math.min(1, T * .6), px = L.mom ? cx + 3 : cx, py = 106; lightBloom(px, py, 20 + 70 * k, .4 + .5 * k, '255,244,200', '255,190,70'); if (k > .6) lightStreaks(px, py, T, (k - .6) * 2); }
}

// ---------- 場景：涅槃重生（金色火焰炸開、金色鳳凰升空） ----------
function drawRevive(L, T) {
  const a = drawingContext, cx = W / 2, cy = 98; R(null, 0, 0, W, H, '#0a0610');
  const k = Math.min(1, T * .9); lightBloom(cx, cy, 40 + 160 * k, .8, '255,246,210', '255,180,60'); lightStreaks(cx, cy, T * 1.4, 1.1); lightPillar(cx, -20, 150, 22 + 20 * k, .8 * k);
  for (let i = 0; i < 3; i++) { const u = (T * .8 + i / 3) % 1; a.save(); a.globalCompositeOperation = 'lighter'; a.strokeStyle = 'rgba(255,230,150,' + (1 - u) * .8 + ')'; a.lineWidth = 2; a.beginPath(); a.ellipse(cx, 138, 20 + u * 140, 5 + u * 36, 0, 0, Math.PI * 2); a.stroke(); a.restore(); }
  for (let i = 0; i < 70; i++) { const sp = 20 + hs(i * 2.7) * 60, y = 160 - ((T * sp + hs(i * 5.1) * 160) % 170), x = cx + (hs(i * 3.3) - .5) * 200 + Math.sin(T * 2 + i) * 6; a.globalAlpha = .4 + .5 * hs(i); R(null, x, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? '#ffd24a' : '#fff3b0'); } a.globalAlpha = 1;
  push(); translate(cx + 6, cy - 28 - Math.min(T, 3) * 5); scale(1.15 + .05 * Math.sin(T * 3)); drawGoldPhoenix({ x: 0, y: 0, t: T, dir: 1, big: true, h: [] }); pop();
  cmHero(null, cx, 148, 2.2, 1); lightBloom(cx, 130, 36, .5, '255,240,200', '255,190,80');
  if (T < .5) { fill(255, 255, 255, 255 * (1 - T / .5)); rect(0, 0, W, H); }
}

// ---------- 場景：意識深處的白色空間（父子重逢） ----------
function drawMind(L, T) {
  const a = drawingContext, m = L.m || 0, cx = W / 2;
  for (let y = 0; y < H; y += 3) R(null, 0, y, W, 3, mixA([200, 214, 245], [150, 170, 220], Math.pow(y / H, 1.3)));
  for (let i = 0; i < 6; i++) { a.globalAlpha = .18; lightPillar(24 + i * 50 + Math.sin(T * .4 + i) * 6, -10, 150, 22, .35); } a.globalAlpha = 1;
  for (let i = 0; i < 56; i++) { const y = ((T * (4 + hs(i * 1.9) * 9) + hs(i * 4.4) * H) % (H + 20)) - 10, x = hs(i * 2.2) * W + Math.sin(T * .7 + i) * 5; a.globalAlpha = .35 + .5 * hs(i * 6); R(null, x, y, i % 4 ? 1 : 2, i % 4 ? 1 : 2, '#ffffff'); } a.globalAlpha = 1;
  const fl = mixA([140, 160, 215], [120, 140, 200], .5); R(null, 0, 136, W, 26, fl); for (let i = 0; i < 8; i++) { a.globalAlpha = .1; R(null, 0, 138 + i * 3, W, 1, '#ffffff'); } a.globalAlpha = 1;
  const hx = cx - 50, fx = cx + 50, gy = 134, fa = L.m >= 1 ? 1 : Math.min(1, T / 1.6), glow = m >= 4 ? Math.min(1, T * .8) : 0;
  const ms = m >= 3 ? 14 : 0;                                      // 第三幕之後兩人靠近一點
  cmHero(null, hx + ms, gy, 2.3, 1);
  a.globalAlpha = fa; humanFather(fx - ms, gy, 2.3, -1, T); a.globalAlpha = 1;
  if (m >= 1) { const bx = fx - ms - 10, by = gy - 34 - (m >= 3 ? 4 : 0); cmBlade(null, bx, by + 24, bx + 6, by - 36, 2.6, (u, v) => v < .3 ? '#ffffff' : u < .3 ? '#ffe27a' : '#cfe6ff'); R(null, bx - 3, by + 22, 8, 3, '#e0b030'); R(null, bx, by + 25, 3, 7, '#7a5a30'); }
  if (m === 2) { const bx = hx + ms + 8, by = gy - 28; cmBlade(null, bx, by, bx + 40, by - 3, 4.4, (u, v) => v < .22 ? '#a24bff' : v > .75 ? '#17102a' : '#2a1d40'); R(null, bx - 6, by - 2, 8, 4, '#e0b030'); }
  if (m >= 3) { const bx = hx + ms - 8, by = gy - 40; cmBlade(null, bx, by + 34, bx + 4, by - 18, 4.4, (u, v) => v < .22 ? '#a24bff' : v > .75 ? '#17102a' : '#2a1d40'); R(null, bx - 3, by + 32, 9, 3, '#e0b030'); }
  if (m >= 3) { const hxh = cx - 4; R(null, hxh - 5, gy - 36, 11, 4, '#d8b698'); R(null, hxh - 5, gy - 36, 11, 1, '#e8c8a8'); R(null, hxh + 2, gy - 38, 3, 2, '#f3c9a0'); }
  if (m >= 4) { lightBloom(fx - ms, gy - 30, 40 * glow + 8, .5 * glow, '255,255,255', '210,230,255'); lightBloom(hx + ms, gy - 30, 40 * glow + 8, .45 * glow, '255,255,255', '210,230,255'); lightPillar(cx, -10, 150, 16 * glow, .22 * glow); lightStreaks(cx, gy - 34, T, glow * .55); lightRings(cx, 138, T, glow); }
  lightVignette(.35);
}

// =====================================================================
//  血柱對轟：金色鳳凰 vs 猩紅血柱（互動拔河）
//  連打 J / K / 空白 把火球頂向父親；金色光環亮起的瞬間按 L / Shift 可以「共鳴」大幅推進；血柱暴漲時要連打得更快。
// =====================================================================
const CLASH_DUR = 18;                                             // 對轟持續秒數（撐到時間就會進入下一段劇情）
function clashPts() {                                             // 火焰的起點（主角手上）、血柱的起點（父親口中）
  const bo = Z3.boss, C = Z3.clash, A = [P.x + 12, P.z - 24], Bm = [bo.x - 28, bo.z - 84], u = .12 + .76 * (C ? C.c : .5);
  return { A, Bm, M: [A[0] + (Bm[0] - A[0]) * u, A[1] + (Bm[1] - A[1]) * u] };
}
function clashStart() {
  const bo = Z3.boss; Z3.clash = { c: .5, T: 0, win: 0, pulse: 1.4, hitw: false, surge: 2.6, sw: 0, msg: '', mt: 0, lastP: 0, fails: 0, dim: 0, done: false, mash: 0 };
  bo.s = 'clash'; bo.x = RUN.lx + W - 62; bo.z = 140; bo.face = -1; bo.fy = 0; P.x = RUN.lx + 58; P.z = 132; P.zo = P.z - GY; P.y = GY; P.vy = 0; P.face = 1; P.sw = -1; P.cast = .3; P.dd = 0;
  En = []; Z3.lz = []; Z3.brings = []; Z3.pools = []; proj = []; st = 'z3'; FD = .4; BN = '血柱對轟！'; bannerT = 1.6; sfx('boom'); sh = 8;
}
function z3ClashKey() {
  const C = Z3.clash; if (!C || C.done) return;
  if (key === 'j' || key === 'J' || key === 'k' || key === 'K' || key === ' ') { C.c = Math.min(1, C.c + .029); C.mash = Math.min(1, C.mash + .18); sfx('swing'); const p = clashPts(); burst(p.M[0], p.M[1], 4, ['#ffe27a', '#ffffff', '#ff9a1f'], 60); }
  if (key === 'l' || key === 'L' || keyCode === SHIFT) {
    if (C.win > 0 && !C.hitw) { C.hitw = true; C.c = Math.min(1, C.c + .11); C.msg = '共鳴！'; C.mt = .7; sfx('pick'); sh = 5; const p = clashPts(); burst(p.M[0], p.M[1], 40, ['#ffffff', '#ffe27a', '#ffd24a'], 110); Z3.flash = .6; }
    else if (C.win <= 0) { C.c = Math.max(0, C.c - .03); C.msg = '太早了！'; C.mt = .5; }
  }
}
function z3ClashUpdate(dt) {
  const C = Z3.clash; if (!C || C.done) return;
  C.T += dt; C.mash = Math.max(0, C.mash - dt * 3); C.mt = Math.max(0, C.mt - dt); Z3.flash = Math.max(0, Z3.flash - dt * 2);
  const sg = C.sw > 0 ? 2.6 : 1; C.c -= (.17 + .06 * Math.min(1, C.T / 10)) * sg * dt;                   // 血柱一直在往回推；暴漲時推得更用力
  C.pulse -= dt; if (C.pulse <= 0 && C.win <= 0) { C.win = .48; C.hitw = false; C.pulse = 1.6 + random(.5); sfx('tele'); }
  if (C.win > 0) { C.win -= dt; if (C.win <= 0 && !C.hitw) { C.c -= .06; C.msg = '錯過了…'; C.mt = .6; C.fails++; } }
  C.surge -= dt; if (C.surge <= 0 && C.sw <= 0) { C.sw = .9; C.surge = 3.4 + random(1.2); sfx('boom'); }
  if (C.sw > 0) { C.sw -= dt; sh = Math.max(sh, 3); }
  sh = Math.max(sh, 1.2 + 2.6 * Math.abs(.5 - C.c)); C.c = constrain(C.c, 0, 1);
  const p = clashPts(); for (let i = 0; i < 3; i++) { const u = random(), q = [p.A[0] + (p.M[0] - p.A[0]) * u, p.A[1] + (p.M[1] - p.A[1]) * u], r = [p.Bm[0] + (p.M[0] - p.Bm[0]) * u, p.Bm[1] + (p.M[1] - p.Bm[1]) * u];
    parts.push({ x: q[0], y: q[1] + random(-4, 4), vx: random(10, 40), vy: random(-20, 6), l: .5, m: .5, c: random(['#ffe27a', '#ffd24a', '#ffffff', '#ff9a1f']), s: random() < .4 ? 2 : 1, g: -10 });
    parts.push({ x: r[0], y: r[1] + random(-4, 4), vx: random(-40, -10), vy: random(-6, 20), l: .5, m: .5, c: random(['#ff3a4a', '#ff8a98', '#7a0d1a', '#ffffff']), s: random() < .4 ? 2 : 1, g: 8 }); }
  if (C.c <= 0) { C.fails++; hitPlayer(Math.round(P.mhp * .22)); P.inv = 0; C.c = .32; C.msg = '被壓回來了！'; C.mt = .9; Z3.flash = 1; sh = 10; if (st === 'lose') return; }
  if (C.T >= CLASH_DUR || C.c >= .94) { C.done = true; C.dim = 0; cutStart('ch3j'); }
}
function z3Beam(x0, y0, x1, y1, w, cols, T, amp, k) {              // 三層疊加的光柱 + 起伏的細絲
  const c = drawingContext, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
  [[1, cols[0], .32], [.6, cols[1], .6], [.26, cols[2], .95]].forEach(([m, col, al]) => { c.strokeStyle = col.replace('A', al * k); c.lineWidth = w * m * (1 + .08 * Math.sin(T * 31 + m * 5)); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); });
  c.lineWidth = .8; for (let j = -2; j <= 2; j++) { c.strokeStyle = cols[2].replace('A', .5 * k); c.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 16, o = j * w * .17 + Math.sin(T * 12 + u * 14 + j * 1.7) * amp * (1 - Math.abs(u - .5) * .8); const x = x0 + dx * u + nx * o, y = y0 + dy * u + ny * o; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  c.restore();
}
function z3ClashDraw(rdt) {
  const C = Z3.clash, bo = Z3.boss, a = drawingContext, p = clashPts(), dim = C.dim || 0, pw = (1 - .75 * dim) * (.55 + .9 * C.c), bw = (1 + .8 * (1 - C.c)) * (C.sw > 0 ? 1.35 : 1);
  a.globalAlpha = .22 + .12 * Math.sin(t * 9); fill('#7a0018'); rect(camX, 0, W, H); a.globalAlpha = 1;
  lightBloom(bo.x - 28, bo.z - 84, 60 * bw, .6, '255,200,200', '255,40,70');
  const items = [{ z: P.z, d: () => { push(); translate(0, P.z - GY); lightBloom(P.x, P.y - 14, 30 * (1 - .5 * dim), .5 * (1 - dim * .6), '255,236,170', '255,180,60'); drawPlayer(); pop(); } }, { z: bo.z, d: () => z3BossDraw() }];
  items.sort((q, r) => q.z - r.z); for (const it of items) it.d();
  z3Beam(p.Bm[0], p.Bm[1], p.M[0], p.M[1], 20 * bw, ['rgba(255,30,60,A)', 'rgba(255,100,120,A)', 'rgba(255,235,235,A)'], t, 3, 1);
  z3Beam(p.A[0], p.A[1], p.M[0], p.M[1], 17 * pw + 3, ['rgba(255,170,30,A)', 'rgba(255,220,100,A)', 'rgba(255,255,240,A)'], t, 3, 1 - .55 * dim);
  const ph = { x: p.M[0] - 14, y: p.M[1], t: t, dir: 1, big: true, h: [] };
  if (dim < .7) { push(); translate(p.M[0] - 10, p.M[1]); scale(.9 + .5 * C.c); translate(-(p.M[0] - 10), -p.M[1]); a.globalAlpha = 1 - dim; drawGoldPhoenix(ph); a.globalAlpha = 1; pop(); }
  const kk = 1 - .6 * dim; lightBloom(p.M[0], p.M[1], 36 + 30 * Math.abs(.5 - C.c) * 2, .95 * kk, '255,255,255', '255,210,120'); lightStreaks(p.M[0], p.M[1], t * 2, .9 * kk);
  a.save(); a.globalCompositeOperation = 'lighter'; for (let i = 0; i < 2; i++) { const u = (t * 2.2 + i * .5) % 1; a.strokeStyle = 'rgba(255,230,160,' + (1 - u) * .7 * kk + ')'; a.lineWidth = 1.5; a.beginPath(); a.ellipse(p.M[0], p.M[1], 6 + u * 26, 10 + u * 36, 0, 0, Math.PI * 2); a.stroke(); } a.restore();
  for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.l -= rdt; if (q.l <= 0) { parts.splice(i, 1); continue; } q.vy += q.g * rdt; q.x += q.vx * rdt; q.y += q.vy * rdt; a.globalAlpha = Math.min(1, q.l / q.m * 1.5); R(null, q.x, q.y, q.s, q.s, q.c); }
  a.globalAlpha = 1; if (Z3.flash > 0) { fill(255, 255, 255, 40 * Z3.flash); rect(camX, 0, W, H); }
  if (dim > 0) { fill(0, 0, 0, 90 * dim); rect(camX, 0, W, H); }
}

// ---------- 介面：雷聲計數、對轟的拉鋸條 ----------
function z3cHud(rdt) {
  if (!Z3.on || !Z3.boss) return;
  if (Z3.sky && (st === 'z3' || st === 'cut')) { const c = Z3.th >= 10 ? '#ffd0d0' : '#cfe0ff'; drawingContext.globalAlpha = .85; tx(`雷聲　${CNUM[Z3.th]} ／ 十一`, 384, 52, 17, c); drawingContext.globalAlpha = 1; }
  const C = Z3.clash; if (!C || st !== 'z3' || C.done) return;
  const bx = 134, bw = 500, by = 340, k = C.c;
  fill(6, 4, 14, 200); rect(bx - 8, by - 34, bw + 16, 84, 8);
  fill('#4a0a18'); rect(bx, by, bw, 16); fill('#ffb02a'); rect(bx, by, bw * k, 16); fill('#fff0b0'); rect(bx, by, bw * k, 5);
  fill('#ffffff'); rect(bx + bw * k - 2, by - 5, 4, 26);
  tx('火鳳凰', bx + 30, by - 14, 15, '#ffd24a'); tx('血柱', bx + bw - 24, by - 14, 15, '#ff6a7a');
  const surge = C.sw > 0, win = C.win > 0;
  if (surge && Math.floor(t * 10) % 2) tx('血柱暴漲！連打！！', 384, by - 18, 24, '#ff4a5a');
  else if (win) { const u = C.win / .48; drawingContext.save(); drawingContext.strokeStyle = 'rgba(255,230,120,.95)'; drawingContext.lineWidth = 4; drawingContext.beginPath(); drawingContext.arc(384, by - 4, 10 + 34 * u, 0, Math.PI * 2); drawingContext.stroke(); drawingContext.restore(); tx('按 L ！', 384, by - 8, 22, '#ffe27a'); }
  else tx('連打 J / K / 空白', 384, by - 18, 20, '#fff3c0');
  bar(bx, by + 28, bw, 6, C.T / CLASH_DUR, '#cfe0ff');
  if (C.mt > 0) { drawingContext.globalAlpha = Math.min(1, C.mt * 2); tx(C.msg, 384, 300, 32, C.msg === '共鳴！' ? '#ffe27a' : '#ff8a98'); drawingContext.globalAlpha = 1; }
}
function z3Aura() {                                               // 涅槃之後主角身上的金色光環與火羽（畫在 translate(0, P.z-GY) 之後）
  const x = P.x, y = P.y - 14; lightBloom(x, y, 34 + 4 * Math.sin(t * 6), .5, '255,240,180', '255,180,50'); if (random() < .5) parts.push({ x: x + random(-8, 8), y: y + random(-8, 10), vx: random(-6, 6), vy: random(-34, -12), l: .7, m: .7, c: random(['#ffe27a', '#fff3b0', '#ffd24a']), s: random() < .5 ? 2 : 1, g: -8 });
}

// ---------- 場景：終局——雙刃衝向黯淡的火鳳凰，血柱被貫穿，世界化為白光 ----------
function drawFinale(L, T) {
  const sg = L.sg || 0, a = drawingContext; Z3.clash.dim = sg === 0 ? .85 : Math.max(0, .85 - T * .5);
  push(); translate(-Math.floor(camX), 0);
  z3SkyBG(); const C = Z3.clash; C.c = sg === 0 ? .42 : Math.min(.96, .42 + T * .34); z3ClashDraw(.016);
  const p = clashPts();
  if (sg === 0) {                                                 // 兩把劍，同時朝黯淡的火鳳凰飛去
    const u = Math.min(1, T * .55), e = u * u * (3 - 2 * u);
    for (const [col, oy, w] of [['255,255,255', -6, 2.4], ['120,60,200', 6, 4]]) { const x = p.A[0] + (p.M[0] - p.A[0]) * e * .95, y = p.A[1] + oy + (p.M[1] - p.A[1]) * e * .95;
      a.save(); a.globalCompositeOperation = 'lighter'; a.strokeStyle = 'rgba(' + col + ',.55)'; a.lineWidth = w + 3; a.lineCap = 'round'; a.beginPath(); a.moveTo(p.A[0], p.A[1] + oy); a.lineTo(x, y); a.stroke(); a.restore();
      cmBlade(null, x - 16, y + 1, x + 8, y - 1, w * .8, oy < 0 ? (uu, v) => v < .3 ? '#ffffff' : '#cfe6ff' : (uu, v) => v < .22 ? '#a24bff' : '#2a1d40'); lightBloom(x + 8, y, 16, .8, col, col); }
  } else {                                                        // 金白色的鳳凰重新燃起，貫穿血柱，衝向父親
    const u = Math.min(1, T * .5), e = u * u * (3 - 2 * u), x = p.M[0] + (p.Bm[0] - p.M[0]) * e, y = p.M[1] + (p.Bm[1] - p.M[1]) * e;
    z3Beam(p.A[0], p.A[1], x, y, 30 + 30 * e, ['rgba(255,235,170,A)', 'rgba(255,250,220,A)', 'rgba(255,255,255,A)'], t, 4, 1);
    push(); translate(x, y); scale(1 + 1.4 * e); translate(-x, -y); drawGoldPhoenix({ x: x, y: y, t: T, dir: 1, big: true, h: [] }); pop();
    lightBloom(x, y, 40 + 150 * e, .9, '255,255,255', '255,240,190'); lightStreaks(x, y, T * 2, 1.2);
  }
  pop();
  if (sg === 1) { const k = constrain((T - 1.2) / 1.4, 0, 1); fill(255, 255, 255, 255 * k); rect(0, 0, W, H); }
}

// ---------- 劇情 ----------
function ch3Part3End() { st = 'end'; endT = 0; ENDMSG = '第三章　完（後續製作中）'; }
CUTS.ch3e = { bg: 'scene', L: [
  { s: '雷聲轟然炸響——第一聲。', fx: () => { Z3.th = 1; sh = 9; Z3.flash = 1; sfx('boom'); } },
  { s: '腳下的平台仍在不斷上升，雲層被撕開，風聲像是千萬隻鬼魂的哀嚎。' },
  { s: '父親的身軀，已經膨脹成遮蔽天空的巨影。他低下頭，唯一還屬於人類的那隻眼睛，仍在流淚。' },
  { w: '父親', s: '……對不起……我已經……快控制不住了……' },
  { w: HERO, s: '我不會放棄的。絕對不會。' },
  { s: '主角握緊了雙刃——在越升越高的平台上，迎向那個巨大的影子。', fx: () => { sh = 5; sfx('tele'); } }],
  done: () => z3Tier2() };
CUTS.ch3f = { bg: 'skyduel', L: [
  { fp: 'stagger', s: '主角的劍尖在平台上劃出一道長長的火花。他的膝蓋，終於還是彎了下去。', fx: () => { Z3.mus = 'mys'; sh = 6; sfx('boom'); } },
  { fp: 'idle', down: true, s: '巨爪遮住了整片天空。他再也撐不起手中的劍。' },
  { fp: 'idle', down: true, light: true, s: '就在這時，一道熟悉的白光，從白色長刃上亮了起來。', fx: () => sfx('tele') },
  { fp: 'idle', down: true, light: true, s: '那是父親的意志——和上一次，一模一樣的光。' },
  { fp: 'idle', down: true, light: true, doc: true, w: '博士', s: '這次可不會如你所願。' },
  { fp: 'idle', down: true, light: true, doc: true, w: '博士', s: '同一招用兩次，別傻了。' },
  { fp: 'idle', down: true, light: true, doc: true, w: '博士', s: '沒有事情能如你所願。帶著悔恨與罪孽，下地獄吧。' },
  { fp: 'idle', down: true, light: true, doc: true, bullet: true, s: '砰——', fx: () => { sh = 8; sfx('boom'); } }],
  done: () => cutStart('ch3g') };
CUTS.ch3g = { bg: 'void', L: [
  { s: '……', fx: () => { Z3.mus = 'none'; } },
  { s: '所有的聲音都消失了。風聲、雷聲、爆炸聲……只剩下無邊無際的寂靜。' },
  { mom: true, s: '黑暗之中，一道溫暖的身影，朝他走了過來。' },
  { mom: true, s: '她伸出雙手，輕輕地，抱住了他。' },
  { mom: true, w: '母親', s: '不要向「它」屈服。' },
  { mom: true, w: '母親', s: '我會在另一端，永遠地等待……直到我們一家團圓。' },
  { mom: true, s: '他分不清，「它」指的是博士，還是自己心底那個想放棄的念頭。' },
  { mom: true, gold: true, s: '一點微弱的金色光芒，在他的胸口亮了起來。', fx: () => sfx('tele') },
  { mom: true, gold: true, s: '那不是新的力量。那是母親給他的，重新站起來的勇氣。' },
  { mom: true, gold: true, w: '？？？', pv: 'phoenix', s: '神鳥在烈火中燃燒，涅槃重生。' }],
  done: () => cutStart('ch3h') };
CUTS.ch3h = { bg: 'revive', L: [
  { s: '金色的火焰，從他的身體裡炸裂開來。', fx: () => { Z3.mus = 'rock'; sh = 10; Z3.flash = 1; sfx('boom'); } },
  { s: '倒下的人，緩緩地、一寸一寸地，重新站了起來。', fx: () => { sfx('pick'); } },
  { s: '金色的火鳳凰在他身後展開雙翼——這一次，不再是憤怒，而是希望。' },
  { bg: 'skyduel', fp: 'idle', doc: true, w: '博士', s: '真是不可理喻……', fx: () => { Z3.flash = 1; sh = 4; } },
  { bg: 'skyduel', fp: 'idle', doc: true, dive: true, s: '博士縱身一躍，鑽進了父親怪物張開的巨口。', fx: () => { sfx('tele'); Z3.storm = 1; Z3.mus = 'storm'; } },
  { bg: 'skyduel', fp: 'roar', evo: true, flash: true, s: '父親的身軀劇烈地膨脹、扭曲——骨翼撕裂背脊，額頭睜開了一隻翠綠色的眼睛。', fx: () => { sh = 12; sfx('boom'); } },
  { bg: 'skyduel', fp: 'roar', evo: true, w: '博士', s: '你以為我是來求饒的嗎？——我是來，「收下」他的。' }],
  done: () => z3Tier3() };
CUTS.ch3i = { bg: 'skyduel', L: [
  { fp: 'roar', evo: true, s: '血色的光，在怪物口中不斷匯聚。整片天空，被染成了不祥的血紅。', fx: () => { sh = 6; sfx('tele'); } },
  { fp: 'roar', evo: true, w: '博士', s: '一起，化為灰燼吧——！' },
  { fp: 'roar', evo: true, s: '猩紅的血柱，轟然噴射而出——！', fx: () => { sh = 12; Z3.flash = 1; sfx('boom'); } },
  { fp: 'roar', evo: true, s: '主角抬起手，金色的火鳳凰，迎面而上！' },
  { fp: 'roar', evo: true, s: '【連打 J／K／空白，讓火鳳凰頂住血柱！　金色光環亮起的瞬間，按 L ！】' }],
  done: () => clashStart() };
CUTS.ch3j = { bg: 'clashdim', L: [
  { s: '火鳳凰的光，漸漸黯淡了下去。主角的力量，已經到了極限。', fx: () => { sfx('tele'); } },
  { s: '血柱步步逼近。他握劍的手，幾乎失去了知覺。' },
  { s: '就在這時，一縷縷白色的微光，從怪物的身體裡飄了出來。', fx: () => sfx('pick') },
  { s: '它們環繞著他，鑽進了他的劍，他的胸口——' }],
  done: () => cutStart('ch3k') };
CUTS.ch3k = { bg: 'mind', L: [
  { m: 0, s: '……意識深處。一片柔和而寂靜的白。', fx: () => { Z3.mus = 'elegy'; } },
  { m: 0, w: HERO, s: '……爸？' },
  { m: 1, s: '那個熟悉的身影，帶著他熟悉的神情，走到了他的面前。', fx: () => sfx('pick') },
  { m: 1, w: '父親', s: '還是很順手嘛。保養得不錯。' },
  { m: 2, s: '主角把另一把黑色大劍，遞了過去——那是他親手打造、一直想送給父親的禮物。' },
  { m: 3, s: '父親沒有接。他把黑劍輕輕推回主角手中，然後，握住了主角的手。' },
  { m: 4, s: '白色的光芒，從父親身上亮了起來。兩個人的力量，在這一刻產生了共鳴。', fx: () => sfx('boom') },
  { m: 4, w: '父親', s: '一刃，一劍——今天，就把這場惡戰，打完吧。' },
  { m: 4, w: HERO, s: '……就算這是個不完美的結局，我也不會再鬆手了。' }],
  done: () => cutStart('ch3l') };
CUTS.ch3l = { bg: 'finale', L: [
  { sg: 0, s: '現實之中——兩把劍，同時朝著黯淡的火鳳凰飛去。', fx: () => { Z3.mus = 'rock'; sh = 6; sfx('tele'); } },
  { sg: 0, w: HERO, s: '接下這竭盡力量的一擊吧……父親。' },
  { sg: 1, s: '火鳳凰在白光中重新燃燒——它撕開血柱，朝著父親，直直衝了過去！', fx: () => { sh = 14; Z3.flash = 1; sfx('boom'); } },
  { sg: 1, bg: 'white', s: '第十一聲雷，響起。', fx: () => { Z3.th = 11; sfx('boom'); } }],
  done: () => ch3Part3End() };

// =====================================================================
//  第三章配樂（每逢劇情轉折換曲）+ 留聲機曲目表
//   swarm 天降實驗體｜father 父親（悲壯工業）｜ascend 升空決戰（一路往上衝）｜storm 雷爆（博士入口之後・高燃）｜elegy 父子重逢（溫柔）
// =====================================================================
const M2 = {};
for (const [k, b] of [['swarm', 168], ['father', 92], ['ascend', 176], ['storm', 204], ['elegy', 60]]) SG[k] = { bpm: b, r: [57, 53, 55, 52], q: [0, 1, 1, 1], d: 0, L: null };
const mKick = (t0, v) => tone(135, t0, .1, 'sine', v || .6, 36);
const mSnare = (t0, v) => { nz(t0, .15, v || .36, 1200); tone(190, t0, .09, 'triangle', .22, 120); };
const mHat = (t0, v, d) => nz(t0, d || .035, v || .05, 7500);
const mCrash = t0 => nz(t0, 1.1, .24, 3000);
const bk = (L, bar, k) => L[bar % L.length][k];

// ── swarm：D 小調，168 BPM，推進感的合成貝斯 + 悶音吉他 + 短促主題 ──
const SW_R = [38, 38, 34, 34, 36, 36, 33, 33];
const SW_L = [[74,0,0,74,0,77,0,0,76,0,74,0,72,0,0,0],[74,0,0,74,0,77,0,0,81,0,79,0,77,0,0,0],[70,0,0,70,0,74,0,0,73,0,70,0,69,0,0,0],[70,0,0,70,0,74,0,0,77,0,76,0,74,0,0,0],
  [72,0,0,72,0,76,0,0,79,0,76,0,72,0,0,0],[72,0,72,76,79,0,76,0,84,0,0,0,79,0,0,0],[69,0,0,69,0,73,0,0,76,0,73,0,69,0,0,0],[81,0,0,0,80,0,0,0,79,0,77,0,76,0,74,0]];
M2.swarm = (s2, t0) => {
  const bar = Math.floor(s2 / 16) % 8, k = s2 % 16, sd = 60 / 168 / 4, r = SW_R[bar];
  if (k % 2 === 0) { tone(mf(r - 12 + (k % 4 === 2 ? 12 : 0)), t0, sd * 1.8, 'sawtooth', .06); tone(mf(r - 12), t0, sd * 1.8, 'triangle', .24); }
  if (k % 4 === 0) [r + 12, r + 19].forEach(n => gtr(mf(n), t0, sd * 3.4, .045)); else if (k % 4 !== 1) gtr(mf(r + 12), t0, sd * .8, .04);
  if ([0, 6, 8, 10, 14].includes(k)) mKick(t0, .6); if (k === 4 || k === 12) mSnare(t0, .38); if (bar === 7 && k >= 12) mSnare(t0, .25);
  if (k % 2 === 0) mHat(t0, .05); if (k === 0 && bar % 4 === 0) mCrash(t0);
  const ln = bk(SW_L, bar, k); if (ln) lead(mf(ln - 12), t0, sd * (k % 4 === 0 ? 3 : 1.6), .06);
};

// ── father：A 小調，92 BPM，心跳、金屬撞擊、悲傷的鈴聲旋律與合唱墊底 ──
const FA_R = [45, 45, 41, 43, 45, 45, 41, 40];
const FA_L = [[69,0,0,0,0,0,0,0,72,0,0,0,71,0,0,0],[69,0,0,0,67,0,0,0,64,0,0,0,0,0,0,0],[65,0,0,0,0,0,0,0,69,0,0,0,67,0,0,0],[67,0,0,0,71,0,0,0,74,0,0,0,0,0,0,0],
  [76,0,0,0,0,0,0,0,74,0,0,0,72,0,0,0],[72,0,0,0,69,0,0,0,67,0,0,0,0,0,0,0],[65,0,0,0,69,0,0,0,72,0,0,0,69,0,0,0],[68,0,0,0,0,0,0,0,64,0,0,0,0,0,0,0]];
M2.father = (s2, t0) => {
  const bar = Math.floor(s2 / 16) % 8, k = s2 % 16, sd = 60 / 92 / 4, r = FA_R[bar];
  if (k === 0) { tone(mf(r - 12), t0, sd * 16, 'sawtooth', .05); tone(mf(r - 12), t0, sd * 16, 'triangle', .2); tone(mf(r), t0, sd * 16, 'sawtooth', .025);
    [r + 12, r + 15, r + 19].forEach(n => softTone(mf(n), t0, sd * 16, 'triangle', .03, 1.2, 1200)); }
  if (k === 0 || k === 3) tone(60, t0, .25, 'sine', .55, 32);
  if (k === 8) { mSnare(t0, .22); if (bar % 2) { tone(mf(r + 36), t0, .5, 'square', .02); nz(t0, .3, .08, 5000); } }
  if (k % 4 === 2 && bar >= 4) mHat(t0, .03);
  const ln = bk(FA_L, bar, k); if (ln) { softTone(mf(ln), t0, sd * 8, 'sine', .085, .02, 2600); softTone(mf(ln + 12), t0, sd * 4, 'sine', .02, .01, 3200); }
};

// ── ascend：D 小調，176 BPM，一路往上的琶音、四四拍大鼓、每兩小節一段上行音階 ──
const AS_C = [[62, 65, 69, 74], [58, 62, 65, 70], [60, 64, 67, 72], [57, 61, 64, 69], [64, 67, 71, 76], [60, 64, 67, 72], [62, 65, 69, 74], [69, 73, 76, 81]];
const AS_R = [38, 34, 36, 33, 40, 36, 38, 45];
const AS_L = [[81,0,0,0,0,0,0,0,86,0,0,0,84,0,81,0],[82,0,0,0,0,0,0,0,86,0,0,0,89,0,86,0],[84,0,0,0,0,0,0,0,88,0,0,0,86,0,84,0],[85,0,0,0,0,0,0,0,88,0,0,0,93,0,0,0],
  [83,0,0,0,0,0,0,0,88,0,0,0,86,0,83,0],[84,0,0,0,0,0,0,0,88,0,0,0,91,0,88,0],[86,0,0,0,0,0,0,0,89,0,0,0,93,0,89,0],[93,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]];
M2.ascend = (s2, t0) => {
  const bar = Math.floor(s2 / 16) % 8, k = s2 % 16, sd = 60 / 176 / 4, ch = AS_C[bar], r = AS_R[bar];
  const ar = ch[[0, 1, 2, 3, 2, 1, 2, 3][k % 8]] + (k >= 8 ? 12 : 0); softTone(mf(ar), t0, sd * 2.4, 'sawtooth', .03, .004, 2600);
  if (k === 0) ch.forEach(n => softTone(mf(n - 12), t0, sd * 16, 'sawtooth', .018, .5, 1400));
  if (k % 2 === 0) { tone(mf(r - 12), t0, sd * 1.6, 'triangle', .24); tone(mf(r - 12), t0, sd * 1.6, 'sawtooth', .05); }
  if (k % 4 === 0) mKick(t0, .62); if (k === 4 || k === 12) mSnare(t0, .34); if (k % 2 === 0) mHat(t0, .045); if (k === 0 && bar % 4 === 0) mCrash(t0);
  if ((bar === 3 || bar === 7) && k >= 8) { tone(mf(ch[0] + 12 + (k - 8) * 2), t0, sd * 1.8, 'square', .035 + (k - 8) * .004); nz(t0, sd * 2, .02 + (k - 8) * .005, 800 + (k - 8) * 350); }
  const ln = bk(AS_L, bar, k); if (ln) { lead(mf(ln - 12), t0, sd * (k % 8 === 0 ? 7 : 3), .06); tone(mf(ln), t0, sd * 3, 'sine', .04); }
};

// ── storm：D 弗里吉安，204 BPM。奔馬節奏、雙踩狂轟、顫音主奏、每兩小節一記雷鳴 ──
const ST_R = [38, 38, 39, 38, 41, 39, 44, 38];
const ST_L = [[74, 74, 77, 76], [74, 74, 77, 81], [75, 75, 79, 77], [74, 77, 76, 74], [77, 77, 81, 79], [75, 79, 82, 81], [80, 80, 77, 75], [74, 77, 74, 0]];
M2.storm = (s2, t0) => {
  const bar = Math.floor(s2 / 16) % 8, k = s2 % 16, sd = 60 / 204 / 4, r = ST_R[bar], blast = bar === 3 || bar === 7;
  if (k % 4 === 0) [r + 12, r + 19].forEach(n => gtr(mf(n), t0, sd * 2.2, .055)); else if (k % 4 !== 1) gtr(mf(r + 12), t0, sd * .8, .05);
  tone(mf(r - 12), t0, sd * 1.5, 'sawtooth', .07); tone(mf(r - 12), t0, sd * 1.7, 'triangle', .26);
  mKick(t0, .55); if (k === 4 || k === 12 || (blast && k % 2 === 1 && k > 7)) mSnare(t0, .38);
  if (k % 2 === 0) mHat(t0, .045); if (k === 0) mCrash(t0);
  if (k === 0 && bar % 2 === 0) { nz(t0, 1.5, .22, 90); tone(48, t0, 1, 'sawtooth', .06, 28); }                    // 雷鳴
  const ln = ST_L[bar][k >> 2]; if (ln) lead(mf(ln - 12), t0, sd * 1.15, .06);                                    // 顫音（每 16 分音符重複）
  if (bar === 7 && k >= 8 && k % 2 === 0) nz(t0, sd * 2, .03 + (k - 8) * .005, 600 + (k - 8) * 300);
};

// ── elegy：C 大調，60 BPM，父子重逢的溫柔鋼琴與弦樂 ──
const EL_C = [[60, 64, 67], [59, 64, 67], [57, 60, 64], [57, 60, 65], [59, 62, 67], [57, 60, 64], [57, 60, 65], [55, 59, 62]];
const EL_R = [48, 52, 45, 41, 43, 45, 41, 43];
const EL_L = [[72,0,0,0,0,0,0,0,76,0,0,0,79,0,0,0],[79,0,0,0,76,0,0,0,71,0,0,0,0,0,0,0],[72,0,0,0,76,0,0,0,81,0,0,0,0,0,0,0],[81,0,0,0,77,0,0,0,72,0,0,0,0,0,0,0],
  [74,0,0,0,79,0,0,0,83,0,0,0,0,0,0,0],[81,0,0,0,79,0,0,0,76,0,0,0,72,0,0,0],[77,0,0,0,81,0,0,0,84,0,0,0,0,0,0,0],[83,0,0,0,79,0,0,0,74,0,0,0,0,0,0,0]];
M2.elegy = (s2, t0) => {
  const bar = Math.floor(s2 / 16) % 8, k = s2 % 16, sd = 60 / 60 / 4, ch = EL_C[bar], r = EL_R[bar];
  if (k === 0) { ch.forEach((n, i) => softTone(mf(n), t0, sd * 16, 'triangle', .03 - i * .004, 1.2, 1500)); softTone(mf(r - 12), t0, sd * 14, 'sine', .14, .06, 500); }
  if (k % 2 === 0) softTone(mf(ch[[0, 1, 2, 1, 2, 1, 0, 1][k >> 1]] + 12), t0, sd * 4, 'sine', .04, .01, 2400);
  const ln = bk(EL_L, bar, k); if (ln) { softTone(mf(ln), t0, sd * 6, 'sine', .09, .03, 2600); softTone(mf(ln + 12), t0, sd * 3, 'sine', .014, .02, 3200); }
};

// ---------- 留聲機：曲目表 + 臥室指定播放 ----------
const HUB_SONGS = [
  { id: '', name: '自動（臥室預設）', desc: '回到臥室的溫馨緩和曲。' },
  { id: 'home', name: '家・溫馨緩和', desc: 'C 大調，音樂盒般的搖籃曲。' },
  { id: 'title', name: '序章・史詩', desc: '標題畫面的慢速鈴琴與戰鼓。' },
  { id: 'hot', name: '熱血・小遊戲', desc: '第一章答題小遊戲的輕快節奏。' },
  { id: 'battle', name: '戰鬥・魔方', desc: '第一章魔王戰的緊湊戰曲。' },
  { id: 'ult', name: '終局・極速', desc: '終結技與天空決戰用的高速曲。' },
  { id: 'mys', name: '神秘・實驗室', desc: '實驗室的低沉鋪底與稀疏鈴聲。' },
  { id: 'fin', name: '終焉・博士', desc: '第二章最終戰。' },
  { id: 'swarm', name: '天降實驗體', desc: '第三章第一波：推進感十足的 D 小調。' },
  { id: 'father', name: '父親・悲壯', desc: '心跳、金屬聲與悲傷的鈴聲旋律。' },
  { id: 'ascend', name: '升空・直衝雲霄', desc: '一路往上的琶音，每兩小節一段上行音階。' },
  { id: 'storm', name: '雷爆・高燃', desc: '博士鑽進父親口中之後：204 BPM 奔馬吉他與雷鳴。' },
  { id: 'rock', name: '涅槃・熱血搖滾', desc: '金色鳳凰重生的決戰搖滾。' },
  { id: 'elegy', name: '重逢・溫柔', desc: '意識深處，父子重逢的鋼琴與弦樂。' }
];
let HUBSONG = '';
function hubSongNow() { return HUBSONG; }
function hubPlaySong(id) { aud(); HUBSONG = id || ''; if (AC) mus(HUBSONG || 'home'); }

// ---------- 升空衝刺感 + 雷爆天氣（z3SkyBG 呼叫）----------
let SKY_TH = -1;
function thunderSfx() { if (AC && !MUTE) { const n = AC.currentTime + .12; nz(n, 1.3, .22, 90); tone(50, n, .9, 'sawtooth', .07, 26); } }
function skyRush(L, SO) {
  const a = drawingContext, k = SO ? 1.55 : 1;
  for (let i = 0; i < 7; i++) {                                    // 前景雲牆：越近越快，高速掠過畫面
    const sp = (150 + i * 55) * k, y = ((t * sp + i * 57) % (H + 60)) - 30, x = L + ((i * 97) % (W + 60)) - 30, w = 90 + (i % 3) * 50;
    a.globalAlpha = (SO ? .17 : .1) + .04 * (i % 3); R(null, x, y, w, 10 + (i % 2) * 6, SO ? '#1c2036' : '#5a6888'); R(null, x + 14, y - 5, w - 34, 7, SO ? '#262b48' : '#6a789a');
  }
  for (let i = 0; i < (PERF.lvl ? 36 : 14); i++) {                                   // 向下飛逝的速度線：平台一路往上衝
    const sp = (260 + hs(i * 3.7) * 300) * k, len = 14 + hs(i * 9.1) * 40, y = ((t * sp + hs(i * 5.3) * 400) % (H + 60)) - 50, x = L + hs(i * 1.9) * W;
    a.globalAlpha = .12 + .2 * hs(i * 7.7); R(null, x, y, 1, len, SO ? '#8ea4d8' : '#b8cce8'); if (i % 4 === 0) R(null, x + 1, y + len * .3, 1, len * .5, '#ffffff');
  }
  a.globalAlpha = 1;
  lightBloom(L + 144, H + 10, 150, SO ? .3 : .22, '170,200,255', '90,130,255');   // 腳下噴出的上升氣流
  if (!SO) return;
  stroke('rgba(170,190,230,.38)'); strokeWeight(.8);              // 暴雨：斜著劈下
  for (let i = 0; i < (PERF.lvl ? 80 : 30); i++) { const x = L + ((hs(i * 2.3) * (W + 40) + t * 110) % (W + 40)) - 20, y = ((t * 540 + hs(i * 4.1) * H * 2) % (H + 24)) - 12; line(x, y, x - 3, y + 9); }
  noStroke();
  const per = 2.6, id = Math.floor(t / per), ph = t % per;         // 雷電：每 2.6 秒一道
  if (ph < .5) {
    if (SKY_TH !== id) { SKY_TH = id; thunderSfx(); }
    a.globalAlpha = (1 - ph / .5) * .32; R(null, L, 0, W, H, '#dfe8ff'); a.globalAlpha = 1;
    if (ph < .24) { let x = L + 40 + hs(id * 3.3) * 200, y = 0; a.save(); a.globalCompositeOperation = 'lighter';
      const pts = [[x, y]]; for (let j = 1; j <= 12; j++) { x += (hs(id * 7 + j) - .5) * 26; y += 11; pts.push([x, y]); }
      for (const [lw, al] of [[7, .18], [3, .5], [1.3, 1]]) { a.strokeStyle = 'rgba(210,225,255,' + al * (1 - ph / .3) + ')'; a.lineWidth = lw; a.beginPath(); pts.forEach((p, j) => j ? a.lineTo(p[0], p[1]) : a.moveTo(p[0], p[1])); a.stroke(); }
      a.restore(); }
  }
}

// =====================================================================
//  系統：ESC 設定介面（音量分軌／語言 繁中・简体／按鍵設定／全螢幕／回到臥室）
// =====================================================================
let MUSG = null, SFXG = null, ROUTE = null;
const BIND_DEF = { left: 65, right: 68, up: 87, down: 83, jump: 32, atk: 74, skill: 75, dodge: 76 };
const BIND_NAME = { left: '左移', right: '右移', up: '上／前進（第三章）・也可跳', down: '下／後退（第三章）', jump: '跳躍', atk: '普攻', skill: '火鳳凰', dodge: '閃避' };
const BIND_CHAR = { 65: 'a', 68: 'd', 87: 'w', 83: 's', 32: ' ', 74: 'j', 75: 'k', 76: 'l' };
const SET = { open: false, tab: 'vol', vol: { master: 1, music: .8, sfx: .9 }, lang: 'zh-Hant', bind: Object.assign({}, BIND_DEF), wait: null, el: null, _hm: false };
try { const sv = JSON.parse(localStorage.getItem('ztsy_settings') || 'null'); if (sv) { Object.assign(SET.vol, sv.vol || {}); if (sv.lang) SET.lang = sv.lang; if (sv.bind) Object.assign(SET.bind, sv.bind); } } catch (e) {}
function setSave() { try { localStorage.setItem('ztsy_settings', JSON.stringify({ vol: SET.vol, lang: SET.lang, bind: SET.bind })); } catch (e) {} }

// ---------- 音量：音樂 / 音效兩條分軌 ----------
function audBus() { if (!AC || MUSG) return; MUSG = AC.createGain(); SFXG = AC.createGain(); MUSG.connect(MG); SFXG.connect(MG); volApply(); }
function volApply() { if (MG) MG.gain.value = MUTE ? 0 : .35 * SET.vol.master; if (MUSG) MUSG.gain.value = SET.vol.music; if (SFXG) SFXG.gain.value = SET.vol.sfx; }

// ---------- 按鍵：實體按鍵追蹤 + 自訂綁定 ----------
const PK = new Set();
function kd(c) { for (const a in BIND_DEF) if (BIND_DEF[a] === c) return PK.has(SET.bind[a]); return PK.has(c); }
function keyRemap() {                                              // 只在戰鬥／移動時把自訂按鍵翻成預設按鍵
  if (!['battle', 'nb', 'run', 'z3', 'tr'].includes(st)) return;
  const c = keyCode;
  for (const a in SET.bind) if (SET.bind[a] === c) { const d = BIND_DEF[a]; keyCode = d; key = BIND_CHAR[d]; return; }
  for (const a in BIND_DEF) if (BIND_DEF[a] === c) { keyCode = 0; key = ''; return; }   // 預設鍵已被改走 → 不再觸發
}
function keyName(c) {
  const M0 = { 32: '空白', 16: 'Shift', 17: 'Ctrl', 18: 'Alt', 13: 'Enter', 9: 'Tab', 37: '←', 38: '↑', 39: '→', 40: '↓', 188: ',', 190: '.', 191: '/', 186: ';', 222: "'", 219: '[', 221: ']', 189: '-', 187: '=' };
  if (M0[c]) return M0[c]; if ((c >= 48 && c <= 57) || (c >= 65 && c <= 90)) return String.fromCharCode(c); if (c >= 96 && c <= 105) return '數字鍵' + (c - 96); return '鍵' + c;
}

// ---------- 語言：繁體中文 / 简体中文（畫布文字與網頁文字都會轉換） ----------
const T2S_T = "並亂亞佈來俠倉個們倖倫側偵傑備傳傷傾價億優儲兇內兩凍別刪則剛創劃劇劉劍動務勝勞勢勵匯區協卻呂員問啞啟喚單嗎嗚嘆嘗嘩噴噸嚴國圍圓圖團報場塊塵墊墜壇壓壞壯夠夢夾奮妝媽嬋孫學實寫寬寶將專對導層屬峽嶽師帶幀幣幫幹幾庫廁廂廚廠廢廣廬廳張強彈彎彙徑從復徹恆悶惡態慘慣憂憑憤憲憶應懷懸戰戲戶捨捲掃掛換揮損搖搶撐撲擁擇擊擋據擠擴擺攔攤敗敵數斬斷時晝暈暢暫曉書會東柵桿條棄業極槃構槍樂樑樓標樣機橫檔檢檻櫃櫻欄權歐歡歷歸殘殺毀氣氫決沒淚淵淺渙減測渾湊湧湯準溝溫滅滸滾滿漢漲漸潤澤濃濕濾瀏灑灣為無煉煙熱燈燒營燭燼爍爐爭爾牆狀狹獄獎獨獲獵獻現環產甦畢畫異當疊瘋癒發皺盡監盤眾睜瞼矯確碼磚礦禦禪禮禱稅稜種稱積穩穫窮竄筆節範築簡簣簷籃籌籠紀約紅紋紐純紙級紮細紹終組結絕給統絲經綜綠綢維網緊緋線緣編緩緯練緻縛縫縮縱縷總績織繞繩繪繫繳繼續纏纜罷羅義習聖聞聯聰聲聽脫脹腳膚膠膩臉臟臥臨臺與興舉舊艱莊莖華萬葉蒼蓋蔔藍藝藥蘇蘋蘿處虛號虧螢蟲術衛衝補裝裡製複襲見規視親覺覽觀觸計訊記訪設許詛詞試詩話該詳誌認語誠誤說誰調談請論諷諸講謝謹證識護讀變讓豎貓貝負財貨貪貫責買費貼資賞賢賦質賭賺購賽贏趕趙跡蹤躍軀車軌軍軟軸軾較載輔輕輝輪輸轉轟辦迴這連週進遊運過達違遜遞遠適遲遷選遺還邊鄉醫釋針釦鈕鈴鈸鉛鉸銀銅銳銷鋪鋸鋼錄錐錢錯錶鍊鍛鍵鎖鎧鎮鏈鏟鏡鐘鐵鑑鑽長門閃閉開間閱闊關陣陰陸陽階際隨險隱隻雖雙雜離難雲電霧靄靈靜鞏韓響頁頂項順須預頓領頭頸顆題額顎顏願類顧顫顯風飄飛飢飲飾養餓餘饒馬馳駛駭騎騙騫騰驗體髮鬆鬍鬢鬥魚魯鯊鯨鰓鱗鱷鳥鳳鳴鸛麥麵麼黃點齊齋齒齡龍於後著";
const T2S_S = "并乱亚布来侠仓个们幸伦侧侦杰备传伤倾价亿优储凶内两冻别删则刚创划剧刘剑动务胜劳势励汇区协却吕员问哑启唤单吗呜叹尝哗喷吨严国围圆图团报场块尘垫坠坛压坏壮够梦夹奋妆妈婵孙学实写宽宝将专对导层属峡岳师带帧币帮干几库厕厢厨厂废广庐厅张强弹弯汇径从复彻恒闷恶态惨惯忧凭愤宪忆应怀悬战戏户舍卷扫挂换挥损摇抢撑扑拥择击挡据挤扩摆拦摊败敌数斩断时昼晕畅暂晓书会东栅杆条弃业极槃构枪乐梁楼标样机横档检槛柜樱栏权欧欢历归残杀毁气氢决没泪渊浅涣减测浑凑涌汤准沟温灭浒滚满汉涨渐润泽浓湿滤浏洒湾为无炼烟热灯烧营烛烬烁炉争尔墙状狭狱奖独获猎献现环产苏毕画异当叠疯愈发皱尽监盘众睁睑矫确码砖矿御禅礼祷税棱种称积稳获穷窜笔节范筑简篑檐篮筹笼纪约红纹纽纯纸级扎细绍终组结绝给统丝经综绿绸维网紧绯线缘编缓纬练致缚缝缩纵缕总绩织绕绳绘系缴继续缠缆罢罗义习圣闻联聪声听脱胀脚肤胶腻脸脏卧临台与兴举旧艰庄茎华万叶苍盖卜蓝艺药苏苹萝处虚号亏萤虫术卫冲补装里制复袭见规视亲觉览观触计讯记访设许诅词试诗话该详志认语诚误说谁调谈请论讽诸讲谢谨证识护读变让竖猫贝负财货贪贯责买费贴资赏贤赋质赌赚购赛赢赶赵迹踪跃躯车轨军软轴轼较载辅轻辉轮输转轰办回这连周进游运过达违逊递远适迟迁选遗还边乡医释针扣钮铃钹铅铰银铜锐销铺锯钢录锥钱错表链锻键锁铠镇链铲镜钟铁鉴钻长门闪闭开间阅阔关阵阴陆阳阶际随险隐只虽双杂离难云电雾霭灵静巩韩响页顶项顺须预顿领头颈颗题额颚颜愿类顾颤显风飘飞饥饮饰养饿余饶马驰驶骇骑骗骞腾验体发松胡鬓斗鱼鲁鲨鲸鳃鳞鳄鸟凤鸣鹳麦面么黄点齐斋齿龄龙于后着";
let T2S = null; const LCACHE = new Map();
function toS(s) { if (!T2S) { T2S = new Map(); for (let i = 0; i < T2S_T.length; i++) T2S.set(T2S_T[i], T2S_S[i]); } let o = ''; for (const c of s) o += T2S.get(c) || c; return o; }
function L10(s) { if (SET.lang !== 'zh-Hans' || typeof s !== 'string') return s; let r = LCACHE.get(s); if (r === undefined) { r = toS(s); if (LCACHE.size > 6000) LCACHE.clear(); LCACHE.set(s, r); } return r; }
if (typeof CanvasRenderingContext2D !== 'undefined') { const P2 = CanvasRenderingContext2D.prototype; for (const fn of ['fillText', 'strokeText', 'measureText']) { const o = P2[fn]; P2[fn] = function (s, ...a) { return o.call(this, L10(s), ...a); }; } }
function langNode(n) {
  if (n.nodeType === 3) { const v = n.nodeValue; if (!v || !/[一-鿿]/.test(v)) return;
    if (SET.lang === 'zh-Hans') { if (n._zs === v) return; n._zt = v; const s = toS(v); n._zs = s; if (s !== v) n.nodeValue = s; }
    else if (n._zt !== undefined && n._zs === v) { n._zs = undefined; n.nodeValue = n._zt; } }
  else if (n.childNodes) n.childNodes.forEach(langNode);
}
function langApply() { if (typeof document === 'undefined' || !document.body) return; langNode(document.body); }
if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
  const mo = new MutationObserver(ms => { if (SET.lang !== 'zh-Hans') return; for (const m of ms) { if (m.type === 'characterData') langNode(m.target); else m.addedNodes.forEach(langNode); } });
  const go = () => { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); langApply(); };
  if (document.body) go(); else window.addEventListener('DOMContentLoaded', go);
}

// ---------- 全螢幕（Chrome / Edge 會鎖住 ESC，短按 ESC 打開設定、長按才離開全螢幕） ----------
function fsToggle() {
  const d = document;
  if (!d.fullscreenElement) { const p = d.documentElement.requestFullscreen ? d.documentElement.requestFullscreen() : null;
    if (p && p.then) p.then(() => { try { if (navigator.keyboard && navigator.keyboard.lock) navigator.keyboard.lock(['Escape']); } catch (e) {} }).catch(() => {}); }
  else { try { if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock(); } catch (e) {} if (d.exitFullscreen) d.exitFullscreen(); }
}

// ---------- 回到大廳（3D 臥室）：放棄這一章目前的進度 ----------
function hubAbort() {
  setOpen(false);
  if (typeof showHub3D !== 'function') { reset(); return; }
  HUBCH = 0; reset(); st = 'hub'; FD = 0;
  try { hubActiveInteract = null; for (const k in hubKeys) hubKeys[k] = false; } catch (e) {}
  setTimeout(() => showHub3D(), 250);
}

// ---------- 設定介面（HTML 疊在最上層，3D 臥室裡也能開） ----------
function setBuild() {
  if (SET.el || typeof document === 'undefined') return SET.el;
  const css = document.createElement('style');
  css.textContent = `#set-ov{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(6,3,16,.72);backdrop-filter:blur(3px);font-family:'Noto Sans TC','Microsoft JhengHei',sans-serif}
  #set-ov .sb{width:min(560px,92vw);max-height:88vh;overflow:auto;background:linear-gradient(#1d1436,#120c24);border:2px solid #6a4ac8;border-radius:14px;box-shadow:0 0 40px rgba(140,90,255,.35);color:#f2ecff;padding:18px 22px}
  #set-ov h2{margin:0 0 10px;font-size:22px;color:#ffd24a;letter-spacing:2px}
  #set-ov .tabs{display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap}
  #set-ov .tab{flex:1;min-width:90px;padding:8px 6px;border-radius:8px;border:1px solid #4a3a7a;background:#22183f;color:#cfc8ff;cursor:pointer;font-size:14px}
  #set-ov .tab.on{background:#6a4ac8;color:#fff;border-color:#a88aff}
  #set-ov .row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 4px;border-bottom:1px solid #2c2250;font-size:15px}
  #set-ov input[type=range]{width:55%;accent-color:#ffd24a}
  #set-ov .btn{padding:8px 14px;border-radius:8px;border:1px solid #6a4ac8;background:#2a1f52;color:#fff;cursor:pointer;font-size:14px}
  #set-ov .btn:hover{background:#4a3590} #set-ov .btn.gold{background:#a07a1a;border-color:#ffd24a} #set-ov .btn.red{background:#7a2030;border-color:#ff6a7a}
  #set-ov .row>span:first-child{flex:1} #set-ov .key{min-width:74px;text-align:center;padding:6px 10px;border-radius:6px;background:#0f0a20;border:1px solid #6a4ac8;color:#ffd24a;font-weight:bold}
  #set-ov .note{font-size:12.5px;color:#a89ad8;margin-top:8px;line-height:1.6}
  #set-ov .foot{margin-top:12px;text-align:center;font-size:12.5px;color:#8a7ab8}`;
  document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'set-ov';
  el.innerHTML = `<div class="sb"><h2>⚙ 設定</h2><div class="tabs"></div><div class="body"></div><div class="foot">按 ESC 返回遊戲</div></div>`;
  el.addEventListener('mousedown', e => { if (e.target === el) setOpen(false); });
  document.body.appendChild(el); SET.el = el; return el;
}
function setOpen(v) {
  const el = setBuild(); if (!el) return;
  SET.open = v; SET.wait = null; el.style.display = v ? 'flex' : 'none'; PK.clear();
  if (typeof hubModalOpen !== 'undefined') { if (v) { SET._hm = hubModalOpen; hubModalOpen = true; try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) {} } else hubModalOpen = SET._hm || false; }
  if (v) setRender();
}
function setRender() {
  const el = SET.el; if (!el) return;
  const tabs = [['vol', '🔊 音量'], ['lang', '🌐 語言'], ['ctrl', '🎮 操作'], ['sys', '🏠 系統']];
  el.querySelector('.tabs').innerHTML = tabs.map(([k, n]) => `<button class="tab ${SET.tab === k ? 'on' : ''}" data-t="${k}">${n}</button>`).join('');
  el.querySelectorAll('.tab').forEach(b => b.onclick = () => { SET.tab = b.dataset.t; SET.wait = null; setRender(); });
  const body = el.querySelector('.body'); let h = '';
  if (SET.tab === 'vol') {
    for (const [k, n] of [['master', '主音量'], ['music', '音樂'], ['sfx', '音效']]) h += `<div class="row"><span>${n}</span><input type="range" min="0" max="100" value="${Math.round(SET.vol[k] * 100)}" data-v="${k}"><span style="width:38px;text-align:right">${Math.round(SET.vol[k] * 100)}</span></div>`;
    h += `<div class="row"><span>靜音（M 鍵）</span><button class="btn" id="set-mute">${MUTE ? '已靜音・點我恢復' : '點我靜音'}</button></div>`;
  } else if (SET.tab === 'lang') {
    h += `<div class="row"><span>繁體中文</span><button class="btn ${SET.lang === 'zh-Hant' ? 'gold' : ''}" data-l="zh-Hant">${SET.lang === 'zh-Hant' ? '✔ 使用中' : '切換'}</button></div>`;
    h += `<div class="row"><span>简体中文</span><button class="btn ${SET.lang === 'zh-Hans' ? 'gold' : ''}" data-l="zh-Hans">${SET.lang === 'zh-Hans' ? '✔ 使用中' : '切换'}</button></div>`;
    h += `<div class="row"><span style="color:#8a7ab8">English</span><span style="color:#8a7ab8;font-size:13px">尚未支援（需要完整翻譯劇本）</span></div>`;
    h += `<div class="note">遊戲畫面、劇情對話、題目與 3D 臥室的文字都會即時轉換。</div>`;
  } else if (SET.tab === 'ctrl') {
    for (const a in BIND_DEF) h += `<div class="row"><span>${BIND_NAME[a]}</span><span class="key">${SET.wait === a ? '請按新按鍵…' : keyName(SET.bind[a])}</span><button class="btn" data-b="${a}">更改</button></div>`;
    h += `<div class="row"><span></span><button class="btn red" id="set-bdef">恢復預設</button></div>`;
    h += `<div class="note">方向鍵 ←↑→↓ 永遠可以移動；Shift 永遠可以閃避。改鍵時按 ESC 取消。若新按鍵已被其他動作使用，兩者會互換。</div>`;
  } else {
    h += `<div class="row"><span>畫質</span><span>` + ['auto', 'high', 'mid', 'low'].map(q => `<button class="btn ${PERF.q === q ? 'gold' : ''}" data-q="${q}">${{ auto: '自動', high: '高', mid: '中', low: '低' }[q]}</button>`).join(' ') + `</span></div>`;
    h += `<div class="row"><span>顯示 FPS（目前約 ${Math.round(PERF.fps)}，畫質${['低', '中', '高'][PERF.lvl]}）</span><button class="btn" id="set-fps">${PERF.show ? '關閉' : '開啟'}</button></div>`;
    h += `<div class="note">覺得卡就選「中」或「低」。「自動」會在幀數偏低時自己往下調。</div>`;
    h += `<div class="row"><span>繼續遊戲</span><button class="btn gold" id="set-back">返回（ESC）</button></div>`;
    h += `<div class="row"><span>全螢幕（F 鍵）</span><button class="btn" id="set-fs">${document.fullscreenElement ? '離開全螢幕' : '進入全螢幕'}</button></div>`;
    if (st !== 'hub' && st !== 'title' && typeof showHub3D === 'function') h += `<div class="row"><span>回到大廳（3D 臥室）</span><button class="btn red" id="set-hub">回臥室</button></div><div class="note">回臥室會放棄這一章目前的進度；之前通關累積的能力會保留。</div>`;
    h += `<div class="note">Chrome／Edge 全螢幕時：短按 ESC 打開設定，長按 ESC 才會離開全螢幕。其他瀏覽器按 ESC 一定會先離開全螢幕（瀏覽器的規定），再按一次才會打開設定。</div>`;
  }
  body.innerHTML = h;
  body.querySelectorAll('input[data-v]').forEach(r => r.oninput = () => { SET.vol[r.dataset.v] = r.value / 100; r.nextElementSibling.textContent = r.value; volApply(); setSave(); });
  const q = id => body.querySelector('#' + id);
  if (q('set-mute')) q('set-mute').onclick = () => { MUTE = !MUTE; volApply(); setRender(); };
  body.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { SET.lang = b.dataset.l; LCACHE.clear(); setSave(); langApply(); setRender(); });
  body.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { SET.wait = b.dataset.b; setRender(); });
  if (q('set-bdef')) q('set-bdef').onclick = () => { SET.bind = Object.assign({}, BIND_DEF); setSave(); setRender(); };
  if (q('set-back')) q('set-back').onclick = () => setOpen(false);
  if (q('set-fs')) q('set-fs').onclick = () => { fsToggle(); setTimeout(setRender, 300); };
  if (q('set-hub')) q('set-hub').onclick = () => hubAbort();
  body.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { perfSet(b.dataset.q); setRender(); });
  if (q('set-fps')) q('set-fps').onclick = () => { PERF.show = !PERF.show; perfSave(); setRender(); };
  if (SET.lang === 'zh-Hans') langNode(el);
}
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('keydown', e => {
    if (SET.wait) { e.preventDefault(); e.stopPropagation();
      if (e.key !== 'Escape') { const c = e.keyCode, a = SET.wait; for (const o in SET.bind) if (o !== a && SET.bind[o] === c) SET.bind[o] = SET.bind[a]; SET.bind[a] = c; setSave(); }
      SET.wait = null; setRender(); return; }
    if (e.key === 'Escape') {
      if (!SET.open) {
        if (typeof hubModalOpen !== 'undefined' && hubModalOpen) return;          // 3D 臥室的視窗：讓它自己關
        if (typeof IMP !== 'undefined' && IMP.open) return;                         // 題庫視窗
        if (st === 'title' && typeof COVER !== 'undefined' && COVER.page !== 'main') return;   // 封面的子頁面
      }
      e.preventDefault(); e.stopPropagation(); setOpen(!SET.open); return;
    }
    if (SET.open) { e.stopPropagation(); return; }
    PK.add(e.keyCode);
  }, true);
  window.addEventListener('keyup', e => { PK.delete(e.keyCode); }, true);
  window.addEventListener('blur', () => PK.clear());
}

// =====================================================================
//  第一章：列車車廂（一節車廂＝一個節點）＋ 傳送黑洞（戰鬥在異空間進行，打完傳回車廂）
//  背景分層：窗外（天空 → 遠山 → 丘陵村燈 → 近樹 → 電線桿，越近越快）→ 車廂內牆 → 座椅與道具 → 角色 → 前景椅背剪影
// =====================================================================
const TRN = { on: false, done: false, started: false, nx: 150, theme: 'A', boss: false, door: 0 };
let ARENA = false, WARP = null;
const TRN_WX = [18, 86, 154, 222];
const TRN_TH = {
  A: { n: '客車', wall: '#5a4636', wall2: '#46362a', trim: '#c9a35a', seat: '#2f4f8a', seat2: '#22396a', cur: '#8a2f3a', lamp: '255,214,150', night: 0 },
  E: { n: '行李車', wall: '#3d3a33', wall2: '#2c2a25', trim: '#8a7a5a', seat: '#5a4630', seat2: '#43331f', cur: '#4a4a3a', lamp: '255,200,140', night: .35 },
  B: { n: '貨車・空間裂隙', wall: '#2e2a3a', wall2: '#221f2c', trim: '#6a5a8a', seat: '#3a3346', seat2: '#2a2534', cur: '#3a2a4a', lamp: '200,170,255', night: .55 },
  C: { n: '臥鋪車', wall: '#5e4232', wall2: '#4a3324', trim: '#d0a060', seat: '#7a3a2a', seat2: '#5a2a1e', cur: '#a0603a', lamp: '255,190,120', night: .2 },
  S: { n: '餐車', wall: '#62402e', wall2: '#4c3122', trim: '#e0b060', seat: '#8a2a2a', seat2: '#6a1e1e', cur: '#b04040', lamp: '255,220,160', night: 0 },
  X: { n: '車頭前・魔方黑洞', wall: '#2a1a2a', wall2: '#1c111c', trim: '#a04a6a', seat: '#3a2030', seat2: '#2a1622', cur: '#4a1a2a', lamp: '255,110,110', night: .7 }
};
const trTh = () => TRN_TH[TRN.boss ? 'X' : TRN.theme] || TRN_TH.A;
function trainStart() { TRN.on = true; mi = 0; M = null; trainCar(); st = 'tr'; FD = 1; }
function trainCar() {
  const n = NODES[mi]; TRN.boss = !n; TRN.theme = n ? n.t : 'X'; TRN.done = false; TRN.started = false; TRN.door = 0;
  P.x = 16; P.y = GY; P.vy = 0; P.face = 1; P.sw = -1; P.cast = -1; P.mv = 0; parts = []; En = []; proj = []; Bl = [];
  BN = '第 ' + (mi + 1) + ' 節車廂・' + trTh().n; bannerT = 1.5;
}
function updTrain(dt) {
  const L = kd(65) || kd(LEFT_ARROW), Rr = kd(68) || kd(RIGHT_ARROW); P.mv = Rr - L; if (P.mv) P.face = P.mv;
  P.x = constrain(P.x + P.mv * 70 * (1 + (P.spd || 0)) * dt, 8, TRN.done ? W + 6 : W - 22);
  P.vy += 420 * dt; P.y += P.vy * dt; if (P.y >= GY) { P.y = GY; P.vy = 0; P.jc = 0; }
  P.en = Math.min(P.men, P.en + (1.5 + P.er) * dt); P.inv = Math.max(0, P.inv - dt);
  if (!TRN.started && !TRN.done && Math.abs(P.x - TRN.nx) < 12) trainNodeStart();
  if (TRN.done && P.x > W - 6) { FD = 1; sfx('tele'); if (!TRN.boss) { mi++; trainCar(); } }
}
function trainNodeStart() {
  TRN.started = true; P.mv = 0;
  if (TRN.boss) { warpIn(() => { ARENA = true; st = 'battle'; BN = '魔方決戰！'; bannerT = 1.6; M = null; B.cd = 2; P.x = 30; P.y = GY; P.vy = 0; P.face = 1; FD = 1; sfx('tele'); }); return; }
  if (NODES[mi].t === 'B') { warpIn(() => startNode()); return; }
  P.x = 26; P.face = 1; st = 'mini'; startNode();     // 主角退到一旁，看著投影幕
}
function trainNodeDone(wasMys) {
  M = null; TRN.done = true; BN = '車廂通過！'; bannerT = 1.2;
  if (wasMys) { st = 'warp'; WARP = { mode: 'out', t: 0, x: TRN.nx, then: () => { st = 'tr'; } }; P.x = TRN.nx; P.y = GY; FD = 1; }
  else st = 'tr';
}
function warpIn(then) { st = 'warp'; WARP = { mode: 'in', t: 0, x: TRN.nx, x0: P.x, then }; sfx('tele'); }
function trainBossWon() { st = 'warp'; WARP = { mode: 'win', t: 0, x: TRN.nx, then: () => cutStart('ch1end') }; }
function updWarp(rdt) {
  const w = WARP; if (!w) return; w.t += rdt;
  if (w.mode === 'in') { if (w.t > .5 && Math.random() < rdt * 30) sh = Math.max(sh, 1.5); if (w.t >= 1.8) { WARP = null; TEAR = .5; w.then(); } }
  else if (w.mode === 'win' && w.t >= 1.4) { ARENA = false; MYS = false; Bl = []; En = []; proj = []; P.x = TRN.nx; P.y = GY; FD = 1; TEAR = .5; WARP = { mode: 'out', t: 0, x: TRN.nx, then: w.then }; sfx('tele'); }
  else if (w.mode === 'out' && w.t >= 1.5) { WARP = null; P.x = Math.min(W - 30, TRN.nx + 26); P.y = GY; P.vy = 0; w.then(); }
}
function drawPlayerW() {                                          // 被黑洞吸進去 / 吐出來時的主角（縮放 + 旋轉）
  const w = WARP; if (!w || w.mode === 'win') { drawPlayer(); return; }
  const hy = GY - 26;
  if (w.mode === 'in') { const k = constrain((w.t - .5) / .9, 0, 1); if (k >= 1) return; const px = w.x0 + (w.x - w.x0) * k * k, py = P.y - 10 + (hy - P.y + 10) * k * k;
    push(); translate(px, py); rotate(k * k * 9); scale(1 - k * .95); translate(-P.x, -(P.y - 10)); drawPlayer(); pop(); }
  else { const k = constrain((w.t - .25) / .8, 0, 1); if (k <= 0) return; const px = w.x + 26 * k, py = hy + (GY - 10 - hy) * k - Math.sin(k * Math.PI) * 14;
    push(); translate(px, py); rotate((1 - k) * -6); scale(.05 + .95 * k); translate(-P.x, -(P.y - 10)); drawPlayer(); pop(); }
}

// ---------- 傳送黑洞 ----------
function drawBH(x, y, r, pw) {
  if (r <= .5) return; const a = drawingContext;
  lightBloom(x, y, r * 3.4, .55 * pw, '215,150,255', '110,40,200');
  a.save(); a.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 70; k++) { const u = (t * .7 + hs(k * 1.7)) % 1, rr = r * (3.6 - 2.5 * u), an = k * 2.399 + u * 6 + t * 1.5; a.globalAlpha = u * .8 * pw; fill(k % 3 ? '#c890ff' : '#ffb070'); rect(x + Math.cos(an) * rr, y + Math.sin(an) * rr * .55, 1.3, 1.3); }
  const disk = front => { for (let k = 0; k < 110; k++) { const an = k / 110 * TWO_PI + t * 2.4, s = Math.sin(an); if ((s > 0) !== front) continue; const rr = r * (1.25 + .4 * hs(k * 3.3));
    a.globalAlpha = (front ? .95 : .5) * pw; fill(front ? (k % 4 ? '#ffd8a0' : '#ffffff') : '#b070ff'); rect(x + Math.cos(an) * rr - .8, y + s * rr * .3 - .5, front ? 2.2 : 1.6, 1); } };
  disk(false); a.restore(); a.globalAlpha = 1;
  fill('#000000'); ellipse(x, y, r * 2, r * 2);
  noFill(); stroke(255, 232, 205, 210 * pw); strokeWeight(.8); ellipse(x, y, r * 2 + 1.5, r * 2 + 1.5); stroke(190, 120, 255, 120 * pw); strokeWeight(1.8); ellipse(x, y, r * 2 + 4.5, r * 2 + 4.5); noStroke();
  a.save(); a.globalCompositeOperation = 'lighter'; disk(true); a.restore(); a.globalAlpha = 1;
}
function warpR() {                                               // 黑洞目前的大小
  const w = WARP; if (TRN.boss && !ARENA) return w && w.mode === 'out' ? 24 * Math.max(0, 1 - w.t / 1.5) : 18 + 2 * Math.sin(t * 3) + (w && w.mode === 'in' ? Math.min(12, w.t * 9) : 0);
  if (!w) return 0; if (w.mode === 'in') return 26 * Math.min(1, w.t / .6) + (w.t > 1.4 ? (w.t - 1.4) * 40 : 0); if (w.mode === 'out') return 26 * Math.max(0, 1 - Math.max(0, w.t - .3) / 1.2); return 0;
}

// ---------- 車廂背景（多層視差） ----------
function drawTrainIn(rdt) {
  const th = trTh(), a = drawingContext, rock = Math.sin(t * 7.3) * .5 + (hs(Math.floor(t * 1.3)) > .86 ? Math.sin(t * 40) * .7 : 0), tun = (t % 17) < 1.7;
  // 第 1 層：窗外（越近的景物捲得越快）
  image(sky, 0, 0, W, H);
  for (let x = 0; x < W; x++) { let u = x + t * 6, h = pk(u, 90) * .6 + pk(u + 23, 37) * .4, tp = Math.floor(64 - h * 26); R(null, x, tp, 1, 84 - tp, '#4a3168'); R(null, x, tp, 1, 1, '#c882b2');
    u = x + t * 26; h = pk(u, 50) * .6 + pk(u + 9, 19) * .4; tp = Math.floor(72 - h * 14); R(null, x, tp, 1, 84 - tp, '#2e2248'); }
  a.globalAlpha = .16; R(null, 0, 56, W, 16, '#e88898'); a.globalAlpha = 1;
  for (let i = 0; i < 16; i++) { const x = mod(i * 47 - t * 26, W + 40) - 20; a.globalAlpha = .55 + .45 * Math.sin(t * 3 + i); R(null, x, 70 + (i % 3), 1, 1, '#ffd890'); } a.globalAlpha = 1;
  for (let i = 0; i < 14; i++) { const x = mod(i * 29 - t * 150, W + 60) - 30, hh = 14 + hs(i * 2.7) * 14; fill('#1a1230'); triangle(x - 7, 82, x + 7, 82, x, 82 - hh); triangle(x - 5, 82 - hh * .45, x + 5, 82 - hh * .45, x, 82 - hh * 1.05); }
  for (let i = 0; i < 3; i++) { const x = mod(i * 110 - t * 430, W + 110) - 55; R(null, x, 28, 3, 56, '#0e0a18'); R(null, x - 5, 35, 13, 2, '#0e0a18'); }
  stroke(20, 14, 30, 230); strokeWeight(.6); noFill(); for (let w2 = 0; w2 < 2; w2++) { beginShape(); for (let x = 0; x <= W; x += 6) vertex(x, 36 + w2 * 3 + Math.sin(mod(x + t * 430, 110) / 110 * Math.PI) * 4); endShape(); } noStroke();
  for (let k = 0; k < 6; k++) { const sx = W - mod(t * (380 + k * 60) + k * 71, W + 60); a.globalAlpha = .14; R(null, sx, 40 + k * 6, 14 + k * 4, 1, '#ffe4c4'); } a.globalAlpha = 1;
  if (th.night) { a.globalAlpha = th.night; R(null, 0, 0, W, 90, '#0a0820'); a.globalAlpha = 1; }
  const rp = t % 46, rk = rp > 24 && rp < 40 ? Math.min(1, (rp - 24) / 2, (40 - rp) / 2) : 0;     // 偶爾下雨：斜雨＋玻璃上的雨滴
  if (rk > 0) { a.globalAlpha = .3 * rk; R(null, 0, 0, W, 90, '#20283a'); a.globalAlpha = 1; stroke(190, 210, 240, 120 * rk); strokeWeight(.6);
    for (let i = 0; i < (PERF.lvl ? 70 : 25); i++) { const x = mod(hs(i * 2.3) * W - t * 260, W), y = mod(hs(i * 4.1) * 90 + t * 200, 90); line(x, y, x - 7, y + 3); } noStroke();
    for (let i = 0; i < 34; i++) { const x = hs(i * 9.1) * W, y = 32 + mod(hs(i * 3.7) * 44 + t * (3 + hs(i) * 6), 44); a.globalAlpha = .5 * rk; R(null, x, y, 1, 2, '#cfe0ff'); R(null, x, y - 3, 1, 3, 'rgba(200,220,255,.3)'); } a.globalAlpha = 1; }
  if (tun) { const k = Math.min(1, (t % 17) / .2, (1.7 - t % 17) / .2); a.globalAlpha = .92 * k; R(null, 0, 0, W, 90, '#05030a'); a.globalAlpha = 1;
    for (let i = 0; i < 3; i++) { const x = mod(i * 96 - t * 600, W + 40) - 20; lightBloom(x, 40, 16, .7 * k, '255,190,110', '255,120,40'); } }
  // 第 2 層：車廂內牆（窗洞留空）
  push(); translate(0, rock);
  R(null, 0, 0, W, 32, th.wall); R(null, 0, 76, W, GY - 76, th.wall2);
  for (let i = 0; i <= 4; i++) { const x0 = i === 0 ? 0 : TRN_WX[i - 1] + 46, x1 = i === 4 ? W : TRN_WX[i]; R(null, x0, 32, x1 - x0, 44, th.wall); }
  R(null, 0, 0, W, 10, '#1c1420'); for (let x = 0; x < W; x += 24) R(null, x, 7, 12, 2, '#2a2030'); R(null, 0, 10, W, 1, th.trim);
  for (let x = 6; x < W; x += 12) { a.globalAlpha = .2; R(null, x, 12, 1, 18, '#000000'); R(null, x, 80, 1, 24, '#000000'); } a.globalAlpha = 1;
  R(null, 0, 76, W, 2, th.trim); R(null, 0, 104, W, 4, '#1a1016');
  for (const x of TRN_WX) {
    fill(255, 255, 255, 18); quad(x + 8, 32, x + 16, 32, x + 6, 76, x, 76); quad(x + 30, 32, x + 34, 32, x + 26, 76, x + 22, 76);
    R(null, x - 2, 30, 50, 2, th.trim); R(null, x - 2, 76, 50, 2, th.trim); R(null, x - 2, 30, 2, 48, th.trim); R(null, x + 46, 30, 2, 48, th.trim); R(null, x + 22, 32, 2, 44, '#2a2028');
    R(null, x - 1, 32, 6, 44, th.cur); R(null, x + 41, 32, 6, 44, th.cur); R(null, x - 1, 32, 48, 4, th.cur); for (let k = 0; k < 6; k++) R(null, x - 1 + k * 8, 35, 4, 2, th.cur);
    R(null, x + 1, 32, 1, 44, 'rgba(0,0,0,.25)'); R(null, x + 44, 32, 1, 44, 'rgba(0,0,0,.25)'); R(null, x - 1, 54, 7, 2, th.trim); R(null, x + 40, 54, 7, 2, th.trim);
  }
  R(null, 0, 22, W, 1, th.trim); for (let x = 4; x < W; x += 8) R(null, x, 22, 1, 3, th.trim);
  for (let i = 0; i < 7; i++) { const bx = 8 + i * 40 + hs(i) * 10, bw = 12 + hs(i * 2) * 9, bc = ['#7a4a2a', '#3a5a7a', '#6a2a3a', '#4a6a3a'][i % 4]; R(null, bx, 14, bw, 8, bc); R(null, bx, 14, bw, 1, 'rgba(255,255,255,.2)'); R(null, bx + bw / 2 - 2, 12, 4, 2, th.trim); }
  for (let x = 24; x < W; x += 28) { const an = Math.sin(t * 7.3 + x * .07) * .14, ex = x + Math.sin(an) * 12; stroke(th.trim); strokeWeight(.7); line(x, 11, ex, 23); noStroke(); noFill(); stroke(th.trim); strokeWeight(.9); ellipse(ex, 25, 4, 4); noStroke(); }
  const fl = (TRN.theme === 'B' || TRN.boss) ? (hs(Math.floor(t * 11)) > .78 ? .25 : 1) : 1;
  for (const lx of [52, 144, 236]) { R(null, lx - 6, 10, 12, 3, th.trim); R(null, lx - 4, 13, 8, 2, '#fff2d0'); lightBloom(lx, 15, 24, .4 * fl, th.lamp, th.lamp);
    a.save(); a.globalCompositeOperation = 'lighter'; fill('rgba(' + th.lamp + ',' + (.06 * fl) + ')'); triangle(lx - 4, 15, lx - 34, GY, lx + 34, GY); a.restore(); }
  // 第 3 層：座椅與車廂道具
  trainProps(th);
  // 地板（透視木紋 + 地毯 + 燈光倒影）
  R(null, 0, GY, W, H - GY, '#2a1c1a'); R(null, 0, GY, W, 7, th.cur); R(null, 0, GY, W, 1, 'rgba(255,255,255,.15)');
  stroke(0, 0, 0, 50); strokeWeight(.6); for (let k = -9; k <= 9; k++) line(144 + k * 16, GY + 7, 144 + k * 52, H); noStroke();
  for (let y = GY + 12; y < H; y += 9) { a.globalAlpha = .12; R(null, 0, y, W, 1, '#000000'); } a.globalAlpha = 1;
  for (const lx of [52, 144, 236]) lightBloom(lx, GY + 16, 22, .18 * fl, th.lamp, th.lamp);
  { a.save(); a.globalCompositeOperation = 'lighter';                // 窗光投在地板上（電線桿掠過時會閃一下暗影）
    for (const x of TRN_WX) { const pole = Math.abs(mod(x + 23 + t * 430, 110) - 55) < 8 ? .35 : 1, k2 = (tun ? .15 : 1) * (1 - th.night * .7) * pole;
      fill('rgba(255,190,130,' + (.07 * k2) + ')'); quad(x + 4, GY + 7, x + 44, GY + 7, x + 70, H, x + 14, H); fill('rgba(255,230,190,' + (.05 * k2) + ')'); quad(x + 10, GY + 7, x + 20, GY + 7, x + 34, H, x + 22, H); }
    a.restore(); }
  for (let x = 0; x < W; x += 16) { a.globalAlpha = .18; R(null, x, GY + 2, 8, 2, '#000000'); } a.globalAlpha = 1;
  // 兩端車門（通過節點後，右側車門滑開）
  const dO = TRN.done ? Math.min(1, TRN.door += rdt * 1.6) : 0;
  R(null, 0, 24, 10, GY - 24, '#1a1218'); R(null, 1, 26, 8, GY - 26, th.wall2); R(null, 3, 34, 4, 10, '#0a0812');
  R(null, W - 12, 24, 12, GY - 24, '#1a1218'); if (dO > 0) { R(null, W - 11, 26, 11, GY - 26, '#07050c'); lightBloom(W - 6, 66, 12 * dO, .5 * dO, '255,230,180', '255,170,80'); }
  R(null, W - 11 + dO * 10, 26, 10, GY - 26, th.wall2); R(null, W - 9 + dO * 10, 34, 5, 10, '#0a0812');
  R(null, W - 22, 14, 18, 6, TRN.done ? '#1f7a44' : '#7a1f2a'); R(null, W - 20, 16, 14, 2, TRN.done ? '#8affb0' : '#ff8a8a');
  trainMarker(th);
  pop();
}
function trainProps(th) {
  const k = TRN.boss ? 'X' : TRN.theme, a = drawingContext, skip = x => Math.abs(x + 12 - TRN.nx) < 34;
  if (k === 'A' || k === 'S' || k === 'X') for (let x = 16; x < W - 24; x += 36) { if (skip(x)) continue;
    if (k === 'S') { R(null, x, 88, 26, 3, '#f0e6d6'); R(null, x + 2, 91, 22, 5, '#d8ccb8'); R(null, x + 11, 91, 4, 17, '#3a2418'); R(null, x + 10, 82, 2, 6, '#e0b060'); lightBloom(x + 11, 82, 8, .5, '255,210,140', '255,160,60'); continue; }
    R(null, x, 84, 7, 24, th.seat); R(null, x, 84, 7, 2, th.seat2); R(null, x + 7, 96, 18, 6, th.seat2); R(null, x + 7, 96, 18, 1, 'rgba(255,255,255,.15)'); R(null, x + 9, 102, 2, 6, '#1a1016');
    if (k === 'A' && hs(x * .37) > .5) { R(null, x + 10, 84, 7, 12, '#20182a'); R(null, x + 11, 79, 6, 6, '#2a2034'); a.globalAlpha = .7; R(null, x + 13, 81, 2, 1, '#9a8ab8'); a.globalAlpha = 1; } }
  if (k === 'E' || k === 'B') for (let x = 14; x < W - 24; x += 30) { if (skip(x)) continue; const h = 12 + hs(x) * 12; R(null, x, GY - h, 22, h, k === 'B' ? '#3a3040' : '#6a4a2a'); R(null, x, GY - h, 22, 2, 'rgba(255,255,255,.12)'); R(null, x + 10, GY - h, 2, h, 'rgba(0,0,0,.3)');
    if (hs(x * 2.1) > .5) { R(null, x + 4, GY - h - 8, 14, 8, k === 'B' ? '#2c2434' : '#5a3a20'); } }
  if (k === 'C') for (let x = 14; x < W - 30; x += 46) { if (skip(x)) continue; R(null, x, 80, 40, 3, '#3a2418'); R(null, x, 96, 40, 3, '#3a2418'); R(null, x + 1, 76, 38, 4, '#e8dcc0'); R(null, x + 1, 92, 38, 4, '#e8dcc0'); R(null, x + 4, 74, 10, 3, '#f4ece0'); R(null, x + 4, 90, 10, 3, '#f4ece0'); R(null, x, 74, 2, 34, '#3a2418'); R(null, x + 38, 74, 2, 34, '#3a2418'); }
  if (k === 'X') { const al = .08 + .1 * Math.sin(t * 6); a.globalAlpha = al; R(null, 0, 0, W, GY, '#ff2030'); a.globalAlpha = 1; R(null, 136, 12, 16, 3, '#3a0a10'); R(null, 138, 13, 12, 2, Math.sin(t * 6) > 0 ? '#ff3040' : '#5a1018'); lightBloom(144, 14, 30, .5 * (Math.sin(t * 6) > 0 ? 1 : .2), '255,80,80', '255,30,40'); a.globalAlpha = 1; for (let i = 0; i < 5; i++) { stroke(20, 10, 20); strokeWeight(1.4); noFill(); line(i * 60, 10, i * 60 + 20, 34); line(i * 60 + 20, 34, i * 60 + 50, 12); noStroke(); } }
}
function trainMarker(th) {
  const x = TRN.nx, k = TRN.theme, a = drawingContext, pu = .5 + .5 * Math.sin(t * 4);
  const br = warpR(); if (br > 0) drawBH(x, GY - 26, br, 1);
  if (TRN.boss) return;
  if (k === 'A') { R(null, x - 9, GY - 32, 18, 32, '#2a2a3a'); R(null, x - 9, GY - 32, 18, 2, '#4a4a5e'); R(null, x - 7, GY - 29, 14, 10, TRN.done ? '#1a3a2a' : '#123a6a'); R(null, x - 6, GY - 28, 12, 8, TRN.done ? '#2a8a5a' : '#3aa0ff');
    if (!TRN.done) { R(null, x - 1, GY - 27, 3, 1, '#ffffff'); R(null, x + 1, GY - 26, 1, 2, '#ffffff'); R(null, x, GY - 24, 1, 1, '#ffffff'); R(null, x, GY - 22, 1, 1, '#ffffff'); lightBloom(x, GY - 24, 14, .4 + .2 * pu, '150,210,255', '60,140,255'); }
    R(null, x - 6, GY - 16, 12, 2, '#555566'); for (let i = 0; i < 3; i++) R(null, x - 5 + i * 4, GY - 12, 2, 2, ['#ff5a5a', '#ffd24a', '#5aff8a'][i]); }
  else if (k === 'E') { R(null, x - 11, GY - 18, 22, 18, '#5a3a20'); R(null, x - 11, GY - 18, 22, 3, '#7a5230'); R(null, x - 11, GY - 10, 22, 2, '#3a2412'); R(null, x - 2, GY - 15, 4, 5, '#c9a35a');
    if (!TRN.done) { lightBloom(x, GY - 14, 16, .45 + .25 * pu, '200,140,255', '120,60,220'); for (let i = 0; i < 4; i++) { a.globalAlpha = .7; R(null, x - 8 + i * 5, GY - 20 - ((t * 20 + i * 7) % 16), 1, 1, '#d8a8ff'); } a.globalAlpha = 1; } }
  else if (k === 'B') { if (!TRN.started) { lightBloom(x, GY - 26, 20, .5 + .3 * pu, '200,120,255', '110,40,200'); stroke(230, 190, 255); strokeWeight(1.3); noFill(); beginShape(); for (let i = 0; i <= 8; i++) vertex(x + (i % 2 ? 3 : -2) + Math.sin(t * 9 + i) * .8, GY - 46 + i * 5); endShape(); noStroke(); } }
  else if (k === 'C') { R(null, x - 14, GY - 6, 28, 6, '#3a2418'); R(null, x - 10, GY - 10, 8, 4, '#e8c070'); R(null, x + 3, GY - 12, 6, 6, '#c9a35a'); R(null, x + 4, GY - 11, 4, 4, '#fff0b0'); lightBloom(x + 6, GY - 9, 18, .55, '255,210,140', '255,150,60'); }
  else if (k === 'S') { R(null, x - 24, GY - 20, 48, 3, '#e0b060'); R(null, x - 22, GY - 17, 44, 17, '#5a3020'); for (let i = 0; i < 4; i++) R(null, x - 20 + i * 11, GY - 14, 8, 10, '#4a2618');
    R(null, x - 5, GY - 34, 10, 14, '#3a4a6a'); R(null, x - 4, GY - 42, 8, 8, '#e8c8a8'); R(null, x - 5, GY - 44, 10, 3, '#f4f4f4'); R(null, x - 2, GY - 39, 1, 1, '#2a1a10'); R(null, x + 1, GY - 39, 1, 1, '#2a1a10');
    R(null, x - 30, GY - 52, 22, 14, '#2a1a10'); R(null, x - 29, GY - 51, 20, 12, '#1c3a2a'); for (let i = 0; i < 3; i++) R(null, x - 27, GY - 49 + i * 4, 14, 1, '#e8f0c0'); }
  if (!TRN.started && !TRN.done) { const yy = GY - 56 + Math.sin(t * 4) * 2; fill('#ffd24a'); triangle(x - 3, yy, x + 3, yy, x, yy + 4); }
}
function trainFG() {                                              // 前景：最靠近鏡頭的一排椅背剪影 + 暗角
  const th = trTh(), rock = Math.sin(t * 7.3) * .5;
  dofOn();
  for (const x of [-8, 38, 200, 246]) { R(null, x, 146 + rock, 42, 20, '#0b0710'); R(null, x, 146 + rock, 42, 2, th.seat2); R(null, x + 3, 149 + rock, 36, 1, 'rgba(255,255,255,.07)'); }
  dofOff();
  lightVignette(TRN.boss || TRN.theme === 'B' ? .5 : .3);
}
function trainHud() {
  if (!TRN.on || RUN.on || (st !== 'tr' && st !== 'warp')) return;
  const th = trTh(), total = NODES.length + 1;
  tx('第 ' + Math.min(mi + 1, total) + ' / ' + total + ' 節車廂・' + th.n, 384, 20, 17, '#ffe6b0');
  for (let k = 0; k < total; k++) { const x = 384 + (k - (total - 1) / 2) * 22; fill(k < mi ? '#ffd24a' : k === mi ? '#ffffff' : '#4a3a5a'); rect(x - 7, 32, 14, 5, 2); }
  if (st === 'tr') { const sx = TRN.nx * 768 / W, sy = (GY - 64) * 432 / H;
    if (!TRN.done && !TRN.started) tx('▼ ' + (TRN.boss ? '魔方黑洞・最終決戰' : { A: '答題終端', E: '神祕木箱（事件）', B: '空間裂隙（戰鬥）', C: '休息', S: '餐車補給（商店）' }[TRN.theme]), sx, sy, 16, '#ffd24a');
    if (TRN.done) { drawingContext.globalAlpha = .6 + .4 * Math.sin(t * 6); tx('前往下一節車廂 ▶', 690, 230, 20, '#9fffb0'); drawingContext.globalAlpha = 1; } }
}

// ---------- 異空間的層次（戰鬥節點與魔方決戰共用） ----------
function mysLayers() {
  const a = drawingContext;
  for (let i = 0; i < 5; i++) { const x = mod(i * 83 - t * 2, W + 140) - 70, y = 18 + (i * 17) % 42; a.globalAlpha = .1; fill(i % 2 ? '#6a2cc8' : '#c0306a'); ellipse(x, y, 150, 42); }
  for (let i = 0; i < 6; i++) { const x = mod(i * 61 - t * 5, W + 80) - 40, y = 52 + (i % 3) * 9 + Math.sin(t * .6 + i) * 2, s = 10 + (i % 3) * 5;
    a.globalAlpha = .6; fill('#120a22'); triangle(x - s, y, x + s, y, x + s * .2, y + s * 1.3); R(null, x - s, y - 2, s * 2, 3, '#1c1030'); a.globalAlpha = .75; R(null, x - s, y - 2, s * 2, 1, '#7a4ac8'); }
  a.globalAlpha = 1;
}
function arenaFG() {
  const a = drawingContext;
  dofOn();
  for (let i = 0; i < 4; i++) { const x = mod(i * 97 - t * 18, W + 100) - 50, y = H - 12 - (i % 2) * 10, s = 12 + (i % 2) * 8; a.globalAlpha = .92; fill('#05020a'); triangle(x - s, y + s, x + s, y + s, x + s * .3, y - s * .6); a.globalAlpha = .5; R(null, x - s * .2, y - s * .5, s * .6, 1, '#6a3ab0'); }
  dofOff();
  for (let i = 0; i < 16; i++) { const y = mod(i * 23 - t * (10 + (i % 4) * 6), H + 10) - 5, x = mod(i * 47 + Math.sin(t + i) * 6, W); a.globalAlpha = .35; R(null, x, y, 1.5, 1.5, '#d0a0ff'); }
  a.globalAlpha = 1;
}

// ---------- 列車音樂 ----------
const TR_C = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60], [52, 56, 59], [52, 56, 59]];
const TR_L = [[76,0,0,0,0,0,74,0,72,0,0,0,71,0,72,0],[69,0,0,0,0,0,0,0,72,0,0,0,74,0,0,0],[72,0,0,0,0,0,76,0,79,0,0,0,76,0,74,0],[74,0,0,0,0,0,0,0,71,0,0,0,0,0,0,0],
  [76,0,0,0,0,0,74,0,72,0,0,0,74,0,76,0],[77,0,0,0,0,0,76,0,74,0,0,0,72,0,0,0],[71,0,0,0,0,0,72,0,74,0,0,0,76,0,0,0],[68,0,0,0,0,0,0,0,71,0,0,0,0,0,0,0]];
SG.train = { bpm: 116, r: [57, 53, 55, 52], q: [0, 1, 1, 1], d: 0, L: null };
M2.train = (s2, t0) => {
  const bar = Math.floor(s2 / 16) % 8, k = s2 % 16, sd = 60 / 116 / 4, ch = TR_C[bar];
  if (k === 0 || k === 2 || k === 8 || k === 10) { nz(t0, .05, k % 8 === 0 ? .09 : .06, 2400); tone(k % 8 === 0 ? 85 : 70, t0, .08, 'sine', .3, 40); }   // 鐵軌接縫：喀噹、喀噹
  if (k % 4 === 0) tone(mf(ch[0] - 24), t0, sd * 3.6, 'triangle', .2);
  if (k % 2 === 0) softTone(mf(ch[(k >> 1) % 3] + 12), t0, sd * 2.6, 'triangle', .03, .005, 2000);
  if (k === 0) ch.forEach(n => softTone(mf(n), t0, sd * 16, 'sine', .022, .8, 1200));
  if (k % 4 === 2) nz(t0, .03, .025, 7000);
  const ln = TR_L[bar][k]; if (ln) softTone(mf(ln), t0, sd * 5, 'square', .028, .02, 1800);
};
HUB_SONGS.splice(8, 0, { id: 'train', name: '列車・旅途', desc: '第一章車廂裡的鐵軌節奏。' });

// =====================================================================
//  美術強化包：投影式題目畫面／命中閃白＋像素碎裂／像素溶解與畫面撕裂轉場／對話立繪／實驗室多層視差
// =====================================================================

// ---------- 題目與小遊戲：改成場景裡的投影幕（全像投影／老電視／黑板／實驗室螢幕／暖光布幕） ----------
const PANEL = { x: 0, y: 0, s: .68, a: 0, sty: 'holo' };
const PANEL_TINT = { holo: [120, 220, 255], warm: [255, 200, 130], monitor: [120, 255, 170], tv: [200, 230, 210], board: [230, 240, 220] };
function panelStyle() { if (RUN.on) return 'monitor'; if (!TRN.on) return 'holo'; const k = TRN.theme; return k === 'E' ? 'tv' : k === 'S' ? 'board' : k === 'C' ? 'warm' : 'holo'; }
function panelBG() {
  const sty = PANEL.sty, a = drawingContext;
  if (sty === 'holo') { fill(6, 26, 52, 178); rect(0, 0, 768, 432); stroke(120, 220, 255, 24); strokeWeight(1); for (let x = 0; x < 768; x += 32) line(x, 0, x, 432); for (let y = 0; y < 432; y += 32) line(0, y, 768, y); noStroke(); }
  else if (sty === 'warm') { fill(46, 26, 12, 196); rect(0, 0, 768, 432); }
  else if (sty === 'tv') { fill(10, 14, 12, 248); rect(0, 0, 768, 432); }
  else if (sty === 'board') { fill(26, 52, 38, 248); rect(0, 0, 768, 432); for (let i = 0; i < 30; i++) { a.globalAlpha = .05; fill(255); rect(hs(i * 3.3) * 768, hs(i * 5.1) * 432, 40 + hs(i) * 80, 2); } a.globalAlpha = 1; }
  else { fill(6, 18, 14, 232); rect(0, 0, 768, 432); }
}
function drawPanel(rdt) {
  const sty = PANEL.sty = panelStyle(), s = PANEL.s, pw = 768 * s, ph = 432 * s, px = sty === 'tv' ? 676 - pw : 744 - pw, py = sty === 'tv' ? 34 : 18, a = drawingContext, tn = PANEL_TINT[sty];
  PANEL.a = Math.min(1, PANEL.a + rdt * 3.2); const op = 1 - Math.pow(1 - PANEL.a, 3), hh = ph * op, y0 = py + ph / 2 - hh / 2;
  PANEL.x = px; PANEL.y = py;
  // 外框與投影來源（畫在內容後面）
  if (sty === 'holo' || sty === 'warm') { const ex = px + pw / 2, ey = py + ph + 34;
    a.save(); a.globalCompositeOperation = 'lighter'; fill(tn[0], tn[1], tn[2], 26 * op); quad(ex - 24, ey, ex + 24, ey, px + pw, y0 + hh, px, y0 + hh);
    fill(tn[0], tn[1], tn[2], 80); ellipse(ex, ey, 76, 12); fill(255, 255, 255, 130); ellipse(ex, ey, 30, 5); a.restore();
    fill('#14161e'); rect(ex - 32, ey + 2, 64, 9, 3); fill(tn[0], tn[1], tn[2]); rect(ex - 26, ey + 5, 52, 2); }
  if (sty === 'tv') { const b = 22;
    fill('#2a2018'); rect(px - b, y0 - b, pw + b * 2 + 60, hh + b * 2, 18); fill('#3a2c20'); rect(px - b + 6, y0 - b + 4, pw + b * 2 + 48, 6, 4);
    fill('#100c0a'); rect(px - 9, y0 - 9, pw + 18, hh + 18, 16);
    const kx = px + pw + b + 6; for (let i = 0; i < 2; i++) { fill('#6a5a48'); circle(kx + 15, y0 + 42 + i * 52, 24); fill('#2a2018'); rect(kx + 14, y0 + 31 + i * 52, 2, 11); }
    for (let i = 0; i < 6; i++) { fill('#1a1410'); rect(kx + 4, y0 + hh - 64 + i * 8, 24, 3); }
    stroke('#9a9aa2'); strokeWeight(2); line(px + pw / 2 + 30, y0 - b, px + pw / 2 + 96, y0 - b - 26); line(px + pw / 2 + 30, y0 - b, px + pw / 2 - 34, y0 - b - 30); noStroke();
    fill('#3a2c20'); ellipse(px + pw / 2 + 30, y0 - b, 34, 10); fill('#2a2018'); rect(px + 16, y0 + hh + b, 10, 22); rect(px + pw + 64, y0 + hh + b, 10, 22); }
  if (sty === 'board') { stroke('#c9a35a'); strokeWeight(2); line(px + 40, 0, px + 60, y0); line(px + pw - 40, 0, px + pw - 60, y0); noStroke();
    fill('#6a4224'); rect(px - 14, y0 - 14, pw + 28, hh + 28, 6); fill('#8a5a30'); rect(px - 14, y0 - 14, pw + 28, 5, 4); fill('#4a2c14'); rect(px - 10, y0 + hh + 6, pw + 20, 8, 3);
    fill('#f0f0e0'); rect(px + 40, y0 + hh + 7, 14, 4); fill('#ffd0d0'); rect(px + 64, y0 + hh + 7, 10, 4); }
  if (sty === 'monitor') { stroke('#3a4a50'); strokeWeight(5); line(px + pw / 2, 0, px + pw / 2, y0 - 12); noStroke();
    fill('#1c262a'); rect(px - 14, y0 - 14, pw + 28, hh + 28, 8); fill('#2c3a40'); rect(px - 14, y0 - 14, pw + 28, 4, 4);
    for (const [cx2, cy2] of [[px - 7, y0 - 7], [px + pw + 7, y0 - 7], [px - 7, y0 + hh + 7], [px + pw + 7, y0 + hh + 7]]) { fill('#6a7a80'); circle(cx2, cy2, 5); }
    fill(Math.sin(t * 3) > 0 ? '#46ff9a' : '#1a5a3a'); circle(px + pw - 6, y0 + hh + 8, 5); }
  // 內容（裁切在螢幕裡）
  if (hh > 4) { a.save(); a.beginPath(); a.rect(px, y0, pw, hh); a.clip();
    a.globalAlpha = sty === 'holo' ? .92 + .05 * Math.sin(t * 23) * (hs(Math.floor(t * 8)) > .9 ? 3 : 1) : 1;
    push(); translate(px, y0); scale(s, s * op); drawMini(); pop(); a.globalAlpha = 1;
    if (sty !== 'board') { for (let y = y0; y < y0 + hh; y += 3) { a.globalAlpha = .07; fill(0); rect(px, y, pw, 1); } a.globalAlpha = 1; }
    if (sty === 'holo' || sty === 'warm' || sty === 'monitor') { a.save(); a.globalCompositeOperation = 'lighter'; fill(tn[0], tn[1], tn[2], 18); rect(px, y0 + mod(t * 90, hh + 40) - 20, pw, 10); a.restore(); }
    if (sty === 'tv' || sty === 'monitor') { fill(255, 255, 255, 14); quad(px, y0, px + pw * .35, y0, px + pw * .2, y0 + hh, px, y0 + hh); }
    if (sty === 'tv') { a.save(); const g = a.createRadialGradient ? a.createRadialGradient(px + pw / 2, y0 + hh / 2, hh * .3, px + pw / 2, y0 + hh / 2, pw * .62) : null; if (g && g.addColorStop) { g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); a.fillStyle = g; a.fillRect(px, y0, pw, hh); } a.restore(); }
    a.restore(); }
  if (sty === 'holo' || sty === 'warm') { a.save(); a.globalCompositeOperation = 'lighter'; noFill(); for (let k = 0; k < 3; k++) { stroke(tn[0], tn[1], tn[2], 95 - k * 28); strokeWeight(1 + k * 2); rect(px, y0, pw, hh, 4); } noStroke(); a.restore();
    fill(tn[0], tn[1], tn[2]); for (const [cx2, cy2, dx, dy] of [[px, y0, 1, 1], [px + pw, y0, -1, 1], [px, y0 + hh, 1, -1], [px + pw, y0 + hh, -1, -1]]) { rect(cx2 - (dx < 0 ? 20 : 0) - dx * 3, cy2 - (dy < 0 ? 3 : 0) - dy * 3, 20, 3); rect(cx2 - (dx < 0 ? 3 : 0) - dx * 3, cy2 - (dy < 0 ? 20 : 0) - dy * 3, 3, 20); } }
}

// ---------- 命中閃白 + 敵人倒下時碎成像素 ----------
function shatter(x, y, w, h, cols) {
  for (let gx = 0; gx < w; gx += 2) for (let gy = 0; gy < h; gy += 2) { if (Math.random() < .35) continue;
    const dx = gx - w / 2, dy = gy - h / 2; parts.push({ x: x + dx, y: y + dy, vx: dx * 4 + random(-25, 25), vy: dy * 3 - random(20, 70), l: .6 + Math.random() * .5, m: 1, c: random(cols), s: 2, g: 170 }); }
}
function enDraw1(e) { if (e.tp === 'b') drawSmoke(e); else if (e.tp === 'g') drawBrute(e); else if (e.tp === 's') drawShadow(e); else if (e.tp === 'z') drawBlob(e); else if (e.tp === 'X') drawColossus(e); else drawImp(e); }
function enDrawFx(e) {
  if (e._lh !== undefined && e.hp < e._lh) e._wf = .12; e._lh = e.hp;
  enDraw1(e); drawEnAcc(e);
  if (e._wf > 0) { e._wf -= deltaTime / 1000; const a = drawingContext; a.save(); a.globalCompositeOperation = 'lighter'; a.globalAlpha = Math.min(1, e._wf * 9); enDraw1(e); enDraw1(e); a.restore(); }
}
let PWF_LOCK = false;
drawPlayer = (function (f) {
  return function () {
    f();
    if (P.wf > 0 && !PWF_LOCK) { if (P._wff !== frameCount) { P._wff = frameCount; P.wf -= deltaTime / 1000; }
      const a = drawingContext; PWF_LOCK = true; a.save(); a.globalCompositeOperation = 'lighter'; a.globalAlpha = Math.min(1, P.wf * 9); f(); f(); a.restore(); PWF_LOCK = false; }
  };
})(drawPlayer);

// ---------- 轉場：像素溶解（取代單純淡入淡出）＋ 畫面撕裂 ----------
let TEAR = 0;
function fadeDraw(f) {
  noStroke(); fill(0);
  if (f > .985) { rect(0, 0, width, height); return; }
  const cs = Math.ceil(width / 40), cols = Math.ceil(width / cs), rows = Math.ceil(height / cs);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const h = hs(i * 7.13 + j * 3.71) * .55 + (1 - i / cols) * .25 + (j / rows) * .2, v = constrain((f - h * .8) / .2, 0, 1);
    if (v <= 0) continue; const z = cs * v; rect(i * cs + (cs - z) / 2, j * cs + (cs - z) / 2, z + .5, z + .5);
  }
}
function tearDraw(rdt) {
  if (PERF.lvl < 1) { TEAR = 0; return; }
  TEAR = Math.max(0, TEAR - rdt); const a = drawingContext, c = a.canvas; if (!c || !c.width || !a.drawImage) return;
  const k = Math.min(1, TEAR / .4); a.save(); a.setTransform(1, 0, 0, 1, 0, 0); const n = 10, ch = c.height / n;
  for (let i = 0; i < n; i++) if (hs(i * 3.3 + Math.floor(t * 30)) > .5) { const off = (hs(i * 7.1 + Math.floor(t * 40)) - .5) * c.width * .14 * k; a.drawImage(c, 0, i * ch, c.width, ch, off, i * ch, c.width, ch); }
  a.globalCompositeOperation = 'lighter'; a.globalAlpha = .3 * k; a.fillStyle = '#ff2050'; a.fillRect(0, hs(Math.floor(t * 25)) * c.height, c.width, c.height / 140); a.fillStyle = '#20e0ff'; a.fillRect(0, hs(Math.floor(t * 25) + 9) * c.height, c.width, c.height / 160);
  a.restore();
}

// ---------- 對話立繪（半身像，說話者換人時滑入） ----------
const PORT = { w: null, t0: 0 };
function cutPortrait(w, T, L) {
  if (w !== PORT.w) { PORT.w = w; PORT.t0 = t; }
  const a = drawingContext, x = 48, y = 150, bw = 124, bh = 126, k = Math.min(1, (t - PORT.t0) * 5), ox = (1 - k) * -30, key0 = w === HERO ? '主角' : (w === '？？？' && L && L.pv === 'phoenix') ? '？？？神鳥' : w;
  const bgc = { 主角: ['#1a2a5a', '#0c1430'], 父親: ['#24382c', '#0e1a12'], 母親: ['#4a2a3a', '#20101a'], 博士: ['#3a0a14', '#14040a'], '博士（直播）': ['#3a0a14', '#14040a'], 團長: ['#3a0a14', '#14040a'], 廣播: ['#2a2a2a', '#101010'], '？？？': ['#2a0a14', '#0a0206'], '？？？神鳥': ['#5a3a10', '#201004'] }[key0] || ['#222222', '#111111'];
  a.globalAlpha = k; fill(6, 4, 12, 235); rect(x + ox, y, bw, bh, 8);
  for (let i = 0; i < 12; i++) { fill(mixA(lbRGB(bgc[0]), lbRGB(bgc[1]), i / 11)); rect(x + ox + 3, y + 3 + i * (bh - 6) / 12, bw - 6, (bh - 6) / 12 + 1); }
  a.save(); a.beginPath(); a.rect(x + ox + 3, y + 3, bw - 6, bh - 6); a.clip();
  const cx = x + ox + bw / 2, by = Math.sin(t * 2.2) * 1.2;
  if (w === HERO) cmHero(null, cx - 2, y + 2 + 28 * 6.4 + by, 6.4, 1);
  else if (w === '母親') cmMom(null, cx, y + 30 + 30 * 5 + by, 5, 1, false, false);
  else if (w === '父親') humanFather(cx, y + 168 + by, 3.6, 1, t);
  else if (w.indexOf('博士') === 0 || w === '團長') { push(); translate(cx - 4, y + 4 + 34 * 5.2 + by); scale(5.2); docSprite(0, 0, 1, 1, 0, t); pop(); }
  else if (w === '廣播') { fill('#3a3a40'); rect(cx - 26, y + 40, 20, 30); fill('#5a5a62'); triangle(cx - 6, y + 40, cx + 18, y + 22, cx + 18, y + 88); triangle(cx - 6, y + 70, cx + 18, y + 88, cx + 18, y + 22);
    noFill(); stroke(255, 255, 255, 120 + 80 * Math.sin(t * 8)); strokeWeight(2); for (let i = 1; i <= 3; i++) arc(cx + 20, y + 55, i * 16, i * 22, -0.9, 0.9); noStroke(); }
  else if (w === '？？？' && L && L.pv === 'phoenix') { push(); translate(cx - 4, y + bh / 2); scale(1.7); drawGoldPhoenix({ x: 0, y: 0, t: t, dir: 1, h: [] }); pop(); }   // 第三章：神鳥
  else if (w === '？？？') { push(); translate(cx - 4, y + 4 + 34 * 5.2 + by); scale(5.2); docSprite(0, 0, 1, 1, 0, t); pop(); a.globalAlpha = .7 * k; fill(0); rect(x + ox + 3, y + 3, bw - 6, bh - 6); a.globalAlpha = k; }
  a.restore();
  if (w === '博士（直播）' || w === '廣播') { for (let yy = y + 3; yy < y + bh - 3; yy += 3) { a.globalAlpha = .2 * k; fill(0); rect(x + ox + 3, yy, bw - 6, 1); } a.globalAlpha = k; fill(255, 40, 60); circle(x + ox + 15, y + 15, 7); tx('LIVE', x + ox + 23, y + 15, 10, '#ff8a9a', LEFT); }
  a.globalAlpha = k; noFill(); stroke('#a82030'); strokeWeight(2); rect(x + ox, y, bw, bh, 8); noStroke(); a.globalAlpha = 1;
}

// ---------- 第二章實驗室：再多兩層視差（最遠的培養槽剪影、最前面掠過的管線） ----------
function labDeep() {
  const a = drawingContext;
  par(.1, 140, (k, x) => { const h = 50 + hs(k * 1.7) * 30, w = 30 + hs(k * 3.1) * 16;
    a.globalAlpha = .38; R(null, x, GY - h, w, h, '#05080a'); R(null, x + 3, GY - h + 6, w - 6, h - 12, '#0a1418'); R(null, x + w / 2 - 2, GY - h - 14, 4, 14, '#05080a');
    if (hs(k * 5.3) > .4) { a.globalAlpha = .16 + .07 * Math.sin(t * 1.5 + k); R(null, x + 5, GY - h + 8, w - 10, h - 16, '#3affc0');
      for (let i = 0; i < 4; i++) { a.globalAlpha = .3; R(null, x + 6 + hs(k + i) * (w - 12), GY - 12 - ((t * (6 + i * 3) + i * 13) % (h - 20)), 2, 2, '#bfffe8'); } }
    a.globalAlpha = 1; });
}
function labNear() {
  const a = drawingContext;
  par(1.35, 170, (k, x) => { if (hs(k * 2.9) < .45) return;
    a.globalAlpha = .8; R(null, x, 0, 10, H, '#04060a'); R(null, x + 1, 0, 1, H, '#2a3a44'); for (let y = 20; y < H; y += 34) R(null, x - 2, y, 14, 4, '#0a0e12');
    stroke(4, 6, 10, 200); strokeWeight(1.4); noFill(); line(x + 10, 0, x + 34, 26 + hs(k) * 20); line(x + 34, 26 + hs(k) * 20, x + 52, 4); noStroke(); a.globalAlpha = 1; });
}

// =====================================================================
//  美術第一批：角色動作重量感／打擊感／魔方魔王強化／動態光源
// =====================================================================
const MOT = { f: -1, px: 0, air: false, vy: 0, skid: 0, land: 0, mvT: 0, lastMv: 0 };
let ZP = 0, EDGEF = 0;                                              // 鏡頭衝擊縮放、畫面邊緣閃光
const HITFX = [];                                                   // 命中瞬間的十字斬光
function motTick() {                                                // 每幀更新一次動作狀態
  if (MOT.f === frameCount) return; MOT.f = frameCount; const dt = Math.min(.05, deltaTime / 1000);
  const air = P.y < GY - 1, vx = (P.x - MOT.px) / Math.max(dt, .001); MOT.px = P.x;
  if (MOT.air && !air && MOT.vy > 120) { MOT.land = .16; for (let i = 0; i < 8; i++) parts.push({ x: P.x + random(-6, 6), y: P.y - 1 + (P.zo || 0), vx: random(-40, 40), vy: random(-24, -6), l: .35, m: .35, c: random(['#d8d0e8', '#9a90b8', '#ffffff']), s: random() < .5 ? 2 : 1, g: 60 }); }
  if (!air && MOT.lastMv && !P.mv && MOT.mvT > .25 && !(P.dd > 0)) { MOT.skid = .2; }
  if (MOT.skid > 0 && !air && Math.random() < .7) parts.push({ x: P.x - P.face * 4, y: P.y - 1 + (P.zo || 0), vx: -P.face * random(10, 40), vy: random(-16, -4), l: .3, m: .3, c: random(['#c8c0d8', '#ffffff']), s: 1, g: 40 });
  MOT.mvT = P.mv && !air ? MOT.mvT + dt : 0; MOT.lastMv = P.mv; MOT.air = air; MOT.vy = P.vy;
  MOT.skid = Math.max(0, MOT.skid - dt); MOT.land = Math.max(0, MOT.land - dt);
  ZP = Math.max(0, ZP - dt * .4); EDGEF = Math.max(0, EDGEF - dt * 1.8);
}
let MOT_LOCK = false;
drawPlayer = (function (f) {
  return function () {
    if (MOT_LOCK) { f(); return; }
    motTick();
    const air = P.y < GY - 1, fx = P.x, fy = P.y; let rot = 0, sx = 1, sy = 1;
    if (P.mv && !air && !(P.dd > 0)) rot = P.face * Math.min(.14, .05 + MOT.mvT * .25);       // 起跑前傾
    if (MOT.skid > 0) rot = -P.face * .16 * (MOT.skid / .2);                                     // 急停後仰
    if (MOT.land > 0) { const k = MOT.land / .16; sx = 1 + .18 * k; sy = 1 - .16 * k; }          // 落地緩衝
    else if (air) { const k = constrain(-P.vy / 160, -.5, 1); sx = 1 - .06 * k; sy = 1 + .08 * k; } // 跳躍拉伸
    else if (!P.mv && P.sw < 0) sy = 1 + .015 * Math.sin(t * 3);                                // 待機呼吸
    MOT_LOCK = true; push(); translate(fx, fy); rotate(rot); scale(sx, sy); translate(-fx, -fy); f(); pop();
    // 車廂吊燈：走到燈下時主角被照亮
    if (PERF.lvl >= 2 && TRN.on && !ARENA && !MYS && !RUN.on) { let lt = 0; for (const lx of [52, 144, 236]) lt = Math.max(lt, 1 - Math.abs(P.x - lx) / 26); if (lt > 0) { const a = drawingContext; a.save(); a.globalCompositeOperation = 'lighter'; a.globalAlpha = .22 * lt; push(); translate(fx, fy); rotate(rot); scale(sx, sy); translate(-fx, -fy); f(); pop(); a.restore(); } }
    MOT_LOCK = false;
    // 命中十字斬光
    const oz = Z3.on ? (P.z - GY) : 0, a = drawingContext;
    for (let i = HITFX.length - 1; i >= 0; i--) { const h = HITFX[i]; h.t += Math.min(.05, deltaTime / 1000); if (h.t > .16) { HITFX.splice(i, 1); continue; }
      const k = h.t / .16, L = (h.big ? 18 : 11) * (.4 + k), x = h.x, y = h.y - oz; a.save(); a.globalCompositeOperation = 'lighter';
      for (const [an, w] of [[h.an, 2.2], [h.an + 1.57, 1.2]]) { stroke(255, 255, 255, 255 * (1 - k)); strokeWeight(w * (1 - k) + .4); line(x - Math.cos(an) * L, y - Math.sin(an) * L, x + Math.cos(an) * L, y + Math.sin(an) * L); }
      noStroke(); a.restore(); }
  };
})(drawPlayer);
function hitSpark(x, y, big) { HITFX.push({ x, y, t: 0, an: random(-.9, -.3), big }); }

// 打擊感：三連斬最後一擊、火鳳凰命中時加強
meleeFx = (function (f) { return function (x, y) { const c = P.cb; f(x, y); hitSpark(x, y, c === 2); if (c === 2) { ZP = Math.max(ZP, .05); hst = Math.max(hst, .11); } }; })(meleeFx);
hurtBoss = (function (f) { return function (d, x, y, cols, big) { f(d, x, y, cols, big); if (big) { EDGEF = 1; ZP = Math.max(ZP, .035); } else hitSpark(x, y, P.cb === 2); const p = pops[pops.length - 1]; if (p) { if (big) p.big = 1; else if (P.cb === 2) p.cr = 1; } }; })(hurtBoss);
phHit = (function (f) { return function (p, e, d) { f(p, e, d); EDGEF = Math.max(EDGEF, .7); const q = pops[pops.length - 1]; if (q) q.big = 1; }; })(phHit);
function edgeDraw() {                                               // 火鳳凰命中：畫面四周閃一圈橘光
  if (EDGEF <= 0 || PERF.lvl < 1) return; const a = drawingContext, g = a.createRadialGradient ? a.createRadialGradient(width / 2, height / 2, Math.min(width, height) * .3, width / 2, height / 2, Math.max(width, height) * .7) : null;
  if (!g || !g.addColorStop) return; g.addColorStop(0, 'rgba(255,140,40,0)'); g.addColorStop(1, 'rgba(255,140,40,' + (.45 * EDGEF) + ')'); a.save(); a.setTransform(1, 0, 0, 1, 0, 0); a.fillStyle = g; a.fillRect(0, 0, a.canvas.width || width, a.canvas.height || height); a.restore();
}

// ---------- 動態光源：火鳳凰照亮周圍的牆與地板 ----------
drawPhoenix = (function (f) {
  return function (p) {
    const a = drawingContext; a.save(); a.globalCompositeOperation = 'lighter';
    const r = p.big ? 70 : 46; lightBloom(p.x, p.y, r, p.big ? .32 : .24, '255,180,100', '255,90,30');
    fill(255, 130, 50, p.big ? 50 : 34); ellipse(p.x, GY + 2, r * 1.4, 8); fill(255, 200, 120, 26); ellipse(p.x, GY + 2, r * .7, 4); a.restore();
    f(p);
  };
})(drawPhoenix);

// ---------- 第一章魔方魔王：攻擊前方塊錯位、受傷後裂開露出核心 ----------
drawBoss = (function (f) {
  return function () {
    f();
    if (B.kind === 'doc' || B.kind === 'father' || B.phase === 2 || B.hp <= 0 || !B.mhp) return;
    const cx = B.x, cy = B.y + Math.sin(t * 1.6) * 2, hp = B.hp / B.mhp, a = drawingContext, wind = !B.at && B.cd < .7 ? 1 - Math.max(0, B.cd) / .7 : 0;
    if (wind > 0) { lightBloom(cx, cy, 20 + 22 * wind, .4 * wind, '255,220,140', '200,100,255');
      for (let i = 0; i < 8; i++) { const an = i / 8 * TWO_PI + t * 3, r = 14 + wind * 18; push(); translate(cx + Math.cos(an) * r, cy + Math.sin(an) * r * .7); rotate(t * 6 + i); a.globalAlpha = .4 + .6 * wind; fill(i % 2 ? '#c58aff' : '#ffd24a'); rect(-3, -3, 6, 6); fill('#2a1048'); rect(-1.5, -1.5, 3, 3); pop(); }
      a.globalAlpha = 1; }
    if (hp < .62) { const k = (.62 - hp) / .62; lightBloom(cx, cy, 10 + 26 * k, .5 + .3 * k, '255,240,255', '190,90,255');
      a.save(); a.globalCompositeOperation = 'lighter'; stroke(255, 200, 255, 160 + 80 * Math.sin(t * 9)); strokeWeight(.8 + k);
      const n = 3 + Math.floor(k * 5); for (let i = 0; i < n; i++) { let an = i * 2.4 + t * .45, x = cx, y = cy; for (let j = 0; j < 4; j++) { const nx = x + Math.cos(an) * (4 + j * 3), ny = y + Math.sin(an) * (4 + j * 3); line(x, y, nx, ny); x = nx; y = ny; an += (hs(i * 7 + j) - .5) * 1.4; } }
      noStroke(); a.restore(); fill('#ffffff'); a.globalAlpha = .6 + .4 * Math.sin(t * 7); ellipse(cx, cy, 4 + 4 * k, 4 + 4 * k); a.globalAlpha = 1; }
    if (hp < .3) for (let i = 0; i < 7; i++) { const an = t * (1 + i * .2) + i, r = 30 + Math.sin(t * 2 + i) * 4; push(); translate(cx + Math.cos(an) * r, cy + Math.sin(an) * r * .5); rotate(t * 3 + i); fill('#3a1a5a'); triangle(-3, 2, 3, 2, 0, -3); fill('#c58aff'); rect(-1, -1, 1, 1); pop(); }
  };
})(drawBoss);

// =====================================================================
//  美術第二批：色調分級／景深／環境粒子／血條與傷害數字／章節標題卡
// =====================================================================
function zoomPunch() { if (ZP > 0) { translate(width / 2, height / 2); scale(1 + ZP); translate(-width / 2, -height / 2); } }
function gradeDraw() {                                              // 每個場景套一層整體色調（soft-light）
  if (FIN.on || PERF.lvl < 1) return; let c = null, al = 0;
  if (Z3.on) { if (Z3.storm) { c = '#4050ff'; al = .2; } else if (Z3.sky) { c = '#ff3a40'; al = .16; } else { c = '#60ff90'; al = .1; } }
  else if (RUN.on) { c = '#30b0c0'; al = .14; }
  else if (MYS || ARENA) { c = '#9050ff'; al = .16; }
  else if (TRN.on) { c = '#ffa060'; al = .16; }
  if (!c) return; const a = drawingContext; a.save(); if (a.setTransform) a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'soft-light'; a.globalAlpha = al * 2; a.fillStyle = c; a.fillRect(0, 0, (a.canvas && a.canvas.width) || width, (a.canvas && a.canvas.height) || height); a.restore();
}
function dofOn() { drawingContext.save(); if (PERF.lvl >= 2) drawingContext.filter = 'blur(1.6px)'; }
function dofOff() { drawingContext.restore(); }

// ---------- 第二章實驗室的環境：蒸氣噴口、故障燈管、地上積水 ----------
function labAmbient() {
  const a = drawingContext;
  par(1, 230, (k, x) => { if (hs(k * 4.7) < .5) return; R(null, x - 6, GY - 1, 12, 2, '#20282c');
    for (let i = 0; i < 6; i++) { const u = (t * .7 + i / 6 + hs(k)) % 1; a.globalAlpha = (1 - u) * .2; fill('#cfe8ee'); ellipse(x + Math.sin(u * 6 + i) * 4 * u, GY - 4 - u * 46, 6 + u * 18, 5 + u * 12); } a.globalAlpha = 1; });
  par(1, 180, (k, x) => { if (hs(k * 6.1) < .55) return; const on = hs(Math.floor(t * 9) + k * 13) > .3;
    R(null, x, 15, 20, 2, '#2a3236'); if (on) { R(null, x + 1, 16, 18, 1, '#e8fff8'); lightBloom(x + 10, 18, 18, .3, '220,255,245', '120,220,200'); } });
  par(1, 260, (k, x) => { if (hs(k * 8.3) < .5) return; a.globalAlpha = .5; fill('#0a1a22'); ellipse(x, GY + 8, 44, 5); a.globalAlpha = .25; R(null, x - 14, GY + 7, 10, 1, '#9fe8ff'); R(null, x + 4, GY + 9, 14, 1, '#9fe8ff'); a.globalAlpha = 1; });
}

// ---------- 血條：外框、受傷時白色殘血慢慢扣掉、低血量發光 ----------
const BARLAG = {};
bar = function (x, y, w, h, v, c, bg) {
  v = constrain(v, 0, 1); const key = x + ',' + y + ',' + w, B0 = BARLAG[key] || (BARLAG[key] = { l: v, hd: 0 }), dt = Math.min(.05, deltaTime / 1000);
  if (v >= B0.l) { B0.l = v; B0.hd = 0; } else { B0.hd += dt; if (B0.hd > .35) B0.l = Math.max(v, B0.l - dt * .5); }
  if (c === '#e8445a' && v < .3) { drawingContext.globalAlpha = .35 + .3 * Math.sin(t * 8); fill('#ff3050'); rect(x - 4, y - 4, w + 8, h + 8, 5); drawingContext.globalAlpha = 1; }
  fill('#07050f'); rect(x - 2, y - 2, w + 4, h + 4, 3); fill(bg || '#1a1636'); rect(x, y, w, h, 2);
  if (B0.l > v) { fill('#fff4e0'); rect(x, y, w * B0.l, h, 2); }
  fill(c); rect(x, y, w * v, h, 2);
  if (v > 0) { fill(255, 255, 255, 70); rect(x, y, w * v, Math.max(1, h * .35), 2); fill(0, 0, 0, 55); rect(x, y + h * .7, w * v, h * .3); }
  if (h >= 8) for (let k = 1; k < 10; k++) { fill(0, 0, 0, 60); rect(x + w * k / 10, y, 1, h); }
};

// ---------- 傷害數字：普通白、三連斬黃、火鳳凰橘，跳出時彈一下 ----------
function drawPop(p) {
  const num = /^\d+$/.test(p.s), u = p.t / .8, e = u < .18 ? 1 + (1 - u / .18) * .7 : 1, sz = (num ? (p.big ? 30 : p.cr ? 27 : 20) : 18) * e;
  const col = p.c || (num ? (p.big ? '#ffa040' : p.cr ? '#ffe36a' : '#ffffff') : '#fff3a0');
  const x = (p.x - camX) * 768 / W + (num ? Math.sin(p.t * 9 + p.x) * 3 * u : 0), y = (p.y - p.t * (num ? 22 : 14)) * 432 / H;
  drawingContext.globalAlpha = Math.min(1, (1 - u) * 1.6);
  const o = num ? 2 : 1.5, dk = p.big ? '#5a1a00' : '#1a0a20'; for (const [dx, dy] of [[-o, 0], [o, 0], [0, -o], [0, o]]) tx(p.s, x + dx, y + dy, sz, dk);
  tx(p.s, x, y, sz, col); drawingContext.globalAlpha = 1;
}

// ---------- 章節標題卡：筆刷刷出的底帶、逐字浮現、光掃、火星 ----------
function titleCard(cd, T) {
  const a = drawingContext, k = constrain(T / .5, 0, 1), e = 1 - Math.pow(1 - k, 3), bx = 54, bw = 660 * e;
  if (bw > 2) { fill(110, 10, 24, 225); beginShape(); for (let i = 0; i <= 20; i++) vertex(bx + bw * i / 20, 184 + hs(i * 3.1) * 10 - 5); for (let i = 20; i >= 0; i--) vertex(bx + bw * i / 20, 268 + hs(i * 5.7) * 12 - 6); endShape(CLOSE);
    fill(60, 0, 12, 200); beginShape(); for (let i = 0; i <= 20; i++) vertex(bx + 20 + (bw - 40) * i / 20, 258 + hs(i * 2.3) * 6); for (let i = 20; i >= 0; i--) vertex(bx + 20 + (bw - 40) * i / 20, 272 + hs(i * 4.1) * 6); endShape(CLOSE);
    for (let i = 0; i < 26; i++) { fill(255, 255, 255, 26); rect(bx + hs(i * 2.2) * bw, 186 + hs(i * 4.4) * 80, 8 + hs(i) * 20, 1); } }
  a.globalAlpha = constrain((T - .25) / .4, 0, 1); tx(cd[0], 384, 160, 26, '#ffb0b8');
  const s1 = cd[1], n = s1.length; for (let i = 0; i < n; i++) { const ki = constrain((T - .45 - i * .12) / .3, 0, 1); if (ki <= 0) continue; a.globalAlpha = ki; tx(s1[i], 384 + (i - (n - 1) / 2) * 84, 226 + (1 - ki) * 16, 78, '#ffffff'); }
  a.globalAlpha = 1; const sx = 44 + ((T - .8) * 600) % 1200; if (T > .8) { a.save(); a.globalCompositeOperation = 'lighter'; fill(255, 220, 220, 55); quad(sx, 182, sx + 40, 182, sx + 10, 272, sx - 30, 272); a.restore(); }
  for (let i = 0; i < 20; i++) { const y = 290 - ((T * (20 + i * 3) + i * 13) % 150), x = 384 + (hs(i * 7.7) - .5) * 620; a.globalAlpha = .6; fill(i % 2 ? '#ff6a3a' : '#ffd24a'); rect(x, y, 2, 2); } a.globalAlpha = 1;
}

// =====================================================================
//  美術第三批：小怪外觀變化（鐵盔／骨角／盾牌／發光雙眼）
// =====================================================================
function drawEnAcc(e) {
  if (e.vr === undefined) e.vr = Math.floor(Math.random() * 5);
  if (!e.vr || e.tp === 'b' || e.tp === 'X' || e.tp === 'z') return;
  const x = e.x, top = e.y - (e.h || 10) - (e.tp === 'g' ? 6 : 0), f = e.d || 1, a = drawingContext;
  if (e.vr === 1) { fill('#5a6270'); arc(x, top + 3, 12, 9, PI, TWO_PI); fill('#8a94a2'); rect(x - 6, top + 2, 12, 1.5); }
  else if (e.vr === 2) { fill('#e8e0d0'); triangle(x - 5, top + 2, x - 3, top - 5, x - 1, top + 2); triangle(x + 5, top + 2, x + 3, top - 5, x + 1, top + 2); }
  else if (e.vr === 3) { fill('#4a3a2a'); rect(x + f * 5 - 2, top + 4, 4, 9); fill('#8a7a5a'); rect(x + f * 5 - 1, top + 6, 2, 5); }
  else { a.globalAlpha = .7 + .3 * Math.sin(t * 6); fill('#46ff9a'); rect(x - 3, top + 4, 2, 2); rect(x + 2, top + 4, 2, 2); a.globalAlpha = 1; lightBloom(x, top + 5, 8, .3, '150,255,200', '70,255,150'); }
}

// =====================================================================
//  動畫風對話立繪（portraits/ 資料夾裡的去背 PNG）
//  主角固定在左側，其他角色在右側；說話的人亮起、輕微彈動，沒說話的人變暗。圖片沒載到時自動退回像素立繪。
// =====================================================================
const ANIME = {}, ANIME_EX = ['normal', 'angry', 'sad', 'smile', 'surprised'];
const ANIME_WHO = w => w === HERO ? 'hero' : w === '父親' ? 'father' : w === '母親' ? 'mother' : (w && (w.indexOf('博士') === 0 || w === '團長' || w === '？？？')) ? 'doctor' : null;
function animeLoad() {
  if (typeof loadImage !== 'function') return;
  for (const c of ['hero', 'father', 'mother', 'doctor']) { ANIME[c] = {}; for (const e of ANIME_EX) { try { loadImage('portraits/' + c + '_' + e + '.png', img => { ANIME[c][e] = img; }, () => {}); } catch (err) {} } }
}
function animeExpr(w, s, L) {                                       // 依台詞自動判斷表情（台詞可用 e: 'angry' 之類手動指定）
  if (L && L.e) return L.e; s = s || ''; const who = ANIME_WHO(w);
  if (who === 'doctor') { if (/哈|！$|——！|灰燼/.test(s)) return 'surprised'; if (/^……|罪孽|悔恨/.test(s)) return 'sad'; if (/！/.test(s)) return 'angry'; if (/吧|呢|啊|呀/.test(s)) return 'smile'; return 'normal'; }
  if (/？！|！？|^什|^咦|^欸|^爸？|……？/.test(s)) return 'surprised';
  if (/對不起|抱歉|控制不住|死了|悔|^……|淚|再也/.test(s)) return 'sad';
  if (/不會放棄|絕對|可惡|住手|休想|不准|混帳|！/.test(s)) return 'angry';
  if (/謝|順手|團圓|等待|晚安|好好|還好|笑|保養得不錯|明天/.test(s)) return 'smile';
  return 'normal';
}
const VN = { L: null, R: null };
function vnReset() { VN.L = null; VN.R = null; }
function vnImg(who, ex) { const S = ANIME[who]; if (!S) return null; return S[ex] || S.normal || null; }
function vnDraw(L, T) {                                             // 回傳 true = 已用動畫立繪畫好；false = 交給像素立繪
  const who = L.w && L.pv !== 'phoenix' ? ANIME_WHO(L.w) : null; let need = !!L.w && !who;
  if (who) { const ex = animeExpr(L.w, L.s, L), img = vnImg(who, ex); if (!img) need = true; else { const side = who === 'hero' ? 'L' : 'R';
    if (!VN[side] || VN[side].who !== who) VN[side] = { who, t0: t }; VN[side].ex = ex; VN[side].sil = L.w === '？？？'; } }
  const a = drawingContext, typing = L.s && Math.min(L.s.length, Math.floor(CUT.t * 28)) < L.s.length;
  a.save(); a.imageSmoothingEnabled = true;
  for (const side of ['L', 'R']) { const v = VN[side]; if (!v) continue; const img = vnImg(v.who, v.ex); if (!img || !img.width) continue;
    const act = who === v.who, k = Math.min(1, (t - v.t0) * 4), e = 1 - Math.pow(1 - k, 3), Hh = act ? 236 : 224, Ww = img.width * Hh / img.height;
    const bob = act ? Math.sin(t * 2.2) * 1.5 - (typing ? Math.abs(Math.sin(t * 14)) * 2 : 0) : 0, y = 300 - Hh + bob;
    const x = side === 'L' ? 24 - (1 - e) * 80 : 744 - Ww + (1 - e) * 80;
    a.globalAlpha = e * (act ? 1 : .9); if (v.sil) tint(14, 8, 18); else if (act) noTint(); else tint(120, 115, 140);         // ？？？：只露出剪影，身分保密
    image(img, x, y, Ww, Hh); noTint();
  }
  a.restore(); a.globalAlpha = 1; return !need;
}
function vnRight(L) { const who = L.w && L.pv !== 'phoenix' ? ANIME_WHO(L.w) : null; return !!(who && who !== 'hero' && vnImg(who, animeExpr(L.w, L.s, L))); }

// =====================================================================
//  效能：畫質等級（自動／高／中／低）＋ 光暈快取 ＋ 粒子上限 ＋ FPS 顯示
//   高：高解析度畫布、景深、色調、燈光照在角色上　中：一般解析度、關景深　低：再關色調、撕裂、邊緣閃光，減少雨與速度線
// =====================================================================
const PERF = { q: 'auto', lvl: 2, low: 0, fps: 60, show: false };
try { const sv = JSON.parse(localStorage.getItem('ztsy_perf') || 'null'); if (sv) { PERF.q = sv.q || 'auto'; PERF.show = !!sv.show; } } catch (e) {}
if (PERF.q !== 'auto') PERF.lvl = { high: 2, mid: 1, low: 0 }[PERF.q];
function perfSave() { try { localStorage.setItem('ztsy_perf', JSON.stringify({ q: PERF.q, show: PERF.show })); } catch (e) {} }
function perfApply() {
  if (typeof pixelDensity !== 'function' || typeof displayDensity !== 'function') return;
  const want = PERF.lvl >= 2 ? Math.min(2, Math.max(1, Math.floor(displayDensity()))) : 1;
  if (pixelDensity() !== want) { pixelDensity(want); applySet(); layout(); }
}
function perfSet(q) { PERF.q = q; if (q !== 'auto') PERF.lvl = { high: 2, mid: 1, low: 0 }[q]; else PERF.lvl = 2; PERF.low = 0; perfApply(); perfSave(); }
function perfTick() {
  const dt = deltaTime; if (dt > 250) return;                         // 切回分頁的那一幀不算
  PERF.fps = PERF.fps * .95 + (1000 / Math.max(1, dt)) * .05;
  if (PERF.q === 'auto' && PERF.lvl > 0 && frameCount > 180) {
    if (PERF.fps < 45) PERF.low += dt; else PERF.low = Math.max(0, PERF.low - dt * .5);
    if (PERF.low > 2500) { PERF.lvl--; PERF.low = 0; perfApply(); }
  }
  const cap = PERF.lvl ? 500 : 180; if (parts.length > cap) parts.splice(0, parts.length - cap);
}
function perfHud() { if (!PERF.show) return; const a = drawingContext; a.save(); if (a.setTransform) a.setTransform(1, 0, 0, 1, 0, 0); a.font = '14px monospace'; a.fillStyle = 'rgba(0,0,0,.55)'; a.fillRect(6, 6, 150, 22); a.fillStyle = PERF.fps < 40 ? '#ff8080' : '#9fffb0'; a.fillText('FPS ' + Math.round(PERF.fps) + '  畫質' + ['低', '中', '高'][PERF.lvl], 12, 22); a.restore(); }
// 光暈改用預先畫好的漸層貼圖（同色只畫一次），比每次建立放射漸層快
const BLOOMC = new Map(), _lightBloom0 = lightBloom;
lightBloom = function (x, y, r, a, inner, outer) {
  if (!(r > 0) || !(a > 0)) return;
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') return _lightBloom0(x, y, r, a, inner, outer);
  const key = inner + '|' + outer; let cv = BLOOMC.get(key);
  if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(' + inner + ',1)'); gr.addColorStop(.4, 'rgba(' + outer + ',.42)'); gr.addColorStop(1, 'rgba(' + outer + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); BLOOMC.set(key, cv); }
  const c = drawingContext; c.save(); c.globalAlpha = Math.min(1, a); c.globalCompositeOperation = 'lighter'; c.drawImage(cv, x - r, y - r, r * 2, r * 2); c.restore();
};

// =====================================================================
//  檔案配樂（music/ 資料夾裡的 mp3）
//  ・每個場景對應一首 mp3；找不到檔案或載入失敗時，自動退回原本的合成音樂
//  ・換歌時舊歌 0.7 秒收掉、留白 0.35 秒、新歌 1.6 秒緩升（不疊在一起）；同一章裡切回同一首會接著播；音量跟著設定裡的「主音量 × 音樂音量」與 M 靜音
//  ・想換歌：直接把 music/ 裡的檔案換掉（檔名保持一樣），或修改下面 FM_LIST 的 src
// =====================================================================
// name = 曲名（盡量用作者原本的曲名），by = 作者；製作名單會直接讀這裡
const FM_LIST = {
  title:     { src: 'music/title_stardust.mp3',       name: '星屑の海', by: '',          desc: '遊戲封面・開場', gain: .85 },
  train:     { src: 'music/train_quiet_regrets.mp3',  name: 'Quiet_Regrets', by: '', desc: '第一章・列車主題曲', gain: .85 },
  haidei:    { src: 'music/cube_haidei.mp3',          name: '灰泥の紅雨', by: '',          desc: '第一章・魔方決戰', gain: .9 },
  lab:       { src: 'music/lab_war_epic.mp3',         name: 'audioatlant-total-war-epic-action-cinematic-trailer-main-513668', by: '', desc: '第二章・實驗室／列車戰鬥', gain: .85 },
  abyss:     { src: 'music/doctor_abyss.mp3',         name: '深淵の穹窿', by: 'K\'z Art Storage',desc: '第二章・博士登場', gain: .9 },
  hyakki:    { src: 'music/doctor_final_hyakki.mp3',  name: '百鬼夜行', by: '',      desc: '第二章・博士最終階段', gain: .9 },
  asylum:    { src: 'music/father_reveal_asylum.mp3', name: '亡命のゲノム', by: 'K\'z Art Storage',desc: '擊倒博士・看見父親', gain: .85 },
  raw:       { src: 'music/minions_raw.mp3',          name: 'Raw_Strength', by: '',  desc: '第三章・父親昏迷後天降實驗體', gain: .9 },
  sakura:    { src: 'music/father_sakura.mp3',        name: '涙桜', by: '',          desc: '第三章・父親一、二階段', gain: .9 },
  emperor:   { src: 'music/sky_emperor.mp3',          name: 'ナポレオン～皇帝の野望～', by: 'Yoshinori Tanaka',desc: '第三章・炸藥引爆後的高空決戰', gain: .9 },
  liberation:{ src: 'music/phoenix_liberation.mp3',   name: '鎖より解き放たれし者', by: '',          desc: '第三章・神鳥復活', gain: .9 },
  bedroom:   { src: 'music/bedroom_lotus.mp3',        name: '夢幻連花', by: '',      desc: '臥室', gain: .6 }
};
const FM_Z3 = { swarm: 'raw', father: 'sakura', ascend: 'emperor', rock: 'liberation', storm: 'liberation', mys: 'asylum' };   // mys：主角倒下、博士嘲諷那段改用「亡命」，不再用合成鈴聲   // 神鳥復活後的戰鬥（含雷爆）一路沿用解放   // 第三章 Z3.mus → 檔案
const FM = { tr: {}, cur: '', fade: 1.2, last: 0 };
function fmNow() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }

function fmTrack(k) {                                  // 需要時才建立 <audio>（不會一次載入全部）
  if (!FM_LIST[k]) return null;
  let o = FM.tr[k]; if (o) return o;
  o = FM.tr[k] = { k, a: null, fail: false, v: 0, want: 0 };
  try {
    if (typeof Audio === 'undefined') throw 0;
    const a = new Audio(); a.loop = true; a.preload = 'auto'; a.volume = 0;
    a.addEventListener('error', () => { o.fail = true; });
    a.src = FM_LIST[k].src; o.a = a;
  } catch (e) { o.fail = true; }
  return o;
}
function fmOk(k) { const o = fmTrack(k); return !!(o && !o.fail && o.a); }
function fmVolBase() { return MUTE ? 0 : Math.min(1, .9 * (SET && SET.vol ? SET.vol.master * SET.vol.music : 1)); }

function fileWant() {
  if (st === 'hub') { const h = HUBSONG || ''; return h.startsWith('f:') ? h.slice(2) : (h ? '' : 'bedroom'); }
  if (st === 'title' || st === 'comic' || st === 'credits') return 'title';
  if (st === 'cut' && CUT) {
    if (CUT.key === 'docmeet') return 'abyss';
    if (CUT.key === 'docdown') return 'asylum';
    if (CUT.key === 'docfin1') return 'abyss';                               // 博士壓上全部籌碼的對話：深淵延續，終末之戰開打才換百鬼夜行
    if (CUT.key === 'ch3a') return CUT.i >= 8 ? 'raw' : 'asylum';          // 父親昏迷 → 天花板巨響起換歌
    if (CUT.key === 'ch2wake') return 'lab';                                // 第二章開場過場
  }
  if (FIN.on) return 'hyakki';
  if (Z3.on && Z3.mus != null) return FM_Z3[Z3.mus] || '';
  if (CH === 2 && RUN.on) {                                                 // 第二章：過場、探索、小戰鬥、答題全部沿用 War Epic
    if ((st === 'battle' || st === 'end' || st === 'lose') && B && B.kind === 'doc') return 'abyss';
    return 'lab';
  }
  if (TRN.on) {                                                             // 第一章列車
    if (ARENA || ((st === 'battle' || st === 'end' || st === 'lose') && B && !B.kind) || (WARP && WARP.mode === 'win')) return 'haidei';   // 魔方決戰
    if (st === 'nb' || (st === 'lose' && MYS)) return 'lab';                // 列車上的戰鬥節點 → War Epic
    return 'train';                                                         // 車廂、事件、答題、黑洞進出、第一章結尾過場
  }
  if (st === 'battle' || st === 'end' || st === 'lose') {
    if (B && B.kind === 'doc') return 'abyss';
    if (B && !B.kind) return 'haidei';
  }
  if (st === 'run' && !MYS) return 'lab';
  if (st === 'tr') return 'train';
  return '';
}
// ---- 換歌的節奏 ----
// 舊歌（mp3 或合成音樂）0.7 秒緩降收掉 → 0.35 秒留白 → 新歌 1.6 秒緩升淡入；任何時候都只有一首在響
const FM_KEEP = { lab: 1, train: 1, bedroom: 1 };                       // 這幾首是場景底樂：切回來一律接著播
const FM_OUT = .7, FM_GAP = .35, FM_IN = 1.6;
FM.sv = 1; FM.quiet = 0; FM.dt = 0;
function fmEase(v) { return v * v * (3 - 2 * v) * (.35 + .65 * v); }      // 前段很輕、後段才滿，聽起來比直線淡入自然
function fmFilesBusy(except) { for (const key in FM.tr) { const o = FM.tr[key]; if (key !== except && o.a && !o.fail && o.v > 0) return true; } return false; }
function fmTick(k, hold) {
  const nw = fmNow(), dt = Math.min(.1, Math.max(0, (nw - (FM.last || nw)) / 1000)); FM.last = nw; FM.dt = dt;
  if (k && !fmOk(k)) k = '';
  if (k !== FM.cur) {
    const o = k ? fmTrack(k) : null;
    if (o && !FM_KEEP[k] && o.offAt && nw - o.offAt > 30000) o.rewind = true;   // 劇情曲隔了很久再出現：從頭播
    if (o && o.rewind) { try { o.a.currentTime = 0; } catch (e) {} o.rewind = false; }   // 同一章裡切回同一首：從剛才停下的地方接著播
    FM.cur = k; FM.quiet = 0;
  }
  const base = fmVolBase(), down = dt / FM_OUT, up = dt / FM_IN;
  const busy = fmFilesBusy(FM.cur) || hold;
  FM.quiet = busy ? 0 : FM.quiet + dt;
  for (const key in FM.tr) {
    const o = FM.tr[key]; if (!o.a || o.fail) continue;
    const tgt = key === FM.cur ? 1 : 0;
    if (tgt) {
      if (o.v > 0 || FM.quiet >= FM_GAP) {
        if (o.a.paused && !o.blocked) { const p = o.a.play(); if (p && p.catch) p.catch(() => { o.blocked = true; }); }
        else if (o.a.paused && o.blocked) { o.blocked = false; }
        o.v = Math.min(1, o.v + up);
      }
    } else o.v = Math.max(0, o.v - down);
    try { o.a.volume = Math.max(0, Math.min(1, fmEase(o.v) * base * (FM_LIST[key].gain || 1))); } catch (e) {}
    if (!tgt && o.v <= 0 && !o.a.paused) { o.a.pause(); o.offAt = nw; }
  }
}
function fmSynthGain() { try { if (MUSG) MUSG.gain.value = (SET && SET.vol ? SET.vol.music : 1) * fmEase(FM.sv); } catch (e) {} }
function fmApplyVol() { fmTick(FM.cur); fmSynthGain(); }

// ---- 接上原本的音樂系統：有檔案配樂時讓合成音樂休息；合成音樂也走同樣的收掉→留白→淡入 ----
const _musWant0 = musWant;
musWant = function () {
  let k = fileWant(), syn = null;
  if (k && !fmOk(k)) k = '';
  if (!k) { syn = _musWant0(); if (st === 'cut' && syn === 'title') syn = ''; }    // 沒指定配樂的過場：一進劇情就收掉，留白給下一首
  const want = k ? '' : syn;                                                       // 這一刻合成音樂該放什麼（'' = 不放）
  const dt = FM.dt || 0;
  // 1) 合成音樂要換掉 / 收掉：先緩降，降完才真正停掉
  if (MC && want !== MC) {
    FM.sv = Math.max(0, FM.sv - dt / FM_OUT);
    fmTick(k, true); fmSynthGain();
    return FM.sv > 0 ? MC : '';
  }
  // 2) 要開始新的合成音樂：等 mp3 全部安靜＋留白後才開始，從 0 淡入
  if (want && want !== MC) {
    fmTick('', false); FM.sv = 0; fmSynthGain();
    return (fmFilesBusy('') || FM.quiet < FM_GAP) ? '' : want;
  }
  fmTick(k, false);
  if (want) FM.sv = Math.min(1, FM.sv + dt / FM_IN); else FM.sv = 0;       // 沒有合成音樂時保持 0，避免殘留的排程音符突然變大聲
  fmSynthGain();
  return want;
};
// 從臥室重新進入關卡時：各首歌回到開頭（關卡內來回切換則接續播放）
if (typeof hubStartChapter === 'function') {
  const _hsc0 = hubStartChapter;
  hubStartChapter = function (ch) { for (const key in FM.tr) if (key !== FM.cur) FM.tr[key].rewind = true; return _hsc0(ch); };
}
const _mus0 = mus;
mus = function (n) {
  if (typeof n === 'string' && n.startsWith('f:')) { fmTick(n.slice(2)); return _mus0(fmOk(n.slice(2)) ? '' : 'home'); }
  if (st === 'hub' && (n === 'home' || n === '') && !HUBSONG) { fmTick('bedroom'); if (fmOk('bedroom')) return _mus0(''); }
  return _mus0(n);
};
const _volApply0 = volApply;
volApply = function () { _volApply0(); try { fmApplyVol(); } catch (e) {} };


// ---- 留聲機：加入 12 首檔案配樂 ----
(function () {
  const list = Object.keys(FM_LIST).map(k => ({ id: 'f:' + k, name: FM_LIST[k].name, desc: FM_LIST[k].desc + (FM_LIST[k].by ? '・' + FM_LIST[k].by : '') + '（原聲 mp3）' }));
  HUB_SONGS[0].desc = '回到臥室的預設配樂：' + FM_LIST.bedroom.name + '。';
  HUB_SONGS.splice(1, 0, ...list);
})();


// =====================================================================
//  第二章・博士戰強化
//  1. 開場對峙（VS 畫面）      2. 會參與戰鬥的實驗室：培養槽、可打落的吊燈
//  3. 招式預告（台詞＋地面警示）  4. 破防：施法中連續命中 → 暈眩
//  5. 第二→第三階段的變身演出    ＋ 實驗體觀眾（後排看台＋前排剪影，第二階段起會跳起來）
// =====================================================================
const DOCX = { vs: 0, vsT: 0, pend: [], say: null, brk: 0, brkMax: 3, stunDur: 0, posed: false, tr: null, gray: 0,
               lamps: [], fires: [], tubes: [], crowd: [], lx: null, hype: 0, last: 0, prevS: '', prevPh: 1 };
const DOC_LINES = { spread: '注射開始。', rain: '抬頭看看吧。', vanish: '看得見我嗎？', summon: '出來吧，我的作品們。', pool: '腳下，小心點。', wave: '跪下。' };
function docArena() { return RUN.on && RUN.bossLock && !Z3.on && B && B.kind === 'doc' && CH === 2; }
function docNow() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }

// ---------- 場景物件：建立 ----------
function docSetup() {
  const L = RUN.lx; if (DOCX.lx === L) return; DOCX.lx = L;
  DOCX.tubes = [40, 144, 250].map((dx, i) => ({ x: L + dx, broken: false, bt: 0, ph: i * 1.7 }));
  DOCX.lamps = [92, 198].map(dx => ({ x: L + dx, y: GY - 40, st: 'hang', vy: 0, sw: 0, re: 0 }));
  DOCX.fires = [];
  const C = []; let k = 0;
  for (let x = 6; x < W - 4; x += 9 + (k % 3) * 2) { C.push({ row: 0, x: L + x + hs(k * 1.3) * 3, tp: Math.floor(hs(k * 2.7) * 4), ph: hs(k * 4.1) * 6.28, jy: 0, vy: 0, cd: 1 + hs(k * 5.9) * 3, sc: .9 + hs(k * 7.3) * .25 }); k++; }
  for (let x = 4; x < W; x += 15 + (k % 2) * 6) { C.push({ row: 1, x: L + x + hs(k * 1.9) * 4, tp: Math.floor(hs(k * 3.3) * 4), ph: hs(k * 6.1) * 6.28, jy: 0, vy: 0, cd: 1 + hs(k * 8.7) * 3, sc: 1.7 + hs(k * 2.2) * .5 }); k++; }
  DOCX.crowd = C;
}

// ---------- 觀眾 ----------
function docCheer(n, pw) {                                         // 讓 n 隻觀眾同時跳起來（pw = 力道）
  const C = DOCX.crowd; if (!C.length) return;
  for (let i = 0; i < n; i++) { const c = C[Math.floor(Math.random() * C.length)]; if (c.jy > -0.5) c.vy = -(c.row ? 70 : 60) * (pw || 1) * (.8 + Math.random() * .4); }
}
function docCrowdUpdate(dt) {
  const D = B, ph = D.fin ? 4 : D.phase || 1, hot = ph >= 2 && st === 'battle';
  DOCX.hype = Math.max(0, DOCX.hype - dt * .3);
  for (const c of DOCX.crowd) {
    if (c.jy < 0 || c.vy < 0) { c.vy += 300 * dt; c.jy += c.vy * dt; if (c.jy >= 0) { c.jy = 0; c.vy = 0; } }
    else {
      c.cd -= dt * (hot ? (ph >= 3 ? 1.8 : 1.2) : .35) * (1 + DOCX.hype);
      if (c.cd <= 0) { c.cd = .8 + Math.random() * 2.6; if (hot || Math.random() < .35) c.vy = -(hot ? (c.row ? 62 : 52) : 22) * (.75 + Math.random() * .5); }
    }
  }
  if (hot && Math.random() < dt * (ph >= 3 ? 1.1 : .55)) docCheer(3 + Math.floor(Math.random() * 4), .9);   // 一小群一起跳
}
function docSpec(x, y, tp, s, eye, arms, dark, rim) {               // 一隻實驗體剪影：腳在 (x, y)
  const S = v => v * s;
  if (tp === 0) {                                                   // 圓滾滾的肉塊
    fill(dark); ellipse(x, y - S(4), S(11), S(9)); R(null, x - S(4), y - S(2), S(8), S(2), dark);
    R(null, x - S(4), y - S(8), S(8), Math.max(1, S(.6)), rim);
    if (arms) { R(null, x - S(7), y - S(11), S(2), S(6), dark); R(null, x + S(5), y - S(11), S(2), S(6), dark); }
    R(null, x - S(3), y - S(6), Math.max(1, S(1.4)), Math.max(1, S(1.2)), eye); R(null, x + S(1.6), y - S(6), Math.max(1, S(1.4)), Math.max(1, S(1.2)), eye);
  } else if (tp === 1) {                                            // 細長型
    R(null, x - S(2), y - S(12), S(4), S(12), dark); R(null, x - S(3), y - S(17), S(6), S(5), dark); R(null, x - S(3), y - S(17), S(6), Math.max(1, S(.6)), rim);
    if (arms) { R(null, x - S(5), y - S(22), S(1.6), S(9), dark); R(null, x + S(3.4), y - S(22), S(1.6), S(9), dark); }
    else { R(null, x - S(4), y - S(11), S(1.4), S(8), dark); R(null, x + S(2.6), y - S(11), S(1.4), S(8), dark); }
    R(null, x - S(2), y - S(15), Math.max(1, S(1.2)), Math.max(1, S(1)), eye); R(null, x + S(.8), y - S(15), Math.max(1, S(1.2)), Math.max(1, S(1)), eye);
  } else if (tp === 2) {                                            // 長角的
    R(null, x - S(4), y - S(10), S(8), S(10), dark); R(null, x - S(4), y - S(10), S(8), Math.max(1, S(.6)), rim);
    fill(dark); triangle(x - S(4), y - S(10), x - S(6), y - S(15), x - S(1.5), y - S(10)); triangle(x + S(4), y - S(10), x + S(6), y - S(15), x + S(1.5), y - S(10));
    if (arms) { R(null, x - S(7), y - S(15), S(2), S(7), dark); R(null, x + S(5), y - S(15), S(2), S(7), dark); }
    R(null, x - S(2.5), y - S(8), Math.max(1, S(1.4)), Math.max(1, S(1.2)), eye); R(null, x + S(1.1), y - S(8), Math.max(1, S(1.4)), Math.max(1, S(1.2)), eye);
  } else {                                                          // 單眼小個子
    fill(dark); ellipse(x, y - S(3.5), S(7), S(7)); R(null, x - S(2.5), y - S(1), S(5), S(1), dark);
    if (arms) { R(null, x - S(5), y - S(9), S(1.5), S(5), dark); R(null, x + S(3.5), y - S(9), S(1.5), S(5), dark); }
    fill(eye); ellipse(x, y - S(4), Math.max(1.2, S(2.4)), Math.max(1.2, S(2.4)));
  }
}
function docCrowdBack() {                                           // 後方看台
  const L = RUN.lx, gy = GY - 36, a = drawingContext, red = B.phase >= 3 || B.fin || FIN.red > .3;
  R(null, L, gy, W, 3, '#1e2a30'); R(null, L, gy, W, 1, '#3e5660'); R(null, L, gy + 3, W, 2, 'rgba(0,0,0,.45)');
  for (const c of DOCX.crowd) if (c.row === 0) {
    const bob = Math.sin(t * 3 + c.ph) * .6, air = c.jy < -1;
    docSpec(c.x, gy + c.jy + bob, c.tp, c.sc * .95, red ? '#ff4a5a' : '#7dffb8', air, '#0b1215', '#2c3e46');
  }
  a.globalAlpha = .9;                                               // 欄杆擋在觀眾前面
  R(null, L, gy - 9, W, 1.2, '#4a646e'); R(null, L, gy - 5, W, .8, '#2e424a');
  for (let x = L + 3; x < L + W; x += 12) R(null, x, gy - 9, 1.2, 9, '#3a5058');
  a.globalAlpha = 1;
  for (let x = L + 8; x < L + W; x += 46) { R(null, x, 14, 1, gy - 14, 'rgba(10,16,20,.8)'); }   // 吊掛看台的鋼索
}
function docCrowdFront() {                                          // 前排剪影：畫面最下方，像演唱會前排
  const red = B.phase >= 3 || B.fin || FIN.red > .3;
  for (const c of DOCX.crowd) if (c.row === 1) {
    const bob = Math.sin(t * 2.6 + c.ph) * 1.2, air = c.jy < -1;
    docSpec(c.x, H + 12 + c.jy * 1.25 + bob, c.tp, c.sc, red ? '#ff3a4a' : '#5aff9e', air, '#020405', '#0c1418');
  }
}

// ---------- 培養槽 ----------
function docTubes() {
  const a = drawingContext;
  for (const tb of DOCX.tubes) {
    const x = tb.x, by = GY - 2, top = by - 44;
    R(null, x - 10, by - 4, 20, 4, '#26363e'); R(null, x - 10, by - 4, 20, 1, '#4a6670'); R(null, x - 9, top - 4, 18, 4, '#26363e'); R(null, x - 9, top - 4, 18, 1, '#4a6670');
    R(null, x - 1, 14, 2, top - 18, '#18232a');                     // 天花板管線
    if (!tb.broken) {
      a.globalAlpha = .55; R(null, x - 8, top, 16, by - 4 - top, '#0f3a2c'); a.globalAlpha = .35 + .1 * Math.sin(t * 2 + tb.ph); R(null, x - 8, top + 6, 16, by - 10 - top, '#2aff9a'); a.globalAlpha = 1;
      const fy = Math.sin(t * 1.4 + tb.ph) * 1.5;                    // 漂浮的實驗體
      docSpec(x, by - 10 + fy, (tb.ph * 3 | 0) % 4, 1.15, B.phase >= 3 ? '#ff4a5a' : '#d8fff0', false, '#0a1a14', '#1d3a30');
      for (let i = 0; i < 3; i++) R(null, x - 5 + i * 4, by - 6 - ((t * 10 + i * 9 + tb.ph * 5) % (by - 10 - top)), 1, 1, 'rgba(220,255,240,.7)');
      a.globalAlpha = .25; R(null, x - 7, top + 1, 1.5, by - 6 - top, '#ffffff'); a.globalAlpha = 1;
      lightBloom(x, by - 22, 26, .12, '120,255,190', '40,160,110');
    } else {
      tb.bt += 1 / 60;
      fill('#1a3a30'); quad(x - 8, by - 4, x - 8, by - 12, x - 5, by - 8, x - 3, by - 4); quad(x + 8, by - 4, x + 8, by - 15, x + 4, by - 9, x + 2, by - 4);
      fill('#1a3a30'); quad(x - 8, top, x - 8, top + 7, x - 4, top + 3, x, top); quad(x + 8, top, x + 8, top + 5, x + 3, top + 2, x + 1, top);
      a.globalAlpha = .5; fill('#2aff9a'); ellipse(x, GY + 1, 34, 4); a.globalAlpha = 1;
      if (Math.sin(t * 13 + tb.ph) > .85) { R(null, x - 7 + Math.random() * 14, top + Math.random() * 6, 1, 1, '#bff8ff'); }
    }
  }
}
function docBreakTube(x) {                                          // 召喚時：最近的完好培養槽碎裂，回傳它的 x
  let best = null, bd = 1e9; for (const tb of DOCX.tubes) if (!tb.broken && Math.abs(tb.x - x) < bd) { bd = Math.abs(tb.x - x); best = tb; }
  if (!best) return null;
  best.broken = true; best.bt = 0; sh = Math.max(sh, 4); sfx('boom');
  burst(best.x, GY - 24, 40, ['#bff8ff', '#2aff9a', '#ffffff', '#6ad8b0'], 90); docCheer(10, 1.1); DOCX.hype = 1;
  return best.x;
}

// ---------- 吊燈 ----------
function docLamps(dt) {
  const D = B;
  for (const lp of DOCX.lamps) {
    if (lp.st === 'hang') { lp.sw *= Math.pow(.05, dt); }
    else if (lp.st === 'fall') {
      lp.vy += 380 * dt; lp.y += lp.vy * dt;
      if (lp.y >= GY - 3) {
        lp.y = GY - 3; lp.st = 'gone'; lp.re = 14; sh = Math.max(sh, 6); sfx('boom');
        burst(lp.x, GY - 4, 50, ['#ffe36a', '#ff9a1f', '#ffffff', '#ff3b1f'], 110);
        DOCX.fires.push({ x: lp.x, t: 8 });
        if (D && D.hp > 0 && !D.fin && D.vis > .3 && Math.abs(D.x - lp.x) < 22) {              // 砸中博士：重傷＋破防
          hurtDoctor(Math.round(D.mhp * .05), D.x, D.y - 6, true); docStun(D, 1.8, '被砸中了！');
        }
        docCheer(14, 1.2); DOCX.hype = 1.4;
      }
    } else if (lp.st === 'gone') { lp.re -= dt; if (lp.re <= 0) { lp.st = 'lower'; lp.y = 10; lp.vy = 0; } }
    else if (lp.st === 'lower') { lp.y = Math.min(GY - 40, lp.y + dt * 30); if (lp.y >= GY - 40) lp.st = 'hang'; }
  }
  for (let i = DOCX.fires.length - 1; i >= 0; i--) { const f = DOCX.fires[i]; f.t -= dt; if (f.t <= 0) DOCX.fires.splice(i, 1); else if (Math.random() < dt * 20) parts.push({ x: f.x + random(-8, 8), y: GY - 1, vx: random(-6, 6), vy: random(-30, -14), l: random(.3, .7), m: .7, c: random(['#ffe36a', '#ff9a1f', '#ff3b1f']), s: 1, g: -10 }); }
  for (const p of proj) for (const lp of DOCX.lamps) if (lp.st === 'hang' && !p.lampHit && Math.abs(p.x - lp.x) < 9 && Math.abs(p.y - lp.y) < 9) { p.lampHit = true; docDropLamp(lp); }
}
function docDropLamp(lp) { lp.st = 'fall'; lp.vy = 0; sfx('hit'); burst(lp.x, lp.y - 2, 16, ['#ffffff', '#ffe36a'], 60); pops.push({ x: lp.x, y: lp.y - 6, t: 0, s: '吊燈落下！', c: '#ffe36a' }); }
function docLampsDraw() {
  const a = drawingContext;
  for (const lp of DOCX.lamps) {
    if (lp.st === 'gone') continue;
    const x = lp.x + Math.sin(t * 1.3 + lp.x) * (lp.st === 'hang' ? .6 : 0), y = lp.y;
    if (lp.st !== 'fall') { R(null, lp.x - .5, 14, 1, y - 18, '#2a3a42'); for (let yy = 16; yy < y - 6; yy += 4) R(null, lp.x - 1, yy, 2, 1, '#3e5660'); }
    fill('#2a3a42'); quad(x - 7, y, x + 7, y, x + 4, y - 5, x - 4, y - 5); R(null, x - 7, y, 14, 1, '#6a8a94');
    R(null, x - 2, y + 1, 4, 2, '#fff6c8');
    if (lp.st !== 'fall') { a.globalAlpha = .1 + .03 * Math.sin(t * 7 + lp.x); fill('#fff2b0'); triangle(x - 6, y + 1, x + 6, y + 1, x + 20, GY); triangle(x - 6, y + 1, x + 6, y + 1, x - 20, GY); a.globalAlpha = 1;
      lightBloom(x, y + 2, 14, .35, '255,246,200', '255,200,120'); }
    if (lp.st === 'hang' && st === 'battle' && Math.abs(P.x - lp.x) < 40) { a.globalAlpha = .5 + .4 * Math.sin(t * 8); R(null, x - 1, y - 12, 2, 4, '#ffe36a'); R(null, x - 1, y - 7, 2, 1.5, '#ffe36a'); a.globalAlpha = 1; }   // 提示：可以打
  }
  for (const f of DOCX.fires) { const k = Math.min(1, f.t / 1.5); lightBloom(f.x, GY - 6, 46 * k, .4 * k, '255,220,140', '255,120,40');
    for (let i = 0; i < 4; i++) { const h = 5 + 4 * Math.sin(t * 12 + i * 2 + f.x); fill(i % 2 ? '#ff9a1f' : '#ffe36a'); triangle(f.x - 7 + i * 4, GY, f.x - 4 + i * 4, GY, f.x - 5.5 + i * 4, GY - h * k); } }
}

// ---------- 破防 ----------
function docCasting(D) {
  const s = D.s;
  return (s === 'spread' && D.sT < .55) || (s === 'rain' && D.sT < .55) || (s === 'summon' && D.n === 0) || (s === 'pool' && D.sT < .9) || (s === 'wave' && D.n === 0) || (s === 'vanish' && D.n === 1 && D.vis > .5);
}
function docStun(D, dur, msg) {
  if (D.fin || D.hp <= 0) return;
  D.s = 'stun'; D.sT = 0; D.n = 0; D.hit = false; D.vis = 1; DOCX.brk = 0; DOCX.stunDur = dur;
  D.hz = D.hz.filter(h => h.k !== 'rain');                          // 還沒落下的針雨取消
  D.pose = 3; DOCX.posed = true; sh = Math.max(sh, 5); hst = Math.max(hst, .18); sfx('boom');
  pops.push({ x: D.x, y: D.y - 30, t: 0, s: msg || '破防！', c: '#ffd24a' });
  burst(D.x, D.y - 10, 50, ['#ffd24a', '#ffffff', '#46ff9a'], 100); docCheer(16, 1.3); DOCX.hype = 1.5;
}

// ---------- 難度提高 ----------
BD[5] = 30;                                                          // 綠色注射彈 24 → 30
const _docMake0 = docMake;
docMake = function () { _docMake0(); B.hp = B.mhp = 4000; };         // 血量 3200 → 4000

// ---------- 接上原本的流程 ----------
const _docStart0 = docStart;
docStart = function () {
  const n0 = proj.length; _docStart0();
  DOCX.pend = proj.splice(n0, proj.length - n0);                    // 主角那一劍：等對峙畫面結束才放出去
  DOCX.vs = 1.9; DOCX.vsT = 0; bannerT = 0; DOCX.tr = null; DOCX.gray = 0; DOCX.say = null; DOCX.posed = false; DOCX.lx = null; docSetup(); DOCX.brk = 0; DOCX.prevPh = 1; docCheer(20, 1);
};
const _hurtDoctor0 = hurtDoctor;
hurtDoctor = function (d, x, y, big) {
  const D = B; if (!D || D.kind !== 'doc') return _hurtDoctor0(d, x, y, big);
  if (DOCX.vs > 0 || DOCX.tr) return;                               // 對峙中 / 變身中不吃傷害
  const stun = D.s === 'stun';
  _hurtDoctor0(stun ? d * 1.3 : d, x, y, big);
  if (stun) return;
  if (docCasting(D) && !D.fin) {
    DOCX.brk += big ? 2 : 1; DOCX.brkMax = D.phase >= 3 ? 5 : D.phase >= 2 ? 4 : 3;
    if (DOCX.brk >= DOCX.brkMax) docStun(D, D.phase >= 3 ? 1.2 : 1.6);
  }
};
const _strike0 = strike;
strike = function () {
  _strike0();
  if (!docArena() || st !== 'battle') return;
  for (const lp of DOCX.lamps) if (lp.st === 'hang') { const dx = (lp.x - P.x) * P.face; if (dx > -8 && dx < 40 && Math.abs(lp.y - (P.y - 12)) < 16) docDropLamp(lp); }
};
const _updDoctor0 = updDoctor;
updDoctor = function (dt) {
  const D = B; docSetup();
  const now = docNow(); DOCX.last = now;
  docCrowdUpdate(dt); docLamps(dt);
  if (DOCX.say) { DOCX.say.t += dt; if (DOCX.say.t > (DOCX.say.d || 1.2)) DOCX.say = null; }
  if (DOCX.gray > 0) DOCX.gray = Math.max(0, DOCX.gray - dt);
  // 1) 開場對峙
  if (DOCX.vs > 0) {
    DOCX.vs -= dt; DOCX.vsT += dt; D.s = 'idle'; D.sT = 0; D.vis = 1; D.face = P.x < D.x ? -1 : 1; updBullets(dt);
    if (DOCX.vsT > .55 && DOCX.vsT - dt <= .55) { sh = 6; sfx('boom'); }
    if (DOCX.vs <= 0) { proj.push(...DOCX.pend); DOCX.pend = []; BN = '博士戰'; bannerT = 1.4; sfx('tele'); D.cd = .6; }
    return;
  }
  // 5) 第二 → 第三階段的變身
  if (DOCX.tr) {
    const T = DOCX.tr; T.t += dt; D.s = 'idle'; D.sT = 0; D.vis = 1; D.hz = []; Bl = []; D.face = P.x < D.x ? -1 : 1;
    D.pose = T.t < .55 ? 1 : T.t < 1.0 ? 2 : T.t < 1.4 ? 4 : 1; DOCX.posed = true;
    if (!T.a && T.t > .55) { T.a = 1; sfx('tele'); burst(D.x + D.face * 6, D.y - 10, 40, ['#46ff9a', '#b8ffd8', '#ffffff'], 70); }       // 注射
    if (!T.b && T.t > 1.0) { T.b = 1; DOCX.gray = .45; sh = 10; hst = Math.max(hst, .25); sfx('boom'); FL = 1;                               // 斗篷撕裂
      for (let i = 0; i < 60; i++) { const a = random(TWO_PI), v = random(40, 130); parts.push({ x: D.x + random(-8, 8), y: D.y - random(0, 24), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, l: random(.6, 1.3), m: 1.2, c: random(['#0a0a10', '#1a1420', '#2a1a2a', '#ff2a3a']), s: random() < .4 ? 3 : 2, g: 120 }); }
      docCheer(40, 1.5); DOCX.hype = 2; }
    if (!T.c && T.t > 1.45) { T.c = 1; burst(D.x, D.y - 10, 90, ['#ff2a3a', '#ffffff', '#46ff9a'], 120); sh = 6; }
    if (T.t > 2.3) { DOCX.tr = null; D.cd = .5; if (DOCX.posed) { delete D.pose; DOCX.posed = false; } BN = '博士・最終形態'; bannerT = 1.8; D.torn = true; }
    updBullets(dt); return;
  }
  // 4) 暈眩中
  if (D.s === 'stun') {
    if (D.sT > DOCX.stunDur) { D.s = 'idle'; D.cd = .5; D.sT = 0; if (DOCX.posed) { delete D.pose; DOCX.posed = false; } }
  } else if (DOCX.posed && !D.fin) { delete D.pose; DOCX.posed = false; }
  // 吊燈的火光：瞬移被看穿，現身斬擊會慢一點
  if (DOCX.fires.length && D.s === 'vanish' && D.n === 1) D.sT -= dt * .35;
  const s0 = D.s, ph0 = D.phase, e0 = En.length;
  _updDoctor0(dt);
  if (s0 !== 'idle' && s0 !== 'stun' && D.s === 'idle' && !D.fin && D.phase === ph0) D.cd *= .75;   // 難度：招式之間的空檔縮短
  if (D.s === 'stun') D.vis = 1;
  // 召喚：從培養槽裡爬出來
  if (D.s === 'summon' && En.length > e0) for (let i = e0; i < En.length; i++) { const x = docBreakTube(En[i].x); if (x != null) En[i].x = x; }
  // 3) 招式預告
  if (s0 === 'idle' && D.s !== 'idle' && DOC_LINES[D.s]) { DOCX.say = { s: DOC_LINES[D.s], t: 0, k: D.s }; DOCX.brk = 0; }
  // 階段轉換
  if (ph0 === 1 && D.phase === 2) { docCheer(30, 1.3); DOCX.hype = 1.5; }
  if (ph0 === 2 && D.phase === 3) { DOCX.tr = { t: 0 }; DOCX.say = { s: '這點程度……還不夠！', t: 0, k: 'tr', d: 2.2 }; D.pose = 1; DOCX.posed = true; bannerT = 0; }
};

// ---------- 繪製 ----------
const _labProps0 = labProps;
labProps = function () {
  _labProps0();
  if (!docArena()) return;
  docSetup(); docCrowdBack(); docTubes(); docLampsDraw();
  const D = B, a = drawingContext;
  if (st === 'battle' && D.s && !D.fin) {                            // 地面警示
    if (D.s === 'wave' && D.n < 2) { a.globalAlpha = .25 + .2 * Math.sin(t * 24); R(null, RUN.lo, GY - 2, RUN.hi - RUN.lo, 2, '#ff3a4a'); a.globalAlpha = 1; }
    if (D.s === 'spread' && D.sT < .55) { const aim = Math.atan2(P.y - 12 - D.y, P.x - D.x), k = D.phase >= 3 ? 4 : D.phase >= 2 ? 3 : 2;
      stroke('rgba(255,58,74,' + (.15 + .15 * Math.sin(t * 30)) + ')'); strokeWeight(.8); for (let i = -k; i <= k; i++) { const an = aim + i * .2; line(D.x, D.y, D.x + Math.cos(an) * 90, D.y + Math.sin(an) * 90); } noStroke(); }
    if (D.s === 'summon' && D.n === 0) for (const tb of DOCX.tubes) if (!tb.broken) { a.globalAlpha = .3 + .3 * Math.sin(t * 20); R(null, tb.x - 9, GY - 48, 18, 2, '#ff3a4a'); a.globalAlpha = 1; }
    if (D.s === 'vanish' && D.n === 0 && DOCX.fires.length) {        // 火光照出博士的去向
      const tx0 = constrain(P.x - P.face * 34, RUN.lo + 14, RUN.hi - 14);
      a.globalAlpha = .5 + .3 * Math.sin(t * 16); fill('#ffd24a'); ellipse(tx0, GY + 1, 22, 4); R(null, tx0 - .5, GY - 30, 1, 30, '#ffd24a'); a.globalAlpha = .35; docSpec(D.x, GY, 1, 1.6, '#ff3a4a', false, '#000000', '#000000'); a.globalAlpha = 1; }
  }
};
const _drawBullets0 = drawBullets;
drawBullets = function () {
  _drawBullets0();
  if (!docArena()) return;
  const D = B, a = drawingContext;
  if (st === 'battle' && D.s === 'stun') {                           // 暈眩星星
    for (let i = 0; i < 3; i++) { const an = t * 5 + i * 2.1; R(null, D.x + Math.cos(an) * 9 - 1, D.y - 22 + Math.sin(an) * 2.5 - 1, 2, 2, '#ffd24a'); } }
  if (st === 'battle' && docCasting(D) && !D.fin && DOCX.vs <= 0) {   // 可打斷提示：頭上的破防格
    const n = DOCX.brkMax; for (let i = 0; i < n; i++) { a.globalAlpha = .8; R(null, D.x - n * 2.5 + i * 5, D.y - 30, 4, 2, i < DOCX.brk ? '#ffd24a' : '#5a5040'); } a.globalAlpha = 1; }
  if (DOCX.tr && DOCX.tr.t > .55 && DOCX.tr.t < 1.1) lightBloom(D.x, D.y - 6, 30, .5, '120,255,190', '40,200,120');
  if (D.torn && !D.fin && D.s !== 'down') { a.globalAlpha = .25 + .15 * Math.sin(t * 6); lightBloom(D.x, D.y - 4, 26, .25, '255,60,80', '160,20,40'); a.globalAlpha = 1; }
  docCrowdFront();
};
const _uiExtra0 = uiExtra;
uiExtra = function (rdt) {
  if (docArena() && DOCX.gray > 0) {                                 // 變身瞬間：畫面短暫黑白
    const c = drawingContext; c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = Math.min(1, DOCX.gray / .2); c.fillStyle = '#808080'; c.fillRect(0, 0, 768, 432); c.restore();
  }
  _uiExtra0(rdt);
  if (!docArena()) return;
  if (DOCX.say && st === 'battle') {                                  // 招式台詞：博士頭上的對話框
    const S = DOCX.say, u = Math.max(0, S.t), D = B, x = (D.x - camX) * 768 / W, y = (D.y - 34) * 432 / H - Math.min(1, u * 8) * 6, w = 26 + S.s.length * 17;
    const d = S.d || 1.2, al = u < .1 ? u / .1 : S.t > d - .2 ? Math.max(0, (d - S.t) / .2) : 1, c = drawingContext; c.globalAlpha = al;
    fill(10, 6, 14, 230); rect(x - w / 2, y - 18, w, 30, 6); fill('#ff3a4a'); triangle(x - 6, y + 12, x + 6, y + 12, x, y + 20); rect(x - w / 2, y - 18, w, 3, 6);
    tx(S.s, x, y - 2, 17, S.k === 'tr' ? '#ff6a7a' : '#ffe0e0'); c.globalAlpha = 1;
  }
  if (DOCX.vs > 0) docVSDraw();
};
function docVSDraw() {                                               // 開場對峙畫面
  const T = DOCX.vsT, c = drawingContext, out = Math.max(0, (T - 1.55) / .35), e = u => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 3);
  const sl = e(T / .35) * (1 - e(out)), bh = 64 * e(T / .25) * (1 - out);
  fill(0); rect(0, 0, 768, bh); rect(0, 432 - bh, 768, bh);
  c.save(); c.globalAlpha = .92 * (1 - out);
  // 左：主角（藍）
  const lx = -420 + 420 * sl; c.beginPath(); c.moveTo(lx, 120); c.lineTo(lx + 400, 120); c.lineTo(lx + 340, 312); c.lineTo(lx, 312); c.closePath(); c.fillStyle = '#10264a'; c.fill();
  c.save(); c.clip(); const ih = vnImg('hero', 'angry'); if (ih) { c.globalAlpha = .9 * (1 - out); image(ih, lx + 10, 112, 300, 300 * ih.height / ih.width); } c.restore();
  c.fillStyle = '#5ab0ff'; c.fillRect(lx, 306, 340, 6);
  // 右：博士（紅）
  const rx = 768 + 420 - 420 * sl; c.beginPath(); c.moveTo(rx, 120); c.lineTo(rx - 340, 120); c.lineTo(rx - 400, 312); c.lineTo(rx, 312); c.closePath(); c.fillStyle = '#4a0c18'; c.fill();
  c.save(); c.clip(); const idc = vnImg('doctor', 'smile'); if (idc) { c.globalAlpha = .9 * (1 - out); push(); translate(rx - 10, 112); scale(-1, 1); image(idc, 0, 0, 300, 300 * idc.height / idc.width); pop(); } c.restore();
  c.fillStyle = '#ff3a4a'; c.fillRect(rx - 340, 120, 340, 6);
  c.restore();
  c.globalAlpha = 1 - out;
  tx(HERO || '主角', lx + 60, 280, 34, '#ffffff', LEFT); tx('背負父親之劍的人', lx + 62, 254, 15, '#9fd0ff', LEFT);
  tx('博士', rx - 60, 150, 34, '#ffffff', RIGHT); tx('終末實驗的主宰', rx - 62, 176, 15, '#ffb0b8', RIGHT);
  if (T > .5) { const k = e((T - .5) / .15), s = 1 + (1 - k) * 1.5;                              // 中央 VS
    push(); translate(384, 216); scale(s); c.globalAlpha = k * (1 - out);
    tx('VS', 3, 3, 76, '#3a0a10'); tx('VS', 0, 0, 76, '#ffd24a'); pop();
    if (T < .75) { c.globalAlpha = (1 - (T - .5) / .25) * .8; fill(255); rect(0, 0, 768, 432); } }
  c.globalAlpha = 1;
}

// ---------- 博士外型：變身後斗篷殘破、身上有紅色裂光 ----------
const _docSprite0 = docSprite;
docSprite = function (cx, fy, face, vis, pose, tm) {
  _docSprite0(cx, fy, face, vis, pose, tm);
  if (B && B.kind === 'doc' && B.torn && vis > .2 && RUN.on && !Z3.on) {
    const a = drawingContext; a.globalAlpha = vis * (.6 + .3 * Math.sin(t * 8));
    R(null, cx - 6, fy - 4, 1, 4, '#ff2a3a'); R(null, cx - 2, fy - 2, 1, 2, '#ff2a3a'); R(null, cx + 4, fy - 5, 1, 5, '#ff2a3a'); R(null, cx + 7, fy - 3, 1, 3, '#ff2a3a');
    R(null, cx - 3, fy - 15, 1, 3, '#ff6a7a'); R(null, cx + 2, fy - 12, 1, 3, '#ff6a7a');
    a.globalAlpha = 1;
  }
};


// =====================================================================
//  第三章・美術強化
//  1. 天空戰的縱深：三層往下掠過的城市殘骸＋速度線
//  2. 父親怪物的裂縫：血量越低裂得越多，透出紅光、碎片剝落
//  3. 雷爆閃電：落雷瞬間整個畫面變成黑白剪影
//  4. 神鳥復活特寫：主角眼神特寫＋金色火焰從畫面邊緣燒進來，約 1.8 秒
// =====================================================================

// ---------- 1. 縱深殘骸 ----------
const Z3D = { far: [], mid: [], near: [] };
(function () {
  for (let i = 0; i < 16; i++) Z3D.far.push({ x: hs(i * 1.7) * W, o: hs(i * 2.9) * 400, s: 1 + (i % 3), sp: 38 + hs(i * 3.3) * 18 });
  for (let i = 0; i < 7; i++) Z3D.mid.push({ x: hs(i * 4.1 + 9) * W, o: hs(i * 5.7) * 600, w: 6 + (i % 3) * 3, h: 9 + (i % 2) * 6, sp: 105 + hs(i * 6.1) * 40, r: hs(i * 7.7) * 6.28, rv: (hs(i * 8.3) - .5) * 2 });
  for (let i = 0; i < 3; i++) Z3D.near.push({ side: i % 2, o: hs(i * 9.1) * 900, w: 22 + i * 6, sp: 300 + i * 60 });
})();
function z3Chunk(cx, cy, w, h, r, col, lit) {                         // 旋轉的大樓碎塊（帶一點窗光）
  push(); translate(cx, cy); rotate(r);
  fill(col); rect(-w / 2, -h / 2, w, h); fill('rgba(0,0,0,.35)'); rect(-w / 2, h / 4, w, h / 4);
  fill(col); triangle(-w / 2, -h / 2, -w / 2 + w * .4, -h / 2, -w / 2, -h / 2 - h * .3);
  if (lit) { fill('rgba(255,200,120,.75)'); for (let k = 0; k < 3; k++) rect(-w / 2 + 1.5 + (k % 2) * (w / 2), -h / 2 + 2 + k * (h / 3.2), 1.2, 1.2); }
  pop();
}
function z3Depth(L, SO) {
  const a = drawingContext, k = SO ? 1.5 : 1;
  for (const d of Z3D.far) { const y = ((t * d.sp * k + d.o) % (H + 20)) - 10; a.globalAlpha = .35; R(null, L + d.x, y, d.s, d.s + 1, SO ? '#3a4060' : '#5a5070'); }
  for (const d of Z3D.mid) { const span = H + 40, y = ((t * d.sp * k + d.o) % span) - 20; a.globalAlpha = .55;
    z3Chunk(L + d.x, y, d.w, d.h, d.r + t * d.rv, SO ? '#1a1e30' : '#2a2638', !SO || Math.sin(t * 9 + d.o) > 0);
    a.globalAlpha = .12; R(null, L + d.x - .5, y - d.h - 14, 1, 14, '#c8d0ff'); }
  a.globalAlpha = .08 * k;                                           // 速度線
  for (let i = 0; i < 14; i++) { const x = L + (i < 7 ? hs(i * 3.9) * 50 : W - 50 + hs(i * 3.9) * 50), y = ((t * (380 + i * 25) * k + i * 77) % (H + 60)) - 30; R(null, x, y, 1, 26 + (i % 3) * 10, '#e8ecff'); }
  a.globalAlpha = 1;
}
function z3DepthNear() {                                             // 前景：偶爾從畫面兩側高速掠過的巨大殘骸（不擋到中間的戰鬥）
  if (!Z3.sky || Z3.clash) return;
  const L = Math.floor(RUN.lx), a = drawingContext, k = Z3.storm ? 1.4 : 1;
  for (const d of Z3D.near) { const span = H + 700, y = ((t * d.sp * k + d.o) % span) - 60; if (y > H + 40) continue;
    const x = d.side ? L + W - d.w * .6 : L - d.w * .4; a.globalAlpha = Z3.sil > 0 ? 1 : .72;
    z3Chunk(x + d.w / 2, y, d.w, d.w * 1.4, .3 * Math.sin(d.o), '#05060c', false);
    a.globalAlpha = .18; R(null, x + d.w * .3, y - d.w * 1.4 - 40, 2, 40, '#9aa4d8'); }
  a.globalAlpha = 1;
}
const _skyRush0 = skyRush;
skyRush = function (L, SO) { _skyRush0(L, SO); z3Depth(L, SO); };

// ---------- 2. 父親的裂縫 ----------
const Z3CR = [];
(function () {
  for (let i = 0; i < 14; i++) {
    let x = -13 + hs(i * 2.3 + 1) * 24, y = -46 + hs(i * 3.1 + 2) * 26; const pts = [[x, y]];
    let ang = hs(i * 4.7) * 6.28;
    for (let s = 0; s < 4; s++) { ang += (hs(i * 5.3 + s) - .5) * 1.6; const l = 2.5 + hs(i * 6.1 + s) * 3.5; x += Math.cos(ang) * l; y += Math.sin(ang) * l; pts.push([x, y]); }
    Z3CR.push(pts);
  }
})();
const Z3POSE = { wind: [-2, 0], swing: [5, 0], crouch: [7, 8], charge: [13, 4], leap: [-3, -3], slam: [8, 5], stagger: [8, 4], roar: [-7, 0] };
function z3Crack(bo) {                                               // 0~1：越大越破
  const lost = 1 - Math.max(0, bo.hp) / bo.mhp;
  return Math.max(0, Math.min(1, (bo.tier - 1) * .33 + lost * .42 + (bo.tier === 1 && bo.phase >= 2 ? .08 : 0)));
}
const _fatherSprite0 = fatherSprite;
fatherSprite = function (cx, fy, face, pose, ph, T, fl, sc) {
  _fatherSprite0(cx, fy, face, pose, ph, T, fl, sc);
  const bo = Z3.boss; if (!bo || sc < .8 || !Z3.on || bo.hp <= 0 && bo.tier < 3) return;
  const cr = z3Crack(bo), n = Math.ceil(cr * Z3CR.length); if (!n) return;
  const lp = Z3POSE[pose] || [0, 0], lean = lp[0], crouch = lp[1], g = drawingContext, pu = .6 + .4 * Math.sin(T * 6), hot = fl ? 1 : 0;
  const col = bo.tier === 3 ? '255,70,120' : '255,70,40';
  push(); translate(cx, fy); scale(face * sc, sc);
  const P2 = (p) => { const u = Math.max(0, Math.min(1, (-p[1] - 18) / 30)); return [p[0] + lean * u, p[1] + crouch * .8]; };
  for (let i = 0; i < n; i++) {
    const pts = Z3CR[i].map(P2);
    stroke('#14040a'); strokeWeight(1.6); for (let s = 1; s < pts.length; s++) line(pts[s - 1][0], pts[s - 1][1], pts[s][0], pts[s][1]);
    stroke('rgba(' + col + ',' + Math.min(1, (.55 + .45 * pu) * (.6 + cr * .6) + hot) + ')'); strokeWeight(.75); for (let s = 1; s < pts.length; s++) line(pts[s - 1][0], pts[s - 1][1], pts[s][0], pts[s][1]);
  }
  noStroke();
  if (cr > .45) for (let i = 0; i < Math.min(n, 6); i++) { const p = P2(Z3CR[i][2]); lightBloom(p[0], p[1], 5 + cr * 5, .25 * pu * cr + hot * .3, '255,200,150', col); }
  if (cr > .6) for (let i = 0; i < 3; i++) { const p = P2(Z3CR[i * 3][1]); g.globalAlpha = .9; fill('#0a0206'); ellipse(p[0], p[1], 3.2, 2.4); g.globalAlpha = .7 * pu; fill('rgba(' + col + ',1)'); ellipse(p[0], p[1], 1.6, 1.2); g.globalAlpha = 1; }
  pop();
  if (cr > .5 && st === 'z3' && Math.random() < .08 * cr) {          // 身體剝落的碎片
    const p = P2(Z3CR[Math.floor(Math.random() * n)][0]);
    parts.push({ x: cx + p[0] * face * sc, y: fy + p[1] * sc, vx: random(-14, 14), vy: random(-20, 0), l: random(.5, 1), m: 1, c: random(['#3a2433', '#7b5e72', '#ff4a2a']), s: random() < .5 ? 2 : 1, g: 160 });
  }
};

// ---------- 3. 落雷剪影 ----------
const _z3Thunder0 = z3Thunder;
z3Thunder = function () { _z3Thunder0(); Z3.sil = .16; };
const _z3Draw0 = z3Draw;
z3Draw = function (rdt) {
  _z3Draw0(rdt);
  if (Z3.sil > 0 && Z3.sky) {                                         // 落雷：短暫閃白（不再用剪影濾鏡，避免卡頓）
    Z3.sil -= rdt || 0;
    const c = drawingContext, k = Math.max(0, Z3.sil / .16);
    c.save(); c.globalAlpha = .45 * k; c.fillStyle = '#eef2ff'; c.fillRect(Math.floor(camX), 0, W, H); c.restore();
  }
  z3DepthNear();
};

// ---------- 4. 神鳥復活特寫 ----------
const REV = { on: false, t: 0, cut: null, boom: false };
const REV_LEN = 1.8;
const _cutKey0 = cutKey;
cutKey = function (esc) { if (REV.on) { if (esc) REV.on = false; else return; } return _cutKey0(esc); };
const _cutDraw0 = cutDraw;
cutDraw = function (rdt) {
  if (CUT && CUT.key === 'ch3h' && CUT.i === 0 && REV.cut !== CUT) { REV.cut = CUT; REV.on = true; REV.t = 0; REV.boom = false; }
  if (REV.on) { REV.t += rdt || 0; if (CUT) CUT.t = 0; if (REV.t >= REV_LEN) REV.on = false; }
  _cutDraw0(rdt);
  if (REV.on) { push(); scale(width / 768, height / 432); revDraw(REV.t); pop(); }
};
function revDraw(T) {
  const c = drawingContext, e = u => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3), pr = e(T / 1.15);
  const fin = Math.max(0, (T - 1.35) / .45);                          // 最後：白光炸開 → 淡回劇情
  c.save();
  c.globalAlpha = Math.min(1, T / .12) * (1 - fin); fill(8, 3, 2); rect(0, 0, 768, 432);
  { const g = c.createRadialGradient(384, 220, 10, 384, 220, 420); g.addColorStop(0, 'rgba(255,190,80,' + (.45 * pr) + ')'); g.addColorStop(1, 'rgba(120,20,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 768, 432); }
  // 身後展開的金色羽翼
  c.globalCompositeOperation = 'lighter';
  for (const sd of [-1, 1]) for (let k = 0; k < 7; k++) {
    const an = -.25 - k * .2, len = (180 + k * 22) * pr, x0 = 384 + sd * 30, y0 = 230, x1 = x0 + sd * Math.cos(an) * len, y1 = y0 + Math.sin(an) * len * 1.1;
    c.globalAlpha = (.18 + .05 * k) * (1 - fin); fill(k % 2 ? '#ffb030' : '#ffe08a'); triangle(x0, y0, x1, y1, x1 - sd * 40, y1 + 40 + k * 6);
  }
  c.globalCompositeOperation = 'source-over';
  // 主角眼神特寫
  const img = vnImg('hero', 'angry');
  if (img) { const s = 2.8 + .3 * e(T / REV_LEN), x0 = 384 - 110 * s, y0 = 214 - 170 * s; c.globalAlpha = Math.min(1, T / .25) * (1 - fin); image(img, x0, y0, img.width * s, img.height * s);
    c.globalCompositeOperation = 'overlay'; c.globalAlpha = .55 * (1 - fin); fill('#ffb020'); rect(0, 0, 768, 432); c.globalCompositeOperation = 'source-over'; }
  else { c.globalAlpha = .9 * (1 - fin); tx('◆', 384, 214, 120, '#ffe08a'); }
  // 從四邊燒進來的金色火焰
  c.globalCompositeOperation = 'lighter';
  const fl = (x, y, nx, ny, h, k) => { const w = 26, tx0 = x + nx * h, ty0 = y + ny * h, px = -ny, py = nx; fill(k ? '#ff9a1f' : '#ffe36a'); triangle(x + px * w / 2, y + py * w / 2, x - px * w / 2, y - py * w / 2, tx0 + px * Math.sin(t * 9 + x) * 6, ty0 + py * Math.sin(t * 9 + y) * 6); };
  c.globalAlpha = .55 * (1 - fin);
  for (let i = 0; i <= 24; i++) { const u = i / 24, f = (60 + 70 * hs(i * 1.7) + 18 * Math.sin(t * 11 + i)) * pr; fl(u * 768, 432, 0, -1, f, i % 2); fl(u * 768, 0, 0, 1, f * .7, (i + 1) % 2); }
  for (let i = 0; i <= 14; i++) { const u = i / 14, f = (70 + 60 * hs(i * 2.9) + 16 * Math.sin(t * 10 + i)) * pr; fl(0, u * 432, 1, 0, f, i % 2); fl(768, u * 432, -1, 0, f, (i + 1) % 2); }
  c.globalAlpha = .9 * (1 - fin);
  for (let i = 0; i < 40; i++) { const u = (t * (.4 + hs(i) * .6) + hs(i * 3.3)) % 1, x = hs(i * 5.1) * 768, y = 432 - u * 432 * pr; R(null, x, y, 3, 3, i % 3 ? '#ffe36a' : '#ffffff'); }
  c.globalCompositeOperation = 'source-over';
  // 黑邊＋「涅槃」
  c.globalAlpha = 1 - fin; fill(0); const bh = 54 * e(T / .2); rect(0, 0, 768, bh); rect(0, 432 - bh, 768, bh);
  if (T > .55) { const k = e((T - .55) / .3); c.globalAlpha = k * (1 - fin); push(); translate(384, 360); scale(1.25 - .25 * k); tx('涅　槃', 3, 3, 54, '#5a1a00'); tx('涅　槃', 0, 0, 54, '#ffe9a8'); pop(); }
  // 白光
  const wf = T < 1.35 ? Math.max(0, (T - 1.15) / .2) : 1 - fin;
  if (wf > 0) { c.globalAlpha = Math.min(1, wf); fill(255, 250, 230); rect(0, 0, 768, 432); }
  if (!REV.boom && T > 1.3) { REV.boom = true; sfx('boom'); sh = 10; }
  c.restore();
}


// =====================================================================
//  第三章・空中平台強化
//  ・平台：實驗室地板花紋、警示條、破碎邊緣與鋼筋、下方的火焰與黑煙、電纜火花
//  ・殘骸：翻倒的手術台、碎裂的培養槽、斷牆、被風吹走的紀錄紙
//  ・積水倒影：閃電／金色鳳凰／父親的紅光會映在水窪上
//  ・地面痕跡：砸地裂痕、落雷焦痕、邊緣隨戰鬥崩落
//  ・旋轉警示燈、涅槃後散落燃燒的金色羽毛
//  ・地板崩裂：預警 → 破洞；主角掉下去會損失大量血量，母親的靈魂把他拉回來
//  ・父親特效：砸地煙塵、加長的骨刺、衝撞殘影與速度線、爪擊刀光、咆哮震波
//  ・第三章整體難度提高
// =====================================================================
const Z3P = { dec: [], holes: [], dust: [], fx: [], ghosts: [], papers: [], holeT: 0, fall: null, prev: {}, ghostSkip: false };
const Z3P_PUD = [[70, 128, 16, 3.2], [196, 112, 13, 2.6], [128, 146, 20, 3.6], [236, 138, 12, 2.6], [44, 108, 10, 2.2]];
const Z3P_FEA = [[60, 118], [104, 140], [150, 106], [188, 132], [224, 120], [252, 148], [36, 146], [132, 124]];
const Z3P_BITE = [[0, 102, 7], [1, 110, 9], [0, 128, 8], [1, 134, 7], [0, 146, 10], [1, 150, 9], [0, 116, 6], [1, 122, 8]];
function z3pSky(y) { const k = Math.pow(Math.min(1, Math.max(0, y / H)), 1.6); return Z3.storm ? mixA([6, 8, 24], [30, 20, 60], k) : mixA([4, 6, 18], [62, 14, 24], k); }
function z3pXL(y) { return 22 - 20 * (y - 94) / 62; }
function z3pXR(y) { return 266 + 20 * (y - 94) / 62; }
function z3pProg() { const bo = Z3.boss; if (!bo) return 0; if (bo.tier === 2) return Math.min(1, (1 - bo.hp / bo.mhp) / .65); if (bo.tier >= 3) return 1; return 0; }

// ---------- 平台本體 ----------
function z3pFloor() {
  const L = Math.floor(RUN.lx), a = drawingContext, SO = !!Z3.storm;
  // 金屬板接縫與鉚釘
  for (let r = 0; r < 6; r++) { const y = 98 + r * 10; for (let k = -8; k <= 8; k++) { const x = L + 144 + k * (13 + 15 * (y - 94) / 62); if (x > L + z3pXL(y) + 3 && x < L + z3pXR(y) - 3) { R(null, x - .5, y - .5, 1, 1, 'rgba(160,200,215,.22)'); } } }
  // 後緣的黃黑警示條
  for (let x = 24; x < 264; x += 6) { R(null, L + x, 95, 3, 2, (x / 6 | 0) % 2 ? '#c9a020' : '#1a1a14'); }
  a.globalAlpha = .55; for (let y = 98; y < 156; y += 4) { const xl = z3pXL(y), xr = z3pXR(y); R(null, L + xl + 1, y, 2, 2, (y / 4 | 0) % 2 ? '#c9a020' : '#141410'); R(null, L + xr - 3, y, 2, 2, (y / 4 | 0) % 2 ? '#c9a020' : '#141410'); } a.globalAlpha = 1;
  // 後方殘骸：斷牆、翻倒的手術台、碎裂的培養槽、彎曲的鋼筋
  fill('#0e171c'); quad(L + 196, 94, L + 246, 94, L + 244, 78, L + 200, 72); R(null, L + 206, 78, 14, 9, '#081014'); a.globalAlpha = .5; R(null, L + 207, 79, 12, 7, SO ? '#3a4a80' : '#5a2a3a'); a.globalAlpha = 1;
  R(null, L + 200, 72, 1, 22, '#2a3c44'); stroke('#3a4a52'); strokeWeight(.8); line(L + 230, 78, L + 233, 66); line(L + 236, 80, L + 241, 70); line(L + 241, 70, L + 245, 72); line(L + 214, 74, L + 212, 64); noStroke();
  fill('#18242a'); quad(L + 44, 99, L + 70, 99, L + 72, 95, L + 46, 95); R(null, L + 46, 99, 2, 3, '#0c1418'); R(null, L + 67, 99, 2, 3, '#0c1418'); R(null, L + 48, 94, 22, 1, '#3a5058');
  R(null, L + 228, 92, 16, 3, '#26363e'); fill('#1a3a30'); triangle(L + 229, 92, L + 232, 84, L + 235, 92); triangle(L + 238, 92, L + 242, 86, L + 243, 92); a.globalAlpha = .45; fill('#2aff9a'); ellipse(L + 236, 97, 26, 3); a.globalAlpha = 1;
  stroke('#3a4a52'); strokeWeight(.8); for (const [x, h, b] of [[34, 9, 3], [92, 6, -2], [120, 11, 4], [166, 7, -3], [258, 8, 2]]) { line(L + x, 94, L + x + b * .3, 94 - h); line(L + x + b * .3, 94 - h, L + x + b, 94 - h - 2); } noStroke();
  // 後緣的缺口
  for (const [x0, w, d] of [[60, 14, 3], [140, 10, 2], [178, 16, 4]]) { fill(z3pSky(94)); triangle(L + x0, 94, L + x0 + w, 94, L + x0 + w * .45, 94 + d); }
  // 邊緣隨戰鬥崩落
  const pg = z3pProg(), nb = Math.floor(pg * Z3P_BITE.length);
  for (let i = 0; i < nb; i++) { const [sd, y, d] = Z3P_BITE[i], x = sd ? z3pXR(y) : z3pXL(y), s = sd ? -1 : 1; fill(z3pSky(y)); quad(L + x - s * 2, y - 5, L + x + s * d, y - 2, L + x + s * (d - 2), y + 3, L + x - s * 2, y + 5); R(null, L + x + s * (d - 1), y - 2, 1, 5, '#2a3c44'); }
  // 積水：倒影與雨滴漣漪
  for (const [x, y, rx, ry] of Z3P_PUD) {
    a.globalAlpha = .6; fill('#0c1a28'); ellipse(L + x, y, rx * 2, ry * 2); a.globalAlpha = .3; fill('#4a6a90'); ellipse(L + x, y - .3, rx * 1.6, ry * 1.3); a.globalAlpha = .45; R(null, L + x - rx * .5, y - ry * .3, rx * .7, .6, '#cfe0ff'); a.globalAlpha = 1;
    const fl = Math.max(Z3.flash || 0, Z3.sil > 0 ? 1 : 0); if (fl > 0) { a.globalAlpha = .6 * fl; fill('#e8f0ff'); ellipse(L + x, y, rx * 1.8, ry * 1.6); a.globalAlpha = 1; }
    if (P.gold && Math.abs(P.x - (L + x)) < 50 && Math.abs(P.z - y) < 18) lightBloom(L + x, y, rx * 1.2, .35 * (1 - Math.abs(P.x - (L + x)) / 50), '255,230,150', '255,160,40');
    const bo = Z3.boss; if (bo && Math.abs(bo.x - (L + x)) < 70) lightBloom(L + x, y, rx, .1, bo.tier === 3 ? '200,140,255' : '255,120,120', bo.tier === 3 ? '120,60,200' : '200,40,60');
    if (SO) for (let k = 0; k < 2; k++) { const u = (t * 1.6 + k * .5 + x * .01) % 1; a.globalAlpha = (1 - u) * .5; noFill(); stroke('#9ab8d8'); strokeWeight(.5); ellipse(L + x + (hs(x + k + Math.floor(t * 1.6)) - .5) * rx, y, 2 + u * 7, (2 + u * 7) * .3); noStroke(); a.globalAlpha = 1; }
  }
  // 地面痕跡：砸地裂痕、落雷焦痕
  for (const d of Z3P.dec) { const k = Math.min(1, d.t / 1.5);
    if (d.k === 'crack') { stroke('#0a0306'); strokeWeight(1.4); for (let i = 0; i < 7; i++) { const an = i / 7 * 6.28 + d.s, l = 10 + hs(d.s + i) * 14; line(d.x, d.z, d.x + Math.cos(an) * l, d.z + Math.sin(an) * l * .35); }
      stroke('rgba(255,90,60,' + (.6 * k) + ')'); strokeWeight(.6); for (let i = 0; i < 7; i++) { const an = i / 7 * 6.28 + d.s, l = 10 + hs(d.s + i) * 14; line(d.x, d.z, d.x + Math.cos(an) * l, d.z + Math.sin(an) * l * .35); } noStroke(); }
    else { a.globalAlpha = .6 * k; fill('#050304'); ellipse(d.x, d.z, 22, 6); a.globalAlpha = .8 * k; for (let i = 0; i < 4; i++) R(null, d.x - 8 + i * 5, d.z - 1 + Math.sin(t * 6 + i) * .5, 1, 1, '#ff7a2a'); a.globalAlpha = 1; } }
  // 涅槃之後：燃燒的金色羽毛
  if (P.gold) for (const [x, y] of Z3P_FEA) { fill('#ffd24a'); ellipse(L + x, y, 6, 1.6); R(null, L + x - 3, y - .3, 6, .6, '#fff2b0'); const h = 2 + 1.5 * Math.sin(t * 10 + x); fill('#ff9a1f'); triangle(L + x - 1.5, y, L + x + 1.5, y, L + x, y - h); }
  // 旋轉警示燈
  { const bx = L + 30, by = 99; R(null, bx - 1, by - 10, 2, 10, '#26363e'); R(null, bx - 3, by - 13, 6, 3, '#5a1018'); const an = t * 3.2, on = Math.cos(an) > 0;
    R(null, bx - 2, by - 13, 4, 2, on ? '#ff4a4a' : '#9a2028'); lightBloom(bx, by - 12, 10, on ? .5 : .2, '255,90,90', '200,20,30');
    const c = drawingContext; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .1 + .06 * Math.cos(an);
    const ex = bx + Math.cos(an) * 160, ey = 124 + Math.sin(an) * 30; fill('#ff3a3a'); triangle(bx, by - 12, ex - 14, ey - 6, ex + 14, ey + 6); c.restore(); }
}
function z3pUnder() {                                                // 平台下方：火焰、黑煙往下拖、垂下的電纜
  const L = Math.floor(RUN.lx), a = drawingContext;
  for (const [x, sd] of [[4, 0], [10, 0], [278, 1], [284, 1], [60, 2], [150, 2], [228, 2]]) {
    const y0 = sd === 2 ? 158 : 150;
    for (let i = 0; i < 4; i++) { const u = (t * (1.4 + i * .2) + i * .25 + x * .01) % 1; a.globalAlpha = (1 - u) * .45; fill(i % 2 ? '#2a2228' : '#1a1418'); ellipse(L + x + Math.sin(t * 2 + i) * 3, y0 + u * 30, 8 + u * 14, 6 + u * 10); }
    a.globalAlpha = 1;
    for (let i = 0; i < 3; i++) { const h = 6 + 4 * Math.sin(t * 13 + i * 2 + x); fill(i % 2 ? '#ff7a1a' : '#ffd24a'); triangle(L + x - 4 + i * 3, y0 + 2, L + x - 1 + i * 3, y0 + 2, L + x - 2.5 + i * 3, y0 + 2 - h); }
    lightBloom(L + x, y0, 14, .3, '255,180,90', '255,80,20');
  }
  stroke('#141c20'); strokeWeight(.8); for (const [x, y, l] of [[6, 132, 18], [282, 120, 22], [276, 146, 12]]) { const sw = Math.sin(t * 2 + x) * 3; line(L + x, y, L + x + sw, y + l); if (Math.sin(t * 17 + x) > .92) { noStroke(); R(null, L + x + sw - 1, y + l - 1, 2, 2, '#bfe8ff'); lightBloom(L + x + sw, y + l, 6, .5, '200,240,255', '120,180,255'); stroke('#141c20'); } } noStroke();
}

// ---------- 破洞 ----------
function z3pHoleSpawn(x, z) {
  if (!Z3.sky || Z3.clash) return;
  const L = RUN.lx; x = constrain(x, L + 40, L + W - 40); z = constrain(z, Z3.zmin + 6, Z3.zmax - 6);
  if (Z3P.holes.length >= 2 || Z3P.holes.some(h => Math.abs(h.x - x) < 40 && Math.abs(h.z - z) < 16)) return;
  Z3P.holes.push({ x, z, rx: 15, rz: 5.5, st: 'warn', t: 1.3, s: Math.random() * 6 }); sfx('tele');
}
function z3pHoles(dt) {
  for (let i = Z3P.holes.length - 1; i >= 0; i--) { const h = Z3P.holes[i]; h.t -= dt;
    if (h.st === 'warn') { if (Math.random() < dt * 20) parts.push({ x: h.x + random(-h.rx, h.rx), y: h.z - 1, vx: random(-6, 6), vy: random(-24, -8), l: .4, m: .4, c: '#6a7a80', s: 1, g: 120 });
      if (h.t <= 0) { h.st = 'open'; h.t = 8; sh = Math.max(sh, 5); sfx('boom'); burst(h.x, h.z - 2, 30, ['#4a5a60', '#8a9aa0', '#ff7a3a'], 80); z3pDust(h.x, h.z, 8, 1); } }
    else if (h.st === 'open') { if (h.t <= 0) { h.st = 'close'; h.t = .6; } }
    else if (h.t <= 0) Z3P.holes.splice(i, 1);
  }
}
function z3pHoleK(h) { return h.st === 'close' ? Math.max(0, h.t / .6) : 1; }
function z3pIn(h, x, z, k) { const s = z3pHoleK(h); return h.st === 'open' && ((x - h.x) / (h.rx * s)) ** 2 + ((z - h.z) / (h.rz * s)) ** 2 < (k || .8); }
function z3pHolesDraw() {
  const a = drawingContext;
  for (const h of Z3P.holes) {
    if (h.st === 'warn') { const k = 1 - h.t / 1.3, pu = .5 + .5 * Math.sin(t * 30);
      a.globalAlpha = .25 + .35 * pu; fill('#ff3a4a'); ellipse(h.x, h.z, h.rx * 2, h.rz * 2); a.globalAlpha = 1;
      stroke('rgba(255,200,120,' + (.5 + .5 * k) + ')'); strokeWeight(.7); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.28 + h.s; line(h.x, h.z, h.x + Math.cos(an) * h.rx * k, h.z + Math.sin(an) * h.rz * k); } noStroke();
      continue; }
    const s = z3pHoleK(h), rx = h.rx * s, rz = h.rz * s; if (rx < .5) continue;
    fill('#05070c'); ellipse(h.x, h.z, rx * 2 + 4, rz * 2 + 2);
    fill('#020308'); ellipse(h.x, h.z + .5, rx * 2, rz * 2); drawingContext.globalAlpha = .6; fill(z3pSky(150)); ellipse(h.x, h.z + 1.2, rx * 1.4, rz * 1.1); drawingContext.globalAlpha = 1;   // 洞裡看得到遙遠的下方
    a.globalAlpha = .5; for (let i = 0; i < 3; i++) { const u = (t * .9 + i * .33) % 1; R(null, h.x - rx * .7 + i * rx * .5, h.z - rz + u * rz * 2, rx * .5, .8, '#8a98c0'); } a.globalAlpha = 1;
    fill('#1a262c'); for (let i = 0; i < 7; i++) { const an = i / 7 * 6.28 + h.s, x = h.x + Math.cos(an) * rx, y = h.z + Math.sin(an) * rz; triangle(x, y, x + Math.cos(an + 1.6) * 4, y + Math.sin(an + 1.6) * 1.5, x - Math.cos(an) * 3, y - Math.sin(an) * 1.2); }
    noFill(); stroke('#3a5058'); strokeWeight(.6); ellipse(h.x, h.z, rx * 2 + 3, rz * 2 + 1.5); noStroke();
  }
}

// ---------- 煙塵 / 刀光 / 震波 / 殘影 ----------
function z3pDust(x, z, n, pw) {
  for (let i = 0; i < n; i++) { const an = Math.random() * 6.28, v = (20 + Math.random() * 50) * (pw || 1); Z3P.dust.push({ x, z, y: 0, vx: Math.cos(an) * v, vz: Math.sin(an) * v * .35, vy: 6 + Math.random() * 14, r: 4 + Math.random() * 5, t: 0, life: .8 + Math.random() * .6, c: Math.random() < .5 ? '#5a5258' : '#7a6e70' }); }
}
function z3pFxUpdate(dt) {
  for (let i = Z3P.dust.length - 1; i >= 0; i--) { const d = Z3P.dust[i]; d.t += dt; d.x += d.vx * dt; d.z += d.vz * dt; d.y += d.vy * dt; d.vx *= Math.pow(.15, dt); d.vz *= Math.pow(.15, dt); d.r += dt * 10; if (d.t > d.life) Z3P.dust.splice(i, 1); }
  for (let i = Z3P.fx.length - 1; i >= 0; i--) { const f = Z3P.fx[i]; f.t += dt; if (f.t > f.life) Z3P.fx.splice(i, 1); }
  for (let i = Z3P.dec.length - 1; i >= 0; i--) { const d = Z3P.dec[i]; d.t -= dt; if (d.t <= 0) Z3P.dec.splice(i, 1); }
  for (let i = Z3P.ghosts.length - 1; i >= 0; i--) { const g = Z3P.ghosts[i]; g.t += dt; if (g.t > .24) Z3P.ghosts.splice(i, 1); }
  if (Z3.sky && Math.random() < dt * 1.2 && Z3P.papers.length < 6) Z3P.papers.push({ x: RUN.lx - 10, y: 60 + Math.random() * 90, vx: 70 + Math.random() * 60, ph: Math.random() * 6 });
  for (let i = Z3P.papers.length - 1; i >= 0; i--) { const p = Z3P.papers[i]; p.x += p.vx * dt; p.y += Math.sin(t * 4 + p.ph) * 18 * dt - 6 * dt; if (p.x > RUN.lx + W + 10) Z3P.papers.splice(i, 1); }
}
function z3pFront() {
  const a = drawingContext;
  for (const d of Z3P.dust) { const k = 1 - d.t / d.life; a.globalAlpha = .45 * k; fill(d.c); ellipse(d.x, d.z - d.y, d.r * 2, d.r * 1.5); }
  a.globalAlpha = 1;
  for (const f of Z3P.fx) { const u = f.t / f.life, c = drawingContext;
    if (f.k === 'slash') { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - u; noFill(); stroke('#ffffff'); strokeWeight(3 * (1 - u) + .5); arc(f.x, f.y, f.r * 2, f.r * 1.2, f.a0, f.a1); stroke('#ff8a9a'); strokeWeight(1.2); arc(f.x, f.y, f.r * 2 - 6, f.r * 1.2 - 4, f.a0, f.a1); noStroke(); c.restore(); }
    else if (f.k === 'roar') { a.globalAlpha = (1 - u) * .6; noFill(); stroke(f.c || '#ffd0d0'); strokeWeight(1.2); ellipse(f.x, f.y, 10 + u * 120, (10 + u * 120) * .6); noStroke(); a.globalAlpha = 1; }
    else if (f.k === 'streak') { a.globalAlpha = (1 - u) * .5; R(null, f.x, f.y, f.w, 1, '#ffffff'); a.globalAlpha = 1; } }
  for (const p of Z3P.papers) { push(); translate(p.x, p.y); rotate(Math.sin(t * 6 + p.ph) * .8); a.globalAlpha = .8; R(null, -2.5, -1.8, 5, 3.6, '#d8d4c8'); R(null, -1.8, -.8, 3.6, .4, '#8a8478'); R(null, -1.8, .4, 3, .4, '#8a8478'); a.globalAlpha = 1; pop(); }
}
function z3pAlpha(base, fn) {                                       // 讓整個繪圖（就算裡面會把透明度設回 1）都乘上一個透明度
  const c = drawingContext, proto = Object.getPrototypeOf(c), d = proto && Object.getOwnPropertyDescriptor(proto, 'globalAlpha');
  if (!d || !d.set) { c.globalAlpha = base; fn(); c.globalAlpha = 1; return; }
  let cur = 1; Object.defineProperty(c, 'globalAlpha', { configurable: true, get: () => cur, set: v => { cur = v; d.set.call(c, v * base); } });
  try { c.globalAlpha = 1; fn(); } finally { delete c.globalAlpha; c.globalAlpha = 1; }
}
function z3pGhosts() {                                               // 衝撞殘影：白色剪影留在後方
  const bo = Z3.boss; if (!bo) return; const a = drawingContext;
  Z3P.ghostSkip = true;
  for (const g of Z3P.ghosts) z3pAlpha(.3 * (1 - g.t / .24), () => fatherSprite(g.x, g.z, g.f, 'charge', bo.phase, t, true, bo.sc));
  a.globalAlpha = 1; Z3P.ghostSkip = false;
}

// ---------- 墜落 → 母親的靈魂 ----------
function z3pFallStart(h) {
  const dmg = Math.round(P.mhp * .3); P.hp = Math.max(1, P.hp - dmg); P.inv = 9; P.sw = -1; P.cast = -1; P.dd = 0; P.vy = 0;
  Z3P.fall = { t: 0, hx: h.x, hz: h.z, x0: P.x, z0: P.z, said: false };
  pops.push({ x: P.x, y: P.z - 30, t: 0, s: '墜落！ -' + dmg, c: '#ff4a5a' }); sh = 8; sfx('hit');
}
function z3pSafe() {                                                 // 找一個離破洞與父親都遠的落點
  const L = RUN.lx, bo = Z3.boss; let best = [L + 144, 122], bs = -1e9;
  for (let i = 0; i < 24; i++) { const x = L + 40 + (i % 6) * 42, z = Z3.zmin + 8 + Math.floor(i / 6) * 9; let s = 0;
    for (const h of Z3P.holes) s += Math.min(60, Math.hypot(x - h.x, (z - h.z) * 3)); if (bo) s += Math.min(80, Math.abs(x - bo.x)); if (s > bs) { bs = s; best = [x, z]; } }
  return best;
}
function z3pFallUpdate(dt) {
  const F = Z3P.fall; F.t += dt;
  if (F.t < .55) { P.x += (F.hx - P.x) * Math.min(1, dt * 10); P.z += (F.hz - P.z) * Math.min(1, dt * 10); P.y = GY + (F.t / .55) ** 2 * 46; }
  else if (F.t < 1.0) { P.y = GY + 60; }
  else if (F.t < 1.9) { const u = (F.t - 1.0) / .9; P.y = GY + 60 - u * 100; if (!F.safe) F.safe = z3pSafe(); }
  else if (F.t < 2.6) { const u = (F.t - 1.9) / .7, e = u * u * (3 - 2 * u); P.x = F.hx + (F.safe[0] - F.hx) * e; P.z = F.hz + (F.safe[1] - F.hz) * e; P.y = GY - 40 + 40 * e; if (!F.said) { F.said = true; pops.push({ x: P.x, y: P.z - 54, t: 0, s: '母親：……站起來。', c: '#cfe8ff' }); } }
  else { P.y = GY; P.vy = 0; P.inv = 1.6; P.zo = P.z - GY; Z3P.fall = null; burst(P.x, P.z - 10, 30, ['#cfe8ff', '#ffffff', '#9ac8ff'], 70); return; }
  P.zo = P.z - GY; P.face = P.face || 1;
  if (Math.random() < dt * 30) parts.push({ x: P.x + random(-8, 8), y: P.z - (GY - P.y) - random(0, 30), vx: random(-6, 6), vy: random(-20, -5), l: .6, m: .6, c: random(['#cfe8ff', '#ffffff', '#9ac8ff']), s: 1, g: -10 });
}
function z3pMother(x, y, al) {                                       // 母親的靈魂：發光的半透明身影，伸手往下拉
  const a = drawingContext; lightBloom(x, y - 14, 30, .5 * al, '220,240,255', '120,170,255');
  a.globalAlpha = .75 * al;
  fill('#e8f4ff'); quad(x - 4, y - 18, x + 4, y - 18, x + 9, y + 4, x - 9, y + 4);                     // 長裙
  for (let i = 0; i < 4; i++) { const w = Math.sin(t * 6 + i) * 2; triangle(x - 9 + i * 4.5, y + 4, x - 5 + i * 4.5, y + 4, x - 7 + i * 4.5 + w, y + 10); }
  ellipse(x, y - 22, 7, 8);                                                                              // 頭
  fill('#cfe0ff'); for (let i = 0; i < 5; i++) { const w = Math.sin(t * 4 + i) * 2.5; quad(x - 4 + i * 2, y - 26, x - 2 + i * 2, y - 26, x - 1 + i * 2 + w, y - 8, x - 4 + i * 2 + w, y - 8); }   // 飄起的長髮
  stroke('#e8f4ff'); strokeWeight(1.6); line(x + 3, y - 16, x + 6, y + 2); noStroke();                       // 伸下去的手
  a.globalAlpha = al; fill('#ffffff'); ellipse(x - 1.5, y - 22, 1.2, 1.2); ellipse(x + 1.5, y - 22, 1.2, 1.2);
  a.globalAlpha = 1;
}
function z3pFallDraw() {
  const F = Z3P.fall; if (!F) return; const c = drawingContext, L = Math.floor(RUN.lx);
  const under = P.y > GY;
  if (F.t > .45) lightBloom(F.hx, F.hz, 30, Math.min(.6, (F.t - .45) * 1.2) * (F.t < 2 ? 1 : Math.max(0, 1 - (F.t - 2) / .5)), '200,230,255', '100,150,255');
  c.save();
  if (under) { c.beginPath(); c.rect(L, -50, W, F.hz + 50); c.ellipse(F.hx, F.hz, 15, 5.5, 0, 0, Math.PI * 2); c.clip(); }
  if (F.t >= 1.0) { const al = F.t < 1.2 ? (F.t - 1) / .2 : F.t > 2.4 ? Math.max(0, (2.6 - F.t) / .2) : 1; z3pMother(P.x - 5, P.z - (GY - P.y) - 30, al); }
  Z3P.drawP = true; push(); translate(0, P.z - GY); drawPlayer(); pop(); Z3P.drawP = false;
  c.restore();
}

// ---------- 接上原本的流程 ----------
const _z3SkyBG0 = z3SkyBG;
z3SkyBG = function () { _z3SkyBG0(); z3pUnder(); z3pFloor(); z3pHolesDraw(); };
const _z3Draw1 = z3Draw;
z3Draw = function (rdt) { if (Z3.boss && !Z3.clash) z3pGhosts(); _z3Draw1(rdt); if (Z3.sky || Z3.boss) z3pFront(); z3pFallDraw(); };
const _drawPlayer0 = drawPlayer;
drawPlayer = function () { if (Z3P.fall && Z3.on && !Z3P.drawP) return; return _drawPlayer0(); };
const _fatherSprite1 = fatherSprite;
fatherSprite = function (cx, fy, face, pose, ph, T, fl, sc) {
  if (Z3P.ghostSkip) { const bo = Z3.boss; Z3.boss = null; _fatherSprite1(cx, fy, face, pose, ph, T, fl, sc); Z3.boss = bo; return; }   // 殘影不畫裂縫
  return _fatherSprite1(cx, fy, face, pose, ph, T, fl, sc);
};
const _z3SlamLand0 = z3SlamLand;
z3SlamLand = function (bo) {
  _z3SlamLand0(bo);
  z3pDust(bo.x, bo.z, 22, 1.4); Z3P.dec.push({ k: 'crack', x: bo.x, z: bo.z, t: 9, s: Math.random() * 6 });
  for (let i = 0; i < 14; i++) parts.push({ x: bo.x + random(-10, 10), y: bo.z - 2, vx: random(-60, 60), vy: random(-110, -40), l: random(.5, 1), m: 1, c: random(['#3a4a52', '#5a6a70', '#2a1a24']), s: random() < .5 ? 2 : 3, g: 320 });
  Z3P.fx.push({ k: 'roar', x: bo.x, y: bo.z, t: 0, life: .5, c: '#ffffff' });
  if (Z3.sky && bo.tier >= 2 && Math.random() < .55) z3pHoleSpawn(bo.x + random(-10, 10), bo.z);
};
const _z3Thunder1 = z3Thunder;
z3Thunder = function () { _z3Thunder1(); if (Z3.bolt) Z3P.dec.push({ k: 'scorch', x: Z3.bolt.x, z: 104 + Math.random() * 36, t: 12, s: 0 }); };
const _z3Update0 = z3Update;
z3Update = function (dt, rdt) {
  if (Z3P.fall) { z3pFallUpdate(dt); z3pFxUpdate(dt); P.inv = Math.max(P.inv, .5); return; }
  const bo = Z3.boss, s0 = bo ? bo.s : '', h0 = bo ? bo.hit : false, n0 = bo ? bo.n : 0;
  _z3Update0(dt, rdt);
  z3pFxUpdate(dt);
  const sky = Z3.sky && !Z3.clash;
  if (sky) z3pHoles(dt); else Z3P.holes = [];
  if (bo && st === 'z3' && Z3.boss === bo) {
    // 父親特效
    if (bo.s === 'claw' && bo.hit && !h0) { const f = bo.face, rc = reachOf(bo); Z3P.fx.push({ k: 'slash', x: bo.x + f * rc * .45, y: bo.z - 22 * bo.sc * .6, r: rc * .6, a0: f > 0 ? -1.4 : Math.PI - .2, a1: f > 0 ? .2 : Math.PI + 1.4, t: 0, life: .2 }); z3pDust(bo.x + f * rc * .6, bo.z, 5, .6); }
    if (bo.s === 'sweep' && bo.hit && !h0) { const f = bo.face, rc = reachOf(bo) + 14; Z3P.fx.push({ k: 'slash', x: bo.x + f * rc * .5, y: bo.z - 14, r: rc * .9, a0: f > 0 ? -.9 : Math.PI - .5, a1: f > 0 ? .5 : Math.PI + .9, t: 0, life: .28 }); z3pDust(bo.x + f * rc * .7, bo.z, 10, 1); }
    if (bo.s === 'charge' && bo.n === 1) {
      Z3P.gT = (Z3P.gT || 0) - dt; if (Z3P.gT <= 0) { Z3P.gT = .06; Z3P.ghosts.push({ x: bo.x - bo.cdir * 6, z: bo.z, f: bo.face, t: 0 }); }
      if (Math.random() < dt * 40) Z3P.fx.push({ k: 'streak', x: bo.x - bo.cdir * random(20, 60), y: bo.z - random(4, 50 * bo.sc * .6), w: 24 + Math.random() * 30, t: 0, life: .25 });
      if (Math.random() < dt * 30) z3pDust(bo.x - bo.cdir * 12, bo.z, 1, .4);
      if (Math.random() < dt * 25) parts.push({ x: bo.x - bo.cdir * 8, y: bo.z - 1, vx: -bo.cdir * random(30, 80), vy: random(-40, -10), l: .3, m: .3, c: random(['#ffd24a', '#ffffff']), s: 1, g: 200 }); }
    if (bo.s === 'charge' && bo.n === 0 && Math.random() < dt * 14) z3pDust(bo.x - bo.cdir * 10, bo.z, 1, .3);
    if (s0 === 'charge' && bo.s === 'stagger') { z3pDust(bo.x, bo.z, 18, 1.3); Z3P.dec.push({ k: 'crack', x: bo.x, z: bo.z, t: 6, s: Math.random() * 6 }); }
    if (s0 !== bo.s && ['summon', 'wave', 'beam', 'eye', 'trans'].includes(bo.s)) for (let i = 0; i < 3; i++) Z3P.fx.push({ k: 'roar', x: bo.x + bo.face * 10 * bo.sc, y: bo.z - 46 * bo.sc * .8, t: -i * .12, life: .6, c: bo.tier === 3 ? '#e0c0ff' : '#ffd0d0' });
    if (bo.s === 'spikes') for (const sp of bo.sp) if (sp.t <= 0 && !sp.dust) { sp.dust = true; z3pDust(sp.x, sp.z, 4, .5); }
    // 地板崩裂的計時
    if (sky) Z3P.holeT += dt; if (sky && Z3P.holeT > (bo.tier >= 3 ? 9 : 12)) { Z3P.holeT = 0; z3pHoleSpawn(P.x + random(-26, 26), P.z + random(-6, 6)); }
  }
  // 掉進洞裡
  if (sky && st === 'z3' && !Z3P.fall) {
    for (const h of Z3P.holes) if (P.y >= GY - .5 && (P.dd || 0) <= 0 && z3pIn(h, P.x, P.z)) { z3pFallStart(h); break; }
    for (const e of En) if (e.fy <= 0 && e.hp > 0 && Z3P.holes.some(h => z3pIn(h, e.x, e.z, .7))) { e.hp = 0; pops.push({ x: e.x, y: e.z - 16, t: 0, s: '墜落', c: '#9ab8d8' }); }
  }
};
const _z3Tier2p = z3Tier2;
z3Tier2 = function () { Z3P.holes = []; Z3P.dec = []; Z3P.holeT = 0; Z3P.fall = null; return _z3Tier2p(); };
const _z3Tier3p = z3Tier3;
z3Tier3 = function () { Z3P.holes = []; Z3P.holeT = 0; Z3P.fall = null; return _z3Tier3p(); };
const _cutStartP = cutStart;
cutStart = function (k) { if (Z3P.fall) { P.y = GY; P.inv = 1; Z3P.fall = null; } Z3P.holes = []; return _cutStartP(k); };

// ---------- 骨刺加長（約兩倍高），要跳更高或閃避 ----------
const _z3BossItems0 = z3BossItems;
z3BossItems = function (items) {
  const bo = Z3.boss; if (!bo || bo.s !== 'spikes') return _z3BossItems0(items);
  const sp = bo.sp; bo.sp = []; _z3BossItems0(items); bo.sp = sp;                         // 原本的短刺不畫，改畫新的
  for (const s of sp) if (s.t <= 0) items.push({ z: s.z, d: () => {
    const u = Math.min(1, s.u * 1.4), h = (u < 1 ? u * u * (3 - 2 * u) : 1) * 48, a = drawingContext; a.globalAlpha = Math.max(0, 1 - Math.max(0, s.u - 1.1));
    fill('#1a0e16'); ellipse(s.x, s.z, 18, 4);
    fill('#2a1a24'); triangle(s.x - 7, s.z, s.x + 7, s.z, s.x + 1, s.z - h);
    fill('#e8e0d0'); triangle(s.x - 4, s.z, s.x + 3, s.z, s.x, s.z - h * .94);
    fill('#fff8ec'); triangle(s.x - 2, s.z - h * .3, s.x, s.z - h * .3, s.x - .5, s.z - h * .9);
    fill('#2a1a24'); triangle(s.x + 5, s.z, s.x + 10, s.z, s.x + 8, s.z - h * .45); triangle(s.x - 6, s.z, s.x - 11, s.z, s.x - 9, s.z - h * .35);
    a.globalAlpha = 1; } });
};
const _z3BossUpdate0 = z3BossUpdate;
z3BossUpdate = function (dt) {
  const bo = Z3.boss;
  if (bo && bo.s === 'spikes') for (const s of bo.sp) if (s.t <= 0 && !s.hit && s.u + dt * 4 > .3) {   // 長刺：跳不夠高也會被刺到
    if (Math.abs(P.x - s.x) < 10 && Math.abs(P.z - s.z) < 6 && P.y > GY - 30 && P.y <= GY - 12 && P.inv <= 0) { z3Hp(bo, 18); s.hit = true; sfx('hit'); }
  }
  return _z3BossUpdate0(dt);
};

// ---------- 難度提高 ----------
(function () {
  Z3W[0].l = [['m', 7]];
  Z3W[1].l = [['m', 5], ['s', 4], ['g', 1], ['z', 1]];
  Z3W[2].l = [['g', 3], ['s', 4], ['m', 4], ['z', 2]];
  Z3E.m.dmg = 18; Z3E.s.dmg = 21; Z3E.g.dmg = 32; Z3E.z.dmg = 15;
  for (const k in Z3E) { const e = Z3E[k]; e.v *= 1.15; e.cd = [e.cd[0] * .8, e.cd[1] * .8]; e.wind *= .9; }
  BDM[1] = 1.3; BDM[2] = 1.5; BDM[3] = 1.7;
})();
const _z3Cd0 = z3Cd;
z3Cd = function (bo) { return _z3Cd0(bo) * .82; };
const _z3Mk0 = z3Mk;
z3Mk = function (tp, x, z, gen) { const e = _z3Mk0(tp, x, z, gen); if (tp !== 'z') { e.hp = e.mhp = Math.round(e.mhp * 1.25); } return e; };
const _z3BossPick0 = z3BossPick;
z3BossPick = function () {
  _z3BossPick0(); const bo = Z3.boss, tr = bo.tier;
  if (bo.s === 'spikes') { const n = 2 + (tr > 1 ? 1 : 0); for (let i = 0; i < n; i++) bo.sp.push({ x: constrain(P.x + random(-60, 60), pLo() + 8, pHi() - 8), z: constrain(P.z + random(-18, 18), Z3.zmin + 2, Z3.zmax - 2), t: 1.1 + (bo.sp.length) * .12, u: 0, hit: false }); }
  if (bo.s === 'rain') { for (let i = 0; i < 2; i++) { const t0 = .85 + (bo.rn.length) * .2; bo.rn.push({ x: constrain(P.x + random(-50, 50), pLo() + 8, pHi() - 8), z: constrain(P.z + random(-20, 20), Z3.zmin + 2, Z3.zmax - 2), t: t0, t0, done: false }); } }
  if (bo.s === 'orbs') { const t0 = .9 + bo.mk.length * .28; bo.mk.push({ x: constrain(P.x + random(-30, 30), pLo() + 10, pHi() - 10), z: constrain(P.z + random(-12, 12), Z3.zmin + 2, Z3.zmax - 2), t: t0, t0, done: false }); }
};


// =====================================================================
//  第三章：父親（和博士）戰鬥中的台詞，從畫面正中央的大字，改成頭上的小對話框
//  （和第二章博士戰同樣的樣式；「第二階段」這類系統提示仍維持原本的大字）
// =====================================================================
const Z3SAY = { s: null, w: '', t: 0, d: 2 };
function z3SayCheck() {
  if (st !== 'z3' || bannerT <= 0 || typeof BN !== 'string') return;
  const m = BN.match(/^(父親|博士)：「?(.+?)」?$/); if (!m) return;
  Object.assign(Z3SAY, { w: m[1], s: m[2], t: 0, d: Math.max(2, bannerT) }); bannerT = 0;
}
const _uiExtraZS = uiExtra;
uiExtra = function (rdt) {
  z3SayCheck();
  _uiExtraZS(rdt);
  if (!Z3SAY.s) return;
  if (st !== 'z3' || !Z3.boss) { Z3SAY.s = null; return; }
  Z3SAY.t += rdt; const S = Z3SAY, u = S.t; if (u > S.d) { S.s = null; return; }
  const bo = Z3.boss, sc = bo.sc || 1, c = drawingContext;
  const w = 30 + S.s.length * 17, hx = (bo.x - camX) * 768 / W, hy = (bo.z - (bo.fy || 0) - 50 * sc) * 432 / H;
  const x = Math.max(w / 2 + 8, Math.min(768 - w / 2 - 8, hx)), y = Math.max(46, hy - Math.min(1, u * 8) * 6);
  const al = u < .12 ? u / .12 : u > S.d - .25 ? Math.max(0, (S.d - u) / .25) : 1, acc = S.w === '博士' ? '#ff3a4a' : bo.tier === 3 ? '#c58aff' : '#7affb0';
  c.globalAlpha = al;
  fill(10, 8, 14, 230); rect(x - w / 2, y - 18, w, 30, 6); fill(acc); rect(x - w / 2, y - 18, w, 3, 6);
  const tx0 = Math.max(x - w / 2 + 10, Math.min(x + w / 2 - 10, hx)); triangle(tx0 - 6, y + 12, tx0 + 6, y + 12, tx0, y + 20);
  fill(10, 8, 14, 230); rect(x - w / 2 + 4, y - 33, 46, 16, 4); tx(S.w, x - w / 2 + 27, y - 25, 11, acc);
  tx(S.s, x, y - 2, 16, S.w === '博士' ? '#ffe0e0' : '#e8fff0');
  c.globalAlpha = 1;
};


// =====================================================================
//  遊戲系統擴充
//  1. 存檔：章節進度、代幣、造型、主角能力、評價紀錄、難度 → localStorage，自動存檔
//  2. 戰後評價：魔方／博士／父親三場 BOSS 戰，S 評價解鎖專屬造型
//  3. 難度：劇情／普通／困難（設定 → 系統）
//  5. 新招式：格擋反彈（第一章通關後，I 鍵）、空中衝刺（第二章通關後，空中按閃避）
//  （4. 收藏櫃在 hub3d.js）
// =====================================================================
const SAVE_KEY = 'ztsy_save_v1';
const DIFF_INFO = { story: { name: '劇情', hp: .6, dmg: .5 }, normal: { name: '普通', hp: 1, dmg: 1 }, hard: { name: '困難', hp: 1.3, dmg: 1.35 } };
const GR_INFO = {
  cube:   { name: '魔方決戰', par: 75,  skin: 'skin_rw_cube',   skinName: '魔方解構者' },
  doc:    { name: '博士決戰', par: 160, skin: 'skin_rw_doc',    skinName: '白衣叛逆者' },
  father: { name: '父親決戰', par: 240, skin: 'skin_rw_father', skinName: '天穹之劍' }
};
const META = { diff: 'normal', grades: {}, seen: {}, saveT: 0, last: 0, loaded: false };
const FIGHT = { id: null, time: 0, hits: 0, combo: 0, comboT: 0, maxCombo: 0, breaks: 0, hp: 0, bs: '' };
const RES = { on: false, t: 0, d: null };
function metaHub() { return typeof HUB_SAVE !== 'undefined' ? HUB_SAVE : null; }
function diffK() { return DIFF_INFO[META.diff] || DIFF_INFO.normal; }

// ---------- 1. 存檔 ----------
function saveGame() {
  try { const H = metaHub(); localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 1, time: Date.now(), hub: H, hubp: HUBP, diff: META.diff, grades: META.grades, seen: META.seen })); } catch (e) {}
}
function saveRead() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { return null; } }
function loadGame() {
  const o = saveRead(); if (!o) return false;
  const H = metaHub(); if (H && o.hub) for (const k in o.hub) H[k] = Array.isArray(o.hub[k]) ? o.hub[k].slice() : o.hub[k];
  if (o.hubp) HUBP = o.hubp;
  if (o.diff && DIFF_INFO[o.diff]) META.diff = o.diff;
  META.grades = o.grades || {}; META.seen = o.seen || {};
  META.loaded = true; return true;
}
function saveInfo() {                                                  // 給臥室的存檔日記顯示
  const o = saveRead(), H = metaHub();
  const ch = H ? (H.ch3Clear ? '第三章已通關' : H.ch2Clear ? '第二章已通關' : H.ch1Clear ? '第一章已通關' : '尚未通關任何章節') : '';
  return { has: !!o, when: o ? new Date(o.time).toLocaleString() : '', ch, tokens: H ? H.tokens : 0, skins: H ? H.skins.length : 0, diff: diffK().name, grades: META.grades };
}
function saveReset() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} location.reload(); }
loadGame();
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('beforeunload', () => saveGame());

// ---------- 5. 能力解鎖 ----------
function canParry() { const H = metaHub(); return !!(H && H.ch1Clear) || CH >= 2 || Z3.on; }
function canAirDash() { const H = metaHub(); return !!(H && H.ch2Clear) || Z3.on; }
BIND_DEF.parry = 73; BIND_NAME.parry = '格擋（第一章通關後解鎖）'; BIND_CHAR[73] = 'i';
if (SET.bind.parry == null) SET.bind.parry = 73;

function parryStart() {
  if (!canParry() || P.hp <= 0 || (P.prCd || 0) > 0 || (P.pr || 0) > 0) return;
  P.pr = .3; P.prCd = .85; P.prOk = false; sfx('swing');
}
function parrySuccess(src) {                                           // 完美格擋
  P.prOk = true; P.inv = Math.max(P.inv, .45); P.prCd = Math.min(P.prCd, .25);
  sh = Math.max(sh, 3); hst = Math.max(hst, .08); sfx('pick');
  const zy = P.zo || 0; burst(P.x + (P.face || 1) * 6, P.y - 12 + zy, 26, ['#ffffff', '#9fe8ff', '#ffd24a'], 80);
  pops.push({ x: P.x, y: P.y - 30 + zy, t: 0, s: '格擋！', c: '#9fe8ff' });
  FIGHT.combo++; FIGHT.comboT = 2.2; FIGHT.maxCombo = Math.max(FIGHT.maxCombo, FIGHT.combo);
  if (src === 'melee' && B && B.kind === 'doc' && typeof docStun === 'function' && !B.fin && Math.abs(B.x - P.x) < 50) docStun(B, .9, '反擊破綻！');
  if (src === 'melee' && Z3.on && Z3.boss && Z3.boss.tier && Math.abs(Z3.boss.x - P.x) < 70) { Z3.boss.vul = Math.max(Z3.boss.vul || 0, 1.2); pops.push({ x: Z3.boss.x, y: Z3.boss.z - 50, t: 0, s: '破綻！', c: '#ffd24a' }); }
}
const _updBulletsM = updBullets;
updBullets = function (dt) {
  if ((P.pr || 0) > 0) for (const b of Bl) if (!b.ref && Math.abs(b.x - P.x) < 16 && Math.abs(b.y - (P.y - 15)) < 18) {   // 子彈反彈
    const sp = Math.max(120, Math.hypot(b.vx || 0, b.vy || 0) * 1.3), tx = (B && B.hp > 0) ? B.x : P.x + (P.face || 1) * 100, ty = (B && B.hp > 0) ? B.y : b.y, a = Math.atan2(ty - b.y, tx - b.x);
    b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.ref = true; b.x += Math.cos(a) * 8; b.y += Math.sin(a) * 8; parrySuccess('bullet');
  }
  const keep = Bl.filter(b => b.ref); Bl = Bl.filter(b => !b.ref);
  _updBulletsM(dt);
  for (const b of keep) {                                              // 反彈的子彈：飛向 BOSS
    b.x += (b.vx || 0) * dt; b.y += (b.vy || 0) * dt;
    if (B && B.hp > 0 && Math.abs(b.x - B.x) < 14 && Math.abs(b.y - B.y) < 18) {
      const d = Math.round(P.atk * 2.2);
      if (B.kind === 'doc') hurtDoctor(d, b.x, b.y, false); else if (typeof hurtBoss === 'function') hurtBoss(d, b.x, b.y, ['#9fe8ff', '#ffffff'], false);
      continue;
    }
    if (b.x < camX - 20 || b.x > camX + W + 20 || b.y < -20 || b.y > H + 20) continue;
    Bl.push(b);
  }
};
const _drawBulletsM = drawBullets;
drawBullets = function () {
  _drawBulletsM();
  for (const b of Bl) if (b.ref) { drawingContext.globalAlpha = .5; R(null, b.x - 3, b.y - 3, 6, 6, '#9fe8ff'); drawingContext.globalAlpha = 1; }
  if ((P.pr || 0) > 0 && !Z3.on) parryDraw(P.x, P.y, 0);
};
function parryDraw(x, y, zo) {
  const a = drawingContext, k = P.pr / .3, f = P.face || 1;
  a.globalAlpha = .35 + .4 * k; noFill(); stroke(P.prOk ? '#ffd24a' : '#9fe8ff'); strokeWeight(1.5);
  arc(x + f * 4, y - 12 + zo, 26, 30, f > 0 ? -1.2 : Math.PI - 1.2, f > 0 ? 1.2 : Math.PI + 1.2); strokeWeight(.6); stroke('#ffffff');
  arc(x + f * 4, y - 12 + zo, 22, 26, f > 0 ? -1 : Math.PI - 1, f > 0 ? 1 : Math.PI + 1); noStroke(); a.globalAlpha = 1;
}
const _hitPlayerM = hitPlayer;
hitPlayer = function (d) {
  if ((P.pr || 0) > 0) { parrySuccess('melee'); return; }              // 格擋中：不受傷
  d = Math.max(1, Math.round(d * diffK().dmg));                        // 難度
  const hp0 = P.hp + P.def; _hitPlayerM(d);
  if (FIGHT.id && P.hp + P.def < hp0) { FIGHT.hits++; FIGHT.combo = 0; FIGHT.comboT = 0; }
};
const _dodgeM = dodge;
dodge = function () { if (metaAirDash()) return; return _dodgeM(); };
const _z3DodgeM = z3Dodge;
z3Dodge = function () { if (metaAirDash(true)) return; return _z3DodgeM(); };
function metaAirDash(z3) {                                              // 空中衝刺：每次離地可以用一次，不受地面閃避冷卻影響
  if (!canAirDash() || P.y >= GY - 2 || P.adUsed || P.hp <= 0 || P.dd > 0) return false;
  const cd = P.dcd; P.dcd = 0; (z3 ? _z3DodgeM : _dodgeM)(); P.dcd = Math.max(cd, .4);
  P.adUsed = true; P.ad = .3; P.dd = .3; P.adY = P.y; P.vy = 0;
  const zy = P.zo || 0; burst(P.x, P.y - 12 + zy, 18, ['#ffd24a', '#ffffff', '#ff9a1f'], 60);
  return true;
}
const _dodgeTickM = dodgeTick;
dodgeTick = function (dt) {
  _dodgeTickM(dt);
  P.pr = Math.max(0, (P.pr || 0) - dt); P.prCd = Math.max(0, (P.prCd || 0) - dt);
  if (P.ad > 0) { P.ad -= dt; P.vy = 0; P.y = P.adY; if (Math.random() < .8) parts.push({ x: P.x - P.df * random(2, 10), y: P.y + (P.zo || 0) - random(4, 20), vx: -P.df * random(30, 70), vy: random(-5, 5), l: .3, m: .3, c: random(['#ffd24a', '#ffffff', '#ff9a1f']), s: 1 }); }
  if (P.y >= GY - .5) P.adUsed = false;
};

// ---------- 3. 難度：BOSS 與小怪血量 ----------
function diffScale(o) { if (o && !o._df) { const m = diffK().hp; o.hp = Math.round(o.hp * m); o.mhp = Math.round(o.mhp * m); o._df = 1; } }
const _resetM = reset;
reset = function () { _resetM(); if (B && B.form === 'cube') diffScale(B); FIGHT.id = null; };
const _docMakeM = docMake;
docMake = function () { _docMakeM(); diffScale(B); };
const _z3BossMakeM = z3BossMake;
z3BossMake = function () { _z3BossMakeM(); diffScale(Z3.boss); };
const _z3Tier2M = z3Tier2;
z3Tier2 = function () { const r = _z3Tier2M(); if (Z3.boss) { Z3.boss._df = 0; diffScale(Z3.boss); } return r; };
const _z3Tier3M = z3Tier3;
z3Tier3 = function () { const r = _z3Tier3M(); if (Z3.boss) { Z3.boss._df = 0; diffScale(Z3.boss); } return r; };
const _z3MkM = z3Mk;
z3Mk = function (tp, x, z, gen) { const e = _z3MkM(tp, x, z, gen); diffScale(e); return e; };

// ---------- 2. 戰後評價 ----------
function fightStart(id) { Object.assign(FIGHT, { id, time: 0, hits: 0, combo: 0, comboT: 0, maxCombo: 0, breaks: 0, hp: -1, bs: '' }); }
function fightGrade(id) {
  const I = GR_INFO[id], F = FIGHT;
  let s = 100 - Math.min(32, Math.max(0, (F.time - I.par) / I.par * 32)) - Math.min(45, F.hits * 4) + Math.min(8, F.maxCombo / 3) + Math.min(10, F.breaks * 2.5);
  let g = s >= 88 ? 'S' : s >= 72 ? 'A' : s >= 55 ? 'B' : 'C';
  if (META.diff === 'story' && g === 'S') g = 'A';
  return { g, s: Math.round(s) };
}
function fightEnd(id) {
  if (FIGHT.id !== id) return;
  const r = fightGrade(id), old = META.grades[id], rank = { S: 4, A: 3, B: 2, C: 1 };
  const d = { id, g: r.g, time: FIGHT.time, hits: FIGHT.hits, combo: FIGHT.maxCombo, breaks: FIGHT.breaks, diff: META.diff, rec: false, skin: null };
  if (!old || rank[r.g] > rank[old.g] || (rank[r.g] === rank[old.g] && FIGHT.time < old.time)) { META.grades[id] = { g: r.g, time: FIGHT.time, hits: FIGHT.hits, combo: FIGHT.maxCombo, diff: META.diff }; d.rec = true; }
  const H = metaHub();
  if (r.g === 'S' && H && !H.skins.includes(GR_INFO[id].skin)) { H.skins.push(GR_INFO[id].skin); d.skin = GR_INFO[id].skinName; }
  FIGHT.id = null; RES.on = true; RES.t = 0; RES.d = d; saveGame();
}
const _cutStartM = cutStart;
cutStart = function (k) {
  const r = _cutStartM(k);
  if (k === 'ch1end') fightEnd('cube'); else if (k === 'docdown') fightEnd('doc'); else if (k === 'ch3j') fightEnd('father');
  return r;
};
const _docStunM = docStun;
docStun = function (D, dur, msg) { const s0 = D.s; _docStunM(D, dur, msg); if (FIGHT.id === 'doc' && s0 !== 'stun' && D.s === 'stun') FIGHT.breaks++; };

function metaTick(dt) {
  // 偵測戰鬥開始
  if (!FIGHT.id) {
    if (st === 'battle' && B && B.form === 'cube' && TRN.on && B.hp > 0) fightStart('cube');
    else if (st === 'battle' && B && B.kind === 'doc' && B.hp > 0 && !B.fin) fightStart('doc');
    else if (st === 'z3' && Z3.boss && Z3.boss.kind === 'father' && Z3.boss.s !== 'rise') fightStart('father');
  }
  if (FIGHT.id) {
    if (st === 'lose' || st === 'hub' || st === 'title') { FIGHT.id = null; return; }
    if (st === 'battle' || st === 'z3') FIGHT.time += dt;
    const bo = FIGHT.id === 'father' ? Z3.boss : B, hp = bo ? bo.hp : 0;
    if (FIGHT.hp >= 0 && hp < FIGHT.hp - .5) { FIGHT.combo++; FIGHT.comboT = 2.2; FIGHT.maxCombo = Math.max(FIGHT.maxCombo, FIGHT.combo); }
    FIGHT.hp = hp;
    if (FIGHT.comboT > 0) { FIGHT.comboT -= dt; if (FIGHT.comboT <= 0) FIGHT.combo = 0; }
    if (FIGHT.id === 'father' && bo) { if (bo.s === 'stagger' && FIGHT.bs !== 'stagger') FIGHT.breaks++; FIGHT.bs = bo.s; }
  }
  if (RES.on) { RES.t += dt; if (CUT) CUT.t = 0; }
  META.saveT += dt; if (st === 'hub' && META.saveT > 4) { META.saveT = 0; saveGame(); }
}
function metaDrawUI() {
  push(); if (typeof resetMatrix === 'function') resetMatrix(); scale(width / 768, height / 432);
  if (FIGHT.id && FIGHT.combo >= 3 && (st === 'battle' || st === 'z3') && !RES.on) {   // 連擊數
    const k = Math.min(1, FIGHT.comboT / .3); drawingContext.globalAlpha = .85 * k;
    tx(FIGHT.combo + ' HIT', 742, 92, 26, FIGHT.combo >= 20 ? '#ffd24a' : '#ffffff', RIGHT); tx('連擊', 742, 116, 14, '#9fe8ff', RIGHT); drawingContext.globalAlpha = 1;
  }
  if (RES.on) resDraw();
  pop();
}
function resDraw() {
  const d = RES.d, T = RES.t, e = u => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3), I = GR_INFO[d.id], c = drawingContext;
  c.globalAlpha = .75 * e(T / .3); fill(6, 4, 14); rect(0, 0, 768, 432); c.globalAlpha = 1;
  const y0 = 64 + (1 - e(T / .35)) * 30; c.globalAlpha = e(T / .35);
  fill(24, 18, 48, 240); rect(164, y0, 440, 300, 12); fill('#ffd24a'); rect(164, y0, 440, 4, 12);
  tx('戰鬥評價', 384, y0 + 30, 24, '#ffd24a'); tx(I.name + '・難度 ' + DIFF_INFO[d.diff].name, 384, y0 + 56, 14, '#b8a8e8');
  const mm = Math.floor(d.time / 60), ss = Math.floor(d.time % 60), rows = [['通關時間', mm + ':' + String(ss).padStart(2, '0')], ['受到傷害', d.hits + ' 次'], ['最高連擊', d.combo + ' HIT'], ['破防／格擋破綻', d.breaks + ' 次']];
  rows.forEach(([a, b], i) => { if (T > .35 + i * .15) { tx(a, 196, y0 + 98 + i * 34, 17, '#e8e0ff', LEFT); tx(b, 450, y0 + 98 + i * 34, 17, '#ffffff', RIGHT); fill(255, 255, 255, 30); rect(196, y0 + 110 + i * 34, 254, 1); } });
  if (T > 1.05) {                                                       // 評等印章
    const k = e((T - 1.05) / .25), s = 1 + (1 - k) * 2, col = { S: '#ffd24a', A: '#9fe8ff', B: '#9fffb0', C: '#c8b8d8' }[d.g];
    push(); translate(530, y0 + 150); scale(s); rotate(-.12); c.globalAlpha = k;
    noFill(); stroke(col); strokeWeight(4); ellipse(0, 0, 96, 96); noStroke(); tx(d.g, 0, 6, 64, col); pop();
    if (T < 1.2) { c.globalAlpha = (1.2 - T) / .15 * .5; fill(255); rect(0, 0, 768, 432); }
    c.globalAlpha = 1;
    if (d.rec) tx('新紀錄！', 530, y0 + 220, 15, '#ffd24a');
    if (d.skin) tx('S 評價獎勵：解鎖造型「' + d.skin + '」（臥室衣櫃）', 384, y0 + 262, 15, '#ffd24a');
    else if (d.g !== 'S') tx('S 評價可解鎖專屬造型' + (d.diff === 'story' ? '（劇情難度最高 A）' : ''), 384, y0 + 262, 13, '#9a8ac8');
  }
  if (T > 1.4) { c.globalAlpha = .6 + .4 * Math.sin(T * 5); tx('按任意鍵繼續', 384, y0 + 288, 13, '#cfc8ff'); }
  c.globalAlpha = 1;
}
const _keyPressedM = keyPressed;
keyPressed = function () {
  if (RES.on) { if (RES.t > 1.4) { RES.on = false; if (CUT) CUT.t = 0; } return false; }
  if (!SET.open && ['battle', 'nb', 'run', 'z3'].includes(st) && keyCode === SET.bind.parry && !(Z3 && Z3.clash)) { parryStart(); return false; }
  return _keyPressedM();
};
const _drawM = draw;
draw = function () {
  const nw = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(), dt = Math.min(.1, Math.max(0, (nw - (META.last || nw)) / 1000)); META.last = nw;
  _drawM();
  if (SET.open) return;
  try { metaTick(dt); metaDrawUI(); } catch (e) { if (!META.err) { META.err = 1; console.warn(e); } }
};
const _z3DrawM = z3Draw;
z3Draw = function (rdt) { _z3DrawM(rdt); if ((P.pr || 0) > 0 && !Z3P.fall) parryDraw(P.x, P.y, P.z - GY); };

// ---------- 3. 設定 → 系統：難度與存檔 ----------
const _setRenderM = setRender;
setRender = function () {
  _setRenderM();
  if (SET.tab !== 'sys' || !SET.el) return;
  const body = SET.el.querySelector('.body'), div = document.createElement('div');
  div.innerHTML = `<div class="row"><span>難度</span><span>` + Object.keys(DIFF_INFO).map(k => `<button class="btn ${META.diff === k ? 'gold' : ''}" data-df="${k}">${DIFF_INFO[k].name}</button>`).join(' ') + `</span></div>
    <div class="note">劇情：受到的傷害 ×0.5、BOSS 血量 ×0.6（評價最高 A）／普通：標準／困難：受到的傷害 ×1.35、BOSS 血量 ×1.3。新的難度從下一場戰鬥開始生效。</div>
    <div class="row"><span>存檔（${saveRead() ? '上次：' + saveInfo().when : '尚無存檔'}）</span><button class="btn" id="set-save">立即存檔</button></div>`;
  body.prepend(div);
  div.querySelectorAll('[data-df]').forEach(b => b.onclick = () => { META.diff = b.dataset.df; saveGame(); setRender(); });
  const sv = div.querySelector('#set-save'); if (sv) sv.onclick = () => { saveGame(); setRender(); };
};

// ---------- 回到臥室：自動存檔＋新能力／新造型通知 ----------
if (typeof onStageReturnToHub === 'function') {
  const _osrM = onStageReturnToHub;
  onStageReturnToHub = function (won, wasCh2, wl) {
    _osrM(won, wasCh2, wl); saveGame();
    const H = metaHub(), msg = [];
    if (H && H.ch1Clear && !META.seen.parry) { META.seen.parry = 1; msg.push('🛡 <b>新能力：格擋反彈</b>（I 鍵，可在設定改鍵）——在攻擊打到你的瞬間按下：完全不受傷，子彈會反彈回 BOSS；擋下近身攻擊還會讓對手露出破綻。'); }
    if (H && H.ch2Clear && !META.seen.air) { META.seen.air = 1; msg.push('🔥 <b>新能力：空中衝刺</b>——跳起來後按閃避，可以在空中水平衝刺一次（不受地面閃避冷卻限制）。'); }
    if (msg.length && typeof hubTextModal === 'function') { saveGame(); setTimeout(() => hubTextModal('✨ 解鎖新能力', msg), 600); }
  };
}
const _mousePressedM = mousePressed;
mousePressed = function () { if (RES.on) { if (RES.t > 1.4) { RES.on = false; if (CUT) CUT.t = 0; } return false; } return _mousePressedM(); };


// =====================================================================
//  封面：使用 cover.png 插畫（載入失敗時退回原本的像素輪廓）
// =====================================================================
const COVER_EYE = [1205 / 1825, 240 / 862];                            // 插畫裡紅眼的位置（比例）
const _coverRenderFigure0 = coverRenderFigure;
coverRenderFigure = function (t) {
  if (!COVER.imgTry) { COVER.imgTry = 1; try { COVER.img = loadImage('cover.png', () => { COVER.imgOk = true; }, () => { COVER.imgOk = false; }); } catch (e) { COVER.imgOk = false; } }
  if (!COVER.imgOk) return _coverRenderFigure0(t);
  const img = COVER.img, s = min(width / COVER.W, height / COVER.H), dx = (width - COVER.W * s) / 2, dy = (height - COVER.H * s) / 2;
  const a = coverEase(constrain((t - .3) / 2.6, 0, 1)), z = 1 + .06 * (1 - coverEase(constrain(t / 6, 0, 1)));
  const h = COVER.H * s * z, w = h * img.width / img.height, x = dx + COVER.W * s - w + (z - 1) * w * .3, y = dy + (COVER.H * s - h) / 2;
  const c = drawingContext;
  c.save(); c.beginPath(); c.rect(dx, dy, COVER.W * s, COVER.H * s); c.clip();
  c.globalAlpha = a; c.imageSmoothingEnabled = true; image(img, x, y, w, h);
  // 紅眼的光：呼吸閃爍＋偶爾一道橫向光芒
  const ex = x + w * COVER_EYE[0], ey = y + h * COVER_EYE[1], fl = (.75 + .2 * sin(t * 6.3) + .05 * noise(t * 9)) * coverEase(constrain((t - 1.4) / 1.6, 0, 1));
  if (fl > .01) {
    c.globalCompositeOperation = 'lighter';
    const r = h * .09, gr = c.createRadialGradient(ex, ey, 0, ex, ey, r);
    gr.addColorStop(0, 'rgba(255,90,80,' + (.55 * fl) + ')'); gr.addColorStop(.35, 'rgba(255,20,30,' + (.22 * fl) + ')'); gr.addColorStop(1, 'rgba(255,0,0,0)');
    c.fillStyle = gr; c.fillRect(ex - r, ey - r, r * 2, r * 2);
    const sw = (t % 7 > 6.4) ? (1 - abs((t % 7) - 6.7) / .3) : 0;      // 每 7 秒一道光芒掃過
    const lw = h * (.45 + .5 * sw), lg = c.createLinearGradient(ex - lw, 0, ex + lw * .4, 0);
    lg.addColorStop(0, 'rgba(255,30,40,0)'); lg.addColorStop(.8, 'rgba(255,60,60,' + ((.25 + .5 * sw) * fl) + ')'); lg.addColorStop(1, 'rgba(255,30,40,0)');
    c.fillStyle = lg; c.fillRect(ex - lw, ey - max(1, s * .35) * (1 + sw), lw * 1.4, max(2, s * .7) * (1 + sw));
    c.globalCompositeOperation = 'source-over';
  }
  c.globalAlpha = 1; c.restore();
  // 左側加深，讓標題更清楚
  { const lg = c.createLinearGradient(dx, 0, dx + COVER.W * s * .55, 0); lg.addColorStop(0, 'rgba(0,0,0,.55)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = lg; c.fillRect(dx, dy, COVER.W * s * .55, COVER.H * s); }
  // 像素層只畫飄散的餘燼與顆粒
  const g = COVER.pg; g.clear(); g.noStroke();
  for (const e of COVER.embers) {
    e.y -= e.vy; e.x += sin(t * 0.8 + e.ph) * 0.06;
    if (e.y < -2) Object.assign(e, coverNewEmber(false));
    const al = 150 * e.a * a * (0.5 + 0.5 * sin(t * 2 + e.ph));
    if (al > 4) { g.fill(255, 50, 40, al); g.rect(floor(e.x), floor(e.y), 1, 1); }
  }
  g.fill(255, 255, 255, 7); for (let i = 0; i < 50; i++) g.rect(floor(random(COVER.W)), floor(random(COVER.H)), 1, 1);
};


// =====================================================================
//  開場漫畫：結尾改寫（拿掉火鳳凰降臨的大場面，改成安靜、帶懸念的收尾）＋整體精緻度
//  第 6 頁「決意」：摺起照片、父親的雙刃、冷靜的眼神
//  第 7 頁「倒影」：車窗倒影裡，他身後有東西在燃燒；回頭只剩一片發燙的羽毛
//  第 8 頁「出發」：列車駛進隧道，最後一節車廂的燈一盞一盞熄滅
// =====================================================================
function cmHandL(g, x, y, s, c, cd) {                                  // 握著東西的手（四指＋拇指）
  const r = (dx, dy, w, h, col) => R(g, x + dx * s, y + dy * s, w * s, h * s, col);
  for (let i = 0; i < 4; i++) { r(i * 5, 0, 4, 9 - (i === 3 ? 2 : 0), c); r(i * 5, 0, 4, 1, cd); r(i * 5 + 3, 1, 1, 7, cd); }
  r(-2, 8, 22, 7, c); r(-2, 14, 22, 1, cd);
}
function cmLoco(g, x, t) {                                             // 火車頭：駕駛室、鍋爐、煙囪、車燈、排障器、動輪（y 以車廂 58~82 為準）
  R(g, x, 47, 17, 35, '#3a2836'); R(g, x - 2, 45, 21, 3, '#1a1420'); R(g, x, 47, 17, 1, '#5a4050'); R(g, x + 4, 53, 9, 8, '#ffd890'); R(g, x + 8, 53, 1, 8, '#3a2836');
  R(g, x + 17, 57, 25, 21, '#2a2a3a'); R(g, x + 17, 57, 25, 2, '#5a5a74'); R(g, x + 17, 75, 25, 3, '#1a1a26');
  for (const bx of [23, 31, 38]) R(g, x + bx, 57, 1, 21, '#c9a030');
  R(g, x + 32, 46, 6, 11, '#1a1a24'); R(g, x + 30, 44, 10, 3, '#24242e'); R(g, x + 22, 51, 5, 6, '#3a3a4a'); cmD(g, x + 24, 51, 3, '#c9a030');
  R(g, x + 42, 59, 3, 19, '#1a1a24'); cmD(g, x + 44, 62, 3, '#fff2b0'); cmD(g, x + 44, 62, 1, '#ffffff');
  cmA(g, .14 + .04 * Math.sin(t * 6)); for (let k = 0; k < 18; k++) R(g, x + 47 + k * 1.5, 62 - k * .5, 2, 1 + k, '#fff2b0'); cmA(g, 1);   // 車燈光束
  for (let i = 0; i < 6; i++) R(g, x + 40 + i, 78 + Math.floor(i / 2), 1, 4 - Math.floor(i / 2), '#5a5a6a');
  R(g, x - 1, 78, 46, 2, '#8a2a2a');
  for (const [wx, r] of [[7, 5], [22, 4], [33, 4]]) { cmD(g, x + wx, 82, r, '#120c18'); cmD(g, x + wx, 82, r - 2, '#4a4050'); R(g, x + wx - .5, 82 - .5, 1, 1, '#c9a030'); }
  const ph = t * 8; cmL(g, x + 7 + Math.cos(ph) * 2, 82 + Math.sin(ph) * 2, x + 33 + Math.cos(ph) * 2, 82 + Math.sin(ph) * 2, '#a8a8b8');
}
const CMP_RESOLVE = { // 第 6 頁：決意
  P: [
    { x: 4, y: 4, w: 152, h: 172, at: 0, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#0e0912'); cmHt(g, 0, 0, w, h, '#1c1424', 'u');
      cmA(g, .18); cmD(g, 70, 70, 70, '#3a2440'); cmA(g, 1);
      const fold = Math.min(1, Math.max(0, (t - 1.0) / 1.2)), e = fold * fold * (3 - 2 * fold);
      const pw = Math.round(86 - 43 * e), ph = 66, px = 30 + Math.round(22 * e), py = 52 + Math.round(6 * e);
      R(g, px + 3, py + 3, pw, ph, '#050307');                                                   // 照片陰影
      R(g, px - 3, py - 3, pw + 6, ph + 6, '#262b44'); R(g, px, py, pw, ph, '#2a1420'); R(g, px, py + 44, pw, 22, '#180a10');
      cmA(g, .22); R(g, px, py, pw, ph, '#ff1a2a'); cmA(g, 1);
      if (pw > 50) { R(g, px + pw - 28, py + 22, 10, 30, '#0c070c'); cmD(g, px + pw - 23, py + 18, 5, '#0c070c'); }   // 照片裡的黑斗篷
      if (e > 0) { R(g, px + pw - 1, py - 3, 1, ph + 6, '#4a5380'); cmA(g, .5 * e); R(g, px, py, pw, ph, '#0a0610'); cmA(g, 1); }   // 摺痕
      cmHandL(g, px - 6, py + ph - 6, 1.6, '#f3c9a0', '#d6a07a');                               // 下方的手指
      R(g, px + pw - 4, py + 10, 12, 30, '#f3c9a0'); R(g, px + pw + 6, py + 10, 2, 30, '#d6a07a'); R(g, px + pw - 4, py + 10, 12, 3, '#ffe0c0');   // 拇指
      R(g, px - 10, py + ph + 18, 78, 60, '#2c3f8f'); R(g, px - 10, py + ph + 18, 78, 3, '#4a63c9'); R(g, px - 10, py + ph + 30, 78, 2, '#1d2a66');   // 袖口
      const tr = t < 1 ? Math.sin(t * 40) * .6 : 0; if (tr) { cmA(g, .3); R(g, px - 2 + tr, py - 2, pw + 4, 1, '#ffffff'); cmA(g, 1); }   // 手在發抖
      cmHt(g, 0, 0, w, h, '#0a0610', 'd'); } },
    { x: 160, y: 4, w: 156, h: 84, at: 1.3, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#1c1420'); for (let y = 52; y < h; y += 8) { R(g, 0, y, w, 7, '#4a3a2e'); R(g, 0, y, w, 1, '#6a5440'); }   // 木長椅
      cmA(g, .25); cmD(g, 78, 30, 60, '#5a3a5a'); cmA(g, 1);
      cmBlade(g, 14, 58, 146, 30, 8, (q, v) => v < .22 ? '#a24bff' : v < .4 ? '#3a2a5a' : '#221836');   // 黑色大劍
      cmBlade(g, 14, 72, 148, 52, 4, (q, v) => v < .3 ? '#ffffff' : '#cfe6ff');                         // 白色長刃
      for (const q of [.12, .2, .55, .63]) { const x0 = 14 + 132 * q, y0 = 58 - 28 * q; R(g, x0 - 2, y0 - 4, 5, 12, '#d8c8a8'); R(g, x0 - 2, y0 - 4, 5, 1, '#f0e4c8'); R(g, x0 + 2, y0 - 4, 1, 12, '#a89878'); }   // 纏布
      cmL(g, 6, 54, 18, 64, '#e0b030', 3); cmL(g, 6, 68, 18, 76, '#e0b030', 3);
      const sw = (t * 50) % 260 - 60; cmA(g, .35); for (let k = 0; k < 6; k++) R(g, sw + k * 2, 30 + (sw + k) * -.2 + 26, 2, 2, '#ffffff'); cmA(g, 1);   // 刃上的反光
      cmHt(g, 0, 0, w, h, '#0a0610', 'r'); } },
    { x: 160, y: 92, w: 156, h: 84, at: 2.5, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#0c1020'); cmHt(g, 0, 0, w, h, '#1a2240', 'l');
      R(g, 6, 18, 110, 52, '#f3c9a0'); R(g, 62, 18, 54, 52, '#c99a78'); cmA(g, .5); R(g, 70, 18, 46, 52, '#2a1a30'); cmA(g, 1);   // 半張臉在陰影裡
      R(g, 0, 6, 122, 16, '#e9edf7'); R(g, 0, 14, 12, 30, '#e9edf7'); for (let i = 0; i < 6; i++) R(g, 10 + i * 17, 20, 9, 5 + (i % 2) * 4, '#e9edf7');   // 瀏海
      R(g, 22, 38, 30, 11, '#f8f4ff'); R(g, 33, 38, 9, 11, '#1a2a50'); R(g, 35, 40, 3, 3, '#7ad7ff'); R(g, 22, 36, 30, 2, '#3a2a30');   // 眼睛：平靜、壓低
      R(g, 74, 38, 26, 10, '#3a2a40'); R(g, 84, 39, 7, 8, '#0a0a18');
      R(g, 20, 32, 34, 2, '#5a3a30'); R(g, 72, 33, 28, 2, '#2a1a20');
      R(g, 42, 62, 18, 2, '#a8785a');
      cmA(g, .12 + .06 * Math.sin(t * 2)); R(g, 0, 0, w, h, '#4a6aff'); cmA(g, 1);
      for (let i = 0; i < 18; i++) R(g, 124 + hs(i) * 30, (t * 30 + hs(i * 3) * h) % h, 1, 4, '#6a7fb0'); } },
  ],
  C: [
    { k: 'n', at: .4, x: 8, y: 8, w: 96, s: '他把照片摺好，收進胸前的口袋。' },
    { k: 'n', at: 1.6, x: 164, y: 8, w: 120, s: '父親留下的雙刃，比想像中還要沉。' },
    { k: 'n', at: 2.8, x: 164, y: 96, w: 148, s: '如果這是圈套——那就走進去，看清楚是誰設的。' },
  ] };
const CMP_MIRROR = { // 第 7 頁：倒影
  P: [
    { x: 4, y: 4, w: 312, h: 100, at: 0, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#1a1422'); R(g, 0, 0, w, 8, '#2a2032'); R(g, 0, 84, w, 16, '#241a2c');
      const wx = 40, wy = 12, ww = 232, wh = 66;
      R(g, wx - 4, wy - 4, ww + 8, wh + 8, '#3a3044'); R(g, wx, wy, ww, wh, '#060a18');
      for (let i = 0; i < 14; i++) { const x = wx + ((hs(i) * 900 - t * 260) % ww + ww) % ww, y = wy + 8 + hs(i * 3) * (wh - 16); cmA(g, .5 + .4 * hs(i * 7)); R(g, x, y, 14 + hs(i * 5) * 30, 1, i % 3 ? '#ffb85c' : '#9ab8ff'); }   // 窗外飛逝的燈
      cmA(g, 1);
      const ap = Math.min(1, Math.max(0, (t - .6) / 1.6)), fl = .55 + .25 * Math.sin(t * 7) + .2 * Math.sin(t * 17);
      if (ap > 0) {                                                                                     // 倒影裡：身後燃燒的羽翼
        const cx = 166, cy = 52;
        for (const sd of [-1, 1]) for (let k = 0; k < 6; k++) { cmA(g, (.07 + .03 * k) * ap * fl);
          const len = 40 + k * 9, an = -.35 - k * .16; cmL(g, cx, cy, cx + sd * Math.cos(an) * len, cy + Math.sin(an) * len * .8, k % 2 ? '#ff9a1f' : '#ffd24a', 3); }
        cmA(g, .12 * ap * fl); cmD(g, cx, cy - 6, 24, '#ff6a1f'); cmA(g, 1);
      }
      cmA(g, .55); R(g, 156, 40, 20, 26, '#2a3a6a'); cmD(g, 166, 34, 7, '#3a4a7a'); R(g, 158, 27, 16, 5, '#7a8aa8'); cmA(g, 1);   // 他自己的倒影
      for (let x = wx + 76; x < wx + ww; x += 77) R(g, x, wy, 3, wh, '#3a3044');                       // 窗框
      cmA(g, .16); for (let k = 0; k < 3; k++) cmL(g, wx + 30 + k * 70, wy + wh, wx + 60 + k * 70, wy, '#ffffff'); cmA(g, 1);   // 玻璃反光
      R(g, 150, 86, 34, 14, '#3a3044'); R(g, 0, 92, w, 8, '#120c18');
      for (let i = 0; i < 4; i++) R(g, 10 + i * 80, 0, 30, 4, '#fff2c8');                               // 車頂燈
      cmHt(g, 0, 0, w, h, '#0a0610', 'u'); } },
    { x: 4, y: 108, w: 150, h: 68, at: 1.9, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#16101c'); for (let i = 0; i < 5; i++) { const x = 6 + i * 30, s = 1 - i * .12; R(g, x, 26 + i * 2, 20 * s, 26 * s, '#5a2a3a'); R(g, x, 26 + i * 2, 20 * s, 3, '#7a3a4a'); }   // 空無一人的座位
      R(g, 0, 56, w, 12, '#241a2c'); cmA(g, .4); R(g, 70, 56, 10, 12, '#fff2c8'); cmA(g, 1);
      cmHero(g, 118, 68, 2, -1);
      const u = (t * .35) % 1, ex = 52 + Math.sin(t * 2) * 8, ey = 8 + u * 46; cmA(g, 1 - u * .6); R(g, ex, ey, 2, 2, '#ffd24a'); cmD(g, ex + 1, ey + 1, 3, '#ff9a1f'); cmA(g, 1);   // 飄落的火星
      cmHt(g, 0, 0, w, h, '#0a0610', 'l'); } },
    { x: 158, y: 108, w: 158, h: 68, at: 3.0, f(g, t, w, h) {
      R(g, 0, 0, w, h, '#120a10'); cmA(g, .2 + .08 * Math.sin(t * 3)); cmD(g, 80, 30, 44, '#ff6a1f'); cmA(g, 1);
      R(g, 34, 34, 92, 34, '#f3c9a0'); R(g, 34, 34, 92, 3, '#ffe0c0'); R(g, 34, 60, 92, 8, '#d6a07a');      // 攤開的手掌
      for (let i = 0; i < 4; i++) { R(g, 40 + i * 20, 22 + (i === 0 ? 6 : 0), 14, 14, '#f3c9a0'); R(g, 40 + i * 20, 22 + (i === 0 ? 6 : 0), 14, 2, '#ffe0c0'); }
      cmL(g, 52, 50, 108, 26, '#fff0b0', 1);                                                             // 羽軸
      for (let k = 0; k < 14; k++) { const q = k / 14, x = 52 + 56 * q, y = 50 - 24 * q, l = 9 * Math.sin(q * 3.1) + 2; cmL(g, x, y, x + l * .4, y + l, '#ffd24a'); cmL(g, x, y, x - l * .5, y - l * .7, '#ffb02e'); }
      cmA(g, .45 + .25 * Math.sin(t * 5)); cmD(g, 80, 38, 10, '#fff2b0'); cmA(g, 1);
      for (let i = 0; i < 8; i++) { const u = (t * .5 + hs(i)) % 1; cmA(g, 1 - u); R(g, 60 + hs(i * 2) * 50, 40 - u * 36, 1, 1, '#ffe36a'); } cmA(g, 1); } },
  ],
  C: [
    { k: 'n', at: .5, x: 8, y: 8, w: 126, s: '車窗的倒影裡，有什麼東西在他身後，靜靜燃燒。' },
    { k: 'n', at: 2.2, x: 8, y: 112, w: 66, s: '回頭——什麼都沒有。' },
    { k: 'n', at: 3.3, x: 162, y: 112, w: 150, s: '只有一片羽毛，落在掌心，還帶著溫度。' },
  ] };
const CMP_DEPART = { // 第 8 頁：出發
  P: [
    { x: 4, y: 4, w: 312, h: 172, at: 0,
      bg(g, w, h) {
        cmSky(g, w, 120); cmD(g, 250, 28, 11, '#f3ead2'); cmD(g, 254, 25, 10, '#1a1430');
        for (let x = 0; x < w; x++) { const tp = Math.floor(100 - (pk(x + 60, 120) * .6 + pk(x + 11, 37) * .4) * 40); R(g, x, tp, 1, 140 - tp, '#2a2040'); R(g, x, tp, 1, 1, '#5a4878'); }
        for (let x = 0; x < w; x++) { const tp = Math.floor(126 - pk(x + 200, 70) * 22); R(g, x, tp, 1, 60, '#181228'); }
        R(g, 222, 92, 90, 50, '#120c1c'); for (let i = 0; i < 36; i++) { const a = Math.PI + i / 35 * Math.PI, r = 30; R(g, 270 + Math.cos(a) * r - 2, 138 + Math.sin(a) * r - 2, 5, 5, '#3a3048'); }   // 隧道口
        cmD(g, 270, 138, 26, '#020104'); R(g, 244, 138, 52, 10, '#020104');
        R(g, 0, 140, w, 32, '#1a1420'); R(g, 0, 140, w, 2, '#6f5438'); for (let x = 2; x < w; x += 6) R(g, x, 141, 3, 2, '#3a2c24');
        cmHt(g, 0, 0, w, h, '#0a0610', 'u'); },
      f(g, t, w, h) {
        const sp = Math.min(1, t / 3.2), e = 1 - Math.pow(1 - sp, 2), off = Math.round(-150 + e * 138);   // 列車滑向隧道口，車頭停在洞口前                           // 列車往右駛進隧道
        const cx0 = g.drawingContext; cx0.save(); cx0.beginPath(); cx0.rect(0, 0, 268, h); cx0.clip();   // 過了隧道口就看不見
        g.push(); g.translate(off, 60);
        boxcar(g, 20, 70, P2, 2, false); boxcar(g, 94, 70, P1, 5, true); boxcar(g, 168, 70, P2, 9, false);
        cmLoco(g, 238, t);                                                                                 // 蒸汽火車頭
        for (const [x, k] of [[24, 0], [98, 1], [172, 2]]) for (let i = 0; i < 4; i++) {                    // 窗燈：最後一節一盞一盞熄滅
          const off2 = k === 0 && t > 2.4 + i * .35; R(g, x + 6 + i * 16, 64, 8, 6, off2 ? '#0c0a14' : '#ffd890'); }
        cmA(g, .4); for (let i = 0; i < 6; i++) cmD(g, 273 - i * 13 - (t * 30) % 13, 40 - i * 5, 3 + i * 2, '#d8d0e0'); cmA(g, 1);   // 煙囪的蒸氣
        g.pop(); cx0.restore();
        cmA(g, .08); for (let i = 0; i < 7; i++) cmFog(g, (i * 53 + t * 6) % (w + 120) - 60, 134 + (i % 3) * 3, 40, 4, '#b8b0d0'); cmA(g, 1);
        for (let i = 0; i < 30; i++) { const tw = .4 + .6 * Math.abs(Math.sin(t * 2 + i)); cmA(g, tw * .7); R(g, hs(i * 9) * w, hs(i * 4) * 60, 1, 1, '#ffffff'); } cmA(g, 1); } },
  ],
  C: [
    { k: 'n', at: .6, x: 8, y: 8, w: 110, s: '列車駛進了隧道。' },
    { k: 'n', at: 2.6, x: 8, y: 146, w: 190, s: '沒有人注意到——最後一節車廂的燈，一盞一盞熄滅了。' },
  ] };

const CMP_CH1 = { // 第一章　列車：主角站在疾駛的車頂上，魔方懸在夜空
  P: [
    { x: 4, y: 4, w: 312, h: 172, at: 0, hit: 1,
      bg(g, w, h) {
        for (let y = 0; y < h; y++) { const m = y / h; R(g, 0, y, w, 1, `rgb(${14 + m * 70 | 0},${8 + m * 14 | 0},${30 + m * 20 | 0})`); }
        for (let i = 0; i < 60; i++) R(g, hs(i * 3.3) * w, hs(i * 5.1) * 90, 1, 1, i % 4 ? '#8a7ab8' : '#ffffff');
        cmA(g, .25); cmD(g, 70, 40, 30, '#f3ead2'); cmA(g, 1); cmD(g, 70, 40, 17, '#f3ead2'); cmD(g, 66, 37, 4, '#d8ccb0'); cmD(g, 75, 45, 3, '#d8ccb0');
        for (let x = 0; x < w; x++) { const tp = Math.floor(112 - (pk(x + 20, 120) * .55 + pk(x + 3, 47) * .45) * 44); R(g, x, tp, 1, 140 - tp, '#3a2858'); R(g, x, tp, 1, 1, '#7a5aa0'); }
        for (let x = 0; x < w; x++) { const tp = Math.floor(126 - pk(x + 90, 64) * 20); R(g, x, tp, 1, 50, '#22183a'); }
        cmHt(g, 0, 0, w, h, '#0a0610', 'u'); },
      f(g, t, w, h) {
        const cx = 238, cy = 58 + Math.sin(t * 1.6) * 3;
        cmA(g, .1 + .04 * Math.sin(t * 3)); cmD(g, cx, cy, 70, '#a24bff'); cmA(g, .08); cmD(g, cx, cy, 100, '#7a2cff'); cmA(g, 1);   // 魔方的紫光染紅夜空
        for (let k = 0; k < 3; k++) { const u = (t * .5 + k / 3) % 1; cmA(g, (1 - u) * .35); const r = 30 + u * 60; for (let a = 0; a < 6.28; a += .06) R(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .45, 1, 1, '#d8a8ff'); } cmA(g, 1);
        if (hs(Math.floor(t * 3)) > .6) { const fl = 1 - (t * 3 % 1); cmA(g, fl); let bx = cx + 8, by = cy - 30; for (let i = 0; i < 6; i++) { const nx = bx + (hs(i + Math.floor(t * 3)) - .5) * 26, ny = by - 9; cmL(g, bx, by, nx, ny, '#e8d0ff', 2); bx = nx; by = ny; } cmA(g, 1); }   // 紫色閃電
        cmCube(g, cx, cy, 30, t);
        for (let i = 0; i < 14; i++) { const a = t * .8 + i / 14 * 6.28; cmA(g, .7); R(g, cx + Math.cos(a) * 46, cy + Math.sin(a) * 18 - 4, 2, 2, i % 2 ? '#ffd24a' : '#e0b0ff'); } cmA(g, 1);   // 環繞的符文
        cmA(g, .35); for (let i = 0; i < 7; i++) { const y = 20 + i * 14 + hs(i) * 8, x = w - ((t * (60 + i * 18) + hs(i * 2) * 400) % (w + 160)); cmFog(g, x, y, 34 + i % 3 * 12, 3, '#4a3a6a'); } cmA(g, 1);   // 往後飛的雲
        R(g, 0, 132, w, 40, '#3a2420'); R(g, 0, 132, w, 3, '#9a5a3a'); R(g, 0, 135, w, 1, '#5a2a20');                         // 車頂
        for (let x = (-(t * 140) % 24 + 24) % 24 - 24; x < w; x += 24) { R(g, x, 136, 1, 36, '#2a1814'); R(g, x + 3, 139, 1, 1, '#c9905a'); R(g, x + 3, 160, 1, 1, '#c9905a'); }   // 鉚釘與接縫往後流動
        cmA(g, .5); for (let i = 0; i < 26; i++) { const y = 4 + hs(i * 1.7) * 164, len = 18 + hs(i * 2.3) * 40, x = w - ((t * (300 + hs(i) * 200) + hs(i * 4) * 600) % (w + 120)); R(g, x, y, len, 1, i % 3 ? '#b8a8e0' : '#ffffff'); } cmA(g, 1);   // 風
        cmA(g, .3); cmD(g, 92, 134, 18, '#1a0a10'); cmA(g, 1);
        cmL(g, 98, 106, 70, 62, '#2a1d40', 5); cmL(g, 97, 105, 71, 63, '#a24bff', 1); R(g, 96, 104, 5, 4, '#e0b030');           // 背上的黑色大劍
        cmHero(g, 92, 132, 3.2, 1);
        cmL(g, 102, 98, 116, 101, '#2c3f8f', 3); R(g, 115, 99, 4, 4, '#f3c9a0'); cmL(g, 118, 101, 160, 70, '#f4f8ff', 2); cmL(g, 120, 100, 160, 72, '#bfe3ff', 1); cmL(g, 114, 99, 122, 107, '#e0b030', 3);   // 舉起白色長刃
        for (let i = 0; i < 5; i++) { const wv = Math.sin(t * 12 + i) * 2; R(g, 76 - i * 7, 65 + i + wv, 8, 3, '#e63946'); R(g, 76 - i * 7, 65 + i + wv, 8, 1, '#ff6b78'); }   // 圍巾在風裡翻飛
        cmA(g, .25 + .2 * Math.sin(t * 8)); R(g, 156, 68, 6, 6, '#ffffff'); cmA(g, 1);
        cmA(g, .18); R(g, 0, 0, w, h, '#2a0a3a'); cmA(g, 1); } },
  ],
  C: [
    { k: 'big', at: .9, y: 20, s: '第一章　列車', c: '#ffd24a', sz: 11 },
    { k: 'big', at: 2.3, y: 160, s: '實驗，開始。', c: '#fff3a0', sz: 14 },
  ] };
(function () {                                                        // 依字幕找到原本的三頁再替換（前面有插入頁，所以不能寫死索引）
  const find = key => CP.findIndex(p => p.C && p.C.some(c => c.s && c.s.indexOf(key) >= 0));
  const pairs = [['一股灼熱', CMP_RESOLVE], ['火焰，在他體內沸騰', CMP_MIRROR], ['憤怒的火焰', CMP_DEPART], ['第一章　列車', CMP_CH1]];
  for (const [k, pg] of pairs) { const i = find(k); if (i >= 0) CP[i] = pg; }
})();

// ---------- 精緻度：紙張質感、分格陰影與雙線框、翻頁、暗角與顆粒、字幕框 ----------
let CMX = { paper: null, prev: null, tr: 0 };
function cmPaper() {
  if (CMX.paper) return CMX.paper;
  CMX.paper = mkG(CMW, CMH, g => { R(g, 0, 0, CMW, CMH, '#08050c'); for (let i = 0; i < 900; i++) R(g, hs(i * 1.3) * CMW, hs(i * 2.7) * CMH, 1, 1, i % 3 ? '#110c16' : '#0c0810'); for (let i = 0; i < 40; i++) R(g, hs(i * 5.1) * CMW, hs(i * 6.3) * CMH, 1, 1, '#1e1626'); });
  return CMX.paper;
}
cmPaint = function (g, pi, T, live) {
  g.image(cmPaper(), 0, 0);
  CP[pi].P.forEach((q, k) => { const lt = T - q.at; if (lt < 0) return;
    if (live && !CM.fired[k]) { CM.fired[k] = 1; if (q.hit) { CM.shk = .5; CM.fl = .6; sfx('boom'); } else sfx('swing'); }
    const ee = 1 - Math.pow(1 - Math.min(1, lt / .32), 3), ww = Math.ceil(q.w * ee), ctx = g.drawingContext;
    cmA(g, .55); R(g, q.x + 2, q.y + 2, ww + 1, q.h + 1, '#000000'); cmA(g, 1);                         // 分格陰影
    ctx.save(); ctx.beginPath(); ctx.rect(q.x, q.y, ww, q.h); ctx.clip(); g.push(); g.translate(q.x, q.y);
    if (q.bg) g.image(cmCache(pi + '_' + k, q.w, q.h, q.bg), 0, 0); if (q.f) q.f(g, lt, q.w, q.h);
    if (lt < .45) { cmA(g, (1 - lt / .45) * .55); R(g, 0, 0, q.w, q.h, '#050309'); cmA(g, 1); }            // 淡入
    cmA(g, .22); R(g, 0, 0, q.w, 1, '#ffffff'); cmA(g, 1);                                                 // 上緣高光
    g.pop(); ctx.restore();
    R(g, q.x - 1, q.y - 1, ww + 2, 1, '#f0e8d8'); R(g, q.x - 1, q.y + q.h, ww + 2, 1, '#f0e8d8'); R(g, q.x - 1, q.y - 1, 1, q.h + 2, '#f0e8d8'); R(g, q.x + ww, q.y - 1, 1, q.h + 2, '#f0e8d8');
    cmA(g, .7); R(g, q.x, q.y, ww, 1, '#120c18'); R(g, q.x, q.y + q.h - 1, ww, 1, '#120c18'); R(g, q.x, q.y, 1, q.h, '#120c18'); R(g, q.x + ww - 1, q.y, 1, q.h, '#120c18'); cmA(g, 1);   // 內側墨線
  });
};
const _cmTextP = cmText;
cmText = function (c, T) {
  if (c.k !== 'n') return _cmTextP(c, T);
  const kx = width / CMW, ky = height / CMH, lt = T - c.at; if (lt < 0) return;               // 旁白框：米色紙＋左側色條＋雙框
  textSize(6.2 * ky); textAlign(LEFT, TOP); const lines = cmWrap(c.s, (c.w - 8) * kx), bh = (lines.length * 8.6 + 5) * ky, x = c.x * kx, y = c.y * ky, w = c.w * kx;
  const n = Math.min(c.s.length, Math.floor(lt * 22)); if (n > (c._n || 0) && n % 2 === 0) sfx('tick'); c._n = n;
  const a = Math.min(1, lt / .2), dc = drawingContext; dc.globalAlpha = a;
  fill(0, 0, 0, 150); rect(x + 1.4 * kx, y + 1.4 * ky, w, bh);
  fill('#f4e8c0'); stroke('#1b1426'); strokeWeight(Math.max(1, ky * .7)); rect(x, y, w, bh);
  noStroke(); fill('#e2d2a0'); rect(x + 1 * kx, y + bh - 1.6 * ky, w - 2 * kx, .8 * ky);
  fill('#8a2a2a'); rect(x + .9 * kx, y + .9 * ky, 1.3 * kx, bh - 1.8 * ky);
  fill('#1b1426'); let rem = n; lines.forEach((ln, i) => { const part = ln.slice(0, Math.max(0, rem)); rem -= ln.length; if (part) text(part, x + 4.2 * kx, y + (2.5 + i * 8.6) * ky); });
  dc.globalAlpha = 1;
};
const _cmNextP = cmNext;
cmNext = function () {                                                                                     // 翻頁：上一頁往左滑出
  try { if (CM.pg) { CMX.prev = CMX.prev || mkG(CMW, CMH, () => {}); CMX.prev.clear(); CMX.prev.image(CM.pg, 0, 0); CMX.tr = .5; } } catch (e) {}
  return _cmNextP();
};
const _comicDrawP = comicDraw;
comicDraw = function (rdt) {
  _comicDrawP(rdt);
  if (st !== 'comic') return;
  const dc = drawingContext;
  { const g = dc.createRadialGradient(width / 2, height / 2, height * .35, width / 2, height / 2, height * .9); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); dc.fillStyle = g; dc.fillRect(0, 0, width, height); }   // 暗角
  fill(255, 255, 255, 10); for (let i = 0; i < 90; i++) rect(Math.random() * width, Math.random() * height, 2, 2);   // 顆粒
  if (CMX.tr > 0 && CMX.prev) {
    CMX.tr = Math.max(0, CMX.tr - rdt); const u = 1 - CMX.tr / .5, e = u * u * (3 - 2 * u), x = -width * e;
    dc.save(); dc.globalAlpha = 1; image(CMX.prev, x, 0, width, height);
    const sg = dc.createLinearGradient(x + width, 0, x + width + 40, 0); sg.addColorStop(0, 'rgba(0,0,0,.6)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); dc.fillStyle = sg; dc.fillRect(x + width, 0, 40, height);
    dc.restore();
  }
};
const _comicStartP = comicStart;
comicStart = function () {                                             // 新結尾不再用到火鳳凰大圖，省掉那些預先繪製
  _comicStartP(); let n = 0; CP.forEach(p => p.P.forEach(q => { if (q.bg) n++; })); CM.jobs = CM.jobs.slice(0, n); CMX.tr = 0;
};


// =====================================================================
//  擴充二：BOSS 重返挑戰、成就、結局與製作名單、畫面舒適設定、新手教學、格擋木樁、新敵人
// =====================================================================

// ---------- 製作名單（可以自行修改） ----------
const CREDITS = [
  ['big', '終末的實驗'], ['sub', 'THE FINAL EXPERIMENT'], ['gap'],
  ['h', '製作'], ['t', '楊哲宇'], ['gap'],
  ['h', '遊戲設計・劇本・美術指導'], ['t', '楊哲宇'], ['gap'],
  ['h', '程式與建議協力（AI）'], ['t', 'Claude'], ['t', 'Google Gemini'], ['t', 'ChatGPT'], ['gap'],
  ['h', '使用音樂'], ...Object.keys(FM_LIST).map(k => ['s', FM_LIST[k].name + (FM_LIST[k].by ? '（' + FM_LIST[k].by + '）' : '')]),
  ['n', '各曲著作權歸原作者所有・依各素材網站的使用規範使用'], ['gap'], ['gap'],
  ['h', '感謝遊玩'], ['t', 'Thank you for playing'], ['gap'], ['gap'], ['sub', '——故事，尚未結束。'],
];

// ---------- 設定值（存在存檔裡） ----------
META.fx = META.fx || { shake: 1, flash: false };
META.st = META.st || { parry: 0, pets: 0 };
META.ach = META.ach || {};
{ const o = saveRead(); if (o) { if (o.fx) META.fx = Object.assign(META.fx, o.fx); if (o.st) META.st = Object.assign(META.st, o.st); if (o.ach) META.ach = o.ach; if (o.tut) META.tut = o.tut; } }
const _saveGameX = saveGame;
saveGame = function () {
  _saveGameX();
  try { const o = saveRead() || {}; o.fx = META.fx; o.st = META.st; o.ach = META.ach; o.tut = META.tut || {}; localStorage.setItem(SAVE_KEY, JSON.stringify(o)); } catch (e) {}
};
META.tut = META.tut || {};

// =====================================================================
//  成就
// =====================================================================
const ACH = [
  { id: 'ch1', icon: '🚂', name: '啟程', desc: '通關第一章', tok: 40 },
  { id: 'ch2', icon: '🧪', name: '實驗室的盡頭', desc: '通關第二章', tok: 60 },
  { id: 'ch3', icon: '🔥', name: '涅槃', desc: '通關第三章', tok: 80 },
  { id: 'nh_cube', icon: '🟪', name: '毫髮無傷・魔方', desc: '不受傷擊敗魔方', tok: 50 },
  { id: 'nh_doc', icon: '💉', name: '毫髮無傷・博士', desc: '不受傷擊敗博士', tok: 80 },
  { id: 'nh_father', icon: '🪶', name: '毫髮無傷・父親', desc: '不受傷擊敗父親', tok: 120 },
  { id: 'allS', icon: '👑', name: '完美主義者', desc: '三場 BOSS 戰都拿到 S', tok: 150 },
  { id: 'hard', icon: '💀', name: '迎難而上', desc: '在困難難度擊敗任一 BOSS', tok: 60 },
  { id: 'combo30', icon: '⚡', name: '連擊達人', desc: 'BOSS 戰中打出 30 連擊', tok: 40 },
  { id: 'parry20', icon: '🛡', name: '格擋大師', desc: '累計格擋成功 20 次', tok: 40 },
  { id: 'nofall', icon: '🧗', name: '站穩腳步', desc: '父親決戰中一次都沒有掉下平台', tok: 50 },
  { id: 'skin5', icon: '👕', name: '時尚達人', desc: '收集 5 套造型', tok: 30 },
  { id: 'skinAll', icon: '🎽', name: '衣櫃收藏家', desc: '收集全部造型', tok: 100 },
  { id: 'rush', icon: '🚪', name: '再次面對', desc: '在回憶之門重新挑戰一場 BOSS 戰', tok: 30 },
  { id: 'pet10', icon: '🐕', name: '最好的朋友', desc: '摸摸柴犬 10 次', tok: 20 },
];
const ACHT = { q: [], cur: null, t: 0 };
function achUnlock(id) {
  if (META.ach[id]) return; const a = ACH.find(x => x.id === id); if (!a) return;
  META.ach[id] = Date.now(); const H = metaHub(); if (H) H.tokens += a.tok;
  saveGame(); if (st === 'hub' && typeof hubAchToast === 'function') { try { hubAchToast(a); } catch (e) {} } else ACHT.q.push(a);
}
function achCheckSkins() { const H = metaHub(); if (!H) return; if (H.skins.length >= 5) achUnlock('skin5'); try { const all = getAllHubOutfits().length; if (H.skins.length >= all) achUnlock('skinAll'); } catch (e) {} }
function achPet() { META.st.pets = (META.st.pets || 0) + 1; if (META.st.pets >= 10) achUnlock('pet10'); saveGame(); }
function achDraw(dt) {                                                 // 遊戲畫面右上角的成就通知
  if (!ACHT.cur && ACHT.q.length && st !== 'hub') { ACHT.cur = ACHT.q.shift(); ACHT.t = 0; }
  const a = ACHT.cur; if (!a) return; ACHT.t += dt; if (ACHT.t > 3.4) { ACHT.cur = null; return; }
  const k = Math.min(1, ACHT.t / .3, (3.4 - ACHT.t) / .3), x = 768 - 250 * k, c = drawingContext;
  c.globalAlpha = Math.max(0, k); fill(20, 14, 36, 235); rect(x, 20, 236, 54, 8); fill('#ffd24a'); rect(x, 20, 4, 54, 2);
  tx(a.icon, x + 26, 47, 22, '#ffffff'); tx('成就解鎖：' + a.name, x + 46, 38, 14, '#ffd24a', LEFT); tx(a.desc + '（+' + a.tok + ' 代幣）', x + 46, 58, 11, '#cfc8ff', LEFT);
  c.globalAlpha = 1;
}
const _parrySuccessX = parrySuccess;
parrySuccess = function (src) { _parrySuccessX(src); META.st.parry = (META.st.parry || 0) + 1; if (META.st.parry >= 20) achUnlock('parry20'); };
const _z3pFallStartX = z3pFallStart;
z3pFallStart = function (h) { _z3pFallStartX(h); FIGHT.falls = (FIGHT.falls || 0) + 1; };
const _fightStartX = fightStart;
fightStart = function (id) { _fightStartX(id); FIGHT.falls = 0; };
const _fightEndX = fightEnd;
fightEnd = function (id) {
  if (FIGHT.id !== id) return;
  const hits = FIGHT.hits, combo = FIGHT.maxCombo, falls = FIGHT.falls || 0, diff = META.diff;
  _fightEndX(id);
  if (hits === 0) achUnlock('nh_' + id);
  if (combo >= 30) achUnlock('combo30');
  if (diff === 'hard') achUnlock('hard');
  if (id === 'father' && falls === 0) achUnlock('nofall');
  if (['cube', 'doc', 'father'].every(k => META.grades[k] && META.grades[k].g === 'S')) achUnlock('allS');
  achCheckSkins();
  if (RUSH.on) { RUSH.done = true; achUnlock('rush'); }
};
if (typeof onStageReturnToHub === 'function') {
  const _osrX = onStageReturnToHub;
  onStageReturnToHub = function (won, wasCh2, wl) {
    _osrX(won, wasCh2, wl); const H = metaHub();
    if (H) { if (H.ch1Clear) achUnlock('ch1'); if (H.ch2Clear) achUnlock('ch2'); if (H.ch3Clear) achUnlock('ch3'); }
    achCheckSkins();
  };
}

// =====================================================================
//  BOSS 重返挑戰（回憶之門）
// =====================================================================
const RUSH = { on: false, id: null, done: false };
function rushStart(id) {
  if (typeof hideHub3D === 'function') hideHub3D();
  aud(); reset(); HUBCH = 0; TEAR = .6; try { hubActiveInteract = null; } catch (e) {}
  hubRestoreP(); P.hp = P.mhp; P.def = P.dmax; P.en = P.men;
  RUSH.on = true; RUSH.id = id; RUSH.done = false;
  if (id === 'cube') { reset(); hubRestoreP(); P.hp = P.mhp; st = 'battle'; FD = 1; BN = '回憶・魔方決戰'; bannerT = 2; fightStart('cube'); }
  else if (id === 'doc') { runStart(); camX = RUN.lw - W; RUN.lx = camX; RUN.lock = true; RUN.bossLock = true; runBounds(); P.x = RUN.lx + 70; docMake(); cutStart('docmeet'); }
  else { z3Prep(); z3BossMake(); z3BossStart(); st = 'z3'; FD = 1; BN = '回憶・父親決戰'; bannerT = 2; }
  RUSH.on = true;
}
function rushReturn() {
  RUSH.on = false; RUSH.id = null; reset(); st = 'hub'; FD = 0; saveGame();
  try { hubActiveInteract = null; hubModalOpen = false; for (const k in hubKeys) hubKeys[k] = false; } catch (e) {}
  setTimeout(() => { try { hubInteractLock = performance.now() + 1600; showHub3D(); } catch (e) {} }, 400);
}
const _hubFinishX = hubFinish;
hubFinish = function (won) { if (RUSH.on) { rushReturn(); return true; } return _hubFinishX(won); };
const _cutStartX = cutStart;
cutStart = function (k) {
  if (RUSH.on) {
    const endK = { cube: 'ch1end', doc: 'docdown', father: 'ch3j' }[RUSH.id];
    if (k === endK) { _cutStartX(k); RUSH.wait = true; return; }            // 先讓結算畫面出現，關掉後回臥室
    if (RUSH.id === 'father' && /^ch3[a-c]$/.test(k)) return;
  }
  return _cutStartX(k);
};

// =====================================================================
//  結局插畫與製作名單
// =====================================================================
const CRD = { t: 0, end: 0 };
const _ch3Part3EndX = ch3Part3End;
ch3Part3End = function () { if (RUSH.on) return _ch3Part3EndX(); st = 'credits'; CRD.t = 0; CRD.end = 0; FD = 0; Z3.flash = 0; };
function creditsLen() { let y = 0; for (const c of CREDITS) y += { big: 60, sub: 34, h: 34, t: 30, s: 24, n: 26, gap: 30 }[c[0]] || 26; return y; }
function creditsDraw(dt) {
  CRD.t += dt; const T = CRD.t, c = drawingContext;
  push(); if (typeof resetMatrix === 'function') resetMatrix(); scale(width / 768, height / 432);
  // 結局插畫：暴風雨過後的黎明
  const sky = c.createLinearGradient(0, 0, 0, 432); sky.addColorStop(0, '#1a1438'); sky.addColorStop(.55, '#d8706a'); sky.addColorStop(.8, '#ffc27a'); sky.addColorStop(1, '#ffe2a8');
  c.fillStyle = sky; c.fillRect(0, 0, 768, 432);
  const sunY = 300 - Math.min(1, T / 12) * 40; c.globalCompositeOperation = 'lighter'; const sg = c.createRadialGradient(384, sunY, 0, 384, sunY, 260); sg.addColorStop(0, 'rgba(255,240,200,.85)'); sg.addColorStop(.2, 'rgba(255,200,120,.35)'); sg.addColorStop(1, 'rgba(255,120,60,0)'); c.fillStyle = sg; c.fillRect(0, 0, 768, 432); c.globalCompositeOperation = 'source-over';
  fill('#fff6dc'); ellipse(384, sunY, 70, 70);
  for (let i = 0; i < 6; i++) { const x = ((i * 170 + T * (8 + i * 3)) % 1000) - 120, y = 60 + i * 26; c.globalAlpha = .35; fill('#ffd0b0'); ellipse(x, y, 180, 14); ellipse(x + 50, y - 6, 110, 12); } c.globalAlpha = 1;
  fill('#3a2848'); beginShape(); vertex(0, 432); for (let x = 0; x <= 768; x += 16) vertex(x, 330 - Math.sin(x * .011) * 26 - Math.sin(x * .031 + 1) * 12); vertex(768, 432); endShape(CLOSE);
  fill('#1e1428'); beginShape(); vertex(0, 432); for (let x = 0; x <= 768; x += 16) vertex(x, 372 - Math.sin(x * .017 + 2) * 18); vertex(768, 432); endShape(CLOSE);
  stroke('#120c18'); strokeWeight(3); line(0, 400, 768, 386); line(0, 412, 768, 396); noStroke(); for (let x = 0; x < 768; x += 22) { fill('#120c18'); rect(x, 396 - x * .018, 6, 18); }   // 延伸到遠方的鐵軌
  const hx = 250, hy = 372;                                                                          // 坐在山丘上的主角剪影
  fill('#0c0810'); rect(hx - 9, hy - 30, 20, 26, 4); ellipse(hx + 1, hy - 40, 18, 18); rect(hx - 12, hy - 6, 30, 8, 3);
  for (let i = 0; i < 5; i++) { const w = Math.sin(T * 3 + i) * 3; fill('#c0303a'); rect(hx - 8 - i * 9, hy - 33 + i * 1.5 + w, 10, 4); }   // 圍巾隨風
  stroke('#0c0810'); strokeWeight(3); line(hx + 14, hy - 4, hx + 70, hy - 40); stroke('#e9edf7'); strokeWeight(1); line(hx + 16, hy - 6, hx + 68, hy - 40); noStroke();   // 插在地上的長刃
  const fx = hx + 24 + Math.sin(T * .8) * 30, fy = 200 + ((T * 14) % 200);                          // 飄落的金色羽毛
  c.globalCompositeOperation = 'lighter'; const fg = c.createRadialGradient(fx, fy, 0, fx, fy, 24); fg.addColorStop(0, 'rgba(255,220,120,.7)'); fg.addColorStop(1, 'rgba(255,160,40,0)'); c.fillStyle = fg; c.fillRect(fx - 24, fy - 24, 48, 48); c.globalCompositeOperation = 'source-over';
  push(); translate(fx, fy); rotate(Math.sin(T * 1.6) * .6); fill('#ffd24a'); ellipse(0, 0, 6, 20); fill('#fff2b0'); ellipse(0, -4, 3, 10); pop();
  // 製作名單：漸暗後由下往上捲動
  const dim = Math.min(.62, Math.max(0, (T - 3) / 3) * .62); c.globalAlpha = dim; fill(6, 4, 14); rect(0, 0, 768, 432); c.globalAlpha = 1;
  if (T > 4) {
    let y = 432 + 20 - (T - 4) * 34; const total = creditsLen();
    for (const it of CREDITS) {
      const [k, s] = it, hgt = { big: 60, sub: 34, h: 34, t: 30, s: 24, n: 26, gap: 30 }[k] || 26;
      if (y > -60 && y < 480 && s) {
        const a = Math.min(1, Math.min(y - 40, 400 - y) / 60); c.globalAlpha = Math.max(0, a);
        if (k === 'big') tx(s, 384, y + 26, 40, '#ffd24a'); else if (k === 'sub') tx(s, 384, y + 16, 16, '#ffe9c0');
        else if (k === 'h') tx(s, 384, y + 18, 15, '#ffb0a0'); else if (k === 't') tx(s, 384, y + 16, 22, '#ffffff');
        else if (k === 's') tx(s, 384, y + 12, 14, '#e8e0ff'); else tx(s, 384, y + 12, 11, '#b8a8d8');
        c.globalAlpha = 1;
      }
      y += hgt;
    }
    if (y < 120 && !CRD.end) CRD.end = T;
  }
  if (CRD.end && T - CRD.end > 2) { const k = Math.min(1, (T - CRD.end - 2) / 1.2); c.globalAlpha = k; fill(0); rect(0, 0, 768, 432); c.globalAlpha = 1; if (k >= 1) creditsFinish(); }
  if (T > 1) { c.globalAlpha = .5; tx('Tab 略過', 750, 418, 11, '#ffffff', RIGHT); c.globalAlpha = 1; }
  pop();
}
function creditsFinish() { if (st !== 'credits') return; _ch3Part3EndX(); }

// =====================================================================
//  畫面舒適：震動強度、減少閃爍
// =====================================================================
function fxComfort() {
  const k = META.fx.shake == null ? 1 : META.fx.shake;
  if (k < 1) { sh = Math.min(sh, 12 * k); if (CM) CM.shk = Math.min(CM.shk || 0, .6 * k); }
  if (META.fx.flash) {
    FL = Math.min(FL, .25); if (CM) CM.fl = Math.min(CM.fl || 0, .2); if (Z3) { Z3.flash = Math.min(Z3.flash || 0, .25); Z3.sil = 0; }
    if (typeof DOCX !== 'undefined') DOCX.gray = 0; TEAR = Math.min(TEAR, .15);
  }
}
const _setRenderX = setRender;
setRender = function () {
  _setRenderX();
  if (SET.tab !== 'sys' || !SET.el) return;
  const body = SET.el.querySelector('.body'), div = document.createElement('div');
  div.innerHTML = `<div class="row"><span>畫面震動強度</span><input type="range" min="0" max="100" value="${Math.round((META.fx.shake == null ? 1 : META.fx.shake) * 100)}" id="set-shk"><span style="width:38px;text-align:right" id="set-shkv">${Math.round((META.fx.shake == null ? 1 : META.fx.shake) * 100)}</span></div>
    <div class="row"><span>減少閃爍（閃白、閃光、畫面撕裂變淡）</span><button class="btn ${META.fx.flash ? 'gold' : ''}" id="set-flash">${META.fx.flash ? '已開啟' : '關閉中'}</button></div>`;
  const first = body.querySelector('.row'); body.insertBefore(div, first ? first.nextSibling : null);
  const r = div.querySelector('#set-shk'); r.oninput = () => { META.fx.shake = r.value / 100; div.querySelector('#set-shkv').textContent = r.value; saveGame(); };
  div.querySelector('#set-flash').onclick = () => { META.fx.flash = !META.fx.flash; saveGame(); setRender(); };
};

// =====================================================================
//  新手教學（第一章）＋ 格擋木樁（第二章開頭）
// =====================================================================
const TUT = { steps: null, done: 0, hide: 0, x0: 0, dum: null, bl: [] };
function tutInit() {
  TUT.steps = [
    { k: 'move', s: () => keyName(SET.bind.left) + ' / ' + keyName(SET.bind.right) + '（或 ← →）移動', ok: false },
    { k: 'jump', s: () => keyName(SET.bind.jump) + ' 跳躍（空中再按一次：二段跳）', ok: false },
    { k: 'atk', s: () => keyName(SET.bind.atk) + ' 普攻（連按三連擊）', ok: false },
    { k: 'dodge', s: () => keyName(SET.bind.dodge) + ' 或 Shift 閃避（短暫無敵）', ok: false },
    { k: 'skill', s: () => keyName(SET.bind.skill) + ' 火鳳凰（消耗能量的遠程大招）', ok: false },
  ]; TUT.x0 = P.x; TUT.hide = 0;
}
function tutTick(dt) {
  if (META.tut.basic || RUSH.on) return;
  if (!['tr', 'nb', 'battle'].includes(st) || !TRN.on) return;
  if (!TUT.steps) tutInit();
  const S = TUT.steps, f = k => { const s = S.find(x => x.k === k); if (s && !s.ok) { s.ok = true; sfx('pick'); } };
  if (Math.abs(P.x - TUT.x0) > 30) f('move'); if (P.y < GY - 10) f('jump'); if (P.sw >= 0) f('atk'); if (P.dd > 0) f('dodge'); if (P.cast >= 0 || proj.length) f('skill');
  if (S.every(s => s.ok)) { TUT.hide += dt; if (TUT.hide > 2) { META.tut.basic = 1; saveGame(); } }
}
function tutDraw() {
  if (META.tut.basic || RUSH.on || !TUT.steps || !['tr', 'nb', 'battle'].includes(st) || !TRN.on) return;
  const c = drawingContext, a = TUT.hide > 0 ? Math.max(0, 1 - TUT.hide / 2) : 1; c.globalAlpha = a * .92;
  const x = 18, y = 70, h = 26 + TUT.steps.length * 20;
  fill(10, 30, 46, 210); rect(x, y, 300, h, 8); stroke('#7ad7ff'); strokeWeight(1); noFill(); rect(x, y, 300, h, 8); noStroke();
  fill(122, 215, 255, 40); for (let yy = y + 2; yy < y + h; yy += 3) rect(x + 2, yy, 296, 1);              // 投影掃描線
  tx('操作教學', x + 14, y + 14, 13, '#9fe8ff', LEFT);
  TUT.steps.forEach((s, i) => { tx((s.ok ? '✔ ' : '・ ') + s.s(), x + 14, y + 34 + i * 20, 12, s.ok ? '#7affb0' : '#ffffff', LEFT); });
  c.globalAlpha = 1;
}
function dumInit() { TUT.dum = { x: 150, cd: 1.5, n: 0, hp: 1, gone: 0 }; TUT.bl = []; }
function dumTick(dt) {
  const D = TUT.dum; if (!D || D.gone > 0 || st !== 'run') { if (D && D.gone > 0) D.gone -= dt; return; }
  const dx = P.x - D.x;
  if (Math.abs(dx) < 140 && dx < 0) { D.cd -= dt; if (D.cd <= 0) { D.cd = 2.2; TUT.bl.push({ x: D.x - 8, y: GY - 14, vx: -70 }); sfx('swing'); } }
  if (dx > 160) { TUT.dum = null; TUT.bl = []; return; }
  for (let i = TUT.bl.length - 1; i >= 0; i--) { const b = TUT.bl[i]; b.x += b.vx * dt;
    if (!b.ref && (P.pr || 0) > 0 && Math.abs(b.x - P.x) < 16 && Math.abs(b.y - (P.y - 14)) < 18) { b.ref = true; b.vx = 160; parrySuccess('bullet'); }
    if (b.ref && b.x >= D.x - 4) { TUT.bl.splice(i, 1); D.n++; burst(D.x, GY - 16, 20, ['#ffd24a', '#c9905a', '#ffffff'], 60); sfx('hit');
      if (D.n >= 3) { D.gone = 1.5; META.tut.parry = 1; saveGame(); burst(D.x, GY - 14, 60, ['#c9905a', '#7a5a30', '#ffd24a'], 100); sfx('boom'); pops.push({ x: D.x, y: GY - 40, t: 0, s: '格擋練習完成！', c: '#ffd24a' }); TUT.dum = null; TUT.bl = []; return; } continue; }
    if (!b.ref && P.inv <= 0 && Math.abs(b.x - P.x) < 4 && Math.abs(b.y - (P.y - 14)) < 12) { TUT.bl.splice(i, 1); hitPlayer(4); continue; }
    if (b.x < camX - 20 || b.x > camX + W + 20) TUT.bl.splice(i, 1);
  }
}
function dumDraw() {
  const D = TUT.dum; if (!D || st !== 'run') return; const x = Math.floor(D.x), y = GY;
  R(null, x - 1, y - 30, 3, 30, '#7a5a30'); R(null, x - 8, y - 24, 16, 3, '#7a5a30'); R(null, x - 6, y - 36, 12, 10, '#c9905a'); R(null, x - 6, y - 36, 12, 2, '#e0b070');
  R(null, x - 3, y - 33, 2, 2, '#3a2010'); R(null, x + 1, y - 33, 2, 2, '#3a2010'); R(null, x - 10, y - 18, 7, 4, '#5a5a6a'); R(null, x - 12, y - 17, 3, 2, '#2a2a38');   // 木樁＋小砲管
  R(null, x - 4, y - 2, 9, 2, '#5a4020');
  for (const b of TUT.bl) { drawingContext.globalAlpha = .4; R(null, b.x - 3, b.y - 3, 6, 6, b.ref ? '#9fe8ff' : '#ffd24a'); drawingContext.globalAlpha = 1; R(null, b.x - 1, b.y - 1, 3, 3, b.ref ? '#ffffff' : '#ffb02e'); }
}
function dumUI() {
  const D = TUT.dum; if (!D || st !== 'run' || D.gone > 0) return; const ux = (D.x - camX) * 768 / W, uy = (GY - 50) * 432 / H;
  if (ux < -50 || ux > 820) return;
  fill(10, 30, 46, 210); rect(ux - 110, uy - 34, 220, 40, 6); tx('格擋練習 ' + D.n + ' / 3', ux, uy - 22, 13, '#9fe8ff');
  tx('子彈快碰到你時按 ' + keyName(SET.bind.parry) + ' 反彈回去', ux, uy - 6, 11, '#ffffff');
}
const _runStartX = runStart;
runStart = function () { _runStartX(); TUT.dum = null; TUT.bl = []; if (canParry() && !META.tut.parry && !RUSH.on) dumInit(); };

// =====================================================================
//  新敵人：自爆（k）、盾兵（sh）、狙擊（sn）
// =====================================================================
const ENB = [];                                                         // 狙擊子彈
const _mkEnX = mkEn;
mkEn = function (tp, d) {
  const e = _mkEnX(tp, d);
  if (tp === 'k') Object.assign(e, { hp: 70, mhp: 70, w: 10, h: 10, v: 44, fuse: 0 });
  else if (tp === 'sh') Object.assign(e, { hp: 170, mhp: 170, w: 14, h: 16, v: 14, face: 1, turn: 0 });
  else if (tp === 'sn') Object.assign(e, { hp: 80, mhp: 80, w: 10, h: 14, v: 22, aim: 0, scd: 2 + Math.random() });
  return e;
};
function enNewAI(e, dt) {
  const dx = P.x - e.x;
  if (e.tp === 'k') {
    e.dt = 9; if (!e.fuse) { e.d = Math.sign(dx) || 1; e.v = 44; if (Math.abs(dx) < 18 && Math.abs(P.y - GY) < 20) { e.fuse = .75; sfx('tele'); } }
    else { e.v = 0; e.fuse -= dt; if (e.fuse <= 0) { e.hp = 0; e.boom = true; sh = Math.max(sh, 5); sfx('boom'); burst(e.x, e.y - 6, 50, ['#ff6a1f', '#ffd24a', '#ffffff', '#3a2028'], 110);
      if (Math.abs(P.x - e.x) < 28 && Math.abs(P.y - e.y) < 26 && P.inv <= 0) hitPlayer(26); } }
  } else if (e.tp === 'sh') {
    e.dt = 9; e.turn -= dt; if (e.turn <= 0) { e.turn = .8; e.face = Math.sign(dx) || 1; } e.d = e.face; e.v = Math.abs(dx) < 14 ? 0 : 14;
  } else if (e.tp === 'sn') {
    e.dt = 9; const far = Math.abs(dx) < 70;
    if (e.aim > 0) { e.v = 0; e.aim -= dt; if (e.aim <= 0) { const a = Math.atan2(e.ty - (e.y - 10), e.tx - e.x); ENB.push({ x: e.x, y: e.y - 10, vx: Math.cos(a) * 230, vy: Math.sin(a) * 230 }); sfx('swing'); e.scd = 2.4 + Math.random(); } else if (e.aim > .2) { e.tx = P.x; e.ty = P.y - 12; } }
    else { e.d = far ? -(Math.sign(dx) || 1) : 0; e.v = far ? 30 : 0; e.scd -= dt; if (e.scd <= 0 && !far) { e.aim = .9; e.tx = P.x; e.ty = P.y - 12; sfx('tele'); } else if (e.scd <= 0) e.scd = .3; }
    if (e.d === 0) { e.d = Math.sign(dx) || 1; e.v = 0; }
  }
}
const _updEnemiesX = updEnemies;
updEnemies = function (dt) {
  for (const e of En) if (e.st <= 0 && (e.tp === 'k' || e.tp === 'sh' || e.tp === 'sn')) { enNewAI(e, dt); e._hp = e.hp; }
  for (const e of En) if (e.tp === 'sh' && e._hpPre === undefined) e._hpPre = e.hp;
  _updEnemiesX(dt);
  for (const e of En) if (e.tp === 'sh') {                                                       // 盾兵：正面受到的傷害大幅減少
    if (e._hpPre !== undefined && e.hp < e._hpPre && e.hp > 0) {
      const lost = e._hpPre - e.hp, front = Math.sign(P.x - e.x) === e.face, air = P.y < GY - 14, big = lost >= P.atk * 4.5;
      if (front && !air && !e.broke) { if (big) { e.broke = true; pops.push({ x: e.x, y: e.y - 26, t: 0, s: '盾破！', c: '#ffd24a' }); burst(e.x + e.face * 6, e.y - 8, 30, ['#9aa4b0', '#ffffff'], 80); sfx('boom'); }
        else { e.hp = e._hpPre - Math.max(1, Math.round(lost * .15)); if (!e._bt || e._bt <= 0) { pops.push({ x: e.x, y: e.y - 24, t: 0, s: '擋下', c: '#9aa4b0' }); e._bt = .4; } burst(e.x + e.face * 7, e.y - 8, 8, ['#ffffff', '#cfe6ff'], 50); } }
    }
    e._bt = (e._bt || 0) - dt; e._hpPre = e.hp;
  }
  for (let i = ENB.length - 1; i >= 0; i--) { const b = ENB[i]; b.x += b.vx * dt; b.y += b.vy * dt;     // 狙擊子彈
    if (!b.ref && (P.pr || 0) > 0 && Math.abs(b.x - P.x) < 16 && Math.abs(b.y - (P.y - 14)) < 18) { b.ref = true; b.vx = -b.vx; b.vy = -b.vy; parrySuccess('bullet'); }
    if (b.ref) { let hit = false; for (const e of En) if (e.st <= 0 && Math.abs(e.x - b.x) < e.w / 2 + 4 && Math.abs((e.y - e.h / 2) - b.y) < e.h / 2 + 6) { e.hp -= Math.round(P.atk * 2.5); e.f = .12; hit = true; break; } if (hit) { ENB.splice(i, 1); continue; } }
    else if (P.inv <= 0 && Math.abs(b.x - P.x) < 4 && Math.abs(b.y - (P.y - 14)) < 13) { ENB.splice(i, 1); hitPlayer(20); continue; }
    if (b.x < camX - 30 || b.x > camX + W + 30 || b.y < -20 || b.y > GY + 4) ENB.splice(i, 1);
  }
  if (!En.length) ENB.length = 0;
  dumTick(dt);
};
const _enDraw1X = enDraw1;
enDraw1 = function (e) {
  if (e.tp !== 'k' && e.tp !== 'sh' && e.tp !== 'sn') return _enDraw1X(e);
  const x = Math.floor(e.x), y = Math.floor(e.y), f = e.f > 0, W2 = c => f ? '#ffffff' : c, a = drawingContext, bob = Math.round(Math.sin(e.ph));
  if (e.tp === 'k') {                                                  // 自爆：圓滾滾的炸彈實驗體，引信點燃後閃紅
    const hot = e.fuse > 0 && Math.sin(e.fuse * 40) > 0;
    R(null, x - 5, y - 9 + bob, 10, 9, W2(hot ? '#ff3a3a' : '#3a2a3a')); R(null, x - 4, y - 10 + bob, 8, 1, W2('#5a4050')); R(null, x - 5, y - 9 + bob, 3, 3, W2('#6a5060'));
    R(null, x, y - 13 + bob, 1, 3, '#c9905a'); if (e.fuse > 0 || Math.sin(e.ph * 3) > 0) R(null, x - 1, y - 15 + bob, 3, 2, '#ffd24a');
    R(null, x - 3 + e.d, y - 6 + bob, 2, 2, '#ffd24a'); R(null, x + 1 + e.d, y - 6 + bob, 2, 2, '#ffd24a');
    const w = Math.floor(e.ph) % 2; R(null, x - 4, y - 1, 2, 1 + w, '#1a1018'); R(null, x + 2, y - 1, 2, 2 - w, '#1a1018');
    if (e.fuse > 0) { a.globalAlpha = .25 + .2 * Math.sin(e.fuse * 30); noFill(); stroke('#ff3a3a'); strokeWeight(1); ellipse(x, y - 4, 56, 20); noStroke(); a.globalAlpha = 1; }
  } else if (e.tp === 'sh') {                                          // 盾兵：舉著鐵盾的高大實驗體
    const fc = e.face;
    R(null, x - 5, y - 16, 10, 14, W2('#3a4048')); R(null, x - 4, y - 21, 8, 6, W2('#4a5058')); R(null, x - 2 + fc, y - 19, 2, 2, '#ff3a3a');
    R(null, x - 4, y - 2, 3, 2, '#1a1e24'); R(null, x + 1, y - 2, 3, 2, '#1a1e24');
    if (!e.broke) { const sx = x + fc * 6 - (fc < 0 ? 3 : 0); R(null, sx, y - 20, 3, 18, W2('#9aa4b0')); R(null, sx + (fc > 0 ? 2 : 0), y - 20, 1, 18, '#dfe6ee'); R(null, sx, y - 12, 3, 2, '#5a6470'); }
    else { R(null, x + fc * 6, y - 8, 2, 6, '#5a6470'); }
  } else {                                                             // 狙擊：細長的實驗體，瞄準時拉出紅色雷射
    R(null, x - 3, y - 14, 6, 12, W2('#2a2438')); R(null, x - 3, y - 19, 6, 5, W2('#3a3048')); R(null, x - 1 + e.d, y - 17, 2, 1, '#ff3a3a');
    R(null, x - 3, y - 2, 2, 2, '#14101c'); R(null, x + 1, y - 2, 2, 2, '#14101c');
    R(null, e.d > 0 ? x + 2 : x - 10, y - 11, 8, 2, '#5a5a6a');
    if (e.aim > 0) { a.globalAlpha = e.aim > .2 ? .35 + .2 * Math.sin(e.aim * 40) : .9; stroke('#ff2a3a'); strokeWeight(e.aim > .2 ? .6 : 1.4); line(x, y - 10, e.tx, e.ty); noStroke(); a.globalAlpha = 1; }
  }
};
const _drawEnemiesX = drawEnemies;
drawEnemies = function () {
  _drawEnemiesX();
  for (const b of ENB) { drawingContext.globalAlpha = .45; R(null, b.x - 3, b.y - 2, 6, 4, b.ref ? '#9fe8ff' : '#ff3a3a'); drawingContext.globalAlpha = 1; R(null, b.x - 2, b.y - 1, 4, 2, b.ref ? '#ffffff' : '#ffb0b0'); }
  dumDraw();
};
const _startNBX = startNB;
startNB = function (h) {                                                // 列車戰鬥節點：混入新敵人
  _startNBX(h);
  const pool = ['k', 'sh', 'sn'], n = 1 + Math.floor(Math.random() * 2);
  for (let i = 0; i < n; i++) { const m = En.findIndex(e => e.tp === 'm'); if (m < 0) break; const tp = pool[Math.floor(Math.random() * pool.length)], e = mkEn(tp, En[m].st); e.x = En[m].x; En[m] = e; }
};
(function () {                                                          // 第二章實驗室的波次
  const add = { 520: [['k', 1]], 980: [['sh', 1]], 1280: [['sn', 1]], 1450: [['k', 1], ['sn', 1]] };
  for (const b of LAB_BEATS) if (b.t === 'wave' && add[b.x]) b.w = b.w.concat(add[b.x]);
})();

// =====================================================================
//  每幀：教學、成就通知、舒適設定、製作名單
// =====================================================================
const _drawX = draw;
draw = function () {
  const nw = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(), dt = Math.min(.1, Math.max(0, (nw - (CRD.last || nw)) / 1000)); CRD.last = nw;
  if (st === 'credits') { background(0); if (AC) mus(musWant()); creditsDraw(dt); return; }
  fxComfort();
  _drawX();
  if (SET.open) return;
  try {
    tutTick(dt);
    if (RUSH.on && RUSH.wait && !RES.on && RUSH.done) { RUSH.wait = false; rushReturn(); }
    push(); if (typeof resetMatrix === 'function') resetMatrix(); scale(width / 768, height / 432); tutDraw(); dumUI(); achDraw(dt); pop();
  } catch (e) { if (!CRD.err) { CRD.err = 1; console.warn(e); } }
};
const _keyPressedX = keyPressed;
keyPressed = function () {
  if (st === 'credits') { if (keyCode === TAB || keyCode === ESCAPE || key === 'Tab') creditsFinish(); return false; }
  return _keyPressedX();
};


// =====================================================================
//  滑鼠按鍵也能綁定（左／中／右鍵、側鍵）＋ 臥室第一人稱鏡頭靈敏度 ＋ 製作名單後直接回臥室
// =====================================================================
const MOUSE_CODE = b => 1001 + b;                                      // 0 左鍵 → 1001、1 中鍵 → 1002、2 右鍵 → 1003、3/4 側鍵 → 1004/1005
const MOUSE_NAME = { 1001: '滑鼠左鍵', 1002: '滑鼠中鍵', 1003: '滑鼠右鍵', 1004: '滑鼠側鍵（後）', 1005: '滑鼠側鍵（前）' };
const _keyNameI = keyName;
keyName = function (c) { return MOUSE_NAME[c] || _keyNameI(c); };
function mouseBound(code) { for (const a in SET.bind) if (SET.bind[a] === code) return a; return null; }
const PLAY_ST = ['battle', 'nb', 'run', 'z3', 'tr'];
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('mousedown', e => {
    if (SET.wait) {                                                     // 改鍵等待中：按下的滑鼠鍵就是新按鍵
      if (e.target && e.target.closest && e.target.closest('[data-b]') && e.button === 0) return;   // 點「更改」本身不算
      e.preventDefault(); e.stopPropagation();
      const c = MOUSE_CODE(e.button), a = SET.wait;
      for (const o in SET.bind) if (o !== a && SET.bind[o] === c) SET.bind[o] = SET.bind[a];
      SET.bind[a] = c; setSave(); SET.wait = null; setRender(); return;
    }
    if (SET.open || st === 'hub' || !PLAY_ST.includes(st)) return;
    const c = MOUSE_CODE(e.button); if (!mouseBound(c)) return;
    e.preventDefault(); e.stopPropagation();                            // 綁定的滑鼠鍵：當成鍵盤按鍵送進遊戲
    PK.add(c); aud();
    try { window.keyCode = c; window.key = ''; keyPressed(); } catch (err) {}
  }, true);
  window.addEventListener('mouseup', e => { PK.delete(MOUSE_CODE(e.button)); }, true);
  window.addEventListener('contextmenu', e => {
    if (SET.wait || (!SET.open && PLAY_ST.includes(st) && mouseBound(1003))) e.preventDefault();
  }, true);
  window.addEventListener('auxclick', e => { if (!SET.open && PLAY_ST.includes(st) && mouseBound(MOUSE_CODE(e.button))) e.preventDefault(); }, true);
}

// ---------- 臥室鏡頭靈敏度（設定 → 系統） ----------
META.fx.sens = META.fx.sens || 1;
{ const o = saveRead(); if (o && o.fx && o.fx.sens) META.fx.sens = o.fx.sens; }
function hubSens() { return META.fx.sens || 1; }
const _setRenderI = setRender;
setRender = function () {
  _setRenderI();
  if (!SET.el) return;
  if (SET.tab === 'ctrl') {
    const body = SET.el.querySelector('.body'), n = document.createElement('div');
    n.className = 'note'; n.textContent = '按下「更改」後，可以按鍵盤按鍵，也可以按滑鼠左鍵、右鍵、中鍵或側鍵。按 Esc 取消。';
    body.appendChild(n);
  }
  if (SET.tab !== 'sys') return;
  const body = SET.el.querySelector('.body'), div = document.createElement('div'), v = Math.round(hubSens() * 100);
  div.innerHTML = `<div class="row"><span>臥室第一人稱鏡頭靈敏度</span><input type="range" min="20" max="300" step="5" value="${v}" id="set-sens"><span style="width:44px;text-align:right" id="set-sensv">${v}%</span></div>`;
  const rows = body.querySelectorAll('.row'), ref = rows[3] || null; body.insertBefore(div, ref ? ref.nextSibling : null);
  const r = div.querySelector('#set-sens'); r.oninput = () => { META.fx.sens = r.value / 100; div.querySelector('#set-sensv').textContent = r.value + '%'; saveGame(); };
};

// ---------- 製作名單播完：直接回臥室 ----------
creditsFinish = function () {
  if (st !== 'credits') return;
  st = 'end';                                                           // 先讓 hubFinish 以「通關」處理
  if (!hubFinish(true)) _ch3Part3EndX();                                 // 不是從臥室進來的（沒有 3D 臥室）才顯示結束畫面
};


// =====================================================================
//  IF 線・無盡模式「實驗體戰爭」（第一期）
//  如果主角早出生幾年——身為互幫互助團的一員，與年輕的父親並肩守住戰壕。
//  ・一波一波守戰線，每 5 波一隻 BOSS「鐵棺」，難度無限往上
//  ・補給站答題：答對自選強化（連對有機會出稀有），答錯也會拿到一個隨機強化，不卡關
//  ・戰地無線電：戰鬥中限時答題，答對呼叫砲擊，答錯敵軍增援
//  ・新敵人：縫合兵、軍犬實驗體、毒氣兵、自走地雷；第 6 波起混入自爆／盾兵／狙擊
//  ・這條時間線沒有白色長刃：主角只握著一把黑色大劍，穿互助團的軍裝
// =====================================================================
const IFW = { on: false, wave: 0, ph: 'off', kills: 0, qn: 0, qok: 0, streak: 0, ups: {}, q: null, cards: null, radio: null, radioT: 0, arty: null, gas: [], rocks: [], waves: [], endT: 0, used: new Set(), redo: [], res: null, bossN: 0, t: 0 };
META.ifw = META.ifw || { best: 0, merit: 0, runs: 0, qok: 0 };
{ const o = saveRead(); if (o && o.ifw) META.ifw = Object.assign(META.ifw, o.ifw); }
const _saveGameIF = saveGame;
saveGame = function () { _saveGameIF(); try { const o = saveRead() || {}; o.ifw = META.ifw; localStorage.setItem(SAVE_KEY, JSON.stringify(o)); } catch (e) {} };
ACH.push({ id: 'if10', icon: '🎖', name: '老兵', desc: 'IF 線撐過第 10 波', tok: 50 }, { id: 'if25', icon: '🏵', name: '不倒的戰線', desc: 'IF 線撐過第 25 波', tok: 120 }, { id: 'ifq100', icon: '📻', name: '通訊兵', desc: 'IF 線累計答對 100 題', tok: 80 });

// ---------- 題目：從題庫抽，答錯的會在幾題後再出現 ----------
function ifPickQ() {
  for (let i = 0; i < IFW.redo.length; i++) if (IFW.redo[i].wait-- <= 0) return IFW.redo.splice(i, 1)[0].q;
  const all = []; QB.forEach((pool, s) => pool.forEach((q, k) => all.push([s, k, q])));
  let cand = all.filter(a => !IFW.used.has(a[0] + ':' + a[1])); if (!cand.length) { IFW.used.clear(); cand = all; }
  const [s, k, q] = cand[Math.floor(Math.random() * cand.length)]; IFW.used.add(s + ':' + k);
  return { s, q: q[0], ans: q[1], o: q.slice(1, 5).sort(() => Math.random() - .5), exp: q[5] || (typeof QEXP !== 'undefined' && QEXP[q[0]]) || '' };
}
function ifAnswer(Q, i) {
  const ok = Q.o[i] === Q.ans; IFW.qn++;
  if (ok) { IFW.qok++; IFW.streak++; META.ifw.qok++; if (META.ifw.qok >= 100) achUnlock('ifq100'); sfx('pick'); }
  else { IFW.streak = 0; sfx('hit'); IFW.redo.push({ q: Q, wait: 2 + Math.floor(Math.random() * 3) });
    WRONG.push({ s: SUBJ[Q.s] || '', q: Q.q, ans: Q.ans, mine: i >= 0 ? Q.o[i] : '（時間到）', w: Q.o.filter(x => x !== Q.ans), e: Q.exp || '' }); }
  return ok;
}

// ---------- 強化 ----------
const IF_UP = [
  { id: 'atk', n: '鋒利刀刃', d: r => '攻擊力 +' + (r ? 30 : 18) + '%', f: r => { P.atk = Math.round(P.atk * (r ? 1.3 : 1.18)); } },
  { id: 'hp', n: '強韌體魄', d: r => '最大生命 +' + (r ? 40 : 25) + '，並回復同等生命', f: r => { const v = r ? 40 : 25; P.mhp += v; P.hp = Math.min(P.mhp, P.hp + v); } },
  { id: 'heal', n: '戰地急救', d: r => '回復 ' + (r ? 100 : 50) + '% 生命', f: r => { P.hp = Math.min(P.mhp, P.hp + P.mhp * (r ? 1 : .5)); } },
  { id: 'en', n: '鳳凰之息', d: r => '火鳳凰能量上限 +' + (r ? 35 : 20) + '，並補滿', f: r => { P.men += r ? 35 : 20; P.en = P.men; } },
  { id: 'vamp', n: '嗜血', d: r => '每擊殺一隻敵人，回復 ' + (r ? 6 : 3) + ' 生命', f: r => { IFW.ups.vamp = (IFW.ups.vamp || 0) + (r ? 6 : 3); } },
  { id: 'crit', n: '要害打擊', d: r => (r ? 22 : 12) + '% 機率造成雙倍傷害', f: r => { IFW.ups.crit = Math.min(.6, (IFW.ups.crit || 0) + (r ? .22 : .12)); } },
  { id: 'wave', n: '震盪劍氣', d: r => '三連擊的最後一擊放出劍氣' + (r ? '（傷害加倍）' : ''), f: r => { IFW.ups.wave = (IFW.ups.wave || 0) + (r ? 2 : 1); } },
  { id: 'dodge', n: '疾風步', d: r => '閃避冷卻 -' + (r ? 35 : 20) + '%', f: r => { IFW.ups.dodge = Math.min(.6, (IFW.ups.dodge || 0) + (r ? .35 : .2)); } },
  { id: 'dr', n: '鐵壁', d: r => '受到的傷害 -' + (r ? 20 : 12) + '%', f: r => { IFW.ups.dr = Math.min(.6, (IFW.ups.dr || 0) + (r ? .2 : .12)); } },
  { id: 'shield', n: '防彈背心', d: r => '護盾上限 +' + (r ? 35 : 20) + '，並補滿', f: r => { P.dmax += r ? 35 : 20; P.def = P.dmax; } },
  { id: 'supply', n: '補給專家', d: r => '之後每次補給額外回復 ' + (r ? 30 : 15) + ' 生命', f: r => { IFW.ups.supply = (IFW.ups.supply || 0) + (r ? 30 : 15); } },
  { id: 'arty', n: '砲兵聯絡官', d: r => '無線電砲擊傷害 +' + (r ? 80 : 40) + '%', f: r => { IFW.ups.arty = (IFW.ups.arty || 0) + (r ? .8 : .4); } },
];
function ifCards(rareChance) {
  const pool = IF_UP.slice().sort(() => Math.random() - .5).slice(0, 3);
  return pool.map(u => ({ u, r: Math.random() < rareChance }));
}
function ifApply(c) { c.u.f(c.r); IFW.ups[c.u.id + '_n'] = (IFW.ups[c.u.id + '_n'] || 0) + 1; pops.push({ x: P.x, y: P.y - 30, t: 0, s: (c.r ? '★' : '') + c.u.n, c: c.r ? '#ffd24a' : '#9fffb0' }); sfx('pick'); burst(P.x, P.y - 12, 30, c.r ? ['#ffd24a', '#ffffff'] : ['#9fffb0', '#ffffff'], 70); }

// ---------- 敵人 ----------
const _mkEnIF = mkEn;
mkEn = function (tp, d) {
  const e = _mkEnIF(tp, d);
  if (tp === 'zs') Object.assign(e, { hp: 170, mhp: 170, w: 12, h: 18, v: 17 });
  else if (tp === 'zd') Object.assign(e, { hp: 55, mhp: 55, w: 14, h: 8, v: 62, lunge: 0, lcd: 1.5 });
  else if (tp === 'zg') Object.assign(e, { hp: 95, mhp: 95, w: 11, h: 15, v: 19, gcd: 2 + Math.random() * 2 });
  else if (tp === 'zm') Object.assign(e, { hp: 30, mhp: 30, w: 8, h: 4, v: 30, fuse: 0 });
  else if (tp === 'zb') Object.assign(e, { hp: 1100, mhp: 1100, w: 28, h: 34, v: 15, arm: 380, armMax: 380, ai: 'walk', aT: 2, y: GY });
  return e;
};
function ifSpawnWave(n) {
  const boss = n % 5 === 0, list = [];
  const cnt = Math.min(20, 4 + Math.floor(n * 1.3));
  const types = ['zs', 'zd', 'zd', 'zg', 'zm'].concat(n >= 4 ? ['zs', 'zg'] : []).concat(n >= 6 ? ['k', 'sh', 'sn'] : []).concat(n >= 10 ? ['b'] : []);
  for (let i = 0; i < (boss ? Math.floor(cnt / 2) : cnt); i++) list.push(types[Math.floor(Math.random() * types.length)]);
  if (boss) { list.push('zb'); IFW.bossN++; }
  En = []; const k = 1 + .09 * (n - 1);
  list.forEach((tp, i) => { const e = mkEn(tp, .4 + i * (boss ? .35 : .45)); e.x = i % 2 ? 272 : 16; if (tp === 'zb') { e.x = 250; e.st = 1.2; const bk = 1 + .45 * (IFW.bossN - 1); e.hp = e.mhp = Math.round(e.mhp * bk * k); e.arm = e.armMax = Math.round(e.armMax * bk); } else { e.hp = e.mhp = Math.round(e.mhp * k); } En.push(e); });
}
function ifEnemyAI(e, dt) {
  const dx = P.x - e.x, ad = Math.abs(dx);
  if (e.tp === 'zs') { e.dt = 9; e.d = Math.sign(dx) || 1; e.v = ad < 12 ? 0 : 17; }
  else if (e.tp === 'zd') { e.dt = 9; e.d = Math.sign(dx) || 1; e.lcd -= dt;
    if (e.lunge > 0) { e.lunge -= dt; e.v = 150; } else { e.v = 58; if (e.lcd <= 0 && ad < 60) { e.lunge = .35; e.lcd = 1.8 + Math.random(); sfx('swing'); } } }
  else if (e.tp === 'zg') { e.dt = 9; e.d = Math.sign(dx) || 1; e.v = ad < 30 ? 0 : 19; e.gcd -= dt;
    if (e.gcd <= 0) { e.gcd = 3.5 + Math.random() * 2; IFW.gas.push({ x: e.x + e.d * 10, t: 4.5, r: 20 }); sfx('tele'); } }
  else if (e.tp === 'zm') { e.dt = 9; e.d = Math.sign(dx) || 1; e.v = e.fuse > 0 ? 0 : 30;
    if (!e.fuse && ad < 14) e.fuse = .35;
    if (e.fuse > 0) { e.fuse -= dt; if (e.fuse <= 0) { e.hp = 0; sh = Math.max(sh, 4); sfx('boom'); burst(e.x, GY - 4, 40, ['#ff6a1f', '#ffd24a', '#3a3028'], 90); if (ad < 24 && P.y > GY - 20 && P.inv <= 0) hitPlayer(18); } } }
  else if (e.tp === 'zb') ifBossAI(e, dt, dx, ad);
}
function ifBossAI(e, dt, dx, ad) {
  e.dt = 9; e.aT -= dt;
  if (e.ai === 'walk') { e.d = Math.sign(dx) || 1; e.v = ad < 30 ? 0 : 15;
    if (e.aT <= 0) { const r = Math.random(); e.ai = r < .38 ? 'slamW' : r < .7 ? 'chargeW' : 'throwW'; e.aT = e.ai === 'slamW' ? .8 : e.ai === 'chargeW' ? .6 : .7; e.v = 0; sfx('tele'); } }
  else if (e.ai === 'slamW') { e.v = 0; if (e.aT <= 0) { e.ai = 'walk'; e.aT = 2 + Math.random(); sh = 8; sfx('boom');
      for (const s of [-1, 1]) IFW.rocks.push({ k: 'wave', x: e.x + s * 14, d: s, t: 1.6 }); burst(e.x, GY - 2, 50, ['#8a7060', '#5a4a40', '#ffd24a'], 110); } }
  else if (e.ai === 'chargeW') { e.v = 0; e.d = Math.sign(dx) || 1; if (e.aT <= 0) { e.ai = 'charge'; e.aT = .8; sfx('swing3'); } }
  else if (e.ai === 'charge') { e.v = 165; if (Math.random() < .5) parts.push({ x: e.x - e.d * 12, y: GY - 2, vx: -e.d * 40, vy: -20, l: .4, m: .4, c: '#8a7060', s: 2, g: 60 });
    if (P.inv <= 0 && Math.abs(e.x - P.x) < 18 && P.y > GY - 30) hitPlayer(26);
    if (e.aT <= 0 || e.x <= 12 || e.x >= 276) { e.ai = 'walk'; e.aT = 1.8 + Math.random(); sh = Math.max(sh, 4); } }
  else if (e.ai === 'throwW') { e.v = 0; if (e.aT <= 0) { e.ai = 'walk'; e.aT = 2.2 + Math.random();
      for (let i = 0; i < 3; i++) { const tx = constrain(P.x + (i - 1) * 26 + (Math.random() - .5) * 10, 12, 276), T = .9 + i * .12; IFW.rocks.push({ k: 'rock', x0: e.x, y0: GY - 30, tx, T, t: 0 }); } sfx('swing'); } }
  if (e.arm > 0 && e.d) e.face = e.d;
}

// ---------- 開始 / 結束 ----------
function ifStart() {
  if (typeof hideHub3D === 'function') hideHub3D();
  aud(); reset(); HUBCH = 0; TEAR = .6; try { hubActiveInteract = null; } catch (e) {}
  Object.assign(IFW, { on: true, wave: 0, ph: 'intro', kills: 0, qn: 0, qok: 0, streak: 0, ups: {}, q: null, cards: null, radio: null, radioT: 0, arty: null, gas: [], rocks: [], waves: [], endT: 0, redo: [], res: null, bossN: 0 });
  IFW.used = new Set(); WRONG = []; META.ifw.runs++;
  P.hp = P.mhp; P.en = P.men; P.def = P.dmax;
  cutStart('ifIntro');
}
function ifWave() {
  IFW.wave++; IFW.ph = IFW.wave % 5 === 0 ? 'boss' : 'fight'; IFW.radioT = 0; IFW.radio = null; IFW.gas = []; IFW.rocks = [];
  MYS = true; FD = 1; M = null; st = 'nb'; nbT = 0; proj = []; Bl = []; P.y = GY; P.vy = 0; P.sw = -1; P.cast = -1; P.inv = .8;
  ifSpawnWave(IFW.wave);
  BN = IFW.ph === 'boss' ? '第 ' + IFW.wave + ' 波・重裝實驗體「鐵棺」' : '第 ' + IFW.wave + ' 波'; bannerT = 1.6; sfx('tele');
}
function ifSupply() {
  IFW.ph = 'supply'; IFW.q = ifPickQ(); IFW.q.t = 0; IFW.q.sel = -1; IFW.cards = null; IFW.radio = null;
  if (IFW.ups.supply) P.hp = Math.min(P.mhp, P.hp + IFW.ups.supply);
  if (IFW.wave >= 10) achUnlock('if10'); if (IFW.wave >= 25) achUnlock('if25');
  if (IFW.wave > META.ifw.best) META.ifw.best = IFW.wave;
}
function ifEnd() {
  const merit = IFW.kills + IFW.wave * 10 + IFW.qok * 5;
  META.ifw.merit += merit; const best = IFW.wave - 1 >= META.ifw.best;
  META.ifw.best = Math.max(META.ifw.best, IFW.wave - 1);
  IFW.res = { wave: IFW.wave, kills: IFW.kills, qn: IFW.qn, qok: IFW.qok, merit, best }; IFW.endT = 0; IFW.ph = 'result'; saveGame();
}
function ifReturn() {
  IFW.on = false; IFW.ph = 'off'; MYS = false; reset(); st = 'hub'; FD = 0; saveGame();
  try { hubActiveInteract = null; hubModalOpen = false; for (const k in hubKeys) hubKeys[k] = false; } catch (e) {}
  setTimeout(() => { try { hubInteractLock = performance.now() + 1600; showHub3D(); } catch (e) {} }, 400);
}
CUTS.ifIntro = { bg: 'trench', L: [
  { s: '如果——我早出生了幾年。' },
  { s: '實驗體戰爭，第三年。互幫互助團・第七小隊，駐守東側戰壕。' },
  { s: '那時候，我手上只有一把刀。那時候，他還不是「F-01」。', fx: () => { sfx('tele'); } },
  { w: '年輕的父親', s: '新來的？別發呆，把刀握緊。' },
  { w: '年輕的父親', s: '今天的目標只有一個——活下來。' },
  { w: HERO, s: '……是，前輩。' },
  { s: '鐵絲網外，第一波實驗體，正翻過彈坑爬過來。', fx: () => { sh = 5; sfx('boom'); } }],
  done: () => ifWave() };

// ---------- 接上原本的流程 ----------
const _openRelicIF = openRelic;
openRelic = function () { if (IFW.on) { if (IFW.ph === 'fight' || IFW.ph === 'boss') ifSupply(); return; } return _openRelicIF(); };
const _updEnemiesIF = updEnemies;
updEnemies = function (dt) {
  if (!IFW.on) return _updEnemiesIF(dt);
  for (const e of En) if (e.st <= 0 && ['zs', 'zd', 'zg', 'zm', 'zb'].includes(e.tp)) ifEnemyAI(e, dt);
  for (const e of En) if (e.st <= 0) {                                   // 爆擊（要害打擊）＋ 鐵棺裝甲
    if (e._ih !== undefined && e.hp < e._ih) {
      let dmg = e._ih - e.hp;
      if (e.tp === 'zb' && e.arm > 0) { const ab = dmg * .6; e.arm -= ab; e.hp += ab; dmg -= ab; if (e.arm <= 0) { pops.push({ x: e.x, y: e.y - 44, t: 0, s: '裝甲破碎！', c: '#ffd24a' }); burst(e.x, e.y - 18, 60, ['#9aa4b0', '#5a6470', '#ffffff'], 110); sh = 6; sfx('boom'); } }
      if (IFW.ups.crit && Math.random() < IFW.ups.crit && dmg > 0) { e.hp -= dmg; pops.push({ x: e.x, y: e.y - e.h - 12, t: 0, s: '爆擊 ' + Math.round(dmg * 2), c: '#ff5a5a' }); }
    }
  }
  const dying = En.filter(e => e.st <= 0 && e.hp <= 0).length;
  _updEnemiesIF(dt);
  if (dying) { IFW.kills += dying; if (IFW.ups.vamp) P.hp = Math.min(P.mhp, P.hp + IFW.ups.vamp * dying); }
  for (const e of En) e._ih = e.hp;
  ifHazards(dt);
};
function ifHazards(dt) {
  for (let i = IFW.gas.length - 1; i >= 0; i--) { const g = IFW.gas[i]; g.t -= dt; g.tick = (g.tick || 0) - dt;
    if (g.tick <= 0 && Math.abs(P.x - g.x) < g.r && P.y > GY - 22 && P.inv <= 0) { g.tick = .6; hitPlayer(6); }
    if (g.t <= 0) IFW.gas.splice(i, 1); }
  for (let i = IFW.rocks.length - 1; i >= 0; i--) { const r = IFW.rocks[i];
    if (r.k === 'wave') { r.x += r.d * 125 * dt; r.t -= dt; if (!r.hit && Math.abs(r.x - P.x) < 7 && P.y > GY - 9 && P.inv <= 0) { r.hit = true; hitPlayer(22); } if (r.t <= 0 || r.x < 4 || r.x > 284) IFW.rocks.splice(i, 1); }
    else { r.t += dt; if (r.t >= r.T) { IFW.rocks.splice(i, 1); burst(r.tx, GY - 3, 20, ['#8a7060', '#5a4a40'], 60); sh = Math.max(sh, 2); if (Math.abs(P.x - r.tx) < 12 && P.y > GY - 16 && P.inv <= 0) hitPlayer(16); } } }
  for (let i = IFW.waves.length - 1; i >= 0; i--) { const w = IFW.waves[i]; w.x += w.d * 230 * dt; w.t -= dt;
    for (const e of En) if (e.st <= 0 && !w.hit.has(e) && Math.abs(e.x - w.x) < e.w / 2 + 5) { w.hit.add(e); e.hp -= w.dm; e.f = .12; pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: '' + w.dm, c: '#9fe8ff' }); }
    if (w.t <= 0) IFW.waves.splice(i, 1); }
  if (IFW.ups.wave && P.cb === 2 && P.sw > .15 && !IFW.waveOn) { IFW.waveOn = true; IFW.waves.push({ x: P.x + P.face * 10, d: P.face, t: .7, dm: Math.round(P.atk * 1.4 * IFW.ups.wave), hit: new Set() }); sfx('swing3'); }
  if (P.sw < 0) IFW.waveOn = false;
  if (IFW.arty) { const A = IFW.arty; A.t += dt;
    while (A.n < A.shots.length && A.t > A.n * .18 + .5) { const x = A.shots[A.n++]; burst(x, GY - 6, 50, ['#ff6a1f', '#ffd24a', '#ffffff', '#3a3028'], 120); sh = Math.max(sh, 7); sfx('boom');
      for (const e of En) if (e.st <= 0 && Math.abs(e.x - x) < 34) { const d = Math.round(P.atk * 4.5 * (1 + (IFW.ups.arty || 0))); e.hp -= d; e.f = .15; pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: '砲擊 ' + d, c: '#ffb02e' }); } }
    if (A.n >= A.shots.length && A.t > A.shots.length * .18 + 1) IFW.arty = null; }
}
function ifRadioTick(dt) {
  if (IFW.ph !== 'fight' && IFW.ph !== 'boss' && IFW.ph !== 'church') return;
  if (IFW.radio) { const R0 = IFW.radio; R0.t += dt; if (R0.done) { R0.dt += dt; if (R0.dt > 1.1) IFW.radio = null; } else if (R0.t > R0.T) ifRadioAns(-1); return; }
  if (IFW.wave < 2 || !En.length) return;
  IFW.radioT += dt; if (IFW.radioT > (IFW.ph === 'church' ? 20 : 28) + Math.random() * 6) { IFW.radioT = 0; const q = ifPickQ(); IFW.radio = Object.assign(q, { t: 0, T: 9 + Math.floor(q.q.length / 30), done: false, dt: 0, sel: -1 }); sfx('tele'); }
}
function ifRadioAns(i) {
  const R0 = IFW.radio; if (!R0 || R0.done) return; R0.done = true; R0.sel = i; R0.ok = ifAnswer(R0, i);
  if (R0.ok) { const xs = En.filter(e => e.st <= 0).map(e => e.x).slice(0, 6); while (xs.length < 4) xs.push(30 + Math.random() * 230); IFW.arty = { t: 0, n: 0, shots: xs }; pops.push({ x: P.x, y: P.y - 34, t: 0, s: '砲擊支援！', c: '#ffb02e' }); }
  else { for (let k = 0; k < 3; k++) { const e = mkEn(['zs', 'zd', 'zg'][k], .3 + k * .3); e.x = k % 2 ? 272 : 16; e.hp = e.mhp = Math.round(e.mhp * (1 + .09 * (IFW.wave - 1))); En.push(e); } pops.push({ x: P.x, y: P.y - 34, t: 0, s: '敵軍增援！', c: '#ff5a5a' }); }
}
const _hitPlayerIF = hitPlayer;
hitPlayer = function (d) { if (IFW.on && (P.pr || 0) <= 0) d = d * (1 + .045 * Math.max(0, IFW.wave - 1)) * (1 - (IFW.ups.dr || 0)); return _hitPlayerIF(d); };
const _dodgeIF = dodge;
dodge = function () { const r = _dodgeIF(); if (IFW.on && IFW.ups.dodge && P.dcd > 0) P.dcd *= (1 - IFW.ups.dodge); return r; };
const _fileWantIF = fileWant;
fileWant = function () {
  if (!IFW.on) return _fileWantIF();
  if (st === 'cut') return 'asylum';
  if (IFW.ph === 'result' || st === 'lose') return 'sakura';
  if (IFW.ph === 'supply') return 'train';
  return IFW.ph === 'boss' ? 'emperor' : 'raw';
};
// 這條時間線：只有黑色大劍、互助團軍裝
const _wSwordIF = wSword, _kSwordIF = kSword;
wSword = function (hx, hy, a) { if (!IFW.on) return _wSwordIF(hx, hy, a); IFW.dk = true; _kSwordIF(hx, hy, a); IFW.dk = false; };
kSword = function (hx, hy, a) { if (IFW.on && !IFW.dk) return; return _kSwordIF(hx, hy, a); };
if (typeof getHubSkin2D === 'function') { const _ghs = getHubSkin2D; getHubSkin2D = function () { if (IFW.on) return { id: 'if_soldier', ct: '#4a5636', cs: '#2e3822', ch: '#6a7a4c', sc: '#8a2a2a', sch: '#b84a3a', blade: '#c8c8d0' }; return _ghs(); }; }

// ---------- 敵人外觀 ----------
const _enDraw1IF = enDraw1;
enDraw1 = function (e) {
  if (!['zs', 'zd', 'zg', 'zm', 'zb'].includes(e.tp)) return _enDraw1IF(e);
  const x = Math.floor(e.x), y = Math.floor(e.y), f = e.f > 0, W2 = c => f ? '#ffffff' : c, a = drawingContext, d = e.d || 1, bob = Math.round(Math.sin(e.ph) * .6);
  if (e.tp === 'zs') {                                                   // 縫合兵：灰綠皮膚、粗縫線、一隻腫大的手臂
    R(null, x - 4, y - 15 + bob, 8, 13, W2('#5a6a4a')); R(null, x - 3, y - 20 + bob, 7, 6, W2('#6a7a58')); R(null, x - 1 + d, y - 18 + bob, 2, 1, '#ff3a3a');
    for (let k = 0; k < 4; k++) R(null, x - 3 + k * 2, y - 10 + bob, 1, 1, '#2a2018'); R(null, x - 3, y - 11 + bob, 7, 1, '#2a2018');
    R(null, x + d * 4 - (d < 0 ? 4 : 0), y - 14 + bob, 4, 11, W2('#7a6a5a')); R(null, x - d * 5 - (d > 0 ? 2 : 0), y - 13 + bob, 2, 8, W2('#5a6a4a'));
    R(null, x - 3, y - 2, 2, 2, '#2a2a20'); R(null, x + 1, y - 2, 2, 2, '#2a2a20');
  } else if (e.tp === 'zd') {                                            // 軍犬實驗體：金屬口罩、紅眼
    const run = Math.floor(e.ph * 1.5) % 2, ly = e.lunge > 0 ? -3 : 0;
    R(null, x - 7, y - 7 + ly, 12, 5, W2('#4a3a2a')); R(null, x + d * 5 - (d < 0 ? 5 : 0), y - 9 + ly, 5, 5, W2('#5a4a38')); R(null, x + d * 8 - (d < 0 ? 3 : 0), y - 7 + ly, 3, 2, '#8a9aa0');
    R(null, x + d * 6, y - 8 + ly, 1, 1, '#ff3a3a'); R(null, x - d * 7 - (d > 0 ? 3 : 0), y - 8 + ly, 3, 1, W2('#4a3a2a'));
    R(null, x - 6, y - 2 + ly, 2, 2 + run, '#2a2018'); R(null, x + 3, y - 2 + ly, 2, 3 - run, '#2a2018');
  } else if (e.tp === 'zg') {                                            // 毒氣兵：防毒面具、背著毒氣罐
    R(null, x - 4, y - 13, 8, 11, W2('#4a4a3a')); R(null, x - 3, y - 18, 7, 6, W2('#3a3a30')); R(null, x - 1 + d, y - 16, 2, 2, '#9fff6a'); R(null, x + d * 2, y - 13, 2, 3, '#2a2a20');
    R(null, x - d * 5 - (d > 0 ? 3 : 0), y - 15, 3, 9, W2('#6a8a3a')); R(null, x - d * 5 - (d > 0 ? 3 : 0), y - 15, 3, 1, '#9fff6a');
    R(null, x - 3, y - 2, 2, 2, '#1a1a14'); R(null, x + 1, y - 2, 2, 2, '#1a1a14');
  } else if (e.tp === 'zm') {                                            // 自走地雷：離得遠時半隱形
    const vis = Math.abs(P.x - e.x) < 60 ? 1 : .3; a.globalAlpha = vis;
    R(null, x - 4, y - 3, 8, 3, W2('#3a3a2a')); R(null, x - 2, y - 4, 4, 1, '#5a5a48'); R(null, x - 1, y - 5, 2, 1, (e.fuse > 0 || Math.sin(e.ph * 2) > .3) ? '#ff3a3a' : '#5a2020');
    R(null, x - 5, y - 1, 1, 1, '#1a1a14'); R(null, x + 4, y - 1, 1, 1, '#1a1a14'); a.globalAlpha = 1;
  } else {                                                               // 鐵棺：穿著鐵板的巨型實驗體
    const wind = e.ai && e.ai.endsWith('W'), sx = wind ? Math.sin(e.ph * 6) : 0;
    R(null, x - 12 + sx, y - 30, 24, 28, W2('#4a3a3a')); R(null, x - 9 + sx, y - 38, 18, 9, W2('#5a4848')); R(null, x - 4 + d * 3 + sx, y - 35, 3, 2, '#ff3a3a'); R(null, x + 1 + d * 3 + sx, y - 35, 3, 2, '#ff3a3a');
    R(null, x - 16 + sx, y - 28, 5, 20, W2('#5a4848')); R(null, x + 11 + sx, y - 28, 5, 20, W2('#5a4848'));
    if (e.ai === 'slamW') { R(null, x - 16, y - 46, 5, 16, W2('#5a4848')); R(null, x + 11, y - 46, 5, 16, W2('#5a4848')); }
    if (e.arm > 0) { const k = e.arm / e.armMax; R(null, x - 13 + sx, y - 29, 26, 10, W2(k > .5 ? '#8a949e' : '#6a7078')); R(null, x - 13 + sx, y - 29, 26, 1, '#cfd8e0'); R(null, x - 10 + sx, y - 38, 20, 3, W2('#8a949e'));
      for (let i = 0; i < 4; i++) R(null, x - 11 + i * 7 + sx, y - 26, 1, 1, '#3a3a40'); if (k < .5) { R(null, x - 4 + sx, y - 28, 1, 8, '#2a2028'); R(null, x + 5 + sx, y - 27, 1, 6, '#2a2028'); } }
    R(null, x - 10, y - 2, 7, 2, '#2a2020'); R(null, x + 3, y - 2, 7, 2, '#2a2020');
    if (wind) { a.globalAlpha = .3 + .3 * Math.sin(e.ph * 10); noFill(); stroke('#ff3a3a'); strokeWeight(1); ellipse(x, y - 18, 50, 50); noStroke(); a.globalAlpha = 1; }
  }
};
const _drawEnemiesIF = drawEnemies;
drawEnemies = function () {
  if (IFW.on) {                                                          // 毒霧、震波、落石、劍氣（畫在敵人底下）
    const a = drawingContext;
    for (const g of IFW.gas) { const k = Math.min(1, g.t / .8); for (let i = 0; i < 5; i++) { a.globalAlpha = .18 * k; fill(i % 2 ? '#7aaa3a' : '#9fcf5a'); ellipse(g.x + Math.sin(t * 2 + i) * 6 + (i - 2) * 6, GY - 6 - (i % 2) * 4, 22, 12); } }
    a.globalAlpha = 1;
    for (const r of IFW.rocks) {
      if (r.k === 'wave') { R(null, r.x - 4, GY - 6, 8, 6, '#8a7060'); R(null, r.x - 2, GY - 9, 4, 3, '#a89080'); a.globalAlpha = .4; R(null, r.x - r.d * 10, GY - 3, 10, 3, '#5a4a40'); a.globalAlpha = 1; }
      else { const u = r.t / r.T, x = r.x0 + (r.tx - r.x0) * u, y = r.y0 + (GY - 3 - r.y0) * u - Math.sin(u * Math.PI) * 50; R(null, x - 3, y - 3, 6, 6, '#6a5a50'); R(null, x - 2, y - 3, 3, 1, '#9a8a80');
        a.globalAlpha = .35 + .3 * u; noFill(); stroke('#ff3a3a'); strokeWeight(1); ellipse(r.tx, GY, 22, 5); noStroke(); a.globalAlpha = 1; } }
    for (const w of IFW.waves) { a.globalAlpha = Math.min(1, w.t / .3) * .8; fill('#9fe8ff'); triangle(w.x, GY - 22, w.x, GY - 2, w.x + w.d * 10, GY - 12); R(null, w.x - w.d * 12, GY - 12, 12, 1, '#ffffff'); a.globalAlpha = 1; }
    for (const e of En) if (e.tp === 'zb' && e.st <= 0) { const k = e.hp / e.mhp, ka = e.arm > 0 ? e.arm / e.armMax : 0; R(null, e.x - 18, e.y - 50, 36, 3, '#2a1018'); R(null, e.x - 18, e.y - 50, 36 * k, 3, '#ff3a4a'); if (ka > 0) { R(null, e.x - 18, e.y - 46, 36 * ka, 2, '#9aa4b0'); } }
  }
  return _drawEnemiesIF();
};

// ---------- 戰壕場景 ----------
let IFBG = null;
function ifBgStatic() {
  if (IFBG) return IFBG;
  IFBG = mkG(W, H, g => {
    for (let y = 0; y < H; y++) { const m = y / H; R(g, 0, y, W, 1, `rgb(${40 + m * 80 | 0},${22 + m * 30 | 0},${24 + m * 14 | 0})`); }
    for (let x = 0; x < W; x++) { const h = pk(x + 40, 70) * .6 + pk(x + 9, 23) * .4, tp = Math.floor(70 - h * 26); R(g, x, tp, 1, 90 - tp, '#2a1c20'); }   // 遠方山稜
    for (const [x, w, h, br] of [[14, 22, 34, 1], [44, 16, 22, 0], [70, 26, 44, 1], [104, 14, 18, 0], [176, 30, 38, 1], [214, 18, 26, 1], [244, 26, 48, 0], [272, 18, 20, 1]]) {   // 廢墟城市剪影
      R(g, x, 80 - h, w, h, '#1c1216'); for (let k = 0; k < 4; k++) R(g, x + 3 + (k % 2) * (w - 8), 84 - h + Math.floor(k / 2) * 9, 3, 3, '#2a1c20');
      if (br) { R(g, x + w - 6, 80 - h - 4, 6, 4, '#1c1216'); R(g, x + w - 3, 80 - h - 7, 2, 3, '#1c1216'); } }
    R(g, 0, 80, W, 16, '#33241e'); for (let x = 0; x < W; x += 3) R(g, x, 80 + (hs(x) * 3 | 0), 3, 1, '#4a3628');               // 無人區
    for (const [cx, rw] of [[40, 18], [150, 24], [236, 16]]) { fill('#22160f'); g.fill('#22160f'); g.ellipse(cx, 88, rw * 2, 6); g.fill('#3a2a1e'); g.ellipse(cx, 87, rw * 2 - 4, 3); }   // 彈坑
    g.fill('#160e0c'); g.rect(186, 76, 30, 8); g.rect(192, 70, 16, 6); g.rect(206, 72, 18, 2);                                       // 擊毀的戰車
    for (let x = 0; x < W; x += 16) { R(g, x, 84, 1, 8, '#3a2a20'); for (let k = 0; k < 16; k += 2) R(g, x + k, 86 + ((k / 2) % 2), 1, 1, '#6a5a50'); }   // 鐵絲網
    R(g, 0, 89, W, 19, '#241a12');                                                                                                  // 戰壕後壁
    for (let row = 0; row < 3; row++) for (let x = -(row % 2) * 7; x < W; x += 14) { const c0 = ['#4e4330', '#574a34', '#463c2a'][(x / 14 + row) & 1 ? 1 : (row === 1 ? 2 : 0)];
      R(g, x + 1, 90 + row * 5, 12, 5, c0); R(g, x + 1, 90 + row * 5, 12, 1, '#6e6248'); R(g, x + 1, 94 + row * 5, 12, 1, '#2a2218'); R(g, x + 6, 91 + row * 5, 1, 3, '#3a3224'); }   // 沙包牆（帶陰影與縫線）
    for (let x = 6; x < W; x += 46) { R(g, x, 86, 3, 20, '#3a2a1a'); R(g, x, 86, 3, 1, '#5a4228'); }                                 // 木樁
    R(g, 0, 105, W, 3, '#1a120c');
    R(g, 0, GY, W, H - GY, '#22180f');
    for (let x = 0; x < W; x += 10) { R(g, x, GY, 9, 4, '#4a3824'); R(g, x, GY, 9, 1, '#6a5232'); R(g, x + 9, GY, 1, 4, '#1a120c'); }   // 木棧道
    for (let y = GY + 6; y < H; y += 7) for (let x = ((y / 7) & 1) * 9; x < W; x += 18) R(g, x + hs(x + y) * 4, y, 8 + hs(y + x * 2) * 6, 1, '#2e2216');   // 泥地紋理
    for (const [x, y, w] of [[50, 132, 22], [176, 146, 30], [250, 124, 16]]) { g.fill('#1a1820'); g.ellipse(x, y, w, 4); g.fill('#3a3a4a'); g.ellipse(x - 2, y - .5, w * .6, 1.5); }   // 泥水坑
    for (let i = 0; i < 14; i++) { const x = hs(i * 5.3) * W, y = GY + 8 + hs(i * 2.9) * 40; R(g, x, y, 3, 1, '#b8903a'); R(g, x, y, 1, 1, '#e0c070'); }   // 彈殼
    g.fill('#3a4030'); g.ellipse(120, 140, 12, 6); R(g, 114, 140, 12, 1, '#2a3022');                                               // 掉落的頭盔
  });
  return IFBG;
}
function ifBgDraw(rdt) {
  image(ifBgStatic(), 0, 0, W, H);
  const a = drawingContext;
  for (const [x, w] of [[30, 30], [120, 24], [210, 36]]) { const fl = .5 + .3 * Math.sin(t * 7 + x) + .2 * Math.sin(t * 13 + x); lightBloom(x, 74, w, .35 * fl, '255,140,60', '255,60,20'); }   // 遠方火光
  a.save(); a.globalCompositeOperation = 'lighter';
  for (const [x0, sp, ph] of [[50, .5, 0], [230, .4, 2]]) { const an = -Math.PI / 2 + Math.sin(t * sp + ph) * .6; a.globalAlpha = .08; fill('#fff2c8'); triangle(x0, 80, x0 + Math.cos(an - .06) * 160, 80 + Math.sin(an - .06) * 160, x0 + Math.cos(an + .06) * 160, 80 + Math.sin(an + .06) * 160); }   // 探照燈
  a.restore(); a.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const u = (t * .05 + i / 6) % 1, x = 30 + i * 46 + Math.sin(t * .3 + i) * 8; a.globalAlpha = (1 - u) * .25; fill('#1a1214'); ellipse(x, 78 - u * 70, 16 + u * 40, 12 + u * 26); }   // 煙柱
  a.globalAlpha = 1;
  if (Math.sin(t * 1.3) > .985 || Math.sin(t * .7 + 2) > .99) { const fx = 40 + (Math.floor(t) * 97) % 210, fy = 14 + (Math.floor(t) * 31) % 30; burst(fx, fy, 10, ['#ffd24a', '#ff9a1f', '#ffffff'], 30); }   // 高空炸開的防空砲火
  for (let i = 0; i < 20; i++) { const x = (hs(i) * W + t * 6) % W, y = (hs(i * 2) * H + t * (10 + hs(i * 3) * 10)) % H; a.globalAlpha = .45; R(null, x, y, 1, 1, i % 3 ? '#8a7a70' : '#ff9a5a'); }   // 灰燼
  a.globalAlpha = 1;
}
function ifFgDraw() {
  const a = drawingContext;
  for (const x of [-10, 250]) { for (let row = 0; row < 2; row++) for (let k = 0; k < 3; k++) { R(null, x + k * 14 + row * 7, 148 + row * 7, 14, 7, '#2a2216'); R(null, x + k * 14 + row * 7, 148 + row * 7, 14, 1, '#4a3a26'); } }
  stroke('#1a1410'); strokeWeight(1); for (let x = 60; x < 230; x += 18) { line(x, 158, x + 9, 154); line(x + 9, 154, x + 18, 158); } noStroke();
  lightVignette(.45);
}
const _drawMysticIF = drawMystic;
drawMystic = function (rdt) { if (IFW.on) return ifBgDraw(rdt); return _drawMysticIF(rdt); };
const _arenaFGIF = arenaFG;
arenaFG = function () { if (IFW.on) return ifFgDraw(); return _arenaFGIF(); };
const _cutBGIF = cutBG;
cutBG = function (bg, L, T, rdt) { if (bg === 'trench') { ifBgDraw(rdt); return; } return _cutBGIF(bg, L, T, rdt); };

// ---------- 介面：補給答題、強化卡、無線電、結算 ----------
function ifOptRects(n, x0, y0, w, h, cols, gap) { const r = []; for (let i = 0; i < n; i++) r.push([x0 + (i % cols) * (w + gap), y0 + Math.floor(i / cols) * (h + gap), w, h]); return r; }
function ifUI(dt) {
  const c = drawingContext;
  if (IFW.ph !== 'off' && IFW.ph !== 'intro' && st !== 'cut') {         // 左上：波數、連對、強化數
    fill(20, 16, 12, 200); rect(560, 52, 196, 44, 6); tx('IF・實驗體戰爭', 572, 64, 12, '#c8b890', LEFT);
    tx('第 ' + Math.max(1, IFW.wave) + ' 波　答對 ' + IFW.qok + '/' + IFW.qn + (IFW.streak >= 2 ? '　連對 ' + IFW.streak : ''), 572, 84, 13, '#ffffff', LEFT);
  }
  if (IFW.ph === 'supply' && st === 'nb' && IFW.q && !IFW.cards) {
    const Q = IFW.q; Q.t += dt; const k = Math.min(1, Q.t / .3);
    c.globalAlpha = .55 * k; fill(0); rect(0, 0, 768, 432); c.globalAlpha = k;
    fill(28, 24, 16, 240); rect(114, 62, 540, 300, 10); fill('#c9a030'); rect(114, 62, 540, 4, 10);
    tx('補給站・第 ' + IFW.wave + ' 波守住了', 384, 86, 15, '#e8d8a0'); tx((SUBJ[Q.s] || '') + '　答對可以自選強化' + (IFW.streak >= 2 ? '（連對中：稀有強化機率提升）' : ''), 384, 106, 11, '#b8a878');
    txw(Q.q, 384, 166, 488, 18, '#ffffff', 3, 70);
    ifOptRects(4, 140, 214, 238, 50, 2, 12).forEach(([x, y, w, h], i) => {
      const chosen = Q.sel === i, right = Q.sel >= 0 && Q.o[i] === Q.ans;
      fill(chosen ? (right ? '#2a6a3a' : '#7a2a2a') : right && Q.sel >= 0 ? '#2a5a3a' : '#3a3424'); rect(x, y, w, h, 6);
      tx((i + 1) + '', x + 18, y + h / 2, 16, '#c9a030'); txw(Q.o[i], x + 36 + (w - 46) / 2, y + h / 2, w - 46, 14, '#ffffff', 2, 40); });
    if (Q.sel >= 0) { tx(Q.o[Q.sel] === Q.ans ? '答對了！' : '答錯了——正解：' + Q.ans, 384, 342, 14, Q.o[Q.sel] === Q.ans ? '#7affb0' : '#ff9a9a'); Q.after = (Q.after || 0) + dt;
      if (Q.after > (Q.o[Q.sel] === Q.ans ? .7 : 1.8)) { const ok = Q.o[Q.sel] === Q.ans; if (ok) IFW.cards = ifCards(Math.min(.7, .1 + IFW.streak * .12)); else { const cd = ifCards(0)[0]; ifApply(cd); IFW.q = null; IFW.after = 0; } } }
    else tx('按 1～4 或用滑鼠點選答案', 384, 342, 12, '#a89868');
    c.globalAlpha = 1;
  }
  if (IFW.ph === 'supply' && IFW.cards) {
    c.globalAlpha = .55; fill(0); rect(0, 0, 768, 432); c.globalAlpha = 1;
    tx('選擇一項強化', 384, 92, 20, '#ffd24a');
    ifOptRects(3, 99, 130, 180, 190, 3, 15).forEach(([x, y, w, h], i) => { const cd = IFW.cards[i]; if (!cd || !cd.u) return;
      fill(cd.r ? '#3a2c10' : '#22281c'); rect(x, y, w, h, 8); fill(cd.r ? '#ffd24a' : '#7aaa5a'); rect(x, y, w, 4, 8);
      tx((i + 1) + '', x + 18, y + 24, 16, cd.r ? '#ffd24a' : '#9fcf7a'); tx((cd.r ? '★ 稀有　' : '') + cd.u.n, x + w / 2, y + 56, 17, '#ffffff');
      txw(cd.u.d(cd.r), x + w / 2, y + 120, w - 28, 13, '#d8d0b8', 4, 80); });
    tx('按 1～3 或用滑鼠點選', 384, 346, 12, '#a89868');
  }
  if (IFW.ph === 'supply' && !IFW.q && !IFW.cards) { IFW.after = (IFW.after || 0) + dt; if (IFW.after > 1.2) { IFW.after = 0; ifWave(); } }
  if (IFW.radio) {                                                         // 戰地無線電
    const R0 = IFW.radio, k = Math.min(1, R0.t / .25); c.globalAlpha = k * (R0.done ? Math.max(0, 1 - R0.dt / 1.1) : 1);
    fill(12, 26, 18, 230); rect(134, 50, 500, 104, 8); stroke('#5aff9a'); noFill(); rect(134, 50, 500, 104, 8); noStroke();
    fill(90, 255, 154, 30); for (let yy = 52; yy < 152; yy += 3) rect(136, yy, 496, 1);
    tx('📻 戰地無線電：「確認座標——答對就砲擊支援！」', 148, 64, 12, '#7affb0', LEFT);
    fill('#2a4a32'); rect(148, 74, 472, 3); fill(R0.done ? '#5a6a5a' : '#ffd24a'); rect(148, 74, 472 * Math.max(0, 1 - R0.t / R0.T), 3);
    txw(R0.q, 384, 98, 472, 13, '#ffffff', 2, 32);
    ifOptRects(4, 148, 120, 112, 26, 4, 8).forEach(([x, y, w, h], i) => { const right = R0.done && R0.o[i] === R0.ans, chosen = R0.sel === i;
      fill(right ? '#2a6a3a' : chosen ? '#7a2a2a' : '#203a28'); rect(x, y, w, h, 4); tx((i + 1) + ' ', x + 10, y + 13, 11, '#ffd24a'); txw(R0.o[i], x + 20 + (w - 24) / 2, y + h / 2, w - 24, 11, '#ffffff', 2, 24); });
    c.globalAlpha = 1;
  }
  if (IFW.on && st === 'lose' && IFW.ph !== 'result') ifEnd();
  if (IFW.ph === 'result' && IFW.res) {
    IFW.endT += dt; const T = IFW.endT, D = IFW.res, k = Math.min(1, T / .5);
    c.globalAlpha = .85 * k; fill(4, 2, 6); rect(0, 0, 768, 432); c.globalAlpha = k;
    tx('戰線失守', 384, 96, 30, '#ff8a7a'); tx('你在第 ' + D.wave + ' 波倒下了。', 384, 132, 15, '#e8d8c8');
    const rows = [['守住的波數', (D.wave - 1) + ' 波' + (D.best ? '（新紀錄）' : '')], ['擊殺', D.kills + ' 隻'], ['答題', D.qok + ' / ' + D.qn + (D.qn ? '（' + Math.round(D.qok / D.qn * 100) + '%）' : '')], ['獲得軍功', '+' + D.merit + '（累計 ' + META.ifw.merit + '）'], ['歷史最佳', META.ifw.best + ' 波']];
    rows.forEach(([a0, b0], i) => { if (T > .5 + i * .15) { tx(a0, 250, 176 + i * 30, 15, '#c8b8a8', LEFT); tx(b0, 520, 176 + i * 30, 15, '#ffffff', RIGHT); } });
    if (T > 1.4) { c.globalAlpha = .6 + .4 * Math.sin(T * 4); tx('按任意鍵回到臥室' + (WRONG.length ? '（答錯的題目已記入錯題筆記）' : ''), 384, 352, 12, '#cfc8b8'); }
    c.globalAlpha = 1;
  }
}
function ifKey(code) {
  const n = code >= 49 && code <= 52 ? code - 49 : code >= 97 && code <= 100 ? code - 97 : -1;
  if (IFW.ph === 'result') { if (IFW.endT > 1.4) ifReturn(); return true; }
  if (IFW.ph === 'supply' && IFW.cards) { if (n >= 0 && n < 3) { ifApply(IFW.cards[n]); IFW.cards = null; IFW.q = null; IFW.after = 0; } return true; }
  if (IFW.ph === 'supply' && IFW.q) { if (n >= 0 && IFW.q.sel < 0) { IFW.q.sel = n; ifAnswer(IFW.q, n); } return true; }
  if (IFW.radio && !IFW.radio.done && n >= 0) { ifRadioAns(n); return true; }
  return false;
}
function ifClick(mx, my) {
  const hit = (rs) => rs.findIndex(([x, y, w, h]) => mx >= x && mx <= x + w && my >= y && my <= y + h);
  if (IFW.ph === 'result') return ifKey(0);
  if (IFW.ph === 'supply' && IFW.cards) { const i = hit(ifOptRects(3, 99, 130, 180, 190, 3, 15)); if (i >= 0) ifKey(49 + i); return true; }
  if (IFW.ph === 'supply' && IFW.q) { const i = hit(ifOptRects(4, 140, 214, 238, 50, 2, 12)); if (i >= 0) ifKey(49 + i); return true; }
  if (IFW.radio && !IFW.radio.done) { const i = hit(ifOptRects(4, 148, 120, 112, 26, 4, 8)); if (i >= 0) { ifKey(49 + i); return true; } }
  return false;
}
const _keyPressedIF = keyPressed;
keyPressed = function () { if (IFW.on && !SET.open && st !== 'cut' && ifKey(keyCode)) return false; return _keyPressedIF(); };
const _mousePressedIF = mousePressed;
mousePressed = function () { if (IFW.on && !SET.open && st !== 'cut' && ifClick(mouseX * 768 / width, mouseY * 432 / height)) return false; return _mousePressedIF(); };
const _hubFinishIF = hubFinish;
hubFinish = function (won) { if (IFW.on) { if (IFW.ph !== 'result') ifEnd(); return true; } return _hubFinishIF(won); };
const _drawIF = draw;
draw = function () {
  const nw = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(), dt = Math.min(.1, Math.max(0, (nw - (IFW.last || nw)) / 1000)); IFW.last = nw;
  if (IFW.on && IFW.ph === 'supply' && st === 'nb') En.length = 0;
  _drawIF();
  if (!IFW.on || SET.open) return;
  try { if (st === 'nb') ifRadioTick(dt); push(); if (typeof resetMatrix === 'function') resetMatrix(); scale(width / 768, height / 432); ifUI(dt); pop(); } catch (e) { if (!IFW.err) { IFW.err = 1; console.warn(e); } }
};


// =====================================================================
//  IF 線（第二期）：分數系統＋結局「燃燒的教堂」加分戰＋本機排行榜
//  第一次倒下 → 回互助團療傷 → 撞見前輩被博士帶走 → 教堂最終戰
//  博士殺不死：打他、格擋、答對無線電都會加分；在教堂倒下，這一場才徹底結束
//  分數：守住波數＋擊殺＋答題（連對加成）＋教堂戰（傷害、存活時間、格擋、無線電）
//  → 會答題的人和會操作的人，都有機會衝高分
// =====================================================================
META.ifw.board = META.ifw.board || [];
META.ifw.name = META.ifw.name || '玩家';
{ const o = saveRead(); if (o && o.ifw) { if (o.ifw.board) META.ifw.board = o.ifw.board; if (o.ifw.name) META.ifw.name = o.ifw.name; } }
const IFS = { wave: 0, kill: 0, quiz: 0, church: 0, ct: 0, cdmg: 0, parry: 0, total: () => Math.round(IFS.wave + IFS.kill + IFS.quiz + IFS.church) };
function ifScoreReset() { Object.assign(IFS, { wave: 0, kill: 0, quiz: 0, church: 0, ct: 0, cdmg: 0, parry: 0 }); }
function ifScorePop(v, c) { pops.push({ x: P.x, y: P.y - 40, t: 0, s: '+' + Math.round(v), c: c || '#ffd24a' }); }

const _ifStartC = ifStart;
ifStart = function () { ifScoreReset(); IFW.church = false; _ifStartC(); };
const _ifSupplyC = ifSupply;
ifSupply = function () { IFS.wave += 100 * IFW.wave; _ifSupplyC(); };
const _ifAnswerC = ifAnswer;
ifAnswer = function (Q, i) {
  const ok = _ifAnswerC(Q, i);
  if (ok) { const v = 150 + 30 * Math.min(10, IFW.streak - 1) + (Q === IFW.radio ? (IFW.ph === 'church' ? 300 : 200) : 0); IFS.quiz += v; ifScorePop(v, '#9fe8ff'); }
  return ok;
};
const _parrySuccessC = parrySuccess;
parrySuccess = function (src) { _parrySuccessC(src); if (IFW.on && IFW.ph === 'church') { IFS.church += 50; IFS.parry++; } };

// ---------- 博士（殺不死） ----------
const _mkEnC = mkEn;
mkEn = function (tp, d) { const e = _mkEnC(tp, d); if (tp === 'zdoc') Object.assign(e, { hp: 99999, mhp: 99999, w: 14, h: 30, v: 0, ai: 'idle', aT: 1.5, vis: 1, face: -1, pose: 0, y: GY }); return e; };
function docIfAI(e, dt) {
  const k = 1 + IFS.ct / 45, dx = P.x - e.x; e.dt = 9; e.v = 0; e.d = 0; e.face = Math.sign(dx) || 1; e.aT -= dt * k;
  if (e.ai === 'idle') { e.pose = 0; e.vis = Math.min(1, e.vis + dt * 3); e.x += (Math.abs(dx) < 60 ? -Math.sign(dx) : Math.abs(dx) > 120 ? Math.sign(dx) : 0) * 30 * dt; e.x = constrain(e.x, 20, 268);
    if (e.aT <= 0) { const r = Math.random(), sum = En.filter(m => m.tp !== 'zdoc').length; e.ai = r < .28 ? 'spread' : r < .5 ? 'rain' : r < .72 ? 'vanish' : r < .86 && sum < 4 ? 'summon' : 'wave'; e.aT = .55; e.n = 0;
      const L = { spread: '注射開始。', rain: '跪下吧。', vanish: '你看不見我。', summon: '出來吧，我的作品們。', wave: '一個也別想逃。' }; pops.push({ x: e.x, y: e.y - 44, t: 0, s: L[e.ai], c: '#ff8a9a' }); } }
  else if (e.ai === 'spread') { e.pose = 1; if (e.aT <= 0) { if (e.n < 3) { const n = 5 + Math.floor(k), aim = Math.atan2(P.y - 14 - (e.y - 18), dx);
        for (let i = 0; i < n; i++) { const a = aim + (i - (n - 1) / 2) * .17; IFW.db.push({ x: e.x, y: e.y - 18, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95 }); } sfx('swing'); e.n++; e.aT = .32; } else { e.ai = 'idle'; e.aT = 1.6; } } }
  else if (e.ai === 'rain') { e.pose = 2; if (e.aT <= 0) { for (let i = 0; i < 4 + Math.floor(k); i++) IFW.rn.push({ x: constrain(P.x + (Math.random() - .5) * 120, 12, 276), t: .95 }); sfx('tele'); e.ai = 'idle'; e.aT = 1.8; } }
  else if (e.ai === 'vanish') { if (e.n === 0) { e.vis -= dt * 4; if (e.vis <= 0) { e.vis = 0; e.x = constrain(P.x - (P.face || 1) * 30, 16, 272); e.n = 1; e.aT = .5; } }
    else if (e.n === 1) { e.vis = Math.min(1, e.vis + dt * 6); e.pose = 2; if (e.aT <= 0) { e.n = 2; e.aT = .25; sfx('swing3'); if (Math.abs(P.x - e.x) < 36 && P.y > GY - 24 && P.inv <= 0) hitPlayer(24); burst(e.x + e.face * 16, e.y - 14, 26, ['#ff3a4a', '#ffffff'], 80); } }
    else if (e.aT <= 0) { e.ai = 'idle'; e.aT = 1.4; } }
  else if (e.ai === 'summon') { e.pose = 4; if (e.aT <= 0) { for (let i = 0; i < 2; i++) { const m = mkEn(Math.random() < .5 ? 'zs' : 'zd', .5 + i * .3); m.x = i ? 272 : 16; m.hp = m.mhp = Math.round(m.mhp * (1 + IFS.ct / 60)); En.push(m); } sfx('tele'); e.ai = 'idle'; e.aT = 2; } }
  else if (e.ai === 'wave') { e.pose = 2; if (e.aT <= 0) { for (const s of [-1, 1]) IFW.rocks.push({ k: 'wave', x: e.x + s * 10, d: s, t: 1.8 }); sh = 6; sfx('boom'); e.ai = 'idle'; e.aT = 1.7; } }
}
const _ifEnemyAIC = ifEnemyAI;
ifEnemyAI = function (e, dt) { if (e.tp === 'zdoc') return docIfAI(e, dt); return _ifEnemyAIC(e, dt); };
const _updEnemiesC = updEnemies;
updEnemies = function (dt) {
  if (!IFW.on) return _updEnemiesC(dt);
  for (const e of En) if (e.st <= 0 && e.hp <= 0) IFS.kill += e.tp === 'zb' ? 500 : e.tp === 'b' ? 60 : e.tp === 'zdoc' ? 0 : 10;
  for (const e of En) if (e.tp === 'zdoc') {                             // 打博士：傷害直接換成分數
    let d = e.mhp - e.hp; if (d > 0) { if (IFW.ups.crit && Math.random() < IFW.ups.crit) { d *= 2; pops.push({ x: e.x, y: e.y - 40, t: 0, s: '爆擊', c: '#ff5a5a' }); } IFS.cdmg += d; IFS.church += (typeof ifDocScore === 'function' ? ifDocScore(d) : d); e.f = .1; }
    e.hp = e.mhp; e._ih = e.mhp;
  }
  _updEnemiesC(dt);
  if (IFW.ph === 'church') {
    IFS.ct += dt; IFS.church += 20 * dt;
    for (let i = IFW.db.length - 1; i >= 0; i--) { const b = IFW.db[i]; b.x += b.vx * dt; b.y += b.vy * dt;
      if (!b.ref && (P.pr || 0) > 0 && Math.abs(b.x - P.x) < 16 && Math.abs(b.y - (P.y - 14)) < 18) { const D = En.find(m => m.tp === 'zdoc'); const a = D ? Math.atan2(D.y - 18 - b.y, D.x - b.x) : Math.PI; b.ref = true; b.vx = Math.cos(a) * 160; b.vy = Math.sin(a) * 160; parrySuccess('bullet'); }
      if (b.ref) { const D = En.find(m => m.tp === 'zdoc'); if (D && Math.abs(D.x - b.x) < 10 && Math.abs(D.y - 16 - b.y) < 18) { IFW.db.splice(i, 1); IFS.church += 100; D.hp -= Math.round(P.atk * 2); pops.push({ x: D.x, y: D.y - 36, t: 0, s: '反彈 +100', c: '#9fe8ff' }); continue; } }
      else if (P.inv <= 0 && Math.abs(b.x - P.x) < 4 && Math.abs(b.y - (P.y - 14)) < 13) { IFW.db.splice(i, 1); hitPlayer(14); continue; }
      if (b.x < -10 || b.x > W + 10 || b.y < -10 || b.y > GY + 4) IFW.db.splice(i, 1); }
    for (let i = IFW.rn.length - 1; i >= 0; i--) { const r = IFW.rn[i]; r.t -= dt; if (r.t <= 0) { IFW.rn.splice(i, 1); burst(r.x, GY - 4, 16, ['#46ff9a', '#b8ffd8'], 60); if (Math.abs(P.x - r.x) < 10 && P.inv <= 0) hitPlayer(16); } }
  }
};

// ---------- 第一次倒下 → 尾聲 → 教堂 ----------
const _ifEndC = ifEnd;
ifEnd = function () {
  if (!IFW.church) { IFW.church = true; IFW.ph = 'epi'; IFW.fallWave = IFW.wave; En = []; Bl = []; IFW.radio = null; IFW.gas = []; IFW.rocks = []; cutStart('ifFall'); return; }
  const merit = IFW.kills + IFW.wave * 10 + IFW.qok * 5;
  META.ifw.merit += merit; META.ifw.best = Math.max(META.ifw.best, IFW.fallWave - 1);
  const score = IFS.total(), entry = { name: META.ifw.name, score, wave: IFW.fallWave - 1, acc: IFW.qn ? Math.round(IFW.qok / IFW.qn * 100) : 0, ct: Math.round(IFS.ct), date: new Date().toLocaleDateString() };
  META.ifw.board.push(entry); META.ifw.board.sort((a, b) => b.score - a.score); META.ifw.board = META.ifw.board.slice(0, 10);
  const rank = META.ifw.board.indexOf(entry) + 1;
  IFW.res = { final: true, wave: IFW.fallWave, kills: IFW.kills, qn: IFW.qn, qok: IFW.qok, merit, score, rank, parts: { wave: IFS.wave, kill: IFS.kill, quiz: IFS.quiz, church: IFS.church }, ct: IFS.ct, cdmg: IFS.cdmg };
  IFW.endT = 0; IFW.ph = 'result'; saveGame();
};
function ifChurch() {
  st = 'nb'; MYS = true; FD = 1; IFW.ph = 'church'; IFW.db = []; IFW.rn = []; IFW.rocks = []; IFW.gas = []; IFW.radio = null; IFW.radioT = 0;
  P.hp = P.mhp; P.def = P.dmax; P.en = P.men; P.inv = 2; P.x = 50; P.y = GY; P.vy = 0; P.sw = -1; P.cast = -1;
  const D = mkEn('zdoc', .8); D.x = 230; En = [D]; BN = '最終戰・燃燒的教堂'; bannerT = 2.2; sfx('boom');
}
IFW.db = []; IFW.rn = [];
CUTS.ifFall = { bg: 'trench', L: [
  { s: '……我倒在第 ' + 0 + ' 波。', fx: () => { CUTS.ifFall.L[0].s = '……我倒在第 ' + IFW.fallWave + ' 波。耳邊只剩下自己的心跳。'; } },
  { s: '醒來的時候，人已經在互助團的病房裡。窗外下著灰。' },
  { s: '走廊盡頭傳來爭執聲。我拖著傷，扶著牆走過去——' },
  { s: '穿白袍的男人站在那裡。兩個士兵，把昏迷的前輩架上了擔架。' },
  { w: '年輕的博士', s: '實驗體 F-01。很好的素材，可惜了，他剛當上父親。' },
  { w: HERO, s: '放開他！！' },
  { s: '我沒能追上。那天之後，互助團被燒成了灰。', fx: () => { sh = 6; sfx('boom'); } },
  { bg: 'church', s: '最後剩下的人，退守城郊那座教堂。彩繪玻璃碎了一地，屋頂在燃燒。' },
  { bg: 'church', w: '博士', s: '還站著啊……好吧。讓我看看，你能撐多久。' },
  { bg: 'church', s: '——這一戰，沒有勝利。能做的，只有在倒下之前，留下最深的傷痕。', fx: () => { sh = 4; sfx('tele'); } }],
  done: () => ifChurch() };
const _fileWantC = fileWant;
fileWant = function () { if (IFW.on && (IFW.ph === 'church' || (st === 'cut' && CUT && CUT.key === 'ifFall' && CUT.i >= 7))) return 'hyakki'; return _fileWantC(); };

// ---------- 教堂場景 ----------
let CHBG = null;
function churchStatic() {
  if (CHBG) return CHBG;
  CHBG = mkG(W, H, g => {
    for (let y = 0; y < H; y++) { const m = y / H; R(g, 0, y, W, 1, `rgb(${22 + m * 30 | 0},${14 + m * 10 | 0},${20 + m * 6 | 0})`); }
    for (const x of [18, 82, 206, 270]) { R(g, x - 6, 10, 12, 98, '#2a2026'); R(g, x - 6, 10, 2, 98, '#3a2e34'); R(g, x - 8, 100, 16, 8, '#3a2e34'); }   // 石柱
    for (const [x0, x1] of [[18, 82], [206, 270]]) for (let i = 0; i <= 20; i++) { const u = i / 20, x = x0 + (x1 - x0) * u, y = 30 - Math.sin(u * Math.PI) * 18; R(g, x, y, 2, 3, '#3a2e34'); }   // 哥德拱
    const cx = 144, cy = 44;                                               // 碎裂的玫瑰窗
    g.fill('#0c0810'); g.ellipse(cx, cy, 70, 70);
    const cols = ['#c0303a', '#3a6ad0', '#e0b030', '#3aa060', '#8a3ac0'];
    for (let i = 0; i < 16; i++) { if (i % 5 === 3 || i % 7 === 2) continue; const a0 = i / 16 * Math.PI * 2, a1 = (i + 1) / 16 * Math.PI * 2; g.fill(cols[i % 5]);
      g.triangle(cx, cy, cx + Math.cos(a0) * 32, cy + Math.sin(a0) * 32, cx + Math.cos(a1) * 32, cy + Math.sin(a1) * 32); }
    g.fill('#2a2026'); g.ellipse(cx, cy, 14, 14); g.noFill(); g.stroke('#2a2026'); g.strokeWeight(2); g.ellipse(cx, cy, 66, 66); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.line(cx, cy, cx + Math.cos(a) * 33, cy + Math.sin(a) * 33); } g.noStroke();
    for (let i = 0; i < 4; i++) { g.fill('#ff7a2a'); const a = 1 + i * 1.4; g.triangle(cx + Math.cos(a) * 20, cy + Math.sin(a) * 20, cx + Math.cos(a + .2) * 31, cy + Math.sin(a + .2) * 31, cx + Math.cos(a - .15) * 30, cy + Math.sin(a - .15) * 30); }   // 破洞透出的火光
    R(g, 120, 84, 48, 18, '#3a2a24'); R(g, 120, 84, 48, 2, '#5a4434'); R(g, 136, 70, 3, 14, '#6a5a40'); R(g, 131, 74, 13, 3, '#6a5a40');       // 祭壇與歪斜的十字架
    for (const [x, y, w] of [[30, 96, 40], [212, 98, 44], [96, 100, 26]]) { R(g, x, y, w, 4, '#3a2418'); R(g, x, y, w, 1, '#5a3a24'); R(g, x + 2, y + 4, 2, 6, '#2a1810'); R(g, x + w - 4, y + 4, 2, 6, '#2a1810'); }   // 破碎的長椅
    g.fill('#2a1810'); g.quad(170, 60, 176, 58, 230, 104, 224, 106);                                                                       // 倒下的屋樑
    R(g, 0, GY, W, H - GY, '#1e1418'); for (let x = 0; x < W; x += 12) for (let y = GY; y < H; y += 6) R(g, x + ((y / 6) & 1) * 6, y, 11, 5, (x + y) % 24 ? '#2a1e22' : '#261a1e');   // 石磚地
    R(g, 0, GY, W, 1, '#4a3a3e');
    for (let i = 0; i < 24; i++) { const x = hs(i * 4.1) * W, y = GY + 3 + hs(i * 2.3) * 48; R(g, x, y, 2, 1, cols[i % 5]); }                  // 地上的彩繪玻璃碎片
  });
  return CHBG;
}
function churchDraw() {
  image(churchStatic(), 0, 0, W, H);
  const a = drawingContext;
  lightBloom(144, 44, 60, .25 + .08 * Math.sin(t * 5), '255,160,80', '255,60,20');
  for (const [x, y, s] of [[60, GY, 1], [168, 104, 1.3], [250, GY, 1], [200, 62, .8], [110, GY, .9]]) { for (let i = 0; i < 4; i++) { const h = (10 + 6 * Math.sin(t * 11 + i * 2 + x)) * s; fill(i % 2 ? '#ff7a1a' : '#ffd24a'); triangle(x - 5 * s + i * 3 * s, y, x - 2 * s + i * 3 * s, y, x - 3.5 * s + i * 3 * s, y - h); }
    lightBloom(x, y - 6, 22 * s, .35, '255,170,90', '255,70,20'); }
  for (let i = 0; i < 26; i++) { const u = (t * (.15 + hs(i) * .2) + hs(i * 3)) % 1, x = hs(i * 7) * W + Math.sin(t + i) * 6; a.globalAlpha = 1 - u; R(null, x, GY - u * 110, 1, 1, i % 3 ? '#ffb02e' : '#ffffff'); }   // 往上飄的火星
  a.globalAlpha = .18 + .06 * Math.sin(t * 2); fill('#1a1014'); for (let i = 0; i < 4; i++) ellipse((i * 90 + t * 8) % (W + 80) - 40, 14 + i * 6, 120, 26); a.globalAlpha = 1;   // 屋頂下的濃煙
  if (Math.sin(t * .9) > .995) parts.push({ x: 40 + Math.random() * 200, y: 0, vx: 0, vy: 40, l: 1.4, m: 1.4, c: '#3a2a24', s: 3, g: 200 });   // 掉落的碎石
}
const _drawMysticC = drawMystic;
drawMystic = function (rdt) { if (IFW.on && IFW.ph === 'church') return churchDraw(); return _drawMysticC(rdt); };
const _cutBGC = cutBG;
cutBG = function (bg, L, T, rdt) { if (bg === 'church') { churchDraw(); return; } return _cutBGC(bg, L, T, rdt); };
const _enDraw1C = enDraw1;
enDraw1 = function (e) {
  if (e.tp !== 'zdoc') return _enDraw1C(e);
  docSprite(Math.floor(e.x), GY + 1, e.face || -1, e.vis, e.pose || 0, t);
  if (e.f > 0) { drawingContext.globalAlpha = .5; R(null, e.x - 7, e.y - 32, 14, 30, '#ffffff'); drawingContext.globalAlpha = 1; }
  if (e.ai === 'vanish' && e.n === 1) { drawingContext.globalAlpha = .5 + .3 * Math.sin(t * 30); R(null, e.x + (e.face > 0 ? 4 : -38), GY - 2, 34, 2, '#ff3a4a'); drawingContext.globalAlpha = 1; }
};
const _drawEnemiesC = drawEnemies;
drawEnemies = function () {
  if (IFW.on && IFW.ph === 'church') {
    const a = drawingContext;
    for (const r of IFW.rn) { a.globalAlpha = .3 + .3 * Math.sin(t * 24); noFill(); stroke('#46ff9a'); strokeWeight(1); ellipse(r.x, GY, 18, 4); noStroke(); a.globalAlpha = 1; if (r.t < .3) R(null, r.x - .5, GY - 40 * (r.t / .3), 1, 10, '#b8ffd8'); }
    for (const b of IFW.db) { a.globalAlpha = .45; R(null, b.x - 3, b.y - 3, 6, 6, b.ref ? '#9fe8ff' : '#46ff9a'); a.globalAlpha = 1; R(null, b.x - 1, b.y - 1, 3, 3, b.ref ? '#ffffff' : '#d5ffe8'); }
    const D = En.find(m => m.tp === 'zdoc'); if (D) { tx2('博士（無法擊倒）', D.x, D.y - 46); }
  }
  return _drawEnemiesC();
};
function tx2(s, x, y) { drawingContext.globalAlpha = .8; fill(0, 0, 0, 160); rect(x - 26, y - 4, 52, 7); drawingContext.globalAlpha = 1; R(null, x - 24, y - 2, 48, 3, '#ff3a4a'); }   // 世界座標的小名牌（文字在介面層畫）

// ---------- 介面：即時分數、教堂資訊、最終結算＋排行榜 ----------
const _ifUIC = ifUI;
ifUI = function (dt) {
  if (IFW.ph === 'result' && IFW.res && IFW.res.final) { ifFinalDraw(dt); return; }
  _ifUIC(dt);
  if (!IFW.on || IFW.ph === 'intro' || IFW.ph === 'epi' || st === 'cut') return;
  fill(20, 16, 12, 200); rect(560, 100, 196, 30, 6); tx('分數 ' + IFS.total().toLocaleString(), 744, 115, 16, '#ffd24a', RIGHT);
  if (IFW.ph === 'church') {
    const D = En.find(m => m.tp === 'zdoc');
    if (D) { const ux = (D.x - camX) * 768 / W, uy = (D.y - 50) * 432 / H; tx('博士（無法擊倒）', ux, uy, 12, '#ffb0b8'); }
    tx('燃燒的教堂・撐了 ' + Math.floor(IFS.ct) + ' 秒・對博士造成 ' + Math.round(IFS.cdmg).toLocaleString() + ' 傷害', 384, 400, 13, '#ffd0b0');
  }
};
function ifFinalDraw(dt) {
  IFW.endT += dt; const T = IFW.endT, D = IFW.res, k = Math.min(1, T / .5), c = drawingContext;
  c.globalAlpha = .9 * k; fill(4, 2, 6); rect(0, 0, 768, 432); c.globalAlpha = k;
  tx('教堂，化為灰燼。', 384, 54, 24, '#ff8a7a'); tx('你守到第 ' + (D.wave - 1) + ' 波，在燃燒的教堂裡撐了 ' + Math.floor(D.ct) + ' 秒。', 384, 84, 13, '#e8d8c8');
  const rows = [['守住波數', D.parts.wave], ['擊殺', D.parts.kill], ['答題（' + D.qok + '/' + D.qn + '）', D.parts.quiz], ['教堂戰', D.parts.church]];
  rows.forEach(([a0, b0], i) => { if (T > .4 + i * .15) { tx(a0, 120, 120 + i * 26, 14, '#c8b8a8', LEFT); tx('+' + Math.round(b0).toLocaleString(), 360, 120 + i * 26, 14, '#ffffff', RIGHT); } });
  if (T > 1.1) { tx('總分', 120, 240, 16, '#ffd24a', LEFT); tx(D.score.toLocaleString(), 360, 240, 26, '#ffd24a', RIGHT); tx('本機第 ' + D.rank + ' 名', 360, 266, 13, D.rank === 1 ? '#ffd24a' : '#cfc8b8', RIGHT); }
  fill(30, 22, 16, 230); rect(420, 108, 300, 240, 8); tx('本機排行榜', 570, 124, 14, '#ffd24a');
  META.ifw.board.slice(0, 10).forEach((b, i) => { const me = i === D.rank - 1, y = 146 + i * 19; if (me) { fill(90, 70, 20, 200); rect(426, y - 9, 288, 18, 3); }
    tx((i + 1) + '. ' + b.name, 436, y, 12, me ? '#ffd24a' : '#e8e0d0', LEFT); tx(b.score.toLocaleString() + '・' + b.wave + '波・' + b.acc + '%', 708, y, 11, me ? '#ffd24a' : '#b8b0a0', RIGHT); });
  tx('軍功 +' + D.merit + '（累計 ' + META.ifw.merit + '）　玩家名稱可以在 設定 → 系統 修改', 384, 372, 11, '#a89888');
  if (T > 1.6) { c.globalAlpha = .6 + .4 * Math.sin(T * 4); tx('按任意鍵回到臥室', 384, 400, 12, '#cfc8b8'); }
  c.globalAlpha = 1;
}
// 設定 → 系統：玩家名稱（排行榜用）
const _setRenderC = setRender;
setRender = function () {
  _setRenderC();
  if (SET.tab !== 'sys' || !SET.el) return;
  const body = SET.el.querySelector('.body'), div = document.createElement('div');
  div.innerHTML = `<div class="row"><span>玩家名稱（IF 線排行榜）</span><input id="set-name" maxlength="10" value="${String(META.ifw.name).replace(/"/g, '')}" style="width:120px;background:#1a1426;color:#fff;border:1px solid #6a5a8a;border-radius:4px;padding:2px 6px"></div>`;
  body.appendChild(div);
  const inp = div.querySelector('#set-name'); inp.onkeydown = e => e.stopPropagation(); inp.onchange = () => { META.ifw.name = inp.value.trim() || '玩家'; saveGame(); };
};


// =====================================================================
//  IF 線（第三期）：壓力曲線重做、新敵人、新 BOSS 輪替、教堂博士大幅強化、新強化、題庫擴充
//  ・每一波：血量／速度／數量／傷害都明顯往上，第 4 波起出現「精英」（迅捷／堅韌／狂暴／再生）
//  ・第 3 波起隨機「戰況」：毒霧瀰漫、砲火覆蓋、夜襲、狂熱、精英部隊、蜂擁
//  ・新敵人：火焰兵、飛行偵察蟲、狂戰士、酸液吐手、分裂體
//  ・BOSS 輪替：鐵棺 → 蜂后 → 攻城砲車「破城」 → 原型機「F-00」；第 25 波起一次來兩隻
//  ・教堂博士：手術雷射、毒柱行進、分身突刺、環形彈幕、毒雷、針雨風暴、連段；
//    撐過 55 秒進入第二形態「解剖者」、120 秒進入最終形態「神之手」（會叫出 BOSS）
// =====================================================================
Object.assign(IFW, { eb: [], acid: [], las: [], pil: [], cln: [], mines: [], zap: [], mod: null, modT: 0, bossKind: 'zb', bossKinds: [] });
const IF_AI2 = ['zf', 'zbat', 'zber', 'zac', 'zspl', 'zq', 'zt', 'zx'];
const IF_AIOLD = ['zs', 'zd', 'zg', 'zm', 'zb', 'zdoc'];
const IF_BOSS = ['zb', 'zq', 'zt', 'zx'];
const IF_BNAME = { zb: '重裝實驗體「鐵棺」', zq: '飛行母體「蜂后」', zt: '攻城砲車「破城」', zx: '原型機「F-00」' };
const IF_MOD = [
  { id: 'fog', n: '毒霧瀰漫', d: '戰壕裡會不斷冒出毒霧' },
  { id: 'shell', n: '砲火覆蓋', d: '敵軍砲彈持續落下' },
  { id: 'night', n: '夜襲', d: '視野只剩身邊一圈' },
  { id: 'frenzy', n: '狂熱', d: '敵人速度 +30%' },
  { id: 'elite', n: '精英部隊', d: '精英出現率大增' },
  { id: 'swarm', n: '蜂擁', d: '敵人數量 +50%（血量略低）' },
];
const IF_ELITE = { fast: ['迅捷', '#5ae8ff'], tank: ['堅韌', '#c8d0d8'], rage: ['狂暴', '#ff4a3a'], regen: ['再生', '#6aff7a'] };
const isBoss = e => IF_BOSS.includes(e.tp);
function ifClearHaz() { IFW.eb = []; IFW.acid = []; IFW.las = []; IFW.pil = []; IFW.cln = []; IFW.mines = []; IFW.zap = []; }
function ifWaveK(n) { return 1 + .13 * (n - 1) + .004 * (n - 1) * (n - 1); }

// ---------- 新強化（13 種） ----------
IF_UP.push(
  { id: 'chain', n: '連鎖閃電', d: r => '命中時 ' + (r ? 35 : 20) + '% 機率放出閃電，彈射到附近 2 個敵人', f: r => { IFW.ups.chain = Math.min(.7, (IFW.ups.chain || 0) + (r ? .35 : .2)); } },
  { id: 'thorn', n: '荊棘護甲', d: r => '受傷時對身邊敵人反擊（攻擊力 ' + (r ? 250 : 150) + '%）', f: r => { IFW.ups.thorn = (IFW.ups.thorn || 0) + (r ? 2.5 : 1.5); } },
  { id: 'boom', n: '殉爆', d: r => '擊殺時屍體爆炸，波及周圍（攻擊力 ' + (r ? 120 : 70) + '%）', f: r => { IFW.ups.boom = (IFW.ups.boom || 0) + (r ? 1.2 : .7); } },
  { id: 'phx', n: '鳳凰共鳴', d: r => '每次擊殺回復 ' + (r ? 6 : 3) + ' 點火鳳凰能量', f: r => { IFW.ups.phx = (IFW.ups.phx || 0) + (r ? 6 : 3); } },
  { id: 'last', n: '背水一戰', d: r => '生命低於 40% 時，傷害 +' + (r ? 80 : 45) + '%', f: r => { IFW.ups.last = (IFW.ups.last || 0) + (r ? .8 : .45); } },
  { id: 'scholar', n: '學霸之力', d: r => '之後每答對一題，攻擊力永久 +' + (r ? 4 : 2) + '%', f: r => { IFW.ups.scholar = (IFW.ups.scholar || 0) + (r ? .04 : .02); } },
  { id: 'qshield', n: '知識護盾', d: r => '答對題目時回復 ' + (r ? 30 : 15) + ' 生命並補滿護盾', f: r => { IFW.ups.qshield = (IFW.ups.qshield || 0) + (r ? 30 : 15); } },
  { id: 'steal', n: '吸血刀刃', d: r => '造成傷害的 ' + (r ? 8 : 4) + '% 轉為生命', f: r => { IFW.ups.steal = Math.min(.25, (IFW.ups.steal || 0) + (r ? .08 : .04)); } },
  { id: 'giant', n: '屠巨者', d: r => '對 BOSS、精英、博士傷害 +' + (r ? 60 : 35) + '%', f: r => { IFW.ups.giant = (IFW.ups.giant || 0) + (r ? .6 : .35); } },
  { id: 'radio', n: '加密頻道', d: r => '無線電作答時間 +' + (r ? 6 : 3) + ' 秒，砲擊多 ' + (r ? 3 : 2) + ' 發', f: r => { IFW.ups.radio = (IFW.ups.radio || 0) + (r ? 6 : 3); IFW.ups.radioN = (IFW.ups.radioN || 0) + (r ? 3 : 2); } },
  { id: 'orbit', n: '守護劍環', d: r => '身邊多 ' + (r ? 2 : 1) + ' 把環繞飛劍，自動切割靠近的敵人', f: r => { IFW.ups.orbit = Math.min(6, (IFW.ups.orbit || 0) + (r ? 2 : 1)); } },
  { id: 'regen', n: '戰地再生', d: r => '每秒回復 ' + (r ? 1.5 : .8) + ' 生命', f: r => { IFW.ups.regen = (IFW.ups.regen || 0) + (r ? 1.5 : .8); } },
  { id: 'exec', n: '斬首', d: r => '直接處決生命低於 ' + (r ? 18 : 10) + '% 的一般敵人', f: r => { IFW.ups.exec = Math.min(.3, (IFW.ups.exec || 0) + (r ? .18 : .1)); } }
);

// ---------- 題庫擴充（每科 +24） ----------
const QB_IF2 = [
  [['「床前明月光」的下一句？', '疑是地上霜', '舉頭望明月', '低頭思故鄉', '處處聞啼鳥'],
   ['〈靜夜思〉的作者是？', '李白', '杜甫', '王維', '白居易'],
   ['成語「守株待兔」比喻？', '妄想不勞而獲', '勤奮努力', '保護動物', '耐心等待時機'],
   ['成語「對牛彈琴」比喻？', '對不懂的人講道理，白費力氣', '音樂造詣很高', '善待動物', '自言自語'],
   ['「誰知盤中飧」的下一句？', '粒粒皆辛苦', '汗滴禾下土', '鋤禾日當午', '春種一粒粟', '出自李紳〈憫農〉：鋤禾日當午，汗滴禾下土。誰知盤中飧，粒粒皆辛苦。'],
   ['《論語》主要記錄誰的言行？', '孔子', '孟子', '老子', '莊子'],
   ['「海內存知己」的下一句？', '天涯若比鄰', '千里共嬋娟', '無為在歧路', '兒女共沾巾', '出自王勃〈送杜少府之任蜀州〉。'],
   ['成語「半途而廢」的反義詞？', '有始有終', '虎頭蛇尾', '功虧一簣', '一曝十寒'],
   ['成語「胸有成竹」的意思？', '做事前已有完整計畫', '心中慌亂', '喜愛竹子', '心胸狹窄'],
   ['「慈母手中線」的下一句？', '遊子身上衣', '臨行密密縫', '意恐遲遲歸', '報得三春暉'],
   ['〈遊子吟〉的作者是？', '孟郊', '李白', '杜牧', '王之渙'],
   ['「白日依山盡」的下一句？', '黃河入海流', '更上一層樓', '欲窮千里目', '長河落日圓'],
   ['成語「狐假虎威」比喻？', '倚仗別人的權勢欺壓人', '狐狸很聰明', '勇敢無畏', '互相幫助'],
   ['成語「杯弓蛇影」比喻？', '疑神疑鬼，自相驚擾', '酒量很好', '武藝高強', '眼光銳利'],
   ['「千里之行」的下一句？', '始於足下', '不可半途', '貴在堅持', '莫問前程', '出自《老子》：千里之行，始於足下。'],
   ['下列哪一個字的部首是「水」？', '江', '村', '好', '話'],
   ['「一寸光陰一寸金」的下一句？', '寸金難買寸光陰', '少壯不努力', '時不我與', '千金散盡還復來'],
   ['成語「塞翁失馬」的意思？', '壞事也可能變成好事', '損失慘重', '粗心大意', '馬術高超'],
   ['被稱為「詩佛」的詩人是？', '王維', '李白', '杜甫', '李賀'],
   ['《三國演義》的作者是？', '羅貫中', '吳承恩', '施耐庵', '曹雪芹'],
   ['成語「破釜沉舟」形容？', '下定決心，不留退路', '船隻損壞', '做事草率', '浪費資源'],
   ['「學而時習之」的下一句？', '不亦說乎', '不亦樂乎', '人不知而不慍', '溫故而知新', '《論語・學而》：學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？'],
   ['成語「愚公移山」比喻？', '有恆心毅力，終能成功', '做事愚笨', '搬家很辛苦', '破壞自然'],
   ['「春蠶到死絲方盡」的作者是？', '李商隱', '杜牧', '李白', '白居易']],
  [['Past tense of "go" is?', 'went', 'goed', 'gone', 'going'],
   ['Opposite of "early"?', 'late', 'soon', 'fast', 'before'],
   ['I have lived here ___ 2010.', 'since', 'for', 'from', 'at'],
   ['Plural of "mouse" is?', 'mice', 'mouses', 'mices', 'meese'],
   ['Which word is a verb?', 'run', 'happy', 'table', 'quickly'],
   ['How ___ apples do you have?', 'many', 'much', 'long', 'old'],
   ['She is good ___ singing.', 'at', 'in', 'on', 'for'],
   ['Which day comes after Tuesday?', 'Wednesday', 'Monday', 'Thursday', 'Friday'],
   ['Past tense of "eat" is?', 'ate', 'eated', 'eaten', 'eating'],
   ['Opposite of "expensive"?', 'cheap', 'rich', 'costly', 'heavy'],
   ['If it rains tomorrow, I ___ stay home.', 'will', 'would', 'am', 'did'],
   ['Comparative of "good" is?', 'better', 'gooder', 'best', 'more good'],
   ['There isn\'t ___ milk in the fridge.', 'any', 'many', 'a', 'few'],
   ['My father ___ a doctor.', 'is', 'are', 'am', 'be'],
   ['Which one is an animal?', 'elephant', 'pencil', 'window', 'river'],
   ['Look! The baby ___.', 'is sleeping', 'sleeps', 'slept', 'sleep'],
   ['Which word means "very big"?', 'huge', 'tiny', 'narrow', 'weak'],
   ['Plural of "tooth" is?', 'teeth', 'tooths', 'teeths', 'toothes'],
   ['I am interested ___ music.', 'in', 'at', 'on', 'of'],
   ['Have you ever ___ to Japan?', 'been', 'went', 'go', 'going'],
   ['The 12th month of the year is?', 'December', 'November', 'October', 'January'],
   ['This book is ___ than that one.', 'more interesting', 'interestinger', 'most interesting', 'interesting'],
   ['Superlative of "big" is?', 'biggest', 'bigger', 'most big', 'bigest'],
   ['We ___ dinner when the phone rang.', 'were having', 'are having', 'have', 'will have']],
  [['9 × 7 = ?', '63', '56', '72', '64'],
   ['1000 − 387 = ?', '613', '623', '713', '603'],
   ['36 和 48 的最大公因數？', '12', '6', '8', '24'],
   ['6 和 8 的最小公倍數？', '24', '48', '12', '14'],
   ['(−3) × (−4) = ?', '12', '−12', '7', '−7', '負負得正。'],
   ['2³ + 3² = ?', '17', '12', '13', '15', '2³ = 8，3² = 9，8 + 9 = 17。'],
   ['半徑 5 的圓面積？（π 取 3.14）', '78.5', '31.4', '15.7', '25'],
   ['底 10、高 6 的三角形面積？', '30', '60', '16', '36'],
   ['√81 = ?', '9', '8', '7', '18'],
   ['3/5 化成百分率是？', '60%', '35%', '53%', '30%'],
   ['2x − 7 = 11，x = ?', '9', '2', '4', '18'],
   ['4、8、12 的平均數？', '8', '12', '24', '6'],
   ['時速 60 公里，2.5 小時走幾公里？', '150', '120', '125', '160'],
   ['長 3、寬 4、高 5 的長方體體積？', '60', '12', '47', '94'],
   ['下列何者是質數？', '13', '15', '21', '27'],
   ['0.3 × 0.2 = ?', '0.06', '0.6', '0.5', '0.05'],
   ['正六邊形每個內角幾度？', '120°', '108°', '135°', '90°'],
   ['25 的 40% 是？', '10', '15', '4', '20'],
   ['3 : 5 = 12 : ?', '20', '15', '18', '25'],
   ['一打鉛筆有幾支？', '12', '10', '20', '24'],
   ['−5 + 8 = ?', '3', '−3', '13', '−13'],
   ['1 公尺 = 幾公分？', '100', '10', '1000', '50'],
   ['直角三角形兩股為 3、4，斜邊是？', '5', '6', '7', '12', '畢氏定理：3² + 4² = 25 = 5²。'],
   ['數列 2、4、8、16、？', '32', '20', '24', '18']],
  [['空氣中含量最多的氣體是？', '氮氣', '氧氣', '二氧化碳', '氫氣', '氮氣約占空氣的 78%。'],
   ['食鹽的主要成分是？', '氯化鈉', '碳酸鈣', '氫氧化鈉', '硫酸銅'],
   ['昆蟲有幾隻腳？', '6', '8', '4', '10'],
   ['蜘蛛有幾隻腳？', '8', '6', '10', '4'],
   ['我們看到月亮發亮，是因為？', '反射太陽光', '月亮自己會發光', '地球照亮它', '星星照亮它'],
   ['植物行光合作用會釋放？', '氧氣', '二氧化碳', '氮氣', '氫氣'],
   ['酸性溶液會使藍色石蕊試紙變成？', '紅色', '藍色', '綠色', '紫色'],
   ['冰變成水的過程叫做？', '熔化', '凝固', '汽化', '凝結'],
   ['水蒸氣遇冷變成小水滴叫做？', '凝結', '熔化', '昇華', '蒸發'],
   ['太陽系中最大的行星？', '木星', '土星', '地球', '海王星'],
   ['人類的心臟有幾個腔室？', '4', '2', '3', '6'],
   ['青蛙屬於哪一類動物？', '兩生類', '爬蟲類', '魚類', '哺乳類'],
   ['力的單位是？', '牛頓', '焦耳', '瓦特', '帕斯卡'],
   ['光在哪裡傳播得最快？', '真空', '水', '玻璃', '鑽石'],
   ['彩虹通常出現在太陽的哪個方向？', '相反方向', '同一方向', '正上方', '正下方'],
   ['DNA 主要存在細胞的哪裡？', '細胞核', '細胞膜', '細胞壁', '液胞'],
   ['下列何者是電的良導體？', '銅', '塑膠', '橡膠', '玻璃'],
   ['鐵生鏽主要是和什麼起反應？', '氧氣和水', '氮氣', '氦氣', '氫氣'],
   ['月相變化一個循環大約幾天？', '29.5 天', '7 天', '15 天', '365 天'],
   ['植物體內的水主要從哪裡散失？', '葉的氣孔', '根毛', '花瓣', '種子'],
   ['聲音在哪種物質中傳得最快？', '鐵', '空氣', '水', '三者一樣快'],
   ['下列何者不是熱的傳播方式？', '蒸餾', '傳導', '對流', '輻射'],
   ['哺乳類的共同特徵是？', '以乳汁哺育幼兒', '都會飛', '都是卵生', '用鰓呼吸'],
   ['地球繞太陽公轉一圈約需？', '一年', '一天', '一個月', '一星期']],
  [['臺灣最長的河流是？', '濁水溪', '淡水河', '高屏溪', '大甲溪'],
   ['吉薩金字塔位於哪個國家？', '埃及', '印度', '希臘', '伊朗'],
   ['世界上人口最多的洲是？', '亞洲', '非洲', '歐洲', '南美洲'],
   ['工業革命最早發生在？', '英國', '美國', '法國', '日本'],
   ['萬里長城主要是為了防禦？', '北方遊牧民族', '海盜', '洪水', '野獸'],
   ['經度 0 度的本初子午線通過？', '英國格林威治', '美國紐約', '日本東京', '埃及開羅'],
   ['聯合國的英文縮寫是？', 'UN', 'EU', 'WHO', 'NATO'],
   ['臺灣的國際電話國碼是？', '+886', '+86', '+81', '+852'],
   ['下列何者不屬於四大文明古國？', '希臘', '埃及', '印度', '中國', '四大文明古國：古埃及、古巴比倫、古印度、中國。'],
   ['文藝復興起源於哪個國家？', '義大利', '英國', '德國', '西班牙'],
   ['第二次世界大戰結束於哪一年？', '1945 年', '1939 年', '1918 年', '1949 年'],
   ['臺灣與中國大陸之間的海峽是？', '臺灣海峽', '巴士海峽', '麻六甲海峽', '白令海峽'],
   ['貨幣最主要的功能之一是？', '交易媒介', '裝飾', '取暖', '計時'],
   ['赤道把地球分成？', '南北半球', '東西半球', '寒帶與溫帶', '海洋與陸地'],
   ['世界上面積最大的國家是？', '俄羅斯', '加拿大', '中國', '美國'],
   ['撒哈拉沙漠位於哪個洲？', '非洲', '亞洲', '大洋洲', '南美洲'],
   ['發明活字印刷術的是？', '畢昇', '蔡倫', '張衡', '祖沖之'],
   ['改良造紙術的是？', '蔡倫', '畢昇', '張衡', '李時珍'],
   ['商品「供不應求」時，價格通常會？', '上漲', '下跌', '不變', '歸零'],
   ['法國大革命爆發於哪一年？', '1789 年', '1689 年', '1889 年', '1776 年'],
   ['我國最高行政機關是？', '行政院', '立法院', '司法院', '考試院'],
   ['我國負責制定法律的機關是？', '立法院', '行政院', '監察院', '考試院'],
   ['日本的首都是？', '東京', '大阪', '京都', '札幌'],
   ['美國〈獨立宣言〉發表於哪一年？', '1776 年', '1789 年', '1865 年', '1492 年']],
];
(function () {
  const builtIn = typeof BANK === 'undefined' || BANK.src === '內建題庫';
  QB_IF2.forEach((arr, s) => {
    if (typeof BANK_DEFAULT !== 'undefined' && BANK_DEFAULT.qb[s]) arr.forEach(q => { if (!BANK_DEFAULT.qb[s].some(x => x[0] === q[0])) BANK_DEFAULT.qb[s].push(q.slice()); });
    if (builtIn && QB[s]) arr.forEach(q => { if (!QB[s].some(x => x[0] === q[0])) QB[s].push(q.slice()); });
  });
  if (typeof BANK !== 'undefined' && builtIn) BANK.n = QB.reduce((a, p) => a + p.length, 0);
})();

// ---------- 新敵人 / BOSS 數值 ----------
const _mkEnP2 = mkEn;
mkEn = function (tp, d) {
  const e = _mkEnP2(tp, d);
  if (tp === 'zf') Object.assign(e, { hp: 120, mhp: 120, w: 12, h: 16, v: 20, fcd: 2 + Math.random(), fl: 0, fw: 0 });
  else if (tp === 'zbat') Object.assign(e, { hp: 45, mhp: 45, w: 12, h: 8, v: 40, y: GY - 22, hy: GY - 20 - Math.random() * 6, dv: 0, dw: 0, dcd: 1.5 + Math.random() * 2 });
  else if (tp === 'zber') Object.assign(e, { hp: 240, mhp: 240, w: 13, h: 19, v: 22 });
  else if (tp === 'zac') Object.assign(e, { hp: 90, mhp: 90, w: 11, h: 15, v: 18, acd: 1.5 + Math.random() * 1.5 });
  else if (tp === 'zspl') Object.assign(e, { hp: 200, mhp: 200, w: 16, h: 14, v: 15 });
  else if (tp === 'zq') Object.assign(e, { hp: 1250, mhp: 1250, w: 26, h: 22, v: 0, y: GY - 28, ai: 'fly', aT: 2 });
  else if (tp === 'zt') Object.assign(e, { hp: 1500, mhp: 1500, w: 34, h: 26, v: 10, ai: 'roll', aT: 2.2, arm: 420, armMax: 420, face: -1 });
  else if (tp === 'zx') Object.assign(e, { hp: 1450, mhp: 1450, w: 14, h: 30, v: 0, ai: 'idle', aT: 1.6, ly: GY - 6 });
  return e;
};

// ---------- 波次：更陡的難度曲線＋精英＋戰況 ----------
function ifElite(e) {
  const A = Object.keys(IF_ELITE); e.elite = A[Math.floor(Math.random() * A.length)];
  e.hp = e.mhp = Math.round(e.mhp * (e.elite === 'tank' ? 2.6 : 1.7));
  if (e.elite === 'fast') e.spd = (e.spd || 1) * 1.55;
}
ifSpawnWave = function (n) {
  const boss = n % 5 === 0, list = [], mod = IFW.mod;
  let cnt = Math.min(28, 5 + Math.floor(n * 1.5)); if (mod === 'swarm') cnt = Math.round(cnt * 1.5);
  const types = ['zs', 'zd', 'zd', 'zg', 'zm'];
  if (n >= 2) types.push('zbat'); if (n >= 3) types.push('zf'); if (n >= 4) types.push('zs', 'zg', 'zbat'); if (n >= 5) types.push('zber');
  if (n >= 6) types.push('k', 'sh', 'sn'); if (n >= 7) types.push('zac', 'zf'); if (n >= 9) types.push('zspl', 'zber'); if (n >= 10) types.push('b'); if (n >= 12) types.push('zac', 'zspl', 'zf');
  for (let i = 0; i < (boss ? Math.floor(cnt * .55) : cnt); i++) list.push(types[Math.floor(Math.random() * types.length)]);
  const bosses = [];
  if (boss) { IFW.bossN++; const r = (IFW.bossN - 1) % 4; bosses.push(IF_BOSS[r]); if (IFW.bossN >= 5) bosses.push(IF_BOSS[(r + 3) % 4]); }
  IFW.bossKind = bosses[0] || 'zb'; IFW.bossKinds = bosses;
  En = []; const k = ifWaveK(n), sp = 1 + Math.min(.6, .025 * (n - 1)) + (mod === 'frenzy' ? .3 : 0), gap = Math.max(.16, .42 - .012 * n);
  const eliteP = (n >= 4 ? Math.min(.4, .03 * n + .02) : 0) + (mod === 'elite' ? .3 : 0);
  list.forEach((tp, i) => {
    const e = mkEn(tp, .4 + i * gap); e.x = i % 2 ? 272 : 16; e.hp = e.mhp = Math.round(e.mhp * k * (mod === 'swarm' ? .75 : 1)); e.spd = sp;
    if (Math.random() < eliteP) ifElite(e);
    if (!IF_AIOLD.includes(tp) && !IF_AI2.includes(tp)) e.v *= e.spd;           // 沒有每幀重設速度的舊敵人：直接乘一次
    En.push(e);
  });
  bosses.forEach((tp, j) => {
    const e = mkEn(tp, 1.2 + j * 2.5); e.x = j ? 40 : 250; const bk = 1 + .35 * (IFW.bossN - 1);
    e.hp = e.mhp = Math.round(e.mhp * bk * k * (j ? .6 : 1)); if (e.arm) e.arm = e.armMax = Math.round(e.armMax * bk); En.push(e);
  });
};
const _ifWaveP2 = ifWave;
ifWave = function () {
  const n = IFW.wave + 1; IFW.mod = null; IFW.modT = 0; ifClearHaz();
  if (n >= 3 && n % 5 !== 0 && Math.random() < Math.min(1, .35 + .07 * n)) IFW.mod = IF_MOD[Math.floor(Math.random() * IF_MOD.length)].id;
  _ifWaveP2();
  if (IFW.ph === 'boss') BN = '第 ' + IFW.wave + ' 波・' + IFW.bossKinds.map(b => IF_BNAME[b]).join(' ＋ ');
  else if (IFW.mod) { const m = IF_MOD.find(x => x.id === IFW.mod); BN = '第 ' + IFW.wave + ' 波・戰況「' + m.n + '」'; bannerT = 2; }
};
const _ifSupplyP2 = ifSupply;
ifSupply = function () { ifClearHaz(); IFW.mod = null; _ifSupplyP2(); };
const _ifChurchP2 = ifChurch;
ifChurch = function () { ifClearHaz(); IFW.mod = null; _ifChurchP2(); };
const _ifEndP2 = ifEnd;
ifEnd = function () { ifClearHaz(); return _ifEndP2(); };

// ---------- 傷害：每波額外加成＋荊棘 ----------
const _hitPlayerP2 = hitPlayer;
hitPlayer = function (d) {
  if (!IFW.on) return _hitPlayerP2(d);
  if ((P.pr || 0) <= 0) d *= 1 + .03 * Math.max(0, IFW.wave - 1);
  const h0 = P.hp + P.def, r = _hitPlayerP2(d);
  if (IFW.ups.thorn && P.hp + P.def < h0) {
    const dm = Math.round(P.atk * IFW.ups.thorn); let n = 0;
    for (const e of En) if (e.st <= 0 && e.hp > 0 && Math.abs(e.x - P.x) < 34 && Math.abs(e.y - P.y) < 40) { e.hp -= dm; e.f = .12; n++; pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: '荊棘 ' + dm, c: '#9fff6a' }); }
    if (n) burst(P.x, P.y - 12, 20, ['#6aff4a', '#ffffff'], 70);
  }
  return r;
};
// ---------- 答題相關強化 ----------
const _ifAnswerP2 = ifAnswer;
ifAnswer = function (Q, i) {
  const ok = _ifAnswerP2(Q, i);
  if (ok && IFW.on) {
    if (IFW.ups.scholar) { P.atk = Math.round(P.atk * (1 + IFW.ups.scholar)); pops.push({ x: P.x, y: P.y - 48, t: 0, s: '學霸之力 攻擊↑', c: '#9fe8ff' }); }
    if (IFW.ups.qshield) { P.hp = Math.min(P.mhp, P.hp + IFW.ups.qshield); P.def = P.dmax; }
  }
  return ok;
};
const _ifRadioTickP2 = ifRadioTick;
ifRadioTick = function (dt) { _ifRadioTickP2(dt); const R0 = IFW.radio; if (R0 && !R0._x) { R0._x = 1; if (IFW.ups.radio) R0.T += IFW.ups.radio; } };
const _ifRadioAnsP2 = ifRadioAns;
ifRadioAns = function (i) {
  const had = !!IFW.arty; _ifRadioAnsP2(i);
  if (IFW.arty && !had && IFW.ups.radioN) for (let k = 0; k < IFW.ups.radioN; k++) IFW.arty.shots.push(constrain(P.x + (Math.random() - .5) * 200, 16, 272));
  if (IFW.radio && !IFW.radio.ok && IFW.wave >= 8) { const e = mkEn(IFW.wave >= 12 ? 'zber' : 'zf', .6); e.x = Math.random() < .5 ? 272 : 16; e.hp = e.mhp = Math.round(e.mhp * ifWaveK(IFW.wave)); En.push(e); }   // 後期答錯，增援更兇
};

// ---------- 新敵人 AI ----------
function ifAI2(e, dt) {
  const dx = P.x - e.x, ad = Math.abs(dx), s = e.spd || 1; e.dt = 9;
  if (e.tp === 'zf') {                                                     // 火焰兵：靠近 → 蓄力 → 噴火
    e.fcd -= dt;
    if (e.fl > 0) { e.v = 0; e.d = e.fd; e.fl -= dt; e.ft = (e.ft || 0) - dt;
      if (e.ft <= 0) { e.ft = .22; const rel = (P.x - e.x) * e.fd; if (P.inv <= 0 && rel > -4 && rel < 38 && P.y > GY - 20) hitPlayer(9); }
      if (Math.random() < .9) parts.push({ x: e.x + e.fd * 8, y: e.y - 9, vx: e.fd * (90 + Math.random() * 60), vy: -12 + Math.random() * 14, l: .35, m: .35, c: Math.random() < .5 ? '#ff6a1f' : '#ffd24a', s: 2, g: -30 }); }
    else if (e.fw > 0) { e.v = 0; e.d = e.fd; e.fw -= dt; if (e.fw <= 0) { e.fl = 1.2; sfx('boom'); } }
    else { e.d = Math.sign(dx) || 1; e.v = ad < 28 ? 0 : 20 * s; if (e.fcd <= 0 && ad < 46) { e.fcd = 3 + Math.random(); e.fw = .55; e.fd = Math.sign(dx) || 1; sfx('tele'); } }
  } else if (e.tp === 'zbat') {                                            // 飛行偵察蟲：盤旋 → 鎖定 → 俯衝
    e.dcd -= dt; e.wb = (e.wb || Math.random() * 6) + dt * 4;
    if (e.dv > 0) { e.dv -= dt; e.v = 150 * s; e.y += (GY - 4 - e.y) * Math.min(1, dt * 9); if (e.dv <= 0) e.dcd = 2 + Math.random() * 1.5; }
    else if (e.dw > 0) { e.dw -= dt; e.v = 0; e.d = Math.sign(dx) || 1; if (e.dw <= 0) { e.dv = .55; sfx('swing'); } }
    else { if (ad > 50 || !e.d) e.d = Math.sign(dx) || 1; e.v = 40 * s; e.y += (e.hy + Math.sin(e.wb) * 5 - e.y) * Math.min(1, dt * 4); if (e.dcd <= 0 && ad < 80) e.dw = .4; }
  } else if (e.tp === 'zber') {                                            // 狂戰士：半血以下暴走
    e.d = Math.sign(dx) || 1; const rg = e.hp < e.mhp * .5;
    if (rg && !e.rg) { e.rg = 1; pops.push({ x: e.x, y: e.y - 30, t: 0, s: '暴走！', c: '#ff3a3a' }); sfx('tele'); burst(e.x, e.y - 10, 24, ['#ff3a3a', '#ffb0b0'], 70); }
    e.v = ad < 10 ? 0 : (rg ? 60 : 22) * s;
    if (rg && P.inv <= 0 && ad < e.w / 2 + 3 && P.y > GY - 24) hitPlayer(28);
  } else if (e.tp === 'zac') {                                             // 酸液吐手：保持距離，拋出酸液
    e.d = Math.sign(dx) || 1; e.acd -= dt; e.v = ad < 60 ? -18 * s : ad > 110 ? 18 * s : 0;
    if (e.acd <= 0) { e.acd = 2.6 + Math.random() * 1.2; IFW.acid.push({ k: 'ball', x0: e.x, y0: e.y - 14, tx: constrain(P.x + (Math.random() - .5) * 16, 10, 278), T: .9, t: 0 }); sfx('swing'); }
  } else if (e.tp === 'zspl') { e.d = Math.sign(dx) || 1; e.v = ad < 12 ? 0 : 15 * s; }
  else if (e.tp === 'zq') ifQueenAI(e, dt, dx, ad);
  else if (e.tp === 'zt') ifTankAI(e, dt, dx, ad);
  else if (e.tp === 'zx') ifMechAI(e, dt, dx, ad);
}
function ifQueenAI(e, dt, dx, ad) {                                        // 蜂后
  e.d = 0; e.v = 0; e.face = Math.sign(dx) || 1; e.wb = (e.wb || 0) + dt; e.aT -= dt * (e.hp < e.mhp * .5 ? 1.35 : 1);
  const hov = GY - 28 + Math.sin(e.wb * 2.2) * 4;
  if (e.ai === 'fly') { const tx = constrain(P.x - e.face * 50, 24, 264); e.x += constrain(tx - e.x, -60 * dt, 60 * dt); e.y += (hov - e.y) * Math.min(1, dt * 3);
    if (e.aT <= 0) { const r = Math.random(), bats = En.filter(m => m.tp === 'zbat').length; e.ai = r < .32 ? 'stingW' : r < .52 && bats < 5 ? 'spawnW' : r < .78 ? 'diveW' : 'acidW'; e.aT = e.ai === 'diveW' ? .8 : .6; e.n = 0; e.tx = P.x; sfx('tele'); } }
  else if (e.ai === 'stingW') { if (e.aT <= 0) { if (e.n < 3) { const aim = Math.atan2(P.y - 12 - (e.y - 11), dx); for (let i = 0; i < 5; i++) { const a = aim + (i - 2) * .16; IFW.eb.push({ x: e.x, y: e.y - 11, vx: Math.cos(a) * 110, vy: Math.sin(a) * 110, dm: 14, c: '#ffd24a' }); } sfx('swing'); e.n++; e.aT = .3; } else { e.ai = 'fly'; e.aT = 1.5 + Math.random() * .6; } } }
  else if (e.ai === 'spawnW') { if (e.aT <= 0) { for (let i = 0; i < 3; i++) { const b = mkEn('zbat', .05 + i * .15); b.x = constrain(e.x + (i - 1) * 14, 12, 276); b.y = e.y - 6; b.hp = b.mhp = Math.round(b.mhp * ifWaveK(IFW.wave)); En.push(b); } sfx('tele'); e.ai = 'fly'; e.aT = 2; } }
  else if (e.ai === 'diveW') { e.y += (GY - 46 - e.y) * Math.min(1, dt * 4); if (e.aT <= 0) { e.ai = 'dive'; e.dd = Math.sign(e.tx - e.x) || e.face; e.aT = 1.1; sfx('swing3'); } }
  else if (e.ai === 'dive') { e.x += e.dd * 175 * dt; e.y += (GY - 8 - e.y) * Math.min(1, dt * 9); if (P.inv <= 0 && Math.abs(P.x - e.x) < 16 && P.y > GY - 24) hitPlayer(24);
    if (Math.random() < .6) parts.push({ x: e.x - e.dd * 12, y: e.y - 8, vx: -e.dd * 40, vy: -10, l: .4, m: .4, c: '#c8a030', s: 2, g: 0 });
    if (e.aT <= 0 || e.x < 14 || e.x > 274) { e.x = constrain(e.x, 14, 274); e.ai = 'fly'; e.aT = 1.4 + Math.random() * .6; sh = Math.max(sh, 3); } }
  else if (e.ai === 'acidW') { if (e.aT <= 0) { for (let i = 0; i < 5; i++) IFW.acid.push({ k: 'ball', x0: e.x, y0: e.y - 6, tx: constrain(P.x + (i - 2) * 22 + (Math.random() - .5) * 8, 10, 278), T: .8 + i * .08, t: 0 }); sfx('swing'); e.ai = 'fly'; e.aT = 1.8; } }
}
function ifTankAI(e, dt, dx, ad) {                                         // 攻城砲車「破城」
  e.aT -= dt * (e.hp < e.mhp * .5 ? 1.3 : 1);
  if (e.ai === 'roll') { e.d = Math.sign(dx) || 1; e.face = e.d; e.v = ad < 50 ? -8 : ad > 110 ? 12 : 0;
    if (e.aT <= 0) { const r = Math.random(); e.ai = r < .35 ? 'shellW' : r < .68 ? 'mgW' : 'ramW'; e.aT = e.ai === 'ramW' ? .9 : .7; e.n = 0; e.v = 0; e.mh = Math.random() < .5 ? GY - 6 : GY - 30; sfx('tele'); } }
  else if (e.ai === 'shellW') { e.v = 0; if (e.aT <= 0) { if (e.n < 3) { for (let i = 0; i < 2; i++) IFW.rocks.push({ k: 'rock', x0: e.x + e.face * 10, y0: GY - 34, tx: constrain(P.x + (Math.random() - .5) * 50, 12, 276), T: 1 + Math.random() * .3, t: 0 }); sfx('boom'); sh = Math.max(sh, 3); e.n++; e.aT = .45; } else { e.ai = 'roll'; e.aT = 2 + Math.random(); } } }
  else if (e.ai === 'mgW') { e.v = 0; if (e.aT <= 0) { e.ai = 'mg'; e.aT = 1.6; e.mt = 0; } }
  else if (e.ai === 'mg') { e.v = 0; e.mt -= dt; if (e.mt <= 0) { e.mt = .09; IFW.eb.push({ x: e.x + e.face * 18, y: e.mh + (Math.random() - .5) * 3, vx: e.face * 210, vy: 0, dm: 9, c: '#ffb02e', sm: 1 }); sfx('swing'); } if (e.aT <= 0) { e.ai = 'roll'; e.aT = 1.8 + Math.random(); } }
  else if (e.ai === 'ramW') { e.v = 0; e.d = Math.sign(dx) || 1; e.face = e.d; if (e.aT <= 0) { e.ai = 'ram'; e.aT = 1; sfx('swing3'); } }
  else if (e.ai === 'ram') { e.v = 150; if (Math.random() < .6) parts.push({ x: e.x - e.d * 16, y: GY - 2, vx: -e.d * 40, vy: -20, l: .4, m: .4, c: '#8a7060', s: 2, g: 60 });
    if (P.inv <= 0 && Math.abs(e.x - P.x) < 20 && P.y > GY - 26) hitPlayer(30);
    if (e.aT <= 0 || e.x <= 18 || e.x >= 270) { e.ai = 'roll'; e.aT = 1.6; sh = Math.max(sh, 6); sfx('boom'); burst(e.x + e.d * 16, GY - 8, 30, ['#8a7060', '#ffd24a'], 90); } }
}
function ifMechAI(e, dt, dx, ad) {                                         // 原型機「F-00」
  e.face = Math.sign(dx) || 1; e.aT -= dt * (e.hp < e.mhp * .5 ? 1.4 : 1); e.v = 0; e.d = 0;
  if (e.ai === 'idle') { e.d = ad > 80 ? e.face : ad < 40 ? -e.face : 0; e.v = 34;
    if (e.aT <= 0) { const r = Math.random(); e.ai = r < .28 ? 'lasW' : r < .52 ? 'jumpW' : r < .76 ? 'misW' : 'dashW'; e.aT = e.ai === 'lasW' ? .85 : .55; e.n = 0; e.v = 0; e.d = 0; e.ly = Math.random() < .5 ? GY - 6 : GY - 30; sfx('tele'); } }
  else if (e.ai === 'lasW') { if (e.aT <= 0) { e.ai = 'las'; e.aT = .5; IFW.las.push({ y: e.ly, t: .45, T: .45, dm: 28, c: '#ff3a4a' }); sfx('boom'); sh = Math.max(sh, 4); } }
  else if (e.ai === 'las') { if (e.aT <= 0) { e.n++; if (e.n < (e.hp < e.mhp * .5 ? 2 : 1)) { e.ai = 'lasW'; e.aT = .6; e.ly = e.ly === GY - 6 ? GY - 30 : GY - 6; } else { e.ai = 'idle'; e.aT = 1.4 + Math.random() * .6; } } }
  else if (e.ai === 'jumpW') { if (e.aT <= 0) { e.ai = 'jump'; e.jx0 = e.x; e.jx1 = constrain(P.x, 16, 272); e.jt = 0; sfx('swing3'); } }
  else if (e.ai === 'jump') { e.jt += dt / .7; const u = Math.min(1, e.jt); e.x = e.jx0 + (e.jx1 - e.jx0) * u; e.y = GY - Math.sin(u * Math.PI) * 60;
    if (u >= 1) { e.y = GY; e.ai = 'idle'; e.aT = 1.3; sh = 8; sfx('boom'); for (const s2 of [-1, 1]) IFW.rocks.push({ k: 'wave', x: e.x + s2 * 10, d: s2, t: 1.5 }); if (P.inv <= 0 && Math.abs(P.x - e.x) < 20 && P.y > GY - 20) hitPlayer(26); burst(e.x, GY - 4, 40, ['#c8d0e0', '#ff3a4a', '#ffffff'], 100); } }
  else if (e.ai === 'misW') { if (e.aT <= 0) { for (let i = 0; i < 4; i++) IFW.eb.push({ x: e.x, y: e.y - 28, vx: (i - 1.5) * 40, vy: -90, dm: 16, c: '#ff5a3a', hm: 1, life: 3.2, ac: .3 + i * .1 }); sfx('swing'); e.ai = 'idle'; e.aT = 1.6; } }
  else if (e.ai === 'dashW') { if (e.aT <= 0) { e.ai = 'dash'; e.dd = e.face; e.aT = .45; sfx('swing3'); } }
  else if (e.ai === 'dash') { e.x += e.dd * 260 * dt; if (P.inv <= 0 && Math.abs(P.x - e.x) < 12 && P.y > GY - 28) hitPlayer(22);
    parts.push({ x: e.x, y: e.y - 15, vx: 0, vy: 0, l: .2, m: .2, c: '#ff3a4a', s: 3, g: 0 });
    if (e.aT <= 0 || e.x < 14 || e.x > 274) { e.x = constrain(e.x, 14, 274); e.n++; if (e.n < 3) { e.ai = 'dashW'; e.aT = .28; e.face = Math.sign(P.x - e.x) || 1; } else { e.ai = 'idle'; e.aT = 1.5; } } }
}

// ---------- 教堂博士（大幅強化） ----------
function docSay(e, s) { pops.push({ x: e.x, y: e.y - 44, t: 0, s, c: '#ff8a9a' }); }
function docSummon(e, n) {
  const pool = ['zs', 'zd', 'zf', 'zbat'].concat(IFS.ct > 40 ? ['zber', 'zac'] : []).concat(IFS.ct > 80 ? ['zspl', 'zber'] : []);
  for (let i = 0; i < n; i++) { const m = mkEn(pool[Math.floor(Math.random() * pool.length)], .5 + i * .3); m.x = i % 2 ? 272 : 16; m.hp = m.mhp = Math.round(m.mhp * (1 + IFS.ct / 45) * ifWaveK(Math.max(1, IFW.fallWave || 1))); m.spd = 1 + Math.min(.5, IFS.ct / 200); if (IFS.ct > 60 && Math.random() < .35) ifElite(m); En.push(m); }
  sfx('tele');
}
function docForm(e, f) {
  sh = 12; FL = Math.max(FL || 0, .5); sfx('boom'); burst(e.x, e.y - 16, 120, ['#ff3a4a', '#46ff9a', '#ffffff', '#1a0a10'], 150);
  if (f === 2) { BN = '博士・第二形態「解剖者」'; docSay(e, '玩夠了。接下來，是解剖的時間。'); docSummon(e, 3); }
  else { BN = '博士・最終形態「神之手」'; docSay(e, '跪下。在神的面前。'); const tp = ['zq', 'zt', 'zx'][Math.floor(Math.random() * 3)], b = mkEn(tp, 1.5); b.x = e.x < 144 ? 250 : 40; b.hp = b.mhp = Math.round(b.mhp * .6 * ifWaveK(Math.max(1, IFW.fallWave || 1))); if (b.arm) b.arm = b.armMax = Math.round(b.armMax * .6); En.push(b); }
  bannerT = 2.4; e.ai = 'ring'; e.aT = .3; e.n = 0;
}
const DOC_SK = [
  ['spread', 0], ['rain', 0], ['vanish', 0], ['wave', 0], ['laser', 0], ['pillar', 0],
  ['ring', 15], ['clone', 25], ['mine', 35], ['meteor', 55], ['summon', 0]];
const DOC_L = { spread: '注射開始。', rain: '跪下吧。', vanish: '你看不見我。', wave: '一個也別想逃。', laser: '手術刀，不只一把。', pillar: '從腳底腐爛吧。', ring: '包圍。', clone: '哪一個才是我？', mine: '小心腳下。', meteor: '下雨了呢。', summon: '出來吧，我的作品們。' };
function docPick(e) {
  const sum = En.filter(m => m.tp !== 'zdoc').length;
  const opts = DOC_SK.filter(([n, c]) => IFS.ct >= c && n !== e.last && !(n === 'summon' && sum >= 5));
  const n = opts[Math.floor(Math.random() * opts.length)][0];
  e.ai = n; e.last = n; e.n = 0; e.aT = n === 'laser' ? .85 : n === 'clone' ? .4 : .55; docSay(e, DOC_L[n]);
  if (n === 'laser') { e.ly = Math.random() < .5 ? GY - 6 : GY - 30; e.lc = e.f2 ? 2 : 1; }
}
function docNext(e, idle) {
  const ch = e.f3 ? .65 : e.f2 ? .45 : .15;
  if (!e.chain && Math.random() < ch) { e.chain = 1; docPick(e); e.aT = Math.max(.3, e.aT * .7); }
  else { e.chain = 0; e.ai = 'idle'; e.aT = idle; }
}
docIfAI = function (e, dt) {
  const ct = IFS.ct, k = Math.min(3.2, 1 + ct / 28), dx = P.x - e.x;
  e.dt = 9; e.v = 0; e.d = 0; e.face = Math.sign(dx) || 1;
  e.aT -= dt * (e.ai === 'idle' ? k : Math.min(1.5, k));                // 招式間隔隨時間大幅縮短，但預警時間最多快 1.5 倍
  if (!e.f2 && ct >= 55) { e.f2 = 1; docForm(e, 2); }
  if (!e.f3 && ct >= 120) { e.f3 = 1; docForm(e, 3); }
  e.minT = (e.minT == null ? 12 : e.minT) - dt;
  if (e.minT <= 0) { e.minT = Math.max(6, 15 - ct / 12); if (En.filter(m => m.tp !== 'zdoc').length < 6) docSummon(e, e.f3 ? 3 : 2); }
  if (e.f3) { e.rainT = (e.rainT || 0) - dt; if (e.rainT <= 0) { e.rainT = .85; IFW.rn.push({ x: constrain(P.x + (Math.random() - .5) * 70, 12, 276), t: .8 }); } }
  const S = e.ai;
  if (S === 'idle') { e.pose = 0; e.vis = Math.min(1, e.vis + dt * 3); e.x += (Math.abs(dx) < 60 ? -Math.sign(dx) : Math.abs(dx) > 120 ? Math.sign(dx) : 0) * (e.f2 ? 55 : 35) * dt; e.x = constrain(e.x, 20, 268);
    if (e.aT <= 0) docPick(e); return; }
  if (S === 'spread') { e.pose = 1; if (e.aT <= 0) { if (e.n < (e.f2 ? 4 : 3)) { const n = 6 + Math.floor(k), aim = Math.atan2(P.y - 14 - (e.y - 18), dx);
        for (let i = 0; i < n; i++) { const a = aim + (i - (n - 1) / 2) * .15; IFW.eb.push({ x: e.x, y: e.y - 18, vx: Math.cos(a) * 105, vy: Math.sin(a) * 105, dm: 18, c: '#46ff9a' }); } sfx('swing'); e.n++; e.aT = .3; } else docNext(e, 1.3); } }
  else if (S === 'rain') { e.pose = 2; if (e.aT <= 0) { const n = 6 + Math.floor(k * 2); for (let i = 0; i < n; i++) IFW.rn.push({ x: constrain(P.x + (Math.random() - .5) * 150, 12, 276), t: .8 + Math.random() * .25 }); IFW.rn.push({ x: P.x, t: .85 }); sfx('tele'); docNext(e, 1.4); } }
  else if (S === 'vanish') { if (e.n === 0) { e.vis -= dt * 4; if (e.vis <= 0) { e.vis = 0; e.x = constrain(P.x - (P.face || 1) * 30, 16, 272); e.n = 1; e.aT = .45; } }
    else if (e.n === 1) { e.vis = Math.min(1, e.vis + dt * 6); e.pose = 2; if (e.aT <= 0) { e.n = 2; e.aT = .25; sfx('swing3'); if (Math.abs(P.x - e.x) < 38 && P.y > GY - 26 && P.inv <= 0) hitPlayer(30); burst(e.x + e.face * 16, e.y - 14, 26, ['#ff3a4a', '#ffffff'], 80); } }
    else if (e.aT <= 0) { e.vc = (e.vc || 0) + 1; if (e.f2 && e.vc < 2) { e.n = 0; e.aT = .2; } else { e.vc = 0; docNext(e, 1.2); } } }
  else if (S === 'wave') { e.pose = 2; if (e.aT <= 0) { if (e.n < (e.f2 ? 2 : 1)) { for (const s2 of [-1, 1]) IFW.rocks.push({ k: 'wave', x: e.x + s2 * 10, d: s2, t: 1.8 }); sh = 6; sfx('boom'); e.n++; e.aT = .55; } else docNext(e, 1.3); } }
  else if (S === 'laser') { e.pose = 1; if (e.aT <= 0) { IFW.las.push({ y: e.ly, t: .45, T: .45, dm: 30, c: '#ff3a4a' }); sh = Math.max(sh, 5); sfx('boom'); e.lc--; if (e.lc > 0) { e.ly = e.ly === GY - 6 ? GY - 30 : GY - 6; e.aT = .7; } else docNext(e, 1.3); } }
  else if (S === 'pillar') { e.pose = 4; if (e.aT <= 0) { const dirs = e.f2 ? [-1, 1] : [Math.sign(dx) || 1];
      for (const d of dirs) for (let i = 0; i < 16; i++) { const x = e.x + d * (16 + i * 17); if (x < 6 || x > 282) break; IFW.pil.push({ x, w: i * .11, t: .5, T: .5, up: 0 }); }
      sfx('tele'); docNext(e, 1.5); } }
  else if (S === 'ring') { e.pose = 4; if (e.aT <= 0) { if (e.n < (e.f2 ? 3 : 2)) { const n = 14 + Math.floor(k * 2), off = e.n * .5 / n * Math.PI * 2; for (let i = 0; i < n; i++) { const a = off + i / n * Math.PI * 2; IFW.eb.push({ x: e.x, y: e.y - 18, vx: Math.cos(a) * 72, vy: Math.sin(a) * 72, dm: 16, c: '#ff5a8a' }); } sfx('swing3'); e.n++; e.aT = .4; } else docNext(e, 1.3); } }
  else if (S === 'clone') { e.pose = 2; if (e.n === 0) { e.n = 1; const n = e.f2 ? 3 : 2; for (let i = 0; i < n; i++) { const d = i % 2 ? -1 : 1; IFW.cln.push({ x: d > 0 ? -8 : 296, d, w: .7 + i * .45, t: 0, hit: false }); } }
    if (e.aT <= 0) docNext(e, 1.6); }
  else if (S === 'mine') { e.pose = 4; if (e.aT <= 0) { const n = 5 + (e.f2 ? 3 : 0); for (let i = 0; i < n; i++) { let x = 14 + Math.random() * 260, g = 0; while (Math.abs(x - P.x) < 20 && g++ < 8) x = 14 + Math.random() * 260; IFW.mines.push({ x, arm: .7, t: 7, b: 0 }); } sfx('tele'); docNext(e, 1.2); } }
  else if (S === 'meteor') { e.pose = 2; e.mt = (e.mt || 0) - dt; if (e.n === 0) { e.n = 1; e.aT = 2.2; e.mc = 0; }
    if (e.mt <= 0) { e.mt = .08; e.mc++; IFW.rn.push({ x: e.mc % 4 ? 12 + Math.random() * 264 : constrain(P.x, 12, 276), t: .75 }); }
    if (e.aT <= 0) docNext(e, 1.4); }
  else if (S === 'summon') { e.pose = 4; if (e.aT <= 0) { docSummon(e, e.f2 ? 3 : 2); docNext(e, 1.6); } }
  else { e.ai = 'idle'; e.aT = 1; }
};

// ---------- 每幀：新 AI、傷害修正、死亡效果、各種彈幕與機關 ----------
function ifDeath(e) {
  if (e._dead) return; e._dead = 1;
  if (isBoss(e) && e.tp !== 'zb') IFS.kill += 490;                         // 新 BOSS 也是 500 分
  if (e.elite) IFS.kill += 40;
  if (IFW.ups.phx) P.en = Math.min(P.men, P.en + IFW.ups.phx);
  if (e.tp === 'zspl') for (let i = 0; i < 2; i++) { const m = mkEn('zd', .05); m.x = constrain(e.x + (i ? 8 : -8), 12, 276); m.hp = m.mhp = Math.round(e.mhp * .3); m.spd = e.spd || 1; En.push(m); }
  if (IFW.ups.boom && e.tp !== 'zdoc') { const dm = Math.round(P.atk * IFW.ups.boom); burst(e.x, e.y - e.h / 2, 30, ['#ff6a1f', '#ffd24a', '#ffffff'], 90); sh = Math.max(sh, 3);
    for (const o of En) if (o !== e && o.st <= 0 && o.hp > 0 && Math.abs(o.x - e.x) < 28) { o.hp -= dm; o.f = .12; pops.push({ x: o.x, y: o.y - o.h - 6, t: 0, s: '殉爆 ' + dm, c: '#ffb02e' }); } }
}
function ifDmgMods() {
  let heal = 0; const hits = [];
  for (const e of En) { if (e.st > 0 || e._h2 === undefined || e.hp >= e._h2) continue; hits.push([e, e._h2 - e.hp]); }
  for (const [e, dmg] of hits) {
    let d = dmg;
    if (e.tp === 'zt' && e.arm > 0) { const ab = d * .6; e.arm -= ab; e.hp += ab; d -= ab;
      if (e.arm <= 0) { pops.push({ x: e.x, y: e.y - 40, t: 0, s: '裝甲破碎！', c: '#ffd24a' }); burst(e.x, e.y - 14, 60, ['#9aa4b0', '#5a6470', '#ffffff'], 110); sh = 6; sfx('boom'); } }
    let ex = 0;
    if (IFW.ups.last && P.hp < P.mhp * .4) ex += d * IFW.ups.last;
    if (IFW.ups.giant && (isBoss(e) || e.elite || e.tp === 'zdoc')) ex += d * IFW.ups.giant;
    if (typeof ifExtraDmg === 'function') ex += d * ifExtraDmg(e);
    if (ex > 0) { e.hp -= ex; d += ex; }
    if (typeof ifOnHit === 'function') ifOnHit(e, d);
    if (IFW.ups.steal) heal += d * IFW.ups.steal;
    if (IFW.ups.exec && e.hp > 0 && !isBoss(e) && e.tp !== 'zdoc' && e.hp < e.mhp * IFW.ups.exec) { e.hp = 0; pops.push({ x: e.x, y: e.y - e.h - 12, t: 0, s: '處決', c: '#ff5a5a' }); }
    if (IFW.ups.chain && Math.random() < IFW.ups.chain) {
      const tg = En.filter(o => o !== e && o.st <= 0 && o.hp > 0 && Math.abs(o.x - e.x) < 70).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x)).slice(0, 2);
      let px = e.x, py = e.y - e.h / 2;
      for (const o of tg) { const cd = Math.max(1, Math.round(Math.max(d * .5, P.atk * .5))); o.hp -= cd; o.f = .12; IFW.zap.push({ x1: px, y1: py, x2: o.x, y2: o.y - o.h / 2, t: .2 }); px = o.x; py = o.y - o.h / 2; pops.push({ x: o.x, y: o.y - o.h - 6, t: 0, s: '⚡' + cd, c: '#9fe8ff' }); }
      if (tg.length) sfx('swing');
    }
  }
  if (heal > 0) P.hp = Math.min(P.mhp, P.hp + Math.min(heal, P.mhp * .06));
}
function ifHaz2(dt) {
  const church = IFW.ph === 'church';
  // 戰況
  if (IFW.mod && (IFW.ph === 'fight')) { IFW.modT += dt;
    if (IFW.mod === 'fog' && IFW.modT > 4.5) { IFW.modT = 0; IFW.gas.push({ x: 20 + Math.random() * 248, t: 5, r: 20 }); }
    if (IFW.mod === 'shell' && IFW.modT > 3) { IFW.modT = 0; const fromL = Math.random() < .5; IFW.rocks.push({ k: 'rock', x0: fromL ? -10 : 298, y0: GY - 70, tx: constrain(P.x + (Math.random() - .5) * 40, 12, 276), T: 1.15, t: 0 }); } }
  // 敵方子彈
  for (let i = IFW.eb.length - 1; i >= 0; i--) { const b = IFW.eb[i];
    if (b.hm && !b.ref) { b.life -= dt; b.ac -= dt;
      if (b.ac <= 0) { const a = Math.atan2(P.y - 12 - b.y, P.x - b.x), cur = Math.atan2(b.vy, b.vx); let da = a - cur; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; const na = cur + constrain(da, -2.4 * dt, 2.4 * dt); b.vx = Math.cos(na) * 125; b.vy = Math.sin(na) * 125; } else b.vy += 60 * dt;
      if (Math.random() < .5) parts.push({ x: b.x, y: b.y, vx: 0, vy: 0, l: .25, m: .25, c: '#8a8a8a', s: 2, g: -10 });
      if (b.life <= 0) { IFW.eb.splice(i, 1); burst(b.x, b.y, 8, ['#ff6a1f', '#ffd24a'], 40); continue; } }
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (!b.ref && (P.pr || 0) > 0 && Math.abs(b.x - P.x) < 16 && Math.abs(b.y - (P.y - 14)) < 18) {
      let tg = null, best = 1e9; for (const e of En) if (e.st <= 0 && e.hp > 0) { const dd = Math.abs(e.x - b.x) + (e.tp === 'zdoc' || isBoss(e) ? -60 : 0); if (dd < best) { best = dd; tg = e; } }
      const a = tg ? Math.atan2(tg.y - tg.h / 2 - b.y, tg.x - b.x) : (P.face > 0 ? 0 : Math.PI); b.ref = true; b.hm = 0; b.vx = Math.cos(a) * 170; b.vy = Math.sin(a) * 170;
      try { parrySuccess('bullet'); } catch (err) {} continue; }
    if (b.ref) { let hit = null; for (const e of En) if (e.st <= 0 && Math.abs(e.x - b.x) < e.w / 2 + 4 && Math.abs((e.y - e.h / 2) - b.y) < e.h / 2 + 6) { hit = e; break; }
      if (hit) { IFW.eb.splice(i, 1); hit.hp -= Math.round(P.atk * 2.2); hit.f = .12; if (hit.tp === 'zdoc') { IFS.church += 100; pops.push({ x: hit.x, y: hit.y - 36, t: 0, s: '反彈 +100', c: '#9fe8ff' }); } continue; } }
    else if (P.inv <= 0 && Math.abs(b.x - P.x) < 4 && Math.abs(b.y - (P.y - 12)) < 12) { IFW.eb.splice(i, 1); hitPlayer(b.dm || 14); continue; }
    if (b.x < -20 || b.x > W + 20 || b.y < -30 || b.y > GY + 2) { if (b.y > GY + 2) burst(b.x, GY - 1, 4, [b.c || '#46ff9a'], 30); IFW.eb.splice(i, 1); } }
  // 酸液
  for (let i = IFW.acid.length - 1; i >= 0; i--) { const a = IFW.acid[i];
    if (a.k === 'ball') { a.t += dt; if (a.t >= a.T) { a.k = 'pool'; a.x = a.tx; a.t = 3.5; a.tick = 0; burst(a.x, GY - 3, 14, ['#9fff3a', '#5aaa1a'], 50); if (Math.abs(P.x - a.x) < 10 && P.y > GY - 14 && P.inv <= 0) hitPlayer(12); } }
    else { a.t -= dt; a.tick -= dt; if (a.tick <= 0 && Math.abs(P.x - a.x) < 14 && P.y > GY - 6 && P.inv <= 0) { a.tick = .5; hitPlayer(7); } if (a.t <= 0) IFW.acid.splice(i, 1); } }
  // 雷射
  for (let i = IFW.las.length - 1; i >= 0; i--) { const L = IFW.las[i]; L.t -= dt;
    if (!L.hit && P.inv <= 0 && Math.abs((P.y - 12) - L.y) < 10) { L.hit = true; hitPlayer(L.dm); }
    if (L.t <= 0) IFW.las.splice(i, 1); }
  // 毒柱
  for (let i = IFW.pil.length - 1; i >= 0; i--) { const p = IFW.pil[i];
    if (p.w > 0) { p.w -= dt; continue; } p.t -= dt;
    if (p.t <= 0 && !p.up) { p.up = .35; burst(p.x, GY - 6, 12, ['#46ff9a', '#b8ffd8', '#1a6a3a'], 70); if (Math.abs(P.x - p.x) < 8 && P.y > GY - 22 && P.inv <= 0) hitPlayer(22); }
    if (p.up) { p.up -= dt; if (p.up <= 0) IFW.pil.splice(i, 1); } }
  // 分身突刺
  for (let i = IFW.cln.length - 1; i >= 0; i--) { const c = IFW.cln[i];
    if (c.w > 0) { c.w -= dt; continue; } c.t += dt; c.x += c.d * 240 * dt;
    if (!c.hit && P.inv <= 0 && Math.abs(P.x - c.x) < 10 && P.y > GY - 16) { c.hit = true; hitPlayer(26); }
    if (c.x < -20 || c.x > 308) IFW.cln.splice(i, 1); }
  // 毒雷
  for (let i = IFW.mines.length - 1; i >= 0; i--) { const m = IFW.mines[i]; m.arm -= dt; m.t -= dt;
    if ((m.arm <= 0 && Math.abs(P.x - m.x) < 12 && P.y > GY - 16) || m.t <= 0) { IFW.mines.splice(i, 1); sfx('boom'); sh = Math.max(sh, 4); burst(m.x, GY - 4, 36, ['#46ff9a', '#ffd24a', '#1a2a1a'], 90);
      if (Math.abs(P.x - m.x) < 22 && P.y > GY - 24 && P.inv <= 0) hitPlayer(22); IFW.gas.push({ x: m.x, t: 3, r: 16 }); } }
  for (let i = IFW.zap.length - 1; i >= 0; i--) { IFW.zap[i].t -= dt; if (IFW.zap[i].t <= 0) IFW.zap.splice(i, 1); }
  // 守護劍環
  if (IFW.ups.orbit) { const n = IFW.ups.orbit;
    for (let j = 0; j < n; j++) { const a = t * 4 + j / n * Math.PI * 2, bx = P.x + Math.cos(a) * 20, by = P.y - 12 + Math.sin(a) * 12;
      for (const e of En) if (e.st <= 0 && e.hp > 0 && (e.oc || 0) <= 0 && Math.abs(e.x - bx) < e.w / 2 + 5 && Math.abs((e.y - e.h / 2) - by) < e.h / 2 + 5) { const dm = Math.max(1, Math.round(P.atk * .55)); e.hp -= dm; e.f = .1; e.oc = .35; pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: '' + dm, c: '#c8e8ff' }); } }
    for (const e of En) if (e.oc > 0) e.oc -= dt; }
  if (IFW.ups.regen && P.hp > 0) P.hp = Math.min(P.mhp, P.hp + IFW.ups.regen * dt);
  // 精英：再生／狂暴接觸
  for (const e of En) if (e.st <= 0 && e.elite && e.hp > 0) {
    if (e.elite === 'regen') e.hp = Math.min(e.mhp, e.hp + e.mhp * .035 * dt);
    if (e.elite === 'rage' && P.inv <= 0 && Math.abs(e.x - P.x) < e.w / 2 + 3 && Math.abs((e.y - e.h / 2) - (P.y - 10)) < e.h / 2 + 9) hitPlayer(26);
  }
  // 教堂：形態加分
  if (church) { const D = En.find(m => m.tp === 'zdoc'); if (D && D.f2) IFS.church += (D.f3 ? 25 : 10) * dt; }
}
const _updEnemiesP2 = updEnemies;
updEnemies = function (dt) {
  if (!IFW.on) return _updEnemiesP2(dt);
  for (const e of En) if (e.st <= 0) { if (IF_AI2.includes(e.tp)) ifAI2(e, dt); else if (e.tp === 'zdoc' && IFW.ph === 'church') docIfAI(e, dt); }   // 博士 AI 之前沒有被呼叫到，這裡接上
  ifDmgMods();
  for (let g = 0; g < 4; g++) { const dy = En.filter(e => e.st <= 0 && e.hp <= 0 && !e._dead); if (!dy.length) break; dy.forEach(ifDeath); }
  _updEnemiesP2(dt);
  ifHaz2(dt);
  for (const e of En) e._h2 = e.hp;
};
// 舊敵人的速度倍率（AI 每幀設定速度，之後再乘）
const _ifEnemyAIP2 = ifEnemyAI;
ifEnemyAI = function (e, dt) { const r = _ifEnemyAIP2(e, dt); if (e.spd && e.tp !== 'zb' && e.tp !== 'zdoc') e.v *= e.spd; return r; };

// ---------- 外觀 ----------
const _enDraw1P2 = enDraw1;
enDraw1 = function (e) {
  if (!IF_AI2.includes(e.tp)) return _enDraw1P2(e);
  const x = Math.floor(e.x), y = Math.floor(e.y), f = e.f > 0, W2 = c => f ? '#ffffff' : c, a = drawingContext, d = e.d || e.face || 1, bob = Math.round(Math.sin(e.ph) * .6);
  if (e.tp === 'zf') {                                                   // 火焰兵：防火衣、背後燃料罐、噴嘴
    R(null, x - 4, y - 14 + bob, 8, 12, W2('#6a4a2a')); R(null, x - 3, y - 19 + bob, 7, 6, W2('#3a3028')); R(null, x - 1 + d * 2, y - 17 + bob, 3, 2, '#ffb02e');
    R(null, x - d * 5 - (d > 0 ? 3 : 0), y - 16 + bob, 4, 11, W2('#8a2a1a')); R(null, x - d * 5 - (d > 0 ? 3 : 0), y - 16 + bob, 4, 1, '#ff6a3a');
    R(null, x + d * 4 - (d < 0 ? 7 : 0), y - 10 + bob, 7, 2, '#5a5a5a');
    if (e.fw > 0) { a.globalAlpha = .5 + .5 * Math.sin(t * 40); R(null, x + d * 10 - 2, y - 11, 4, 4, '#ffd24a'); a.globalAlpha = .25; fill('#ff6a1f'); triangle(x + d * 10, y - 10, x + d * 44, y - 20, x + d * 44, y); a.globalAlpha = 1; }
    R(null, x - 3, y - 2, 2, 2, '#1a1410'); R(null, x + 1, y - 2, 2, 2, '#1a1410');
  } else if (e.tp === 'zbat') {                                          // 飛行偵察蟲
    const up = Math.sin(e.ph * 3) > 0, warn = e.dw > 0;
    R(null, x - 3, y - 6, 6, 5, W2(warn ? '#8a2a3a' : '#4a2a3a')); R(null, x + d * 2 - (d < 0 ? 1 : 0), y - 5, 1, 1, '#ff3a3a'); R(null, x - 1, y - 1, 2, 2, '#2a1a20');
    if (up) { R(null, x - 9, y - 9, 6, 2, W2('#6a4a5a')); R(null, x + 3, y - 9, 6, 2, W2('#6a4a5a')); } else { R(null, x - 8, y - 4, 5, 3, W2('#6a4a5a')); R(null, x + 3, y - 4, 5, 3, W2('#6a4a5a')); }
    if (warn) { a.globalAlpha = .5; noFill(); stroke('#ff3a3a'); strokeWeight(1); ellipse(x, y - 4, 16, 12); noStroke(); a.globalAlpha = 1; }
  } else if (e.tp === 'zber') {                                          // 狂戰士：巨大的上半身，暴走時發紅
    const rg = e.rg, c1 = rg ? '#8a2a2a' : '#6a5a4a', sx = rg ? Math.round(Math.sin(t * 30)) : 0;
    R(null, x - 6 + sx, y - 17 + bob, 12, 11, W2(c1)); R(null, x - 3 + sx, y - 21 + bob, 6, 5, W2('#5a4a3a')); R(null, x + d * 1 + sx, y - 19 + bob, 2, 1, rg ? '#ffff6a' : '#ff3a3a');
    R(null, x - 9 + sx, y - 16 + bob, 3, 10, W2(c1)); R(null, x + 6 + sx, y - 16 + bob, 3, 10, W2(c1)); R(null, x - 4, y - 6, 3, 6, '#3a2a20'); R(null, x + 1, y - 6, 3, 6, '#3a2a20');
    if (rg) { a.globalAlpha = .25 + .15 * Math.sin(t * 12); R(null, x - 10, y - 23, 20, 23, '#ff2a2a'); a.globalAlpha = 1; }
  } else if (e.tp === 'zac') {                                           // 酸液吐手：駝背、背上發光的酸囊
    R(null, x - 4, y - 12, 8, 10, W2('#4a5a3a')); R(null, x + d * 2 - 3, y - 15, 6, 5, W2('#5a6a48')); R(null, x + d * 4, y - 13, 1, 1, '#ffff6a');
    a.globalAlpha = .7 + .3 * Math.sin(t * 5 + e.ph); R(null, x - d * 4 - 3, y - 15, 6, 6, '#9fff3a'); a.globalAlpha = 1; R(null, x - d * 4 - 2, y - 14, 2, 2, '#e8ffb0');
    R(null, x - 3, y - 2, 2, 2, '#1a2014'); R(null, x + 1, y - 2, 2, 2, '#1a2014');
  } else if (e.tp === 'zspl') {                                          // 分裂體：雙頭肉塊
    const w = 14 + Math.round(Math.sin(e.ph) * 1.5);
    R(null, x - w / 2, y - 11, w, 10, W2('#7a4a5a')); R(null, x - w / 2 + 1, y - 11, w - 2, 1, '#9a6a7a'); R(null, x - 1, y - 11, 2, 9, '#4a2a3a');
    R(null, x - 6, y - 15, 5, 4, W2('#8a5a6a')); R(null, x + 1, y - 15, 5, 4, W2('#8a5a6a')); R(null, x - 4, y - 14, 1, 1, '#ff3a3a'); R(null, x + 3, y - 14, 1, 1, '#ff3a3a');
    R(null, x - 5, y - 1, 3, 1, '#2a1a20'); R(null, x + 2, y - 1, 3, 1, '#2a1a20');
  } else if (e.tp === 'zq') {                                            // 蜂后
    const fl = Math.sin(t * 30) > 0, fc = e.face || 1;
    a.globalAlpha = .45; fill('#e8f0ff'); if (fl) { ellipse(x - 12, y - 22, 20, 8); ellipse(x + 12, y - 22, 20, 8); } else { ellipse(x - 11, y - 16, 18, 6); ellipse(x + 11, y - 16, 18, 6); } a.globalAlpha = 1;
    R(null, x - 10, y - 18, 20, 12, W2('#3a2a1a')); for (let i = 0; i < 3; i++) R(null, x - 9 + i * 7, y - 18, 3, 12, W2('#c8a030'));
    R(null, x - fc * 14 - 3, y - 14, 6, 6, W2('#3a2a1a')); R(null, x - fc * 18 - 1, y - 11, 3, 2, '#c8a030');
    R(null, x + fc * 8 - 4, y - 22, 9, 8, W2('#4a3a2a')); R(null, x + fc * 10 - 1, y - 20, 2, 2, '#ff3a3a'); R(null, x + fc * 7, y - 20, 2, 2, '#ff3a3a');
    R(null, x + fc * 8 - 3, y - 26, 1, 4, '#c8a030'); R(null, x + fc * 11, y - 26, 1, 4, '#c8a030');
    if (e.ai && e.ai.endsWith('W')) { a.globalAlpha = .3 + .3 * Math.sin(t * 20); noFill(); stroke('#ffd24a'); strokeWeight(1); ellipse(x, y - 14, 44, 30); noStroke(); a.globalAlpha = 1; }
  } else if (e.tp === 'zt') {                                            // 攻城砲車
    const fc = e.face || -1, sx = e.ai && e.ai.endsWith('W') ? Math.round(Math.sin(t * 40)) : 0;
    R(null, x - 17 + sx, y - 8, 34, 7, '#2a2a24'); for (let i = 0; i < 6; i++) R(null, x - 15 + i * 6 + sx, y - 6, 3, 3, (Math.floor(e.ph * 2) + i) % 2 ? '#5a5a50' : '#3a3a34');
    R(null, x - 15 + sx, y - 18, 30, 10, W2('#4a5236')); R(null, x - 15 + sx, y - 18, 30, 1, '#6a7a4c');
    R(null, x - 7 + sx, y - 25, 14, 8, W2('#3a4228')); R(null, x + fc * 6 - (fc < 0 ? 14 : 0) + sx, y - 23, 14, 3, '#2a2a24'); R(null, x + fc * 20 - (fc < 0 ? 2 : 0) + sx, y - 24, 2, 5, '#1a1a14');
    R(null, x - 13 + sx, y - 14, 4, 4, '#8a2a2a'); R(null, x - fc * 12 + sx, y - 12, 3, 4, '#2a2a24');
    if (e.arm > 0) { const kk = e.arm / e.armMax; R(null, x - 16 + sx, y - 19, 32, 3, W2(kk > .5 ? '#8a949e' : '#6a7078')); R(null, x - 16 + sx, y - 19, 32, 1, '#cfd8e0'); }
  } else if (e.tp === 'zx') {                                            // 原型機 F-00
    const fc = e.face || 1, air = e.y < GY - 1;
    R(null, x - 5, y - 24, 10, 14, W2('#d8dce4')); R(null, x - 5, y - 24, 10, 2, '#ffffff'); R(null, x - 1, y - 21, 2, 8, '#2a2a34');
    R(null, x - 4, y - 31, 8, 7, W2('#2a2a34')); R(null, x - 3 + (fc > 0 ? 1 : 0), y - 28, 6, 2, e.ai === 'lasW' ? (Math.sin(t * 40) > 0 ? '#ffffff' : '#ff3a4a') : '#ff3a4a');
    R(null, x - fc * 6 - (fc > 0 ? 3 : 0), y - 23, 3, 10, W2('#b8bcc8')); R(null, x + fc * 5 - (fc < 0 ? 3 : 0), y - 23, 3, 9, W2('#b8bcc8')); R(null, x + fc * 6 - (fc < 0 ? 4 : 0), y - 15, 4, 3, '#ff3a4a');
    R(null, x - 4, y - 10, 3, air ? 7 : 10, '#4a4a54'); R(null, x + 1, y - 10, 3, air ? 7 : 10, '#4a4a54');
    if (air) { a.globalAlpha = .6; R(null, x - 3, y - 2, 2, 3, '#ff8a3a'); R(null, x + 2, y - 2, 2, 3, '#ff8a3a'); a.globalAlpha = 1; }
  }
};
const _drawEnemiesP2 = drawEnemies;
drawEnemies = function () {
  if (!IFW.on) return _drawEnemiesP2();
  const a = drawingContext;
  for (const e of En) if (e.st <= 0 && e.elite) { const c = IF_ELITE[e.elite][1]; a.globalAlpha = .25 + .15 * Math.sin(t * 6 + e.ph); fill(c); ellipse(e.x, e.y - e.h / 2, e.w + 12, e.h + 12); a.globalAlpha = 1; R(null, e.x - 1, e.y - e.h - 12, 3, 3, c); }
  for (const p of IFW.acid) { if (p.k === 'ball') { const u = p.t / p.T, x = p.x0 + (p.tx - p.x0) * u, y = p.y0 + (GY - 3 - p.y0) * u - Math.sin(u * Math.PI) * 36; R(null, x - 2, y - 2, 4, 4, '#9fff3a'); a.globalAlpha = .3 + .3 * u; noFill(); stroke('#9fff3a'); strokeWeight(1); ellipse(p.tx, GY, 18, 4); noStroke(); a.globalAlpha = 1; }
    else { a.globalAlpha = Math.min(1, p.t) * .55; fill('#7acf2a'); ellipse(p.x, GY - 1, 28, 5); fill('#c8ff6a'); ellipse(p.x + Math.sin(t * 3 + p.x) * 4, GY - 2, 6, 2); a.globalAlpha = 1; } }
  for (const m of IFW.mines) { R(null, m.x - 4, GY - 3, 8, 3, '#2a3a2a'); R(null, m.x - 1, GY - 4, 2, 1, m.arm > 0 ? '#5a6a5a' : Math.sin(t * (m.t < 2 ? 30 : 10)) > 0 ? '#46ff9a' : '#1a4a2a');
    if (m.arm <= 0) { a.globalAlpha = .18; noFill(); stroke('#46ff9a'); strokeWeight(1); ellipse(m.x, GY - 1, 44, 8); noStroke(); a.globalAlpha = 1; } }
  for (const p of IFW.pil) { if (p.w > 0) continue;
    if (!p.up) { const u = 1 - p.t / p.T; a.globalAlpha = .3 + .5 * u; noFill(); stroke('#46ff9a'); strokeWeight(1); ellipse(p.x, GY, 14, 3 + u * 2); noStroke(); a.globalAlpha = 1; }
    else { const h = 24 * Math.min(1, (.35 - p.up) / .08 + .2); R(null, p.x - 3, GY - h, 6, h, '#2a8a4a'); R(null, p.x - 1, GY - h, 2, h, '#b8ffd8'); R(null, p.x - 2, GY - h - 2, 4, 2, '#e8fff0'); } }
  for (const c of IFW.cln) { if (c.w > 0) { a.globalAlpha = .25 + .3 * Math.sin(t * 30); R(null, 0, GY - 2, W, 2, '#ff3a4a'); a.globalAlpha = 1; R(null, c.d > 0 ? 2 : W - 8, GY - 10, 6, 6, '#ff3a4a'); continue; }
    a.globalAlpha = .55; try { docSprite(Math.floor(c.x), GY + 1, c.d, .6, 2, t); } catch (err) { R(null, c.x - 5, GY - 16, 10, 16, '#ff8a9a'); } a.globalAlpha = 1;
    for (let k = 1; k < 4; k++) { a.globalAlpha = .2 / k; R(null, c.x - c.d * k * 9 - 4, GY - 14, 8, 12, '#ff5a8a'); } a.globalAlpha = 1; }
  // 預警線
  for (const e of En) if (e.st <= 0) {
    if (e.tp === 'zq' && e.ai === 'diveW') { a.globalAlpha = .3 + .3 * Math.sin(t * 24); R(null, Math.min(e.x, e.tx), GY - 1, Math.abs(e.tx - e.x) + 2, 2, '#ffd24a'); a.globalAlpha = 1; }
    if (e.tp === 'zt' && e.ai === 'mgW') { a.globalAlpha = .3 + .3 * Math.sin(t * 24); R(null, e.face > 0 ? e.x : 0, e.mh - 1, e.face > 0 ? W - e.x : e.x, 2, '#ffb02e'); a.globalAlpha = 1; }
    if ((e.tp === 'zx' && e.ai === 'lasW') || (e.tp === 'zdoc' && e.ai === 'laser')) { a.globalAlpha = .25 + .35 * Math.sin(t * 30); R(null, 0, e.ly - .5, W, 1, '#ff3a4a'); a.globalAlpha = 1; }
    if (e.tp === 'zdoc' && e.f2) { a.globalAlpha = .18 + .1 * Math.sin(t * 8); fill(e.f3 ? '#ffd24a' : '#ff3a4a'); ellipse(e.x, e.y - 16, 34, 44); a.globalAlpha = 1;
      if (e.f3) for (let i = 0; i < 3; i++) { const an = t * 3 + i * 2.1; R(null, e.x + Math.cos(an) * 16 - 1, e.y - 18 + Math.sin(an) * 20 - 1, 3, 3, '#ffd24a'); } }
  }
  const r = _drawEnemiesP2();
  for (const L of IFW.las) { const u = L.t / L.T, h = 2 + 6 * Math.sin(u * Math.PI); a.globalAlpha = .35; R(null, 0, L.y - h, W, h * 2, L.c); a.globalAlpha = .9; R(null, 0, L.y - h / 3, W, h * 2 / 3, '#ffffff'); a.globalAlpha = 1; }
  for (const b of IFW.eb) { const c = b.ref ? '#9fe8ff' : (b.c || '#46ff9a');
    if (b.sm) { R(null, b.x - 3, b.y - .5, 6, 1, c); continue; }
    if (b.hm) { R(null, b.x - 2, b.y - 2, 4, 4, '#cfcfcf'); R(null, b.x - 1, b.y - 1, 2, 2, c); continue; }
    a.globalAlpha = .45; R(null, b.x - 3, b.y - 3, 6, 6, c); a.globalAlpha = 1; R(null, b.x - 1, b.y - 1, 3, 3, b.ref ? '#ffffff' : '#ffffff'); }
  for (const z of IFW.zap) { a.globalAlpha = z.t / .2; stroke('#cfefff'); strokeWeight(1.2); noFill(); beginShape(); for (let i = 0; i <= 5; i++) { const u = i / 5; vertex(z.x1 + (z.x2 - z.x1) * u + (i % 5 ? (Math.random() - .5) * 6 : 0), z.y1 + (z.y2 - z.y1) * u + (i % 5 ? (Math.random() - .5) * 6 : 0)); } endShape(); noStroke(); a.globalAlpha = 1; }
  if (IFW.ups.orbit && (st === 'nb')) { const n = IFW.ups.orbit; for (let j = 0; j < n; j++) { const an = t * 4 + j / n * Math.PI * 2, bx = P.x + Math.cos(an) * 20, by = P.y - 12 + Math.sin(an) * 12;
      a.globalAlpha = .35; R(null, bx - 3, by - 3, 6, 6, '#9fd8ff'); a.globalAlpha = 1; R(null, bx - 1, by - 2, 2, 4, '#e8f4ff'); } }
  for (const e of En) if (e.st <= 0 && isBoss(e) && e.tp !== 'zb') { const k = Math.max(0, e.hp / e.mhp), top = e.y - e.h - 12; R(null, e.x - 18, top, 36, 3, '#2a1018'); R(null, e.x - 18, top, 36 * k, 3, '#ff3a4a'); if (e.arm > 0) R(null, e.x - 18, top + 4, 36 * e.arm / e.armMax, 2, '#9aa4b0'); }
  return r;
};
// 夜襲：只看得到身邊
const _arenaFGP2 = arenaFG;
arenaFG = function () {
  const r = _arenaFGP2();
  if (IFW.on && IFW.mod === 'night' && IFW.ph === 'fight' && st === 'nb') { try { const c = drawingContext, px = P.x, py = P.y - 12, g0 = c.createRadialGradient(px, py, 14, px, py, 78);
      g0.addColorStop(0, 'rgba(0,0,8,0)'); g0.addColorStop(1, 'rgba(0,0,8,0.93)'); const fs = c.fillStyle; c.fillStyle = g0; c.fillRect(camX - 10, -10, W + 20, H + 20); c.fillStyle = fs; } catch (err) {} }
  return r;
};

// ---------- 介面：BOSS 大血條、戰況、精英標籤 ----------
const _ifUIP2 = ifUI;
ifUI = function (dt) {
  _ifUIP2(dt);
  if (!IFW.on || st !== 'nb' || IFW.ph === 'supply' || IFW.ph === 'result' || IFW.ph === 'epi' || IFW.ph === 'intro') return;
  const bs = En.filter(e => e.st <= 0 && isBoss(e) && e.hp > 0);
  bs.forEach((e, j) => { const y = 24 + j * 24, k = Math.max(0, e.hp / e.mhp);
    fill(10, 6, 8, 210); rect(214, y - 4, 340, 20, 4); fill('#3a1018'); rect(220, y + 8, 328, 5); fill('#ff3a4a'); rect(220, y + 8, 328 * k, 5);
    if (e.arm > 0) { fill('#9aa4b0'); rect(220, y + 14, 328 * e.arm / e.armMax, 2); }
    tx(IF_BNAME[e.tp] + (e.hp < e.mhp * .5 ? '　（狂怒）' : ''), 384, y + 2, 11, '#ffd0c8'); });
  if (IFW.mod && IFW.ph === 'fight') { const m = IF_MOD.find(x => x.id === IFW.mod); fill(40, 16, 12, 210); rect(560, 134, 196, 26, 6); tx('戰況：' + m.n, 572, 147, 12, '#ffb08a', LEFT); }
  for (const e of En) if (e.st <= 0 && e.elite && e.hp > 0) { const ux = (e.x - camX) * 768 / W, uy = (e.y - e.h - 16) * 432 / H; tx(IF_ELITE[e.elite][0], ux, uy, 10, IF_ELITE[e.elite][1]); }
  if (IFW.ph === 'church') { const D = En.find(m => m.tp === 'zdoc'); if (D) tx(D.f3 ? '最終形態「神之手」・存活加分 ×2.25' : D.f2 ? '第二形態「解剖者」・存活加分 ×1.5' : '撐過 55 秒，博士會進入第二形態', 384, 380, 12, D.f3 ? '#ffd24a' : D.f2 ? '#ff8a8a' : '#c8b8a8'); }
};


// =====================================================================
//  IF 線（第四期）：直接開放、職業系統、軍功訓練（局外成長）
//  ・不用通關也能玩：封面多一個「無盡模式」，臥室回憶之門的入口也不再上鎖
//  ・出發前的「戰前整備」：選職業（5 種）＋用累積軍功買永久訓練（6 種）
// =====================================================================
META.ifw = Object.assign({ spent: 0, cls: 'assault', unl: {}, tr: {} }, META.ifw);
META.ifw.unl = META.ifw.unl || {}; META.ifw.tr = META.ifw.tr || {};
const IF_CLS = [
  { id: 'assault', n: '突擊兵', c: '#ffb02e', cost: 0, d: '均衡好上手。攻擊 +10%。' },
  { id: 'shield', n: '重盾兵', c: '#8ab8ff', cost: 0, d: '生命 +60%、護盾 +40、受傷 −15%；攻擊 −15%。彈反成功回 10 血。' },
  { id: 'gunner', n: '火槍兵', c: '#ffe36a', cost: 0, d: '每次揮刀同時開槍，子彈可遠距離命中；近戰攻擊 −25%。' },
  { id: 'medic', n: '醫療兵', c: '#7affb0', cost: 0, d: '每秒回 1.2 血、答對回 25 血；倒下時會自我急救一次。攻擊 −15%。' },
  { id: 'demo', n: '爆破兵', c: '#ff6a3a', cost: 0, d: '擊殺必定殉爆、每次擊殺回 4 能量；生命 −10%。' },
];
const IF_TR = [
  { id: 'hp', n: '體魄訓練', max: 5, cost: l => 100 * (l + 1), d: l => '生命 +' + (6 * l) + '%' },
  { id: 'atk', n: '刀術訓練', max: 5, cost: l => 100 * (l + 1), d: l => '攻擊 +' + (5 * l) + '%' },
  { id: 'aid', n: '戰地急救', max: 5, cost: l => 80 * (l + 1), d: l => '每波開始回 ' + (5 * l) + ' 血' },
  { id: 'radio', n: '通訊訓練', max: 3, cost: l => 120 * (l + 1), d: l => '無線電作答 +' + l + ' 秒' },
  { id: 'start', n: '戰前準備', max: 2, cost: l => 400 * (l + 1), d: l => '開局先拿 ' + l + ' 張強化' },
  { id: 'merit', n: '軍功嘉獎', max: 5, cost: l => 150 * (l + 1), d: l => '軍功獲得 +' + (10 * l) + '%' },
];
const ifMeritLeft = () => Math.max(0, (META.ifw.merit || 0) - (META.ifw.spent || 0));
const ifTrLv = id => META.ifw.tr[id] || 0;
const ifClsOk = c => true;   // 職業全部開放
IFW.pb = []; IFW.cls = 'assault';

// ---------- 出發前：戰前整備 ----------
const _ifStartP3 = ifStart;
ifStart = function () {
  if (typeof hideHub3D === 'function') hideHub3D();
  aud(); reset(); HUBCH = 0; try { hubActiveInteract = null; } catch (e) {}
  IFW.on = true; IFW.ph = 'prep'; IFW.wave = 0; IFW.radio = null; IFW.q = null; IFW.cards = null; IFW.res = null; IFW.ups = {};
  MYS = true; FD = 1; M = null; st = 'nb'; nbT = 0; En = []; proj = []; Bl = [];
  IFW.prep = { t: 0, msg: '', msgT: 0 }; if (!IF_CLS.some(c => c.id === META.ifw.cls && ifClsOk(c))) META.ifw.cls = 'assault';
};
function ifPrepGo() {
  _ifStartP3();
  const cls = META.ifw.cls; IFW.cls = cls; IFW.pb = []; IFW._psw = -1;
  P.mhp = Math.round(P.mhp * (1 + .06 * ifTrLv('hp'))); P.atk = Math.round(P.atk * (1 + .05 * ifTrLv('atk')));
  if (cls === 'assault') P.atk = Math.round(P.atk * 1.1);
  if (cls === 'shield') { P.mhp = Math.round(P.mhp * 1.6); P.dmax += 40; P.atk = Math.round(P.atk * .85); }
  if (cls === 'gunner') P.atk = Math.round(P.atk * .75);
  if (cls === 'medic') { P.atk = Math.round(P.atk * .85); IFW.ups.regen = 1.2; IFW.ups.qshield = 25; P.rev = (P.rev || 0) + 1; }
  if (cls === 'demo') { P.mhp = Math.round(P.mhp * .9); IFW.ups.boom = 1; IFW.ups.phx = 4; }
  if (ifTrLv('radio')) IFW.ups.radio = (IFW.ups.radio || 0) + ifTrLv('radio');
  for (let i = 0; i < ifTrLv('start'); i++) { try { ifApply(ifCards(0)[0]); } catch (e) {} }
  P.hp = P.mhp; P.def = P.dmax; P.en = P.men; saveGame();
}
function ifPrepRects() {
  return { cls: IF_CLS.map((c, i) => [26, 92 + i * 54, 350, 48]), tr: IF_TR.map((u, i) => [392, 92 + i * 45, 350, 39]), go: [298, 376, 172, 40], back: [26, 384, 110, 28] };
}
function ifPrepMsg(s) { IFW.prep.msg = s; IFW.prep.msgT = 2.2; }
function ifPrepPickCls(i) {
  const c = IF_CLS[i]; if (!c) return;
  if (!ifClsOk(c)) {
    if (ifMeritLeft() >= c.cost) { META.ifw.spent += c.cost; META.ifw.unl[c.id] = 1; META.ifw.cls = c.id; sfx('good'); ifPrepMsg('解鎖了「' + c.n + '」！'); saveGame(); }
    else { sfx('bad'); ifPrepMsg('軍功不足：解鎖「' + c.n + '」需要 ' + c.cost + '（還差 ' + (c.cost - ifMeritLeft()) + '）'); }
    return;
  }
  META.ifw.cls = c.id; sfx('pick'); saveGame();
}
function ifPrepBuy(i) {
  const u = IF_TR[i]; if (!u) return; const l = ifTrLv(u.id);
  if (l >= u.max) { ifPrepMsg('「' + u.n + '」已經練到最高級'); return; }
  const c = u.cost(l); if (ifMeritLeft() < c) { sfx('bad'); ifPrepMsg('軍功不足：需要 ' + c + '（還差 ' + (c - ifMeritLeft()) + '）'); return; }
  META.ifw.spent += c; META.ifw.tr[u.id] = l + 1; sfx('good'); ifPrepMsg(u.n + ' 升到 ' + (l + 1) + ' 級！'); saveGame();
}
function ifPrepDraw(dt) {
  const c = drawingContext, Pp = IFW.prep; Pp.t += dt; if (Pp.msgT > 0) Pp.msgT -= dt; const k = Math.min(1, Pp.t / .3), Rr = ifPrepRects();
  c.globalAlpha = .88 * k; fill(10, 8, 6); rect(0, 0, 768, 432); c.globalAlpha = k;
  tx('IF・實驗體戰爭　戰前整備', 384, 34, 22, '#ffd27a'); tx('可用軍功 ' + ifMeritLeft() + '　（累計 ' + (META.ifw.merit || 0) + '・最佳 ' + (META.ifw.best || 0) + ' 波）', 384, 62, 13, '#e8d0a0');
  tx('選擇職業', 201, 82, 13, '#c8b890'); tx('軍功訓練（永久生效）', 567, 82, 13, '#c8b890');
  IF_CLS.forEach((cl, i) => { const [x, y, w, h] = Rr.cls[i], ok = ifClsOk(cl), on = META.ifw.cls === cl.id;
    fill(on ? '#3a2e16' : '#1e1a14'); rect(x, y, w, h, 6); if (on) { stroke(cl.c); strokeWeight(2); noFill(); rect(x, y, w, h, 6); noStroke(); }
    fill(ok ? cl.c : '#5a5048'); rect(x, y, 5, h, 3);
    tx((i + 1) + '', x + 18, y + 15, 13, ok ? cl.c : '#7a6a5a'); tx(cl.n, x + 32, y + 15, 15, ok ? '#ffffff' : '#9a8a7a', LEFT);
    tx(ok ? (on ? '使用中' : '') : '🔒 ' + cl.cost + ' 軍功', x + w - 10, y + 15, 12, ok ? '#7affb0' : (ifMeritLeft() >= cl.cost ? '#ffd24a' : '#a07060'), RIGHT);
    txw(cl.d, x + 18 + (w - 26) / 2, y + 35, w - 26, 11, ok ? '#d8ccb0' : '#8a7c6c', 2, 60); });
  IF_TR.forEach((u, i) => { const [x, y, w, h] = Rr.tr[i], l = ifTrLv(u.id), mx = l >= u.max;
    fill('#1e1a14'); rect(x, y, w, h, 6); tx(u.n, x + 12, y + 13, 14, '#ffffff', LEFT);
    for (let j = 0; j < u.max; j++) { fill(j < l ? '#ffd24a' : '#3a342a'); rect(x + 100 + j * 13, y + 8, 10, 10, 2); }
    tx(l ? u.d(l) : u.d(1).replace(/\d+/, '0'), x + 12, y + 29, 11, '#c8bca0', LEFT);
    const can = !mx && ifMeritLeft() >= u.cost(l); fill(mx ? '#2a3a2a' : can ? '#5a4a1a' : '#2a2620'); rect(x + w - 96, y + 6, 88, h - 12, 5);
    tx(mx ? '最高級' : '升級 ' + u.cost(l), x + w - 52, y + h / 2, 12, mx ? '#7affb0' : can ? '#ffd24a' : '#7a6a5a'); });
  const [gx, gy, gw, gh] = Rr.go; fill('#7a2a1a'); rect(gx, gy, gw, gh, 8); fill('#ff8a5a'); rect(gx, gy, gw, 3, 8);
  c.globalAlpha = k * (.75 + .25 * Math.sin(Pp.t * 4)); tx('出發！', gx + gw / 2, gy + gh / 2, 18, '#ffffff'); c.globalAlpha = k;
  const [bx, by, bw, bh] = Rr.back; fill('#2a2620'); rect(bx, by, bw, bh, 6); tx('← 回臥室', bx + bw / 2, by + bh / 2, 12, '#c8b8a8');
  tx('1～5 選職業・點訓練的按鈕升級・Enter 出發・Esc 回臥室', 384, 424, 10, '#8a7c6c');
  if (Pp.msgT > 0) { c.globalAlpha = k * Math.min(1, Pp.msgT); fill(0, 0, 0, 200); rect(214, 346, 340, 24, 6); tx(Pp.msg, 384, 358, 12, '#ffe0a0'); }
  c.globalAlpha = 1;
}
function ifPrepLeave() { IFW.on = false; IFW.ph = 'off'; MYS = false; reset(); st = 'hub'; FD = 0; saveGame(); try { hubInteractLock = performance.now() + 1200; showHub3D(); } catch (e) {} }
const _ifKeyP3 = ifKey;
ifKey = function (code) {
  if (IFW.ph === 'prep') {
    if (code >= 49 && code <= 53) ifPrepPickCls(code - 49); else if (code >= 97 && code <= 101) ifPrepPickCls(code - 97);
    else if (code === 13 || code === 32) { sfx('pick'); ifPrepGo(); }
    else if (code === 27) ifPrepLeave();
    return true;
  }
  return _ifKeyP3(code);
};
const _ifClickP3 = ifClick;
ifClick = function (mx, my) {
  if (IFW.ph === 'prep') {
    const Rr = ifPrepRects(), inR = ([x, y, w, h]) => mx >= x && mx <= x + w && my >= y && my <= y + h;
    const ci = Rr.cls.findIndex(inR); if (ci >= 0) { ifPrepPickCls(ci); return true; }
    const ti = Rr.tr.findIndex(inR); if (ti >= 0) { ifPrepBuy(ti); return true; }
    if (inR(Rr.go)) { sfx('pick'); ifPrepGo(); return true; }
    if (inR(Rr.back)) { ifPrepLeave(); return true; }
    return true;
  }
  return _ifClickP3(mx, my);
};
// Esc 在整備畫面是「回臥室」，不要打開設定
const _keyPressedP3 = keyPressed;
keyPressed = function () { if (IFW.on && IFW.ph === 'prep' && !SET.open && keyCode === 27) { ifPrepLeave(); return false; } return _keyPressedP3(); };
const _ifUIP3 = ifUI;
ifUI = function (dt) {
  if (IFW.on && IFW.ph === 'prep') { ifPrepDraw(dt); return; }
  _ifUIP3(dt);
  if (IFW.on && st === 'nb' && !['intro', 'epi', 'result', 'supply'].includes(IFW.ph)) { const cl = IF_CLS.find(c => c.id === IFW.cls); if (cl) tx(cl.n, 744, 64, 12, cl.c, RIGHT); }
};
const _updEnemiesP3 = updEnemies;
updEnemies = function (dt) {
  if (IFW.on && IFW.ph === 'prep') { En.length = 0; P.inv = 1; return; }
  _updEnemiesP3(dt);
  if (!IFW.on) return;
  // 火槍兵：揮刀的瞬間開槍
  if (IFW.cls === 'gunner') {
    if (P.sw >= 0 && (IFW._psw == null || IFW._psw < 0)) { IFW.pb.push({ x: P.x + P.face * 8, y: P.y - 12, vx: P.face * 240, t: .8, dm: Math.max(1, Math.round(P.atk * .8)) }); sfx('swing'); parts.push({ x: P.x + P.face * 10, y: P.y - 12, vx: P.face * 30, vy: -10, l: .15, m: .15, c: '#ffe36a', s: 3, g: 0 }); }
    IFW._psw = P.sw;
  }
  for (let i = IFW.pb.length - 1; i >= 0; i--) { const b = IFW.pb[i]; b.x += b.vx * dt; b.y += (b.vy || 0) * dt; b.t -= dt; b.hs = b.hs || []; let hit = null;
    for (const e of En) if (e.st <= 0 && e.hp > 0 && !b.hs.includes(e) && Math.abs(e.x - b.x) < e.w / 2 + 3 && Math.abs((e.y - e.h / 2) - b.y) < e.h / 2 + 5) { hit = e; break; }
    if (hit) { b.hs.push(hit); hit.hp -= b.dm; hit.f = .1; pops.push({ x: hit.x, y: hit.y - hit.h - 6, t: 0, s: '' + b.dm, c: '#ffe36a' }); burst(b.x, b.y, 6, ['#ffe36a', '#ffffff'], 40);
      const ex = (IFW.tal && IFW.tal.expl) || 0; if (ex && Math.random() < ex) { const dm = Math.max(1, Math.round(P.atk * .8)); burst(b.x, b.y, 22, ['#ff6a1f', '#ffd24a', '#ffffff'], 80); sh = Math.max(sh, 2); for (const o of En) if (o.st <= 0 && o.hp > 0 && Math.abs(o.x - b.x) < 24) { o.hp -= dm; o.f = .1; } }
      if (b.hs.length > ((IFW.tal && IFW.tal.pier) || 0)) { IFW.pb.splice(i, 1); continue; } }
    if (b.t <= 0 || b.x < camX - 10 || b.x > camX + W + 10) IFW.pb.splice(i, 1); }
};
const _drawEnemiesP3 = drawEnemies;
drawEnemies = function () { const r = _drawEnemiesP3(); if (IFW.on) for (const b of IFW.pb) { R(null, b.x - 4, b.y - .5, 8, 1, '#ffe36a'); R(null, b.x - 1, b.y - 1, 2, 2, '#ffffff'); } return r; };
// 重盾兵：受傷 −15%；彈反回血
const _hitPlayerP3 = hitPlayer;
hitPlayer = function (d) { if (IFW.on && IFW.cls === 'shield' && (P.pr || 0) <= 0) d *= .85; return _hitPlayerP3(d); };
const _parrySuccessP3 = parrySuccess;
parrySuccess = function (src) { const r = _parrySuccessP3(src); if (IFW.on && IFW.cls === 'shield') { P.hp = Math.min(P.mhp, P.hp + 10); pops.push({ x: P.x, y: P.y - 40, t: 0, s: '+10', c: '#8ab8ff' }); } return r; };
// IF 線一律開放彈反和空中衝刺（這條時間線的主角是老兵）
const _canParryP3 = canParry; canParry = function () { return (IFW.on && IFW.ph !== 'prep') || _canParryP3(); };
const _canAirDashP3 = canAirDash; canAirDash = function () { return (IFW.on && IFW.ph !== 'prep') || _canAirDashP3(); };
// 戰地急救
const _ifWaveP3 = ifWave;
ifWave = function () { _ifWaveP3(); const l = ifTrLv('aid'); if (l) { P.hp = Math.min(P.mhp, P.hp + 5 * l); pops.push({ x: P.x, y: P.y - 36, t: 0, s: '急救 +' + 5 * l, c: '#7affb0' }); } };
// 軍功嘉獎：結算時加成
const _ifEndP3 = ifEnd;
ifEnd = function () {
  const m0 = META.ifw.merit || 0; const r = _ifEndP3(); const got = (META.ifw.merit || 0) - m0, l = ifTrLv('merit');
  if (got > 0 && l) { const ex = Math.round(got * .1 * l); META.ifw.merit += ex; if (IFW.res && typeof IFW.res.merit === 'number') IFW.res.merit += ex; saveGame(); }
  return r;
};

// ---------- 封面：多一個「無盡模式」 ----------
if (COVER.menu.indexOf('無盡模式') < 0) COVER.menu.splice(1, 0, '無盡模式');
const _coverChooseP3 = coverChoose;
coverChoose = function (i) {
  if (COVER.leaving > 0) return;
  if (i === 1) { const o = COVER.onStart; COVER.onStart = function () { COVER.onStart = o; aud(); ifStart(); }; COVER.leaving = millis(); return; }
  return _coverChooseP3(i > 1 ? i - 1 : i);
};
const _coverDrawMenuP3 = coverDrawMenu;
coverDrawMenu = function (dx, dy, s, a, t) { return _coverDrawMenuP3(dx, dy - 12 * s, s, a, t); };   // 四個選項，整組往上移一點


// =====================================================================
//  IF 線（第五期）：職業專屬技能、五階稀有度、職業專屬天賦（知曉／了解／精通）、
//  刷新系統、新增 10 種加成、無線電出題時全體慢動作
// =====================================================================
const IF_SKILL = { assault: '火鳳凰', shield: '鐵壁衝鋒', gunner: '彈幕掃射', medic: '急救力場', demo: '轟炸指令' };
const IF_SKD = { assault: '射出火鳳凰，貫穿一路上的敵人', shield: '往前衝撞並撞飛敵人，之後撐起數秒無敵護盾', gunner: '數秒內自動高速連射', medic: '在腳下展開治療力場：回血、敵人減速並持續受傷', demo: '呼叫一輪轟炸，炸彈追著敵人落下' };
IF_CLS.forEach(c => { c.d = c.d + '　K：' + IF_SKILL[c.id]; });
const IF_TIER = [
  { n: '普通', c: '#9fcf7a', bg: '#22281c' }, { n: '稀有', c: '#5ab8ff', bg: '#16243a' }, { n: '罕見', c: '#c58aff', bg: '#26183a' },
  { n: '稀少', c: '#ffb02e', bg: '#3a2810' }, { n: '不可思議', c: '#ff5a9a', bg: '#3a1028' }];
const IF_TLV = [{ n: '知曉', c: '#8ae8ff' }, { n: '了解', c: '#ffd24a' }, { n: '精通', c: '#ff6a3a' }];
const pct = v => Math.round(v * 100) + '%';
const IF_TAL = {
  assault: [
    { id: 'phxDmg', n: '烈焰之翼', v: [.25, .5, 1], d: v => '火鳳凰傷害 +' + pct(v) },
    { id: 'phxHeal', n: '浴火重生', v: [2, 4, 8], d: v => '火鳳凰每命中一個敵人，回復 ' + v + ' 生命' },
    { id: 'phxEn', n: '鳳凰之心', v: [.6, 1.2, 2.5], d: v => '能量回復速度 +' + pct(v), on: v => { P.er += 1.5 * v; } }],
  shield: [
    { id: 'shT', n: '堅不可摧', v: [1, 2, 3.5], d: v => '鐵壁衝鋒的無敵護盾 +' + v + ' 秒' },
    { id: 'shHit', n: '震盪衝擊', v: [.4, .8, 1.6], d: v => '衝鋒傷害 +' + pct(v) + '，並暈眩敵人 ' + (.5 + v * .9).toFixed(1) + ' 秒' },
    { id: 'shPulse', n: '反擊之盾', v: [.5, 1, 2], d: v => '護盾期間每 0.5 秒震開身邊敵人（攻擊力 ' + pct(v) + '）' }],
  gunner: [
    { id: 'pier', n: '穿甲彈', v: [1, 2, 4], d: v => '所有子彈可多貫穿 ' + v + ' 個敵人' },
    { id: 'mag', n: '延長彈匣', v: [.7, 1.4, 2.5], d: v => '彈幕掃射時間 +' + v + ' 秒' },
    { id: 'expl', n: '爆裂彈頭', v: [.15, .3, .6], d: v => '子彈命中時 ' + pct(v) + ' 機率爆炸（攻擊力 80% 範圍傷害）' }],
  medic: [
    { id: 'fHeal', n: '妙手回春', v: [.5, 1, 2], d: v => '急救力場的治療量 +' + pct(v) },
    { id: 'fAtk', n: '腎上腺素', v: [.2, .4, .8], d: v => '站在力場裡時傷害 +' + pct(v) },
    { id: 'regen2', n: '生生不息', v: [.8, 1.6, 3.2], d: v => '每秒額外回復 ' + v + ' 生命', on: v => { IFW.ups.regen = (IFW.ups.regen || 0) + v; } }],
  demo: [
    { id: 'bDmg', n: '高爆炸藥', v: [.4, .8, 1.6], d: v => '轟炸指令傷害 +' + pct(v) },
    { id: 'bN', n: '地毯式轟炸', v: [2, 4, 8], d: v => '轟炸的炸彈數 +' + v },
    { id: 'chainB', n: '連環殉爆', v: [.5, 1, 2], d: v => '殉爆傷害 +' + pct(v), on: v => { IFW.ups.boom = (IFW.ups.boom || 0) + v; } }],
};
const tal = id => (IFW.tal && IFW.tal[id]) || 0;

// ---------- 新增 10 種加成 ----------
IF_UP.push(
  { id: 'first', n: '先發制人', d: r => '對滿血敵人的傷害 +' + (r ? 90 : 50) + '%', f: r => { IFW.ups.first = (IFW.ups.first || 0) + (r ? .9 : .5); } },
  { id: 'burn', n: '灼燒刀刃', d: r => '命中後讓敵人燃燒 3 秒（每秒攻擊力 ' + (r ? 40 : 20) + '%）', f: r => { IFW.ups.burn = (IFW.ups.burn || 0) + (r ? .4 : .2); } },
  { id: 'frost', n: '寒霜之觸', d: r => '命中時 ' + (r ? 25 : 12) + '% 機率凍住敵人 1.2 秒', f: r => { IFW.ups.frost = Math.min(.6, (IFW.ups.frost || 0) + (r ? .25 : .12)); } },
  { id: 'er', n: '能量回收', d: r => '能量回復 +' + (r ? 90 : 50) + '%', f: r => { P.er += 1.5 * (r ? .9 : .5); } },
  { id: 'cc', n: '凝聚意志', d: r => '專屬技能消耗 −' + (r ? 12 : 6) + ' 能量', f: r => { P.cc = Math.max(12, P.cc - (r ? 12 : 6)); } },
  { id: 'luck', n: '幸運星', d: r => '之後抽到高稀有度與專屬天賦的機率 +' + (r ? 50 : 25) + '%', f: r => { IFW.ups.luck = (IFW.ups.luck || 0) + (r ? .5 : .25); } },
  { id: 'reroll', n: '重新部署', d: r => '立刻獲得 ' + (r ? 2 : 1) + ' 次刷新，刷新次數上限 +1', f: r => { IFW.rrMax = (IFW.rrMax || 1) + 1; IFW.rr = Math.min(IFW.rrMax, (IFW.rr || 0) + (r ? 2 : 1)); } },
  { id: 'bounty', n: '賞金獵人', d: r => '擊殺精英回 ' + (r ? 15 : 8) + '% 生命，擊殺 BOSS 回 ' + (r ? 50 : 30) + '%', f: r => { IFW.ups.bounty = Math.max(IFW.ups.bounty || 0, r ? 2 : 1); } },
  { id: 'datk', n: '閃身反擊', d: r => '閃避後 2 秒內傷害 +' + (r ? 70 : 40) + '%', f: r => { IFW.ups.datk = (IFW.ups.datk || 0) + (r ? .7 : .4); } },
  { id: 'time', n: '時之沙', d: r => '無線電慢動作延長 ' + (r ? 2 : 1) + ' 秒，作答時間 +' + (r ? 2 : 1) + ' 秒', f: r => { IFW.ups.time = (IFW.ups.time || 0) + (r ? 2 : 1); IFW.ups.radio = (IFW.ups.radio || 0) + (r ? 2 : 1); } }
);

// ---------- 抽卡：五階稀有度＋專屬天賦 ----------
function ifTierRoll(bonus) {
  const w = IFW.wave || 1, L = 1 + (IFW.ups.luck || 0) + bonus * 2;
  const ws = [Math.max(15, 62 - w * 1.6), (26 + w * .9) * L, (7 + w * .6) * L, (1.8 + w * .3) * L, (.35 + w * .12) * L];
  let r = Math.random() * ws.reduce((a, b) => a + b, 0); for (let i = 0; i < 5; i++) { r -= ws[i]; if (r <= 0) return i; } return 0;
}
function ifTalRoll() {
  const w = IFW.wave || 1, L = 1 + (IFW.ups.luck || 0);
  const ws = [70, (20 + w * .7) * L, (3 + w * .35) * L];   // 精通最難出現，越後面的波次越容易
  let r = Math.random() * ws.reduce((a, b) => a + b, 0); for (let i = 0; i < 3; i++) { r -= ws[i]; if (r <= 0) return i; } return 0;
}
ifCards = function (bonus) {
  const out = [], usedU = new Set(), usedT = new Set(), w = IFW.wave || 1, list = IF_TAL[IFW.cls] || [];
  for (let i = 0; i < 3; i++) {
    const tChance = bonus > 0 ? Math.min(.4, .05 + .012 * w + (IFW.ups.luck || 0) * .1) : 0;
    const avail = list.filter(x => !usedT.has(x.id));
    if (avail.length && Math.random() < tChance) { const t0 = avail[Math.floor(Math.random() * avail.length)]; usedT.add(t0.id); out.push({ t: t0, lv: ifTalRoll() }); continue; }
    let u, g = 0; do { u = IF_UP[Math.floor(Math.random() * IF_UP.length)]; } while (usedU.has(u.id) && g++ < 50); usedU.add(u.id);
    const tier = bonus > 0 ? ifTierRoll(bonus) : 0; out.push({ u, r: tier >= 1, tier });
  }
  return out;
};
const IF_REP = [[0], [1], [1, 0], [1, 1], [1, 1, 1]];
function ifCardDesc(cd) {
  if (cd.t) return cd.t.d(cd.t.v[cd.lv]);
  const T = cd.tier || (cd.r ? 1 : 0);
  return T === 0 ? cd.u.d(false) : T === 1 ? cd.u.d(true) : T === 2 ? cd.u.d(true) + '　＋ ' + cd.u.d(false) : cd.u.d(true) + '　（效果 ×' + (T - 1) + '）';
}
ifApply = function (cd) {
  if (cd.t) {
    const v = cd.t.v[cd.lv]; IFW.tal = IFW.tal || {}; IFW.tal[cd.t.id] = (IFW.tal[cd.t.id] || 0) + v; if (cd.t.on) cd.t.on(v);
    const L = IF_TLV[cd.lv]; pops.push({ x: P.x, y: P.y - 34, t: 0, s: '專屬天賦［' + L.n + '］' + cd.t.n, c: L.c }); sfx('good'); burst(P.x, P.y - 12, 50, [L.c, '#ffffff'], 90);
    IFW.ups.tal_n = (IFW.ups.tal_n || 0) + 1; return;
  }
  const T = cd.tier || (cd.r ? 1 : 0);
  IF_REP[T].forEach(r => cd.u.f(!!r)); IFW.ups[cd.u.id + '_n'] = (IFW.ups[cd.u.id + '_n'] || 0) + 1;
  const Tt = IF_TIER[T]; pops.push({ x: P.x, y: P.y - 30, t: 0, s: (T ? '［' + Tt.n + '］' : '') + cd.u.n, c: Tt.c }); sfx('pick'); burst(P.x, P.y - 12, 30 + T * 12, [Tt.c, '#ffffff'], 70);
};
// 刷新：一開始 1 次，之後每 2 波回復 1 次
const _ifSupplyP4 = ifSupply;
ifSupply = function () { if (IFW.wave > 0 && IFW.wave % 2 === 0) IFW.rr = Math.min(IFW.rrMax || 1, (IFW.rr || 0) + 1); IFW.lastBonus = null; return _ifSupplyP4(); };
function ifReroll() {
  if (!(IFW.ph === 'supply' && IFW.cards)) return;
  if ((IFW.rr || 0) <= 0) { sfx('bad'); pops.push({ x: P.x, y: P.y - 30, t: 0, s: '沒有刷新次數（每 2 波回復 1 次）', c: '#ff8a8a' }); return; }
  IFW.rr--; IFW.cards = ifCards(IFW.lastBonus == null ? .2 : IFW.lastBonus); IFW.cardT = 0; sfx('tele');
}
const IF_RR_RECT = [314, 330, 140, 30];
// 記住這次抽卡的加成，刷新時沿用
const _ifCardsP4 = ifCards;
ifCards = function (b) { if (IFW.ph === 'supply' && b > 0) IFW.lastBonus = b; IFW.cardT = 0; return _ifCardsP4(b); };

// ---------- 卡片畫面（蓋在原本的畫面上） ----------
function ifCardsDraw(dt) {
  const c = drawingContext; IFW.cardT = (IFW.cardT || 0) + dt; const k = Math.min(1, IFW.cardT / .25);
  c.globalAlpha = .92; fill(8, 6, 4); rect(0, 0, 768, 432); c.globalAlpha = 1;
  tx('選擇一項強化', 384, 80, 20, '#ffd24a');
  ifOptRects(3, 99, 130, 180, 190, 3, 15).forEach(([x, y, w, h], i) => { const cd = IFW.cards[i]; if (!cd) return;
    const yy = y + (1 - k) * 30; c.globalAlpha = k;
    if (cd.t) { const L = IF_TLV[cd.lv], gl = .5 + .5 * Math.sin(t * 5 + i);
      fill('#1a1020'); rect(x, yy, w, h, 8); stroke(L.c); strokeWeight(2 + cd.lv); noFill(); rect(x, yy, w, h, 8); noStroke();
      c.globalAlpha = k * (.15 + .15 * gl); fill(L.c); rect(x, yy, w, h, 8); c.globalAlpha = k;
      fill(L.c); rect(x, yy, w, 5, 8); tx((i + 1) + '', x + 16, yy + 22, 15, L.c);
      tx('專屬天賦・' + IF_CLS.find(q => q.id === IFW.cls).n, x + w / 2, yy + 24, 11, '#e8d8ff'); tx('［' + L.n + '］', x + w / 2, yy + 44, 15, L.c); tx(cd.t.n, x + w / 2, yy + 68, 17, '#ffffff');
      txw(ifCardDesc(cd), x + w / 2, yy + 128, w - 24, 13, '#efe4ff', 4, 80);
    } else { const T = cd.tier || (cd.r ? 1 : 0), Tt = IF_TIER[T];
      fill(Tt.bg); rect(x, yy, w, h, 8); fill(Tt.c); rect(x, yy, w, 4, 8);
      if (T >= 3) { stroke(Tt.c); strokeWeight(T - 1); noFill(); rect(x, yy, w, h, 8); noStroke(); }
      if (T === 4) { c.globalAlpha = k * (.12 + .1 * Math.sin(t * 6)); fill(`hsl(${(t * 120) % 360},90%,60%)`); rect(x, yy, w, h, 8); c.globalAlpha = k; }
      tx((i + 1) + '', x + 16, yy + 22, 15, Tt.c); tx('［' + Tt.n + '］', x + w / 2, yy + 34, 13, Tt.c); tx(cd.u.n, x + w / 2, yy + 60, 17, '#ffffff');
      txw(ifCardDesc(cd), x + w / 2, yy + 124, w - 24, 13, '#d8d0b8', 4, 80); }
    c.globalAlpha = 1; });
  const [rx, ry, rw, rh] = IF_RR_RECT, can = (IFW.rr || 0) > 0;
  fill(can ? '#2a3a4a' : '#22201c'); rect(rx, ry, rw, rh, 6); tx('🔄 全部刷新（R）', rx + rw / 2, ry + 11, 12, can ? '#9fd8ff' : '#6a6458'); tx('剩 ' + (IFW.rr || 0) + ' 次・每 2 波 +1', rx + rw / 2, ry + 23, 9, can ? '#c8d8e8' : '#6a6458');
  tx('按 1～3 或點選卡片', 384, 376, 11, '#a89868');
  tx('稀有度：普通 → 稀有 → 罕見 → 稀少 → 不可思議　｜　專屬天賦：知曉 → 了解 → 精通（波次越後面越容易出現）', 384, 396, 10, '#8a7c6c');
}

// ---------- 職業專屬技能 ----------
IFW.sk = null; IFW.field = null; IFW.bombs = []; IFW.shieldT = 0;
const _castP4 = cast;
cast = function () {
  if (!IFW.on || IFW.ph === 'prep' || IFW.cls === 'assault') return _castP4();
  if (P.sw >= 0 || P.cast >= 0 || P.en < P.cc || IFW.sk || P.hp <= 0) return;
  P.en -= P.cc; const c = IFW.cls; sfx('phx'); sh = Math.max(sh, 3);
  if (c === 'shield') IFW.sk = { k: 'shield', t: 0, d: P.face || 1, hs: [] };
  else if (c === 'gunner') IFW.sk = { k: 'gun', t: 0, T: 2 + tal('mag'), ft: 0 };
  else if (c === 'medic') { IFW.field = { x: P.x, t: 5, T: 5, tick: 0 }; burst(P.x, GY - 4, 50, ['#7affb0', '#ffffff'], 90); pops.push({ x: P.x, y: P.y - 34, t: 0, s: '急救力場', c: '#7affb0' }); }
  else if (c === 'demo') { const n = 6 + tal('bN'), tg = En.filter(e => e.st <= 0 && e.hp > 0).map(e => e.x);
    for (let i = 0; i < n; i++) { const x = tg.length ? tg[i % tg.length] + (i >= tg.length ? (Math.random() - .5) * 40 : 0) : P.x + (Math.random() - .5) * 160; IFW.bombs.push({ x: constrain(x, 10, 278), t: .55 + i * .14 }); }
    pops.push({ x: P.x, y: P.y - 34, t: 0, s: '轟炸指令！', c: '#ff8a3a' }); }
};
const _phHitP4 = phHit;
phHit = function (p, e, d) { if (IFW.on) { d = Math.round(d * (1 + tal('phxDmg'))); if (tal('phxHeal')) P.hp = Math.min(P.mhp, P.hp + tal('phxHeal')); } return _phHitP4(p, e, d); };
function ifSkillTick(dt) {
  const S = IFW.sk;
  if (S && S.k === 'shield') { S.t += dt; P.inv = Math.max(P.inv, .3); const dx = S.d * 270 * dt; P.x = constrain(P.x + dx, 8, 280);
    parts.push({ x: P.x - S.d * 8, y: P.y - 10 + (Math.random() - .5) * 14, vx: -S.d * 60, vy: 0, l: .25, m: .25, c: '#8ab8ff', s: 3, g: 0 });
    for (const e of En) if (e.st <= 0 && e.hp > 0 && !S.hs.includes(e) && Math.abs(e.x - P.x) < e.w / 2 + 10 && Math.abs((e.y - e.h / 2) - (P.y - 12)) < e.h / 2 + 14) {
      S.hs.push(e); const dm = Math.round(P.atk * 2.5 * (1 + tal('shHit'))); e.hp -= dm; e.f = .15; if (e.tp !== 'zdoc' && !isBoss(e)) e.x = constrain(e.x + S.d * 22, 8, 280);
      e.frz = Math.max(e.frz || 0, tal('shHit') ? .5 + tal('shHit') * .9 : .3); pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: '' + dm, c: '#8ab8ff' }); burst(e.x, e.y - e.h / 2, 20, ['#8ab8ff', '#ffffff'], 80); hst = .04; }
    if (S.t >= .35) { IFW.sk = null; IFW.shieldT = 2.5 + tal('shT'); IFW.pulseT = 0; sh = 5; sfx('boom'); burst(P.x, P.y - 12, 40, ['#8ab8ff', '#ffffff'], 100); } }
  if (IFW.shieldT > 0) { IFW.shieldT -= dt; P.inv = Math.max(P.inv, Math.min(.2, IFW.shieldT));
    if (tal('shPulse')) { IFW.pulseT -= dt; if (IFW.pulseT <= 0) { IFW.pulseT = .5; const dm = Math.max(1, Math.round(P.atk * tal('shPulse'))); let n = 0;
        for (const e of En) if (e.st <= 0 && e.hp > 0 && Math.abs(e.x - P.x) < 30) { e.hp -= dm; e.f = .1; n++; if (e.tp !== 'zdoc' && !isBoss(e)) e.x = constrain(e.x + Math.sign(e.x - P.x || 1) * 10, 8, 280); }
        if (n) burst(P.x, P.y - 12, 16, ['#8ab8ff'], 70); } } }
  if (S && S.k === 'gun') { S.t += dt; S.ft -= dt;
    if (S.ft <= 0) { S.ft = .07; const f = P.face || 1; IFW.pb.push({ x: P.x + f * 8, y: P.y - 12 + (Math.random() - .5) * 6, vx: f * 260, vy: (Math.random() - .5) * 30, t: .7, dm: Math.max(1, Math.round(P.atk * .5)) }); sfx('swing'); parts.push({ x: P.x + f * 10, y: P.y - 12, vx: f * 40, vy: -10, l: .1, m: .1, c: '#ffe36a', s: 3, g: 0 }); }
    if (S.t >= S.T) IFW.sk = null; }
  const F = IFW.field;
  if (F) { F.t -= dt; F.tick -= dt; const inF = Math.abs(P.x - F.x) < 40;
    if (inF) P.hp = Math.min(P.mhp, P.hp + 6 * (1 + tal('fHeal')) * dt);
    if (F.tick <= 0) { F.tick = .5; const dm = Math.max(1, Math.round(P.atk * .15)); for (const e of En) if (e.st <= 0 && e.hp > 0 && Math.abs(e.x - F.x) < 40) { e.hp -= dm; e.f = .05; } }
    for (const e of En) if (e.st <= 0 && Math.abs(e.x - F.x) < 40) e.slow = .2;
    if (Math.random() < .5) parts.push({ x: F.x + (Math.random() - .5) * 76, y: GY - 2, vx: 0, vy: -20 - Math.random() * 20, l: .7, m: .7, c: Math.random() < .5 ? '#7affb0' : '#e8fff0', s: 2, g: -5 });
    if (F.t <= 0) IFW.field = null; }
  for (let i = IFW.bombs.length - 1; i >= 0; i--) { const b = IFW.bombs[i]; b.t -= dt;
    if (b.t <= 0) { IFW.bombs.splice(i, 1); const dm = Math.round(P.atk * 3 * (1 + tal('bDmg'))); sh = Math.max(sh, 5); sfx('boom'); burst(b.x, GY - 6, 46, ['#ff6a1f', '#ffd24a', '#ffffff', '#4a2a1a'], 120);
      for (const e of En) if (e.st <= 0 && e.hp > 0 && Math.abs(e.x - b.x) < 26) { e.hp -= dm; e.f = .15; pops.push({ x: e.x, y: e.y - e.h - 6, t: 0, s: '' + dm, c: '#ff8a3a' }); } } }
  for (const e of En) { if (e.frz > 0) e.frz -= dt; if (e.slow > 0) e.slow -= dt; if (e.burn2 > 0) { e.burn2 -= dt; e.hp -= e.bdm * dt; if (Math.random() < .3) parts.push({ x: e.x + (Math.random() - .5) * e.w, y: e.y - Math.random() * e.h, vx: 0, vy: -20, l: .4, m: .4, c: Math.random() < .5 ? '#ff6a1f' : '#ffd24a', s: 2, g: -20 }); } }
  if (IFW.dat > 0) IFW.dat -= dt;
}
// 凍結／減速：AI 設定完速度後再處理
const _ifEnemyAIP4 = ifEnemyAI;
ifEnemyAI = function (e, dt) { const r = _ifEnemyAIP4(e, dt); if (e.frz > 0) e.v = 0; else if (e.slow > 0) e.v *= .5; return r; };
const _ifAI2P4 = ifAI2;
ifAI2 = function (e, dt) { const fx = e.x; const r = _ifAI2P4(e, dt); if (e.frz > 0) { e.v = 0; if (!isBoss(e)) e.x = fx; } else if (e.slow > 0) e.v *= .5; return r; };
// 額外傷害與命中效果（給 if_plus2 的傷害偵測用）
function ifExtraDmg(e) {
  let m = 0;
  if (IFW.ups.first && e._h2 >= e.mhp - .5) m += IFW.ups.first;
  if (IFW.ups.datk && IFW.dat > 0) m += IFW.ups.datk;
  if (tal('fAtk') && IFW.field && Math.abs(P.x - IFW.field.x) < 40) m += tal('fAtk');
  return m;
}
function ifOnHit(e, d) {
  if (IFW.ups.burn && e.tp !== 'zdoc') { e.burn2 = 3; e.bdm = P.atk * IFW.ups.burn; }
  if (IFW.ups.frost && Math.random() < IFW.ups.frost && !isBoss(e) && e.tp !== 'zdoc') { e.frz = 1.2; burst(e.x, e.y - e.h / 2, 12, ['#9fe8ff', '#ffffff'], 50); }
}
const _ifDeathP4 = ifDeath;
ifDeath = function (e) {
  if (!e._dead && IFW.ups.bounty) { const b = IFW.ups.bounty; if (isBoss(e)) P.hp = Math.min(P.mhp, P.hp + P.mhp * (b > 1 ? .5 : .3)); else if (e.elite) P.hp = Math.min(P.mhp, P.hp + P.mhp * (b > 1 ? .15 : .08)); }
  return _ifDeathP4(e);
};
const _dodgeP4 = dodge;
dodge = function () { const c0 = P.dcd; const r = _dodgeP4(); if (IFW.on && P.dcd > c0) IFW.dat = 2; return r; };
const _updEnemiesP4 = updEnemies;
updEnemies = function (dt) { _updEnemiesP4(dt); if (IFW.on && IFW.ph !== 'prep') ifSkillTick(dt); };

// ---------- 無線電：出題時全體慢動作 3 秒 ----------
const _ifRadioTickP4 = ifRadioTick;
ifRadioTick = function (dt) {
  const had = IFW.radio; _ifRadioTickP4(dt);
  if (IFW.radio && IFW.radio !== had && !IFW.radio._slow) { IFW.radio._slow = 1; const T = 3 + (IFW.ups.time || 0); GSLOW.t = T; GSLOW.T = T; GSLOW.k = .3; }
};

// ---------- 畫面 ----------
const _drawEnemiesP4 = drawEnemies;
drawEnemies = function () {
  if (!IFW.on) return _drawEnemiesP4();
  const c = drawingContext, F = IFW.field;
  if (F) { const a = Math.min(1, F.t) * (.25 + .08 * Math.sin(t * 6)); c.globalAlpha = a; fill('#3aff8a'); ellipse(F.x, GY - 1, 80, 10); c.globalAlpha = a * 1.6; noFill(); stroke('#b8ffd8'); strokeWeight(1); ellipse(F.x, GY - 1, 80, 10); noStroke();
    c.globalAlpha = a * .5; R(null, F.x - 40, GY - 30, 80, 29, '#3aff8a'); c.globalAlpha = 1; R(null, F.x - 1, GY - 7, 3, 6, '#ffffff'); R(null, F.x - 3, GY - 5, 7, 2, '#ffffff'); }
  for (const b of IFW.bombs) { const u = Math.max(0, b.t); c.globalAlpha = .4 + .4 * Math.sin(t * 30); noFill(); stroke('#ff6a3a'); strokeWeight(1); ellipse(b.x, GY, 30 - u * 10, 5); noStroke(); c.globalAlpha = 1;
    if (u < .5) R(null, b.x - 1, GY - 6 - u * 200, 3, 6, '#2a2a24'); }
  for (const e of En) if (e.st <= 0) { if (e.frz > 0) { c.globalAlpha = .4; R(null, e.x - e.w / 2 - 1, e.y - e.h - 1, e.w + 2, e.h + 2, '#9fe8ff'); c.globalAlpha = 1; } }
  const r = _drawEnemiesP4();
  if (IFW.shieldT > 0 || (IFW.sk && IFW.sk.k === 'shield')) { const a = IFW.shieldT > 0 ? Math.min(1, IFW.shieldT * 2) : .6; c.globalAlpha = a * (.25 + .1 * Math.sin(t * 10)); fill('#8ab8ff'); ellipse(P.x, P.y - 12, 34, 36); c.globalAlpha = a * .8; noFill(); stroke('#d8e8ff'); strokeWeight(1); ellipse(P.x, P.y - 12, 34, 36); noStroke(); c.globalAlpha = 1; }
  return r;
};
const _ifUIP4 = ifUI;
ifUI = function (dt) {
  const real = IFW.cards; if (real) IFW.cards = real.map(c => c.t ? { u: { n: '', d: () => '' }, r: false } : c);   // 舊的卡片畫面看不懂專屬天賦，給它一份替身
  try { _ifUIP4(dt); } finally { if (real && IFW.cards) IFW.cards = real; }
  if (!IFW.on || st !== 'nb') return;
  if (IFW.ph === 'supply' && IFW.cards) { ifCardsDraw(dt); return; }
  if (IFW.ph === 'prep' || IFW.ph === 'intro' || IFW.ph === 'result' || IFW.ph === 'epi' || IFW.ph === 'supply') return;
  const sk = IF_SKILL[IFW.cls]; if (sk) { const ok = P.en >= P.cc && !IFW.sk; tx('K：' + sk + '（' + P.cc + '）', 744, 80, 11, ok ? '#ffd24a' : '#8a7c6c', RIGHT); }
  if (GSLOW.t > 0) { const c = drawingContext, a = Math.min(1, GSLOW.t / .5) * Math.min(1, (GSLOW.T - GSLOW.t) / .2 + .3); c.globalAlpha = a * .35; fill('#1a3a6a');
    rect(0, 0, 768, 24); rect(0, 408, 768, 24); rect(0, 0, 24, 432); rect(744, 0, 24, 432); c.globalAlpha = a; tx('◆ 慢動作 ◆', 384, 420, 12, '#9fd8ff'); c.globalAlpha = 1; }
};
const _ifKeyP4 = ifKey;
ifKey = function (code) { if (IFW.ph === 'supply' && IFW.cards && code === 82) { ifReroll(); return true; } return _ifKeyP4(code); };
const _ifClickP4 = ifClick;
ifClick = function (mx, my) {
  if (IFW.ph === 'supply' && IFW.cards) { const [x, y, w, h] = IF_RR_RECT; if (mx >= x && mx <= x + w && my >= y && my <= y + h) { ifReroll(); return true; } }
  return _ifClickP4(mx, my);
};
// 每局重置
const _ifPrepGoP4 = ifPrepGo;
ifPrepGo = function () { IFW.tal = {}; IFW.rr = 1; IFW.rrMax = 1; IFW.sk = null; IFW.field = null; IFW.bombs = []; IFW.shieldT = 0; IFW.dat = 0; GSLOW.t = 0; return _ifPrepGoP4(); };
const _ifEndP4 = ifEnd;
ifEnd = function () { IFW.sk = null; IFW.field = null; IFW.bombs = []; IFW.shieldT = 0; GSLOW.t = 0; return _ifEndP4(); };
// 作答後慢動作在 0.5 秒內恢復
const _ifRadioAnsP4 = ifRadioAns;
ifRadioAns = function (i) { const r = _ifRadioAnsP4(i); if (GSLOW.t > .5) GSLOW.t = .5; return r; };

// =====================================================================
//  IF 線（第六期）：怪物血量改成指數成長＋追趕機制；教堂博士「多管血條」
// =====================================================================
// 第 10 波以前維持原本的曲線，之後每波血量 ×1.11（傷害不變）
ifWaveK = function (n) { const lin = m => 1 + .13 * (m - 1) + .004 * (m - 1) * (m - 1); return n <= 10 ? lin(n) : lin(10) * Math.pow(1.11, n - 10); };
// 追趕機制：主角攻擊力膨脹太快時，怪物血量至少要挨這麼多刀
const IF_BASEHP = {};
function ifBaseHp(tp) { if (IF_BASEHP[tp] == null) { try { IF_BASEHP[tp] = mkEn(tp, 0).mhp; } catch (e) { IF_BASEHP[tp] = 100; } } return IF_BASEHP[tp]; }
function ifHpFloor(e, n) {
  const hits = (1.6 + n * .09) * Math.max(.35, ifBaseHp(e.tp) / 170) * (isBoss(e) ? 2.2 : 1) * (e.elite === 'tank' ? 2.6 : e.elite ? 1.7 : 1);
  const need = Math.round(P.atk * hits); if (e.mhp < need) { e.hp = e.mhp = need; if (e.arm) e.arm = e.armMax = Math.max(e.armMax, Math.round(need * .25)); }
}
const _ifSpawnWaveP5 = ifSpawnWave;
ifSpawnWave = function (n) { _ifSpawnWaveP5(n); if (n >= 6) for (const e of En) ifHpFloor(e, n); };
const _mkEnP5 = mkEn;   // 中途生出來的怪（蜂后的蟲、分裂體、增援）也套用
mkEn = function (tp, d) { const e = _mkEnP5(tp, d); if (IFW.on && IFW.wave >= 6 && tp !== 'zdoc') e._fl = 1; return e; };
const _updEnemiesP5 = updEnemies;
updEnemies = function (dt) { if (IFW.on) for (const e of En) if (e._fl && e.st <= 0 && !e._fl2) { e._fl2 = 1; const k = e.hp / e.mhp; ifHpFloor(e, IFW.wave); if (k < 1) e.hp = e.mhp * k; } return _updEnemiesP5(dt); };

// ---------- 教堂博士：多管血條（打空一管＝100 萬分，下一管血量 ×10） ----------
const IF_DOC_HP0 = 5e7;
function ifDocScore(d) {
  if (IFS.dhp == null) { IFS.dhp = IF_DOC_HP0; IFS.drem = IF_DOC_HP0; IFS.dbar = 1; }
  let sc = 0;
  while (d > 0) { const take = Math.min(d, IFS.drem); sc += take / IFS.dhp * 1e6; IFS.drem -= take; d -= take;
    if (IFS.drem <= 0) { sc += 3e5; IFS.dbar++; IFS.dhp *= 10; IFS.drem = IFS.dhp; BN = '博士重生！第 ' + IFS.dbar + ' 管血・血量 ×10'; bannerT = 2.2; sh = 10; sfx('boom');
      const D = En.find(m => m.tp === 'zdoc'); if (D) burst(D.x, D.y - 16, 120, ['#ff3a4a', '#ffd24a', '#ffffff'], 160); } }
  return sc;
}
const _ifChurchP5 = ifChurch;
ifChurch = function () { IFS.dhp = IF_DOC_HP0; IFS.drem = IF_DOC_HP0; IFS.dbar = 1; return _ifChurchP5(); };
function ifBig(n) { n = Math.max(0, Math.round(n)); return n >= 1e12 ? (n / 1e12).toFixed(2) + ' 兆' : n >= 1e8 ? (n / 1e8).toFixed(2) + ' 億' : n >= 1e4 ? (n / 1e4).toFixed(1) + ' 萬' : '' + n; }
const _ifUIP5 = ifUI;
ifUI = function (dt) {
  _ifUIP5(dt);
  if (!IFW.on || st !== 'nb' || IFW.ph !== 'church' || IFS.dhp == null) return;
  const k = Math.max(0, IFS.drem / IFS.dhp), y = 24;
  fill(10, 6, 8, 215); rect(184, y - 6, 400, 26, 4); fill('#3a1018'); rect(190, y + 8, 388, 6); fill(IFS.dbar > 1 ? '#ffd24a' : '#ff3a4a'); rect(190, y + 8, 388 * k, 6);
  tx('博士・第 ' + IFS.dbar + ' 管血　' + ifBig(IFS.drem) + ' / ' + ifBig(IFS.dhp), 384, y + 1, 11, '#ffd0c8');
};


// =====================================================================
//  線上排行榜（Google 試算表 + Apps Script）
//  ・IF 線結算時自動上傳「名字／房間／分數／波數／答對率／職業」
//  ・結算畫面與戰前整備畫面都能看線上前 10 名，停在畫面上每 15 秒自動刷新
//  ・網址可以在「設定 → 系統」貼上；作者也可以直接寫在下面這行，發給同學就不用每個人設定
//  ・沒網路或送不出去時會暫存，下次連上再補送
// =====================================================================
const IF_ONLINE_URL = 'https://script.google.com/macros/s/AKfycbxLTFMARoKvmhqLqOtfD62116UanGera__1xI_zhXuZAotn5E_uz8UauhoF8n7XfOEO/exec';          // ← 部署好 Apps Script 後，可以把網址貼在這裡（例：'https://script.google.com/macros/s/xxxx/exec'）
const IF_ONLINE_SALT = 'ztsy-if-2026';   // 必須和 Apps Script 裡的 SALT 一樣
const IF_VER = 'IF-1.0';
META.ifw.url = META.ifw.url || ''; META.ifw.room = META.ifw.room || ''; META.ifw.pend = META.ifw.pend || [];
{ const o = saveRead(); if (o && o.ifw) { ['url', 'room', 'pend'].forEach(k => { if (o.ifw[k] != null) META.ifw[k] = o.ifw[k]; }); } }
const OL = { board: null, total: 0, err: '', loading: false, last: -1e9, sendMsg: '', view: 'online', open: false };
const olUrl = () => (META.ifw.url || IF_ONLINE_URL || '').trim();
function olHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); }
function olClean(s, n) { return String(s == null ? '' : s).replace(/[<>=\n\r\t|]/g, '').trim().slice(0, n); }
function olGet(params) {
  const u = olUrl(); if (!u || typeof fetch !== 'function') return Promise.reject(new Error('尚未設定線上排行榜網址'));
  const qs = Object.keys(params).map(k => encodeURIComponent(k) + '=' + encodeURIComponent(params[k])).join('&');
  return fetch(u + (u.includes('?') ? '&' : '?') + qs, { method: 'GET', redirect: 'follow' }).then(r => r.json());
}
function olEntry(res) {
  const e = { action: 'submit', name: olClean(META.ifw.name, 12) || '玩家', room: olClean(META.ifw.room, 16), score: Math.floor(res.score), wave: Math.max(0, Math.floor(res.wave - 1)),
    acc: res.qn ? Math.round(res.qok / res.qn * 100) : 0, ct: Math.floor(res.ct || 0), cls: olClean((IF_CLS.find(c => c.id === IFW.cls) || {}).n || '', 8), v: IF_VER };
  e.sig = olHash([e.name, e.room, e.score, e.wave, e.acc, e.ct, e.cls, IF_ONLINE_SALT].join('|')); return e;
}
function olSend(e, fromQueue) {
  OL.sendMsg = '上傳中…';
  return olGet(e).then(j => {
    if (j && j.ok) { OL.sendMsg = '已上傳！' + (j.rank ? '線上第 ' + j.rank + ' 名' : '') + (j.total ? '（共 ' + j.total + ' 人）' : ''); OL.last = -1e9; olFlush(); }
    else { OL.sendMsg = '伺服器拒絕：' + ((j && j.err) || '未知原因'); }
  }).catch(err => { if (!fromQueue) { META.ifw.pend.push(e); META.ifw.pend = META.ifw.pend.slice(-5); saveGame(); } OL.sendMsg = '上傳失敗（已暫存，下次連上會自動補送）'; });
}
function olFlush() { if (!META.ifw.pend.length || !olUrl()) return; const e = META.ifw.pend.shift(); saveGame(); olSend(e, true).catch(() => {}); }
function olLoad(force) {
  if (!olUrl() || OL.loading) return; const now = typeof millis === 'function' ? millis() : Date.now(); if (!force && now - OL.last < 15000) return;
  OL.loading = true; OL.last = now;
  olGet({ action: 'top', room: olClean(META.ifw.room, 16), n: 10 }).then(j => { OL.loading = false; if (j && j.ok) { OL.board = j.rows || []; OL.total = j.total || 0; OL.err = ''; if (META.ifw.pend.length) olFlush(); } else OL.err = (j && j.err) || '讀取失敗'; })
    .catch(err => { OL.loading = false; OL.err = '連不上排行榜（檢查網路或網址）'; });
}
// 結算 → 自動上傳
const _ifEndOL = ifEnd;
ifEnd = function () {
  const r = _ifEndOL();
  if (IFW.res && IFW.res.final && !IFW.res._ol) { IFW.res._ol = 1; OL.sendMsg = ''; OL.view = olUrl() ? 'online' : 'local'; if (olUrl()) olSend(olEntry(IFW.res)); }
  return r;
};
// 畫線上榜（共用）
function olPanel(x, y, w, h, meName, meScore) {
  fill(30, 22, 16, 235); rect(x, y, w, h, 8);
  const room = olClean(META.ifw.room, 16); tx('線上排行榜' + (room ? '・' + room : ''), x + w / 2, y + 16, 14, '#9fd8ff');
  if (!olUrl()) { txw('還沒設定線上排行榜網址。到「設定 → 系統」貼上 Apps Script 網址就能和大家比分數。', x + w / 2, y + h / 2, w - 30, 12, '#c8b8a8', 4, 100); return; }
  olLoad(false);
  if (OL.err && !OL.board) { txw(OL.err, x + w / 2, y + h / 2, w - 30, 12, '#ff9a8a', 3, 80); return; }
  if (!OL.board) { tx('讀取中…', x + w / 2, y + h / 2, 12, '#c8b8a8'); return; }
  if (!OL.board.length) { tx('還沒有人上榜，搶第一名吧！', x + w / 2, y + h / 2, 12, '#c8b8a8'); return; }
  OL.board.forEach((b, i) => { const yy = y + 38 + i * 19, me = b.name === meName && b.score === meScore;
    if (me) { fill(20, 60, 90, 220); rect(x + 6, yy - 9, w - 12, 18, 3); }
    tx((i + 1) + '. ' + b.name, x + 14, yy, 12, me ? '#9fe8ff' : i < 3 ? '#ffd24a' : '#e8e0d0', LEFT);
    tx(Number(b.score).toLocaleString() + '・' + b.wave + '波・' + b.acc + '%', x + w - 12, yy, 11, me ? '#9fe8ff' : '#b8b0a0', RIGHT); });
  tx((OL.loading ? '更新中…' : '每 15 秒自動更新') + '・共 ' + OL.total + ' 人', x + w / 2, y + h - 10, 9, '#8a7c6c');
}
// 結算畫面：本機／線上切換
const OL_TABS = [[430, 84, 70, 20], [506, 84, 70, 20]];
const _ifFinalDrawOL = ifFinalDraw;
ifFinalDraw = function (dt) {
  _ifFinalDrawOL(dt);
  const D = IFW.res, c = drawingContext; c.globalAlpha = Math.min(1, IFW.endT / .5);
  ['本機', '線上'].forEach((s, i) => { const [x, y, w, h] = OL_TABS[i], on = (OL.view === 'online') === (i === 1); fill(on ? '#5a4a1a' : '#2a2420'); rect(x, y, w, h, 5); tx(s, x + w / 2, y + h / 2, 11, on ? '#ffd24a' : '#9a8a7a'); });
  tx('Tab 切換', 620, 94, 10, '#8a7c6c', LEFT);
  if (OL.view === 'online') olPanel(420, 108, 300, 240, olClean(META.ifw.name, 12) || '玩家', Math.floor(D.score));
  if (OL.sendMsg) tx(OL.sendMsg, 570, 356, 11, OL.sendMsg.startsWith('已上傳') ? '#9fffb0' : '#ffb08a');
  c.globalAlpha = 1;
};
// 戰前整備：「🌐 排行榜」按鈕
const OL_BTN = [632, 384, 110, 28];
const _ifPrepDrawOL = ifPrepDraw;
ifPrepDraw = function (dt) {
  _ifPrepDrawOL(dt);
  const [x, y, w, h] = OL_BTN; fill('#1a2a3a'); rect(x, y, w, h, 6); tx('🌐 排行榜', x + w / 2, y + h / 2, 12, '#9fd8ff');
  if (OL.open) { const c = drawingContext; c.globalAlpha = .75; fill(0); rect(0, 0, 768, 432); c.globalAlpha = 1;
    if (OL.view === 'online') olPanel(214, 70, 340, 260, olClean(META.ifw.name, 12) || '玩家', -1);
    else { fill(30, 22, 16, 235); rect(214, 70, 340, 260, 8); tx('本機排行榜', 384, 86, 14, '#ffd24a');
      (META.ifw.board || []).slice(0, 10).forEach((b, i) => { const yy = 108 + i * 19; tx((i + 1) + '. ' + b.name, 228, yy, 12, '#e8e0d0', LEFT); tx(b.score.toLocaleString() + '・' + b.wave + '波・' + b.acc + '%', 540, yy, 11, '#b8b0a0', RIGHT); }); }
    ['本機', '線上'].forEach((s, i) => { const on = (OL.view === 'online') === (i === 1); fill(on ? '#5a4a1a' : '#2a2420'); rect(300 + i * 90, 340, 80, 24, 5); tx(s, 340 + i * 90, 352, 12, on ? '#ffd24a' : '#9a8a7a'); });
    tx('點空白處或按 Esc 關閉・Tab 切換', 384, 380, 11, '#a89888'); }
};
const _ifKeyOL = ifKey;
ifKey = function (code) {
  if (IFW.ph === 'prep' && OL.open) { if (code === 9) OL.view = OL.view === 'online' ? 'local' : 'online'; else if (code === 27 || code === 13 || code === 32) OL.open = false; return true; }
  if (IFW.ph === 'result' && IFW.res && IFW.res.final && code === 9) { OL.view = OL.view === 'online' ? 'local' : 'online'; return true; }
  return _ifKeyOL(code);
};
const _ifClickOL = ifClick;
ifClick = function (mx, my) {
  const inR = ([x, y, w, h]) => mx >= x && mx <= x + w && my >= y && my <= y + h;
  if (IFW.ph === 'prep') {
    if (OL.open) { for (let i = 0; i < 2; i++) if (inR([300 + i * 90, 340, 80, 24])) { OL.view = i ? 'online' : 'local'; return true; } if (!inR([214, 70, 340, 260])) OL.open = false; return true; }
    if (inR(OL_BTN)) { OL.open = true; OL.view = olUrl() ? 'online' : 'local'; olLoad(true); sfx('pick'); return true; }
  }
  if (IFW.ph === 'result' && IFW.res && IFW.res.final) { for (let i = 0; i < 2; i++) if (inR(OL_TABS[i])) { OL.view = i ? 'online' : 'local'; return true; } }
  return _ifClickOL(mx, my);
};
// Esc 在排行榜視窗開著時只關視窗
const _keyPressedOL = keyPressed;
keyPressed = function () { if (IFW.on && IFW.ph === 'prep' && OL.open && !SET.open && keyCode === 27) { OL.open = false; return false; } return _keyPressedOL(); };
// 設定 → 系統：網址、房間代碼、測試連線
const _setRenderOL = setRender;
setRender = function () {
  _setRenderOL();
  if (SET.tab !== 'sys' || !SET.el) return;
  const body = SET.el.querySelector('.body'), div = document.createElement('div'), st0 = 'background:#1a1426;color:#fff;border:1px solid #6a5a8a;border-radius:4px;padding:3px 6px';
  const esc = s => String(s || '').replace(/"/g, '&quot;');
  div.innerHTML = `<div class="row"><span>線上排行榜網址</span><input id="set-olurl" placeholder="${IF_ONLINE_URL ? '（使用遊戲內建網址）' : 'https://script.google.com/macros/s/…/exec'}" value="${esc(META.ifw.url)}" style="width:260px;${st0}"></div>
    <div class="row"><span>房間代碼（班級，選填）</span><input id="set-olroom" maxlength="16" placeholder="例：801" value="${esc(META.ifw.room)}" style="width:120px;${st0}"></div>
    <div class="row"><span>連線狀態</span><button id="set-oltest" style="${st0};cursor:pointer">測試連線</button><span id="set-olmsg" style="margin-left:8px;font-size:12px;color:#c8b8a8">${olUrl() ? '已設定' : '未設定'}</span></div>`;
  body.appendChild(div);
  const u = div.querySelector('#set-olurl'), rm = div.querySelector('#set-olroom'), msg = div.querySelector('#set-olmsg');
  [u, rm].forEach(i => { i.onkeydown = e => e.stopPropagation(); });
  u.onchange = () => { META.ifw.url = u.value.trim(); OL.board = null; OL.last = -1e9; saveGame(); msg.textContent = olUrl() ? '已設定' : '未設定'; };
  rm.onchange = () => { META.ifw.room = olClean(rm.value, 16); OL.board = null; OL.last = -1e9; saveGame(); };
  div.querySelector('#set-oltest').onclick = () => { META.ifw.url = u.value.trim(); saveGame(); msg.textContent = '連線中…';
    olGet({ action: 'ping' }).then(j => { msg.textContent = j && j.ok ? '✔ 連線成功！' : '✘ ' + ((j && j.err) || '回應不正確'); msg.style.color = j && j.ok ? '#9fffb0' : '#ff9a8a'; if (j && j.ok) olFlush(); })
      .catch(() => { msg.textContent = '✘ 連不上（網址錯誤、沒網路，或部署時沒選「所有人」）'; msg.style.color = '#ff9a8a'; }); };
};
setTimeout(() => { try { olFlush(); } catch (e) {} }, 3000);


// =====================================================================
//  玩家名稱：第一次進入 IF 線時請玩家輸入名字（會顯示在排行榜）
//  不想留名 → 使用匿名代號「玩家＋四位數字」（每台裝置固定一個，避免大家的成績擠在同一列）
//  之後可以在「戰前整備」按「✏ 改名」，或在「設定 → 系統」修改
// =====================================================================
if (!META.ifw.anon) META.ifw.anon = '玩家' + (1000 + Math.floor(Math.random() * 9000));
if (!META.ifw.name || META.ifw.name === '玩家') META.ifw.name = META.ifw.anon;
const PNM = { el: null, open: false };
function nmClean(s) { return String(s || '').replace(/[<>=|\n\r\t"'`]/g, '').trim().slice(0, 10); }
function nmIsAnon() { return META.ifw.name === META.ifw.anon; }
function nmOpen(first) {
  if (typeof document === 'undefined' || !document.createElement || PNM.open) return;
  PNM.open = true;
  const d = document.createElement('div'); PNM.el = d;
  d.style.cssText = 'position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;background:rgba(6,4,10,.72);font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif';
  const cur = nmIsAnon() ? '' : META.ifw.name;
  d.innerHTML = `<div style="width:min(420px,90vw);background:#24160c;border:2px solid #cf8e44;border-radius:12px;padding:20px 22px;color:#ffeed6;box-shadow:0 0 30px rgba(255,150,40,.3)">
    <div style="font-size:20px;font-weight:900;color:#ffca57;margin-bottom:6px">${first ? '🎖 歡迎加入互助團！' : '✏ 修改玩家名稱'}</div>
    <div style="font-size:13px;color:#e8d0b0;line-height:1.6;margin-bottom:12px">輸入你的名字，打完會顯示在排行榜上。<br>建議用暱稱或座號，不要用真實全名。</div>
    <input id="nm-in" maxlength="10" placeholder="最多 10 個字" value="${cur.replace(/"/g, '')}" style="width:100%;font-size:18px;padding:8px 10px;border-radius:8px;border:1.5px solid #a66c32;background:#1a1008;color:#fff;outline:none;user-select:text;-webkit-user-select:text">
    <div id="nm-msg" style="font-size:12px;color:#ff9a8a;min-height:18px;margin-top:4px"></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
      <button id="nm-ok" style="flex:1;min-width:120px;font-size:15px;font-weight:700;padding:9px;border-radius:8px;border:1.5px solid #ffca57;background:#7d4c12;color:#ffe89e;cursor:pointer">確定</button>
      <button id="nm-anon" style="flex:1;min-width:120px;font-size:13px;padding:9px;border-radius:8px;border:1.5px solid #a66c32;background:#472916;color:#ffeed6;cursor:pointer">不想留名（用「${META.ifw.anon}」）</button>
    </div></div>`;
  document.body.appendChild(d);
  const inp = d.querySelector('#nm-in'), msg = d.querySelector('#nm-msg');
  const done = name => { META.ifw.name = name; META.ifw.nameSet = 1; if (typeof OL !== 'undefined') { OL.board = null; OL.last = -1e9; } saveGame(); nmClose(); try { sfx('pick'); } catch (e) {} };
  const ok = () => { const v = nmClean(inp.value); if (!v) { msg.textContent = '名字不能空白；不想留名可以按右邊的按鈕。'; return; } done(v); };
  d.querySelector('#nm-ok').onclick = ok;
  d.querySelector('#nm-anon').onclick = () => done(META.ifw.anon);
  inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') ok(); else if (e.key === 'Escape' && !first) nmClose(); };
  inp.onkeyup = e => e.stopPropagation();
  ['pointerdown', 'touchstart', 'mousedown'].forEach(ev => d.addEventListener(ev, e => e.stopPropagation()));
  setTimeout(() => { try { inp.focus(); } catch (e) {} }, 50);
}
function nmClose() { PNM.open = false; if (PNM.el) { PNM.el.remove(); PNM.el = null; } }
// 第一次進入戰前整備時跳出
const _ifStartNM = ifStart;
ifStart = function () { const r = _ifStartNM(); if (!META.ifw.nameSet) nmOpen(true); return r; };
// 視窗開著時，遊戲不吃鍵盤和點擊
const _ifKeyNM = ifKey; ifKey = function (code) { if (PNM.open) return true; return _ifKeyNM(code); };
const _ifClickNM = ifClick;
const NM_BTN = [626, 22, 116, 22];
ifClick = function (mx, my) {
  if (PNM.open) return true;
  if (IFW.ph === 'prep' && !(typeof OL !== 'undefined' && OL.open)) { const [x, y, w, h] = NM_BTN; if (mx >= x && mx <= x + w && my >= y && my <= y + h) { nmOpen(false); return true; } }
  return _ifClickNM(mx, my);
};
const _keyPressedNM = keyPressed; keyPressed = function () { if (PNM.open) return false; return _keyPressedNM(); };
// 戰前整備畫面：右上角顯示名字＋改名按鈕
const _ifPrepDrawNM = ifPrepDraw;
ifPrepDraw = function (dt) {
  _ifPrepDrawNM(dt);
  if (typeof OL !== 'undefined' && OL.open) return;
  const [x, y, w, h] = NM_BTN; fill('#2a2014'); rect(x, y, w, h, 5); tx('✏ 改名', x + w / 2, y + h / 2, 11, '#ffd27a');
  tx('玩家：' + META.ifw.name + (nmIsAnon() ? '（匿名）' : ''), x + w, y + h + 10, 10, '#e8d0b0', RIGHT);
};
// 設定 → 系統 的名稱欄位：清空時改回匿名代號
const _setRenderNM = setRender;
setRender = function () {
  _setRenderNM();
  if (SET.tab !== 'sys' || !SET.el) return;
  const inp = SET.el.querySelector('#set-name'); if (!inp) return;
  inp.placeholder = '留空＝' + META.ifw.anon;
  inp.onchange = () => { const v = nmClean(inp.value); META.ifw.name = v || META.ifw.anon; META.ifw.nameSet = 1; inp.value = META.ifw.name; if (typeof OL !== 'undefined') { OL.board = null; OL.last = -1e9; } saveGame(); };
};


// =====================================================================
//  手機／平板觸控操作
//  ・左下虛擬搖桿（移動；第三章可前後移動）、右側動作按鈕（普攻、跳躍、火鳳凰、閃避、格擋）
//  ・臥室：搖桿走路、右半邊滑動轉視角、互動鍵、跳躍、切換視角
//  ・點畫面＝滑鼠點擊：翻漫畫、跳過對話、答題、選卡都能直接點
//  ・設定 → 觸控：自動／開／關、按鈕大小、透明度、拖曳調整每顆按鈕的位置（會存檔）
// =====================================================================
META.touch = META.touch || { mode: 'auto', size: 1, alpha: .55, pos: {} };
{ const o = saveRead(); if (o && o.touch) META.touch = Object.assign(META.touch, o.touch); }
const _saveGameT = saveGame;
saveGame = function () { _saveGameT(); try { const o = saveRead() || {}; o.touch = META.touch; localStorage.setItem(SAVE_KEY, JSON.stringify(o)); } catch (e) {} };
const TBTN = [                                                          // id、文字、對應動作、預設位置（畫面寬高的百分比）、大小
  { id: 'atk', t: '斬', a: 'atk', x: 86, y: 74, s: 1.35, game: 1 },
  { id: 'jump', t: '跳', a: 'jump', x: 74, y: 86, s: 1.05, game: 1, hub: 'Space' },
  { id: 'skill', t: '鳳', a: 'skill', x: 73, y: 64, s: 1, game: 1 },
  { id: 'dodge', t: '閃', a: 'dodge', x: 86, y: 54, s: 1, game: 1 },
  { id: 'parry', t: '擋', a: 'parry', x: 96, y: 66, s: .95, game: 1 },
  { id: 'use', t: 'E', a: null, x: 86, y: 74, s: 1.3, hub: 'KeyE' },
  { id: 'view', t: '視', a: null, x: 96, y: 52, s: .85, hub: 'KeyV' },
  { id: 'esc', t: '❚❚', a: null, x: 95, y: 9, s: .8, all: 'Escape' },
  { id: 'full', t: '⛶', a: null, x: 87, y: 9, s: .8, all: 'full' },
  { id: 'skip', t: '跳過 ▶▶', a: null, x: 74, y: 9, s: .8, skip: 1 },
];
function tSkip() { try { aud(); if (st === 'comic') comicKey(true); else if (st === 'cut') cutKey(true); else if (st === 'credits') creditsFinish(); } catch (e) {} }   // 跳過劇情／漫畫／製作名單
function tQuizUp() {                                                    // 有題目或選單蓋在畫面上 → 收起搖桿與動作鍵，避免擋到選項
  if (typeof M !== 'undefined' && M) return true;
  return typeof IFW !== 'undefined' && IFW.on && ['supply', 'result', 'epi', 'intro', 'prep'].includes(IFW.ph);
}
const TU = { el: null, on: false, edit: false, joy: null, look: null, held: {}, axis: { x: 0, y: 0 } };
function touchDevice() { try { return ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || (window.matchMedia && matchMedia('(pointer: coarse)').matches); } catch (e) { return false; } }
function touchWanted() { const m = META.touch.mode; return m === 'on' || (m === 'auto' && touchDevice()); }
function tCode(a) { return SET.bind[a] != null ? SET.bind[a] : BIND_DEF[a]; }
function tPress(a, down) {                                              // 觸控按鈕 → 遊戲按鍵（走和滑鼠綁定相同的路徑）
  const c = tCode(a); if (c == null) return;
  if (down) { if (TU.held[a]) return; TU.held[a] = 1; PK.add(c); try { aud(); window.keyCode = c; window.key = ''; keyPressed(); } catch (e) {} }
  else { TU.held[a] = 0; PK.delete(c); }
}
function tKey(code, down) {                                             // 臥室／系統按鍵：送出真正的鍵盤事件
  if (code === 'full') { if (down) { try { const d = document.documentElement; (document.fullscreenElement ? document.exitFullscreen() : (d.requestFullscreen || d.webkitRequestFullscreen).call(d)); } catch (e) {} } return; }
  const key = code === 'Escape' ? 'Escape' : code === 'Space' ? ' ' : code.replace('Key', '').toLowerCase(), kc = { Escape: 27, Space: 32, KeyE: 69, KeyV: 86 }[code] || 0;
  try { const ev = new KeyboardEvent(down ? 'keydown' : 'keyup', { key, code, bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'keyCode', { get: () => kc }); Object.defineProperty(ev, 'which', { get: () => kc }); window.dispatchEvent(ev); } catch (e) {}
}
function tHubKeys() { return typeof hubKeys !== 'undefined' ? hubKeys : null; }
function tAxis(x, y) {                                                  // 搖桿 → 左右／上下
  TU.axis = { x, y }; const dz = .32, inHub = st === 'hub', z3 = st === 'z3';
  const L = x < -dz, Rr = x > dz, U = y < -dz, D = y > dz;
  if (inHub) { const hk = tHubKeys(); if (hk) { hk.KeyA = L; hk.KeyD = Rr; hk.KeyW = U; hk.KeyS = D; } for (const a of ['left', 'right', 'up', 'down']) if (TU.held[a]) tPress(a, false); return; }
  const want = { left: L, right: Rr, up: z3 && U, down: z3 && D };
  for (const a in want) if (want[a] && !TU.held[a]) tPress(a, true); else if (!want[a] && TU.held[a]) tPress(a, false);
}
function touchBuild() {
  if (TU.el || typeof document === 'undefined' || !document.createElement || !document.head) return;
  const st0 = document.createElement('style');
  st0.textContent = `#tui{position:fixed;inset:0;z-index:60;pointer-events:none;user-select:none;-webkit-user-select:none;touch-action:none}
  #tui .tb{position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;font:bold 22px sans-serif;color:#fff;background:rgba(20,16,40,.55);border:2px solid rgba(255,255,255,.55);pointer-events:auto;transform:translate(-50%,-50%);touch-action:none;text-shadow:0 1px 3px #000}
  #tui .tb.pill{border-radius:999px;font-weight:bold;letter-spacing:1px}
  #tui .tb.on{background:rgba(255,210,74,.6);border-color:#fff}
  #tui .joy{position:absolute;left:0;top:35%;width:45%;height:65%;pointer-events:auto;touch-action:none}
  #tui .base{position:absolute;width:120px;height:120px;border-radius:50%;border:2px solid rgba(255,255,255,.45);background:rgba(20,16,40,.35);transform:translate(-50%,-50%);display:none}
  #tui .knob{position:absolute;width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.55);transform:translate(-50%,-50%);display:none}
  #tui .look{position:absolute;right:0;top:0;width:55%;height:100%;pointer-events:auto;touch-action:none;display:none}
  #tui.edit .tb{border-style:dashed;background:rgba(90,200,255,.45)}
  #tui .editbar{position:absolute;left:50%;top:12px;transform:translateX(-50%);pointer-events:auto;display:none;gap:8px;background:rgba(10,8,20,.85);padding:8px 12px;border-radius:8px;color:#fff;font:14px sans-serif}
  #tui.edit .editbar{display:flex}
  #tui .rot{position:fixed;inset:0;background:#0a0814;color:#fff;display:none;align-items:center;justify-content:center;font:18px sans-serif;text-align:center;pointer-events:auto;z-index:70}`;
  document.head.appendChild(st0);
  const el = document.createElement('div'); el.id = 'tui'; document.body.appendChild(el); TU.el = el;
  el.innerHTML = `<div class="look"></div><div class="joy"><div class="base"></div><div class="knob"></div></div>
    <div class="editbar">拖曳按鈕調整位置　<button id="tui-reset">重設</button><button id="tui-done">完成</button></div>
    <div class="rot">📱↻<br>請把手機轉成橫向<br><span style="font-size:13px;opacity:.7">（橫向畫面才放得下遊戲與按鈕）</span></div>`;
  for (const b of TBTN) { const d = document.createElement('div'); d.className = 'tb'; d.dataset.id = b.id; d.textContent = b.t; el.appendChild(d); b.el = d; tBtnEvents(b); }
  const joy = el.querySelector('.joy'), base = el.querySelector('.base'), knob = el.querySelector('.knob');
  const jStart = e => { e.preventDefault(); e.stopPropagation(); const tt = e.changedTouches[0]; TU.joy = { id: tt.identifier, x: tt.clientX, y: tt.clientY };
    base.style.display = knob.style.display = 'block'; base.style.left = knob.style.left = tt.clientX + 'px'; base.style.top = knob.style.top = tt.clientY + 'px'; };
  const jMove = e => { if (!TU.joy) return; for (const tt of e.changedTouches) if (tt.identifier === TU.joy.id) { e.preventDefault(); e.stopPropagation();
      let dx = tt.clientX - TU.joy.x, dy = tt.clientY - TU.joy.y; const r = 56 * META.touch.size, L = Math.hypot(dx, dy); if (L > r) { dx *= r / L; dy *= r / L; }
      knob.style.left = TU.joy.x + dx + 'px'; knob.style.top = TU.joy.y + dy + 'px'; tAxis(dx / r, dy / r); } };
  const jEnd = e => { if (!TU.joy) return; for (const tt of e.changedTouches) if (tt.identifier === TU.joy.id) { TU.joy = null; base.style.display = knob.style.display = 'none'; tAxis(0, 0); } };
  joy.addEventListener('touchstart', jStart, { passive: false }); joy.addEventListener('touchmove', jMove, { passive: false }); joy.addEventListener('touchend', jEnd); joy.addEventListener('touchcancel', jEnd);
  const look = el.querySelector('.look');                                 // 臥室：右半邊滑動轉視角
  look.addEventListener('touchstart', e => { e.preventDefault(); const tt = e.changedTouches[0]; TU.look = { id: tt.identifier, x: tt.clientX, y: tt.clientY, t: performance.now(), mx: 0 }; }, { passive: false });
  look.addEventListener('touchmove', e => { if (!TU.look) return; for (const tt of e.changedTouches) if (tt.identifier === TU.look.id) { e.preventDefault();
      const dx = tt.clientX - TU.look.x, dy = tt.clientY - TU.look.y; TU.look.x = tt.clientX; TU.look.y = tt.clientY; TU.look.mx += Math.abs(dx) + Math.abs(dy);
      try { const k = 0.006 * (typeof hubSens === 'function' ? hubSens() : 1);
        if (hubFirstPerson) { hubFpTargetYaw -= dx * k; hubFpTargetPitch = Math.max(-1.22, Math.min(1.22, hubFpTargetPitch - dy * k)); }
        else { hubMouseParallax.tx = Math.max(-.6, Math.min(.6, hubMouseParallax.tx + dx * .004)); hubMouseParallax.ty = Math.max(-.3, Math.min(.3, hubMouseParallax.ty + dy * .003)); } } catch (err) {} } }, { passive: false });
  look.addEventListener('touchend', e => { if (TU.look && TU.look.mx < 10 && performance.now() - TU.look.t < 300) tKey('KeyE', true); TU.look = null; });   // 輕點＝互動
  el.querySelector('#tui-done').onclick = () => { TU.edit = false; el.classList.remove('edit'); saveGame(); };
  el.querySelector('#tui-reset').onclick = () => { META.touch.pos = {}; touchLayout(); saveGame(); };
  document.addEventListener('touchmove', e => { if (TU.on && st !== 'hub' && !SET.open && !(typeof hubModalOpen !== 'undefined' && hubModalOpen)) e.preventDefault(); }, { passive: false });   // 遊戲中不讓頁面捲動
  const mv = document.querySelector('meta[name=viewport]'); if (mv) mv.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover';
  touchLayout();
}
function tBtnEvents(b) {
  const d = b.el;
  d.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation();
    if (TU.edit) { const tt = e.changedTouches[0]; b.drag = { id: tt.identifier }; return; }
    d.classList.add('on'); b.down = true;
    if (b.skip) { tSkip(); return; }
    if (b.all) tKey(b.all, true); else if (st === 'hub' && b.hub) tKey(b.hub, true); else if (b.a) tPress(b.a, true);
  }, { passive: false });
  d.addEventListener('touchmove', e => { if (!TU.edit || !b.drag) return; e.preventDefault(); e.stopPropagation(); const tt = e.changedTouches[0];
    META.touch.pos[b.id] = [Math.max(3, Math.min(97, tt.clientX / innerWidth * 100)), Math.max(3, Math.min(97, tt.clientY / innerHeight * 100))]; touchLayout(); }, { passive: false });
  const end = e => { e.preventDefault(); e.stopPropagation(); b.drag = null; if (!b.down) return; b.down = false; d.classList.remove('on');
    if (b.skip) return;
    if (b.all) tKey(b.all, false); else if (st === 'hub' && b.hub) tKey(b.hub, false); else if (b.a) tPress(b.a, false); };
  d.addEventListener('touchend', end, { passive: false }); d.addEventListener('touchcancel', end, { passive: false });
}
function touchLayout() {
  if (!TU.el) return; const sz = META.touch.size, base = Math.min(innerWidth, innerHeight) * .15;
  for (const b of TBTN) { const p = META.touch.pos[b.id] || [b.x, b.y], s = Math.round(base * b.s * sz); if (b.skip) b.el.classList.add('pill'); Object.assign(b.el.style, { left: p[0] + '%', top: p[1] + '%', width: (b.skip ? Math.round(s * 2.2) : s) + 'px', height: (b.skip ? Math.round(s * .7) : s) + 'px', fontSize: Math.round(s * (b.skip ? .26 : .38)) + 'px', opacity: TU.edit ? 1 : META.touch.alpha }); }
  TU.el.querySelector('.base').style.width = TU.el.querySelector('.base').style.height = Math.round(120 * sz) + 'px';
}
function touchTick() {                                                  // 依目前畫面顯示該出現的按鈕
  const want = touchWanted(); if (want && !TU.el) touchBuild(); if (!TU.el) return;
  TU.on = want; TU.el.style.display = want ? 'block' : 'none'; if (!want) return;
  const inHub = st === 'hub', play = ['battle', 'nb', 'run', 'z3', 'tr'].includes(st) && !tQuizUp(), hubModal = typeof hubModalOpen !== 'undefined' && hubModalOpen;
  const portrait = innerHeight > innerWidth * 1.1; TU.el.querySelector('.rot').style.display = portrait && !TU.edit ? 'flex' : 'none';
  for (const b of TBTN) { const show = TU.edit ? (b.game || b.hub || b.all) : SET.open ? b.id === 'esc' : b.skip ? ['cut', 'comic', 'credits'].includes(st) : b.all ? true : inHub ? !!b.hub && !hubModal : play && b.game && (b.id !== 'parry' || canParry());
    b.el.style.display = show ? 'flex' : 'none'; }
  const joy = TU.el.querySelector('.joy'); joy.style.display = !SET.open && !TU.edit && (play || (inHub && !hubModal)) ? 'block' : 'none';
  const radio = typeof IFW !== 'undefined' && IFW.on && IFW.radio && !IFW.radio.done;   // 無線電題目在畫面中間：搖桿區退到題目下方
  joy.style.top = radio ? '38%' : '35%'; joy.style.height = radio ? '62%' : '65%';
  if (radio && TU.joy) { const jy = TU.joy.y / innerHeight; if (jy < .38) { TU.joy = null; joy.querySelector('.base').style.display = joy.querySelector('.knob').style.display = 'none'; tAxis(0, 0); } }
  TU.el.querySelector('.look').style.display = !SET.open && !TU.edit && inHub && !hubModal ? 'block' : 'none';
  if (!play && !inHub) for (const a in TU.held) if (TU.held[a]) tPress(a, false);
}
if (typeof window !== 'undefined' && window.addEventListener) { window.addEventListener('resize', () => touchLayout()); setInterval(() => { try { touchTick(); } catch (e) {} }, 150); }

// ---------- 設定 → 觸控 ----------
const _setRenderT = setRender;
setRender = function () {
  _setRenderT();
  if (!SET.el) return;
  const tabs = SET.el.querySelector('.tabs') || (SET.el.querySelector('.tab') && SET.el.querySelector('.tab').parentElement);
  if (tabs && !tabs.querySelector('[data-t="touch"]')) { const b = document.createElement('button'); b.className = 'tab' + (SET.tab === 'touch' ? ' on' : ''); b.dataset.t = 'touch'; b.textContent = '觸控'; b.onclick = () => { SET.tab = 'touch'; SET.wait = null; setRender(); }; tabs.appendChild(b); }
  if (SET.tab !== 'touch') return;
  if (tabs) tabs.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x.dataset.t === 'touch'));
  const body = SET.el.querySelector('.body'), T0 = META.touch;
  body.innerHTML = `<div class="row"><span>觸控按鈕</span><span>${[['auto', '自動（手機／平板才顯示）'], ['on', '開啟'], ['off', '關閉']].map(([k, n]) => `<button class="btn ${T0.mode === k ? 'gold' : ''}" data-tm="${k}">${n}</button>`).join(' ')}</span></div>
    <div class="row"><span>按鈕大小</span><input type="range" min="60" max="160" value="${Math.round(T0.size * 100)}" id="t-size"><span id="t-sizev" style="width:44px;text-align:right">${Math.round(T0.size * 100)}%</span></div>
    <div class="row"><span>按鈕透明度</span><input type="range" min="20" max="100" value="${Math.round(T0.alpha * 100)}" id="t-alpha"><span id="t-alphav" style="width:44px;text-align:right">${Math.round(T0.alpha * 100)}%</span></div>
    <div class="row"><span>按鈕位置</span><span><button class="btn" id="t-edit">拖曳調整位置</button> <button class="btn" id="t-reset">恢復預設</button></span></div>
    <div class="note">左下：虛擬搖桿（第三章可以前後移動）。右側：斬＝普攻、跳、鳳＝火鳳凰、閃＝閃避、擋＝格擋（第一章通關後出現）。<br>臥室：搖桿走路、右半邊滑動轉視角、輕點或按 E 互動、「視」切換第一／第三人稱。<br>漫畫、對話、答題、選卡：直接點畫面（出題時搖桿會自動收起，不會擋到選項）。劇情、漫畫、製作名單時右上會出現「跳過 ▶▶」。右上「❚❚」打開設定，「⛶」切換全螢幕。</div>`;
  body.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { T0.mode = b.dataset.tm; saveGame(); touchTick(); setRender(); });
  const sz = body.querySelector('#t-size'); sz.oninput = () => { T0.size = sz.value / 100; body.querySelector('#t-sizev').textContent = sz.value + '%'; touchLayout(); saveGame(); };
  const al = body.querySelector('#t-alpha'); al.oninput = () => { T0.alpha = al.value / 100; body.querySelector('#t-alphav').textContent = al.value + '%'; touchLayout(); saveGame(); };
  body.querySelector('#t-edit').onclick = () => { if (!TU.el) touchBuild(); if (T0.mode === 'off') T0.mode = 'on'; TU.edit = true; TU.el.classList.add('edit'); setOpen(false); touchTick(); touchLayout(); };
  body.querySelector('#t-reset').onclick = () => { T0.pos = {}; touchLayout(); saveGame(); };
};
