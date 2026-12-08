// =====================================================================
// 終末的實驗 — 暖橘黃木質溫馨三層樓家庭據點 (2F主角臥室衣櫃 / 1F玄關客廳餐廳父母房浴室 / B1地下室傳送門)
// =====================================================================
const HUB_SAVE = {
  tokens: 100,
  ch1Clear: false,
  ch2Clear: false,
  ch3Key: false,
  currentSkin: 'default',
  skins: ['default'],
  packs: [],
  mistakes: []
};

const HUB_OUTFIT_DEFAULT = {
  id: 'default',
  type: 'skin',
  rarity: 'N',
  rarityColor: '#b8c4d9',
  name: '學院見習藍衣',
  desc: '經典皇家藍短大衣＋赤紅圍巾＋冰藍雙刃',
  coat: 0x2c3f8f,
  coatDark: 0x1d2a66,
  scarf: 0xe63946,
  blade: 0x7ad4ff,
  accent: 0xe3b448,
  pal2d: { id: 'default', ct: '#2c3f8f', cs: '#1d2a66', ch: '#4a63c9', sc: '#e63946', sch: '#ff6b78', blade: '#bfe3ff' }
};

const HUB_GACHA_POOL = [
  {
    id: 'skin_crimson', type: 'skin', rarity: 'SSR', rarityColor: '#ff7b47',
    name: '猩紅獵手大衣',
    desc: '暗紅獵裝大衣＋金黃圍巾＋獵人寬簷帽＆猩紅披肩＋赤焰火刃',
    coat: 0x8f1d2c, coatDark: 0x570f19, scarf: 0xffc83b, blade: 0xff5a3a, accent: 0xffd24a,
    pal2d: { id: 'skin_crimson', ct: '#8f1d2c', cs: '#570f19', ch: '#c93448', sc: '#ffc83b', sch: '#ffe680', blade: '#ff7a4a' }
  },
  {
    id: 'skin_void', type: 'skin', rarity: 'SSR', rarityColor: '#c58aff',
    name: '虛空星術兜帽袍',
    desc: '深紫星紋法袍＋翡翠符文圍巾＋尖頂巫師兜帽＆紫晶星環＋魔方紫刃',
    coat: 0x3b1d6e, coatDark: 0x230f47, scarf: 0x46ff9a, blade: 0xc58aff, accent: 0xe0b0ff,
    pal2d: { id: 'skin_void', ct: '#3b1d6e', cs: '#230f47', ch: '#6638b8', sc: '#46ff9a', sch: '#9effc8', blade: '#d9a6ff' }
  },
  {
    id: 'skin_gold', type: 'skin', rarity: 'UR', rarityColor: '#ffd24a',
    name: '光輝聖殿騎士鎧',
    desc: '暖白金聖騎士鎧＋寶藍披肩＋黃金聖冠＆雙肩金翼護肩＋聖光大劍',
    coat: 0xe3d6be, coatDark: 0x9c8b6e, scarf: 0x2f7de0, blade: 0xffcf48, accent: 0xffbe2e,
    pal2d: { id: 'skin_gold', ct: '#e3d6be', cs: '#9c8b6e', ch: '#fff5df', sc: '#2f7de0', sch: '#75b5ff', blade: '#ffe36a' }
  },
  {
    id: 'skin_amber', type: 'skin', rarity: 'SR', rarityColor: '#ffaa44',
    name: '暖陽烘焙師圍裙裝',
    desc: '焦糖暖棕針織衫＋肉桂紅領巾＋蓬鬆主廚高帽＆奶油圍裙＋蜜糖金鏟劍',
    coat: 0xb86228, coatDark: 0x7a3d14, scarf: 0xd94532, blade: 0xffb838, accent: 0xf7e6c8,
    pal2d: { id: 'skin_amber', ct: '#b86228', cs: '#7a3d14', ch: '#e08544', sc: '#d94532', sch: '#ff7a66', blade: '#ffd269' }
  },
  {
    id: 'skin_sakura', type: 'skin', rarity: 'SSR', rarityColor: '#ff8fb1',
    name: '緋櫻劍豪羽織',
    desc: '緋櫻珊瑚色羽織＋靛藍金紋腰帶＋側戴狐狸面具＆金櫻髮飾＋櫻吹雪太刀',
    coat: 0xd45d75, coatDark: 0x8f3548, scarf: 0x26315e, blade: 0xff9ec2, accent: 0xffe4ec,
    pal2d: { id: 'skin_sakura', ct: '#d45d75', cs: '#8f3548', ch: '#f2859b', sc: '#26315e', sch: '#4c5fa3', blade: '#ffb8d2' }
  },
  {
    id: 'skin_frost', type: 'skin', rarity: 'SR', rarityColor: '#7fd6ff',
    name: '霜華冰甲騎士',
    desc: '淡藍冰晶護甲＋銀白披肩＋冰棱頭冠＆肩甲＋極光冰刃',
    coat: 0xcfe8f5, coatDark: 0x7fa4bd, scarf: 0x3aa0e0, blade: 0x9fe8ff, accent: 0xeaffff,
    pal2d: { id: 'skin_frost', ct: '#cfe8f5', cs: '#7fa4bd', ch: '#f2fbff', sc: '#3aa0e0', sch: '#8fd2ff', blade: '#bff4ff' }
  },
  {
    id: 'skin_shadow', type: 'skin', rarity: 'SSR', rarityColor: '#d0223a',
    name: '夜行影忍裝束',
    desc: '墨黑忍裝＋緋紅腰帶與圍巾＋兜帽面罩＆額帶＋紫電暗刃',
    coat: 0x1a1a24, coatDark: 0x0c0c12, scarf: 0xd0223a, blade: 0xb070ff, accent: 0xff4a5e,
    pal2d: { id: 'skin_shadow', ct: '#1a1a24', cs: '#0c0c12', ch: '#3a3a52', sc: '#d0223a', sch: '#ff5a6e', blade: '#c89cff' }
  },
  {
    id: 'skin_ocean', type: 'skin', rarity: 'SR', rarityColor: '#58e0d0',
    name: '蒼海船長大衣',
    desc: '深海藍長大衣＋金鈕釦肩章＋三角船長帽＆羽飾＋碧波彎刃',
    coat: 0x1f3d6e, coatDark: 0x122648, scarf: 0xf2e6c0, blade: 0x58e0d0, accent: 0xe8b84a,
    pal2d: { id: 'skin_ocean', ct: '#1f3d6e', cs: '#122648', ch: '#3a68a8', sc: '#f2e6c0', sch: '#fff6dc', blade: '#8ff5e8' }
  },
  {
    id: 'skin_forest', type: 'skin', rarity: 'SR', rarityColor: '#8ed860',
    name: '翠林遊俠斗篷',
    desc: '森綠皮甲斗篷＋麥金圍巾＋尖葉兜帽＆背後箭袋＋翠芒長刃',
    coat: 0x2f6b3a, coatDark: 0x1d4526, scarf: 0xb9884a, blade: 0xb5ff7a, accent: 0xd8f0a0,
    pal2d: { id: 'skin_forest', ct: '#2f6b3a', cs: '#1d4526', ch: '#4f9a5a', sc: '#b9884a', sch: '#e0b676', blade: '#d2ff9e' }
  },
  {
    id: 'skin_phoenix', type: 'skin', rarity: 'UR', rarityColor: '#ff7a2a',
    name: '涅槃火鳳戰袍',
    desc: '赤焰金邊戰袍＋鎏金圍巾＋火羽冠冕＆雙肩火翼＋不滅炎刃',
    coat: 0xe8541c, coatDark: 0x9a2a0c, scarf: 0xffd24a, blade: 0xff9a2a, accent: 0xffe27a,
    pal2d: { id: 'skin_phoenix', ct: '#e8541c', cs: '#9a2a0c', ch: '#ff8a4a', sc: '#ffd24a', sch: '#fff0a0', blade: '#ffb24a' }
  },
  {
    id: 'skin_star', type: 'skin', rarity: 'SSR', rarityColor: '#8ad0ff',
    name: '星夜學者長袍',
    desc: '午夜藍星點長袍＋月金圍巾＋金色光環＆懸浮星屑＋流星藍刃',
    coat: 0x1b2658, coatDark: 0x0f1738, scarf: 0xf5e27a, blade: 0x8ad0ff, accent: 0xfff2a8,
    pal2d: { id: 'skin_star', ct: '#1b2658', cs: '#0f1738', ch: '#3a4a9a', sc: '#f5e27a', sch: '#fff7c0', blade: '#b8e4ff' }
  },
  { id: 'pack_rhythm', type: 'pack', rarity: 'R', rarityColor: '#63e696', name: '擴充包：音遊節拍模組', desc: '解鎖額外能量節點挑戰資格' },
  { id: 'pack_memory', type: 'pack', rarity: 'R', rarityColor: '#63e696', name: '擴充包：符文記憶模組', desc: '解鎖額外防禦節點挑戰資格' }
];

function getHubSkin2D() {
  if (HUB_SAVE.currentSkin === 'default') return null;
  const item = HUB_GACHA_POOL.find(x => x.id === HUB_SAVE.currentSkin);
  return item ? item.pal2d : null;
}

function getAllHubOutfits() {
  return [HUB_OUTFIT_DEFAULT, ...HUB_GACHA_POOL.filter(x => x.type === 'skin')];
}

function getOutfitPreviewSVG(skinId) {
  const o = getAllHubOutfits().find(x => x.id === skinId) || HUB_OUTFIT_DEFAULT;
  const p = o.pal2d;
  let extra = '';
  if (skinId === 'skin_crimson') {
    extra = `<ellipse cx="40" cy="14" rx="22" ry="4" fill="#570f19" stroke="#ffc83b" stroke-width="1.2"/>
             <rect x="28" y="6" width="24" height="8" rx="2" fill="#8f1d2c"/>
             <rect x="36" y="10" width="8" height="4" fill="#ffc83b"/>`;
  } else if (skinId === 'skin_void') {
    extra = `<polygon points="40,2 22,18 58,18" fill="#3b1d6e" stroke="#c58aff" stroke-width="1.3"/>
             <circle cx="40" cy="6" r="3" fill="#46ff9a"/>`;
  } else if (skinId === 'skin_gold') {
    extra = `<polygon points="27,15 31,7 36,13 40,5 44,13 49,7 53,15" fill="#ffd24a" stroke="#9c6b10" stroke-width="1"/>
             <polygon points="16,34 25,30 25,42" fill="#ffd24a"/>
             <polygon points="64,34 55,30 55,42" fill="#ffd24a"/>`;
  } else if (skinId === 'skin_amber') {
    extra = `<rect x="28" y="4" width="24" height="10" rx="5" fill="#fff3de" stroke="#d4b48c" stroke-width="1"/>
             <rect x="31" y="40" width="18" height="24" rx="2" fill="#fff3de" opacity="0.92"/>`;
  } else if (skinId === 'skin_sakura') {
    extra = `<polygon points="50,6 59,12 54,19 46,14" fill="#fff5f7" stroke="#d45d75" stroke-width="1.2"/>
             <circle cx="52" cy="12" r="1.5" fill="#e63946"/>`;
  } else if (skinId === 'skin_frost') {
    extra = `<polygon points="30,14 33,4 37,13 40,2 43,13 47,4 50,14" fill="#eaffff" stroke="#7fd6ff" stroke-width="1"/>
             <polygon points="17,36 26,31 26,43" fill="#dff3ff" stroke="#7fa4bd"/><polygon points="63,36 54,31 54,43" fill="#dff3ff" stroke="#7fa4bd"/>`;
  } else if (skinId === 'skin_shadow') {
    extra = `<path d="M26,22 Q40,2 54,22 L54,30 L26,30 Z" fill="#1a1a24"/><rect x="28" y="23" width="24" height="9" fill="#0c0c12"/>
             <rect x="27" y="14" width="26" height="3" fill="#d0223a"/><circle cx="35" cy="22" r="2" fill="#ff4a5e"/><circle cx="45" cy="22" r="2" fill="#ff4a5e"/>`;
  } else if (skinId === 'skin_ocean') {
    extra = `<polygon points="14,16 40,6 66,16 40,19" fill="#122648" stroke="#e8b84a" stroke-width="1.2"/>
             <rect x="30" y="8" width="20" height="9" fill="#1f3d6e"/><path d="M52,8 Q64,0 66,12" stroke="#fff6dc" fill="none" stroke-width="2"/>
             <circle cx="40" cy="44" r="1.6" fill="#e8b84a"/><circle cx="40" cy="52" r="1.6" fill="#e8b84a"/>`;
  } else if (skinId === 'skin_forest') {
    extra = `<polygon points="40,0 24,20 56,20" fill="#2f6b3a" stroke="#1d4526"/><polygon points="56,14 70,8 62,20" fill="#8ed860"/>
             <rect x="58" y="40" width="6" height="18" fill="#7a5530" transform="rotate(14 61 49)"/>`;
  } else if (skinId === 'skin_phoenix') {
    extra = `<polygon points="31,15 28,0 36,10 40,-3 44,10 52,0 49,15" fill="#ff8a1f" stroke="#ffe27a"/>
             <polygon points="14,40 26,30 26,46" fill="#ff7a2a"/><polygon points="66,40 54,30 54,46" fill="#ff7a2a"/>`;
  } else if (skinId === 'skin_star') {
    extra = `<ellipse cx="40" cy="8" rx="15" ry="3.5" fill="none" stroke="#ffe27a" stroke-width="2"/>
             <polygon points="18,20 20,15 22,20 17,17 23,17" fill="#fff2a8"/><polygon points="62,24 64,19 66,24 61,21 67,21" fill="#fff2a8"/>`;
  }
  return `<svg width="76" height="78" viewBox="0 0 80 82" style="display:block;margin:0 auto 6px;background:radial-gradient(circle,#3d2312,#1c0e06);border-radius:8px;border:1px solid #6e4523;">
    <rect x="26" y="34" width="28" height="30" rx="4" fill="${p.ct}" stroke="${p.cs}" stroke-width="1.5"/>
    <rect x="20" y="36" width="7" height="20" rx="3" fill="${p.ct}"/>
    <rect x="53" y="36" width="7" height="20" rx="3" fill="${p.ct}"/>
    <rect x="28" y="64" width="9" height="12" rx="2" fill="#23263a"/>
    <rect x="43" y="64" width="9" height="12" rx="2" fill="#23263a"/>
    <rect x="27" y="31" width="26" height="6" rx="3" fill="${p.sc}"/>
    <polygon points="31,37 37,37 34,50" fill="${p.sc}"/>
    <rect x="28" y="14" width="24" height="18" rx="4" fill="#f3c9a0"/>
    <path d="M27,18 Q40,8 53,18 L53,13 Q40,6 27,13 Z" fill="#e9edf7"/>
    <circle cx="35" cy="23" r="2" fill="#1e3566"/>
    <circle cx="45" cy="23" r="2" fill="#1e3566"/>
    <line x1="64" y1="22" x2="64" y2="66" stroke="${p.blade}" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="59" y1="54" x2="69" y2="54" stroke="#e3b448" stroke-width="2.5"/>
    ${extra}
  </svg>`;
}

let hubScene, hubCamera, hubRenderer, hubPlayer, hubBook;
let hubMatCoat, hubMatCoatDark, hubMatScarf, hubMatBlade, hubMatBladeGlow;
let hubPlayerParts = {};
let hubDoors = {}, hubRoomDoors = [], hubInteractables = [];
let hubActiveInteract = null, hubModalOpen = false, hubVisible = false;
let hubInteractLock = 0;                 // 剛從關卡回來時，短暫鎖住互動鍵，避免連按 Space 又跳進傳送門
let hubAnimatedObjects = [];
let hubWarmLights = [];
let hubFloor2Group, hubFloor1Group, hubBasementGroup;
let hubFirstPersonOnlyMeshes = [];
let hubFpLanternLight = null;
let hubFirstPerson = false;
let hubFpYaw = Math.PI, hubFpPitch = -0.04;
let hubFpTargetYaw = Math.PI, hubFpTargetPitch = -0.04;
let hubMouseDragging = false;
let hubLastMouseX = null, hubLastMouseY = null;
let hubWardrobeSpinTimer = 0;
const hubKeys = {};
const hubMouseParallax = { x: 0, y: 0, tx: 0, ty: 0 };

// ---------------------------------------------------------------------
// 程序化木質與暖色家居貼圖工廠 (Rich Wood Grain & Warm Amber Palette)
// ---------------------------------------------------------------------
function _makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1, isSRGB = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  if (isSRGB) tex.encoding = THREE.sRGBEncoding;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createWarmOakFloorTextures() {
  const colorMap = _makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#6b3e1d';
    ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 2, rh = h / rows, cw = w / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * cw + offset, y = r * rh;
        const shade = ((r * 7 + c * 13) % 5) - 2;
        ctx.fillStyle = `rgb(${122 + shade * 6}, ${72 + shade * 4}, ${36 + shade * 3})`;
        ctx.fillRect(x + 1, y + 1, cw - 2, rh - 2);

        // 細膩木紋年輪與木結
        ctx.strokeStyle = 'rgba(54, 26, 10, 0.34)';
        ctx.lineWidth = 1.25;
        for (let g = 0; g < 7; g++) {
          ctx.beginPath();
          const gy = y + (g + 0.5) * (rh / 7);
          ctx.moveTo(x + 2, gy);
          ctx.bezierCurveTo(
            x + cw * 0.33, gy + Math.sin(r * 1.4 + g) * 3.5,
            x + cw * 0.66, gy - Math.cos(r * 1.2 + g) * 3.5,
            x + cw - 2, gy
          );
          ctx.stroke();
        }
        // 木節細節
        if ((r + c) % 3 === 0) {
          const kx = x + cw * (0.3 + ((r * 19) % 4) * 0.12);
          const ky = y + rh * 0.52;
          ctx.strokeStyle = 'rgba(48, 22, 8, 0.42)';
          ctx.beginPath();
          ctx.ellipse(kx, ky, 8, 3.5, 0.1, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(42, 20, 8, 0.72)';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(x, y, cw, rh);
      }
    }
  }, 5, 5, true);

  const bumpMap = _makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#888888';
    ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 2, rh = h / rows, cw = w / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * cw + offset, y = r * rh;
        ctx.strokeStyle = '#242424';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, cw, rh);
      }
    }
  }, 5, 5, false);

  return { colorMap, bumpMap };
}

function createRichWoodFurnitureTexture(baseR, baseG, baseB, repeatX = 2, repeatY = 2) {
  return _makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      const wave = Math.sin(y * 0.08) * 6;
      ctx.strokeStyle = (y % 6 === 0)
        ? `rgba(${Math.max(0, baseR - 36)}, ${Math.max(0, baseG - 24)}, ${Math.max(0, baseB - 14)}, 0.35)`
        : `rgba(${Math.min(255, baseR + 22)}, ${Math.min(255, baseG + 14)}, ${Math.min(255, baseB + 8)}, 0.14)`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.35, y + wave, w * 0.7, y - wave, w, y);
      ctx.stroke();
    }
  }, repeatX, repeatY, true);
}

function createWarmWallTexture() {
  // 上半部溫潤暖陶米杏灰泥＋下半部實木護牆板（Wainscoting），柔和不刺眼
  return _makeCanvasTex(512, 512, (ctx, w, h) => {
    const splitY = Math.floor(h * 0.66);
    const grad = ctx.createLinearGradient(0, 0, 0, splitY);
    grad.addColorStop(0, '#a87246');
    grad.addColorStop(0.55, '#99643a');
    grad.addColorStop(1, '#87542e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, splitY);

    for (let i = 0; i < 2200; i++) {
      const x = (i * 73) % w;
      const y = (i * 137) % splitY;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,205,145,0.06)' : 'rgba(65,34,12,0.08)';
      ctx.fillRect(x, y, 2, 2);
    }

    // 腰線飾條 (Chair Rail)
    ctx.fillStyle = '#4f2b12';
    ctx.fillRect(0, splitY - 6, w, 14);
    ctx.fillStyle = '#7d4923';
    ctx.fillRect(0, splitY - 3, w, 6);

    // 下半部實木護牆板
    ctx.fillStyle = '#6b3c1b';
    ctx.fillRect(0, splitY + 8, w, h - splitY - 8);
    const panelW = 64;
    for (let x = 0; x < w; x += panelW) {
      ctx.fillStyle = '#784521';
      ctx.fillRect(x + 4, splitY + 14, panelW - 8, h - splitY - 22);
      ctx.strokeStyle = '#47250e';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 6, splitY + 16, panelW - 12, h - splitY - 26);
    }
  }, 4, 1, true);
}

function createEntryTileTexture() {
  // 玄關落塵區暖紅陶石板地磚
  return _makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#4d3124';
    ctx.fillRect(0, 0, w, h);
    const step = 64;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const alt = ((x / step + y / step) % 2 === 0);
        ctx.fillStyle = alt ? '#664130' : '#593728';
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
        ctx.strokeStyle = '#362016';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
      }
    }
  }, 2, 2, true);
}

function createBathroomTileTexture() {
  return _makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#a68763';
    ctx.fillRect(0, 0, w, h);
    const step = 64;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const alt = ((x / step + y / step) % 2 === 0);
        ctx.fillStyle = alt ? '#b59672' : '#9e7f5b';
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
        ctx.strokeStyle = '#75593b';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
      }
    }
  }, 3, 3, true);
}

function createBasementStoneTexture() {
  return _makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#291d16';
    ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 4, rh = h / rows, cw = w / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * cw + off, y = r * rh;
        const v = ((r * 11 + c * 17) % 5) - 2;
        ctx.fillStyle = `rgb(${50 + v * 4}, ${38 + v * 3}, ${29 + v * 3})`;
        ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
        ctx.strokeStyle = '#170f0a';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, cw, rh);
      }
    }
  }, 4, 2, true);
}

function createCozyRugTexture(bgHex, borderHex, accentHex) {
  return _makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 3600; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,205,140,0.05)' : 'rgba(45,18,6,0.09)';
      ctx.fillRect((i * 97) % w, (i * 53) % h, 2, 2);
    }

    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 18;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.strokeRect(42, 42, w - 84, h - 84);

    const cx = w / 2, cy = h / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 95, 0, Math.PI * 2);
    ctx.stroke();

    for (let k = 0; k < 2; k++) {
      ctx.save();
      ctx.rotate((k * Math.PI) / 4);
      ctx.strokeRect(-58, -58, 116, 116);
      ctx.restore();
    }
    ctx.restore();
  }, 1, 1, true);
}

function createWarmWindowTexture() {
  return _makeCanvasTex(256, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#4f304e');
    sky.addColorStop(0.38, '#b8532c');
    sky.addColorStop(0.74, '#e6882e');
    sky.addColorStop(1, '#f7be59');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sx = 156, sy = 215;
    const sunGlow = ctx.createRadialGradient(sx, sy, 10, sx, sy, 130);
    sunGlow.addColorStop(0, 'rgba(255, 214, 115, 0.92)');
    sunGlow.addColorStop(0.45, 'rgba(255, 145, 38, 0.5)');
    sunGlow.addColorStop(1, 'rgba(255, 120, 15, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ffd97d';
    ctx.beginPath();
    ctx.arc(sx, sy, 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3d2114';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.78);
    ctx.lineTo(48, h * 0.72);
    ctx.lineTo(88, h * 0.78);
    ctx.lineTo(135, h * 0.73);
    ctx.lineTo(175, h * 0.68);
    ctx.lineTo(215, h * 0.75);
    ctx.lineTo(w, h * 0.74);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#4d2b13';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    for (let y = 130; y < h; y += 120) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
  }, 1, 1, true);
}

function createFamilyPhotoTexture(variant) {
  return _makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e3be8a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = variant === 0 ? '#d9a462' : '#cf9157';
    ctx.fillRect(16, 16, w - 32, h - 32);

    ctx.fillStyle = '#f5c573';
    ctx.beginPath();
    ctx.arc(128, 110, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3b4e7a';
    ctx.fillRect(62, 128, 36, 76);
    ctx.fillStyle = '#e0ae7e';
    ctx.beginPath(); ctx.arc(80, 108, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c2538';
    ctx.beginPath(); ctx.arc(80, 102, 18, Math.PI, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#b85050';
    ctx.fillRect(156, 134, 34, 70);
    ctx.fillStyle = '#e0ae7e';
    ctx.beginPath(); ctx.arc(173, 114, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a3228';
    ctx.beginPath(); ctx.arc(173, 112, 18, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();

    ctx.fillStyle = '#4568b8';
    ctx.fillRect(112, 150, 30, 54);
    ctx.fillStyle = '#e0ae7e';
    ctx.beginPath(); ctx.arc(127, 134, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#dfe4f2';
    ctx.beginPath(); ctx.arc(127, 129, 15, Math.PI, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#996426';
    ctx.lineWidth = 6;
    ctx.strokeRect(16, 16, w - 32, h - 32);
  }, 1, 1, true);
}

function createTvScreenTexture() {
  return _makeCanvasTex(256, 160, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#361c2e');
    g.addColorStop(0.55, '#b85028');
    g.addColorStop(1, '#f59c38');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ffe082';
    ctx.beginPath(); ctx.arc(128, 86, 26, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#29150c';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, 108);
    ctx.lineTo(54, 88);
    ctx.lineTo(106, 104);
    ctx.lineTo(156, 82);
    ctx.lineTo(212, 102);
    ctx.lineTo(w, 92);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 232, 185, 0.85)';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('EVENING AMBIENT', 14, 22);
  }, 1, 1, true);
}

function createPortalRuneTexture(primaryHex, secondaryHex, numeral) {
  return _makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 240);
    rad.addColorStop(0, primaryHex);
    rad.addColorStop(0.55, secondaryHex);
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(255, 240, 210, 0.88)';
    ctx.shadowColor = primaryHex;
    ctx.shadowBlur = 16;

    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 210, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 182, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 184, Math.sin(a) * 184);
      ctx.lineTo(Math.cos(a) * 208, Math.sin(a) * 208);
      ctx.stroke();
    }

    for (let t = 0; t < 2; t++) {
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + t * Math.PI + Math.PI / 6;
        const px = Math.cos(a) * 155;
        const py = Math.sin(a) * 155;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }

    if (numeral) {
      ctx.fillStyle = '#ffefd6';
      ctx.font = 'bold 68px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(numeral, 0, 4);
    }
    ctx.restore();
  }, 1, 1, true);
}

function createPlayerFaceTexture() {
  return _makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f0c296';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(235, 115, 100, 0.24)';
    ctx.beginPath(); ctx.ellipse(58, 168, 22, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(198, 168, 22, 11, 0, 0, Math.PI * 2); ctx.fill();

    for (const ex of [76, 180]) {
      ctx.fillStyle = '#fff8ee';
      ctx.beginPath(); ctx.ellipse(ex, 136, 24, 26, 0, 0, Math.PI * 2); ctx.fill();

      const iris = ctx.createLinearGradient(ex, 114, ex, 160);
      iris.addColorStop(0, '#1c2b59');
      iris.addColorStop(0.6, '#3968c4');
      iris.addColorStop(1, '#6ee2ff');
      ctx.fillStyle = iris;
      ctx.beginPath(); ctx.ellipse(ex, 138, 17, 21, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#0e1429';
      ctx.beginPath(); ctx.ellipse(ex, 139, 8, 11, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex - 6, 129, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ex + 6, 146, 2.8, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#2b2438';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(ex, 135, 24, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    }

    ctx.strokeStyle = '#9aa4c2';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(52, 102); ctx.lineTo(98, 105); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(158, 105); ctx.lineTo(204, 102); ctx.stroke();

    ctx.strokeStyle = '#9e5c4c';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(128, 186, 14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }, 1, 1, true);
}

function createLightBeamTexture() {
  return _makeCanvasTex(128, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255, 175, 75, 0.42)');
    g.addColorStop(0.55, 'rgba(255, 140, 40, 0.16)');
    g.addColorStop(1, 'rgba(255, 120, 20, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const side = ctx.createLinearGradient(0, 0, w, 0);
    side.addColorStop(0, 'rgba(0,0,0,1)');
    side.addColorStop(0.24, 'rgba(0,0,0,0)');
    side.addColorStop(0.76, 'rgba(0,0,0,0)');
    side.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = side;
    ctx.fillRect(0, 0, w, h);
  }, 1, 1, false);
}

function createLightPoolTexture() {
  return _makeCanvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255, 165, 50, 0.42)');
    g.addColorStop(0.45, 'rgba(255, 125, 25, 0.18)');
    g.addColorStop(1, 'rgba(255, 100, 10, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, 1, 1, false);
}

// ---------------------------------------------------------------------
// 主初始化函式：建造暖橘黃木質溫馨三層樓家庭建築
// ---------------------------------------------------------------------
function initHub3D() {
  if (typeof THREE === 'undefined') {
    console.warn('[Hub3D] Three.js 尚未載入，請確認 index.html 已引入 three.min.js');
    return;
  }

  hubAnimatedObjects = [];
  hubWarmLights = [];
  hubRoomDoors = [];
  hubInteractables = [];
  hubFirstPersonOnlyMeshes = [];
  hubDoors = {};

  hubScene = new THREE.Scene();
  hubScene.background = new THREE.Color(0x140a04);
  hubScene.fog = new THREE.FogExp2(0x160b04, 0.015);

  hubCamera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 120);
  hubCamera.rotation.order = 'YXZ';
  hubCamera.position.set(-1.0, 12.8, 12.6);

  hubRenderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  hubRenderer.setSize(window.innerWidth, window.innerHeight);
  hubRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  hubRenderer.shadowMap.enabled = true;
  hubRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
  hubRenderer.outputEncoding = THREE.sRGBEncoding;
  hubRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  // 降低整體曝光，消除刺眼死白反光，呈現燭光與木質溫潤層次
  hubRenderer.toneMappingExposure = 0.66;
  hubRenderer.domElement.id = 'hub3d-canvas';
  hubRenderer.domElement.style.position = 'fixed';
  hubRenderer.domElement.style.inset = '0';
  hubRenderer.domElement.style.zIndex = '5';
  hubRenderer.domElement.style.display = 'none';
  document.body.appendChild(hubRenderer.domElement);

  // 暖琥珀色環境反射貼圖 (PMREM)
  try {
    const pmrem = new THREE.PMREMGenerator(hubRenderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x2e170a);
    const warmCeiling = new THREE.Mesh(
      new THREE.SphereGeometry(20, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0x542b12, side: THREE.BackSide })
    );
    envScene.add(warmCeiling);
    const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(2.5, 8, 8), new THREE.MeshBasicMaterial({ color: 0xe68429 }));
    sunOrb.position.set(-8, 10, -6);
    envScene.add(sunOrb);
    hubScene.environment = pmrem.fromScene(envScene).texture;
    pmrem.dispose();
  } catch (err) {
    console.warn('[Hub3D] 環境貼圖略過:', err);
  }

  // -------------------------------------------------------------------
  // 溫馨暖橘黃低眩光照明系統 (Cozy Low-Glare Candlelit Amber-Orange)
  // -------------------------------------------------------------------
  const hemiLight = new THREE.HemisphereLight(0xff8c38, 0x261005, 0.18);
  hubScene.add(hemiLight);
  hubHemi = hemiLight;

  const sunLight = new THREE.DirectionalLight(0xff7b22, 0.44);
  sunLight.position.set(-9, 19, -8);
  sunLight.target.position.set(0, 0, 1);
  hubScene.add(sunLight.target);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 46;
  sunLight.shadow.camera.left = -15;
  sunLight.shadow.camera.right = 15;
  sunLight.shadow.camera.top = 15;
  sunLight.shadow.camera.bottom = -15;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.025;
  hubScene.add(sunLight);
  hubSun = sunLight;

  const frontWarmFill = new THREE.DirectionalLight(0xff8826, 0.07);
  frontWarmFill.position.set(4, 14, 14);
  hubScene.add(frontWarmFill);

  // 第一人稱隨身暖光提燈（微弱柔和，避免室內暗角看不清且不過曝）
  hubFpLanternLight = new THREE.PointLight(0xff8a29, 0.0, 5.2, 1.8);
  hubScene.add(hubFpLanternLight);

  // -------------------------------------------------------------------
  // 共用木質感家居材質 (Rich Satin Wood & Warm Terracotta)
  // -------------------------------------------------------------------
  const oakTex = createWarmOakFloorTextures();
  const wallTex = createWarmWallTexture();
  const entryTileTex = createEntryTileTexture();
  const tileTex = createBathroomTileTexture();
  const stoneTex = createBasementStoneTexture();
  const beamTex = createLightBeamTexture();
  const poolTex = createLightPoolTexture();
  const walnutWoodTex = createRichWoodFurnitureTexture(86, 48, 24, 2, 2);
  const honeyWoodTex = createRichWoodFurnitureTexture(138, 82, 42, 2, 2);
  const cedarDoorTex = createRichWoodFurnitureTexture(124, 70, 34, 1, 2);

  const matOakFloor = new THREE.MeshStandardMaterial({
    map: oakTex.colorMap,
    bumpMap: oakTex.bumpMap,
    bumpScale: 0.032,
    roughness: 0.68,
    metalness: 0.02
  });
  const matDarkWood = new THREE.MeshStandardMaterial({ map: walnutWoodTex, roughness: 0.66, metalness: 0.04 });
  const matHoneyWood = new THREE.MeshStandardMaterial({ map: honeyWoodTex, roughness: 0.62, metalness: 0.03 });
  const matDoorWood = new THREE.MeshStandardMaterial({ map: cedarDoorTex, roughness: 0.56, metalness: 0.04 });
  const matCreamWall = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.88, metalness: 0.01 });
  const matEntryTile = new THREE.MeshStandardMaterial({ map: entryTileTex, roughness: 0.58, metalness: 0.04 });
  const matTileFloor = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.48, metalness: 0.04 });
  const matBasementStone = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.84, metalness: 0.05 });
  const matBrass = new THREE.MeshStandardMaterial({ color: 0xc98c2c, roughness: 0.36, metalness: 0.78 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x2e2520, roughness: 0.54, metalness: 0.68 });
  const matPorcelain = new THREE.MeshStandardMaterial({ color: 0xd9c2a3, roughness: 0.34, metalness: 0.03 });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0xffd394, transparent: true, opacity: 0.34, roughness: 0.16, clearcoat: 0.75
  });

  function addMesh(geo, mat, x, y, z, parent = hubScene, cast = true, receive = true) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = receive;
    parent.add(m);
    return m;
  }

  function addBox(w, h, d, matOrColor, x, y, z, parent = hubScene, cast = true, receive = true) {
    const mat = (typeof matOrColor === 'number')
      ? new THREE.MeshStandardMaterial({ color: matOrColor, roughness: 0.72 })
      : matOrColor;
    return addMesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent, cast, receive);
  }

  // 房間實木門工廠：含深胡桃木門框、門楣、可自動感應平滑推開的實體木門扇與黃銅門把
  // orientation: 'z' 表示門框沿 Z 軸展開（牆壁在 X = const），'x' 表示門框沿 X 軸展開（牆壁在 Z = const）
  function addRoomDoor(opts) {
    const {
      x, y, z, orientation = 'x', width = 1.18, height = 2.22,
      openDir = 1, hasGlass = false, isFrontDoor = false, parent
    } = opts;

    const g = new THREE.Group();
    g.position.set(x, y, z);
    if (orientation === 'z') g.rotation.y = Math.PI / 2;

    const frameThick = 0.11;
    const frameDepth = 0.32;
    // 左右門框柱＋頂部門楣飾板
    addBox(frameThick, height + 0.08, frameDepth, matDarkWood, -width / 2 - frameThick / 2, (height + 0.08) / 2, 0, g);
    addBox(frameThick, height + 0.08, frameDepth, matDarkWood, width / 2 + frameThick / 2, (height + 0.08) / 2, 0, g);
    addBox(width + frameThick * 2 + 0.12, 0.14, frameDepth + 0.05, matDarkWood, 0, height + 0.08, 0, g);
    // 實木門檻
    addBox(width + 0.1, 0.035, frameDepth, matDarkWood, 0, 0.0175, 0, g, false, true);

    // 鉸鏈軸心群組（位於門框左側內緣）
    const pivot = new THREE.Group();
    pivot.position.set(-width / 2 + 0.02, 0, 0);

    const leafW = width - 0.04;
    const leafH = height - 0.03;
    const leafD = isFrontDoor ? 0.085 : 0.065;
    const cx = leafW / 2;

    if (hasGlass) {
      // 廚房／浴室木框磨砂玻璃門
      addBox(leafW, 0.92, leafD, matDoorWood, cx, 0.46, 0, pivot);
      addBox(0.14, leafH - 0.92, leafD, matDoorWood, 0.07, 0.92 + (leafH - 0.92) / 2, 0, pivot);
      addBox(0.14, leafH - 0.92, leafD, matDoorWood, leafW - 0.07, 0.92 + (leafH - 0.92) / 2, 0, pivot);
      addBox(leafW, 0.16, leafD, matDoorWood, cx, leafH - 0.08, 0, pivot);
      addBox(leafW - 0.28, 0.05, leafD * 0.8, matDarkWood, cx, 1.48, 0, pivot);
      addBox(0.05, leafH - 1.08, leafD * 0.8, matDarkWood, cx, 0.92 + (leafH - 1.08) / 2, 0, pivot);
      addMesh(new THREE.PlaneGeometry(leafW - 0.28, leafH - 1.08), matGlass, cx, 0.92 + (leafH - 1.08) / 2, 0, pivot, false, false);
    } else {
      // 實木雕花嵌板房門 / 大門
      addBox(leafW, leafH, leafD, matDoorWood, cx, leafH / 2, 0, pivot);
      // 上下立體木嵌板框線
      addBox(leafW * 0.68, 0.72, leafD + 0.02, matDarkWood, cx, 1.56, 0, pivot);
      addBox(leafW * 0.56, 0.58, leafD + 0.03, matHoneyWood, cx, 1.56, 0, pivot);
      addBox(leafW * 0.68, 0.66, leafD + 0.02, matDarkWood, cx, 0.58, 0, pivot);
      addBox(leafW * 0.56, 0.52, leafD + 0.03, matHoneyWood, cx, 0.58, 0, pivot);
      if (isFrontDoor) {
        // 大門黃銅門環與貓眼裝飾
        addMesh(new THREE.TorusGeometry(0.085, 0.016, 8, 18), matBrass, cx, 1.45, -leafD / 2 - 0.02, pivot);
        addMesh(new THREE.TorusGeometry(0.085, 0.016, 8, 18), matBrass, cx, 1.45, leafD / 2 + 0.02, pivot);
      }
    }

    // 雙側黃銅門鎖與手把
    for (const side of [-1, 1]) {
      const hz = side * (leafD / 2 + 0.025);
      addBox(0.045, 0.16, 0.02, matBrass, leafW - 0.13, 1.02, hz, pivot);
      addBox(0.11, 0.03, 0.03, matBrass, leafW - 0.17, 1.02, hz + side * 0.025, pivot);
    }

    g.add(pivot);
    parent.add(g);

    const doorObj = {
      x, y, z,
      pivot,
      openAngle: openDir * 1.42,
      currentAngle: isFrontDoor ? 0.18 * openDir : 0.35 * openDir,
      isFrontDoor
    };
    pivot.rotation.y = doorObj.currentAngle;
    hubRoomDoors.push(doorObj);
    return doorObj;
  }

  // 柔和暖橘黃吊燈工廠（低眩光、溫馨光暈）
  function addCeilingLamp(x, y, z, floorY, colorHex, intensity, distance, parent) {
    addMesh(new THREE.CylinderGeometry(0.028, 0.028, 0.38, 8), matBrass, x, y - 0.19, z, parent, false, false);
    addMesh(
      new THREE.ConeGeometry(0.38, 0.25, 18, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0xe89b48, emissive: 0xd95f00, emissiveIntensity: 0.85, roughness: 0.42, side: THREE.DoubleSide
      }),
      x, y - 0.42, z, parent, false, false
    );
    addMesh(
      new THREE.SphereGeometry(0.095, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffb854 }),
      x, y - 0.48, z, parent, false, false
    );

    const coneH = Math.max(2.2, (y - 0.5) - floorY);
    const coneMat = new THREE.MeshBasicMaterial({
      map: beamTex, color: 0xff841f, transparent: true, opacity: 0.11,
      depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.0, coneH, 20, 1, true), coneMat);
    cone.position.set(x, floorY + coneH * 0.5, z);
    parent.add(cone);

    const poolMat = new THREE.MeshBasicMaterial({
      map: poolTex, color: 0xff7b14, transparent: true, opacity: 0.16,
      depthWrite: false, blending: THREE.AdditiveBlending
    });
    const pool = new THREE.Mesh(new THREE.CircleGeometry(2.6, 24), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(x, floorY + 0.032, z);
    parent.add(pool);

    const pl = new THREE.PointLight(colorHex, intensity, distance, 1.7);
    pl.position.set(x, y - 0.65, z);
    parent.add(pl);
    hubWarmLights.push({ light: pl, base: intensity, poolMat, phase: x * 0.7 + z * 0.5 });
    return pl;
  }

  function addWallSconce(x, y, z, rotY, parent) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    addBox(0.14, 0.24, 0.05, matBrass, 0, 0, 0, g);
    addMesh(
      new THREE.CylinderGeometry(0.08, 0.11, 0.2, 12),
      new THREE.MeshStandardMaterial({ color: 0xffb35c, emissive: 0xe66800, emissiveIntensity: 0.9 }),
      0, 0.06, 0.09, g, false, false
    );
    const sl = new THREE.PointLight(0xff8019, 0.95, 5.5, 1.75);
    sl.position.set(0, 0.1, 0.28);
    g.add(sl);
    hubWarmLights.push({ light: sl, base: 0.95, phase: x + z });
    parent.add(g);
  }

  function buildStaircase(xCenter, yStart, zStart, yEnd, zEnd, width, steps, parent) {
    const totalDy = yEnd - yStart;
    const totalDz = zEnd - zStart;
    const stepH = Math.abs(totalDy) / steps;
    const stepD = Math.abs(totalDz) / steps;
    const dirZ = Math.sign(totalDz);
    const goingDown = totalDy < 0;

    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const sy = yStart + totalDy * t;
      const sz = zStart + totalDz * t;
      addBox(width, stepH + 0.06, stepD + 0.04, matHoneyWood, xCenter, sy - stepH * 0.2, sz, parent, true, true);
      addBox(width + 0.04, 0.04, 0.06, matDarkWood, xCenter, sy + stepH * 0.28, sz + dirZ * (stepD * 0.48), parent, false, true);
    }

    const slopeLen = Math.hypot(totalDy, totalDz);
    const slopeAngle = Math.atan2(totalDy, totalDz);
    const midY = (yStart + yEnd) / 2;
    const midZ = (zStart + zEnd) / 2;
    for (const side of [-1, 1]) {
      const rx = xCenter + side * (width / 2 + 0.06);
      const stringer = addBox(0.12, 0.26, slopeLen, matDarkWood, rx, midY - 0.1, midZ, parent);
      stringer.rotation.x = -slopeAngle;

      const handrail = addBox(0.1, 0.1, slopeLen, matHoneyWood, rx, midY + 0.85, midZ, parent);
      handrail.rotation.x = -slopeAngle;

      for (let p = 0; p <= 4; p++) {
        const pt = p / 4;
        addBox(0.08, 0.92, 0.08, matDarkWood, rx, yStart + totalDy * pt + 0.42, zStart + totalDz * pt, parent);
      }
      if (!goingDown) {
        addMesh(new THREE.SphereGeometry(0.09, 10, 10), matBrass, rx, yStart + 0.92, zStart, parent);
      }
    }
  }

  // ===================================================================
  // 一、二樓 (2F, y = 4.8)：主角臥室（含實木房門與衣櫃）＋環繞走廊觀景區
  // 擴大範圍：x ∈ [-7.4, 8.8], z ∈ [-6.0, 5.4]
  // ===================================================================
  hubFloor2Group = new THREE.Group();
  const Y2 = 4.8;

  // 2F 地板（避開樓梯井 x ∈ [4.65, 6.75], z ∈ [-2.85, 2.0]）
  addBox(12.05, 0.28, 11.4, matOakFloor, -1.375, Y2 - 0.14, -0.3, hubFloor2Group, true, true);
  addBox(4.15, 0.28, 3.4, matOakFloor, 6.725, Y2 - 0.14, 3.7, hubFloor2Group, true, true);
  addBox(2.05, 0.28, 4.85, matOakFloor, 7.775, Y2 - 0.14, -0.425, hubFloor2Group, true, true);
  addBox(4.15, 0.28, 3.15, matOakFloor, 6.725, Y2 - 0.14, -4.425, hubFloor2Group, true, true);

  // 2F 外牆
  addBox(16.2, 4.3, 0.32, matCreamWall, 0.7, Y2 + 2.15, -6.0, hubFloor2Group, true, true);
  addBox(0.32, 4.3, 11.4, matCreamWall, -7.4, Y2 + 2.15, -0.3, hubFloor2Group, true, true);
  addBox(0.32, 4.3, 11.4, matCreamWall, 8.8, Y2 + 2.15, -0.3, hubFloor2Group, true, true);
  addBox(16.2, 0.35, 0.28, matDarkWood, 0.7, Y2 + 0.175, 5.4, hubFloor2Group);
  const f2SouthHigh = addBox(16.2, 3.95, 0.28, matCreamWall, 0.7, Y2 + 2.32, 5.4, hubFloor2Group);
  f2SouthHigh.visible = false;
  hubFirstPersonOnlyMeshes.push(f2SouthHigh);
  const f2Ceiling = addBox(16.2, 0.24, 11.4, matCreamWall, 0.7, Y2 + 4.35, -0.3, hubFloor2Group);
  f2Ceiling.visible = false;
  hubFirstPersonOnlyMeshes.push(f2Ceiling);

  // 2F 天花板實木裝飾橫樑（第一人稱抬頭可見濃厚木質感）
  for (const bx of [-4.6, -1.2, 2.2, 6.6]) {
    const beam = addBox(0.24, 0.22, 11.1, matDarkWood, bx, Y2 + 4.18, -0.3, hubFloor2Group);
    beam.visible = false;
    hubFirstPersonOnlyMeshes.push(beam);
  }

  // 2F 臥室與樓梯走廊隔間牆（x = 4.35，保留 z ∈ [2.6, 3.8] 房門洞）
  addBox(0.24, 4.3, 8.6, matCreamWall, 4.35, Y2 + 2.15, -1.7, hubFloor2Group, true, true);
  addBox(0.24, 4.3, 1.6, matCreamWall, 4.35, Y2 + 2.15, 4.6, hubFloor2Group, true, true);
  addBox(0.28, 2.05, 1.2, matCreamWall, 4.35, Y2 + 3.275, 3.2, hubFloor2Group);
  // 2F 主角臥室實木房門
  addRoomDoor({ x: 4.35, y: Y2, z: 3.2, orientation: 'z', width: 1.16, height: 2.22, openDir: -1, parent: hubFloor2Group });

  // 2F 樓梯井三側木護欄
  addBox(0.12, 0.95, 4.8, matHoneyWood, 4.64, Y2 + 0.475, -0.4, hubFloor2Group);
  addBox(0.12, 0.95, 4.8, matHoneyWood, 6.76, Y2 + 0.475, -0.4, hubFloor2Group);
  addBox(2.2, 0.95, 0.12, matHoneyWood, 5.7, Y2 + 0.475, -2.85, hubFloor2Group);
  addBox(2.24, 0.1, 0.16, matDarkWood, 5.7, Y2 + 0.96, -2.85, hubFloor2Group);
  for (let bz = -2.7; bz <= 1.85; bz += 0.45) {
    addBox(0.06, 0.92, 0.06, matDarkWood, 6.76, Y2 + 0.46, bz, hubFloor2Group);
  }

  // 2F 樓梯後方觀景窗與小休憩角
  const win2FRear = new THREE.Group();
  win2FRear.position.set(6.7, Y2 + 2.25, -5.82);
  win2FRear.add(new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.2), hubWinMat()));
  addBox(2.05, 0.14, 0.2, matHoneyWood, 0, -1.15, 0.05, win2FRear);
  addBox(2.05, 0.14, 0.2, matHoneyWood, 0, 1.15, 0.05, win2FRear);
  hubAddRain(win2FRear, 1.8, 2.2);
  hubCurtains(win2FRear, 1.8, 2.2, new THREE.MeshStandardMaterial({ color: 0xd8c4a0, roughness: 0.9 }));
  hubFloor2Group.add(win2FRear);
  addBox(1.5, 0.42, 0.78, new THREE.MeshStandardMaterial({ color: 0xb56738, roughness: 0.85 }), 7.75, Y2 + 0.21, -5.0, hubFloor2Group);
  addBox(1.5, 0.65, 0.18, new THREE.MeshStandardMaterial({ color: 0x995228, roughness: 0.85 }), 7.75, Y2 + 0.55, -5.34, hubFloor2Group);
  addMesh(new THREE.CylinderGeometry(0.2, 0.15, 0.32, 12), new THREE.MeshStandardMaterial({ color: 0x9e4b2b }), 5.05, Y2 + 0.16, -5.3, hubFloor2Group);
  addMesh(new THREE.SphereGeometry(0.36, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3f733c }), 5.05, Y2 + 0.56, -5.3, hubFloor2Group);

  // 2F 主角臥室暖陽大窗戶＋柔和橘黃光束
  const win2F = new THREE.Group();
  win2F.position.set(-1.8, Y2 + 2.35, -5.82);
  win2F.add(new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.35), hubWinMat()));
  addBox(2.25, 0.14, 0.22, matHoneyWood, 0, -1.22, 0.05, win2F);
  addBox(2.25, 0.16, 0.22, matHoneyWood, 0, 1.22, 0.05, win2F);
  hubAddRain(win2F, 2.0, 2.35);
  hubCurtains(win2F, 2.0, 2.35, new THREE.MeshStandardMaterial({ color: 0xa8402a, roughness: 0.88 }));
  addBox(0.14, 2.5, 0.18, matHoneyWood, -1.05, 0, 0.04, win2F);
  addBox(0.14, 2.5, 0.18, matHoneyWood, 1.05, 0, 0.04, win2F);
  const curtainMat = new THREE.MeshStandardMaterial({ color: 0xb05e2e, roughness: 0.88 });
  addBox(0.38, 2.65, 0.14, curtainMat, -1.18, -0.05, 0.1, win2F);
  addBox(0.38, 2.65, 0.14, curtainMat, 1.18, -0.05, 0.1, win2F);
  hubFloor2Group.add(win2F);

  const warmShaftMat = new THREE.MeshBasicMaterial({
    map: beamTex, color: 0xff8c29, transparent: true, opacity: 0.15,
    depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  });
  const warmShaft = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 5.4), warmShaftMat);
  warmShaft.position.set(-1.2, Y2 + 1.5, -3.6);
  warmShaft.rotation.set(0.52, 0.2, -0.22);
  hubFloor2Group.add(warmShaft);

  // 2F 主角臥室編織地毯
  const rug2F = new THREE.MeshStandardMaterial({
    map: createCozyRugTexture('#ba8f63', '#994323', '#bf7828'), roughness: 0.92
  });
  addBox(4.4, 0.025, 3.8, rug2F, -3.7, Y2 + 0.012, 0.6, hubFloor2Group, false, true);


  // ---- 2F 格局：臥室東牆（x = -0.4，房門 z ∈ [2.6, 3.8]）＋書房（北側）＋走廊（南側） ----
  addBox(0.24, 4.3, 8.6, matCreamWall, -0.4, Y2 + 2.15, -1.7, hubFloor2Group, true, true);
  addBox(0.24, 4.3, 1.6, matCreamWall, -0.4, Y2 + 2.15, 4.6, hubFloor2Group, true, true);
  addBox(0.28, 2.05, 1.2, matCreamWall, -0.4, Y2 + 3.275, 3.2, hubFloor2Group);
  for (const dz of [2.56, 3.84]) addBox(0.34, 2.3, 0.1, matDarkWood, -0.4, Y2 + 1.15, dz, hubFloor2Group);
  addBox(0.34, 0.12, 1.4, matDarkWood, -0.4, Y2 + 2.3, 3.2, hubFloor2Group);
  { // 書房與走廊之間：兩段矮書櫃（中間留通道 x ∈ [1.4, 2.6]）
    const bookCols = [0x8a2f2a, 0x2f5a8a, 0x3f7a4a, 0xc9a35a, 0x6a3a7a, 0xd8cfb8];
    for (const [x0, x1] of [[-0.28, 1.4], [2.6, 4.23]]) { const cx = (x0 + x1) / 2, w = x1 - x0;
      addBox(w, 1.25, 0.4, matHoneyWood, cx, Y2 + 0.625, 2.0, hubFloor2Group);
      addBox(w + 0.04, 0.06, 0.44, matDarkWood, cx, Y2 + 1.28, 2.0, hubFloor2Group);
      for (const sy of [0.42, 0.84]) addBox(w - 0.06, 0.03, 0.36, matDarkWood, cx, Y2 + sy, 2.0, hubFloor2Group);
      for (let row = 0; row < 3; row++) for (let i = 0; i < Math.floor(w / 0.09); i++) { const h = 0.22 + ((i * 7 + row * 3) % 5) * 0.025;
        addBox(0.07, h, 0.26, bookCols[(i + row * 2) % bookCols.length], x0 + 0.08 + i * 0.09, Y2 + 0.06 + row * 0.42 + h / 2, 2.0 + (row === 1 ? 0.04 : -0.04), hubFloor2Group); }
      addMesh(new THREE.CylinderGeometry(0.1, 0.08, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0x9e4b2b }), x0 + 0.3, Y2 + 1.4, 2.0, hubFloor2Group);
      addMesh(new THREE.SphereGeometry(0.18, 12, 10), new THREE.MeshStandardMaterial({ color: 0x42753f }), x0 + 0.3, Y2 + 1.6, 2.0, hubFloor2Group); }
  }
  { // 書房：閱讀椅、邊桌、立燈、圓形地毯、牆上地圖
    const matChair = new THREE.MeshStandardMaterial({ color: 0x7a3a2a, roughness: 0.85 });
    const chair = new THREE.Group(); chair.position.set(3.4, Y2, -4.4); chair.rotation.y = -0.6;
    addBox(0.8, 0.36, 0.75, matChair, 0, 0.3, 0, chair); addBox(0.8, 0.7, 0.2, matChair, 0, 0.75, -0.3, chair);
    for (const s of [-1, 1]) addBox(0.16, 0.5, 0.75, matChair, s * 0.42, 0.45, 0, chair);
    for (const [lx, lz] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) addBox(0.06, 0.14, 0.06, matDarkWood, lx, 0.07, lz, chair);
    hubFloor2Group.add(chair);
    addMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 20), matHoneyWood, 2.6, Y2 + 0.58, -4.95, hubFloor2Group);
    addMesh(new THREE.CylinderGeometry(0.04, 0.06, 0.56, 10), matDarkWood, 2.6, Y2 + 0.28, -4.95, hubFloor2Group);
    addMesh(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 12), matPorcelain, 2.5, Y2 + 0.65, -4.9, hubFloor2Group);
    addBox(0.2, 0.05, 0.28, 0x2f5a8a, 2.7, Y2 + 0.625, -5.0, hubFloor2Group);
    addMesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 8), matBrass, 4.0, Y2 + 0.8, -5.4, hubFloor2Group);
    addMesh(new THREE.CylinderGeometry(0.16, 0.24, 0.26, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0c98a, emissive: 0xd97a10, emissiveIntensity: 0.8, side: THREE.DoubleSide }), 4.0, Y2 + 1.65, -5.4, hubFloor2Group);
    const studyLamp = new THREE.PointLight(0xffa040, 0.9, 5.5, 1.7); studyLamp.position.set(3.9, Y2 + 1.6, -5.2); hubFloor2Group.add(studyLamp); hubWarmLights.push({ light: studyLamp, base: 0.9, phase: 1.7 });
    const rugStudy = new THREE.MeshStandardMaterial({ map: createCozyRugTexture('#3a5a6a', '#c9a35a', '#7a3a2a'), roughness: 0.92 });
    addMesh(new THREE.CylinderGeometry(1.4, 1.4, 0.02, 40), rugStudy, 2.2, Y2 + 0.012, -2.6, hubFloor2Group, false, true);
    const map = addBox(1.8, 1.1, 0.04, new THREE.MeshStandardMaterial({ color: 0xd8c08a, roughness: 0.9 }), 2.0, Y2 + 2.3, -5.82, hubFloor2Group);
    addBox(1.9, 1.2, 0.03, matDarkWood, 2.0, Y2 + 2.3, -5.84, hubFloor2Group);
    for (let i = 0; i < 6; i++) addBox(0.3 + (i % 3) * 0.1, 0.18, 0.01, [0x6a8a5a, 0x5a7a9a, 0x9a7a5a][i % 3], 1.4 + (i % 3) * 0.55, Y2 + 2.05 + Math.floor(i / 3) * 0.45, -5.79, hubFloor2Group);
  }
  { // 走廊：長條地毯＋吸頂燈
    const runner = new THREE.MeshStandardMaterial({ map: createCozyRugTexture('#8a3a2a', '#c9a35a', '#5a2a1a'), roughness: 0.92 });
    addBox(4.2, 0.02, 1.0, runner, 1.95, Y2 + 0.012, 3.4, hubFloor2Group, false, true);
    addCeilingLamp(1.9, Y2 + 4.1, 3.6, Y2, 0xff9a3a, 0.9, 9, hubFloor2Group);
  }

  // ---- 臥室細節：串燈、壁鐘、海報、浮空層板與公仔、懶骨頭、洗衣籃、拖鞋 ----
  { const bulbCols = [0xffd27a, 0xff9a5a, 0xfff2c0, 0xffb0c8];
    let prev = null;
    for (let i = 0; i <= 26; i++) { const u = i / 26, x = -7.0 + u * 6.2, y = Y2 + 3.25 - Math.sin(u * Math.PI * 3) ** 2 * 0.28, z = -5.74;
      const c = bulbCols[i % 4]; addMesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.4 }), x, y - 0.05, z, hubFloor2Group);
      if (prev) { const dx = x - prev[0], dy = y - prev[1], L = Math.hypot(dx, dy); const w = addMesh(new THREE.CylinderGeometry(0.006, 0.006, L, 4), matIron, (x + prev[0]) / 2, (y + prev[1]) / 2, z, hubFloor2Group); w.rotation.z = Math.atan2(-dx, dy); }
      prev = [x, y]; }
    const fairy = new THREE.PointLight(0xffc070, 0.6, 6, 1.8); fairy.position.set(-3.9, Y2 + 3.0, -5.3); hubFloor2Group.add(fairy); hubWarmLights.push({ light: fairy, base: 0.6, phase: 0.4 }); }
  { const clk = new THREE.Group(); clk.position.set(-7.22, Y2 + 2.75, -1.6); clk.rotation.y = Math.PI / 2; hubFloor2Group.add(clk);
    addMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 32).rotateX(Math.PI / 2), matDarkWood, 0, 0, 0, clk); addMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.02, 32).rotateX(Math.PI / 2), matPorcelain, 0, 0, 0.03, clk);
    for (let i = 0; i < 12; i++) addBox(0.02, i % 3 ? 0.03 : 0.06, 0.01, matIron, Math.sin(i / 12 * Math.PI * 2) * 0.23, Math.cos(i / 12 * Math.PI * 2) * 0.23, 0.045, clk).rotation.z = -i / 12 * Math.PI * 2;
    const hm = new THREE.Group(); hm.position.z = 0.05; clk.add(hm); addBox(0.018, 0.2, 0.01, matIron, 0, 0.09, 0, hm); hubAnimatedObjects.push({ type: 'spinZ', mesh: hm, speed: -0.3 });
    const hh = new THREE.Group(); hh.position.z = 0.055; clk.add(hh); addBox(0.025, 0.13, 0.01, matIron, 0, 0.055, 0, hh); hh.rotation.z = -1.2; hubAnimatedObjects.push({ type: 'spinZ', mesh: hh, speed: -0.025 }); }
  for (const [z, kind] of [[1.55, 'sunset'], [3.35, 'phoenix']]) {
    const tex = _makeCanvasTex(128, 176, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h); if (kind === 'sunset') { g.addColorStop(0, '#2a1a4a'); g.addColorStop(0.6, '#e8705a'); g.addColorStop(1, '#ffc27a'); } else { g.addColorStop(0, '#1a0a14'); g.addColorStop(1, '#5a1a1a'); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      if (kind === 'sunset') { ctx.fillStyle = '#fff0b0'; ctx.beginPath(); ctx.arc(64, 120, 22, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1a1030'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, 130); ctx.lineTo(40, 112); ctx.lineTo(80, 128); ctx.lineTo(128, 108); ctx.lineTo(128, h); ctx.fill(); }
      else { ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.moveTo(64, 40); ctx.lineTo(10, 90); ctx.lineTo(50, 86); ctx.lineTo(64, 140); ctx.lineTo(78, 86); ctx.lineTo(118, 90); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff0a0'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('涅槃', 64, 165); }
    }, 1, 1, true);
    addBox(0.04, 1.0, 0.76, matDarkWood, -7.21, Y2 + 2.45, z, hubFloor2Group);
    addMesh(new THREE.PlaneGeometry(0.66, 0.9).rotateY(Math.PI / 2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), -7.18, Y2 + 2.45, z, hubFloor2Group); }
  { addBox(1.5, 0.05, 0.28, matHoneyWood, -4.3, Y2 + 2.25, -5.7, hubFloor2Group);
    for (const [x, c1, c2] of [[-4.85, 0x2c3f8f, 0xe6eaf5], [-4.5, 0xe63946, 0x222222], [-4.15, 0xffbe2e, 0xff8c00]]) {
      addMesh(new THREE.CylinderGeometry(0.05, 0.07, 0.14, 10), new THREE.MeshStandardMaterial({ color: c1 }), x, Y2 + 2.35, -5.7, hubFloor2Group);
      addMesh(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf0c296 }), x, Y2 + 2.47, -5.7, hubFloor2Group);
      addMesh(new THREE.SphereGeometry(0.058, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: c2 }), x, Y2 + 2.49, -5.7, hubFloor2Group); }
    addMesh(new THREE.CylinderGeometry(0.06, 0.05, 0.09, 10), new THREE.MeshStandardMaterial({ color: 0xc97a3a }), -3.75, Y2 + 2.32, -5.7, hubFloor2Group);
    addMesh(new THREE.CylinderGeometry(0.035, 0.04, 0.16, 8), new THREE.MeshStandardMaterial({ color: 0x4a8a4a }), -3.75, Y2 + 2.44, -5.7, hubFloor2Group);
    for (let i = 0; i < 4; i++) addBox(0.05, 0.2, 0.18, [0x8a2f2a, 0x2f5a8a, 0x3f7a4a, 0xd8cfb8][i], -3.55 + i * 0.06, Y2 + 2.375, -5.7, hubFloor2Group); }
  { const bb = addMesh(new THREE.SphereGeometry(0.5, 20, 14), new THREE.MeshStandardMaterial({ color: 0x6a4a9a, roughness: 0.95 }), -6.5, Y2 + 0.28, -3.0, hubFloor2Group); bb.scale.set(1, 0.6, 1);
    addMesh(new THREE.SphereGeometry(0.22, 14, 10), new THREE.MeshStandardMaterial({ color: 0xf0e0c0, roughness: 0.95 }), -6.55, Y2 + 0.62, -3.12, hubFloor2Group).scale.set(1, 0.6, 0.8);
    addMesh(new THREE.CylinderGeometry(0.24, 0.2, 0.42, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8c4a0, roughness: 0.9, side: THREE.DoubleSide }), -6.85, Y2 + 0.21, -1.55, hubFloor2Group);
    for (let i = 0; i < 3; i++) addMesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshStandardMaterial({ color: [0x2c3f8f, 0xe63946, 0xeef0fa][i] }), -6.85 + (i - 1) * 0.08, Y2 + 0.42 + i * 0.03, -1.55 + (i % 2) * 0.06, hubFloor2Group);
    for (const dz of [-0.09, 0.09]) { const sl = addMesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: 0xe8a0b0, roughness: 0.95 }), -3.95, Y2 + 0.03, 4.0 + dz, hubFloor2Group); sl.scale.set(1.6, 0.35, 0.8); } }

  // 2F 主角睡床
  const bed2F = new THREE.Group();
  addBox(2.65, 0.38, 4.05, matHoneyWood, -5.55, Y2 + 0.24, 2.45, bed2F);
  addBox(2.65, 1.18, 0.14, matDarkWood, -5.55, Y2 + 0.72, 0.46, bed2F);
  addBox(2.65, 0.56, 0.14, matDarkWood, -5.55, Y2 + 0.42, 4.44, bed2F);
  const matCreamSheet = new THREE.MeshStandardMaterial({ color: 0xd9bf9a, roughness: 0.88 });
  const matWarmQuilt = new THREE.MeshStandardMaterial({ color: 0xb34f29, roughness: 0.82 });
  const matWarmTrim = new THREE.MeshStandardMaterial({ color: 0xcf8e38, roughness: 0.68 });
  addBox(2.44, 0.32, 3.82, matCreamSheet, -5.55, Y2 + 0.54, 2.45, bed2F);
  addBox(2.5, 0.34, 2.62, matWarmQuilt, -5.55, Y2 + 0.58, 3.05, bed2F);
  addBox(2.52, 0.36, 0.32, matCreamSheet, -5.55, Y2 + 0.6, 1.78, bed2F);
  addBox(2.53, 0.07, 0.08, matWarmTrim, -5.55, Y2 + 0.77, 1.94, bed2F);
  const p2a = addBox(0.92, 0.2, 0.58, matPorcelain, -6.08, Y2 + 0.78, 0.98, bed2F);
  p2a.rotation.x = 0.2;
  const p2b = addBox(0.92, 0.2, 0.58, matPorcelain, -5.02, Y2 + 0.78, 0.98, bed2F);
  p2b.rotation.x = 0.2;
  hubFloor2Group.add(bed2F);

  // 床頭櫃與橘黃小夜燈
  addBox(0.75, 0.68, 0.72, matHoneyWood, -6.72, Y2 + 0.34, -0.25, hubFloor2Group);
  addMesh(new THREE.CylinderGeometry(0.14, 0.18, 0.26, 14),
    new THREE.MeshStandardMaterial({ color: 0xe89b48, emissive: 0xd95f00, emissiveIntensity: 0.9 }),
    -6.72, Y2 + 0.86, -0.25, hubFloor2Group);
  const bedLampLight = new THREE.PointLight(0xff7f19, 1.05, 6.0, 1.65);
  bedLampLight.position.set(-6.5, Y2 + 1.15, -0.15);
  hubFloor2Group.add(bedLampLight);
  hubWarmLights.push({ light: bedLampLight, base: 1.05, phase: 0.4 });

  // 2F 主角專屬原木雙門大衣櫃（靠隔間牆 x = 3.72, z = -1.35）
  const wardrobe2F = new THREE.Group();
  wardrobe2F.position.set(-0.98, Y2, -1.35);
  addBox(0.92, 2.55, 1.85, matHoneyWood, 0, 1.275, 0, wardrobe2F);
  addBox(0.98, 0.12, 1.94, matDarkWood, 0, 2.58, 0, wardrobe2F);
  addBox(0.05, 2.32, 0.84, matDarkWood, -0.47, 1.26, -0.46, wardrobe2F);
  addBox(0.05, 2.32, 0.84, matDarkWood, -0.47, 1.26, 0.46, wardrobe2F);
  addMesh(new THREE.PlaneGeometry(0.62, 1.85), matGlass, -0.5, 1.28, -0.46, wardrobe2F, false, false).rotation.y = -Math.PI / 2;
  addBox(0.05, 0.24, 0.05, matBrass, -0.51, 1.22, -0.1, wardrobe2F);
  addBox(0.05, 0.24, 0.05, matBrass, -0.51, 1.22, 0.1, wardrobe2F);
  const hangerOrb = addMesh(
    new THREE.OctahedronGeometry(0.16, 0),
    new THREE.MeshStandardMaterial({ color: 0xf5ad31, emissive: 0xd96800, emissiveIntensity: 0.8 }),
    -0.55, 2.82, 0, wardrobe2F, false, false
  );
  hubAnimatedObjects.push({ type: 'spinY', mesh: hangerOrb, speed: 1.4 });
  hubFloor2Group.add(wardrobe2F);

  const wardrobeLight = new THREE.PointLight(0xff8826, 0.95, 5.2, 1.7);
  wardrobeLight.position.set(-2.1, Y2 + 2.2, -1.35);
  hubFloor2Group.add(wardrobeLight);
  hubWarmLights.push({ light: wardrobeLight, base: 0.95, phase: 1.2 });

  // ---- 臥室小互動：電燈開關、窗邊看天氣、床邊坐一下、衣櫃頂的造型展示架 ----
  { const sw = new THREE.Group(); sw.position.set(-0.55, Y2 + 1.3, 2.3); sw.rotation.y = -Math.PI / 2;
    addBox(0.16, 0.24, 0.03, matPorcelain, 0, 0, 0, sw); hubSwitchKnob = addBox(0.05, 0.09, 0.04, matBrass, 0, 0.03, 0.02, sw); hubFloor2Group.add(sw);
    hubInteractables.push({ x: -1.15, y: Y2, z: 2.3, radius: 1.2, label: '按 E 切換【臥室電燈】', action: toggleHubLights }); }
  hubInteractables.push({ x: -1.8, y: Y2, z: -4.9, radius: 1.5, label: '按 E 在【窗邊】看看外面', action: openHubWindowModal });
  hubInteractables.push({ x: -3.9, y: Y2, z: 2.6, radius: 1.5, label: '按 E 在【床邊】坐一下', action: openHubBedModal });
  { hubShelf = new THREE.Group(); hubShelf.position.set(-0.98, Y2 + 2.64, -1.35); addBox(0.7, 0.04, 1.8, matDarkWood, 0, 0.02, 0, hubShelf); hubFloor2Group.add(hubShelf); }

  hubInteractables.push({
    x: -2.15, y: Y2, z: -1.35, radius: 1.95,
    label: '按 E 打開【主角衣櫃】（更換已抽到的服裝）',
    action: openHubWardrobeModal
  });

  // 2F 書櫃
  const shelf2F = new THREE.Group();
  shelf2F.position.set(0.65, Y2, -5.45);
  addBox(1.55, 2.25, 0.52, matHoneyWood, 0, 1.125, 0, shelf2F);
  for (const sy of [0.55, 1.12, 1.68]) {
    addBox(1.46, 0.06, 0.48, matDarkWood, 0, sy, 0.02, shelf2F);
  }
  const bookCols = [0xb33d2e, 0x335f8f, 0x417a50, 0xc2872b, 0x6c427d];
  for (let b = 0; b < 8; b++) {
    addBox(0.11, 0.34, 0.32, bookCols[b % bookCols.length], -0.52 + b * 0.145, 1.32, 0.04, shelf2F);
    addBox(0.11, 0.32, 0.32, bookCols[(b + 2) % bookCols.length], -0.52 + b * 0.145, 0.74, 0.04, shelf2F);
  }
  addMesh(new THREE.CylinderGeometry(0.14, 0.1, 0.2, 12), new THREE.MeshStandardMaterial({ color: 0x9e4b2b }), 0.35, 2.35, 0, shelf2F);
  addMesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshStandardMaterial({ color: 0x42753f }), 0.35, 2.55, 0, shelf2F);
  hubFloor2Group.add(shelf2F);

  // 2F 書桌區
  const desk2F = new THREE.Group();
  addBox(2.6, 0.12, 1.35, matHoneyWood, -4.3, Y2 + 1.18, -4.65, desk2F);
  addBox(0.58, 1.12, 1.22, matDarkWood, -5.22, Y2 + 0.56, -4.65, desk2F);
  addBox(0.58, 1.12, 1.22, matDarkWood, -3.38, Y2 + 0.56, -4.65, desk2F);
  addBox(0.68, 0.08, 0.65, matHoneyWood, -4.3, Y2 + 0.62, -3.7, desk2F);
  addBox(0.68, 0.72, 0.08, matHoneyWood, -4.3, Y2 + 0.98, -3.4, desk2F);
  for (const lx of [-4.57, -4.03]) for (const lz of [-3.97, -3.43]) {
    addBox(0.07, 0.62, 0.07, matDarkWood, lx, Y2 + 0.31, lz, desk2F);
  }
  addMesh(new THREE.CylinderGeometry(0.18, 0.22, 0.07, 14), matBrass, -5.1, Y2 + 1.28, -4.9, desk2F);
  addMesh(new THREE.CylinderGeometry(0.03, 0.04, 0.55, 10), matBrass, -5.1, Y2 + 1.56, -4.9, desk2F);
  const lampShade2F = addMesh(
    new THREE.ConeGeometry(0.28, 0.26, 16, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xe89b48, emissive: 0xd95f00, emissiveIntensity: 0.9, side: THREE.DoubleSide }),
    -5.1, Y2 + 1.88, -4.85, desk2F
  );
  lampShade2F.rotation.x = 0.2;
  const deskLight2F = new THREE.PointLight(0xff7f19, 1.25, 6.2, 1.65);
  deskLight2F.position.set(-4.95, Y2 + 1.9, -4.6);
  hubFloor2Group.add(deskLight2F);
  hubWarmLights.push({ light: deskLight2F, base: 1.25, phase: 2.1 });

  const bookPivot = new THREE.Group();
  bookPivot.position.set(-4.3, Y2 + 1.48, -4.6);
  addBox(0.66, 0.05, 0.5, 0x7d251b, 0, 0, 0, bookPivot);
  const pages = addBox(0.6, 0.08, 0.44, 0xe8cfa4, 0, 0.045, 0, bookPivot);
  pages.material.emissive = new THREE.Color(0x543000);
  addBox(0.68, 0.03, 0.52, matBrass, 0, -0.02, 0, bookPivot);
  const bookHalo = new THREE.Mesh(
    new THREE.RingGeometry(0.3, 0.36, 24),
    new THREE.MeshBasicMaterial({ color: 0xf5ad31, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
  );
  bookHalo.rotation.x = -Math.PI / 2;
  bookHalo.position.y = 0.22;
  bookPivot.add(bookHalo);
  hubBook = bookPivot;
  desk2F.add(bookPivot);

  const photo2F = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.95),
    new THREE.MeshStandardMaterial({ map: createFamilyPhotoTexture(0), roughness: 0.62 })
  );
  photo2F.position.set(-4.3, Y2 + 2.65, -5.81);
  hubFloor2Group.add(photo2F);
  addBox(1.05, 1.05, 0.06, matDarkWood, -4.3, Y2 + 2.65, -5.84, hubFloor2Group);

  hubFloor2Group.add(desk2F);
  addCeilingLamp(-1.4, Y2 + 4.2, 0.4, Y2, 0xff841f, 1.35, 13, hubFloor2Group);
  addCeilingLamp(6.7, Y2 + 4.2, 0.4, Y2, 0xff841f, 1.1, 10, hubFloor2Group);
  hubScene.add(hubFloor2Group);

  hubInteractables.push({
    x: -4.3, y: Y2, z: -3.1, radius: 1.9,
    label: '按 E 翻閱【書桌：知識圖鑑與錯題本】',
    action: openHubCodexModal
  });

  // ===================================================================
  // 樓梯 1 (2F ↔ 1F)：x = 5.7 (寬2.0m)，z = 2.0 (2F) <-> z = -2.6 (1F)
  // ===================================================================
  buildStaircase(5.7, Y2, 2.0, 0.0, -2.6, 2.0, 16, hubScene);

  // ===================================================================
  // 二、一樓 (1F, y = 0.0) — 擴大合理格局：
  //     玄關(東南＋東側大門) / 客廳(中南，電視正對沙發) / 父母房(西南，含房門)
  //     廚房餐廳(西北，含玻璃木門) / 浴室廁所(中北，含木門) / 地下室樓梯門
  //     整體尺寸：x ∈ [-9.6, 9.6] (19.2m), z ∈ [-6.4, 6.2] (12.6m)
  // ===================================================================
  hubFloor1Group = new THREE.Group();
  const Y1 = 0.0;

  // 1F 主實木地板（避開地下室樓梯井 x ∈ [6.95, 8.85], z ∈ [-2.6, 2.1]）
  addBox(16.55, 0.28, 12.6, matOakFloor, -1.325, Y1 - 0.14, -0.1, hubFloor1Group, false, true);
  addBox(2.65, 0.28, 3.8, matOakFloor, 8.275, Y1 - 0.14, -4.5, hubFloor1Group, false, true);
  addBox(2.65, 0.28, 4.1, matOakFloor, 8.275, Y1 - 0.14, 4.15, hubFloor1Group, false, true);

  // 1F-1 玄關落塵區石板地磚 (x ∈ [6.6, 9.45], z ∈ [2.2, 6.05])＋實木高低門檻
  addBox(2.85, 0.02, 3.85, matEntryTile, 8.025, Y1 + 0.01, 4.125, hubFloor1Group, false, true);
  addBox(0.12, 0.045, 3.85, matDarkWood, 6.6, Y1 + 0.0225, 4.125, hubFloor1Group, false, true);

  // 1F-2 浴室磁磚地板 (x ∈ [0.8, 3.8], z ∈ [-6.4, -2.2])
  addBox(3.0, 0.02, 4.2, matTileFloor, 2.3, Y1 + 0.01, -4.3, hubFloor1Group, false, true);

  // 1F 外牆
  addBox(19.2, 4.6, 0.32, matCreamWall, 0.0, Y1 + 2.3, -6.4, hubFloor1Group, true, true);
  addBox(0.32, 4.6, 12.6, matCreamWall, -9.6, Y1 + 2.3, -0.1, hubFloor1Group, true, true);
  // 東側外牆（於 z ∈ [3.55, 4.95] 留出大門洞口！）
  addBox(0.32, 4.6, 9.95, matCreamWall, 9.6, Y1 + 2.3, -1.425, hubFloor1Group, true, true);
  addBox(0.32, 4.6, 1.25, matCreamWall, 9.6, Y1 + 2.3, 5.575, hubFloor1Group, true, true);
  addBox(0.34, 2.25, 1.4, matCreamWall, 9.6, Y1 + 3.475, 4.25, hubFloor1Group);
  // 1F 南側外牆（第三人稱為低護邊，第一人稱為完整木質牆）
  addBox(19.2, 0.35, 0.28, matDarkWood, 0.0, Y1 + 0.175, 6.2, hubFloor1Group);
  const f1SouthHigh = addBox(19.2, 4.25, 0.28, matCreamWall, 0.0, Y1 + 2.47, 6.2, hubFloor1Group);
  f1SouthHigh.visible = false;
  hubFirstPersonOnlyMeshes.push(f1SouthHigh);

  // 1F 天花板裝飾實木橫樑（第一人稱可見溫馨木樑結構）
  for (const bx of [-6.8, -3.2, 0.4, 4.0, 7.6]) {
    const beam1 = addBox(0.24, 0.22, 12.2, matDarkWood, bx, Y1 + 4.46, -0.1, hubFloor1Group);
    beam1.visible = false;
    hubFirstPersonOnlyMeshes.push(beam1);
  }

  // -------------------------------------------------------------------
  // 1F 室內隔間牆與每個房間的實體木門！
  // -------------------------------------------------------------------
  // 1) 父母房間東牆 x = -4.2（保留 z ∈ [1.5, 2.7] 房門洞）
  addBox(0.24, 4.5, 1.7, matCreamWall, -4.2, Y1 + 2.25, 0.65, hubFloor1Group, true, true);
  addBox(0.24, 4.5, 3.5, matCreamWall, -4.2, Y1 + 2.25, 4.45, hubFloor1Group, true, true);
  addBox(0.28, 2.28, 1.2, matCreamWall, -4.2, Y1 + 3.36, 2.1, hubFloor1Group);
  // 父母房北牆 z = -0.2
  addBox(5.4, 4.5, 0.24, matCreamWall, -6.9, Y1 + 2.25, -0.2, hubFloor1Group, true, true);
  // ★ 父母房間實木門
  addRoomDoor({ x: -4.2, y: Y1, z: 2.1, orientation: 'z', width: 1.16, height: 2.22, openDir: 1, parent: hubFloor1Group });

  // 2) 客廳北側電視背景牆 z = -0.2（x ∈ [-4.2, 0.8]，將客廳與廚房明確分隔，電視正對沙發！）
  addBox(5.0, 4.5, 0.24, matCreamWall, -1.7, Y1 + 2.25, -0.2, hubFloor1Group, true, true);
  // 客廳與中央走廊之間的實木拱門框（x ∈ [0.8, 3.2], z = -0.2）
  // ★ 已移除原本擋住往地下室動線的牆段 (x ∈ [3.35, 4.35])，拱門加寬為 x ∈ [0.88, 4.3]，玄關可直通走廊
  addBox(4.15, 1.1, 0.28, matCreamWall, 2.875, Y1 + 3.95, -0.2, hubFloor1Group);
  addBox(0.18, 3.4, 0.3, matDarkWood, 0.88, Y1 + 1.7, -0.2, hubFloor1Group);
  addBox(0.18, 3.4, 0.3, matDarkWood, 4.9, Y1 + 1.7, -0.2, hubFloor1Group);   // 門柱移到樓梯下儲物櫃旁，不再擋路
  addBox(4.1, 0.18, 0.32, matDarkWood, 2.875, Y1 + 3.4, -0.2, hubFloor1Group);

  // 3) 廚房東牆 x = 0.8（z ∈ [-6.4, -0.2]，保留 z ∈ [-1.8, -0.6] 廚房玻璃木門洞）
  addBox(0.24, 4.5, 4.6, matCreamWall, 0.8, Y1 + 2.25, -4.1, hubFloor1Group, true, true);
  addBox(0.24, 4.5, 0.4, matCreamWall, 0.8, Y1 + 2.25, -0.4, hubFloor1Group, true, true);
  addBox(0.28, 2.28, 1.2, matCreamWall, 0.8, Y1 + 3.36, -1.2, hubFloor1Group);
  // ★ 廚房餐廳木框玻璃門
  addRoomDoor({ x: 0.8, y: Y1, z: -1.2, orientation: 'z', width: 1.16, height: 2.22, openDir: 1, hasGlass: true, parent: hubFloor1Group });

  // 4) 浴室廁所隔間牆（西牆 x = 0.8 已共用，東牆 x = 3.8，南牆 z = -2.2 保留 x ∈ [1.72, 2.88] 浴室門洞）
  addBox(0.24, 4.5, 4.2, matCreamWall, 3.8, Y1 + 2.25, -4.3, hubFloor1Group, true, true);
  addBox(0.92, 4.5, 0.24, matCreamWall, 1.26, Y1 + 2.25, -2.2, hubFloor1Group, true, true);
  addBox(0.92, 4.5, 0.24, matCreamWall, 3.34, Y1 + 2.25, -2.2, hubFloor1Group, true, true);
  addBox(1.18, 2.28, 0.28, matCreamWall, 2.3, Y1 + 3.36, -2.2, hubFloor1Group);
  // ★ 浴室廁所實木磨砂玻璃門
  addRoomDoor({ x: 2.3, y: Y1, z: -2.2, orientation: 'x', width: 1.12, height: 2.22, openDir: 1, hasGlass: true, parent: hubFloor1Group });

  // 5) ★ 一樓玄關大門（東側外牆 x = 9.55, z = 4.25）
  addRoomDoor({ x: 9.52, y: Y1, z: 4.25, orientation: 'z', width: 1.32, height: 2.32, openDir: 1, isFrontDoor: true, parent: hubFloor1Group });

  // 6) ★ 地下室樓梯入口門（樓梯 2 北側入口 x = 7.85, z = -2.85）
  addBox(0.85, 4.5, 0.24, matCreamWall, 6.95, Y1 + 2.25, -2.85, hubFloor1Group, true, true);
  addBox(0.95, 4.5, 0.24, matCreamWall, 8.95, Y1 + 2.25, -2.85, hubFloor1Group, true, true);
  addBox(1.2, 2.28, 0.28, matCreamWall, 7.9, Y1 + 3.36, -2.85, hubFloor1Group);
  addRoomDoor({ x: 7.9, y: Y1, z: -2.85, orientation: 'x', width: 1.16, height: 2.22, openDir: -1, parent: hubFloor1Group });

  // 樓梯 1 下方階梯式木質儲物櫃（嚴格貼合樓梯斜率，不穿模）
  addBox(1.66, 2.35, 1.65, matHoneyWood, 5.84, Y1 + 1.175, 1.175, hubFloor1Group, true, true);
  addBox(1.70, 0.08, 1.69, matDarkWood, 5.84, Y1 + 2.38, 1.175, hubFloor1Group);
  addBox(1.66, 1.42, 0.90, matHoneyWood, 5.84, Y1 + 0.71, -0.10, hubFloor1Group, true, true);
  addBox(1.70, 0.07, 0.94, matDarkWood, 5.84, Y1 + 1.445, -0.10, hubFloor1Group);
  addBox(1.66, 0.55, 0.90, matHoneyWood, 5.84, Y1 + 0.275, -1.00, hubFloor1Group, true, true);
  addBox(1.70, 0.06, 0.94, matDarkWood, 5.84, Y1 + 0.57, -1.00, hubFloor1Group);

  // 地下室樓梯井 1F 木護欄
  addBox(0.12, 0.95, 4.75, matHoneyWood, 6.86, Y1 + 0.475, -0.22, hubFloor1Group);
  addBox(0.16, 0.1, 4.8, matDarkWood, 6.86, Y1 + 0.96, -0.22, hubFloor1Group);
  addBox(2.0, 0.95, 0.12, matHoneyWood, 7.86, Y1 + 0.475, 2.15, hubFloor1Group);
  addBox(2.04, 0.1, 0.16, matDarkWood, 7.86, Y1 + 0.96, 2.15, hubFloor1Group);

  // -------------------------------------------------------------------
  // 1F-A：玄關與玄關內廳 (Entrance Foyer & Entry Lounge)
  // -------------------------------------------------------------------
  // 玄關歡迎草編地墊
  addBox(1.05, 0.025, 1.55, new THREE.MeshStandardMaterial({ color: 0x9e6834, roughness: 0.95 }), 8.75, Y1 + 0.022, 4.25, hubFloor1Group, false, true);

  // 原木鞋櫃（靠南牆 x = 7.95, z = 5.78）
  addBox(2.15, 0.98, 0.48, matHoneyWood, 7.95, Y1 + 0.49, 5.78, hubFloor1Group);
  addBox(2.22, 0.07, 0.54, matDarkWood, 7.95, Y1 + 1.01, 5.78, hubFloor1Group);
  // 鞋櫃百葉門縫與黃銅小把手
  for (const sx of [7.42, 8.48]) {
    addBox(0.95, 0.78, 0.03, matDoorWood, sx, Y1 + 0.48, 5.53, hubFloor1Group);
    addBox(0.04, 0.16, 0.04, matBrass, sx + (sx < 8 ? 0.35 : -0.35), Y1 + 0.56, 5.5, hubFloor1Group);
  }
  // 鞋櫃上方暖光小桌燈與盆栽
  addMesh(new THREE.CylinderGeometry(0.12, 0.15, 0.22, 12),
    new THREE.MeshStandardMaterial({ color: 0xe89b48, emissive: 0xd95f00, emissiveIntensity: 0.9 }),
    8.65, Y1 + 1.16, 5.76, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.14, 0.1, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0x9e4b2b }), 7.25, Y1 + 1.14, 5.76, hubFloor1Group);
  addMesh(new THREE.SphereGeometry(0.2, 12, 10), new THREE.MeshStandardMaterial({ color: 0x42753f }), 7.25, Y1 + 1.32, 5.76, hubFloor1Group);

  // 玄關原木穿鞋椅（靠樓梯護欄南側 z = 2.58）
  addBox(1.35, 0.42, 0.48, matHoneyWood, 7.75, Y1 + 0.21, 2.58, hubFloor1Group);
  addBox(1.38, 0.06, 0.52, matDarkWood, 7.75, Y1 + 0.43, 2.58, hubFloor1Group);

  // 實木衣帽架（東北玄關角 x = 9.02, z = 2.68）
  addMesh(new THREE.CylinderGeometry(0.24, 0.28, 0.06, 14), matDarkWood, 9.02, Y1 + 0.03, 2.68, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.045, 0.055, 1.82, 10), matHoneyWood, 9.02, Y1 + 0.92, 2.68, hubFloor1Group);
  for (let h = 0; h < 4; h++) {
    const ang = (h * Math.PI) / 2 + 0.4;
    const peg = addBox(0.04, 0.22, 0.04, matDarkWood, 9.02 + Math.cos(ang) * 0.1, Y1 + 1.68, 2.68 + Math.sin(ang) * 0.1, hubFloor1Group);
    peg.rotation.z = -Math.cos(ang) * 0.55;
    peg.rotation.x = Math.sin(ang) * 0.55;
  }

  // 玄關半透木格柵屏風（分隔落塵區與內廳，x = 6.55, z ∈ [2.35, 3.65]）
  addBox(0.12, 2.45, 1.32, matDarkWood, 6.55, Y1 + 1.225, 3.0, hubFloor1Group);
  for (let gz = 2.45; gz <= 3.55; gz += 0.18) {
    addBox(0.06, 2.3, 0.05, matHoneyWood, 6.55, Y1 + 1.22, gz, hubFloor1Group);
  }

  // 玄關壁燈與吊燈
  addWallSconce(9.4, Y1 + 2.15, 3.15, -Math.PI / 2, hubFloor1Group);
  addCeilingLamp(8.0, Y1 + 4.45, 4.25, Y1, 0xff841f, 1.25, 10, hubFloor1Group);

  // 玄關內廳地毯與【實驗代幣轉蛋機】（擺在玄關內廳展示角，遠離廁所門口！）
  const rugFoyerInner = new THREE.MeshStandardMaterial({
    map: createCozyRugTexture('#ba8f63', '#8f4124', '#c47c2b'), roughness: 0.92
  });
  addBox(2.9, 0.025, 2.4, rugFoyerInner, 4.9, Y1 + 0.012, 3.85, hubFloor1Group, false, true);

  // 內廳原木展示書櫃（x = 3.6, z = 5.65）
  addBox(1.15, 1.85, 0.46, matHoneyWood, 3.6, Y1 + 0.925, 5.65, hubFloor1Group);
  addBox(1.2, 0.07, 0.5, matDarkWood, 3.6, Y1 + 1.87, 5.65, hubFloor1Group);

  // 實驗代幣轉蛋機 (Gacha Machine — 位於玄關內廳 x = 5.15, z = 5.25，朝北面客廳走廊)
  const gachaGroup = new THREE.Group();
  gachaGroup.position.set(5.15, Y1, 5.25);
  gachaGroup.rotation.y = Math.PI;
  addMesh(new THREE.CylinderGeometry(0.68, 0.76, 0.22, 12), matDarkWood, 0, 0.11, 0, gachaGroup);
  addMesh(new THREE.CylinderGeometry(0.6, 0.64, 0.95, 12), new THREE.MeshStandardMaterial({ color: 0x9e3224, roughness: 0.48 }), 0, 0.68, 0, gachaGroup);
  addMesh(new THREE.CylinderGeometry(0.64, 0.64, 0.1, 12), matBrass, 0, 1.18, 0, gachaGroup);
  const crankGroup = new THREE.Group();
  crankGroup.position.set(0, 0.76, 0.6);
  addBox(0.34, 0.07, 0.05, matBrass, 0, 0, 0.04, crankGroup);
  gachaGroup.add(crankGroup);
  hubAnimatedObjects.push({ type: 'spinZ', mesh: crankGroup, speed: 1.1 });

  addMesh(new THREE.SphereGeometry(0.62, 22, 18), matGlass, 0, 1.78, 0, gachaGroup, false, false);
  const ballColors = [0xe0485c, 0xe8a82e, 0x3cc97c, 0x8e42e0, 0x3288db, 0xe67819];
  for (let i = 0; i < 14; i++) {
    const angle = i * 2.39996;
    const rad = 0.17 + (i % 4) * 0.09;
    const by = 1.4 + Math.floor(i / 4) * 0.2;
    const ballMat = new THREE.MeshStandardMaterial({
      color: ballColors[i % ballColors.length], roughness: 0.3, emissive: ballColors[i % ballColors.length], emissiveIntensity: 0.18
    });
    const ball = addMesh(new THREE.SphereGeometry(0.13, 12, 12), ballMat, Math.cos(angle) * rad, by, Math.sin(angle) * rad, gachaGroup, true, false);
    hubAnimatedObjects.push({ type: 'bob', mesh: ball, baseY: by, amp: 0.025, freq: 2.2 + (i % 4) * 0.4, phase: i });
  }
  addMesh(new THREE.CylinderGeometry(0.34, 0.56, 0.2, 12), matBrass, 0, 2.42, 0, gachaGroup);
  const topOrb = addMesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({ color: 0xf5ad31, emissive: 0xd96800, emissiveIntensity: 0.85 }),
    0, 2.7, 0, gachaGroup, false, false
  );
  hubAnimatedObjects.push({ type: 'spinY', mesh: topOrb, speed: 1.6 });
  hubFloor1Group.add(gachaGroup);

  hubInteractables.push({
    x: 5.15, y: Y1, z: 3.95, radius: 1.85,
    label: '按 E 使用【代幣轉蛋機】（抽取服裝／擴充包）',
    action: openHubGachaModal
  });

  // -------------------------------------------------------------------
  // 1F-B：客廳 (Living Room: x ∈ [-4.2, 3.2], z ∈ [-0.2, 6.2])
  //       電視在北牆 (x = -1.6, z = 0.24) 朝南，沙發在南側 (x = -1.6, z = 4.75) 朝北，正對電視！
  // -------------------------------------------------------------------
  const rugLiving = new THREE.MeshStandardMaterial({
    map: createCozyRugTexture('#ba8f63', '#9c482b', '#c48333'), roughness: 0.92
  });
  addBox(4.8, 0.025, 3.6, rugLiving, -1.6, Y1 + 0.012, 2.85, hubFloor1Group, false, true);

  // 實木電視櫃＋液晶電視（靠客廳北牆 z = 0.24，正對南方沙發！）
  addBox(2.25, 0.56, 0.52, matHoneyWood, -1.6, Y1 + 0.28, 0.24, hubFloor1Group);
  addBox(2.32, 0.06, 0.56, matDarkWood, -1.6, Y1 + 0.58, 0.24, hubFloor1Group);
  // 電視機外框＋底座＋螢幕（朝南 +Z 面向沙發）
  addBox(0.45, 0.14, 0.26, matIron, -1.6, Y1 + 0.67, 0.22, hubFloor1Group);
  addBox(1.68, 1.02, 0.09, matDarkWood, -1.6, Y1 + 1.24, 0.22, hubFloor1Group);
  const tvScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.54, 0.88),
    new THREE.MeshStandardMaterial({ map: createTvScreenTexture(), emissive: 0xd96b14, emissiveIntensity: 0.35 })
  );
  tvScreen.position.set(-1.6, Y1 + 1.24, 0.27);
  hubFloor1Group.add(tvScreen);
  // 電視櫃兩側小喇叭與盆栽
  addBox(0.22, 0.34, 0.22, matDarkWood, -2.52, Y1 + 0.77, 0.24, hubFloor1Group);
  addBox(0.22, 0.34, 0.22, matDarkWood, -0.68, Y1 + 0.77, 0.24, hubFloor1Group);

  // 三人座布藝大沙發（x = -1.6, z = 4.75，朝北 -Z 正對電視！）
  const matSofa = new THREE.MeshStandardMaterial({ color: 0xc9aa82, roughness: 0.88 });
  const matCushion = new THREE.MeshStandardMaterial({ color: 0xb04d28, roughness: 0.84 });
  const matCushionSage = new THREE.MeshStandardMaterial({ color: 0x527354, roughness: 0.84 });
  addBox(3.1, 0.44, 1.02, matSofa, -1.6, Y1 + 0.28, 4.75, hubFloor1Group);
  addBox(3.1, 0.74, 0.26, matSofa, -1.6, Y1 + 0.78, 5.15, hubFloor1Group);
  addBox(0.26, 0.58, 1.02, matSofa, -3.02, Y1 + 0.54, 4.75, hubFloor1Group);
  addBox(0.26, 0.58, 1.02, matSofa, -0.18, Y1 + 0.54, 4.75, hubFloor1Group);
  addBox(0.46, 0.42, 0.16, matCushion, -2.4, Y1 + 0.68, 4.92, hubFloor1Group).rotation.z = 0.15;
  addBox(0.46, 0.42, 0.16, matCushionSage, -0.8, Y1 + 0.68, 4.92, hubFloor1Group).rotation.z = -0.15;

  // 實木茶幾（位於沙發與電視之間 x = -1.6, z = 2.75）
  addBox(1.85, 0.1, 0.92, matHoneyWood, -1.6, Y1 + 0.48, 2.75, hubFloor1Group);
  for (const tx of [-2.38, -0.82]) for (const tz of [2.38, 3.12]) {
    addBox(0.08, 0.46, 0.08, matDarkWood, tx, Y1 + 0.23, tz, hubFloor1Group);
  }
  addMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.18, 14), matPorcelain, -1.85, Y1 + 0.62, 2.75, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.07, 0.06, 0.1, 12), matPorcelain, -1.45, Y1 + 0.58, 2.65, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.07, 0.06, 0.1, 12), matPorcelain, -1.35, Y1 + 0.58, 2.88, hubFloor1Group);

  // 客廳角落綠植與暖橘落地燈
  addMesh(new THREE.CylinderGeometry(0.22, 0.17, 0.36, 14), new THREE.MeshStandardMaterial({ color: 0x9e4b2b }), 0.35, Y1 + 0.18, 0.35, hubFloor1Group);
  addMesh(new THREE.SphereGeometry(0.35, 14, 12), new THREE.MeshStandardMaterial({ color: 0x42753f }), 0.35, Y1 + 0.65, 0.35, hubFloor1Group);

  addMesh(new THREE.CylinderGeometry(0.24, 0.28, 0.08, 16), matBrass, 0.65, Y1 + 0.04, 4.85, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.04, 0.04, 1.85, 10), matBrass, 0.65, Y1 + 0.95, 4.85, hubFloor1Group);
  addMesh(
    new THREE.CylinderGeometry(0.28, 0.36, 0.38, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xe89b48, emissive: 0xd95f00, emissiveIntensity: 0.9, side: THREE.DoubleSide }),
    0.65, Y1 + 1.95, 4.85, hubFloor1Group
  );
  const floorLamp1F = new THREE.PointLight(0xff7f19, 1.15, 7.0, 1.65);
  floorLamp1F.position.set(0.65, Y1 + 1.9, 4.65);
  hubFloor1Group.add(floorLamp1F);
  hubWarmLights.push({ light: floorLamp1F, base: 1.15, phase: 0.9 });

  // 留聲機：放在客廳南牆邊的實木矮櫃上（矮櫃 x ∈ [0.9, 2.8]），旁邊擺著唱片架
  {
    const sb = new THREE.Group(); sb.position.set(1.85, Y1, 5.82); sb.rotation.y = Math.PI;
    addBox(1.9, 0.72, 0.5, matDarkWood, 0, 0.42, 0, sb); addBox(1.98, 0.05, 0.56, matHoneyWood, 0, 0.805, 0, sb);
    for (const x of [-0.47, 0.47]) { addBox(0.88, 0.58, 0.02, matHoneyWood, x, 0.43, 0.26, sb); addBox(0.12, 0.03, 0.03, matBrass, x + (x < 0 ? 0.34 : -0.34), 0.45, 0.28, sb); }
    for (const [lx, lz] of [[-0.88, -0.2], [0.88, -0.2], [-0.88, 0.2], [0.88, 0.2]]) addMesh(new THREE.CylinderGeometry(0.03, 0.02, 0.06, 8), matBrass, lx, 0.03, lz, sb);
    const gram = new THREE.Group(); gram.position.set(-0.35, 0.83, 0.02); sb.add(gram);
    addBox(0.6, 0.12, 0.5, matHoneyWood, 0, 0.06, 0, gram);
    addMesh(new THREE.CylinderGeometry(0.21, 0.21, 0.02, 28), matIron, -0.05, 0.13, 0, gram);
    const rec = addMesh(new THREE.CylinderGeometry(0.19, 0.19, 0.012, 32), new THREE.MeshStandardMaterial({ color: 0x120c0a, roughness: 0.3, metalness: 0.5 }), -0.05, 0.145, 0, gram);
    addMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.016, 20), new THREE.MeshStandardMaterial({ color: 0xb8362a, roughness: 0.5 }), 0, 0.008, 0, rec, false, false);
    hubAnimatedObjects.push({ type: 'spinY', mesh: rec, speed: 2.2 });
    const arm = addBox(0.24, 0.012, 0.012, matBrass, 0.1, 0.17, 0.1, gram); arm.rotation.y = 0.5;
    addMesh(new THREE.CylinderGeometry(0.02, 0.025, 0.14, 10), matBrass, 0.2, 0.19, -0.14, gram);
    const horn = addMesh(new THREE.CylinderGeometry(0.3, 0.03, 0.52, 22, 1, true), new THREE.MeshStandardMaterial({ color: 0xd9a03a, roughness: 0.28, metalness: 0.85, side: THREE.DoubleSide }), 0.22, 0.46, -0.16, gram);
    horn.rotation.z = -0.55; horn.rotation.x = 0.12;
    for (let i = 0; i < 8; i++) addBox(0.31, 0.31, 0.012, [0x2a1a1a, 0xb8362a, 0x2f5a8a, 0xd8b04a][i % 4], 0.45 + i * 0.035, 0.98, -0.05, sb).rotation.z = 0.08;   // 唱片架
    addBox(0.06, 0.32, 0.36, matDarkWood, 0.42, 0.99, -0.05, sb); addBox(0.06, 0.32, 0.36, matDarkWood, 0.78, 0.99, -0.05, sb);
    addMesh(new THREE.CylinderGeometry(0.07, 0.06, 0.14, 12), matPorcelain, 0.85, 0.9, 0.12, sb);
    const gl = new THREE.PointLight(0xffb860, 0.7, 4, 1.8); gl.position.set(0, 1.5, -0.6); sb.add(gl); hubWarmLights.push({ light: gl, base: 0.7, phase: 2.1 });
    hubFloor1Group.add(sb);
    hubInteractables.push({ x: 1.85, y: Y1, z: 5.0, radius: 1.4, label: '按 E 使用【留聲機】（指定播放遊戲音樂）', action: openHubGramophoneModal });
  }
  { // 一樓走廊：玄關櫃＋鏡子＋花瓶、長條地毯、掛畫
    const runner1 = new THREE.MeshStandardMaterial({ map: createCozyRugTexture('#7a3a2a', '#c9a35a', '#4a2418'), roughness: 0.92 });
    addBox(3.0, 0.02, 0.9, runner1, 2.5, Y1 + 0.012, -1.0, hubFloor1Group, false, true);
    // 走廊：浴室南牆兩側掛畫＋角落盆栽（不佔走道）
    for (const [x, col] of [[1.26, 0x5a7a9a], [3.34, 0xc97a3a]]) { addBox(0.62, 0.48, 0.04, matDarkWood, x, Y1 + 1.75, -2.06, hubFloor1Group); addBox(0.52, 0.38, 0.02, new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }), x, Y1 + 1.75, -2.03, hubFloor1Group); }
    addMesh(new THREE.CylinderGeometry(0.16, 0.12, 0.3, 12), new THREE.MeshStandardMaterial({ color: 0x9e4b2b }), 1.02, Y1 + 0.15, -1.92, hubFloor1Group);
    addMesh(new THREE.SphereGeometry(0.26, 12, 10), new THREE.MeshStandardMaterial({ color: 0x42753f }), 1.02, Y1 + 0.52, -1.92, hubFloor1Group);
  }

  addCeilingLamp(-1.6, Y1 + 4.45, 2.8, Y1, 0xff841f, 1.45, 14, hubFloor1Group);

  // -------------------------------------------------------------------
  // 1F-C：父母房間 (Parents' Room: x ∈ [-9.6, -4.2], z ∈ [-0.2, 6.2])
  // -------------------------------------------------------------------
  const rugParents = new THREE.MeshStandardMaterial({
    map: createCozyRugTexture('#ba8f63', '#8a3939', '#bf8036'), roughness: 0.92
  });
  addBox(3.4, 0.025, 3.8, rugParents, -6.9, Y1 + 0.012, 3.1, hubFloor1Group, false, true);

  const bedParents2 = new THREE.Group();
  addBox(3.05, 0.4, 2.45, matDarkWood, -7.65, Y1 + 0.24, 3.95, bedParents2);
  addBox(0.16, 1.32, 2.55, matDarkWood, -9.2, Y1 + 0.78, 3.95, bedParents2);
  addBox(2.88, 0.3, 2.3, matCreamSheet, -7.62, Y1 + 0.54, 3.95, bedParents2);
  const matParentsQuilt = new THREE.MeshStandardMaterial({ color: 0x963b3b, roughness: 0.82 });
  addBox(2.02, 0.33, 2.34, matParentsQuilt, -7.16, Y1 + 0.58, 3.95, bedParents2);
  addBox(0.28, 0.35, 2.36, matCreamSheet, -8.24, Y1 + 0.6, 3.95, bedParents2);
  addBox(0.54, 0.2, 0.85, matPorcelain, -8.72, Y1 + 0.78, 3.38, bedParents2).rotation.z = -0.2;
  addBox(0.54, 0.2, 0.85, matPorcelain, -8.72, Y1 + 0.78, 4.52, bedParents2).rotation.z = -0.2;
  hubFloor1Group.add(bedParents2);

  addBox(0.64, 0.65, 0.65, matHoneyWood, -9.02, Y1 + 0.325, 2.25, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.14, 0.18, 0.24, 14),
    new THREE.MeshStandardMaterial({ color: 0xe89b48, emissive: 0xd95f00, emissiveIntensity: 0.9 }),
    -9.02, Y1 + 0.82, 2.25, hubFloor1Group);

  addBox(0.85, 2.45, 1.85, matDarkWood, -8.98, Y1 + 1.225, 0.95, hubFloor1Group);
  addBox(1.3, 0.78, 0.55, matHoneyWood, -6.3, Y1 + 0.39, 0.32, hubFloor1Group);
  addBox(0.88, 0.95, 0.06, matBrass, -6.3, Y1 + 1.28, 0.08, hubFloor1Group);
  addMesh(new THREE.PlaneGeometry(0.78, 0.85), matGlass, -6.3, Y1 + 1.28, 0.12, hubFloor1Group, false, false);

  const photoParents = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.95),
    new THREE.MeshStandardMaterial({ map: createFamilyPhotoTexture(1), roughness: 0.62 })
  );
  photoParents.rotation.y = Math.PI / 2;
  photoParents.position.set(-9.41, Y1 + 2.35, 3.95);
  hubFloor1Group.add(photoParents);
  addCeilingLamp(-6.9, Y1 + 4.45, 2.9, Y1, 0xff841f, 1.3, 12, hubFloor1Group);

  // -------------------------------------------------------------------
  // 1F-D：廚房與餐廳 (Kitchen & Dining: x ∈ [-9.6, 0.8], z ∈ [-6.4, -0.2])
  // -------------------------------------------------------------------
  const matCabinet = new THREE.MeshStandardMaterial({ map: honeyWoodTex, roughness: 0.58 });
  const matCounterTop = new THREE.MeshStandardMaterial({ color: 0xd9c2a3, roughness: 0.38 });
  const matSteel = new THREE.MeshStandardMaterial({ color: 0xa6aab0, roughness: 0.35, metalness: 0.72 });

  addBox(5.2, 0.92, 0.95, matCabinet, -6.6, Y1 + 0.46, -5.72, hubFloor1Group);
  addBox(5.26, 0.07, 1.0, matCounterTop, -6.6, Y1 + 0.95, -5.72, hubFloor1Group);
  addBox(0.95, 0.92, 3.8, matCabinet, -8.92, Y1 + 0.46, -3.4, hubFloor1Group);
  addBox(1.0, 0.07, 3.86, matCounterTop, -8.92, Y1 + 0.95, -3.4, hubFloor1Group);
  addBox(3.8, 0.85, 0.55, matCabinet, -7.0, Y1 + 2.65, -5.92, hubFloor1Group);

  // 雙開門冰箱
  addBox(1.08, 2.25, 0.95, new THREE.MeshStandardMaterial({ color: 0xc7b497, roughness: 0.42, metalness: 0.16 }), -3.15, Y1 + 1.125, -5.68, hubFloor1Group);
  addBox(0.04, 2.15, 0.05, matIron, -3.15, Y1 + 1.125, -5.19, hubFloor1Group);
  addBox(0.04, 0.65, 0.05, matBrass, -3.26, Y1 + 1.25, -5.17, hubFloor1Group);
  addBox(0.04, 0.65, 0.05, matBrass, -3.04, Y1 + 1.25, -5.17, hubFloor1Group);

  // 流理台與爐具
  addBox(0.85, 0.04, 0.58, matSteel, -7.6, Y1 + 0.99, -5.7, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.35, 8), matSteel, -7.6, Y1 + 1.16, -5.92, hubFloor1Group);
  addBox(0.95, 0.05, 0.62, matIron, -5.55, Y1 + 0.99, -5.7, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.18, 0.18, 0.2, 16), matSteel, -5.78, Y1 + 1.11, -5.7, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.19, 0.16, 0.06, 16), matIron, -5.3, Y1 + 1.04, -5.7, hubFloor1Group);
  addBox(1.1, 0.28, 0.68, matSteel, -5.55, Y1 + 2.25, -5.78, hubFloor1Group);
  addBox(0.42, 0.85, 0.42, matSteel, -5.55, Y1 + 2.8, -5.9, hubFloor1Group);

  // 實木餐桌椅組
  addBox(2.35, 0.1, 1.3, matHoneyWood, -4.4, Y1 + 0.82, -2.75, hubFloor1Group);
  for (const dx of [-5.42, -3.38]) for (const dz of [-3.28, -2.22]) {
    addBox(0.09, 0.8, 0.09, matDarkWood, dx, Y1 + 0.4, dz, hubFloor1Group);
  }
  addMesh(new THREE.CylinderGeometry(0.22, 0.14, 0.1, 14), matBrass, -4.4, Y1 + 0.92, -2.75, hubFloor1Group);
  addMesh(new THREE.SphereGeometry(0.08, 10, 10), new THREE.MeshStandardMaterial({ color: 0xb32e22 }), -4.45, Y1 + 0.98, -2.75, hubFloor1Group);
  addMesh(new THREE.SphereGeometry(0.08, 10, 10), new THREE.MeshStandardMaterial({ color: 0xcf891b }), -4.34, Y1 + 0.98, -2.72, hubFloor1Group);
  for (const cx of [-4.95, -3.85]) {
    addBox(0.55, 0.07, 0.52, matHoneyWood, cx, Y1 + 0.48, -3.58, hubFloor1Group);
    addBox(0.55, 0.58, 0.07, matHoneyWood, cx, Y1 + 0.78, -3.81, hubFloor1Group);
    addBox(0.55, 0.07, 0.52, matHoneyWood, cx, Y1 + 0.48, -1.92, hubFloor1Group);
    addBox(0.55, 0.58, 0.07, matHoneyWood, cx, Y1 + 0.78, -1.69, hubFloor1Group);
  }
  addCeilingLamp(-4.4, Y1 + 4.45, -2.75, Y1, 0xff841f, 1.4, 13, hubFloor1Group);

  // -------------------------------------------------------------------
  // 1F-E：浴室與廁所 (Bathroom: x ∈ [0.8, 3.8], z ∈ [-6.4, -2.2])
  // -------------------------------------------------------------------
  addBox(1.05, 0.82, 0.6, matHoneyWood, 1.55, Y1 + 0.41, -5.82, hubFloor1Group);
  addBox(1.1, 0.06, 0.64, matPorcelain, 1.55, Y1 + 0.85, -5.82, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.22, 0.16, 0.14, 16), matPorcelain, 1.55, Y1 + 0.92, -5.8, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 8), matSteel, 1.55, Y1 + 1.02, -6.02, hubFloor1Group);
  addBox(0.88, 1.02, 0.06, matBrass, 1.55, Y1 + 1.78, -6.18, hubFloor1Group);
  addMesh(new THREE.PlaneGeometry(0.78, 0.92), matGlass, 1.55, Y1 + 1.78, -6.14, hubFloor1Group, false, false);

  addBox(0.4, 0.42, 0.5, matPorcelain, 1.4, Y1 + 0.21, -4.15, hubFloor1Group);
  addMesh(new THREE.CylinderGeometry(0.22, 0.18, 0.14, 16), matPorcelain, 1.4, Y1 + 0.45, -4.08, hubFloor1Group);
  addBox(0.42, 0.52, 0.2, matPorcelain, 1.4, Y1 + 0.68, -4.36, hubFloor1Group);

  addBox(1.18, 0.58, 2.25, matPorcelain, 3.05, Y1 + 0.29, -4.85, hubFloor1Group);
  addBox(0.98, 0.46, 2.0, new THREE.MeshStandardMaterial({ color: 0x76aec2, roughness: 0.24 }), 3.05, Y1 + 0.32, -4.85, hubFloor1Group);
  addBox(0.05, 2.05, 1.35, matGlass, 2.44, Y1 + 1.32, -5.35, hubFloor1Group, false, false);
  addMesh(new THREE.CylinderGeometry(0.025, 0.025, 1.65, 8), matBrass, 3.58, Y1 + 1.35, -5.85, hubFloor1Group);
  addMesh(new THREE.ConeGeometry(0.12, 0.1, 12), matBrass, 3.4, Y1 + 2.12, -5.85, hubFloor1Group);
  addBox(0.75, 0.02, 1.15, new THREE.MeshStandardMaterial({ color: 0xb0662c, roughness: 0.94 }), 2.05, Y1 + 0.02, -4.2, hubFloor1Group, false, true);
  addCeilingLamp(2.3, Y1 + 4.45, -4.1, Y1, 0xff8a26, 1.25, 10, hubFloor1Group);

  // 中央走廊溫馨壁燈
  addWallSconce(3.65, Y1 + 2.1, -1.1, -Math.PI / 2, hubFloor1Group);

  hubScene.add(hubFloor1Group);

  // ===================================================================
  // 樓梯 2 (1F ↔ B1)：x = 7.85 (寬1.8m)，z = -2.6 (1F) <-> z = 2.0 (B1)
  // ===================================================================
  buildStaircase(7.85, 0.0, -2.6, -5.0, 2.0, 1.8, 17, hubScene);

  // ===================================================================
  // 三、地下室 (B1, y = -5.0)：次元傳送門秘密基地＋樓梯後方儲藏區
  // ===================================================================
  hubBasementGroup = new THREE.Group();
  const YB = -5.0;

  addBox(18.0, 0.32, 12.2, matBasementStone, 0.0, YB - 0.16, -0.1, hubBasementGroup, false, true);
  addBox(18.0, 4.8, 0.36, matBasementStone, 0.0, YB + 2.4, -6.2, hubBasementGroup, true, true);
  addBox(0.36, 4.8, 12.2, matBasementStone, -9.0, YB + 2.4, -0.1, hubBasementGroup, true, true);
  addBox(0.36, 4.8, 12.2, matBasementStone, 9.0, YB + 2.4, -0.1, hubBasementGroup, true, true);
  addBox(18.0, 0.35, 0.28, matDarkWood, 0.0, YB + 0.175, 6.0, hubBasementGroup);
  const b1SouthHigh = addBox(18.0, 4.45, 0.28, matBasementStone, 0.0, YB + 2.57, 6.0, hubBasementGroup);
  b1SouthHigh.visible = false;
  hubFirstPersonOnlyMeshes.push(b1SouthHigh);

  // 樓梯 2 下方階梯式石砌結構
  addBox(1.76, 2.45, 1.80, matBasementStone, 7.87, YB + 1.225, -1.65, hubBasementGroup, true, true);
  addBox(1.76, 1.35, 1.00, matBasementStone, 7.87, YB + 0.675, -0.25, hubBasementGroup, true, true);

  // 地下室樓梯後方補給儲藏角
  addBox(0.95, 0.85, 0.95, matHoneyWood, 8.1, YB + 0.425, -5.35, hubBasementGroup);
  addBox(0.75, 0.68, 0.75, matDarkWood, 8.1, YB + 1.19, -5.35, hubBasementGroup);
  addBox(0.85, 0.72, 0.85, matHoneyWood, 7.0, YB + 0.36, -5.45, hubBasementGroup);

  for (const bx of [-7.4, -2.2, 3.0, 6.2]) {
    addBox(0.36, 4.7, 0.36, matDarkWood, bx, YB + 2.35, -5.85, hubBasementGroup);
    addBox(0.36, 4.7, 0.36, matDarkWood, bx, YB + 2.35, 5.5, hubBasementGroup);
  }
  addCeilingLamp(-4.5, YB + 4.7, 1.8, YB, 0xff841f, 1.35, 13, hubBasementGroup);
  addCeilingLamp(1.5, YB + 4.7, 1.8, YB, 0xff841f, 1.35, 13, hubBasementGroup);
  addCeilingLamp(7.5, YB + 4.7, 3.5, YB, 0xff841f, 1.15, 10, hubBasementGroup);
  addCeilingLamp(7.2, YB + 4.7, -4.4, YB, 0xff841f, 1.1, 10, hubBasementGroup);

  const rugBase = new THREE.MeshStandardMaterial({
    map: createCozyRugTexture('#382519', '#b07630', '#7c4db8'), roughness: 0.9
  });
  addBox(9.8, 0.025, 3.6, rugBase, -0.6, YB + 0.012, -1.8, hubBasementGroup, false, true);

  const benchB1 = new THREE.Group();
  addBox(1.35, 1.05, 3.2, matHoneyWood, -7.7, YB + 0.525, 1.4, benchB1);
  addBox(1.42, 0.08, 3.28, matDarkWood, -7.7, YB + 1.08, 1.4, benchB1);
  addBox(0.75, 0.02, 0.95, 0xd9c2a3, -7.65, YB + 1.13, 0.85, benchB1);
  for (let v = 0; v < 3; v++) {
    const vCol = [0x3cc97c, 0xe67819, 0x8e42e0][v];
    addMesh(
      new THREE.CylinderGeometry(0.07, 0.08, 0.32, 10),
      new THREE.MeshStandardMaterial({ color: vCol, emissive: vCol, emissiveIntensity: 0.75 }),
      -7.65, YB + 1.28, 1.85 + v * 0.32, benchB1
    );
  }
  hubBasementGroup.add(benchB1);

  const ch1Light = new THREE.PointLight(0xff6a2b, 1.45, 7.5, 1.5);
  ch1Light.position.set(-4.5, YB + 2.0, -4.5);
  hubBasementGroup.add(ch1Light);

  const ch2Light = new THREE.PointLight(0x4a5b7a, 0.85, 6.5, 1.5);
  ch2Light.position.set(-0.6, YB + 2.0, -4.5);
  hubBasementGroup.add(ch2Light);

  const ch3Light = new THREE.PointLight(0x4a5b7a, 0.85, 6.5, 1.5);
  ch3Light.position.set(3.3, YB + 2.0, -4.5);
  hubBasementGroup.add(ch3Light);

  function createBasementPortal(id, x, z, colorHex, glowHex, numeral, title, lightRef, actionFn) {
    const g = new THREE.Group();
    g.position.set(x, YB, z);

    addBox(0.36, 3.55, 0.46, matDarkWood, -1.02, 1.775, 0, g);
    addBox(0.36, 3.55, 0.46, matDarkWood, 1.02, 1.775, 0, g);
    addBox(2.48, 0.4, 0.52, matDarkWood, 0, 3.65, 0, g);
    addBox(0.5, 0.52, 0.58, matBrass, 0, 3.68, 0.04, g);
    addBox(2.3, 0.12, 0.62, matBrass, 0, 0.06, 0.12, g);

    const portalMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide });
    const portal = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 3.32), portalMat);
    portal.position.set(0, 1.72, 0.06);
    g.add(portal);

    const runeTex = createPortalRuneTexture(glowHex, '#180c08', numeral);
    const runeMat = new THREE.MeshBasicMaterial({
      map: runeTex, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    });
    const runeDisc = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 1.62), runeMat);
    runeDisc.position.set(0, 1.78, 0.15);
    g.add(runeDisc);
    hubAnimatedObjects.push({ type: 'spinZ', mesh: runeDisc, speed: 0.65 });

    const floorRune = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.78), runeMat.clone());
    floorRune.material.opacity = 0.45;
    floorRune.rotation.x = -Math.PI / 2;
    floorRune.position.set(0, 0.025, 1.15);
    g.add(floorRune);
    hubAnimatedObjects.push({ type: 'spinZ', mesh: floorRune, speed: -0.4 });

    hubBasementGroup.add(g);
    hubDoors[id] = { group: g, portal, runeDisc, floorRune, light: lightRef };
    hubInteractables.push({
      x: x, y: YB, z: z + 1.45, radius: 1.85,
      label: `按 E 進入【${title}】`,
      action: actionFn
    });
  }

  createBasementPortal('ch1', -4.5, -5.7, 0xff6a2b, '#ffb35c', 'I', '第一章：列車', ch1Light, () => enterHubChapter(1));
  createBasementPortal('ch2', -0.6, -5.7, 0x2c354a, '#7084ab', 'II', '第二章：實驗室', ch2Light, () => enterHubChapter(2));
  createBasementPortal('ch3', 3.3, -5.7, 0x2c354a, '#7084ab', 'III', '第三章：深淵核心', ch3Light, () => enterHubChapter(3));

  hubScene.add(hubBasementGroup);

  // ===================================================================
  // 四、漂浮橘金暖光微塵粒子 (Warm Amber Dust Motes)
  // ===================================================================
  const moteCount = 90;
  const moteGeo = new THREE.BufferGeometry();
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 16.0;
    motePositions[i * 3 + 1] = -4.5 + Math.random() * 13.0;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 11.0;
  }
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xffa63b, size: 0.07, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const dustMotes = new THREE.Points(moteGeo, moteMat);
  hubScene.add(dustMotes);

  // ===================================================================
  // 五、精細可動 3D 主角模型 + 專屬卡池服裝配件系統
  // ===================================================================
  hubPlayer = new THREE.Group();
  const matSkin = new THREE.MeshStandardMaterial({ color: 0xf0c296, roughness: 0.65 });
  const matHair = new THREE.MeshStandardMaterial({ color: 0xe6eaf5, roughness: 0.45 });
  const matBoot = new THREE.MeshStandardMaterial({ color: 0x1c1a29, roughness: 0.5 });
  hubMatCoat = new THREE.MeshStandardMaterial({ color: 0x2c3f8f, roughness: 0.55 });
  hubMatCoatDark = new THREE.MeshStandardMaterial({ color: 0x1d2a66, roughness: 0.6 });
  hubMatScarf = new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.6 });
  hubMatBlade = new THREE.MeshStandardMaterial({
    color: 0xd9f0ff, emissive: 0x2b6cb0, emissiveIntensity: 0.5, roughness: 0.22, metalness: 0.82
  });
  hubMatBladeGlow = new THREE.MeshBasicMaterial({ color: 0x7ad4ff, transparent: true, opacity: 0.5 });

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.45, 20),
    new THREE.MeshBasicMaterial({ color: 0x1a0e06, transparent: true, opacity: 0.48, depthWrite: false })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.032;
  hubPlayer.add(shadowDisc);

  const auraRing = new THREE.Mesh(new THREE.RingGeometry(0.43, 0.49, 28), hubMatBladeGlow);
  auraRing.rotation.x = -Math.PI / 2;
  auraRing.position.y = 0.035;
  hubPlayer.add(auraRing);

  // ===== 主角 3D 模型（圓潤的動畫風 Q 版比例：大頭、刺蝟白髮、紅頭巾、藍色大衣） =====
  const RS = 22;
  const sph = (r, mat, x, y, z, parent, sx = 1, sy = 1, sz = 1) => { const m = addMesh(new THREE.SphereGeometry(r, RS, 16), mat, x, y, z, parent); m.scale.set(sx, sy, sz); return m; };
  const cyl = (rt, rb, h, mat, x, y, z, parent, open, ts, tl) => addMesh(new THREE.CylinderGeometry(rt, rb, h, RS, 1, !!open, ts || 0, tl === undefined ? Math.PI * 2 : tl), mat, x, y, z, parent);
  const ring = (R, r, mat, x, y, z, parent) => { const m = addMesh(new THREE.TorusGeometry(R, r, 10, RS * 2), mat, x, y, z, parent); m.rotation.x = Math.PI / 2; return m; };
  const matTrim = new THREE.MeshStandardMaterial({ color: 0xe0b030, roughness: 0.32, metalness: 0.65 });
  const matPants = new THREE.MeshStandardMaterial({ color: 0x262b44, roughness: 0.72 });
  const matShirt = new THREE.MeshStandardMaterial({ color: 0xeef0fa, roughness: 0.7 });
  const matEyeW = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  const matIris = new THREE.MeshStandardMaterial({ color: 0x3f9ae8, emissive: 0x123a6a, emissiveIntensity: 0.6, roughness: 0.2 });
  const matPupil = new THREE.MeshStandardMaterial({ color: 0x0c1430, roughness: 0.2 });
  const matShine = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const matLash = new THREE.MeshStandardMaterial({ color: 0x1a1430, roughness: 0.6 });
  const matBrow = new THREE.MeshStandardMaterial({ color: 0x9aa2c8, roughness: 0.6 });
  const matMouth = new THREE.MeshStandardMaterial({ color: 0x8a3a3a, roughness: 0.6 });
  const matBlush = new THREE.MeshBasicMaterial({ color: 0xff8f8f, transparent: true, opacity: 0.45, depthWrite: false });
  hubMatCoat.side = THREE.DoubleSide;

  function createLeg(xOff) {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOff, 0.56, 0);
    sph(0.085, matPants, 0, -0.02, 0, legPivot);
    cyl(0.085, 0.074, 0.3, matPants, 0, -0.16, 0, legPivot);
    cyl(0.084, 0.092, 0.17, matBoot, 0, -0.37, 0.005, legPivot);
    ring(0.088, 0.013, matTrim, 0, -0.29, 0.005, legPivot);
    sph(0.098, matBoot, 0, -0.475, 0.045, legPivot, 1, 0.55, 1.45);
    hubPlayer.add(legPivot);
    return legPivot;
  }
  hubPlayerParts.legL = createLeg(-0.11);
  hubPlayerParts.legR = createLeg(0.11);

  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.92;
  const chest = cyl(0.25, 0.205, 0.5, hubMatCoat, 0, 0.12, 0, torsoGroup); chest.scale.z = 0.72;
  sph(0.25, hubMatCoat, 0, 0.37, 0, torsoGroup, 1, 0.36, 0.72);
  addBox(0.09, 0.4, 0.02, matShirt, 0, 0.17, 0.172, torsoGroup);
  for (const s of [-1, 1]) { const lap = addBox(0.07, 0.36, 0.02, hubMatCoatDark, s * 0.075, 0.2, 0.168, torsoGroup); lap.rotation.z = s * 0.12; addBox(0.012, 0.36, 0.022, matTrim, s * 0.112, 0.2, 0.17, torsoGroup).rotation.z = s * 0.12; }
  for (const y of [0.26, 0.12, -0.02]) sph(0.017, matTrim, 0.075, y, 0.168, torsoGroup);
  const belt = cyl(0.212, 0.212, 0.075, matBoot, 0, -0.14, 0, torsoGroup); belt.scale.z = 0.75;
  addBox(0.085, 0.065, 0.02, matBrass, 0, -0.14, 0.162, torsoGroup);
  const skirt = cyl(0.212, 0.3, 0.3, hubMatCoat, 0, -0.33, 0, torsoGroup, true, 0.35, Math.PI * 2 - 0.7); skirt.scale.z = 0.8;
  const hem = addMesh(new THREE.TorusGeometry(0.3, 0.012, 8, RS * 2, Math.PI * 2 - 0.7), matTrim, 0, -0.48, 0, torsoGroup); hem.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 0.35); hem.scale.y = 0.8;
  const collar = cyl(0.13, 0.155, 0.13, hubMatCoat, 0, 0.48, -0.01, torsoGroup, true, 0.7, Math.PI * 2 - 1.4);
  const capeTail = new THREE.Group(); capeTail.position.set(0, -0.2, -0.19); torsoGroup.add(capeTail);
  for (const s of [-1, 1]) { const tail = addBox(0.2, 0.42, 0.025, hubMatCoatDark, s * 0.1, -0.2, 0, capeTail); tail.rotation.z = s * 0.06; addBox(0.2, 0.02, 0.03, matTrim, s * 0.1, -0.41, 0, capeTail).rotation.z = s * 0.06; }
  capeTail.rotation.x = 0.18;
  hubPlayer.add(torsoGroup);
  hubPlayerParts.torso = torsoGroup;
  hubPlayerParts.cape = capeTail;

  function createArm(xOff) {
    const armPivot = new THREE.Group();
    armPivot.position.set(xOff, 1.25, 0);
    sph(0.088, hubMatCoat, 0, 0, 0, armPivot);
    cyl(0.074, 0.064, 0.26, hubMatCoat, 0, -0.14, 0, armPivot);
    sph(0.064, hubMatCoat, 0, -0.27, 0, armPivot);
    cyl(0.064, 0.058, 0.2, hubMatCoat, 0, -0.37, 0, armPivot);
    ring(0.062, 0.016, matTrim, 0, -0.46, 0, armPivot);
    sph(0.058, matSkin, 0, -0.52, 0.005, armPivot, 0.9, 1.15, 1);
    hubPlayer.add(armPivot);
    return armPivot;
  }
  hubPlayerParts.armL = createArm(-0.31);
  hubPlayerParts.armR = createArm(0.31);

  // 圍巾（繞頸＋結＋兩條飄帶）
  const scarfRing = ring(0.165, 0.062, hubMatScarf, 0, 1.38, 0.0, hubPlayer); scarfRing.scale.set(1, 0.85, 1);
  sph(0.06, hubMatScarf, 0.05, 1.35, 0.15, hubPlayer, 1, 0.9, 0.8);
  const scarfTail = new THREE.Group(); scarfTail.position.set(-0.08, 1.36, -0.16); hubPlayer.add(scarfTail);
  for (const [dx, h, rz] of [[0, 0.5, 0.1], [0.07, 0.42, -0.08]]) { const rb = addBox(0.12, h, 0.025, hubMatScarf, dx, -h / 2, 0, scarfTail); rb.rotation.z = rz; }
  scarfTail.rotation.set(0.28, 0, 0.15);
  hubPlayerParts.scarfTail = scarfTail;

  // 頭（球形臉＋動畫風大眼＋刺蝟白髮＋紅頭巾）
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.66, 0);
  sph(0.29, matSkin, 0, 0, 0, headGroup, 1, 0.97, 0.95);
  sph(0.15, matSkin, 0, -0.1, 0.1, headGroup, 1.15, 0.8, 0.9);                         // 下巴
  const face = { eyes: [], brows: [], mouth: {} };
  for (const s of [-1, 1]) {
    sph(0.05, matSkin, s * 0.285, -0.02, 0, headGroup, 0.5, 1, 0.8);                     // 耳
    const eye = new THREE.Group(); eye.position.set(s * 0.1, -0.02, 0.24); headGroup.add(eye); face.eyes.push(eye);
    sph(0.06, matEyeW, 0, 0, 0, eye, 1, 1.28, 0.42);                                       // 眼白
    sph(0.044, matIris, 0, -0.01, 0.018, eye, 1, 1.32, 0.36).userData.noOutline = true;    // 虹膜
    sph(0.021, matPupil, 0, -0.015, 0.03, eye, 1, 1.3, 0.3).userData.noOutline = true;      // 瞳孔
    sph(0.012, matShine, -0.016, 0.02, 0.042, eye).userData.noOutline = true;               // 高光
    const lash = addBox(0.13, 0.017, 0.02, matLash, 0, 0.068, 0.022, eye); lash.rotation.z = -s * 0.16; lash.userData.noOutline = true;
    const brow = addBox(0.1, 0.015, 0.02, matBrow, s * 0.1, 0.105, 0.262, headGroup); brow.rotation.z = s * 0.14; brow.userData.noOutline = true; brow.userData.s = s; face.brows.push(brow);
    sph(0.032, matBlush, s * 0.165, -0.1, 0.235, headGroup, 1.4, 0.6, 0.25).userData.noOutline = true;   // 腮紅
  }
  face.mouth.neutral = addBox(0.055, 0.012, 0.01, matMouth, 0, -0.155, 0.255, headGroup);
  face.mouth.happy = addMesh(new THREE.TorusGeometry(0.035, 0.008, 6, 14, Math.PI), matMouth, 0, -0.145, 0.255, headGroup); face.mouth.happy.rotation.z = Math.PI;
  face.mouth.o = sph(0.022, matMouth, 0, -0.158, 0.255, headGroup, 0.9, 1.1, 0.4);
  for (const k in face.mouth) face.mouth[k].userData.noOutline = true;
  face.mouth.happy.visible = false; face.mouth.o.visible = false;
  hubPlayerParts.face = face;
  sph(0.012, matSkin, 0, -0.085, 0.285, headGroup).userData.noOutline = true;
  const hairGroup = new THREE.Group(); headGroup.add(hairGroup); hubPlayerParts.hair = hairGroup;
  addMesh(new THREE.SphereGeometry(0.31, RS, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), matHair, 0, 0.03, -0.005, hairGroup);          // 頭頂
  addMesh(new THREE.SphereGeometry(0.305, RS, 16, Math.PI, Math.PI, 0, Math.PI * 0.82), matHair, 0, 0.0, -0.02, hairGroup);        // 後腦
  const spike = (yaw, a, r, h, R = 0.25) => {                     // 彎曲的髮束：三節漸細的圓柱，每節再往外彎一點
    h *= 0.85; const g = new THREE.Group(); g.rotation.y = yaw; hairGroup.add(g);
    let par = new THREE.Group(); par.position.set(0, Math.cos(a) * R, Math.sin(a) * R); par.rotation.x = a; g.add(par);
    const L = [0.42, 0.33, 0.25], RR = [r, r * 0.62, r * 0.32, 0.003];
    for (let i = 0; i < 3; i++) { const len = h * L[i]; addMesh(new THREE.CylinderGeometry(RR[i + 1], RR[i], len, 8), matHair, 0, len / 2, 0, par); const nx = new THREE.Group(); nx.position.y = len * 0.96; nx.rotation.x = 0.26; par.add(nx); par = nx; }
  };
  for (const [yaw, a, r, h] of [[0.15, 0.2, 0.09, 0.34], [-0.7, 0.42, 0.085, 0.32], [0.8, 0.45, 0.085, 0.3], [Math.PI, 0.55, 0.09, 0.34], [Math.PI - 0.8, 0.7, 0.085, 0.3], [Math.PI + 0.8, 0.7, 0.085, 0.3],
    [Math.PI, 1.05, 0.085, 0.3], [Math.PI - 0.5, 1.2, 0.08, 0.26], [Math.PI + 0.5, 1.2, 0.08, 0.26], [1.45, 1.05, 0.08, 0.28], [-1.45, 1.05, 0.08, 0.28], [2.2, 0.9, 0.08, 0.28], [-2.2, 0.9, 0.08, 0.28], [0.35, 0.75, 0.075, 0.24], [-0.35, 0.75, 0.075, 0.24]]) spike(yaw, a, r, h);
  for (const [x, len, tilt] of [[-0.17, 0.17, 0.25], [-0.08, 0.2, 0.08], [0.02, 0.16, -0.05], [0.11, 0.19, -0.12], [0.19, 0.15, -0.28]]) {   // 瀏海（往下蓋到眉毛）
    const b = addMesh(new THREE.ConeGeometry(0.055, len, 7), matHair, x, 0.19 - len * 0.32, 0.24, hairGroup); b.rotation.set(Math.PI - 0.35, 0, tilt); }
  for (const s of [-1, 1]) { const lock = addMesh(new THREE.ConeGeometry(0.05, 0.26, 7), matHair, s * 0.255, -0.06, 0.12, hairGroup); lock.rotation.set(Math.PI - 0.1, 0, -s * 0.12); }   // 鬢角
  const band = addMesh(new THREE.TorusGeometry(0.3, 0.03, 10, RS * 2), hubMatScarf, 0, 0.12, 0.0, headGroup); band.rotation.x = Math.PI / 2 - 0.18;
  const bandTail = new THREE.Group(); bandTail.position.set(-0.08, 0.08, -0.3); headGroup.add(bandTail); hubPlayerParts.bandTail = bandTail;
  for (const [dx, rz, h] of [[-0.03, 0.35, 0.3], [0.04, 0.6, 0.26]]) { const tl = addBox(0.055, h, 0.014, hubMatScarf, dx, -h / 2, 0, bandTail); tl.rotation.z = rz; }
  bandTail.rotation.x = 0.4;
  hubPlayer.add(headGroup);
  hubPlayerParts.head = headGroup;

  hubPlayerParts.headOutfit = new THREE.Group();
  headGroup.add(hubPlayerParts.headOutfit);
  hubPlayerParts.torsoOutfit = new THREE.Group();
  torsoGroup.add(hubPlayerParts.torsoOutfit);

  // 背上的白色長刃（父親送的）
  const swordGroup = new THREE.Group();
  swordGroup.position.set(0.05, 1.05, -0.24);
  swordGroup.rotation.z = -0.58;
  cyl(0.03, 0.03, 0.3, matBoot, 0, 0.55, 0, swordGroup);
  for (let i = 0; i < 4; i++) ring(0.032, 0.008, matTrim, 0, 0.44 + i * 0.07, 0, swordGroup);
  addMesh(new THREE.OctahedronGeometry(0.055, 0), matBrass, 0, 0.73, 0, swordGroup);
  const guard = cyl(0.03, 0.03, 0.34, matBrass, 0, 0.39, 0, swordGroup); guard.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) sph(0.035, matBrass, s * 0.17, 0.39, 0, swordGroup);
  addBox(0.13, 1.1, 0.025, hubMatBlade, 0, -0.2, 0, swordGroup);
  addBox(0.03, 1.1, 0.03, hubMatBladeGlow, 0, -0.2, 0.002, swordGroup);
  addMesh(new THREE.ConeGeometry(0.068, 0.22, 4).rotateY(Math.PI / 4).rotateX(Math.PI), hubMatBlade, 0, -0.86, 0, swordGroup).scale.z = 0.3;
  hubPlayer.add(swordGroup);
  // 把身體各部位收進 hubBody（跳躍、前傾都作用在這一層，不影響地板判定）
  const hubBody = new THREE.Group(); hubPlayerParts.body = hubBody;
  for (const c of hubPlayer.children.slice()) { const gt = c.geometry && c.geometry.type; if (gt === 'CircleGeometry' || gt === 'RingGeometry' || gt === 'circle' || gt === 'ring') continue; hubPlayer.remove(c); hubBody.add(c); }
  hubPlayer.add(hubBody);
  hubToonize(hubPlayer); hubOutline(hubPlayer);

  hubAddTrim(matCreamWall, matDarkWood);
  // 主角出生於二樓溫馨臥室
  hubPlayer.position.set(-1.4, Y2, 0.9);
  hubScene.add(hubPlayer);

  // ===================================================================
  // 六、碰撞解析與順暢上下樓梯坡道系統
  // ===================================================================
  function pushOutAABB(pos, r, minX, maxX, minZ, maxZ) {
    const cx = Math.max(minX, Math.min(maxX, pos.x));
    const cz = Math.max(minZ, Math.min(maxZ, pos.z));
    const dx = pos.x - cx;
    const dz = pos.z - cz;
    const distSq = dx * dx + dz * dz;
    if (distSq < r * r) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const pen = r - dist;
        pos.x += (dx / dist) * pen;
        pos.z += (dz / dist) * pen;
      } else {
        const dL = Math.abs(pos.x - minX), dR = Math.abs(maxX - pos.x);
        const dT = Math.abs(pos.z - minZ), dB = Math.abs(maxZ - pos.z);
        const m = Math.min(dL, dR, dT, dB);
        if (m === dL) pos.x = minX - r;
        else if (m === dR) pos.x = maxX + r;
        else if (m === dT) pos.z = minZ - r;
        else pos.z = maxZ + r;
      }
    }
  }

  function stepPlayerMovement(dx, dz, dt) {
    const speed = 5.4;
    const r = 0.3;
    const pos = { x: hubPlayer.position.x + dx * speed * dt, z: hubPlayer.position.z + dz * speed * dt };
    let py = hubPlayer.position.y;

    // 樓梯 1 (2F <-> 1F: x ∈ [4.7, 6.7], z ∈ [-2.6, 2.0])
    const midStair1 = (py > Y1 + 0.04 && py < Y2 - 0.04 && pos.x >= 4.5 && pos.x <= 6.9 && pos.z >= -2.85 && pos.z <= 2.25);
    const enterStair1From1F = (Math.abs(py - Y1) <= 0.35 && pos.x >= 4.8 && pos.x <= 6.8 && pos.z >= -2.85 && pos.z <= -2.05);
    const enterStair1From2F = (Math.abs(py - Y2) <= 0.35 && pos.x >= 4.6 && pos.x <= 6.8 && pos.z >= 1.5 && pos.z <= 2.25);
    const onStair1 = midStair1 || enterStair1From1F || enterStair1From2F;

    // 樓梯 2 (1F <-> B1: x ∈ [6.95, 8.75], z ∈ [-2.6, 2.0])
    const midStair2 = (py < Y1 - 0.04 && py > YB + 0.04 && pos.x >= 6.75 && pos.x <= 8.95 && pos.z >= -2.85 && pos.z <= 2.25);
    const enterStair2From1F = (Math.abs(py - Y1) <= 0.35 && pos.x >= 6.85 && pos.x <= 8.85 && pos.z >= -2.85 && pos.z <= -2.05);
    const enterStair2FromB1 = (Math.abs(py - YB) <= 0.35 && pos.x >= 6.85 && pos.x <= 8.85 && pos.z >= 1.5 && pos.z <= 2.25);
    const onStair2 = midStair2 || enterStair2From1F || enterStair2FromB1;

    if (onStair1) {
      pos.x = Math.max(4.98, Math.min(6.42, pos.x));
      const t = Math.max(0, Math.min(1, (pos.z - (-2.6)) / 4.6));
      py = Y1 + t * (Y2 - Y1);
    } else if (onStair2) {
      pos.x = Math.max(7.22, Math.min(8.48, pos.x));
      const t = Math.max(0, Math.min(1, (pos.z - (-2.6)) / 4.6));
      py = Y1 + t * (YB - Y1);
    } else if (py > 2.4) {
      // 二樓 (2F 主角臥室＋環繞走廊)
      py = Y2;
      pos.x = Math.max(-6.85, Math.min(8.35, pos.x));
      pos.z = Math.max(-5.45, Math.min(4.9, pos.z));
      // 樓梯井護欄
      pushOutAABB(pos, r, 4.62, 6.78, -2.88, 1.55);
      // 臥室隔間牆 x = 4.35（保留 z ∈ [2.62, 3.78] 房門通道）
      pushOutAABB(pos, r, 4.23, 4.47, -6.0, 2.60);
      pushOutAABB(pos, r, 4.23, 4.47, 3.80, 5.4);
      // 2F 家具碰撞
      pushOutAABB(pos, r, -6.95, -4.15, 0.38, 4.52); // 睡床
      pushOutAABB(pos, r, -7.15, -6.28, -0.65, 0.15); // 床頭櫃
      pushOutAABB(pos, r, -5.65, -2.95, -5.4, -3.9);  // 書桌
      pushOutAABB(pos, r, -0.18, 1.48, -5.75, -5.15); // 書櫃
      pushOutAABB(pos, r, -1.48, -0.48, -2.3, -0.4);  // 主角大衣櫃（移到臥室東牆）
      pushOutAABB(pos, r, -0.52, -0.28, -6.0, 2.60);  // 臥室東牆（房門 z ∈ [2.6, 3.8]）
      pushOutAABB(pos, r, -0.52, -0.28, 3.80, 5.4);
      pushOutAABB(pos, r, -0.28, 1.4, 1.8, 2.2);      // 書房矮書櫃隔間（中間留通道）
      pushOutAABB(pos, r, 2.6, 4.23, 1.8, 2.2);
      pushOutAABB(pos, r, 2.85, 3.95, -4.95, -3.85);  // 書房閱讀椅＋邊桌
      pushOutAABB(pos, r, -7.0, -6.0, -3.5, -2.5);    // 懶骨頭
      pushOutAABB(pos, r, -7.15, -6.05, -5.8, -5.18); // 收藏櫃
      pushOutAABB(pos, r, -7.1, -6.6, -1.8, -1.3);    // 洗衣籃
      pushOutAABB(pos, r, 6.95, 8.55, -5.45, -4.55);  // 樓梯後方沙發
    } else if (py >= -2.5) {
      // 一樓 (1F 玄關・客廳・父母房・廚房餐廳・浴室)
      py = Y1;
      pos.x = Math.max(-9.1, Math.min(9.1, pos.x));
      pos.z = Math.max(-5.9, Math.min(5.7, pos.z));

      // 樓梯 1 下方儲物櫃碰撞
      pushOutAABB(pos, r, 4.98, 6.72, -1.48, 2.04);
      // 地下室樓梯井護欄
      pushOutAABB(pos, r, 6.84, 8.88, -1.72, 2.18);

      // 1F 室內隔間牆碰撞（每個房間門洞皆暢通）
      // 父母房東牆 x = -4.2（門洞 z ∈ [1.52, 2.68]）
      pushOutAABB(pos, r, -4.32, -4.08, -0.32, 1.50);
      pushOutAABB(pos, r, -4.32, -4.08, 2.70, 6.2);
      // 父母房北牆 & 客廳北側電視背景牆 z = -0.2（x ∈ [-9.6, 0.8]）
      pushOutAABB(pos, r, -9.6, 0.8, -0.32, -0.08);
      // 拱門右側門柱 x = 4.3（原走廊東段短牆已移除，通道變寬）
      pushOutAABB(pos, r, 4.8, 5.0, -0.3, -0.1);

      // 廚房東牆 x = 0.8（門洞 z ∈ [-1.78, -0.62]）
      pushOutAABB(pos, r, 0.68, 0.92, -6.4, -1.80);
      pushOutAABB(pos, r, 0.68, 0.92, -0.60, -0.2);

      // 浴室南牆 z = -2.2（門洞 x ∈ [1.74, 2.86]）與東牆 x = 3.8
      pushOutAABB(pos, r, 0.8, 1.72, -2.32, -2.08);
      pushOutAABB(pos, r, 2.88, 3.92, -2.32, -2.08);
      pushOutAABB(pos, r, 3.68, 3.92, -6.4, -2.2);

      // 地下室樓梯入口牆 z = -2.85（門洞 x ∈ [7.32, 8.48]）
      pushOutAABB(pos, r, 6.52, 7.30, -2.97, -2.73);
      pushOutAABB(pos, r, 8.50, 9.6, -2.97, -2.73);

      // 玄關格柵屏風 x = 6.55, z ∈ [2.35, 3.65]
      pushOutAABB(pos, r, 6.45, 6.65, 2.34, 3.66);

      // 1F 家具碰撞
      // 客廳：電視櫃、沙發、茶幾、盆栽、落地燈
      pushOutAABB(pos, r, -2.76, -0.44, -0.04, 0.52);
      pushOutAABB(pos, r, -3.18, -0.02, 4.22, 5.30);
      pushOutAABB(pos, r, -2.55, -0.65, 2.26, 3.24);
      pushOutAABB(pos, r, 0.08, 0.62, 0.08, 0.62);
      pushOutAABB(pos, r, 0.85, 2.85, 5.5, 6.1);   // 客廳矮櫃＋留聲機
      // 玄關：鞋櫃、穿鞋椅、衣帽架、內廳書櫃、轉蛋機
      pushOutAABB(pos, r, 6.85, 9.05, 5.50, 6.06);
      pushOutAABB(pos, r, 7.05, 8.45, 2.32, 2.84);
      pushOutAABB(pos, r, 8.75, 9.28, 2.42, 2.94);
      pushOutAABB(pos, r, 3.0, 4.2, 5.38, 5.92);
      pushOutAABB(pos, r, 4.48, 5.82, 4.58, 5.92);
      // 父母房：睡床、床頭櫃、衣櫃、梳妝台
      pushOutAABB(pos, r, -9.28, -6.12, 2.72, 5.20);
      pushOutAABB(pos, r, -9.38, -8.68, 1.90, 2.60);
      pushOutAABB(pos, r, -9.42, -8.52, 0.02, 1.90);
      pushOutAABB(pos, r, -6.98, -5.62, 0.04, 0.62);
      // 廚房餐廳：L型流理台、冰箱、餐桌
      pushOutAABB(pos, r, -9.25, -3.95, -6.22, -5.20);
      pushOutAABB(pos, r, -9.42, -8.40, -5.32, -1.48);
      pushOutAABB(pos, r, -3.72, -2.58, -6.18, -5.18);
      pushOutAABB(pos, r, -5.60, -3.20, -3.42, -2.08);
      // 浴室：浴缸、洗手台
      pushOutAABB(pos, r, 2.44, 3.66, -6.02, -3.70);
      pushOutAABB(pos, r, 1.0, 2.10, -6.14, -5.50);
    } else {
      // 地下室 (B1)
      py = YB;
      pos.x = Math.max(-8.5, Math.min(8.5, pos.x));
      pos.z = Math.max(-5.4, Math.min(5.5, pos.z));
      pushOutAABB(pos, r, 6.95, 8.78, -2.55, 0.28);
      pushOutAABB(pos, r, -8.4, -6.95, -0.25, 3.05);
      pushOutAABB(pos, r, -9.0, -8.25, -4.85, -2.75); // 回憶之門
      pushOutAABB(pos, r, 6.55, 8.65, -5.85, -4.85);
    }

    hubPlayer.position.set(pos.x, py, pos.z);
  }

  // ===================================================================
  // 七、鍵盤、滑鼠視差與順暢第一人稱視角控制事件
  // ===================================================================
  window.addEventListener('keydown', e => {
    if (!hubVisible) return;
    hubKeys[e.code] = true;
    if (e.code === 'Escape' && hubModalOpen) closeHubModal();
    if (e.code === 'KeyV' && !hubModalOpen) {
      e.preventDefault();
      toggleHubFirstPerson();
    }
    if (e.code === 'Space' && !hubModalOpen && !hubActiveInteract) { e.preventDefault(); hubTryJump(); }
    if ((e.code === 'KeyE' || e.code === 'Space') && !hubModalOpen && hubActiveInteract && (e.repeat || performance.now() < hubInteractLock)) { e.preventDefault(); return; }
    if ((e.code === 'KeyE' || e.code === 'Space') && !hubModalOpen && hubActiveInteract) {
      e.preventDefault();
      hubChar.lastAct = hubActiveInteract.action; hubChar.wave = 0.7;
      hubActiveInteract.action();
    }
  });
  window.addEventListener('keyup', e => { hubKeys[e.code] = false; });

  document.addEventListener('pointerlockchange', () => {
    hubLastMouseX = null;
    hubLastMouseY = null;
  });

  hubRenderer.domElement.addEventListener('mousedown', e => {
    if (!hubVisible || hubModalOpen || !hubFirstPerson) return;
    if (e.button === 0) {
      hubMouseDragging = true;
      hubLastMouseX = e.clientX;
      hubLastMouseY = e.clientY;
      if (document.pointerLockElement !== hubRenderer.domElement) {
        try { hubRenderer.domElement.requestPointerLock(); } catch (_) {}
      }
    }
  });

  window.addEventListener('mouseup', () => {
    hubMouseDragging = false;
    hubLastMouseX = null;
    hubLastMouseY = null;
  });

  window.addEventListener('mouseleave', () => {
    hubMouseDragging = false;
    hubLastMouseX = null;
    hubLastMouseY = null;
  });

  window.addEventListener('mousemove', e => {
    if (!hubVisible || hubModalOpen) return;
    if (hubFirstPerson) {
      const hs0 = (typeof hubSens === 'function' ? hubSens() : 1), sensitivity = 0.0022 * hs0;   // 鏡頭靈敏度（設定 → 系統）
      if (document.pointerLockElement === hubRenderer.domElement) {
        // 過濾鎖定瞬間瀏覽器偶發的異常大位移
        if (Math.abs(e.movementX) < 260 && Math.abs(e.movementY) < 260) {
          hubFpTargetYaw -= e.movementX * sensitivity;
          hubFpTargetPitch = Math.max(-1.22, Math.min(1.22, hubFpTargetPitch - e.movementY * sensitivity));
        }
      } else if (hubMouseDragging) {
        if (hubLastMouseX !== null) {
          const mx = e.clientX - hubLastMouseX;
          const my = e.clientY - hubLastMouseY;
          hubFpTargetYaw -= mx * 0.0032 * hs0;
          hubFpTargetPitch = Math.max(-1.22, Math.min(1.22, hubFpTargetPitch - my * 0.0028 * hs0));
        }
        hubLastMouseX = e.clientX;
        hubLastMouseY = e.clientY;
      }
    } else {
      hubMouseParallax.tx = ((e.clientX / window.innerWidth) - 0.5) * 1.15;
      hubMouseParallax.ty = ((e.clientY / window.innerHeight) - 0.5) * 0.55;
    }
  });

  window.addEventListener('resize', () => {
    if (!hubCamera || !hubRenderer) return;
    hubCamera.aspect = window.innerWidth / window.innerHeight;
    hubCamera.updateProjectionMatrix();
    hubRenderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ===================================================================
  // 八、主渲染與動態橘黃暖光＆自動房門動畫迴圈
  // ===================================================================
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!hubVisible) return;
    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.getElapsedTime();
    hubAtmosTick(dt, elapsed);

    if (hubBook) {
      hubBook.position.y = Y2 + 1.48 + Math.sin(elapsed * 2.8) * 0.045;
      hubBook.rotation.y = elapsed * 0.85;
    }

    for (const item of hubAnimatedObjects) {
      if (item.type === 'spinY') item.mesh.rotation.y += item.speed * dt;
      else if (item.type === 'spinZ') item.mesh.rotation.z += item.speed * dt;
      else if (item.type === 'bob') {
        item.mesh.position.y = item.baseY + Math.sin(elapsed * item.freq + item.phase) * item.amp;
      }
    }

    // 房間木門靠近自動平滑推開
    for (const d of hubRoomDoors) {
      const dy = Math.abs(hubPlayer.position.y - d.y);
      const dist = Math.hypot(hubPlayer.position.x - d.x, hubPlayer.position.z - d.z);
      const near = dy < 1.8 && dist < 2.25;
      const targetAngle = near ? d.openAngle : (d.isFrontDoor ? 0.14 : 0.28 * Math.sign(d.openAngle));
      d.currentAngle += (targetAngle - d.currentAngle) * Math.min(1, 8.5 * dt);
      d.pivot.rotation.y = d.currentAngle;
    }

    // 橘黃暖燈溫馨呼吸微閃效果
    for (const wl of hubWarmLights) {
      const pulse = 0.93 + 0.07 * Math.sin(elapsed * 2.9 + wl.phase) + 0.025 * Math.sin(elapsed * 6.8 + wl.phase);
      wl.light.intensity = wl.base * pulse * (wl.f2 && !hubLightsOn ? 0.06 : 1);
      if (wl.poolMat) wl.poolMat.opacity = 0.14 + 0.03 * Math.sin(elapsed * 2.9 + wl.phase);
    }

    warmShaftMat.opacity = 0.14 + Math.sin(elapsed * 1.4) * 0.03;

    const posArr = dustMotes.geometry.attributes.position.array;
    for (let i = 0; i < moteCount; i++) {
      posArr[i * 3 + 1] += 0.11 * dt;
      posArr[i * 3] += Math.sin(elapsed * 0.8 + i) * 0.05 * dt;
      if (posArr[i * 3 + 1] > 8.8) posArr[i * 3 + 1] = -4.6;
    }
    dustMotes.geometry.attributes.position.needsUpdate = true;

    let moving = false;
    if (!hubModalOpen) {
      let forwardInput = 0, strafeInput = 0;
      if (hubKeys['KeyW'] || hubKeys['ArrowUp']) forwardInput += 1;
      if (hubKeys['KeyS'] || hubKeys['ArrowDown']) forwardInput -= 1;
      if (hubKeys['KeyD'] || hubKeys['ArrowRight']) strafeInput += 1;
      if (hubKeys['KeyA'] || hubKeys['ArrowLeft']) strafeInput -= 1;

      if (hubFirstPerson) {
        if (hubKeys['KeyQ']) hubFpTargetYaw += 2.1 * dt;
        if (hubKeys['KeyE'] && !hubActiveInteract) hubFpTargetYaw -= 2.1 * dt;
        const smooth = 1 - Math.exp(-32 * dt);
        hubFpYaw += (hubFpTargetYaw - hubFpYaw) * smooth;
        hubFpPitch += (hubFpTargetPitch - hubFpPitch) * smooth;
      }

      let dx = 0, dz = 0;
      if (hubFirstPerson) {
        const fwdX = -Math.sin(hubFpYaw), fwdZ = -Math.cos(hubFpYaw);
        const rightX = Math.cos(hubFpYaw), rightZ = -Math.sin(hubFpYaw);
        dx = fwdX * forwardInput + rightX * strafeInput;
        dz = fwdZ * forwardInput + rightZ * strafeInput;
      } else {
        dx = strafeInput;
        dz = -forwardInput;
      }

      if (dx !== 0 || dz !== 0) {
        moving = true;
        const len = Math.hypot(dx, dz);
        dx /= len;
        dz /= len;
        stepPlayerMovement(dx, dz, dt);

        const targetRot = Math.atan2(dx, dz);
        let diff = targetRot - hubPlayer.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        hubPlayer.rotation.y += diff * Math.min(1, 14 * dt);

        const stride = Math.sin(elapsed * 14);
        if (hubPlayerParts.legL) {
          hubPlayerParts.legL.rotation.x = stride * 0.65;
          hubPlayerParts.legR.rotation.x = -stride * 0.65;
          hubPlayerParts.armL.rotation.x = -stride * 0.5;
          hubPlayerParts.armR.rotation.x = stride * 0.5;
          hubPlayerParts.scarfTail.rotation.x = 0.48 + Math.abs(stride) * 0.25;
          hubPlayerParts.cape.rotation.x = 0.34 + Math.abs(stride) * 0.18;
        }
      } else if (hubPlayerParts.legL) {
        hubPlayerParts.legL.rotation.x *= 0.8;
        hubPlayerParts.legR.rotation.x *= 0.8;
        hubPlayerParts.armL.rotation.x *= 0.8;
        hubPlayerParts.armR.rotation.x *= 0.8;
        hubPlayerParts.torso.position.y = 0.92 + Math.sin(elapsed * 2.6) * 0.015;
        hubPlayerParts.head.position.y = 1.66 + Math.sin(elapsed * 2.6) * 0.018;
        hubPlayerParts.scarfTail.rotation.x = 0.25 + Math.sin(elapsed * 3.1) * 0.06;
        hubPlayerParts.cape.rotation.x = 0.18 + Math.sin(elapsed * 2.4) * 0.04;
      }

      if (hubWardrobeSpinTimer > 0) {
        hubWardrobeSpinTimer -= dt;
        hubPlayer.rotation.y += 4.5 * dt;
      }
      hubCharTick(dt, elapsed, moving);

      const py = hubPlayer.position.y;
      if (hubFirstPerson) {
        hubFloor2Group.visible = true;
        hubFloor1Group.visible = true;
        hubBasementGroup.visible = true;
        hubPlayer.visible = false;
      } else {
        hubPlayer.visible = true;
        if (py > 2.2) {
          hubFloor2Group.visible = true;
          hubFloor1Group.visible = true;
          hubBasementGroup.visible = false;
        } else if (py >= -2.4) {
          hubFloor2Group.visible = false;
          hubFloor1Group.visible = true;
          hubBasementGroup.visible = false;
        } else {
          hubFloor2Group.visible = false;
          hubFloor1Group.visible = false;
          hubBasementGroup.visible = true;
        }
      }

      const locEl = document.getElementById('hub-ui-location');
      if (locEl) {
        const px = hubPlayer.position.x, pz = hubPlayer.position.z;
        if (py > 3.2) {
          if (px > 4.35 && pz < -2.85) locEl.textContent = '2F・樓梯後方觀景角';
          else if (px > 4.35) locEl.textContent = '2F・樓梯走廊';
          else locEl.textContent = '2F・主角臥室（書桌／衣櫃）';
        } else if (py > 0.35) locEl.textContent = '樓梯間（2F ↔ 1F）';
        else if (py >= -0.35) {
          if (px < -4.2 && pz > -0.2) locEl.textContent = '1F・父母房間';
          else if (px < 0.8 && pz <= -0.2) locEl.textContent = '1F・溫馨廚房餐廳';
          else if (px >= 0.8 && px <= 3.8 && pz <= -2.2) locEl.textContent = '1F・浴室與廁所';
          else if (px >= 6.55 && pz > 2.15) locEl.textContent = '1F・玄關大門落塵區';
          else if (px >= 3.2 && pz > 2.15) locEl.textContent = '1F・玄關內廳與轉蛋機';
          else if (px < 3.4 && pz > -0.2) locEl.textContent = '1F・暖光木質客廳';
          else locEl.textContent = '1F・中央走廊';
        } else if (py > -4.6) locEl.textContent = '樓梯間（1F ↔ B1）';
        else {
          if (px >= 5.6 && pz < -2.6) locEl.textContent = 'B1・樓梯後方儲藏區';
          else locEl.textContent = 'B1・次元傳送門密室';
        }
      }

      hubActiveInteract = null;
      for (const item of hubInteractables) {
        const dy = Math.abs(hubPlayer.position.y - (item.y || 0));
        if (dy < 1.8 && Math.hypot(hubPlayer.position.x - item.x, hubPlayer.position.z - item.z) < item.radius) {
          hubActiveInteract = item;
          break;
        }
      }

      if (hubFirstPerson) {
        const bob = moving ? Math.sin(elapsed * 14) * 0.04 : Math.sin(elapsed * 2.4) * 0.008;
        hubCamera.position.set(
          hubPlayer.position.x,
          hubPlayer.position.y + 1.62 + bob,
          hubPlayer.position.z
        );
        hubCamera.rotation.set(hubFpPitch, hubFpYaw, 0, 'YXZ');
        if (hubFpLanternLight) {
          hubFpLanternLight.intensity = 0.42;
          hubFpLanternLight.position.copy(hubCamera.position);
        }
      } else {
        if (hubFpLanternLight) hubFpLanternLight.intensity = 0;
        hubMouseParallax.x += (hubMouseParallax.tx - hubMouseParallax.x) * 4 * dt;
        hubMouseParallax.y += (hubMouseParallax.ty - hubMouseParallax.y) * 4 * dt;
        const focusPull = hubActiveInteract ? -0.65 : 0;
        const camTargetX = hubPlayer.position.x * 0.55 + hubMouseParallax.x;
        const camTargetY = hubPlayer.position.y + 8.9 + hubMouseParallax.y + (hubActiveInteract ? -0.3 : 0);
        const camTargetZ = hubPlayer.position.z * 0.35 + 11.2 + focusPull;

        hubCamera.position.x += (camTargetX - hubCamera.position.x) * 5.0 * dt;
        hubCamera.position.y += (camTargetY - hubCamera.position.y) * 5.0 * dt;
        hubCamera.position.z += (camTargetZ - hubCamera.position.z) * 5.0 * dt;
        hubCamera.lookAt(hubPlayer.position.x * 0.45, hubPlayer.position.y + 1.15, hubPlayer.position.z * 0.25 - 0.3);
      }

      const promptEl = document.getElementById('hub-prompt');
      const crossEl = document.getElementById('hub-crosshair');
      if (promptEl) {
        if (hubActiveInteract) {
          promptEl.textContent = hubActiveInteract.label;
          promptEl.style.display = 'block';
        } else {
          promptEl.style.display = 'none';
        }
      }
      if (crossEl) {
        crossEl.style.display = hubFirstPerson ? 'block' : 'none';
        if (hubActiveInteract) crossEl.classList.add('active');
        else crossEl.classList.remove('active');
      }
    }
    hubRenderer.render(hubScene, hubCamera);
  }
  animate();
}

function toggleHubFirstPerson(forceState) {
  hubFirstPerson = (typeof forceState === 'boolean') ? forceState : !hubFirstPerson;
  hubMouseDragging = false;
  hubLastMouseX = null;
  hubLastMouseY = null;

  for (const m of hubFirstPersonOnlyMeshes) {
    m.visible = hubFirstPerson;
  }

  if (hubCamera) {
    hubCamera.fov = hubFirstPerson ? 68 : 48;
    hubCamera.updateProjectionMatrix();
  }

  if (hubFirstPerson && hubPlayer) {
    hubFpYaw = hubPlayer.rotation.y + Math.PI;
    hubFpPitch = -0.04;
    hubFpTargetYaw = hubFpYaw;
    hubFpTargetPitch = hubFpPitch;
    if (hubRenderer && document.pointerLockElement !== hubRenderer.domElement) {
      try { hubRenderer.domElement.requestPointerLock(); } catch (_) {}
    }
  } else if (document.pointerLockElement) {
    try { document.exitPointerLock(); } catch (_) {}
  }

  const btn = document.getElementById('hub-ui-viewbtn');
  const hint = document.getElementById('hub-ui-hint');
  const crossEl = document.getElementById('hub-crosshair');
  if (btn) {
    btn.textContent = hubFirstPerson ? '第一人稱 [V切換]' : '第三人稱 [V切換]';
  }
  if (hint) {
    hint.innerHTML = hubFirstPerson
      ? '第一人稱：WASD 移動 ｜ 點擊畫面鎖定滑鼠或拖曳轉向 ｜ <b>V</b> 切回第三人稱 ｜ <b>E</b> 互動 ｜ <b>M</b> 音樂開關'
      : 'WASD / 方向鍵移動 ｜ <b>V</b> 切換視角 ｜ 走樓梯往返各樓層 ｜ 靠近物件按 <b>E</b> 互動 ｜ <b>M</b> 音樂開關';
  }
  if (crossEl) crossEl.style.display = hubFirstPerson ? 'block' : 'none';
}

function showHub3D() {
  if (!hubRenderer) initHub3D();
  applyHubAtmos();
  rebuildHubShelf();
  hubVisible = true;
  if (hubRenderer) hubRenderer.domElement.style.display = 'block';
  const hudEl = document.getElementById('hub-hud');
  if (hudEl) hudEl.style.display = 'flex';
  const crossEl = document.getElementById('hub-crosshair');
  if (crossEl) crossEl.style.display = hubFirstPerson ? 'block' : 'none';
  updateHubHUD();
}

function hideHub3D() {
  hubVisible = false;
  if (document.pointerLockElement) {
    try { document.exitPointerLock(); } catch (_) {}
  }
  if (hubRenderer) hubRenderer.domElement.style.display = 'none';
  const hudEl = document.getElementById('hub-hud');
  const promptEl = document.getElementById('hub-prompt');
  const crossEl = document.getElementById('hub-crosshair');
  if (hudEl) hudEl.style.display = 'none';
  if (promptEl) promptEl.style.display = 'none';
  if (crossEl) crossEl.style.display = 'none';
}

function updateHubHUD() {
  rebuildHubShelf();
  const tokEl = document.getElementById('hub-ui-tokens');
  const ch2El = document.getElementById('hub-ui-ch2');
  const ch3El = document.getElementById('hub-ui-ch3');
  if (tokEl) tokEl.textContent = HUB_SAVE.tokens;

  if (HUB_SAVE.ch1Clear && ch2El) {
    ch2El.textContent = '已解鎖';
    ch2El.style.color = '#63e696';
    if (hubDoors.ch2) {
      hubDoors.ch2.portal.material.color.setHex(0x28b872);
      hubDoors.ch2.runeDisc.material.map = createPortalRuneTexture('#7dffba', '#0a3822', 'II');
      hubDoors.ch2.floorRune.material.map = hubDoors.ch2.runeDisc.material.map;
      if (hubDoors.ch2.light) {
        hubDoors.ch2.light.color.setHex(0x46ff9a);
        hubDoors.ch2.light.intensity = 1.5;
      }
    }
  }
  if (ch3El) {
    if (HUB_SAVE.ch2Clear) {
      ch3El.textContent = '已解鎖';
      ch3El.style.color = '#ffca57';
      if (hubDoors.ch3) {
        hubDoors.ch3.portal.material.color.setHex(0x8838e8);
        hubDoors.ch3.runeDisc.material.map = createPortalRuneTexture('#e2a8ff', '#250b47', 'III');
        hubDoors.ch3.floorRune.material.map = hubDoors.ch3.runeDisc.material.map;
        if (hubDoors.ch3.light) {
          hubDoors.ch3.light.color.setHex(0xb25cff);
          hubDoors.ch3.light.intensity = 1.6;
        }
      }
    } else {
      ch3El.textContent = '需通關II';
      ch3El.style.color = '#ffca57';
    }
  }
}

function rebuildHubPlayerOutfit(skinId) {
  if (!hubPlayerParts.headOutfit || !hubPlayerParts.torsoOutfit) return;
  while (hubPlayerParts.headOutfit.children.length > 0) {
    hubPlayerParts.headOutfit.remove(hubPlayerParts.headOutfit.children[0]);
  }
  while (hubPlayerParts.torsoOutfit.children.length > 0) {
    hubPlayerParts.torsoOutfit.remove(hubPlayerParts.torsoOutfit.children[0]);
  }

  const headG = hubPlayerParts.headOutfit;
  const torsoG = hubPlayerParts.torsoOutfit;
  const addPart = (geo, col, x, y, z, parent, emissiveCol = 0x000000, emissiveInt = 0) => {
    const m = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.42, metalness: emissiveInt > 0 ? 0.5 : 0.15, emissive: emissiveCol, emissiveIntensity: emissiveInt })
    );
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  if (skinId === 'skin_crimson') {
    addPart(new THREE.CylinderGeometry(0.56, 0.58, 0.05, 20), 0x570f19, 0, 0.34, 0, headG);
    addPart(new THREE.CylinderGeometry(0.28, 0.32, 0.24, 16), 0x8f1d2c, 0, 0.47, 0, headG);
    addPart(new THREE.BoxGeometry(0.14, 0.08, 0.05), 0xffc83b, 0, 0.41, 0.3, headG, 0xff8800, 0.4);
    addPart(new THREE.BoxGeometry(0.56, 0.12, 0.38), 0x6e121e, 0, 0.36, -0.02, torsoG);
  } else if (skinId === 'skin_void') {
    const hood = addPart(new THREE.ConeGeometry(0.46, 0.56, 12), 0x3b1d6e, 0, 0.56, -0.04, headG);
    hood.rotation.x = -0.22;
    addPart(new THREE.CylinderGeometry(0.46, 0.48, 0.06, 16), 0x230f47, 0, 0.31, 0, headG);
    addPart(new THREE.OctahedronGeometry(0.1, 0), 0x46ff9a, 0, 0.88, -0.08, headG, 0x46ff9a, 0.9);
    addPart(new THREE.BoxGeometry(0.56, 0.1, 0.38), 0x230f47, 0, 0.37, 0, torsoG);
  } else if (skinId === 'skin_gold') {
    addPart(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 16), 0xffbe2e, 0, 0.38, 0, headG, 0xff8c00, 0.45);
    for (let s = 0; s < 5; s++) {
      const ang = (s / 5) * Math.PI * 2;
      addPart(new THREE.ConeGeometry(0.05, 0.14, 4), 0xffe36a, Math.cos(ang) * 0.28, 0.48, Math.sin(ang) * 0.28, headG, 0xff9d00, 0.4);
    }
    addPart(new THREE.SphereGeometry(0.14, 16, 12), 0xffbe2e, -0.3, 0.36, 0, torsoG, 0xff8c00, 0.3).scale.y = 0.7;
    addPart(new THREE.SphereGeometry(0.14, 16, 12), 0xffbe2e, 0.3, 0.36, 0, torsoG, 0xff8c00, 0.3).scale.y = 0.7;
    addPart(new THREE.BoxGeometry(0.12, 0.28, 0.05), 0x2f7de0, 0, 0.05, 0.2, torsoG);
  } else if (skinId === 'skin_amber') {
    addPart(new THREE.CylinderGeometry(0.26, 0.25, 0.16, 16), 0xf5e6cc, 0, 0.42, 0, headG);
    addPart(new THREE.SphereGeometry(0.32, 16, 12), 0xfff5e4, 0, 0.56, 0, headG);
    addPart(new THREE.BoxGeometry(0.34, 0.62, 0.02), 0xf7e6c8, 0, -0.06, 0.175, torsoG);
    addPart(new THREE.CylinderGeometry(0.218, 0.218, 0.05, 20), 0xd94532, 0, -0.14, 0, torsoG).scale.z = 0.78;
  } else if (skinId === 'skin_sakura') {
    const mask = addPart(new THREE.BoxGeometry(0.26, 0.24, 0.08), 0xfff0f3, 0.24, 0.22, 0.22, headG);
    mask.rotation.set(-0.2, 0.55, -0.25);
    addPart(new THREE.ConeGeometry(0.05, 0.12, 4), 0xd45d75, 0.18, 0.36, 0.22, headG);
    addPart(new THREE.ConeGeometry(0.05, 0.12, 4), 0xd45d75, 0.31, 0.34, 0.16, headG);
    addPart(new THREE.CylinderGeometry(0.255, 0.3, 0.74, 20), 0xd45d75, 0, 0.0, 0, torsoG).scale.z = 0.76;
    addPart(new THREE.CylinderGeometry(0.235, 0.235, 0.14, 20), 0x26315e, 0, -0.14, 0, torsoG).scale.z = 0.78;
  } else if (skinId === 'skin_frost') {
    addPart(new THREE.CylinderGeometry(0.31, 0.33, 0.1, 16), 0xdff0f8, 0, 0.36, 0, headG, 0x7fd6ff, 0.25);
    for (const [x, h] of [[-0.18, 0.2], [0, 0.34], [0.18, 0.2]]) addPart(new THREE.ConeGeometry(0.06, h, 5), 0xbff4ff, x, 0.42 + h / 2, 0, headG, 0x66ccff, 0.7);
    addPart(new THREE.SphereGeometry(0.14, 16, 12), 0xcfe8f5, -0.3, 0.36, 0, torsoG, 0x66ccff, 0.2).scale.y = 0.75;
    addPart(new THREE.SphereGeometry(0.14, 16, 12), 0xcfe8f5, 0.3, 0.36, 0, torsoG, 0x66ccff, 0.2).scale.y = 0.75;
  } else if (skinId === 'skin_shadow') {
    const hd = addPart(new THREE.SphereGeometry(0.36, 16, 12), 0x1a1a24, 0, 0.3, -0.04, headG); hd.scale.set(1, 0.95, 1.02);
    addPart(new THREE.BoxGeometry(0.5, 0.2, 0.06), 0x0c0c12, 0, 0.1, 0.27, headG);
    addPart(new THREE.BoxGeometry(0.62, 0.06, 0.5), 0xd0223a, 0, 0.3, 0, headG, 0x880a1a, 0.3);
    addPart(new THREE.CylinderGeometry(0.225, 0.225, 0.12, 20), 0xd0223a, 0, -0.14, 0, torsoG, 0x880a1a, 0.2).scale.z = 0.78;
  } else if (skinId === 'skin_ocean') {
    const br = addPart(new THREE.BoxGeometry(0.86, 0.07, 0.56), 0x122648, 0, 0.36, 0, headG); br.rotation.z = 0.04;
    addPart(new THREE.CylinderGeometry(0.26, 0.3, 0.2, 14), 0x1f3d6e, 0, 0.46, 0, headG);
    addPart(new THREE.ConeGeometry(0.04, 0.3, 6), 0xfff6dc, 0.22, 0.6, -0.1, headG);
    addPart(new THREE.BoxGeometry(0.16, 0.05, 0.3), 0xe8b84a, -0.3, 0.42, 0, torsoG, 0xaa7a10, 0.3);
    addPart(new THREE.BoxGeometry(0.16, 0.05, 0.3), 0xe8b84a, 0.3, 0.42, 0, torsoG, 0xaa7a10, 0.3);
    for (const y of [0.2, 0.02, -0.16]) addPart(new THREE.SphereGeometry(0.04, 8, 8), 0xe8b84a, 0, y, 0.215, torsoG, 0xaa7a10, 0.4);
  } else if (skinId === 'skin_forest') {
    const hd = addPart(new THREE.ConeGeometry(0.42, 0.6, 10), 0x2f6b3a, 0, 0.5, -0.04, headG); hd.rotation.x = -0.18;
    addPart(new THREE.CylinderGeometry(0.42, 0.44, 0.06, 14), 0x1d4526, 0, 0.3, 0, headG);
    const lf = addPart(new THREE.ConeGeometry(0.06, 0.26, 4), 0x8ed860, 0.34, 0.56, 0, headG, 0x4a9a20, 0.3); lf.rotation.z = -0.9;
    addPart(new THREE.BoxGeometry(0.2, 0.62, 0.16), 0x7a5530, 0.16, 0.0, -0.3, torsoG);
    for (const x of [0.1, 0.16, 0.22]) addPart(new THREE.ConeGeometry(0.025, 0.14, 5), 0xd8f0a0, x, 0.38, -0.3, torsoG);
    addPart(new THREE.BoxGeometry(0.56, 0.08, 0.38), 0x1d4526, 0, 0.37, 0, torsoG);
  } else if (skinId === 'skin_phoenix') {
    for (const [x, h, r] of [[-0.2, 0.3, 0.3], [0, 0.46, 0], [0.2, 0.3, -0.3]]) { const f = addPart(new THREE.ConeGeometry(0.07, h, 5), 0xff8a1f, x, 0.45 + h / 2, -0.02, headG, 0xff5a00, 0.9); f.rotation.z = r; }
    addPart(new THREE.CylinderGeometry(0.3, 0.32, 0.08, 16), 0xffd24a, 0, 0.38, 0, headG, 0xff9d00, 0.5);
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const w = addPart(new THREE.ConeGeometry(0.08, 0.5 - k * 0.08, 5), k % 2 ? 0xff7a2a : 0xffc23a, sx * (0.5 + k * 0.08), 0.34 + k * 0.1, -0.12, torsoG, 0xff5a00, 0.8); w.rotation.z = -sx * (1.0 + k * 0.28); }
  } else if (skinId === 'skin_star') {
    const hl = addPart(new THREE.TorusGeometry(0.3, 0.03, 8, 24), 0xffe27a, 0, 0.78, 0, headG, 0xffc23a, 0.9); hl.rotation.x = Math.PI / 2;
    for (const [x, y, z] of [[-0.5, 0.5, 0.05], [0.5, 0.62, -0.05], [0.42, 0.28, 0.3]]) addPart(new THREE.OctahedronGeometry(0.07, 0), 0xfff2a8, x, y, z, headG, 0xffe27a, 0.9);
    addPart(new THREE.BoxGeometry(0.5, 0.8, 0.04), 0x0f1738, 0, 0.0, -0.2, torsoG);
    for (const [x, y] of [[-0.2, 0.2], [0.15, 0.05], [-0.05, -0.2], [0.24, -0.25]]) addPart(new THREE.OctahedronGeometry(0.035, 0), 0xfff2a8, x, y, -0.3, torsoG, 0xffe27a, 0.9);
  }
}

function applyHubSkin(skinId, celebrate = false) {
  HUB_SAVE.currentSkin = skinId;
  const skinEl = document.getElementById('hub-ui-skin');
  if (skinId === 'default') {
    hubMatCoat.color.setHex(HUB_OUTFIT_DEFAULT.coat);
    if (hubMatCoatDark) hubMatCoatDark.color.setHex(HUB_OUTFIT_DEFAULT.coatDark);
    hubMatScarf.color.setHex(HUB_OUTFIT_DEFAULT.scarf);
    hubMatBlade.color.setHex(0xd9f0ff);
    hubMatBlade.emissive.setHex(0x2b6cb0);
    if (hubMatBladeGlow) hubMatBladeGlow.color.setHex(HUB_OUTFIT_DEFAULT.blade);
    if (skinEl) skinEl.textContent = '預設藍衣';
  } else {
    const item = HUB_GACHA_POOL.find(x => x.id === skinId) || HUB_OUTFIT_DEFAULT;
    hubMatCoat.color.setHex(item.coat);
    if (hubMatCoatDark) hubMatCoatDark.color.setHex(item.coatDark || item.coat);
    hubMatScarf.color.setHex(item.scarf);
    hubMatBlade.color.setHex(item.blade);
    hubMatBlade.emissive.setHex(item.blade).multiplyScalar(0.5);
    if (hubMatBladeGlow) hubMatBladeGlow.color.setHex(item.blade);
    if (skinEl) skinEl.textContent = item.name;
  }
  rebuildHubPlayerOutfit(skinId);
  rebuildHubShelf();
  if (celebrate) hubWardrobeSpinTimer = 1.4;
  updateHubHUD();
}

function enterHubChapter(ch) {
  if (ch === 2 && !HUB_SAVE.ch1Clear) {
    alert('【第二章：實驗室】尚未解鎖！請先進入地下室的第一章傳送門通關（列車）。');
    return;
  }
  if (ch === 3 && !HUB_SAVE.ch2Clear) {
    alert('【第三章：深淵核心】尚未解鎖！請先通關第二章（實驗室）。');
    return;
  }
  if (typeof hubStartChapter === 'function') {
    hubStartChapter(ch);
  }
}

function onStageReturnToHub(won, wasCh2, wrongList) {
  if (Array.isArray(wrongList) && wrongList.length) {
    HUB_SAVE.mistakes.push(...wrongList);
  }
  if (won) {
    const reward = wasCh2 ? 200 : 120;
    HUB_SAVE.tokens += reward;
    if (wasCh2) HUB_SAVE.ch2Clear = true;
    else HUB_SAVE.ch1Clear = true;
  } else {
    HUB_SAVE.tokens += 30;
  }
  st = 'hub';
  hubInteractLock = performance.now() + 1600;
  for (const k in hubKeys) hubKeys[k] = false;
  hubActiveInteract = null;
  if (hubPlayer && hubPlayer.position.y < -3 && hubPlayer.position.z < -2.3) hubPlayer.position.z = -1.9;   // 從傳送門前退開幾步
  showHub3D();
}

// ===================================================================
// 二樓主角衣櫃 Modal
// ===================================================================
function openHubWardrobeModal() {
  hubModalOpen = true;
  if (document.pointerLockElement) {
    try { document.exitPointerLock(); } catch (_) {}
  }
  const box = document.getElementById('hub-modal-content');
  const outfits = getAllHubOutfits();
  const ownedCount = HUB_SAVE.skins.length;
  const curOutfit = outfits.find(x => x.id === HUB_SAVE.currentSkin) || HUB_OUTFIT_DEFAULT;

  let html = `<h2 class="hub-modal-title">🚪 二樓主角衣櫃（已收集服裝：${ownedCount} / ${outfits.length}）</h2>
    <p style="color:#ffdfb0;font-size:13px;margin-bottom:10px;">
      目前穿戴：<b style="color:#ffca57;">${curOutfit.name}</b> — 更換服裝後，3D 據點與 2D 列車／實驗室戰鬥外觀將同步變更！
    </p>
    <div class="hub-grid">`;

  for (const item of outfits) {
    const owned = HUB_SAVE.skins.includes(item.id);
    const equipped = HUB_SAVE.currentSkin === item.id;
    html += `<div class="hub-card ${equipped ? 'equipped' : (owned ? 'owned' : '')}" style="${owned ? '' : 'opacity:0.65;'}">
      ${getOutfitPreviewSVG(item.id)}
      <div style="font-weight:bold;color:${equipped ? '#ffca57' : (owned ? '#63e696' : '#b8946e')};font-size:14px;">
        <span class="hub-rarity" style="background:${item.rarityColor};color:#1a0c04;">${item.rarity}</span>${item.name}
      </div>
      <div style="font-size:11.5px;color:#ffebd0;margin:5px 0 8px;min-height:32px;">${item.desc}</div>
      ${owned
        ? `<button class="hub-btn ${equipped ? 'hub-btn-gold' : ''}" style="width:100%;padding:5px 10px;font-size:13px;" onclick="applyHubSkin('${item.id}', true);openHubWardrobeModal()">${equipped ? '✔ 穿戴中' : '👕 換上這套衣服'}</button>`
        : `<div style="font-size:11.5px;color:#d99e66;text-align:center;padding:5px 0;border:1px dashed #6e4523;border-radius:6px;">🔒 未獲得（請至一樓轉蛋機抽取）</div>`
      }
    </div>`;
  }

  html += `</div>
    <div style="margin-top:8px;">
      <button class="hub-btn" onclick="closeHubModal()">關閉衣櫃</button>
    </div>`;
  box.innerHTML = html;
  document.getElementById('hub-modal').style.display = 'flex';
}

// ===================================================================
// 一樓玄關內廳實驗代幣轉蛋機 Modal
// ===================================================================
function openHubGachaModal() {
  hubModalOpen = true;
  if (document.pointerLockElement) {
    try { document.exitPointerLock(); } catch (_) {}
  }
  const box = document.getElementById('hub-modal-content');
  let html = `<h2 class="hub-modal-title">🎰 實驗代幣轉蛋機（持有：${HUB_SAVE.tokens} 代幣）</h2>
    <p style="color:#ffdfb0;font-size:13px;">每次抽獎消耗 <b>60 代幣</b>。抽到新服裝後，可前往<b>二樓主角臥室的「衣櫃」</b>自由試穿與更換！</p>
    <button class="hub-btn hub-btn-gold" onclick="rollHubGacha()">🎲 抽一次（60 代幣）</button>
    <button class="hub-btn" onclick="openHubWardrobeModal()">🚪 打開衣櫃換裝</button>
    <button class="hub-btn" onclick="closeHubModal()">關閉</button>
    <div id="hub-gacha-result" style="margin-top:10px;font-size:16px;font-weight:bold;color:#63e696;"></div>
    <div class="hub-grid">`;

  for (const item of HUB_GACHA_POOL.filter(x => !x.reward)) {
    const owned = (item.type === 'skin' && HUB_SAVE.skins.includes(item.id)) ||
                  (item.type === 'pack' && HUB_SAVE.packs.includes(item.id));
    const preview = item.type === 'skin' ? getOutfitPreviewSVG(item.id) : '';
    html += `<div class="hub-card ${owned ? 'owned' : ''}">
      ${preview}
      <div style="font-weight:bold;color:${owned ? '#63e696' : '#e0b889'};font-size:13.5px;">
        <span class="hub-rarity" style="background:${item.rarityColor};color:#1a0c04;">${item.rarity}</span>${item.name}
      </div>
      <div style="font-size:11.5px;color:#ffebd0;margin:5px 0;">${item.desc}</div>
      <span style="font-size:11.5px;color:${owned ? '#63e696' : '#b88c60'};">
        ${owned ? (item.type === 'skin' ? '✔ 已收入二樓衣櫃' : '✔ 已獲得') : '未獲得'}
      </span>
    </div>`;
  }
  html += `</div>`;
  box.innerHTML = html;
  document.getElementById('hub-modal').style.display = 'flex';
}

function rollHubGacha() {
  if (HUB_SAVE.tokens < 60) {
    const resEl = document.getElementById('hub-gacha-result');
    resEl.style.color = '#ff8a8a';
    resEl.textContent = '代幣不足！請前往地下室進入傳送門通關賺取更多代幣。';
    return;
  }
  HUB_SAVE.tokens -= 60;
  const _pool = HUB_GACHA_POOL.filter(x => !x.reward); const pick = _pool[Math.floor(Math.random() * _pool.length)];
  let isNew = false;
  if (pick.type === 'skin' && !HUB_SAVE.skins.includes(pick.id)) { HUB_SAVE.skins.push(pick.id); isNew = true; }
  if (pick.type === 'pack' && !HUB_SAVE.packs.includes(pick.id)) { HUB_SAVE.packs.push(pick.id); isNew = true; }

  updateHubHUD();
  openHubGachaModal();
  const resEl = document.getElementById('hub-gacha-result');
  if (isNew) {
    resEl.style.color = '#ffca57';
    if (pick.type === 'skin') {
      resEl.innerHTML = `🎉 恭喜抽中全新服裝：【${pick.name}】！已送入二樓衣櫃，可前往衣櫃更換！`;
    } else {
      resEl.textContent = `🎉 恭喜抽中全新獎勵：【${pick.name}】！`;
    }
  } else {
    HUB_SAVE.tokens += 30;
    updateHubHUD();
    resEl.style.color = '#9fe8ff';
    resEl.textContent = `抽到重複的【${pick.name}】，自動轉換為 30 代幣退還！`;
  }
}

function openHubCodexModal() {
  hubModalOpen = true;
  if (document.pointerLockElement) {
    try { document.exitPointerLock(); } catch (_) {}
  }
  const box = document.getElementById('hub-modal-content');
  let html = `<h2 class="hub-modal-title">📖 二樓書桌：知識圖鑑與錯題紀錄</h2>
    <p style="color:#ffdfb0;font-size:13px;">自動彙整你在列車與實驗室答錯的題目解析，以及已解鎖的系統擴充包。</p>
    <h3 style="color:#9fe8ff;font-size:16px;margin-bottom:6px;">已解鎖小遊戲擴充包（${HUB_SAVE.packs.length} / 2）</h3>
    <div style="margin-bottom:14px;color:#63e696;font-size:13px;">
      ${HUB_SAVE.packs.length ? HUB_SAVE.packs.map(id => '✔ ' + HUB_GACHA_POOL.find(x => x.id === id).name).join('<br>') : '尚未解鎖任何擴充包（可去一樓玄關內廳轉蛋機抽取）'}
    </div>
    <h3 style="color:#ffb0a0;font-size:16px;margin-bottom:6px;">累積錯題筆記（${HUB_SAVE.mistakes.length} 題）</h3>`;
  if (!HUB_SAVE.mistakes.length) {
    html += `<div class="hub-card" style="color:#ffebd0;">目前尚無錯題紀錄！通關或答錯題目後會自動收錄於此。</div>`;
  } else {
    HUB_SAVE.mistakes.forEach((m, i) => {
      html += `<div class="hub-card" style="margin-bottom:8px;">
        <div style="color:#ffca57;font-weight:bold;">${i + 1}. 【${m.s || '綜合'}】${m.q}</div>
        <div style="color:#63e696;font-size:13px;margin-top:4px;">正解：${m.ans}（你的作答：${m.mine || '無'}）</div>
        ${m.e ? `<div style="color:#ffebd0;font-size:12px;margin-top:2px;">解析：${m.e}</div>` : ''}
      </div>`;
    });
  }
  html += `<button class="hub-btn" onclick="closeHubModal()">關閉書桌</button>`;
  box.innerHTML = html;
  document.getElementById('hub-modal').style.display = 'flex';
}

function openHubGramophoneModal() {
  hubModalOpen = true;
  if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (_) {} }
  const box = document.getElementById('hub-modal-content');
  const songs = (typeof HUB_SONGS !== 'undefined') ? HUB_SONGS : [];
  const cur = (typeof hubSongNow === 'function') ? hubSongNow() : '';
  let html = `<h2 class="hub-modal-title">📻 客廳留聲機</h2>
    <p style="color:#ffdfb0;font-size:13px;">挑一首遊戲裡的音樂播放。選「自動」會回到臥室預設的溫馨曲。出發去冒險時，音樂會照劇情自動切換。</p>
    <div class="hub-grid">`;
  for (const sg of songs) {
    const on = sg.id === cur;
    html += `<div class="hub-card ${on ? 'owned' : ''}" style="cursor:pointer" onclick="hubGramPick('${sg.id}')">
      <div style="font-weight:bold;color:${on ? '#63e696' : '#ffca57'};font-size:14px;">${on ? '▶ ' : '♪ '}${sg.name}</div>
      <div style="font-size:11.5px;color:#ffebd0;margin-top:4px;">${sg.desc}</div></div>`;
  }
  html += `</div><button class="hub-btn" onclick="closeHubModal()">關閉</button>`;
  box.innerHTML = html;
  document.getElementById('hub-modal').style.display = 'flex';
}
function hubGramPick(id) {
  if (typeof hubPlaySong === 'function') hubPlaySong(id);
  openHubGramophoneModal();
}

function closeHubModal() {
  hubModalOpen = false;
  document.getElementById('hub-modal').style.display = 'none';
}


// ===================================================================
// 臥室的晝夜與天氣：跟著通關進度變化（黃昏 → 星空夜晚 → 雷雨夜 → 黎明）
// ===================================================================
let hubWinMats = [], hubRainMeshes = [], hubHemi = null, hubSun = null, hubAtmos = '', hubRainTex = null, hubFlash = 0, hubFlashT = 3;
const HUB_ATMOS = {
  dusk:  { bg: 0x140a04, fog: 0x160b04, hemi: [0xff8c38, 0x261005, 0.18], sun: [0xff7b22, 0.44], exp: 0.66, name: '黃昏' },
  night: { bg: 0x05060f, fog: 0x070814, hemi: [0x7a86d8, 0x0a0a18, 0.15], sun: [0x8aa0ff, 0.2], exp: 0.62, name: '星空夜晚' },
  storm: { bg: 0x06080c, fog: 0x0a0d12, hemi: [0x7a8aa8, 0x0c0e14, 0.13], sun: [0x9ab0d0, 0.14], exp: 0.6, name: '雷雨夜' },
  dawn:  { bg: 0x1a1018, fog: 0x1c1218, hemi: [0xffb0a0, 0x2a1a20, 0.22], sun: [0xffc890, 0.55], exp: 0.7, name: '黎明' }
};
function hubWinMat() { const m = new THREE.MeshBasicMaterial({ map: createWarmWindowTexture() }); hubWinMats.push(m); return m; }
function hubAtmosKind() { if (HUB_SAVE.ch3Clear) return 'dawn'; if (HUB_SAVE.ch2Clear) return 'storm'; if (HUB_SAVE.ch1Clear) return 'night'; return 'dusk'; }
function createSkyWindowTexture(kind) {
  if (kind === 'dusk') return createWarmWindowTexture();
  return _makeCanvasTex(256, 512, (ctx, w, h) => {
    const G = { night: ['#060a22', '#14204a', '#2a3a6e'], storm: ['#11161e', '#252e3a', '#3a4452'], dawn: ['#2c2050', '#c86a7a', '#ffc27a'] }[kind];
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, G[0]); g.addColorStop(0.55, G[1]); g.addColorStop(1, G[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (kind === 'night') {
      for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.7})`; const r = Math.random() < 0.15 ? 2 : 1; ctx.fillRect(Math.random() * w, Math.random() * h * 0.7, r, r); }
      const mg = ctx.createRadialGradient(80, 130, 6, 80, 130, 70); mg.addColorStop(0, 'rgba(230,235,255,0.9)'); mg.addColorStop(1, 'rgba(120,140,255,0)'); ctx.fillStyle = mg; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#eef0ff'; ctx.beginPath(); ctx.arc(80, 130, 20, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = G[1]; ctx.beginPath(); ctx.arc(88, 124, 17, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'storm') {
      for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgba(20,24,32,${0.5 + Math.random() * 0.4})`; ctx.beginPath(); ctx.ellipse(Math.random() * w, 40 + Math.random() * 180, 70 + Math.random() * 60, 26 + Math.random() * 20, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = 'rgba(200,220,255,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); let x = 170, y = 60; ctx.moveTo(x, y); for (let i = 0; i < 9; i++) { x += (Math.random() - 0.5) * 30; y += 26; ctx.lineTo(x, y); } ctx.stroke();
    } else {
      const sg = ctx.createRadialGradient(128, h * 0.76, 10, 128, h * 0.76, 180); sg.addColorStop(0, 'rgba(255,240,200,0.95)'); sg.addColorStop(0.4, 'rgba(255,190,120,0.5)'); sg.addColorStop(1, 'rgba(255,150,100,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fff2c8'; ctx.beginPath(); ctx.arc(128, h * 0.76, 30, Math.PI, 0); ctx.fill();
      for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(255,200,190,0.5)'; ctx.fillRect(Math.random() * w, 60 + i * 40, 60 + Math.random() * 60, 6); }
    }
    ctx.fillStyle = kind === 'dawn' ? '#4a2a3a' : '#0a0c14'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * 0.8); ctx.lineTo(48, h * 0.74); ctx.lineTo(88, h * 0.8); ctx.lineTo(135, h * 0.75); ctx.lineTo(175, h * 0.7); ctx.lineTo(215, h * 0.77); ctx.lineTo(w, h * 0.76); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    if (kind === 'night') for (let i = 0; i < 7; i++) { ctx.fillStyle = '#ffcf7a'; ctx.fillRect(20 + i * 33, h * 0.82 + (i % 3) * 8, 3, 3); }
    ctx.strokeStyle = '#4d2b13'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); for (let y = 130; y < h; y += 120) { ctx.moveTo(0, y); ctx.lineTo(w, y); } ctx.stroke();
  }, 1, 1, true);
}
function hubRainTexture() {
  const t = _makeCanvasTex(128, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const x = Math.random() * w, y = Math.random() * h, l = 8 + Math.random() * 18; ctx.strokeStyle = `rgba(200,220,255,${0.25 + Math.random() * 0.35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 2, y + l); ctx.stroke(); }
    for (let i = 0; i < 18; i++) { ctx.fillStyle = 'rgba(220,235,255,0.5)'; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 1.5, 0, Math.PI * 2); ctx.fill(); }
  }, 1, 2, true);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function hubAddRain(group, w, h) {
  if (!hubRainTex) hubRainTex = hubRainTexture();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: hubRainTex, transparent: true, depthWrite: false, opacity: 0.85 }));
  m.position.z = 0.02; m.visible = false; group.add(m); hubRainMeshes.push(m);
}
function applyHubAtmos() {
  if (!hubScene) return; const k = hubAtmosKind(); if (k === hubAtmos) return; hubAtmos = k; const A = HUB_ATMOS[k];
  hubScene.background = new THREE.Color(A.bg); if (hubScene.fog) hubScene.fog.color.setHex(A.fog);
  if (hubHemi) { hubHemi.color.setHex(A.hemi[0]); hubHemi.groundColor.setHex(A.hemi[1]); hubHemi.intensity = A.hemi[2]; }
  if (hubSun) { hubSun.color.setHex(A.sun[0]); hubSun.intensity = A.sun[1]; }
  if (hubRenderer) hubRenderer.toneMappingExposure = A.exp;
  const tex = createSkyWindowTexture(k); for (const m of hubWinMats) { m.map = tex; m.color.setScalar(1); m.needsUpdate = true; }
  for (const r of hubRainMeshes) r.visible = k === 'storm';
  const loc = document.getElementById('hub-ui-weather'); if (loc) loc.textContent = A.name;
}
function hubAtmosTick(dt) {
  if (hubAtmos !== 'storm') return;
  if (hubRainTex) hubRainTex.offset.y += dt * 1.4;
  hubFlashT -= dt; if (hubFlashT <= 0) { hubFlash = 0.35; hubFlashT = 4 + Math.random() * 5; }
  let f = 0; if (hubFlash > 0) { hubFlash = Math.max(0, hubFlash - dt); f = (hubFlash > 0.25 || (hubFlash > 0.08 && hubFlash < 0.14)) ? 1 : 0; }
  if (hubHemi) hubHemi.intensity = HUB_ATMOS.storm.hemi[2] + f * 0.9;
  for (const m of hubWinMats) m.color.setScalar(1 + f * 1.6);
}


// ===================================================================
// 臥室小互動
// ===================================================================
let hubLightsOn = true, hubSwitchKnob = null, hubShelf = null;
function toggleHubLights() {
  hubLightsOn = !hubLightsOn;
  for (const wl of hubWarmLights) { let p = wl.light.parent, f2 = false; for (let i = 0; i < 4 && p; i++) { if (p === hubFloor2Group) f2 = true; p = p.parent; } wl.f2 = f2; }
  if (hubSwitchKnob) hubSwitchKnob.position.y = hubLightsOn ? 0.03 : -0.03;
}
const HUB_WIN_TEXT = {
  dusk: ['夕陽把整條街染成了橘色。', '對面屋頂上，有隻貓在打呵欠。', '遠方的列車鳴笛聲，聽起來好像在催促著什麼。'],
  night: ['滿天星星。小時候，爸爸總說最亮的那顆是媽媽的。', '月光很亮，亮得可以看清楚窗台上的灰塵。', '街燈一盞一盞亮著，像在替誰照路。'],
  storm: ['雨下得好大。閃電把整個房間照亮了一瞬間。', '雷聲響起的時候，總會想起那個雨夜。', '玻璃上的雨水不停流下來，好像永遠也流不完。'],
  dawn: ['天空慢慢亮了。好久沒有這麼安靜地看日出。', '晨光照進房間，連空氣都是暖的。', '新的一天開始了。這一次，是我們的明天。']
};
const HUB_BED_TEXT = [
  ['床單還是媽媽挑的顏色。', '枕頭底下壓著一張舊照片——一家三口在遊樂園門口。'],
  ['坐在床邊，想起爸爸送劍那天說的話：「保護好你想保護的人。」', '劍柄上的刻痕，到現在都還在。'],
  ['外面的雨聲很大。可是這個房間，還是一樣溫暖。', '再撐一下就好。大家都在等我回家。'],
  ['終於可以好好睡一覺了。', '晚安，爸。晚安，媽。']
];
function hubTextModal(title, lines) {
  hubModalOpen = true; if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (_) {} }
  const box = document.getElementById('hub-modal-content');
  box.innerHTML = `<h2 class="hub-modal-title">${title}</h2>` + lines.map(l => `<p style="color:#ffebd0;font-size:16px;line-height:1.8;margin:6px 0;">${l}</p>`).join('') + `<button class="hub-btn" onclick="closeHubModal()">好</button>`;
  document.getElementById('hub-modal').style.display = 'flex';
}
function openHubWindowModal() { const k = hubAtmos || 'dusk', L = HUB_WIN_TEXT[k]; hubTextModal('🪟 窗外・' + HUB_ATMOS[k].name, [L[Math.floor(Math.random() * L.length)]]); }
function openHubBedModal() { const i = HUB_SAVE.ch3Clear ? 3 : HUB_SAVE.ch2Clear ? 2 : HUB_SAVE.ch1Clear ? 1 : 0; hubTextModal('🛏 床邊', HUB_BED_TEXT[i]); }
function rebuildHubShelf() {                                      // 衣櫃頂端：已收集的造型變成小人偶擺成一排
  if (!hubShelf) return;
  for (let i = hubShelf.children.length - 1; i >= 1; i--) hubShelf.remove(hubShelf.children[i]);
  const owned = getAllHubOutfits().filter(o => o.id === 'default' || HUB_SAVE.skins.includes(o.id)), n = owned.length;
  owned.forEach((o, i) => {
    const g = new THREE.Group(), z = n > 1 ? -0.75 + 1.5 * i / (n - 1) : 0; g.position.set(0, 0.04, z); g.rotation.y = -Math.PI / 2;
    const M = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.2, 10), M(o.coat)); body.position.y = 0.12; g.add(body);
    const sc = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.015, 6, 12), M(o.scarf)); sc.rotation.x = Math.PI / 2; sc.position.y = 0.22; g.add(sc);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), M(0xf0c296)); hd.position.y = 0.29; g.add(hd);
    const hr = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0xe6eaf5)); hr.position.y = 0.3; g.add(hr);
    const bl = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.2, 0.015), new THREE.MeshStandardMaterial({ color: o.blade, emissive: o.blade, emissiveIntensity: 0.6 })); bl.position.set(0.08, 0.16, 0); g.add(bl);
    if (o.id === HUB_SAVE.currentSkin) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.01, 6, 20), new THREE.MeshBasicMaterial({ color: 0xffd24a })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.01; g.add(ring); }
    hubShelf.add(g);
  });
}


// ===================================================================
// 建模細節：窗簾、牆腳踢腳板與天花線板
// ===================================================================
function hubCurtains(win, w, h, mat) {
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * (w / 2 + 0.12), 0, 0.14); win.add(g);
    for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, h + 0.25, 10), mat); c.position.set(s * (i * 0.07 - 0.1), -0.05, (i % 2) * 0.03); c.castShadow = true; g.add(c); }
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 6, 16), new THREE.MeshStandardMaterial({ color: 0xc9a35a, metalness: 0.5, roughness: 0.4 })); tie.position.set(0, -0.2, 0.02); g.add(tie); }
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, w + 0.7, 10), new THREE.MeshStandardMaterial({ color: 0xc98c2c, metalness: 0.7, roughness: 0.35 })); rod.rotation.z = Math.PI / 2; rod.position.set(0, h / 2 + 0.12, 0.16); win.add(rod);
}
function hubAddTrim(wallMat, trimMat) {
  const add = (grp, floorY) => {
    for (const m of grp.children.slice()) {
      if (!m.isMesh || m.material !== wallMat || !m.visible || !m.geometry || !m.geometry.parameters) continue;
      const P = m.geometry.parameters, w = P.width, h = P.height, d = P.depth; if (!(h > 2.5)) continue;
      if (Math.abs(m.position.y - h / 2 - floorY) > 0.12) continue;
      const thinX = w < d, bw = thinX ? w + 0.05 : w, bd = thinX ? d : d + 0.05;
      const base = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.16, bd), trimMat); base.position.set(m.position.x, floorY + 0.08, m.position.z); base.receiveShadow = true; grp.add(base);
      const crown = new THREE.Mesh(new THREE.BoxGeometry(thinX ? w + 0.07 : w, 0.1, thinX ? d : d + 0.07), trimMat); crown.position.set(m.position.x, Math.min(m.position.y + h / 2, floorY + 4.3) - 0.06, m.position.z); grp.add(crown);
    }
  };
  if (hubFloor1Group) add(hubFloor1Group, 0); if (hubFloor2Group) add(hubFloor2Group, 4.8);
}

// ===================================================================
// 主角強化：卡通渲染＋描邊、輪廓光、眨眼與表情、頭髮與飄帶彈簧物理、跳躍／前傾／待機小動作
// ===================================================================
const HUB_RIM = { uRim: { value: null }, uRimK: { value: 0.55 }, uDark: { value: 0 } };
let hubToonGrad = null, hubOutlineMat = null;
const hubChar = { lx: null, lz: null, spd: 0, acc: 0, jumpY: 0, jumpV: 0, idle: 0, blink: 2.5, blinkT: 0, wave: 0, expr: 'neutral', lastAct: null, springs: {} };
function hubToonMat(m) {
  if (!hubToonGrad) { const c = document.createElement('canvas'); c.width = 4; c.height = 1; const g = c.getContext('2d'); ['#6e6e6e', '#a8a8a8', '#dcdcdc', '#ffffff'].forEach((col, i) => { g.fillStyle = col; g.fillRect(i, 0, 1, 1); });
    hubToonGrad = new THREE.CanvasTexture(c); hubToonGrad.minFilter = hubToonGrad.magFilter = THREE.NearestFilter; hubToonGrad.generateMipmaps = false; HUB_RIM.uRim.value = new THREE.Color(0xffe2b0); }
  const t = new THREE.MeshToonMaterial({ color: m.color ? m.color.clone() : new THREE.Color(0xffffff), gradientMap: hubToonGrad, map: m.map || null, transparent: !!m.transparent, opacity: m.opacity === undefined ? 1 : m.opacity, side: m.side === undefined ? THREE.FrontSide : m.side });
  if (m.emissive) { t.emissive = m.emissive.clone(); t.emissiveIntensity = m.emissiveIntensity === undefined ? 1 : m.emissiveIntensity; }
  t.onBeforeCompile = sh => { sh.uniforms.uRim = HUB_RIM.uRim; sh.uniforms.uRimK = HUB_RIM.uRimK; sh.uniforms.uDark = HUB_RIM.uDark;
    sh.fragmentShader = 'uniform vec3 uRim;\nuniform float uRimK;\nuniform float uDark;\n' + sh.fragmentShader.replace('#include <dithering_fragment>',
      '#include <dithering_fragment>\n  float hubRim = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);\n  gl_FragColor.rgb = gl_FragColor.rgb * (1.0 - uDark) + uRim * hubRim * uRimK;'); };
  return t;
}
function hubToonize(root) {                                        // 把角色身上的一般材質換成卡通材質（同一個材質只換一次）
  if (!root) return; const map = new Map();
  root.traverse(o => { if (!o.isMesh || (o.userData && o.userData.isOutline)) return; const m = o.material; if (!m || m.isMeshToonMaterial || m.isMeshBasicMaterial || m.type === 'MeshBasicMaterial') return;
    let t = map.get(m); if (!t) { t = hubToonMat(m); map.set(m, t);
      if (m === hubMatCoat) hubMatCoat = t; if (m === hubMatCoatDark) hubMatCoatDark = t; if (m === hubMatScarf) hubMatScarf = t; if (m === hubMatBlade) hubMatBlade = t; }
    o.material = t; });
}
function hubOutline(root) {                                        // 反向外殼描邊（動畫風黑色外框）
  if (!root) return; if (!hubOutlineMat) hubOutlineMat = new THREE.MeshBasicMaterial({ color: 0x1a1428, side: THREE.BackSide });
  const list = []; root.traverse(o => { if (o.isMesh && !(o.userData && (o.userData.isOutline || o.userData.noOutline || o.userData.hasOutline)) && o.material && !o.material.transparent) list.push(o); });
  for (const o of list) { const g = o.geometry; if (!g) continue; if (g.computeBoundingSphere) g.computeBoundingSphere(); const r = (g.boundingSphere && g.boundingSphere.radius) || 0.1; if (r < 0.025) continue;
    const gt = g.type || ''; if (gt === 'CircleGeometry' || gt === 'RingGeometry' || gt === 'PlaneGeometry') continue;
    const ol = new THREE.Mesh(g, hubOutlineMat); ol.scale.setScalar(Math.min(1.25, 1 + 0.014 / r)); ol.userData.isOutline = true; ol.castShadow = false; o.add(ol); o.userData.hasOutline = true; }
}
function hubSpring(key, target, dt, k = 60, d = 9) {               // 角度彈簧：飄帶、披風、頭髮的慣性擺動
  const S = hubChar.springs[key] || (hubChar.springs[key] = { x: target, v: 0 });
  S.v += (-(S.x - target) * k - S.v * d) * dt; S.x += S.v * dt; return S.x;
}
function hubSetExpr(e) {
  const F = hubPlayerParts.face; if (!F || hubChar.expr === e) return; hubChar.expr = e;
  F.mouth.neutral.visible = e === 'neutral'; F.mouth.happy.visible = e === 'happy' || e === 'soft'; F.mouth.o.visible = e === 'surprised';
  for (const b of F.brows) { const s = b.userData.s; b.rotation.z = e === 'happy' ? -s * 0.08 : e === 'surprised' ? -s * 0.15 : e === 'soft' ? -s * 0.2 : s * 0.14; b.position.y = e === 'surprised' ? 0.125 : 0.105; }
}
function hubCharTick(dt, elapsed, moving) {
  const P = hubPlayerParts; if (!P.body || !hubPlayer) return;
  // 速度與加速度
  const x = hubPlayer.position.x, z = hubPlayer.position.z;
  if (hubChar.lx === null) { hubChar.lx = x; hubChar.lz = z; }
  const sp = Math.hypot(x - hubChar.lx, z - hubChar.lz) / Math.max(dt, 1e-3); hubChar.lx = x; hubChar.lz = z;
  const acc = (sp - hubChar.spd) / Math.max(dt, 1e-3); hubChar.spd += (sp - hubChar.spd) * Math.min(1, dt * 10);
  const run = Math.min(1, hubChar.spd / 4);
  // 跳躍
  if (hubChar.jumpV !== 0 || hubChar.jumpY > 0) { hubChar.jumpV -= 13 * dt; hubChar.jumpY += hubChar.jumpV * dt; if (hubChar.jumpY <= 0) { hubChar.jumpY = 0; hubChar.jumpV = 0; } }
  const air = hubChar.jumpY > 0.001;
  // 前傾、上下
  P.body.position.y = hubChar.jumpY; P.body.rotation.x = hubSpring('lean', run * 0.16 + (air ? -0.05 : 0), dt, 40, 10);
  // 飄帶、披風、頭髮：彈簧（跑得越快甩得越高，停下時會晃一下）
  const kick = Math.max(-1, Math.min(1, -acc * 0.02));
  if (P.scarfTail) P.scarfTail.rotation.x = hubSpring('scarf', 0.25 + run * 0.75 + (air ? 0.4 : 0) + Math.sin(elapsed * 3.1) * 0.05, dt, 30, 4) + kick * 0.15;
  if (P.bandTail) P.bandTail.rotation.x = hubSpring('band', 0.4 + run * 0.8 + (air ? 0.5 : 0) + Math.sin(elapsed * 3.7) * 0.06, dt, 34, 4);
  if (P.cape) P.cape.rotation.x = hubSpring('cape', 0.18 + run * 0.4 + (air ? 0.3 : 0) + Math.sin(elapsed * 2.4) * 0.03, dt, 26, 5);
  if (P.hair) { P.hair.rotation.x = hubSpring('hairx', -run * 0.06 + (air ? -0.06 : 0) + kick * 0.04, dt, 70, 7); P.hair.rotation.z = Math.sin(elapsed * 1.7) * 0.015; }
  // 待機：偶爾東張西望、伸懶腰
  hubChar.idle = moving || air ? 0 : hubChar.idle + dt;
  if (P.head) { const cyc = hubChar.idle % 14, look = hubChar.idle > 4 && cyc > 4 && cyc < 7.5 ? Math.sin((cyc - 4) / 3.5 * Math.PI * 2) * 0.55 : 0; P.head.rotation.y = hubSpring('look', look, dt, 20, 7); }
  const cyc2 = hubChar.idle % 14, str = hubChar.idle > 8 && cyc2 > 9 && cyc2 < 11 ? Math.sin((cyc2 - 9) / 2 * Math.PI) : 0;
  if (str > 0 && P.armL) { P.armL.rotation.x = -2.9 * str; P.armR.rotation.x = -2.9 * str; P.armL.rotation.z = -0.3 * str; P.armR.rotation.z = 0.3 * str; }
  else if (P.armL) { P.armL.rotation.z *= 0.85; P.armR.rotation.z *= 0.85; }
  if (air && P.armL) { P.armL.rotation.x = -0.6; P.armR.rotation.x = -0.6; P.legL.rotation.x = 0.35; P.legR.rotation.x = -0.25; }
  // 互動時舉手
  if (hubChar.wave > 0) { hubChar.wave -= dt; const w = Math.sin(Math.min(1, hubChar.wave / 0.7) * Math.PI); if (P.armR) { P.armR.rotation.x = -2.5 * w; P.armR.rotation.z = 0.35 * w + Math.sin(elapsed * 14) * 0.2 * w; } }
  // 表情：依正在做的事
  let e = 'neutral'; const act = hubChar.lastAct;
  if (air) e = 'surprised';
  else if (hubModalOpen && act) e = (act === openHubWindowModal || act === openHubBedModal) ? 'soft' : 'happy';
  else if (hubChar.wave > 0) e = 'happy';
  hubSetExpr(e);
  // 眨眼
  const F = P.face; if (F) { hubChar.blink -= dt; if (hubChar.blink <= 0) { hubChar.blinkT = 0.14; hubChar.blink = 2.2 + Math.random() * 3.2; }
    let ey = e === 'soft' ? 0.55 : e === 'surprised' ? 1.15 : 1; if (hubChar.blinkT > 0) { hubChar.blinkT -= dt; ey *= 0.12; }
    for (const g of F.eyes) g.scale.y += (ey - g.scale.y) * Math.min(1, dt * 30); }
  // 閃電：角色瞬間變剪影＋強烈輪廓光
  const fl = typeof hubFlash !== 'undefined' && hubAtmos === 'storm' && (hubFlash > 0.25 || (hubFlash > 0.08 && hubFlash < 0.14));
  HUB_RIM.uDark.value = fl ? 0.85 : 0; HUB_RIM.uRimK.value = fl ? 1.6 : (hubAtmos === 'night' || hubAtmos === 'storm' ? 0.7 : 0.5);
}
function hubTryJump() { if (hubFirstPerson || hubModalOpen || hubChar.jumpY > 0) return; hubChar.jumpV = 4.4; }

const _hubRebuildOutfit0 = rebuildHubPlayerOutfit;
rebuildHubPlayerOutfit = function (skinId) { _hubRebuildOutfit0(skinId); hubToonize(hubPlayerParts.headOutfit); hubToonize(hubPlayerParts.torsoOutfit); hubOutline(hubPlayerParts.headOutfit); hubOutline(hubPlayerParts.torsoOutfit); };


// =====================================================================
// 擴充：S 評價專屬造型、臥室收藏櫃、存檔日記
// =====================================================================
HUB_GACHA_POOL.push(
  { id: 'skin_rw_cube', type: 'skin', reward: true, rarity: 'S評價', rarityColor: '#c58aff', name: '魔方解構者',
    desc: '魔方決戰 S 評價獎勵：紫晶切面大衣＋霓虹青圍巾＋紫電刃', coat: 0x4a2a8a, coatDark: 0x2a1458, scarf: 0x46e8ff, blade: 0xc58aff, accent: 0x9fe8ff,
    pal2d: { id: 'skin_rw_cube', ct: '#4a2a8a', cs: '#2a1458', ch: '#7a4ad0', sc: '#46e8ff', sch: '#a8f6ff', blade: '#d9a6ff' } },
  { id: 'skin_rw_doc', type: 'skin', reward: true, rarity: 'S評價', rarityColor: '#46ff9a', name: '白衣叛逆者',
    desc: '博士決戰 S 評價獎勵：反穿的實驗白袍＋毒綠圍巾＋注射綠刃', coat: 0xe8ece8, coatDark: 0x9aa49a, scarf: 0x2ad87a, blade: 0x46ff9a, accent: 0xff4a6a,
    pal2d: { id: 'skin_rw_doc', ct: '#e8ece8', cs: '#9aa49a', ch: '#ffffff', sc: '#2ad87a', sch: '#8affc0', blade: '#9fffc8' } },
  { id: 'skin_rw_father', type: 'skin', reward: true, rarity: 'S評價', rarityColor: '#ffd24a', name: '天穹之劍',
    desc: '父親決戰 S 評價獎勵：夜空藍戰袍＋父親的赤紅圍巾＋鎏金鳳刃', coat: 0x1a2a5a, coatDark: 0x0c1636, scarf: 0xd02a2a, blade: 0xffd24a, accent: 0xffe9a8,
    pal2d: { id: 'skin_rw_father', ct: '#1a2a5a', cs: '#0c1636', ch: '#34508f', sc: '#d02a2a', sch: '#ff6a5a', blade: '#ffe36a' } }
);
const HUB_TROPHY = [
  { id: 'cube', need: 'ch1Clear', name: '魔方碎片', icon: '🟪', text: '列車盡頭那顆紫色魔方的碎片，摸起來還在微微發燙。擊碎它之後，列車衝出了黑洞——那是這場實驗的第一道門。' },
  { id: 'doc', need: 'ch2Clear', name: '博士的注射器', icon: '💉', text: '玻璃管裡的綠色藥劑還在晃動。實驗室的主宰最後跪倒在地，而真正等著你的，在更深的地方。' },
  { id: 'father', need: 'ch3Clear', name: '父親的羽毛', icon: '🪶', text: '從火鳳凰身上落下的金色羽毛，到現在還帶著溫度。父親把最後的力量，交到了你的手上。' }
];
let hubTrophyGroup = null, hubTrophyItems = [];
function hubTrophyBuild() {
  const Y2 = 4.8, g = new THREE.Group(); g.position.set(-6.6, Y2, -5.47); hubFloor2Group.add(g); hubTrophyGroup = g;
  const wood = new THREE.MeshStandardMaterial({ color: 0x5a3820, roughness: 0.6 }), M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5 }, o || {}));
  const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; (p || g).add(b); return b; };
  box(1.0, 0.1, 0.5, wood, 0, 0.05, 0); box(1.0, 0.08, 0.5, wood, 0, 1.72, 0);                                     // 底座、頂板
  box(0.06, 1.7, 0.5, wood, -0.47, 0.88, 0); box(0.06, 1.7, 0.5, wood, 0.47, 0.88, 0); box(1.0, 1.7, 0.04, wood, 0, 0.88, -0.23);
  const glass = new THREE.MeshStandardMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.2 });
  box(0.88, 1.6, 0.02, glass, 0, 0.9, 0.24);
  for (const y of [0.62, 1.18]) box(0.88, 0.03, 0.44, glass, 0, y, 0);                                              // 玻璃層板
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.02, 0.02), new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffe0a0, emissiveIntensity: 1.2 })); strip.position.set(0, 1.66, 0.18); g.add(strip);
  const lt = new THREE.PointLight(0xffe0b0, 0.5, 2.2, 2); lt.position.set(0, 1.4, 0.3); g.add(lt);
  hubTrophyItems = [];
  // 魔方碎片（下層）
  { const it = new THREE.Group(); it.position.set(0, 0.32, 0); g.add(it);
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), M(0xa24bff, { emissive: 0x6a2cc8, emissiveIntensity: 0.9, metalness: 0.3 })); c.rotation.set(0.6, 0.4, 0.3); it.add(c);
    for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.TetrahedronGeometry(0.05), M(0xc58aff, { emissive: 0x8a4ae0, emissiveIntensity: 0.7 })); s.position.set(-0.14 + i * 0.14, -0.1, 0.06 * (i % 2)); it.add(s); }
    hubAnimatedObjects.push({ type: 'spinY', mesh: it, speed: 0.6 }); hubTrophyItems.push({ id: 'cube', g: it }); }
  // 注射器（中層）
  { const it = new THREE.Group(); it.position.set(0, 0.86, 0); it.rotation.z = 0.5; g.add(it);
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xdff8ff, transparent: true, opacity: 0.45 })); it.add(tb);
    const lq = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.14, 12), M(0x46ff9a, { emissive: 0x2ad87a, emissiveIntensity: 1 })); lq.position.y = -0.03; it.add(lq);
    const nd = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.1, 6), M(0xd0d8e0, { metalness: 0.9 })); nd.position.y = -0.16; it.add(nd);
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 8), M(0x8a9aa0)); pl.position.y = 0.15; it.add(pl);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.012, 12), M(0x8a9aa0)); cap.position.y = 0.2; it.add(cap);
    hubTrophyItems.push({ id: 'doc', g: it }); }
  // 父親的羽毛（上層）
  { const it = new THREE.Group(); it.position.set(0, 1.42, 0); g.add(it);
    const vane = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), M(0xffd24a, { emissive: 0xff9a1f, emissiveIntensity: 1.1 })); vane.scale.set(0.5, 2.4, 0.12); vane.position.y = 0.04; it.add(vane);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), M(0xfff0b0, { emissive: 0xffe08a, emissiveIntensity: 1.2 })); tip.scale.set(0.5, 1.6, 0.12); tip.position.y = 0.14; it.add(tip);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.26, 6), M(0xfff6dc)); stem.position.y = 0.0; it.add(stem);
    it.rotation.z = -0.25; hubAnimatedObjects.push({ type: 'spinY', mesh: it, speed: 0.8 }); hubTrophyItems.push({ id: 'father', g: it }); }
  // 評等小牌
  for (const [i, y] of [[0, 0.13], [1, 0.67], [2, 1.23]]) { const pl = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.01), M(0x6a5a4a)); pl.position.set(0, y, 0.2); g.add(pl); hubTrophyItems[i].plate = pl; }
  hubInteractables.push({ x: -6.55, y: Y2, z: -4.55, radius: 1.05, label: '按 E 查看【收藏櫃】（BOSS 戰紀念品）', action: openHubTrophyModal });
  // 存檔日記：床頭櫃上
  { const d = new THREE.Group(); d.position.set(-6.5, Y2 + 0.69, -0.48); d.rotation.y = 0.3; hubFloor2Group.add(d);
    const cv = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.2), M(0x7a2a2a)); d.add(cv);
    const pg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.18), M(0xf2e6c8)); pg.position.y = 0.01; pg.position.x = 0.01; d.add(pg);
    const bm = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.005, 0.12), M(0xffd24a)); bm.position.set(0.06, 0.03, 0.06); d.add(bm); }
  hubInteractables.push({ x: -5.95, y: Y2, z: -0.95, radius: 0.85, label: '按 E 翻開【日記】（存檔／讀取／重新開始）', action: openHubSaveModal });
}
function hubTrophyRefresh() {
  if (!hubTrophyItems.length) return;
  const gr = (typeof META !== 'undefined' && META.grades) || {}, col = { S: 0xffd24a, A: 0xcfe8ff, B: 0xc8905a, C: 0x6a5a4a };
  for (const it of hubTrophyItems) { const T = HUB_TROPHY.find(x => x.id === it.id), own = !!HUB_SAVE[T.need] || !!gr[it.id]; it.g.visible = own;
    if (it.plate) it.plate.material.color.setHex(gr[it.id] ? col[gr[it.id].g] : 0x3a3028); }
}
function openHubTrophyModal() {
  const gr = (typeof META !== 'undefined' && META.grades) || {};
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const lines = HUB_TROPHY.map(T => {
    const own = !!HUB_SAVE[T.need] || !!gr[T.id], g = gr[T.id];
    if (!own) return `<span style="color:#8a7a6a">${T.icon} ？？？ —— 尚未取得</span>`;
    return `${T.icon} <b style="color:#ffd27a">${T.name}</b><br><span style="font-size:14px">${T.text}</span>` + (g ? `<br><span style="font-size:13px;color:#b8e0ff">最佳評價 <b style="color:${{ S: '#ffd24a', A: '#9fe8ff', B: '#9fffb0', C: '#c8b8d8' }[g.g]}">${g.g}</b>・時間 ${fmt(g.time)}・受傷 ${g.hits} 次・最高連擊 ${g.combo}</span>` : '');
  });
  lines.push('<span style="font-size:13px;color:#c8a888">每場 BOSS 戰拿到 S 評價，可以解鎖一套專屬造型。</span>');
  hubTextModal('🏆 收藏櫃', lines);
}
let hubResetArm = 0;
function openHubSaveModal() {
  hubModalOpen = true; if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (_) {} }
  const I = typeof saveInfo === 'function' ? saveInfo() : { has: false };
  const box = document.getElementById('hub-modal-content');
  box.innerHTML = `<h2 class="hub-modal-title">📔 日記</h2>
    <p style="color:#ffebd0;font-size:16px;line-height:1.8;margin:6px 0;">${I.has ? `上次存檔：${I.when}<br>進度：${I.ch}・代幣 ${I.tokens}・造型 ${I.skins} 套・難度 ${I.diff}` : '還沒有存檔。'}</p>
    <p style="color:#c8a888;font-size:13px;margin:6px 0;">回到臥室、通關、打出評價時都會自動存檔；下次打開遊戲會自動讀取。</p>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:12px;flex-wrap:wrap">
      <button class="hub-btn" onclick="if(typeof saveGame==='function')saveGame();openHubSaveModal()">💾 立即存檔</button>
      <button class="hub-btn" style="background:#7a2030" onclick="hubResetClick()">${hubResetArm ? '⚠ 再按一次：確定清除全部進度' : '🗑 重新開始（清除存檔）'}</button>
      <button class="hub-btn" onclick="hubResetArm=0;closeHubModal()">闔上日記</button></div>`;
  document.getElementById('hub-modal').style.display = 'flex';
}
function hubResetClick() { if (!hubResetArm) { hubResetArm = 1; openHubSaveModal(); return; } hubResetArm = 0; if (typeof saveReset === 'function') saveReset(); }
{
  const _initHub3DP = initHub3D;
  initHub3D = function () { _initHub3DP(); try { hubTrophyBuild(); } catch (e) { console.warn(e); } };
  const _showHub3DP = showHub3D;
  showHub3D = function () { _showHub3DP(); hubTrophyRefresh(); };
}


// =====================================================================
// 擴充二：回憶之門（BOSS 重返挑戰）、成就獎狀牆、章節之間的故事物品、柴犬「麻糬」、成就通知
// =====================================================================
const HUB_STORY = [
  { id: 'letter', need: 'ch1Clear', title: '✉ 母親的信', lines: [
    '孩子：',
    '你出門的那天晚上，我其實醒著。你把藥放在床頭，把水杯倒滿，還替我把被子拉好——動作輕得像你小時候偷吃糖。',
    '我不知道你要去哪裡，也不想問。你爸爸走的那天，也是這樣一句話都沒說。',
    '只是答應我一件事：不管看見什麼，都要回家吃飯。',
    '——媽媽' ] },
  { id: 'photo', need: 'ch2Clear', title: '🖼 父親的舊照片', lines: [
    '褪色的照片裡，年輕的父親抱著還在襁褓中的你，笑得有點傻。他身後掛著那把白色長刃。',
    '照片背面，是父親歪歪扭扭的字：',
    '「等戰爭結束，就教你用劍。教你怎麼保護想保護的人，而不是怎麼傷害別人。」',
    '字跡的最後一筆，被什麼東西暈開了。' ] },
  { id: 'notes', need: 'ch3Clear', title: '📓 博士的研究筆記（殘頁）', lines: [
    '……第 117 次實驗失敗。實驗體 F-01 仍保有自我意識，拒絕服從指令。',
    '……鳳凰因子並非外來移植，而是沿著血緣延續。F-01 的孩子，很可能也是適格者。',
    '……列車計畫照常進行。邀請函已全數寄出。',
    '（最後一頁被撕掉了，只剩下半個字：「母」。）' ] },
];
let hubStoryObjs = {}, hubAchBoard = null, hubAchTex = null, hubDoor = null, hubShiba = null;

function hubPlus2Build() {
  const Y2 = 4.8, Y1 = 0.0, YB = -5.0;
  const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
  const mesh = (geo, m, x, y, z, p) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; p.add(o); return o; };
  // ---------- 故事物品 ----------
  { const g = new THREE.Group(); g.position.set(-3.25, Y2 + 0.8, -4.55); g.rotation.y = -0.4; hubFloor2Group.add(g);        // 書桌上的信
    mesh(new THREE.BoxGeometry(0.3, 0.01, 0.2), M(0xf2e6c8), 0, 0, 0, g); mesh(new THREE.BoxGeometry(0.05, 0.012, 0.05), M(0xc0303a), 0.08, 0.006, 0.03, g); hubStoryObjs.letter = g; }
  { const g = new THREE.Group(); g.position.set(-6.3, Y1 + 0.92, 0.3); g.rotation.y = 0.25; hubFloor1Group.add(g);           // 父母房梳妝台上的相框
    mesh(new THREE.BoxGeometry(0.26, 0.32, 0.03), M(0x6a4428), 0, 0.16, 0, g); mesh(new THREE.BoxGeometry(0.2, 0.25, 0.01), M(0xd8c8a0), 0, 0.16, 0.02, g);
    mesh(new THREE.SphereGeometry(0.03, 8, 6), M(0x2c3f8f), -0.03, 0.18, 0.026, g); mesh(new THREE.SphereGeometry(0.02, 8, 6), M(0xf0c296), 0.03, 0.17, 0.026, g);
    const leg = mesh(new THREE.BoxGeometry(0.02, 0.2, 0.02), M(0x6a4428), 0, 0.1, -0.06, g); leg.rotation.x = 0.4; hubStoryObjs.photo = g; }
  { const g = new THREE.Group(); g.position.set(-7.55, YB + 1.14, 2.25); g.rotation.y = 0.5; hubBasementGroup.add(g);       // 地下室長桌上的筆記
    mesh(new THREE.BoxGeometry(0.26, 0.03, 0.34), M(0x2a3a2a), 0, 0, 0, g); mesh(new THREE.BoxGeometry(0.24, 0.02, 0.32), M(0xe8e0c8), 0.01, 0.02, 0, g);
    for (let i = 0; i < 3; i++) mesh(new THREE.BoxGeometry(0.18, 0.003, 0.24), M(0xd8d0b8), 0.04 + i * 0.03, 0.035 + i * 0.004, 0.02 * i, g); hubStoryObjs.notes = g; }
  const story = [['letter', -3.0, Y2, -3.55], ['photo', -6.3, Y1, 1.15], ['notes', -6.75, YB, 2.25]];
  for (const [id, x, y, z] of story) { const S = HUB_STORY.find(s => s.id === id); const it = { x, y, z, radius: 0.75, label: '按 E 查看【' + S.title.slice(2) + '】', action: () => hubTextModal(S.title, S.lines), story: id }; hubInteractables.unshift(it); hubStoryObjs[id + '_it'] = it; }
  // ---------- 成就獎狀牆（臥室東牆） ----------
  { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 220; hubAchTex = new THREE.CanvasTexture(cv); hubAchTex.userData = { cv };
    const g = new THREE.Group(); g.position.set(-0.5, Y2 + 2.0, -3.6); g.rotation.y = -Math.PI / 2; hubFloor2Group.add(g);
    mesh(new THREE.BoxGeometry(1.5, 1.05, 0.05), M(0x6a4428), 0, 0, 0, g);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.94), new THREE.MeshStandardMaterial({ map: hubAchTex, roughness: 0.8 })); face.position.z = 0.03; g.add(face); hubAchBoard = g;
    hubInteractables.push({ x: -1.25, y: Y2, z: -3.6, radius: 1.0, label: '按 E 查看【成就獎狀牆】', action: openHubAchModal }); }
  // ---------- 回憶之門（地下室西牆） ----------
  { const g = new THREE.Group(); g.position.set(-8.72, YB, -3.8); g.rotation.y = Math.PI / 2; hubBasementGroup.add(g);
    const stone = M(0x4a4658, { roughness: 0.9 });
    mesh(new THREE.BoxGeometry(0.35, 2.6, 0.35), stone, -0.85, 1.3, 0, g); mesh(new THREE.BoxGeometry(0.35, 2.6, 0.35), stone, 0.85, 1.3, 0, g); mesh(new THREE.BoxGeometry(2.1, 0.35, 0.4), stone, 0, 2.7, 0, g);
    for (let i = 0; i < 7; i++) { const a = Math.PI * i / 6; mesh(new THREE.BoxGeometry(0.16, 0.16, 0.42), M(0x6a6080), Math.cos(a) * 0.95, 2.7 + Math.sin(a) * 0.25, 0, g); }
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'); const gr = c.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.25, '#c8a8ff'); gr.addColorStop(.6, '#5a3ac8'); gr.addColorStop(1, '#120830'); c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let k = 0; k < 4; k++) { c.beginPath(); for (let a = 0; a < 9; a += .1) { const r = a * 6.5; c.lineTo(64 + Math.cos(a + k * 1.57) * r, 64 + Math.sin(a + k * 1.57) * r); } c.stroke(); }
    const swirl = new THREE.Mesh(new THREE.CircleGeometry(0.72, 40), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, opacity: 0.92 })); swirl.position.set(0, 1.25, 0.05); g.add(swirl);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.05, 8, 40), new THREE.MeshStandardMaterial({ color: 0xc58aff, emissive: 0x8a4ae0, emissiveIntensity: 1.4 })); ring.position.set(0, 1.25, 0.06); g.add(ring);
    const lt = new THREE.PointLight(0xa070ff, 1.0, 5, 2); lt.position.set(0, 1.4, 0.8); g.add(lt);
    hubDoor = { swirl, ring, lt };
    hubInteractables.push({ x: -7.9, y: YB, z: -3.8, radius: 1.3, label: '按 E 進入【回憶之門】（重新挑戰 BOSS）', action: openHubRushModal }); }
  // ---------- 柴犬「麻糬」 ----------
  hubShiba = hubShibaBuild();
  hubScene.add(hubShiba.g);
}

// ---------- 柴犬 ----------
function hubShibaBuild() {
  const OR = 0xe88a3a, CR = 0xfbe8cc, M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.75 }, o || {}));
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); g.scale.setScalar(0.62);
  const sp = (r, c, x, y, z, sx, sy, sz, p) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), M(c)); m.position.set(x, y, z); m.scale.set(sx || 1, sy || 1, sz || 1); m.castShadow = true; (p || body).add(m); return m; };
  sp(0.3, OR, 0, 0.42, 0, 1, 0.85, 1.35);                    // 身體
  sp(0.24, CR, 0, 0.36, 0.08, 0.9, 0.75, 1.15);              // 肚子
  const head = new THREE.Group(); head.position.set(0, 0.78, 0.36); body.add(head);
  sp(0.26, OR, 0, 0, 0, 1.08, 0.95, 1, head);                // 頭
  sp(0.16, CR, 0, -0.07, 0.15, 1.15, 0.8, 0.9, head);         // 白色口鼻
  sp(0.12, CR, -0.12, -0.04, 0.12, 1, 0.8, 0.8, head); sp(0.12, CR, 0.12, -0.04, 0.12, 1, 0.8, 0.8, head);   // 白色臉頰
  sp(0.04, 0x1a1210, 0, -0.02, 0.29, 1.2, 0.9, 1, head);      // 鼻子
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = sp(0.042, 0x1a1210, sx * 0.1, 0.05, 0.22, 1, 1.15, 0.6, head); eyes.push(e);
    sp(0.013, 0xffffff, sx * 0.1 + 0.012, 0.068, 0.245, 1, 1, 1, head);
    sp(0.028, CR, sx * 0.09, 0.13, 0.2, 1.3, 0.8, 0.6, head);    // 麻呂眉
    const bl = sp(0.04, 0xff9aa8, sx * 0.16, -0.06, 0.17, 1.2, 0.6, 0.5, head); bl.material.transparent = true; bl.material.opacity = 0.7;   // 腮紅
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.17, 4), M(OR)); ear.position.set(sx * 0.15, 0.22, -0.02); ear.rotation.set(-0.15, Math.PI / 4, sx * -0.3); head.add(ear);
    const ein = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.11, 4), M(CR)); ein.position.set(sx * 0.15, 0.21, 0.01); ein.rotation.copy(ear.rotation); head.add(ein);
  }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 12, Math.PI), M(0x3a2018)); mouth.position.set(0, -0.11, 0.27); mouth.rotation.z = Math.PI; head.add(mouth);
  const tongue = sp(0.025, 0xff7a8a, 0, -0.14, 0.26, 1, 0.6, 0.5, head); tongue.visible = false;
  const legs = [];
  for (const [x, z] of [[-0.14, 0.24], [0.14, 0.24], [-0.14, -0.24], [0.14, -0.24]]) {
    const L = new THREE.Group(); L.position.set(x, 0.3, z); body.add(L);
    const up = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.22, 10), M(OR)); up.position.y = -0.11; L.add(up);
    const sock = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), M(CR)); sock.position.y = -0.24; sock.scale.set(1, 0.7, 1.2); L.add(sock); legs.push(L);
  }
  const tail = new THREE.Group(); tail.position.set(0, 0.62, -0.38); body.add(tail);
  const tm = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.055, 10, 18, Math.PI * 1.6), M(OR)); tm.rotation.set(0, Math.PI / 2, 0.6); tm.position.y = 0.08; tail.add(tm);
  const tt = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), M(CR)); tt.position.set(0, 0.2, 0.05); tail.add(tt);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 20), M(0xd02a3a)); collar.position.set(0, 0.62, 0.3); collar.rotation.x = Math.PI / 2 - 0.5; body.add(collar);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), M(0xffd24a, { metalness: 0.7, roughness: 0.3 })); bell.position.set(0, 0.5, 0.42); body.add(bell);
  // 愛心粒子
  const hearts = []; const hcv = document.createElement('canvas'); hcv.width = hcv.height = 64; const hc = hcv.getContext('2d'); hc.fillStyle = '#ff5a7a'; hc.beginPath(); hc.moveTo(32, 56); hc.bezierCurveTo(-8, 28, 14, 0, 32, 18); hc.bezierCurveTo(50, 0, 72, 28, 32, 56); hc.fill();
  const htex = new THREE.CanvasTexture(hcv);
  for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: htex, transparent: true, opacity: 0 })); s.scale.set(0.18, 0.18, 1); g.add(s); hearts.push({ s, t: 9 }); }
  const it = { x: 0, y: 0, z: 0, radius: 0.95, label: '按 E 摸摸【柴犬・麻糬】', action: hubShibaPet };
  hubInteractables.unshift(it);
  return { g, body, head, legs, tail, eyes, tongue, hearts, it, x: -3.0, z: 1.0, y: 4.8, face: 0, walk: 0, hop: 0, happy: 0, idle: 0, lastPY: null, sleep: 0 };
}
function hubShibaPet() {
  const D = hubShiba; if (!D) return; D.happy = 2.2; D.hop = 0.01; D.sleep = 0; D.idle = 0;
  for (let i = 0; i < D.hearts.length; i++) { const h = D.hearts[i]; h.t = -i * 0.12; h.x = (Math.random() - .5) * 0.5; }
  try { if (typeof sfx === 'function' && typeof AC !== 'undefined' && AC) sfx('pick'); } catch (e) {}
  if (typeof achPet === 'function') achPet();
}
let hubShibaLast = 0;
function hubPlus2Tick(now) {
  requestAnimationFrame(hubPlus2Tick);
  const dt = Math.min(0.05, Math.max(0, (now - (hubShibaLast || now)) / 1000)); hubShibaLast = now;
  if (!hubVisible || !hubPlayer) return;
  const T = now / 1000;
  if (hubDoor) { hubDoor.swirl.rotation.z -= dt * 1.2; hubDoor.ring.material.emissiveIntensity = 1.1 + 0.4 * Math.sin(T * 3); hubDoor.lt.intensity = 0.8 + 0.3 * Math.sin(T * 3); }
  const D = hubShiba; if (!D) return;
  const P = hubPlayer.position;
  if (D.lastPY === null || Math.abs(P.y - D.y) > 1.5) { D.x = P.x + 0.8; D.z = P.z + 0.6; D.y = P.y; }      // 換樓層：跟著出現
  D.lastPY = P.y;
  const dx = P.x - D.x, dz = P.z - D.z, dist = Math.hypot(dx, dz);
  const pm = hubKeys && (hubKeys.KeyW || hubKeys.KeyA || hubKeys.KeyS || hubKeys.KeyD || hubKeys.ArrowUp || hubKeys.ArrowDown || hubKeys.ArrowLeft || hubKeys.ArrowRight);
  D.idle = pm ? 0 : D.idle + dt; if (D.idle > 18 && dist < 2.5) D.sleep = Math.min(1, D.sleep + dt); else D.sleep = Math.max(0, D.sleep - dt * 3);
  let moving = false;
  if (dist > 1.05 && D.sleep < 0.5) { const sp = Math.min(4.2, 1.5 + dist * 1.6), step = Math.min(sp * dt, dist - 0.95); D.x += dx / dist * step; D.z += dz / dist * step; moving = true; }
  const want = Math.atan2(dx, dz); let df = want - D.face; while (df > Math.PI) df -= Math.PI * 2; while (df < -Math.PI) df += Math.PI * 2; D.face += df * Math.min(1, dt * 8);
  D.y += (P.y - D.y) * Math.min(1, dt * 10);
  D.walk += dt * (moving ? 14 : 0);
  if (D.hop > 0) { D.hop += dt; if (D.hop > 0.45) D.hop = 0; }
  const hopY = D.hop > 0 ? Math.sin(D.hop / 0.45 * Math.PI) * 0.35 : 0;
  D.g.position.set(D.x, D.y + hopY, D.z); D.g.rotation.y = D.face;
  D.legs.forEach((L, i) => { L.rotation.x = moving ? Math.sin(D.walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.7 : 0; L.visible = D.sleep < 0.6; });
  D.body.position.y = (moving ? Math.abs(Math.sin(D.walk)) * 0.04 : Math.sin(T * 2) * 0.012) - D.sleep * 0.26;
  D.body.rotation.z = D.sleep * 0.15;
  D.happy = Math.max(0, D.happy - dt);
  D.tail.rotation.z = Math.sin(T * (D.happy > 0 ? 26 : moving ? 14 : 6)) * (D.happy > 0 ? 0.6 : 0.3);
  D.head.rotation.z = !moving && D.sleep < 0.1 ? Math.sin(T * 0.8) * 0.18 : 0; D.head.rotation.x = D.sleep * 0.4;
  D.tongue.visible = D.happy > 0 || (moving && dist > 2);
  const blink = (T % 4) > 3.85 || D.sleep > 0.5; D.eyes.forEach(e => e.scale.y = blink ? 0.15 : 1.15);
  for (const h of D.hearts) { h.t += dt; const u = h.t / 1.1; if (u < 0 || u > 1) { h.s.material.opacity = 0; continue; } h.s.position.set(h.x || 0, 1.15 + u * 0.9, 0.2); h.s.material.opacity = 1 - u; }
  D.it.x = D.x; D.it.z = D.z; D.it.y = D.y; D.it.label = D.sleep > 0.5 ? '按 E 摸摸【柴犬・麻糬】（睡著了，呼嚕呼嚕）' : '按 E 摸摸【柴犬・麻糬】';
}

// ---------- 獎狀牆貼圖、回憶之門與成就清單 ----------
function hubAchPaint() {
  if (!hubAchTex) return; const cv = hubAchTex.userData.cv, c = cv.getContext('2d'), list = typeof ACH !== 'undefined' ? ACH : [], got = (typeof META !== 'undefined' && META.ach) || {};
  c.fillStyle = '#c8a070'; c.fillRect(0, 0, 320, 220); for (let i = 0; i < 300; i++) { c.fillStyle = i % 2 ? '#b89060' : '#d8b080'; c.fillRect(Math.random() * 320, Math.random() * 220, 2, 2); }
  c.fillStyle = '#3a2410'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.fillText('成就 ' + list.filter(a => got[a.id]).length + ' / ' + list.length, 160, 28);
  list.forEach((a, i) => { const x = 22 + (i % 5) * 60, y = 50 + Math.floor(i / 5) * 56; c.fillStyle = got[a.id] ? '#fff6dc' : '#8a7050'; c.fillRect(x, y, 48, 44); c.fillStyle = got[a.id] ? '#ffd24a' : '#6a5038'; c.fillRect(x, y, 48, 5);
    c.font = '22px sans-serif'; c.globalAlpha = got[a.id] ? 1 : 0.25; c.fillText(a.icon, x + 24, y + 33); c.globalAlpha = 1; });
  hubAchTex.needsUpdate = true;
}
function openHubAchModal() {
  const list = typeof ACH !== 'undefined' ? ACH : [], got = (typeof META !== 'undefined' && META.ach) || {};
  hubTextModal('🏅 成就獎狀牆（' + list.filter(a => got[a.id]).length + ' / ' + list.length + '）', list.map(a => got[a.id]
    ? `${a.icon} <b style="color:#ffd27a">${a.name}</b>　<span style="font-size:14px">${a.desc}</span>　<span style="font-size:12px;color:#9fe8ff">+${a.tok} 代幣</span>`
    : `<span style="color:#8a7a6a">🔒 ${a.name}　<span style="font-size:14px">${a.desc}</span></span>`));
}
function openHubRushModal() {
  hubModalOpen = true; if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (_) {} }
  const gr = (typeof META !== 'undefined' && META.grades) || {}, fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const rows = [['cube', 'ch1Clear', '🟪 魔方決戰', '第一章'], ['doc', 'ch2Clear', '💉 博士決戰', '第二章'], ['father', 'ch3Clear', '🪶 父親決戰', '第三章']].map(([id, need, name, ch]) => {
    const ok = !!HUB_SAVE[need], g = gr[id];
    return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border-bottom:1px solid #4a3a2a">
      <span style="color:${ok ? '#ffebd0' : '#8a7a6a'};font-size:16px">${name}<br><span style="font-size:12px;color:#b8a888">${ok ? (g ? '最佳 ' + g.g + '・' + fmt(g.time) : '尚無評價') : '通關' + ch + '後開放'}</span></span>
      ${ok ? `<button class="hub-btn" onclick="closeHubModal();rushStart('${id}')">挑戰</button>` : '<span style="color:#8a7a6a">🔒</span>'}</div>`; }).join('');
  document.getElementById('hub-modal-content').innerHTML = `<h2 class="hub-modal-title">🚪 回憶之門</h2><p style="color:#c8a888;font-size:13px">直接重打 BOSS，不用整章重玩。能力沿用目前存檔；評價與成就會照常記錄，但不會改變章節進度。</p>${rows}
    <div style="text-align:center;margin-top:12px"><button class="hub-btn" onclick="closeHubModal()">離開</button></div>`;
  document.getElementById('hub-modal').style.display = 'flex';
}
function hubAchToast(a) {
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;top:18px;right:18px;z-index:80;background:rgba(24,16,40,.95);border-left:4px solid #ffd24a;border-radius:8px;padding:10px 16px;color:#fff;font-family:sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.4);transform:translateX(120%);transition:transform .35s';
  d.innerHTML = `<div style="font-size:13px;color:#ffd24a">${a.icon} 成就解鎖：${a.name}</div><div style="font-size:12px;color:#cfc8ff">${a.desc}（+${a.tok} 代幣）</div>`;
  document.body.appendChild(d); requestAnimationFrame(() => d.style.transform = 'translateX(0)');
  setTimeout(() => { d.style.transform = 'translateX(120%)'; setTimeout(() => d.remove(), 400); }, 3200);
  try { hubAchPaint(); updateHubHUD(); } catch (e) {}
}
function hubPlus2Refresh() {
  for (const S of HUB_STORY) { const o = hubStoryObjs[S.id], it = hubStoryObjs[S.id + '_it'], on = !!HUB_SAVE[S.need]; if (o) o.visible = on; if (it) it.radius = on ? 0.75 : 0; }
  hubAchPaint();
}
{
  const _initHub3DQ = initHub3D;
  initHub3D = function () { _initHub3DQ(); try { hubPlus2Build(); requestAnimationFrame(hubPlus2Tick); } catch (e) { console.warn(e); } };
  const _showHub3DQ = showHub3D;
  showHub3D = function () { _showHub3DQ(); hubPlus2Refresh(); };
}

// =====================================================================
// 擴充三：回憶之門加入「IF 線・實驗體戰爭（無盡模式）」
// =====================================================================
{
  const _openRushP3 = openHubRushModal;
  openHubRushModal = function () {
    _openRushP3();
    const box = document.getElementById('hub-modal-content'); if (!box) return;
    const ok = true, I = (typeof META !== 'undefined' && META.ifw) || { best: 0, merit: 0 };
    const d = document.createElement('div');
    d.style.cssText = 'margin:8px 0 6px;padding:12px;border:1px solid #8a6a3a;border-radius:8px;background:rgba(60,40,20,.35)';
    d.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
      <span style="color:${ok ? '#ffd27a' : '#8a7a6a'};font-size:17px">🎖 IF 線・實驗體戰爭（無盡模式）<br>
      <span style="font-size:12px;color:#c8a888">${ok ? '如果，我早出生了幾年——和年輕的父親一起守住戰壕。不用看劇情，隨時都能玩。最佳 ' + I.best + ' 波・累計軍功 ' + I.merit : '通關第三章後開放'}</span></span>
      ${ok ? `<button class="hub-btn" onclick="closeHubModal();ifStart()">出發</button>` : '<span style="color:#8a7a6a">🔒</span>'}</div>`;
    const title = box.querySelector('.hub-modal-title'); if (title && title.nextSibling) box.insertBefore(d, title.nextSibling.nextSibling); else box.appendChild(d);
  };
}
