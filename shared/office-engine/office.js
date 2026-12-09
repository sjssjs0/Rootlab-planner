
// ---------- 기본 데이터 (status.json을 못 읽을 때 사용) ----------
const FALLBACK = {updated:'미수신',project:'상태 데이터 미수신',agents:[],pipeline:[],quests:[],log:[]};
const STATE_KO = {handoff:"인수인계 대기", limit:"사용량 제한(취침)", off:"퇴근", working:"작업 중", doing:"진행 중", waiting:"대기", idle:"쉬는 중", offline:"오프라인", done:"완료", todo:"예정", blocked:"막힘"};

// ---------- 픽셀 사무실 ----------
const W = 320, H = 192;                 // 논리 해상도(픽셀아트 기준)
const cv = document.getElementById('office'), ctx = cv.getContext('2d');
let S = 3, CS = 1;   // CS: 캐릭터·이름표 배율(모바일에서 크게)
function resize() {
  const wrap = document.getElementById('officeWrap');
  const mobile = !preview && window.innerWidth <= 700;
  CS = mobile ? 1.6 : 1;
  const w = mobile ? 680 : (wrap.clientWidth || 960);
  S = Math.max(2, Math.ceil(w * (window.devicePixelRatio || 1) / W));
  if (mobile) requestAnimationFrame(() => { wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) * 0.35; });
  cv.width = W * S; cv.height = H * S;
  ctx.imageSmoothingEnabled = false;
  bg = null;
}
window.addEventListener('resize', resize);

function R(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }

// 캐릭터 외형 (오리지널 디자인)
const company = document.body.dataset.company.toLowerCase();
const preview = new URLSearchParams(location.search).has('preview');
const LOOK = {
  claude:   { hair: '#7a4a2e', shirt: '#d9773f', pants: '#3b3b4f', skin: '#f2c9a0', acc: 'glasses', tag: '#d9773f' },
  chatgpt:  { hair: '#2d2d2d', shirt: '#2f9e83', pants: '#2f3a4a', skin: '#e8b48a', acc: 'headset', tag: '#2f9e83' },
  gemini:   { hair: '#3a4fb8', shirt: '#6b7cf0', pants: '#33335a', skin: '#f4d0ad', acc: 'papers',  tag: '#5b6ee8' },
  qwen:     { hair: '#33244b', shirt: '#8254cc', pants: '#332b49', skin: '#efc5a2', acc: 'cap',     tag: '#7246b8' },
  grok:     { hair: '#253441', shirt: '#405e72', pants: '#263341', skin: '#e5ae85', acc: 'glasses',  tag: '#37566a' },
  boss:     { hair: '#222',    shirt: '#c0392b', pants: '#2b2b33', skin: '#f0c49b', acc: 'mug',     tag: '#c0392b' }
};

const outfits={rootsoft:['#34465b','#435d51','#b6a18b','#58677a','#283744'],rootentertainment:['#a34862','#252536','#c49a50','#6553a0','#454052'],rootgame:['#e58b63','#58a98b','#a68bd4','#629bd1','#c65c78']};
Object.values(LOOK).forEach((l,i)=>{if(outfits[company]){l.shirt=outfits[company][i];l.pants=company==='rootgame'?'#594c66':'#30323c';}});
if(preview) document.body.classList.add('office-preview');
const DESKS = { claude: [14, 52], chatgpt: [70, 52], gemini: [14, 128], qwen: [70, 128], grok: [194, 158] };

// 사무실 위치(발 위치 기준)
const SPOTS = {
  desk:       { ...Object.fromEntries(Object.entries(DESKS).map(([id, [x, y]]) => [id, [x + 22, y + 30]])), boss: [262, 158] },
  fpga:       [[170, 82], [192, 82]],
  handoff:    [[238, 72], [250, 74]],
  whiteboard: [[124, 54], [140, 56]],
  meeting:    [[166, 154], [196, 154], [166, 120], [196, 120]],
  coffee:     [[276, 72], [286, 76]],
  server:     [[290, 134], [280, 140]],
  plant:      [[14, 112], [228, 112]]
};
const CORRIDOR_Y = 108;

function spotFor(a, loc, k) {
  if (loc === 'desk') return SPOTS.desk[a.id] || SPOTS.desk.boss;
  const arr = SPOTS[loc] || SPOTS.coffee;
  return arr[k % arr.length];
}

// ---- 배경(정적) ----
let bg = null;
function drawBackground() {
  const off = document.createElement('canvas'); off.width = W * S; off.height = H * S;
  const c = off.getContext('2d'); c.imageSmoothingEnabled = false; c.setTransform(S, 0, 0, S, 0, 0);
  const r = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  // 벽
  r(0, 0, W, 40, '#e8d8c3'); r(0, 34, W, 6, '#b89876'); r(0, 40, W, 2, '#8a6a4f');
  for (let x = 0; x < W; x += 20) r(x, 0, 1, 34, '#e0cdb5');
  // 바닥(나무)
  for (let y = 42; y < H; y += 8) {
    r(0, y, W, 8, (y / 8) % 2 ? '#c99a6b' : '#c4945f');
    for (let x = ((y / 8) % 2) * 24; x < W; x += 48) r(x, y, 1, 8, '#a87b4f');
    r(0, y + 7, W, 1, '#b5865a');
  }
  // 창문 2개
  for (const wx of [10, 58]) {
    r(wx, 6, 36, 24, '#6b4f3a'); r(wx + 2, 8, 32, 20, '#9fd3f0'); r(wx + 2, 8, 32, 6, '#c3e6f7');
    r(wx + 17, 8, 2, 20, '#6b4f3a'); r(wx + 2, 17, 32, 2, '#6b4f3a');
    r(wx + 4, 22, 6, 4, '#7ec06a'); r(wx + 24, 20, 8, 6, '#7ec06a');
  }
  // 화이트보드
  r(108, 6, 48, 26, '#9aa3ad'); r(110, 8, 44, 22, '#fbfbf8');
  r(113, 11, 18, 1, '#c0392b'); r(113, 14, 26, 1, '#3b82f6'); r(113, 17, 14, 1, '#3b82f6');
  r(132, 20, 6, 6, '#16a34a'); r(140, 22, 10, 1, '#555'); r(140, 25, 8, 1, '#555');
  // 벽시계
  r(170, 10, 12, 12, '#6b4f3a'); r(171, 11, 10, 10, '#fff'); r(176, 12, 1, 5, '#222'); r(176, 16, 3, 1, '#222');
  // 벽 TV(상황 모니터)
  r(196, 6, 30, 20, '#2b2b33'); r(198, 8, 26, 16, '#11253a');
  // 인수인계함(서류 캐비닛)
  r(230, 30, 24, 34, '#7b8794'); r(231, 31, 22, 32, '#95a3b1');
  for (let i = 0; i < 3; i++) { r(232, 33 + i * 10, 20, 8, '#a9b6c3'); r(240, 36 + i * 10, 4, 2, '#5a6470'); }
  r(232, 26, 20, 5, '#f4e3a1'); r(234, 23, 14, 4, '#fff4c2');
  // 커피머신 + 테이블
  r(264, 46, 34, 18, '#8a6a4f'); r(264, 46, 34, 3, '#a27f61');
  r(270, 30, 14, 17, '#3d3d46'); r(272, 33, 10, 6, '#1f1f26'); r(275, 41, 4, 3, '#eee'); r(286, 40, 6, 6, '#f5f5f5'); r(287, 41, 4, 3, '#6b3f22');
  // 직원 책상 — 모니터와 키보드
  const desk = (x, y, scr) => {
    r(x, y, 44, 14, '#8a5a35'); r(x, y, 44, 3, '#a8734a'); r(x + 2, y + 14, 3, 6, '#6b4428'); r(x + 39, y + 14, 3, 6, '#6b4428');
    r(x + 14, y - 12, 18, 12, '#2b2b33'); r(x + 15, y - 11, 16, 9, scr); r(x + 21, y, 4, 2, '#2b2b33');
    r(x + 13, y + 5, 18, 3, '#d6d6dc'); r(x + 35, y + 4, 4, 5, '#f5f5f5');
  };
  for (const [x, y] of Object.values(DESKS)) desk(x, y, '#173a2c');
  // FPGA 실험대: Zybo 보드 + 오실로스코프 + 측정기
  r(156, 52, 54, 14, '#6d7a86'); r(156, 52, 54, 3, '#8796a3'); r(158, 66, 3, 6, '#4d5660'); r(205, 66, 3, 6, '#4d5660');
  r(162, 47, 16, 7, '#1f6b3a'); r(164, 48, 5, 4, '#222'); r(171, 48, 2, 2, '#d4af37'); r(174, 48, 2, 2, '#d4af37');
  r(182, 40, 20, 13, '#3a3f47'); r(184, 42, 12, 8, '#0c2a1c'); r(198, 43, 2, 2, '#ddd'); r(198, 47, 2, 2, '#ddd');
  r(204, 45, 5, 8, '#f2c230'); r(205, 46, 3, 3, '#1f2a1f');
  // 회의 테이블
  r(150, 126, 62, 18, '#7a4e2c'); r(150, 126, 62, 3, '#96633a'); r(154, 144, 3, 6, '#5e3b20'); r(205, 144, 3, 6, '#5e3b20');
  r(160, 130, 10, 6, '#fff'); r(190, 131, 8, 5, '#fff4c2');
  // 서버 랙(드라이브/GitHub)
  r(296, 96, 18, 44, '#2b2b33'); for (let i = 0; i < 5; i++) { r(298, 99 + i * 8, 14, 6, '#3d3d46'); }
  // 소장님 책상
  r(244, 128, 44, 14, '#5d3a22'); r(244, 128, 44, 3, '#7a4e2c'); r(258, 116, 18, 12, '#2b2b33'); r(259, 117, 16, 9, '#2c3e5c');
  r(282, 124, 4, 4, '#c0392b');
  // 화분
  const plant = (x, y) => { r(x, y, 10, 8, '#b5643a'); r(x - 2, y - 10, 14, 10, '#3f8f4a'); r(x + 2, y - 14, 6, 6, '#56a85f'); };
  plant(8, 102); plant(222, 102); plant(4, 176);
  // 야전침대 (사용량 제한 걸린 AI가 자는 곳)
  r(24, 178, 2, 8, '#55606b'); r(70, 178, 2, 8, '#55606b'); r(30, 182, 1, 5, '#55606b'); r(64, 182, 1, 5, '#55606b');
  r(22, 172, 52, 7, '#4f6b3a'); r(22, 172, 52, 1, '#6b8c4f'); r(22, 178, 52, 1, '#3c5229');
  r(24, 168, 11, 6, '#f2efe6'); r(25, 169, 9, 1, '#ffffff');
  // 러그
  r(110, 160, 30, 20, '#b85450'); r(112, 162, 26, 16, '#c96a5f');
  // Company-specific interior overlays, preserving walkable corridors.
  const themes={rootsoft:['#e5eee7','#c7d5cc','#a8bcb0','#47665a'],rootentertainment:['#393044','#54445e','#47364f','#a77b52'],rootgame:['#f5dfd0','#e9bca1','#d6a88e','#8d665a']};
  const p=themes[company];
  if(p){
    r(0,0,W,34,p[0]);r(0,34,W,8,p[3]);
    for(let y=86;y<112;y+=6)r(0,y,W,6,y%12?p[1]:p[2]);
    r(108,6,48,26,p[3]);r(110,8,44,22,'#fff7e8');
    c.fillStyle=p[3];c.font='bold 6px sans-serif';c.fillText(company==='rootsoft'?'INTERVIEW':company==='rootgame'?'GAME STUDIO':'LIVE STUDIO',113,18);
    r(156,40,54,32,p[1]);r(156,62,54,4,p[3]);
    if(company==='rootsoft'){
      r(163,47,18,12,'#fff');r(184,47,18,12,'#fff');for(let i=0;i<3;i++){r(165,49+i*3,12,1,'#668477');r(186,49+i*3,12,1,'#668477');}
      r(148,124,66,22,'#52796b');r(152,128,58,14,'#dbe7df');
    }else if(company==='rootentertainment'){
      r(160,45,44,15,'#29232d');for(let i=0;i<14;i++){r(162+i*3,48,2,10,'#fff4df');if(i%3!==2)r(163+i*3,48,1,6,'#27222c');}
      r(148,124,66,22,'#3b303e');for(let i=0;i<8;i++){r(154+i*7,128,2,12,'#b68a55');r(153+i*7,130+(i%3)*3,4,2,'#eee');}
      for(const x of [10,58]){r(x,6,36,24,'#25212d');for(let i=0;i<5;i++)r(x+3+i*6,9,3,18,'#59465f');}
    }else{
      r(160,43,46,19,'#54445f');r(163,46,40,13,'#a9d7c1');r(166,53,34,4,'#75a16e');r(180,48,4,7,'#e58b63');
      r(148,124,66,22,'#ad7862');r(152,128,58,14,'#f8e4c6');for(let i=0;i<5;i++)r(156+i*10,131,6,6,['#d77c76','#78a88a','#e9b85f'][i%3]);
      r(110,160,30,20,'#a68bd4');r(114,164,22,12,'#e9d7f4');
    }
  }
  bg = off;
}

// ---- 캐릭터 ----
class Agent {
  constructor(d, k) {
    this.k = k; this.set(d);
    const p = spotFor(this, this.location, k); this.x = p[0]; this.y = p[1];
    this.path = []; this.wanderAt = performance.now() + 3000 + k * 1500;
  }
  set(d) {
    this.id = d.id; this.name = d.name || d.id; this.state = d.state || 'idle';
    this.location = d.location || 'desk'; this.task = d.task || ''; this.look = LOOK[d.id] || LOOK.boss;
    this.goTo(spotFor(this, this.location, this.k));
  }
  goTo(p) {
    if (!p) return;
    const tx = p[0], ty = p[1];
    if (Math.abs((this.y ?? ty) - ty) > 6) this.path = [[this.x ?? tx, CORRIDOR_Y], [tx, CORRIDOR_Y], [tx, ty]];
    else this.path = [[tx, ty]];
  }
  update(dt, now) {
    if (this.path.length) {
      const [tx, ty] = this.path[0], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), sp = 28 * dt;
      if (d <= sp) { this.x = tx; this.y = ty; this.path.shift(); }
      else { this.x += dx / d * sp; this.y += dy / d * sp; this.face = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : -1) : this.face; }
      this.walking = true;
    } else this.walking = false;
    // 쉬는 중이면 가끔 돌아다님
    if (this.state === 'idle' && !this.path.length && now > this.wanderAt) {
      const opts = ['coffee', 'plant', 'whiteboard', this.location];
      this.goTo(spotFor(this, opts[Math.floor(Math.random() * opts.length)], Math.floor(Math.random() * 4)));
      this.wanderAt = now + 6000 + Math.random() * 7000;
    }
  }
  draw(now) {
    const L = this.look, x = Math.round(this.x) - 6, y = Math.round(this.y) - 20;
    const t = now / 1000, step = this.walking ? Math.floor(t * 8) % 2 : 0;
    const sleeping = this.state === 'offline' || (this.state === 'waiting' && Math.floor(t / 6) % 3 === 2);
    const bob = this.state === 'working' && !this.walking ? (Math.floor(t * 4) % 2) : 0;
    R(x + 1, y + 19, 10, 2, 'rgba(0,0,0,.18)');                         // 그림자
    // 다리
    R(x + 3, y + 14, 3, 5 - step, L.pants); R(x + 7, y + 14, 3, 4 + step, L.pants);
    R(x + 2, y + 18 - step, 4, 1, '#2a2a2a'); R(x + 7, y + 18 + (step ? 0 : -1) + 1, 4, 1, '#2a2a2a');
    // 몸통/팔
    R(x + 2, y + 8, 8, 7, L.shirt); R(x + 1, y + 9 + bob, 2, 5, L.shirt); R(x + 9, y + 9 + (1 - bob), 2, 5, L.shirt);
    R(x + 1, y + 14 + bob, 2, 1, L.skin); R(x + 9, y + 14 + (1 - bob), 2, 1, L.skin);
    if(company==='rootsoft'){R(x+5,y+8,2,6,'#f5f2e9');R(x+6,y+9,1,4,'#b46b52');} else if(company==='rootentertainment'){R(x+4,y+10,4,1,'#e5b86d');R(x+5,y+11,2,2,'#e5b86d');} else if(company==='rootgame'){R(x+3,y+8,6,2,'#f4e6d8');R(x+4,y+12,4,2,'#f4e6d8');}
    // 머리
    const hy = sleeping ? 2 : 0;
    R(x + 2, y + 1 + hy, 8, 7, L.skin); R(x + 2, y + hy, 8, 3, L.hair); R(x + 1, y + 1 + hy, 1, 4, L.hair); R(x + 10, y + 1 + hy, 1, 4, L.hair);
    if (!sleeping) { const ex = this.face === -1 ? 0 : 1; R(x + 3 + ex, y + 4, 1, 2, '#222'); R(x + 7 + ex, y + 4, 1, 2, '#222'); }
    else { R(x + 3, y + 5 + hy, 2, 1, '#333'); R(x + 7, y + 5 + hy, 2, 1, '#333'); }
    // 소품
    if (L.acc === 'glasses' && !sleeping) { R(x + 2, y + 4, 4, 1, '#333'); R(x + 6, y + 4, 4, 1, '#333'); }
    if (L.acc === 'headset') { R(x + 1, y + 2, 1, 4, '#444'); R(x + 10, y + 2, 1, 4, '#444'); R(x + 2, y - 1, 8, 1, '#444'); }
    if (L.acc === 'cap') { R(x + 1, y - 1, 10, 2, '#c0392b'); R(x + (this.face === -1 ? -1 : 9), y, 3, 1, '#c0392b'); }
    if (L.acc === 'papers') { R(x + 10, y + 10, 4, 5, '#fff'); R(x + 11, y + 11, 2, 1, '#999'); }
    if (L.acc === 'mug') { R(x - 1, y + 11, 3, 3, '#fff'); }
    // 이름표
    ctx.font = 'bold 5px sans-serif'; const tw = ctx.measureText(this.name).width + 4;
    R(Math.round(this.x - tw / 2), y - 9, Math.ceil(tw), 7, L.tag);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(this.name, this.x, y - 5.3);
    // 상태 아이콘
    if (sleeping) { ctx.fillStyle = '#fff'; ctx.font = 'bold 6px sans-serif'; ctx.fillText('z', x + 13, y - 1 - (Math.floor(t * 2) % 3)); }
    if (this.state === 'working' && !this.walking) { R(x + 12, y + 2, 2, 2, Math.floor(t * 3) % 2 ? '#ffd84d' : '#ff9f43'); }
    if (this.state === 'handoff') { R(x + 12, y - 1, 3, 1, '#c0392b'); R(x + 13, y, 1, 2, '#c0392b'); R(x + 12, y + 2, 3, 1, '#c0392b'); }
    if (this.state === 'blocked') { ctx.fillStyle = '#ff5252'; ctx.font = 'bold 7px sans-serif'; ctx.fillText('!', x + 13, y + 1); }
  }
}

let agents = [], boss = null, data = FALLBACK;
function syncAgents(d) {
  const list = d.agents || [];
  list.forEach((a, i) => {
    const ex = agents.find(z => z.id === a.id);
    if (ex) ex.set(a); else agents.push(new Agent(a, i));
  });
  agents = agents.filter(z => list.some(a => a.id === z.id));
  if (!boss) { boss = new Agent({ id: 'boss', name: '소장님', state: 'idle', location: 'desk', task: '오늘도 저지르자!' }, 9); }
}

// 동적 요소(모니터 깜빡임, 보드 LED, 벽 TV 진행바)
function drawDynamic(now) {
  const t = now / 1000;
  const byId = id => agents.find(a => a.id === id);
  for (const [id, [deskX, deskY]] of Object.entries(DESKS)) {
    const a = byId(id); if (!a) continue;
    const x = deskX + 1, y = deskY - 11;
    const on = a.state === 'working' || (a.state === 'waiting' && Math.floor(t) % 2 === 0);
    if (a.state === 'offline' || a.state === 'off') { R(x + 14, y, 16, 9, '#111'); continue; }
    if (on) for (let i = 0; i < 4; i++) R(x + 16, y + 1 + i * 2, 3 + ((i * 7 + Math.floor(t * 3)) % 11), 1, '#57e389');
  }
  // 야전침대: limit 상태 AI들
  const sleepers = agents.filter(a => a.state === 'limit');
  if (sleepers.length) {
    const L0 = sleepers[0].look;
    R(34, 167, 32, 7, '#7d8fb3'); R(34, 167, 32, 1, '#93a5c8');          // 담요
    R(26, 166, 7, 6, L0.skin); R(26, 165, 7, 2, L0.hair); R(28, 169, 2, 1, '#333'); R(31, 169, 1, 1, '#333');
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 6px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const zz = Math.floor(t * 1.5) % 3; ctx.fillText('z', 33, 162 - zz); if (zz > 0) ctx.fillText('Z', 38, 158 - zz);
    ctx.font = 'bold 5px sans-serif';
    sleepers.forEach((a, i) => {
      const nm = a.name + ' 💤', tw = ctx.measureText(nm).width + 4, ty = 176 - (sleepers.length - 1 - i) * 8;
      R(78, ty - 3.5, Math.ceil(tw), 7, a.look.tag); ctx.fillStyle = '#fff'; ctx.fillText(nm, 80, ty);
    });
    ctx.fillStyle = '#5b21b6'; ctx.font = '4px sans-serif'; ctx.fillText('사용량 제한', 24, 188);
  }
  if(company==='rootsoft'||company==='rootgame'||company==='rootentertainment') return;
  // Zybo LED
  const ledOn = Math.floor(t * 2) % 2;
  R(166, 52, 2, 1, ledOn ? '#ff4d4d' : '#5a1a1a'); R(169, 52, 2, 1, ledOn ? '#5a1a1a' : '#4dff88');
  // 오실로스코프 파형
  for (let i = 0; i < 12; i++) R(184 + i, 46 + Math.round(Math.sin(t * 4 + i * 0.8) * 2), 1, 1, '#5dff9a');
  // 벽 TV: 파이프라인 진행
  const p = data.pipeline || [];
  const n = Math.max(p.length, 1), w = 22 / n;
  p.forEach((s, i) => {
    const col = s.state === 'done' ? '#22c55e' : s.state === 'doing' ? (Math.floor(t * 2) % 2 ? '#f59e0b' : '#b45309') : (s.state === 'blocked' || s.state === 'handoff') ? '#ef4444' : '#334155';
    R(200 + i * w, 18, Math.max(1, w - 0.5), 4, col);
  });
  ctx.fillStyle = '#9fd3f0'; ctx.font = '4px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('PIPELINE', 200, 12);
}

// 말풍선: 한 번에 한 명씩 돌아가며 지금 하는 일을 말함
function drawBubble(all, now) {
  const sp = all.filter(a => a.task && !a.walking);
  if (!sp.length) return;
  const slot = Math.floor(now / 4000), a = sp[slot % sp.length];
  if (now % 4000 > 3400) return;                       // 말풍선 사이 짧은 쉼
  const txt = a.task.length > 26 ? a.task.slice(0, 25) + '…' : a.task;
  ctx.font = '5px sans-serif'; const bw = Math.ceil(ctx.measureText(txt).width) + 6;
  const ax = Math.min(Math.max(a.x, bw * CS / 2 + 2), W - bw * CS / 2 - 2), ay = a.y - 40 * CS;
  ctx.save(); ctx.translate(ax, ay); ctx.scale(CS, CS); ctx.translate(-ax, -ay);
  const bx = Math.round(ax - bw / 2), by = Math.round(ay);
  R(bx - 1, by - 1, bw + 2, 11, '#cfd6de'); R(bx, by, bw, 9, '#ffffff'); R(Math.round(ax) - 1, by + 9, 3, 2, '#ffffff');
  ctx.fillStyle = a.state === 'handoff' ? '#c0392b' : '#1c2431'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, bx + 3, by + 4.8);
  ctx.restore();
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  ctx.setTransform(S, 0, 0, S, 0, 0); ctx.imageSmoothingEnabled = false;
  if (!bg) drawBackground();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(bg, 0, 0);
  ctx.setTransform(S, 0, 0, S, 0, 0);
  drawDynamic(now);
  const all = (boss ? agents.concat([boss]) : agents).filter(a => a.state !== 'off' && a.state !== 'limit');
  all.forEach(a => a.update(dt, now));
  all.slice().sort((a, b) => a.y - b.y).forEach(a => {
    ctx.save(); ctx.translate(a.x, a.y); ctx.scale(CS, CS); ctx.translate(-a.x, -a.y);
    a.draw(now); ctx.restore();
  });
  drawBubble(all, now);
  const h = (new Date().getUTCHours() + 9) % 24;
  const allOff = agents.length && agents.every(a => a.state === 'off');
  if (allOff || h >= 23 || h < 7) {
    ctx.fillStyle = 'rgba(20,24,60,.45)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(allOff ? '모두 퇴근했어요 · 내일 봬요' : '밤이에요 · 사무실', W / 2, H / 2);
  }
  requestAnimationFrame(frame);
}

// ---------- 상황판(HTML) ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function renderBoard(d) {
  const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Seoul'}).format(new Date());
  const board = document.getElementById('owner-today');
  board.querySelector('.quest-date').textContent = document.body.dataset.company.toUpperCase() + ' · ' + today.replaceAll('-', '.');
  const list = board.querySelector('ol');
  if (Array.isArray(d.quests)) {
    const quests = d.quests.filter(q => q.state !== 'done' || (q.completedDate || d.questDate) === today);
    list.innerHTML = quests.map((q, i) =>
      '<li data-quest-id="' + esc(q.id) + '" data-state="' + esc(q.state) + '"><span class="quest-number">' +
      String(i + 1).padStart(2, '0') + '</span><span>' + esc(q.detail || q.title) + '</span></li>'
    ).join('');
    board.querySelector('.quest-intro').textContent = quests.length ? '오늘의 회사 업무' : '오늘 등록된 임무가 없습니다.';
  }
  document.getElementById('projectLine').textContent = d.project || '';
  document.getElementById('updated').textContent = '갱신: ' + (d.updated || '-') + (d.updated_by ? ' · ' + d.updated_by : '');
  document.getElementById('pipeline').innerHTML = (d.pipeline || []).map((s, i) =>
    `<div class="step ${esc(s.state)}"><b>${i + 1}. ${esc(s.step)}</b><span class="badge b-${esc(s.state)}">${esc(STATE_KO[s.state] || s.state)}</span> <span class="own">${esc(s.owner)}</span><div class="own${s.state === 'handoff' ? ' red' : ''}">${esc(s.detail || '')}</div></div>`).join('') || '<span class="meta">파이프라인 정보 없음</span>';
  document.getElementById('agents').innerHTML = (d.agents || []).map(a => {
    const L = LOOK[a.id] || LOOK.boss, pr = Math.round(Math.max(0,Math.min(1,Number(a.progress)||0))*100);
    return `<div class="agent"><div class="top"><span class="dot" style="background:${L.tag}"></span><span class="name">${esc(a.name)}</span><span class="badge b-${esc(a.state)}">${esc(STATE_KO[a.state] || a.state)}</span></div>
      <div class="role">${esc(a.role || '')}</div><div class="task${a.state === 'handoff' ? ' red' : ''}">${a.state === 'handoff' ? '⏳ ' : ''}${esc(a.task || '')}${a.waiting_for ? ' — ' + esc(a.waiting_for) + '의 인수인계 대기' : ''}</div>
      ${a.covering ? '<div class="task red">⚠ ' + esc(a.covering.for) + ' 대신 이어서 하는 중 (' + esc(a.covering.reason || '사용량 한도') + (a.covering.since ? ' · ' + esc(a.covering.since) + '부터' : '') + (a.covering.until ? ' · ' + esc(a.covering.for) + ' 복귀 예정 ' + esc(a.covering.until) : '') + ')</div>' : ''}
      <div class="bar"><i style="width:${pr}%"></i></div><div class="next">다음: ${esc(a.next || '-')} · ${pr}%</div></div>`;
  }).join('');
  document.getElementById('log').innerHTML = (d.log || []).slice().reverse().slice(0, 12).map(l =>
    `<li><span class="t">${esc(l.t || l.time)}</span><span class="w">${esc(l.who)}</span><span>${esc(l.msg)}</span></li>`).join('') || '<li class="meta">로그 없음</li>';
}

function validateStatus(d) {
 const expected=location.pathname.split('/').filter(Boolean).slice(-2)[0];
 if(!d || d.site_id!==expected || d.schema_version!==1) throw Error('site/schema mismatch');
 for(const k of ['agents','quests','pipeline','log']) if(!Array.isArray(d[k]) || d[k].length>500 || d[k].some(x=>!x || typeof x!=='object' || Array.isArray(x))) throw Error('invalid '+k);
 for(const a of d.agents) if(!Object.hasOwn(LOOK, a.id)) throw Error('invalid agent');
 return d;
}
async function load() {
  let src = 'status.json';
  try {
    const r = await fetch('status.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    data = validateStatus(await r.json());
  } catch (e) { data = FALLBACK; src = '검증 실패 또는 수신 불가 · 내장 기본값'; }
  document.getElementById('dataSrc').textContent = '데이터: ' + src + ' · 1분마다 갱신';
  renderBoard(data); syncAgents(data);
}

resize(); load(); setInterval(load, 60000); requestAnimationFrame(frame);

(()=>{const b=document.getElementById('quest-copy');b.addEventListener('click',async()=>{const lines=[...document.querySelectorAll('#owner-today li')].map((li,i)=>{const s=li.dataset.state;return (i+1)+'. '+li.lastElementChild.textContent+' ['+(s==='done'?'검증 완료':s==='doing'?'진행 중':'미착수')+']'});const value=[document.querySelector('#owner-today .quest-date').textContent,...lines].join('\n');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value)}else{const t=document.createElement('textarea');t.value=value;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('copy')}b.textContent='✓ 복사 완료'}catch(e){b.textContent='복사 실패 · 다시 시도'}setTimeout(()=>b.textContent='📋 QUEST 전체 복사',2000)})})();