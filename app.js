
const firebaseConfig = {
  apiKey: "AIzaSyAeeTVhAnTds9pPxCPcgNWAbc4zAiVsP3I",
  authDomain: "xiaoyu-chinese.firebaseapp.com",
  projectId: "xiaoyu-chinese",
  storageBucket: "xiaoyu-chinese.firebasestorage.app",
  messagingSenderId: "333044970276",
  appId: "1:333044970276:web:356bb1af3eda4649eb79b1"
};
let db=null, auth=null, FB_OK=false;
try{ if(firebaseConfig.apiKey && firebaseConfig.apiKey!=="DAN_VAO_DAY"){
  firebase.initializeApp(firebaseConfig); db=firebase.firestore(); auth=firebase.auth(); FB_OK=true; } }catch(e){ console.warn(e); }

/* ---- tiện ích ---- */
const root=document.getElementById('app');
const landing=document.getElementById('landing');
const $=s=>document.querySelector(s);
const todayKey=()=> new Date().toISOString().slice(0,10);
const now=()=>Date.now();
const esc=s=>(s==null?'':String(s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600);}
function lsGet(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
const render=h=>{landing.hidden=true;root.hidden=false;root.innerHTML=h;window.scrollTo(0,0);};
function showLanding(){root.hidden=true;root.innerHTML='';landing.hidden=false;window.scrollTo(0,0);}
function initLanding(){ document.querySelectorAll('[data-course]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();pickCourse(b.dataset.course);})); }

/* ---- dữ liệu từ vựng (vocab.js) ---- */
const LESSONS=(window.VOCAB&&window.VOCAB.lessons)||[];
// Full curriculum options for teacher question-bank imports (independent of the 6 demo lessons in VOCAB).
const BANK_LESSON_OPTIONS=[...Array.from({length:15},(_,i)=>({id:`HSK1-L${i+1}`,title:`HSK1 · Bài ${i+1}`})),...Array.from({length:15},(_,i)=>({id:`HSK2-L${i+1}`,title:`HSK2 · Bài ${i+1}`})),...Array.from({length:18},(_,i)=>({id:`HSK3-L${i+1}`,title:`HSK3 3.0 · Bài ${i+1}`}))];
const BANK_LESSON_SELECT=(BANK_LESSON_OPTIONS.map(l=>`<option value="${l.id}">${l.title}</option>`).join(''));
const WORDMAP={}; const ALLWORDS=[];
LESSONS.forEach(l=>(l.words||[]).forEach(w=>{const o={...w,lessonId:l.id,lessonTitle:l.title};WORDMAP[w.id]=o;ALLWORDS.push(o);}));
const TOTAL_WORDS=ALLWORDS.length;

const CONGRATS=["Hôm nay lại chăm nữa rồi! 🔥","Giữ lửa đỉnh thật đó nha 😎","Một ngày không bỏ, một bước tiến bộ 🚀",
 "Não nay thêm vài từ mới 🧠✨","Chuỗi lửa đang cháy ngùn ngụt! 🔥","Đỉnh của chóp, học tiếp thôi 💪",
 "Người chăm nhất lớp đây rồi 🏆","Từ vựng sợ bạn luôn á 😏","Tuyệt vời ông mặt trời ☀️"];

let STATE={code:null,cls:null,sid:null,role:null,authTab:'student'};
// Chỉ cho phép một bộ xử lý Enter của trò chơi hoạt động tại một thời điểm.
// Tránh listener cũ còn sót khi học viên đổi màn hình/đăng xuất/đăng nhập tài khoản khác.
let ACTIVE_GAME_ENTER=null;
function clearActiveGameEnter(){
  if(ACTIVE_GAME_ENTER){
    document.removeEventListener('keydown',ACTIVE_GAME_ENTER);
    ACTIVE_GAME_ENTER=null;
  }
}
let ME=null;            // dữ liệu học viên
let CARDS={};           // {wid: card}
let ROUTE='home';

const clsRef=c=>db.collection('classes').doc(c);
const stuCol=c=>clsRef(c).collection('students');
const stuRef=(c,s)=>stuCol(c).doc(s);
const cardsCol=(c,s)=>stuRef(c,s).collection('cards');
const sessCol=(c,s)=>stuRef(c,s).collection('sessions');
// Hồ sơ học tập hợp nhất: ghi nhật ký theo UID học viên, tách khỏi dữ liệu bài làm.
const learningActivityCol=(c,s)=>stuRef(c,s).collection('learningActivity');
async function logLearningActivity(data){
  if(!FB_OK||!STATE.code||!STATE.sid)return null;
  const record={...data,occurredAt:Date.now(),courseId:STATE.courseId||'',lessonId:data.lessonId||STATE.lesson||'',source:'xiaoyu-learning-profile-v2'};
  try{return await learningActivityCol(STATE.code,STATE.sid).add(record);}catch(e){console.warn('Không lưu được nhật ký học tập',e);return null;}
}
function localDateTime(ts){if(!ts)return '—';return new Date(ts).toLocaleString('vi-VN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});}
function beginActiveTracker(){
  let active=0,last=Date.now(),stopped=false;const idleMs=60000;
  const mark=()=>{if(!document.hidden)last=Date.now();};
  const visibility=()=>{last=Date.now();};
  const events=['pointerdown','keydown','touchstart','input','change'];
  events.forEach(ev=>document.addEventListener(ev,mark,{passive:true}));document.addEventListener('visibilitychange',visibility);
  const timer=setInterval(()=>{const t=Date.now();if(!stopped&&!document.hidden&&t-last<=idleMs)active+=Math.min(15,Math.max(0,(t-last)/1000));last=t;},15000);
  return {stop(){if(stopped)return Math.round(active);stopped=true;clearInterval(timer);events.forEach(ev=>document.removeEventListener(ev,mark));document.removeEventListener('visibilitychange',visibility);return Math.round(active);}};
}
function learningStatusLabel(x){return ({completed:'Đã hoàn thành',paused:'Đã tạm dừng',in_progress:'Đang thực hiện',pending:'Chờ giáo viên chấm',graded:'Đã chấm',not_started:'Chưa bắt đầu'})[x]||'Đã ghi nhận';}

const testsCol=c=>clsRef(c).collection('tests');
const bankCol=c=>clsRef(c).collection('questionBank');
const practiceSettingsRef=c=>clsRef(c).collection('practiceSettings').doc('config');
const PRACTICE_TYPES=[['mean','Chọn nghĩa'],['flash','Thẻ lật'],['listen','Nghe → gõ chữ'],['hanzi','Gõ chữ Hán'],['pinyin','Gõ pinyin'],['dictation','Nghe chép chính tả'],['translate-zhvi','Dịch Trung → Việt'],['translate-vizh','Dịch Việt → Trung'],['cloze','Điền từ vào câu'],['sentence-order','Sắp xếp từ thành câu'],['compose','Đặt câu'],['read-aloud','Luyện đọc'],['recognize','Nhận diện nghĩa']];
const DEFAULT_PRACTICE_SETTING={showHanzi:true,showPinyin:true,showMeaning:true,showExample:true,audio:true,autoPlay:false,slowAudio:true};
const PRACTICE_TYPE_DEFAULTS={
  hanzi:{showHanzi:false,showPinyin:false,showMeaning:true,audio:false,autoPlay:false},
  listen:{showHanzi:false,showPinyin:false,showMeaning:false,audio:true,autoPlay:false},
  dictation:{showHanzi:false,showPinyin:false,showMeaning:false,audio:true,autoPlay:false},
  pinyin:{showHanzi:true,showPinyin:false,showMeaning:false,audio:false,autoPlay:false},
  flash:{showHanzi:true,showPinyin:true,showMeaning:true,audio:true,autoPlay:false},
  mean:{showHanzi:true,showPinyin:true,showMeaning:false,audio:false,autoPlay:false}
};
let PRACTICE_SETTINGS={}; let ACTIVE_PRACTICE_TYPE=null;
function practiceSetting(type){return {...DEFAULT_PRACTICE_SETTING,...(PRACTICE_TYPE_DEFAULTS[type]||{}),...(PRACTICE_SETTINGS[type]||{})};}
function answerWordBlock(w){return `<div class="soft" style="padding:12px;margin-top:10px"><div style="font-size:1.35rem;font-weight:800">${esc(w.hanzi||'')}</div><div><b>${esc(w.pinyin||'')}</b></div><div>${esc(w.vi||'')}</div>${w.ex?`<p style="margin:8px 0 2px">${esc(w.ex)}</p>`:''}${w.exVi?`<div class="muted">${esc(w.exVi)}</div>`:''}</div>`;}

const resCol=(c,s)=>stuRef(c,s).collection('results');
const liveRef=c=>clsRef(c).collection('live').doc('room');
const partsCol=c=>liveRef(c).collection('participants');
const turnsCol=c=>liveRef(c).collection('turns');
// === Cầu nối AI (Cloudflare Worker): giọng đọc Gemini TTS + chấm AI. Cùng worker xiaoyu-grade (đã có GEMINI_API_KEY). ===
let AI_BASE="https://xiaoyu-grade.tvtt8888.workers.dev";

/* ---- lịch lặp lại ngắt quãng (SM-2 rút gọn) + mức thành thạo chung ---- */
function schedule(card,grade){
  card.reps=card.reps||0; card.ease=card.ease||2.3; card.interval=card.interval||0;
  card.seen=(card.seen||0)+1;
  if(grade===0){ card.reps=0; card.interval=1; card.ease=Math.max(1.6,card.ease-0.2); card.wrong=(card.wrong||0)+1;
    card.mastery=Math.max(0,(card.mastery||0)-1); }
  else{ card.correct=(card.correct||0)+1; card.reps++;
    if(grade===1){ card.ease=Math.max(1.7,card.ease-0.1); }
    else { card.mastery=Math.min(5,(card.mastery||0)+1); }
    if(card.reps===1) card.interval=1; else if(card.reps===2) card.interval=3;
    else card.interval=Math.round(card.interval*card.ease);
    if(grade===1) card.interval=Math.max(1,Math.round(card.interval*0.6)); }
  const d=new Date(); d.setDate(d.getDate()+card.interval); card.due=d.toISOString().slice(0,10);
  return card;
}
const isDue=card=> card && (!card.due || card.due<=todayKey());
const masteryOf=wid=>{const c=CARDS[wid];return c?(c.mastery||0):0;};

/* ---- Audio từ vựng: ưu tiên file ghi sẵn theo ID (Audio/words/<id>.mp3, Audio/ex/<id>.mp3);
        nếu chưa có file thì đọc bằng giọng trình duyệt. Tốc độ chậm = playbackRate/0.6. ---- */
// Giọng tự động từ Gemini TTS (qua worker, có cache). Lỗi -> tự rơi về giọng trình duyệt.
function wordAudioUrl(w){ return AI_BASE.replace(/\/$/,'')+'/tts?text='+encodeURIComponent(w.hanzi); }
function exAudioUrl(w){ return AI_BASE.replace(/\/$/,'')+'/tts?text='+encodeURIComponent(w.ex||''); }
function playSmartAudio(url, fallbackText, slow){
  try{ if(STATE._fcAudio) STATE._fcAudio.pause(); }catch(e){}
  try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
  const a=new Audio(url);
  try{ a.preservesPitch=true; a.mozPreservesPitch=true; a.webkitPreservesPitch=true; }catch(e){}
  a.playbackRate = slow?0.6:1;
  STATE._fcAudio=a;
  const fb=()=>{ try{speakZh(fallbackText, slow?0.6:0.95);}catch(e){} };
  a.addEventListener('error', fb, {once:true});
  a.play().catch(fb);
}
function playWord(w, slow){ if(w&&w.hanzi) playSmartAudio(wordAudioUrl(w), w.hanzi, slow); }
function playEx(w, slow){ if(w&&w.ex) playSmartAudio(exAudioUrl(w), w.ex, slow); }
// Cụm 2 nút loa (thường + chậm). which='w' (đọc từ) hoặc 'ex' (đọc câu ví dụ).
function audioBtns(which){
  const cfg=ACTIVE_PRACTICE_TYPE?practiceSetting(ACTIVE_PRACTICE_TYPE):DEFAULT_PRACTICE_SETTING; if(!cfg.audio)return '';
  const b='display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;border:1px solid #cfe0f2;background:#eff6ff;cursor:pointer;font-size:.95rem;line-height:1;padding:0';
  return `<span class="fc-au" style="display:inline-flex;gap:6px;vertical-align:middle">`+
    `<button type="button" data-au="${which}" data-slow="0" title="Nghe" style="${b}">🔊</button>`+
    (cfg.slowAudio?`<button type="button" data-au="${which}" data-slow="1" title="Nghe chậm" style="${b}">🐢</button>`:'')+`</span>`;
}
function wireAudio(scope, w){ (scope||root).querySelectorAll('[data-au]').forEach(bt=>bt.onclick=(e)=>{ e.stopPropagation(); const slow=bt.dataset.slow==='1'; if(bt.dataset.au==='w') playWord(w,slow); else playEx(w,slow); }); }

/* ---- Phản hồi trò chơi: âm thanh đúng + linh vật XiaoYu ---- */
let _xyAudioCtx=null;
function playCorrectChime(){
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
    _xyAudioCtx=_xyAudioCtx||new Ctx();if(_xyAudioCtx.state==='suspended')_xyAudioCtx.resume();
    const ctx=_xyAudioCtx, t=ctx.currentTime;
    [[659.25,0],[783.99,.11],[987.77,.22]].forEach(([f,d])=>{
      const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.12,t+d+.018);g.gain.exponentialRampToValueAtTime(.0001,t+d+.20);
      o.connect(g);g.connect(ctx.destination);o.start(t+d);o.stop(t+d+.22);
    });
  }catch(e){}
}
function praiseText(streak){
  const lines=['Giỏi quá!','+1','Đỉnh vậy!','Idol!','Quá dzữ!'];
  return streak<=5?lines[streak-1]:`Liên hoàn +${streak-1}!`;
}
function showXiaoYuPraise(streak){
  const old=document.getElementById('xy-praise-pop');if(old)old.remove();
  const title=praiseText(streak);
  const pop=document.createElement('div');pop.id='xy-praise-pop';pop.className='xy-praise-pop';
  pop.innerHTML=`<div class="xy-praise-card"><div class="xy-praise-bubble">${title}</div><img src="rabbit-mascot.png" alt="Thỏ XiaoYu"><span class="xy-praise-spark">✨</span></div>`;
  document.body.appendChild(pop);
  requestAnimationFrame(()=>setTimeout(()=>pop.classList.add('shown'),560));
  setTimeout(()=>{pop.classList.add('out');setTimeout(()=>pop.remove(),420);},2300);
}

function mbar(lv){let h='<span class="mbar">';for(let i=1;i<=5;i++)h+=`<i class="${i<=lv?'f'+lv:''}"></i>`;return h+'</span>';}

/* ---- chuẩn hoá để tự chấm ---- */
function normPinyin(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ü/g,'u').replace(/[^a-z]/g,'');}
function normHan(s){return (s||'').replace(/\s+/g,'').replace(/[，。！？、,.!?]/g,'');}

/* ================= TẢI / LƯU ================= */
async function loadMe(){ ME=(await stuRef(STATE.code,STATE.sid).get()).data();
  const tk=todayKey();
  if(ME.lastDay!==tk){ const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
    ME.streak=(ME.lastDay===y)?(ME.streak||0)+1:1; ME.lastDay=tk; ME.days=ME.days||[]; if(!ME.days.includes(tk))ME.days.push(tk);
    ME._newday=true; await stuRef(STATE.code,STATE.sid).update({streak:ME.streak,lastDay:tk,days:ME.days}); }
}
async function loadCards(){ const snap=await cardsCol(STATE.code,STATE.sid).get(); CARDS={}; snap.docs.forEach(d=>CARDS[d.id]=d.data()); }
async function saveCard(c){ const {_word,...save}=c; await cardsCol(STATE.code,STATE.sid).doc(c.wid).set(save,{merge:true}); CARDS[c.wid]=save; }

/* ================= SHELL 3 CỘT (topbar + sidebar khóa học + main + rail) ================= */
const NAV_GROUPS=[
  {items:[{id:'classroom',ic:'🏫',t:'Lớp học trực tuyến',live:true}]},
  {items:[
    {id:'lessons', ic:'📚', t:'Danh sách bài học'},
    {id:'home',    ic:'📘', t:'Tổng quan khóa học'},
    {id:'exercise',ic:'📝', t:'Bài tập SBT'},
    {id:'test',    ic:'🧪', t:'Kiểm tra'},
  ]},
  {label:'CÔNG CỤ HỌC TẬP',items:[
    {id:'practice',ic:'🎲', t:'Trung tâm luyện tập'},
    {id:'list',    ic:'📖', t:'Sổ tay từ vựng'},
    {id:'mywords', ic:'⭐', t:'Từ vựng của tôi'},
    {id:'stats',   ic:'📊', t:'Thống kê & Tiến bộ'},
    {id:'rank',    ic:'🏆', t:'Xếp hạng'},
  ]},
  {items:[{id:'_help', ic:'❔', t:'Hướng dẫn sử dụng'}]},
];
function xtopbar(){const nm=(ME&&ME.name)||(auth&&auth.currentUser&&auth.currentUser.displayName)||'';return `<div class="xtop">
  <a class="xbrand" href="#" data-r="home"><img src="avatar.png" alt="XiaoYu"><div><b>XiaoYu Chinese</b><small>Học tiếng Trung – Vững tương lai</small></div></a>
  <div class="xtop-r">${nm?`<span class="xy-top-greeting">Xin chào, ${esc(nm)} 👋</span>`:''}<button class="xbell" data-r="_help" title="Hướng dẫn sử dụng" style="border:none;background:none;cursor:pointer;font-size:1.1rem">❔</button><button class="xbell" data-r="_notifications" title="Thông báo" style="border:0;background:none;cursor:pointer">🔔</button><img class="xava" src="avatar.png" alt="Avatar"></div>
</div>`;}
function xcourse(){const cid=esc(STATE.courseId||'HSK3');
  return `<div class="xcourse" style="background-image:url(hsk3.jpg)"><span class="xtag">KHÓA HỌC ${cid}</span><h2>${cid}</h2><small>Tự tin nói – Hiểu sâu hơn</small></div>`;}
function xmenu(){let h='';
  NAV_GROUPS.forEach(g=>{ if(g.label)h+=`<div class="xlbl">${g.label}</div>`;
    g.items.forEach(n=>{h+=`<button class="xnav ${ROUTE===n.id?'on':''} ${n.live?'live':''}" data-r="${n.id}"><span class="xic">${n.ic}</span><span class="xt">${n.t}</span>${n.live?'<span class="xlive">LIVE</span>':''}</button>`;});
  });
  h+=`<button class="xnav out" data-r="_out"><span class="xic">🚪</span><span class="xt">Đăng xuất</span></button>`;
  return h;
}
function shell(inner,rail){
  render(`${xtopbar()}<div class="xshell ${rail?'has-rail':''}">
    <aside class="xside">${xcourse()}<nav class="xmenu">${xmenu()}</nav></aside>
    <main class="xmain">${inner}</main>
    ${rail?`<aside class="xrail">${rail}</aside>`:''}
  </div>`);
  root.querySelectorAll('[data-r]').forEach(b=>b.onclick=e=>{e.preventDefault();
    const r=b.dataset.r;
    if(r==='_out'){clearActiveGameEnter();liveCleanup();STATE.sid=null;STATE.role=null;ME=null;CARDS={};viewLanding();return;}
    if(r==='_help'){ showOnboarding(true); return; }
    if(r==='_notifications'){ pageNotifications(); return; }
    go(r);
  });
}
async function pageNotifications(){
  let rows=[];try{const snap=await clsRef(STATE.code).collection('studentNotifications').where('uid','==',STATE.sid).get();rows=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));}catch(e){console.warn(e);}
  shell(`<section class="card"><div class="spread"><h2>🔔 Thông báo</h2><span class="pill">${rows.filter(x=>!x.read).length} chưa đọc</span></div>${rows.length?rows.map(n=>`<article class="soft" style="padding:12px;margin:9px 0"><b>${esc(n.title||'Thông báo')}</b><p>${esc(n.message||'')}</p><small class="muted">${localDateTime(n.createdAt)}</small>${n.type==='manual_grading_result'?`<p><b>Điểm giáo viên:</b> ${n.teacherScore??'Đã có kết quả'} · ${esc(n.teacherComment||'')}</p>${n.sbtAttemptId?`<button type="button" class="btn mini" data-open-sbt-attempt="${esc(n.sbtAttemptId)}">Xem bài SBT đã được chữa</button>`:''}`:''}</article>`).join(''):'<p class="muted">Bạn chưa có thông báo mới.</p>'}</section>`);
  rows.filter(x=>!x.read).forEach(n=>clsRef(STATE.code).collection('studentNotifications').doc(n.id).update({read:true,readAt:Date.now()}).catch(()=>{})); document.querySelectorAll('[data-open-sbt-attempt]').forEach(b=>b.onclick=async()=>{if(typeof window.XYOpenSbtAttempt!=='function'){toast('Chức năng xem lại SBT chưa sẵn sàng.');return;}await window.XYOpenSbtAttempt(b.dataset.openSbtAttempt);});
}
function go(r){ clearActiveGameEnter(); ROUTE=r; liveCleanup();
  if(r==='home')return pageHome();
  if(r==='lessons')return pageLesson();
  if(r==='exercise'||r==='sbt')return pageSBT();
  if(r==='test')return pageTest();
  if(r==='review'){ PRAC.scope='lesson'; return pagePractice(); }
  if(r==='practice')return pagePractice();
  if(r==='list')return pageList();
  if(r==='mywords')return pageMyWords();
  if(r==='stats')return pageStats();
  if(r==='rank')return pageRank();
  if(r==='classroom')return pageClassroom();
}

/* ---- phân loại trạng thái từ cho donut / ô thống kê ---- */
function isWeakCard(c){return c&&((c.wrong||0)>(c.correct||0));}
function vocabStates(){
  // Chưa học (wt) · Đang ghi nhớ (b) · Cần củng cố (a) · Đã ghi nhớ ổn định (g)
  let g=0,b=0,a=0,wt=0;
  ALLWORDS.forEach(w=>{const c=CARDS[w.id];
    if(!c){wt++;return;}             // chưa có thẻ = CHƯA HỌC
    if((c.mastery||0)>=5)g++;        // đã ghi nhớ ổn định
    else if(isWeakCard(c))a++;       // cần củng cố (sai nhiều hơn đúng)
    else b++;                        // đã học, đang ghi nhớ (mastery 0–4, chưa weak)
  });
  return {g,b,a,wt,total:ALLWORDS.length};
}
function dueOnKey(k){return ALLWORDS.filter(w=>{const c=CARDS[w.id];return c&&c.due===k;}).length;}
function keyPlus(n){const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);}

/* ================= ONBOARDING — hướng dẫn lần đầu (mục 4) ================= */
function markOnboarded(){
  try{ lsSet('onboarded_'+STATE.sid, true); }catch(e){}
  if(ME) ME.onboarded=true;
  try{ if(FB_OK&&STATE.sid) stuRef(STATE.code,STATE.sid).update({onboarded:true}); }catch(e){}
}
function maybeOnboard(){
  if(STATE._onboardChecked) return; STATE._onboardChecked=true;
  const done = (ME&&ME.onboarded) || lsGet('onboarded_'+STATE.sid,false);
  if(!done) setTimeout(()=>showOnboarding(false), 400);
}
let OB={i:0,flipped:false};
function obSampleWord(){ return ALLWORDS[0]||{id:'x',hanzi:'你好',pinyin:'nǐ hǎo',pos:'',vi:'xin chào',ex:'',exVi:''}; }
function onboardSteps(){ return [
  {ic:'👋', t:'Chào mừng đến XiaoYu Chinese', h:`<p style="line-height:1.7">Đây là công cụ giúp bạn <b>học từ mới, luyện nhiều kỹ năng, ôn tập ngắt quãng</b> và theo dõi những từ còn yếu. Mỗi hoạt động đều được ghi lại để bạn và cô giáo thấy được tiến bộ.</p>`},
  {ic:'🧭', t:'Các khu vực chính', h:`<ul style="line-height:1.85;margin:0;padding-left:18px">
     <li><b>Danh sách bài học</b> — trang chính, tiến độ & ôn tập</li>
     <li><b>Sổ tay từ vựng</b> — xem và tra cứu từ</li>
     <li><b>Ôn từ vựng</b> — các kiểu ôn: thẻ lật, nghe, gõ chữ…</li>
     <li><b>Bài tập SBT</b> — bài tập sách, chấm tự động</li>
     <li><b>Lớp học trực tuyến</b> — vào phòng học cùng cô</li>
     <li><b>Thống kê & Tổng quan</b> — xem tiến bộ của bạn</li></ul>`},
  {ic:'🔁', t:'Quy trình học mỗi ngày', h:`<ol style="line-height:1.85;margin:0;padding-left:20px">
     <li><b>间隔复习</b> — ôn lại từ cũ (theo lịch cá nhân)</li>
     <li><b>今日新词</b> — học từ mới của bài</li>
     <li><b>SBT练习</b> — làm bài tập sách</li>
     <li><b>自由练习</b> — luyện tập tự chọn thêm</li></ol>
     <p class="muted" style="margin-top:8px;font-size:.88rem">Mẹo: 4 bước này ở ngay đầu trang chính, bấm vào là nhảy tới mục đó.</p>`},
  {sample:true, ic:'📇', t:'Thử một thẻ từ vựng', h:''},
  {ic:'🚀', t:'Sẵn sàng rồi!', h:`<p style="line-height:1.7">Bạn đã nắm cách dùng cơ bản. Hãy bắt đầu từ <b>间隔复习</b> hoặc học <b>今日新词</b> nhé. Có thể mở lại hướng dẫn này bất cứ lúc nào ở nút <b>❔</b> trên thanh trên cùng.</p>`}
];}
function obSampleHtml(){
  const w=obSampleWord();
  if(!OB.flipped){
    return `<div style="text-align:center;border:1px dashed #cfdaeb;border-radius:14px;padding:18px 10px">
      <div style="font-size:2.6rem;font-weight:800;font-family:'Baloo 2',sans-serif">${esc(w.hanzi)}</div>
      <div style="margin:10px 0">${audioBtns('w')}</div>
      <button id="ob-flip" style="margin-top:4px;padding:8px 16px;border-radius:10px;border:1px solid #2f6fd6;color:#2f6fd6;background:#eff6ff;cursor:pointer">Lật thẻ xem đáp án 👆</button>
    </div>`;
  }
  return `<div style="text-align:center;border:1px solid #bfe0cf;border-radius:14px;padding:16px 10px;background:#f3fbf6">
    <div style="font-size:1.9rem;font-weight:800;font-family:'Baloo 2',sans-serif">${esc(w.hanzi)} ${audioBtns('w')}</div>
    <div style="font-size:1.08rem;font-weight:700;color:#1b6fb3;margin-top:6px">${esc(w.pinyin)} · ${esc(POS_FULL[w.pos]||w.pos||'')}</div>
    <div style="font-size:1.04rem;margin:4px 0">${esc(w.vi)}</div>
    <div class="muted" style="font-size:.9rem;margin-top:6px">${esc(w.ex||'')} ${w.ex?audioBtns('ex'):''}<br>${esc(w.exVi||'')}</div>
  </div>`;
}
function obWireSample(){
  const w=obSampleWord();
  wireAudio(document.getElementById('ob-body'), w);
  const f=document.getElementById('ob-flip'); if(f)f.onclick=()=>{ OB.flipped=true; const b=document.getElementById('ob-body'); if(b){b.innerHTML=obSampleHtml(); obWireSample();} };
}
function showOnboarding(reopen){ OB={i:0,flipped:false,reopen:!!reopen}; renderOnboard(); }
function renderOnboard(){
  const steps=onboardSteps(); const s=steps[OB.i]; const last=OB.i===steps.length-1;
  const old=document.getElementById('ob-ov'); if(old)old.remove();
  const ov=document.createElement('div'); ov.id='ob-ov';
  ov.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(20,30,50,.55);display:flex;align-items:center;justify-content:center;padding:18px';
  const dots=steps.map((_,k)=>`<i style="width:8px;height:8px;border-radius:50%;background:${k===OB.i?'#2f6fd6':'#cfdaeb'};display:inline-block;margin:0 3px"></i>`).join('');
  ov.innerHTML=`<div style="background:#fff;border-radius:18px;max-width:440px;width:100%;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(20,30,60,.3);font-family:inherit;max-height:90vh;overflow:auto">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div style="font-size:1.7rem">${s.ic}</div>
      <button id="ob-skip" style="border:none;background:none;color:#8a98ad;cursor:pointer;font-size:.9rem">Bỏ qua ✕</button>
    </div>
    <h2 style="margin:8px 0 10px;font-size:1.22rem">${esc(s.t)}</h2>
    <div id="ob-body" style="font-size:.96rem;color:#394b63">${s.sample?obSampleHtml():s.h}</div>
    <div style="text-align:center;margin:16px 0 12px">${dots}</div>
    <div style="display:flex;gap:10px">
      <button id="ob-back" style="flex:1;padding:11px;border-radius:11px;border:1px solid #d5e0ee;background:#fff;cursor:pointer;${OB.i===0?'visibility:hidden':''}">← Quay lại</button>
      <button id="ob-next" style="flex:2;padding:11px;border-radius:11px;border:none;background:#2f6fd6;color:#fff;font-weight:700;cursor:pointer">${last?'Hoàn thành ✓':'Tiếp theo →'}</button>
    </div>
  </div>`;
  document.body.appendChild(ov);
  if(s.sample) obWireSample();
  document.getElementById('ob-skip').onclick=()=>{ markOnboarded(); ov.remove(); };
  document.getElementById('ob-back').onclick=()=>{ if(OB.i>0){OB.i--;OB.flipped=false;renderOnboard();} };
  document.getElementById('ob-next').onclick=()=>{ if(last){ markOnboarded(); ov.remove(); } else { OB.i++; OB.flipped=false; renderOnboard(); } };
}

/* ================= DANH SÁCH BÀI HỌC = DASHBOARD ================= */
function dueList(){return ALLWORDS.filter(w=>{const c=CARDS[w.id];return c&&isDue(c);});}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const POS_FULL={'đgt':'Động từ','dt':'Danh từ','tt':'Tính từ','trt':'Trạng từ','gt':'Giới từ','lt':'Lượng từ','đt':'Đại từ','pt':'Phó từ','lgt':'Liên từ','st':'Số từ','tht':'Thán từ','k':'Trợ từ'};
let DASH=null;
function dashInit(){
  DASH={ queue:shuffle(dueList().slice()).slice(0,15), i:0, wrong:false,
         session:{startedAt:now(),game:'review_dash',reviewed:0,correct:0,wrong:0,scope:'due'} };
}
function lpChk(id,st,val){const el=document.getElementById(id);if(!el)return;el.classList.remove('done','prog','todo');el.classList.add(st);const b=el.querySelector('.b');if(b)b.textContent=st==='done'?'✓':(st==='prog'?'●':'');const v=el.querySelector('.val');if(v)v.textContent=val;}
function lpStep(step,st){const stp=document.querySelector(`.xstep[data-step="${step}"]`);if(!stp)return;stp.classList.remove('done','cur');if(st==='done')stp.classList.add('done');else if(st==='prog')stp.classList.add('cur');const xn=stp.querySelector('.xn');if(xn)xn.textContent=st==='done'?'✓':(stp.dataset.n||xn.textContent);}
function pageLesson(id){
  STATE.lesson=id||STATE.lesson||(LESSONS[0]&&LESSONS[0].id);
  const lesson=LESSONS.find(l=>l.id===STATE.lesson)||LESSONS[0];
  if(!lesson){ shell(`<div class="card center muted">Chưa có dữ liệu bài học.</div>`); return; }
  const zh=lesson.title.split('·').pop().trim();
  const lesNo=LESSONS.indexOf(lesson)+1;
  if(!DASH) dashInit();
  // tiến độ bài: số từ của bài đã "học" (có card) & đã thuộc
  const lw=lesson.words; const lLearned=lw.filter(w=>CARDS[w.id]&&(CARDS[w.id].seen||0)>0).length; const lMastered=lw.filter(w=>masteryOf(w.id)>=5).length; const lUnseen=Math.max(0,lw.length-lLearned);
  const lessonTabs=LESSONS.map(l=>`<button class="xls ${l.id===lesson.id?'on':''}" data-les="${l.id}">Bài ${LESSONS.indexOf(l)+1}</button>`).join('');

  const main=`
    <div class="xhero" style="background-image:url(hsk3.jpg)">
      <div class="xhero-in">
        <div class="xcrumb">Khóa học › ${esc(STATE.courseId||'HSK3')} › <b>Bài ${lesNo}</b></div>
        <div class="xhero-t"><h1>${esc(STATE.courseId||'HSK3')} – Bài ${lesNo}: ${esc(zh)}</h1><button class="xplay" id="les-audio">▶</button></div>
        <div class="xhero-s">${esc(lesson.titleVi||'')}</div>
      </div>
    </div>

    <div class="xlswrap"><button class="xls-arrow" id="xls-prev" aria-label="Bài trước">‹</button><div class="xlstabs" id="xlstabs">${lessonTabs}</div><button class="xls-arrow" id="xls-next" aria-label="Bài tiếp">›</button></div>

    <div class="xcard xflowc">
      <div class="xflow-title" style="display:flex;align-items:baseline;gap:8px;font-weight:800;font-size:1.05rem;margin:0 0 10px">📋 Nhiệm vụ mỗi ngày <span style="font-weight:600;font-size:.85rem;opacity:.55">每日任务</span></div>
      <div class="xflow">
        <div class="xstep" data-step="ontap" data-n="1" style="cursor:pointer" title="Ôn tập từ cũ"><div class="xn">1</div><div><div class="zh">间隔复习</div><div class="vi">Ôn tập từ cũ</div></div></div>
        <div class="xstep" data-step="tumoi" data-n="2" style="cursor:pointer" title="Học từ mới của bài này"><div class="xn">2</div><div><div class="zh">今日新词</div><div class="vi">Từ mới bài này</div></div></div>
        <div class="xstep" data-step="sbt" data-n="3" style="cursor:pointer" title="Vào bài tập SBT"><div class="xn">3</div><div><div class="zh">SBT 练习</div><div class="vi">Bài tập sách</div></div></div>
        <div class="xstep" data-step="tuchon" data-n="4" style="cursor:pointer" title="Luyện tập tự chọn"><div class="xn">4</div><div><div class="zh">自由练习</div><div class="vi">Luyện tập tự chọn</div></div></div>
      </div>
    </div>

    <div class="xcard" id="sec-ontap">
      <div class="xsec"><div class="xsec-ic">🔁</div><h3>间隔复习 – Ôn tập từ cũ</h3><span class="xreq">📌 Bắt buộc</span></div>
      <p class="muted" style="margin:2px 0 0;font-size:.9rem">Ôn lại từ vựng theo lịch cá nhân hóa dựa trên kết quả học tập và mức độ ghi nhớ.</p>
      <div class="xstats4">
        <div class="xsc c-blue"><div class="si">🗂️</div><div><b id="st-today">0</b><span>từ trong lượt ôn</span></div></div>
        <div class="xsc c-green"><div class="si">🎯</div><div><b id="st-due">0</b><span>từ đến hạn ôn</span></div></div>
        <div class="xsc c-amber"><div class="si">⚠️</div><div><b id="st-weak">0</b><span>từ cần củng cố</span></div></div>
        <div class="xsc c-grey"><div class="si">🆕</div><div><b id="st-wait">0</b><span>từ chưa học</span></div></div>
      </div>
      <div class="xfc" id="dash-fc"></div>
    </div>`;

  const _ci=st=>st==='done'?'✓':(st==='prog'?'●':'');
  const _chk=(id,zh,vi,st,val)=>`<div class="xchk ${st}" id="${id}"><span class="b">${_ci(st)}</span><div class="lab"><span class="zh">${zh}</span><span class="sub">${vi}</span></div><span class="val">${val}</span></div>`;
  const dueNow=dueList().length; const anyLearned=ALLWORDS.some(w=>CARDS[w.id]);
  const stOntap=!anyLearned?'todo':(dueNow===0?'done':'prog');
  const stTumoi=lw.length===0?'todo':(lUnseen===0?'done':(lLearned>0?'prog':'todo'));
  const vOntap=stOntap==='done'?'Đã hoàn thành':(stOntap==='prog'?`Còn ${dueNow} từ`:'Chưa bắt đầu');
  const vTumoi=stTumoi==='done'?'Đã hoàn thành':(stTumoi==='prog'?'Đang học':'Chưa học');
  const railChk=_chk('chk-ontap','间隔复习','Ôn tập từ cũ',stOntap,vOntap)
    +_chk('chk-tumoi','今日新词','Từ mới bài này',stTumoi,vTumoi)
    +_chk('chk-sbt','SBT 练习','Bài tập sách','todo','Đang tải…')
    +_chk('chk-tuchon','自由练习','Luyện tập tự chọn','todo','Đang tải…');
  const rail=`
    <div class="xpanel">
      <h4><span class="pi">📈</span> Tiến độ học Bài ${lesNo} <a id="les-pct" class="${lLearned>=lw.length&&lw.length?'full100':''}">${Math.round(lLearned/Math.max(1,lw.length)*100)}%</a></h4>
      <div class="xpbar${lLearned>=lw.length&&lw.length?' full':''}" id="les-pbar"><i style="width:${Math.round(lLearned/Math.max(1,lw.length)*100)}%"></i></div>
      ${railChk}
    </div>
    <div class="xpanel">
      <h4><span class="pi">🫧</span> Tình trạng từ vựng của bạn</h4>
      <div class="xdonut-wrap">
        <div class="xdonut"><svg viewBox="0 0 42 42" width="118" height="118">
          <circle cx="21" cy="21" r="15.9" fill="none" stroke="#eef3f9" stroke-width="5"></circle>
          <circle id="dg" cx="21" cy="21" r="15.9" fill="none" stroke="#23b386" stroke-width="5" stroke-dasharray="0 100" stroke-dashoffset="25" stroke-linecap="round"></circle>
          <circle id="db" cx="21" cy="21" r="15.9" fill="none" stroke="#2f9fd6" stroke-width="5" stroke-dasharray="0 100" stroke-dashoffset="25" stroke-linecap="round"></circle>
          <circle id="da" cx="21" cy="21" r="15.9" fill="none" stroke="#f0a500" stroke-width="5" stroke-dasharray="0 100" stroke-dashoffset="25" stroke-linecap="round"></circle>
          <circle id="dw" cx="21" cy="21" r="15.9" fill="none" stroke="#b9c7d6" stroke-width="5" stroke-dasharray="0 100" stroke-dashoffset="25" stroke-linecap="round"></circle>
        </svg><div class="ctr"><b id="d-total">0</b><span>Từ vựng</span></div></div>
        <div class="xlegend">
          <div class="lg"><span class="dot" style="background:#23b386"></span>Đã ghi nhớ ổn định <b id="lg-g">0</b><small id="lg-gp">0%</small></div>
          <div class="lg"><span class="dot" style="background:#2f9fd6"></span>Đang ghi nhớ <b id="lg-b">0</b><small id="lg-bp">0%</small></div>
          <div class="lg"><span class="dot" style="background:#f0a500"></span>Cần củng cố <b id="lg-a">0</b><small id="lg-ap">0%</small></div>
          <div class="lg"><span class="dot" style="background:#b9c7d6"></span>Chưa học <b id="lg-w">0</b><small id="lg-wp">0%</small></div>
        </div>
      </div>
    </div>
    <div class="xpanel">
      <h4><span class="pi">🗓️</span> Lịch ôn tập sắp tới</h4>
      <div class="xsch"><span class="dot" style="background:#2f9fd6"></span><span class="d">Hôm nay</span><span class="v" id="sc0">0 từ</span></div>
      <div class="xsch"><span class="dot" style="background:#f0a500"></span><span class="d">Ngày mai</span><span class="v" id="sc1">0 từ</span></div>
      <div class="xsch"><span class="dot" style="background:#b9c7d6"></span><span class="d">Sau 2 ngày</span><span class="v" id="sc2">0 từ</span></div>
    </div>
    <div class="xtip"><h4>✨ Gợi ý cho bạn</h4><p id="tip-txt"></p></div>`;

  shell(main,rail);
  root.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>{STATE.lesson=b.dataset.les;pageLesson(b.dataset.les);});
  // Thanh bài học: 1 hàng ngang cuộn được + nút ‹ ›
  (function(){const strip=$('#xlstabs'),pv=$('#xls-prev'),nx=$('#xls-next');if(!strip)return;
    const upd=()=>{const max=strip.scrollWidth-strip.clientWidth-2;if(pv)pv.disabled=strip.scrollLeft<=2;if(nx)nx.disabled=strip.scrollLeft>=max;};
    const step=()=>Math.max(160,strip.clientWidth*0.8);
    if(pv)pv.onclick=()=>{strip.scrollBy({left:-step(),behavior:'smooth'});};
    if(nx)nx.onclick=()=>{strip.scrollBy({left:step(),behavior:'smooth'});};
    strip.addEventListener('scroll',upd,{passive:true});
    const on=strip.querySelector('.xls.on');if(on)on.scrollIntoView({inline:'center',block:'nearest'});
    setTimeout(upd,60);
  })();
  $('#les-audio')&&($('#les-audio').onclick=()=>toast('Audio bài học sẽ bổ sung sau nhé'));
  updateDashStats();
  renderDashCard();
  // 4 bước "Nhiệm vụ mỗi ngày" bấm được -> nhảy tới mục tương ứng
  root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
    const s=b.dataset.step;
    if(s==='ontap'){ const el=document.getElementById('sec-ontap'); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); }
    else if(s==='tumoi'){ reviewPickGame('lesson', STATE.lesson); }
    else if(s==='sbt'){ go('exercise'); }
    else if(s==='tuchon'){ go('practice'); }
  });
  // ---- Đồng bộ trạng thái thật cho 4 bước + bảng tiến độ ----
  lpStep('ontap',stOntap); lpStep('tumoi',stTumoi);
  (async()=>{
    let stSbt='todo', vSbt='Chưa hoàn thành';
    try{ const snap=await sbtCol().get(); const atts=snap.docs.map(d=>d.data()).filter(a=>Number(a.unit)===lesNo);
      if(atts.length){ const best=atts.reduce((m,a)=>Math.max(m,a.score100||0),0); stSbt='done'; vSbt=`Đã làm · ${best}/100`; } }catch(e){}
    lpChk('chk-sbt',stSbt,vSbt); lpStep('sbt',stSbt);
    let stTc='todo', vTc='Chưa hoàn thành';
    try{ const ss=await sessCol(STATE.code,STATE.sid).get();
      const n=ss.docs.filter(d=>(d.data().game||'')!=='review_dash').length;
      if(n>0){ stTc='done'; vTc=`Đã làm ${n} buổi`; } }catch(e){}
    lpChk('chk-tuchon',stTc,vTc); lpStep('tuchon',stTc);
  })();
  maybeOnboard();
}
function updateDashStats(){
  const s=vocabStates(); const due=dueList().length; const weak=s.a;
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  set('d-total',s.total);
  const segs=[['dg',s.g],['db',s.b],['da',s.a],['dw',s.wt]]; let off=25;
  segs.forEach(([id,v])=>{const el=document.getElementById(id);if(!el)return;const pct=s.total?v/s.total*100:0;
    el.setAttribute('stroke-dasharray',pct.toFixed(2)+' '+(100-pct).toFixed(2));el.setAttribute('stroke-dashoffset',off.toFixed(2));off=(off-pct+100)%100;});
  const pc=(v)=>s.total?Math.round(v/s.total*100)+'%':'0%';
  set('lg-g',s.g);set('lg-gp',pc(s.g));set('lg-b',s.b);set('lg-bp',pc(s.b));
  set('lg-a',s.a);set('lg-ap',pc(s.a));set('lg-w',s.wt);set('lg-wp',pc(s.wt));
  set('st-due',due);set('st-weak',weak);set('st-wait',s.wt);
  set('st-today',DASH?DASH.queue.length:Math.min(due,15));
  set('sc0',dueList().length+' từ');set('sc1',dueOnKey(keyPlus(1))+' từ');set('sc2',dueOnKey(keyPlus(2))+' từ');
  const tip=document.getElementById('tip-txt');
  if(tip){ tip.innerHTML = weak>0
    ? `Bạn có <b>${weak}</b> từ hay quên. Ôn kỹ trong <b>Trung tâm luyện tập</b> để củng cố nhé!`
    : (due>0?`Có <b>${due}</b> từ đến hạn ôn hôm nay. Hoàn thành lượt ôn để giữ tiến độ nhé!`:`Tuyệt vời! Hôm nay không còn từ đến hạn. Học <b>今日新词</b> để tiến xa hơn nhé!`); }
}
function renderDashCard(){
  const box=document.getElementById('dash-fc'); if(!box)return;
  if(!DASH||DASH.i>=DASH.queue.length){
    const n=DASH?DASH.session.reviewed:0, acc=n?Math.round(DASH.session.correct/n*100):0;
    box.innerHTML = n
      ? `<div class="xfc-done"><div class="big">${acc>=80?'🎉':'💪'}</div><h3>Hoàn thành lượt ôn!</h3>
          <p class="muted">Đã ôn <b>${n}</b> từ · đúng ngay <b>${acc}%</b></p>
          <button class="xbtn primary" id="fc-more">🔁 Ôn thêm lượt nữa</button></div>`
      : `<div class="xfc-done"><div class="big">☀️</div><h3>Hôm nay không có từ đến hạn ôn</h3>
          <p class="muted">Hàng đợi ôn ngắt quãng đang trống — chưa từ nào tới lịch kiểm tra lại. Bạn có thể <b>học từ mới</b> của bài, hoặc luyện thêm tuỳ chọn (không ảnh hưởng lịch ôn chính).</p>
          <button class="xbtn primary" id="fc-more">✨ Luyện tập thêm</button></div>`;
    const m=document.getElementById('fc-more'); if(m)m.onclick=()=>{DASH={queue:shuffle((dueList().length?dueList():ALLWORDS).slice()).slice(0,15),i:0,wrong:false,session:{startedAt:now(),game:'review_dash',reviewed:0,correct:0,wrong:0,scope:'due'}};renderDashCard();updateDashStats();};
    return;
  }
  const item=DASH.queue[DASH.i]; const w=item;
  DASH.wrong=false;
  const others=shuffle(ALLWORDS.filter(x=>x.id!==w.id).slice()).slice(0,3).map(x=>x.vi);
  const opts=shuffle([w.vi,...others]); const LT=['A','B','C','D'];
  box.innerHTML=`
    <div class="xfc-top"><span class="cnt">${DASH.i+1} / ${DASH.queue.length}</span>
      <div class="prog"><i style="width:${(DASH.i+1)/DASH.queue.length*100}%"></i></div></div>
    <div class="xfc-body">
      <div class="xfc-word">
        <div class="zh">${esc(w.hanzi)}</div>
        <div style="margin:6px 0 2px">${audioBtns('w')}</div>
        <div class="hint" id="fc-hint">Chọn nghĩa đúng để xem phiên âm &amp; ví dụ</div>
        <div id="fc-detail" hidden>
          <div class="py">${esc(w.pinyin)}</div>
          <div><span class="pos">${esc(POS_FULL[w.pos]||w.pos||'')}</span></div>
          <div class="mean">${esc(w.vi)}</div>
          <div class="ex"><span class="lbl">例句</span><span class="zhs">${esc(w.ex||'')}</span> ${w.ex?audioBtns('ex'):''}<span class="vis">${esc(w.exVi||'')}</span></div>
        </div>
      </div>
      <div class="xopts"><div class="ohd">Chọn nghĩa phù hợp</div><div id="fc-opts">
        ${opts.map((o,i)=>`<button class="xopt" data-v="${esc(o)}"><span class="k">${LT[i]}</span><span>${esc(o)}</span></button>`).join('')}
      </div></div>
    </div>
    <div class="xfc-fb" id="fc-fb"></div>
    <div class="xfc-act">
      <button class="xbtn ghost" id="fc-skip">🕒 Bỏ qua, ôn sau</button>
      <button class="xbtn primary" id="fc-next" disabled>Tiếp theo ›</button>
    </div>`;
  wireAudio(box, w);
  root.querySelectorAll('#fc-opts .xopt').forEach(btn=>btn.onclick=()=>dashPick(btn,btn.dataset.v,item));
  document.getElementById('fc-skip').onclick=()=>{ const c=getCard(w); c.due=keyPlus(1); saveCard(c); DASH.i++; renderDashCard(); updateDashStats(); };
  document.getElementById('fc-next').onclick=()=>{ DASH.i++; renderDashCard(); updateDashStats(); };
}
function getCard(w){ return CARDS[w.id] || {wid:w.id,lessonId:w.lessonId,reps:0,ease:2.3,interval:0,due:'',correct:0,wrong:0,seen:0,mastery:0}; }
function dashPick(btn,val,w){
  const fb=document.getElementById('fc-fb');
  if(val!==w.vi){ btn.classList.add('wrong'); btn.style.pointerEvents='none'; DASH.wrong=true;
    fb.className='xfc-fb no'; fb.innerHTML='❌ <b>Chưa đúng.</b>&nbsp;Thử lại nhé!'; return; }
  // ĐÚNG
  btn.classList.add('correct');
  root.querySelectorAll('#fc-opts .xopt').forEach(o=>o.style.pointerEvents='none');
  document.getElementById('fc-detail').hidden=false;
  document.getElementById('fc-hint').hidden=true;
  fb.className='xfc-fb ok'; fb.innerHTML='✅ <b>Chính xác!</b>&nbsp;'+esc(w.hanzi)+' ('+esc(w.pinyin)+'): '+esc(w.vi);
  document.getElementById('fc-next').disabled=false;
  // chấm & lưu Firestore (như game Chọn nghĩa)
  const c=getCard(w); c.wid=w.id; c.lessonId=w.lessonId;
  schedule(c, DASH.wrong?0:2);
  DASH.session.reviewed++; DASH.wrong?DASH.session.wrong++:DASH.session.correct++;
  saveCard(c);
  // lưu buổi ôn khi xong lượt
  if(DASH.i+1>=DASH.queue.length) flushDashSession();
  updateDashStats();
}
function flushDashSession(){
  if(!DASH||!DASH.session.reviewed||DASH.session._saved)return;
  DASH.session._saved=true;
  const s=DASH.session; s.endedAt=now(); s.dur=Math.round((s.endedAt-s.startedAt)/1000); s.week=weekOf(new Date());
  try{ if(FB_OK) sessCol(STATE.code,STATE.sid).add({startedAt:s.startedAt,endedAt:s.endedAt,dur:s.dur,week:s.week,game:s.game,reviewed:s.reviewed,correct:s.correct,wrong:s.wrong,scope:s.scope}); }catch(e){}
}

/* ================= TỪ VỰNG CỦA TÔI (từ yếu + đã học) ================= */
function pageMyWords(){
  const cards=Object.values(CARDS);
  const weak=cards.filter(isWeakCard).map(c=>WORDMAP[c.wid]).filter(Boolean);
  const mastered=cards.filter(c=>(c.mastery||0)>=5).map(c=>WORDMAP[c.wid]).filter(Boolean);
  const vrow=w=>`<div class="vrow"><div class="vtop"><span class="vh">${esc(w.hanzi)}</span><span class="vp">${esc(w.pinyin)}</span><span class="vpos">${esc(w.pos)}</span><span style="margin-left:auto">${mbar(masteryOf(w.id))}</span></div><div class="vvi">${esc(w.vi)}</div></div>`;
  shell(`
    <div class="xcard"><div class="spread"><h2>⭐ Từ vựng của tôi</h2><span class="pill">${cards.length} đã học</span></div>
      <p class="muted" style="margin-top:4px">Theo dõi từ bạn hay sai và từ đã nắm vững.</p></div>
    <div class="xcard"><div class="spread"><h3>⚠️ Cần củng cố (${weak.length})</h3>${weak.length?`<button class="xbtn primary sm" id="fixweak">🎯 Ôn ngay</button>`:''}</div>
      ${weak.length?`<div style="margin-top:10px">${weak.slice(0,40).map(vrow).join('')}</div>`:`<p class="muted" style="margin-top:8px">Chưa có từ nào bị sai nhiều — giỏi quá! 🌟</p>`}
    </div>
    <div class="xcard"><h3>💎 Đã nắm vững (${mastered.length})</h3>
      ${mastered.length?`<div style="margin-top:10px">${mastered.slice(0,60).map(vrow).join('')}</div>`:`<p class="muted" style="margin-top:8px">Hãy ôn tập để đưa từ lên mức thành thạo nhé!</p>`}
    </div>`);
  if(weak.length){const b=$('#fixweak');if(b)b.onclick=()=>startGameFromWords('mean',weak);}
}

/* ================= LỚP HỌC TRỰC TUYẾN (đang xây dựng) ================= */
function pageClassroom(){
  liveCleanup(); ensureLiveCss(); STATE._liveUnsub=[];
  let room=null, joined=false, lastIdx=-1, started=false;
  function speakCur(){ if(room&&room.status==='open'){ const q=(room.questions||[])[room.curIndex]; if(q)aiSpeak(q.zh); } }
  function paint(){
    if(!room||room.status!=='open'){
      shell(`<div class="xcard center" style="padding:40px 22px"><div class="big">🖥️</div><h2 style="margin-top:8px">Lớp Live</h2><p class="muted" style="max-width:420px;margin:10px auto 0">Chưa có buổi học nào đang diễn ra.<br>Vui lòng chờ giáo viên mở lớp.</p><span class="pill" style="margin-top:12px;display:inline-block">⏳ Đang chờ…</span></div>`);
      joined=false; return;
    }
    if(!joined){
      shell(`<div class="xcard" style="padding:0;overflow:hidden"><div class="live-join"><h2 style="margin:0">Lớp Live – ${esc(STATE.codeShort||STATE.code)}</h2><span class="chip g" style="margin-top:6px;display:inline-block">● Đang diễn ra</span><p style="margin-top:12px;font-size:1.15rem"><b>${esc(room.lessonTitle||'')}</b></p><p class="muted">${(room.questions||[]).length} câu luyện tập · GV ${esc(room.teacherName||'')}</p><button class="btn block" id="join" style="margin-top:14px">▶ Tham gia ngay</button></div></div>`);
      const j=$('#join'); if(j)j.onclick=async()=>{ try{ await partsCol(STATE.code).doc(STATE.sid).set({name:(ME&&ME.name)||'',state:'listening',answered:0,joinedAt:now()}); joined=true; started=false; paint(); }catch(e){ toast(authErr(e)); } };
      return;
    }
    if(!started){
      shell(`<div class="xcard" style="padding:0;overflow:hidden">
        <div class="live-head"><span><b>🔴 LIVE</b> · ${esc(STATE.codeShort||STATE.code)}</span><span class="muted">${esc(room.lessonTitle||'')}</span></div>
        <div class="live-progress">${LIVE_PHASES.map((p,i)=>`<span class="${i<=room.phaseIndex?'on':''}">${esc(p[0])}</span>`).join('')}</div>
        <div style="margin:12px">${liveStage(room.greeting||'准备好了吗？',{sign:'XiaoYu Class'})}</div>
        <div style="padding:0 12px 16px;text-align:center"><p class="muted" style="margin:4px 0 8px">Nghe cô giáo chào rồi bấm để bắt đầu nhé:</p><button class="btn block coral" id="ready">准备好了 ✅ Mình sẵn sàng</button></div>
      </div>`);
      setTimeout(()=>aiSpeak(room.greeting||'准备好了吗？'),300);
      const rb=$('#ready'); if(rb)rb.onclick=()=>{ started=true; lastIdx=room.curIndex; paint(); setTimeout(speakCur,350); };
      return;
    }
    const total=(room.questions||[]).length, q=(room.questions||[])[room.curIndex]||{};
    shell(`<div class="xcard" style="padding:0;overflow:hidden">
      <div class="live-head"><span><b>🔴 LIVE</b> · ${esc(STATE.codeShort||STATE.code)}</span><span class="muted">${esc(room.lessonTitle||'')}</span></div>
      <div class="live-progress">${LIVE_PHASES.map((p,i)=>`<span class="${i<=room.phaseIndex?'on':''}">${esc(p[0])}</span>`).join('')}</div>
      <div style="margin:12px">${liveStage('')}<div class="muted" style="text-align:center;margin-top:6px">Câu ${room.curIndex+1}/${total}</div></div>
      <div id="answerbox" style="padding:0 12px 14px"></div>
    </div>`);
    renderAnswer(q);
  }
  function renderAnswer(q){
    const box=$('#answerbox'); if(!box)return;
    const tools=`<div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap"><button class="btn sm" id="show-question">👁 Hiển thị câu hỏi</button><button class="btn sm" id="again">🔊 Nghe lại</button><button class="btn sm" id="slow">🐢 Nói chậm</button><button class="btn sm" id="dunno">❓ Không hiểu</button></div><div id="feedback" style="margin-top:10px"></div>`;
    if(q.type==='fill'){
      box.innerHTML=`${tools}<p class="muted" style="margin-top:8px;font-size:.84rem">✍️ <b>Câu điền từ</b> — gõ từ còn thiếu vào ô dưới:</p><input class="ansbox" id="typed" placeholder="Điền từ tiếng Trung"><button class="btn block" id="sendtyped" style="margin-top:8px">Gửi</button>`;
      $('#show-question').onclick=()=>{const st=document.getElementById('stage');const bubble=st&&st.querySelector('.live-bubble');if(!bubble)return;const visible=bubble.textContent===q.zh;bubble.textContent=visible?'':q.zh;$('#show-question').textContent=visible?'👁 Hiển thị câu hỏi':'🙈 Ẩn câu hỏi';}; $('#again').onclick=()=>aiSpeak(q.zh); $('#slow').onclick=()=>speakZh(q.zh,0.6); $('#dunno').onclick=showKeyword;
      $('#sendtyped').onclick=()=>{ const v=($('#typed').value||'').trim(); if(v)evaluate(q,v); };
      return;
    }
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    const canSpeak=SR||AI_BASE;
    box.innerHTML=`${tools}${canSpeak?`<button class="btn block coral" id="rec" style="margin-top:10px">🎤 Nhấn để trả lời (nói)</button><p class="muted" style="text-align:center;margin-top:6px;font-size:.8rem">Câu này cần trả lời bằng <b>giọng nói</b>.</p>`:`<p class="muted" style="margin-top:10px;font-size:.84rem;text-align:center">🎤 Câu này cần trả lời bằng <b>giọng nói</b>. Thiết bị hiện không thu được âm — hãy mở bằng <b>Chrome trên máy tính</b> rồi cho phép micro.</p>`}`;
    $('#show-question').onclick=()=>{const st=document.getElementById('stage');const bubble=st&&st.querySelector('.live-bubble');if(!bubble)return;const visible=bubble.textContent===q.zh;bubble.textContent=visible?'':q.zh;$('#show-question').textContent=visible?'👁 Hiển thị câu hỏi':'🙈 Ẩn câu hỏi';}; $('#again').onclick=()=>aiSpeak(q.zh); $('#slow').onclick=()=>speakZh(q.zh,0.6); $('#dunno').onclick=showKeyword;
    const rec=$('#rec'); if(rec)rec.onclick=()=>AI_BASE?aiRecord(q):startRec(q);
  }
  async function aiRecord(q){
    const btn=$('#rec');
    if(STATE._mr && STATE._mr.state==='recording'){ try{STATE._mr.stop();}catch(e){} return; }
    let stream; try{ stream=await navigator.mediaDevices.getUserMedia({audio:true}); }
    catch(e){ const fb=$('#feedback'); if(fb)fb.innerHTML='<div class="soft" style="padding:10px;font-size:.85rem">🎤 Không truy cập được micro. Hãy cho phép micro, hoặc mở bằng Chrome.</div>'; return; }
    let mr; try{ mr=new MediaRecorder(stream); }catch(e){ stream.getTracks().forEach(t=>t.stop()); return startRec(q); }
    STATE._mr=mr; const chunks=[];
    mr.ondataavailable=e=>{ if(e.data&&e.data.size)chunks.push(e.data); };
    mr.onstop=async()=>{ stream.getTracks().forEach(t=>t.stop()); liveSetState(''); if(STATE._recTimer){clearTimeout(STATE._recTimer);STATE._recTimer=null;}
      if(btn){btn.textContent='🎤 Nhấn để trả lời (nói)';btn.disabled=false;}
      const fb=$('#feedback'); if(fb)fb.innerHTML='<p class="muted" style="font-size:.85rem">⏳ Đang gửi & nhận dạng giọng nói…</p>';
      try{ let blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'}); let fname='a.wav';
        try{ blob=await blobToWav(blob); }catch(e){ fname='a.webm'; }
        const kb=Math.round(blob.size/1024);
        const fd=new FormData(); fd.append('file',blob,fname);
        const r=await fetch(AI_BASE.replace(/\/$/,'')+'/stt',{method:'POST',body:fd});
        if(!r.ok){ if(fb)fb.innerHTML='<div class="soft" style="padding:10px;font-size:.8rem">⚠️ Máy chủ nhận giọng lỗi HTTP '+r.status+' (âm '+kb+'KB). Thử lại.</div>'; return; }
        const d=await r.json(); const txt=(d.text||'').trim();
        if(!txt){ const dbg=d.raw?esc(JSON.stringify(d.raw)).slice(0,300):'(rỗng)'; if(fb)fb.innerHTML='<div class="soft" style="padding:10px;font-size:.76rem">⚠️ Chưa nhận ra lời (âm '+kb+'KB). Máy chủ trả: '+dbg+'</div>'; return; }
        evaluate(q,txt);
      }catch(e){ if(fb)fb.innerHTML='<div class="soft" style="padding:10px;font-size:.8rem">⚠️ Lỗi: '+esc(String(e&&e.message||e)).slice(0,160)+'</div>'; }
    };
    mr.start(); liveSetState('recording'); partsCol(STATE.code).doc(STATE.sid).update({state:'speaking'}).catch(()=>{});
    if(btn){btn.textContent='⏹ Đang ghi… nhấn để dừng & gửi';}
    const fb0=$('#feedback'); if(fb0)fb0.innerHTML='<p class="muted" style="font-size:.85rem">🔴 Đang ghi âm… nói xong bấm nút lần nữa để gửi.</p>';
    STATE._recTimer=setTimeout(()=>{ try{ if(mr.state==='recording')mr.stop(); }catch(e){} },60000);
  }
  function showKeyword(){ const b=$('#show-question'); if(b)b.click(); }
  function startRec(q){
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR)return;
    const rec=new SR(); STATE._rec=rec; rec.lang='zh-CN'; rec.interimResults=false; rec.maxAlternatives=1;
    const btn=$('#rec'); if(btn){btn.textContent='● Đang thu âm… (nói đi)';btn.disabled=true;}
    liveSetState('recording');
    partsCol(STATE.code).doc(STATE.sid).update({state:'speaking'}).catch(()=>{});
    rec.onresult=e=>{ const txt=(e.results[0][0].transcript)||''; evaluate(q,txt); };
    rec.onerror=()=>{ if(btn){btn.textContent='🎤 Nhấn để trả lời (nói)';btn.disabled=false;} liveSetState(''); const fb=$('#feedback'); if(fb)fb.innerHTML='<div class="soft" style="padding:10px;font-size:.85rem">🎤 Không thu được âm. Câu này cần trả lời bằng giọng nói — hãy mở web bằng <b>Chrome trên máy tính</b> và cho phép micro.</div>'; };
    rec.onend=()=>{ if(btn){btn.textContent='🎤 Nhấn để trả lời';btn.disabled=false;} const el=document.getElementById('stage'); if(el&&el.classList.contains('recording'))liveSetState(''); };
    try{ rec.start(); }catch(e){ if(btn){btn.textContent='🎤 Nhấn để trả lời';btn.disabled=false;} }
  }
  async function evaluate(q,transcript){
    const tgt=(q.requiredWords||[]).map(h=>({hanzi:h}));
    let used=null,correct=null,score=null,feedback='',reply='';
    if(q.type==='scene'){
      const n=x=>String(x||'').replace(/[\s，。！？、,.!?]/g,'').toLowerCase();
      const hit=(q.referenceAnswers||[]).some(a=>n(transcript).includes(n(a))||n(a).includes(n(transcript)));
      score=hit?10:0;correct=hit;used=hit;feedback=hit?'Tốt · Bạn đã nói đúng từ/cụm từ cần tìm.':'Cần cải thiện · Câu trả lời chưa khớp với đáp án được chấp nhận.';reply=hit?'回答正确！':'再听一听，试着说出目标词。';
    }
    if(AI_BASE&&q.type!=='scene'){
      const fb=$('#feedback'); if(fb)fb.innerHTML='<p class="muted" style="font-size:.85rem">⏳ AI đang chấm…</p>';
      try{
        const r=await fetch(AI_BASE.replace(/\/$/,'')+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q.zh,answer:transcript,targets:q.requiredWords||[],referenceAnswers:q.referenceAnswers||[],type:q.type})});
        const d=await r.json();
        if(typeof d.score==='number'){ score=Math.max(0,Math.min(10,Math.round(d.score))); correct=!!d.correct; used=!!d.usedTarget; feedback=(d.level?d.level+' · ':'')+(d.feedback||''); reply=d.reply_zh||feedback; }
      }catch(e){}
    }
    if(score===null){ const required=(q.requiredWords||[]);const hasRequired=!required.length||required.every(w=>transcript.includes(w));used=hasRequired;correct=transcript.trim().length>=2&&hasRequired;score=correct?7:4;feedback=correct?'Tương đối tốt · Câu trả lời đã đáp ứng yêu cầu cơ bản.':'Cần cải thiện · Hãy trả lời đầy đủ và sử dụng đúng từ được yêu cầu.';reply=feedback; }
    const box=$('#feedback'); if(box)box.innerHTML=`<div class="soft" style="padding:12px"><div class="muted" style="font-size:.85rem">Bạn nói: ${esc(transcript)}</div><div style="margin-top:6px">✅ ${esc(feedback)}</div><div style="margin-top:6px"><span class="pill jade">⭐ +${score} điểm</span></div></div>`;
    liveSetState(''); liveBadge('⭐ +'+score); setTimeout(()=>liveBadge(''),3200);
    setTimeout(()=>aiSpeak(reply),200);
    try{ await turnsCol(STATE.code).add({uid:STATE.sid,name:(ME&&ME.name)||'',qIndex:room.curIndex,qzh:q.zh,qType:q.type||'qa',referenceAnswers:q.referenceAnswers||[],transcript,score,correct,usedTarget:used,feedback,level:(feedback.split(' · ')[0]||''),at:now()}); }catch(e){}
    try{ await partsCol(STATE.code).doc(STATE.sid).update({state:'answered',answered:firebase.firestore.FieldValue.increment(1)}); }catch(e){}
  }
  STATE._liveUnsub.push(liveRef(STATE.code).onSnapshot(d=>{
    const prev=room; room=d.exists?d.data():null;
    const idxChanged=room&&room.status==='open'&&room.curIndex!==lastIdx;
    paint();
    if(joined&&room&&room.status==='open'&&idxChanged){ lastIdx=room.curIndex; setTimeout(speakCur,300); if(prev&&prev.curIndex!==room.curIndex)partsCol(STATE.code).doc(STATE.sid).update({state:'listening'}).catch(()=>{}); }
  }));
}
async function pageTest(){
  shell('<div class="xcard"><p class="muted">Đang tải bài kiểm tra…</p></div>');
  let tests=[],results={};
  try{ const q=await testsCol(STATE.code).get(); tests=q.docs.map(d=>({id:d.id,...d.data()})); }catch(e){}
  tests.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  try{ const r=await resCol(STATE.code,STATE.sid).get(); r.docs.forEach(d=>results[d.id]=d.data()); }catch(e){}
  let html=`<div class="xcard"><h2 style="margin:0">🧪 Kiểm tra</h2><p class="muted" style="margin-top:4px">Làm bài kiểm tra cô giao. Kết quả tự gửi về cho giáo viên.</p></div>`;
  if(!tests.length){
    html+=`<div class="xcard center" style="padding:30px"><div class="big">📝</div><p class="muted" style="margin-top:8px">Chưa có bài kiểm tra nào. Khi cô giao đề, bài sẽ hiện ở đây.</p></div>`;
  }else{
    html+='<div class="card">';
    tests.forEach(t=>{const r=results[t.id];const nq=(t.questions||[]).length;
      html+=`<div class="listbtn" style="cursor:default"><div class="spread"><div><b>${esc(t.title||'Bài kiểm tra')}</b><small class="muted" style="display:block">${nq} câu${t.lessonTitle?' · '+esc(t.lessonTitle):''}</small></div>`;
      if(r){ html+=`<span class="pill jade">${r.score==null?'Chờ chấm':('Điểm '+r.score+'/100')}</span>`; }
      else { html+=`<button class="btn sm do" data-id="${esc(t.id)}">Làm bài →</button>`; }
      html+='</div></div>';
    });
    html+='</div>';
  }
  shell(html);
  root.querySelectorAll('.do').forEach(b=>b.onclick=()=>{const t=tests.find(x=>x.id===b.dataset.id);if(t)takeTest(t);});
}
function takeTest(test){
  const qs=test.questions||[];
  let html=`<div class="xcard"><div class="spread"><h2 style="margin:0">${esc(test.title||'Bài kiểm tra')}</h2><button class="linklike" id="bk">← Thoát</button></div><p class="muted" style="margin-top:4px">${qs.length} câu · làm xong bấm Nộp bài.</p></div><div class="card" id="qbox">`;
  qs.forEach((q,i)=>{
    html+=`<div style="padding:12px 0;border-bottom:1px solid #eef2f7"><div style="font-weight:700;margin-bottom:8px">Câu ${i+1}. ${esc(q.q||'')}</div>`;
    if(q.type==='mc'||q.type==='tf'){
      const opts=q.type==='tf'?['Đúng','Sai']:(q.options||[]);
      html+=opts.map((o,j)=>`<label class="opt" style="display:block;cursor:pointer;margin:4px 0;text-align:left"><input type="radio" name="q${i}" value="${j}" style="margin-right:8px">${esc(o)}</label>`).join('');
    }else if(q.type==='fill'){
      html+=`<input class="ansbox fillin" data-i="${i}" placeholder="Nhập đáp án" style="width:100%">`;
    }else{
      html+=`<textarea class="fillin" data-i="${i}" rows="3" placeholder="Viết câu trả lời…" style="width:100%;padding:10px;border:1px solid #e2e8f1;border-radius:9px;font:inherit"></textarea><small class="muted">Câu tự luận — giáo viên sẽ chấm.</small>`;
    }
    html+='</div>';
  });
  html+=`</div><button class="btn block" id="submit" style="margin-top:14px">Nộp bài</button>`;
  shell(html);
  $('#bk').onclick=()=>go('test');
  $('#submit').onclick=()=>{
    const ans=qs.map((q,i)=>{
      if(q.type==='mc'||q.type==='tf'){const sel=root.querySelector(`input[name="q${i}"]:checked`);return sel?+sel.value:null;}
      const el=root.querySelector(`.fillin[data-i="${i}"]`);return el?el.value.trim():'';
    });
    submitTest(test,ans);
  };
}
async function submitTest(test,ans){
  const qs=test.questions||[];
  const norm=s=>(s==null?'':s).toString().trim().toLowerCase().replace(/\s+/g,' ');
  let earned=0,autoMax=0,hasEssay=false;
  const detail=qs.map((q,i)=>{const pts=q.points||1;let ok=null;
    if(q.type==='mc'||q.type==='tf'){autoMax+=pts;ok=(ans[i]===q.answer);if(ok)earned+=pts;}
    else if(q.type==='fill'){autoMax+=pts;const acc=(q.accept||[q.answer]).map(norm);ok=acc.includes(norm(ans[i]));if(ok)earned+=pts;}
    else{hasEssay=true;}
    return {ok};});
  const score=autoMax?Math.round(earned/autoMax*100):null;
  const rec={tid:test.id,title:test.title||'Bài kiểm tra',score,earned,autoMax,answers:ans,hasEssay,graded:!hasEssay,submittedAt:now()};
  try{ await resCol(STATE.code,STATE.sid).doc(test.id).set(rec); }catch(e){ toast('Lưu kết quả lỗi: '+authErr(e)); }
  let html=`<div class="xcard center" style="padding:28px"><div class="big">${score==null?'📝':score>=80?'🎉':score>=50?'👍':'💪'}</div><h2 style="margin-top:6px">${score==null?'Đã nộp bài!':'Điểm của bạn: '+score+'/100'}</h2>${hasEssay?'<p class="muted">Có câu tự luận — giáo viên sẽ chấm và cập nhật điểm.</p>':''}</div><div class="card"><h3>Chi tiết</h3>`;
  qs.forEach((q,i)=>{const d=detail[i];const mark=d.ok==null?'·':d.ok?'✅':'❌';
    html+=`<div style="padding:8px 0;border-bottom:1px solid #eef2f7"><div style="font-weight:600">${mark} Câu ${i+1}. ${esc(q.q||'')}</div>`;
    if(q.type==='mc')html+=`<div class="muted" style="font-size:.86rem">Đáp án đúng: ${esc((q.options||[])[q.answer]||'')}</div>`;
    else if(q.type==='tf')html+=`<div class="muted" style="font-size:.86rem">Đáp án đúng: ${q.answer===0?'Đúng':'Sai'}</div>`;
    else if(q.type==='fill')html+=`<div class="muted" style="font-size:.86rem">Đáp án: ${esc(q.answer||'')}</div>`;
    html+='</div>';
  });
  html+='</div><button class="btn block" id="done" style="margin-top:14px">Xong</button>';
  shell(html);
  $('#done').onclick=()=>go('test');
}
function pageHome(){
  const learned=Object.keys(CARDS).length;
  const due=dueList().length;
  const mastered=ALLWORDS.filter(w=>masteryOf(w.id)>=5).length;
  shell(`
    <div class="card" style="padding:0;overflow:hidden">
      <div class="apphero"><div class="spread">
        <div><p>Chào ${esc(ME.name)} 👋</p><h1 style="font-size:1.7rem;margin-top:4px">Giữ lửa nào!</h1></div>
        <div class="center"><div style="font-size:2.3rem">🔥</div><div class="big" style="line-height:1">${ME.streak||0}</div><span class="muted" style="font-weight:800">ngày</span></div>
      </div></div>
    </div>
    ${ME._newday?`<div style="margin:12px 0"><span class="pill coral">+1 giữ chuỗi hôm nay! ${CONGRATS[Math.floor(Math.random()*CONGRATS.length)]}</span></div>`:''}
    <div class="card">
      <div class="grid cols3">
        <div class="stat"><b>${due}</b><span>CẦN ÔN</span></div>
        <div class="stat"><b>${learned}</b><span>ĐÃ HỌC</span></div>
        <div class="stat"><b>${mastered}/${TOTAL_WORDS}</b><span>ĐÃ THUỘC</span></div>
      </div>
      <button class="btn block ${due?'coral':''}" id="rev" style="margin-top:16px;${due?'':'opacity:.6'}">${due?`🔁 Ôn ${due} từ đến hạn`:'✅ Hôm nay không có từ đến hạn'}</button>
      <button class="btn block ghost" id="learn" style="margin-top:10px">📖 Vào List từ vựng</button>
    </div>
    <div class="card">
      <h3>📚 Học / ôn theo bài</h3>
      <div class="grid" style="margin-top:10px">
        ${LESSONS.map(l=>{const tot=l.words.length;const done=l.words.filter(w=>CARDS[w.id]).length;const mas=l.words.filter(w=>masteryOf(w.id)>=5).length;
          return `<button class="listbtn" data-les="${l.id}"><div class="spread"><span style="font-weight:800">${esc(l.title)}</span><span class="pill ${mas===tot?'jade':''}">${done}/${tot}${mas?` · 💎${mas}`:''}</span></div></button>`;}).join('')}
      </div>
    </div>`);
  $('#rev').onclick=()=> dueList().length?startGame('flash','due',null):toast('Chưa có từ đến hạn — học bài mới nhé!');
  $('#learn').onclick=()=>go('list');
  root.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>{PRAC.lid=b.dataset.les;PRAC.scope='lesson';go('practice');});
}

/* ================= LIST TỪ VỰNG ================= */
let LIST_SORT='lesson', LIST_Q='';
function pageList(){
  shell(`
    <div class="card">
      <div class="spread"><h2>📖 List từ vựng</h2><span class="pill">${TOTAL_WORDS} từ</span></div>
      <div class="field ico" style="margin:14px 0 10px"><span class="ic">🔍</span><input id="q" placeholder="Tìm 汉字 / pinyin / nghĩa…" value="${esc(LIST_Q)}" style="padding-left:42px"></div>
      <div class="seg"><button data-s="lesson" class="${LIST_SORT==='lesson'?'on':''}">Theo bài</button><button data-s="abc" class="${LIST_SORT==='abc'?'on':''}">ABC (pinyin)</button></div>
    </div>
    <div id="vlist"></div>`);
  $('#q').oninput=e=>{LIST_Q=e.target.value;drawList();};
  root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{LIST_SORT=b.dataset.s;root.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x===b));drawList();});
  drawList();
}
function drawList(){
  const box=$('#vlist'); if(!box)return;
  const q=LIST_Q.trim().toLowerCase(), qn=normPinyin(q);
  let ws=ALLWORDS.filter(w=> !q || w.hanzi.includes(q) || normPinyin(w.pinyin).includes(qn) || (w.vi||'').toLowerCase().includes(q));
  if(LIST_SORT==='abc') ws=[...ws].sort((a,b)=>normPinyin(a.pinyin)<normPinyin(b.pinyin)?-1:1);
  if(!ws.length){box.innerHTML=`<div class="card center muted">Không tìm thấy từ nào 🤔</div>`;return;}
  let cur=null, html='';
  ws.forEach(w=>{
    if(LIST_SORT==='lesson' && w.lessonId!==cur){cur=w.lessonId; html+=`<h3 style="margin:18px 4px 8px;color:var(--ink);text-shadow:0 1px 10px rgba(255,255,255,.7)">${esc(w.lessonTitle)}</h3>`;}
    const lv=masteryOf(w.id);
    const exHi=esc(w.ex).replace(esc(w.hanzi),`<b>${esc(w.hanzi)}</b>`);
    html+=`<div class="vrow">
      <div class="vtop"><span class="vh">${esc(w.hanzi)}</span><span class="vp">${esc(w.pinyin)}</span><span class="vpos">${esc(w.pos)}</span><span style="margin-left:auto">${mbar(lv)}</span></div>
      <div class="vvi">${esc(w.vi)}</div>
      <div class="vex">${exHi}<br><span style="opacity:.85">${esc(w.exVi)}</span></div>
    </div>`;
  });
  box.innerHTML=html;
}

/* ================= ÔN TỪ VỰNG ================= */
let REVIEW_RANGE={from:null,to:null};
function pageReview(){
  const currentIdx=STATE.lesson?LESSONS.findIndex(l=>l.id===STATE.lesson):-1;
  const availableLessons=currentIdx>=0?LESSONS.slice(0,currentIdx+1):LESSONS;
  if(!REVIEW_RANGE.from) REVIEW_RANGE.from=availableLessons[0]?.id||null;
  if(!REVIEW_RANGE.to) REVIEW_RANGE.to=availableLessons[availableLessons.length-1]?.id||null;
  if(!availableLessons.some(l=>l.id===REVIEW_RANGE.from)) REVIEW_RANGE.from=availableLessons[0]?.id||null;
  if(!availableLessons.some(l=>l.id===REVIEW_RANGE.to)) REVIEW_RANGE.to=availableLessons[availableLessons.length-1]?.id||null;
  const rangeOptions=availableLessons.map(l=>`<option value="${l.id}">${esc(l.title)}</option>`).join('');
  shell(`
    <div class="card">
      <h2>🎮 Ôn từ vựng</h2>
      <p class="muted" style="margin-top:4px">Chọn phạm vi rồi chọn kiểu chơi. Mọi game cùng tính vào một mức thành thạo cho mỗi từ.</p>
      <label style="margin-top:14px">Phạm vi ôn</label>
      <select id="scope">
        <option value="due">🔁 Từ đến hạn hôm nay (${dueList().length})</option>
        <option value="all">🌊 Tất cả ${TOTAL_WORDS} từ</option>
        <option value="range">📚 Chọn phạm vi nhiều bài</option>
        ${LESSONS.map(l=>`<option value="les:${l.id}">${esc(l.title)} (${l.words.length})</option>`).join('')}
      </select>
      <div id="review-range" style="margin-top:12px;display:none">
        <div class="grid cols2">
          <div><label for="review-from">Từ bài</label><select id="review-from" style="width:100%">${rangeOptions}</select></div>
          <div><label for="review-to">Đến bài</label><select id="review-to" style="width:100%">${rangeOptions}</select></div>
        </div>
        <p class="muted" style="font-size:.82rem;margin:7px 0 0">Chỉ cho chọn đến bài hiện tại đã mở trong danh sách bài học. Ví dụ: Bài 1–5 sẽ không lấy từ Bài 6.</p>
      </div>
    </div>
    <div class="card">
      <h3>Chọn kiểu chơi</h3>
      <div class="grid cols2" style="margin-top:12px">
        <div class="gamecard" data-g="flash"><div class="gi">📇</div><b>Thẻ lật (A)</b><small>Nhìn Hán, nghe âm → nhớ nghĩa</small></div>
        <div class="gamecard" data-g="listen"><div class="gi">🎧</div><b>Nghe → gõ chữ (B)</b><small>Nghe âm, ẩn Hán → gõ 汉字</small></div>
        <div class="gamecard" data-g="pinyin"><div class="gi">🔤</div><b>Gõ pinyin</b><small>Nhìn Hán, gõ pinyin</small></div>
        <div class="gamecard" data-g="hanzi"><div class="gi">✍️</div><b>Gõ chữ Hán</b><small>Nghe nghĩa, gõ 汉字</small></div>
        <div class="gamecard" data-g="mean"><div class="gi">🎯</div><b>Chọn nghĩa</b><small>Trắc nghiệm nghĩa tiếng Việt</small></div>
      </div>
    </div>`);
  const scopeSel=$('#scope');
  const rangeBox=$('#review-range');
  const fromSel=$('#review-from'),toSel=$('#review-to');
  if(fromSel)fromSel.value=REVIEW_RANGE.from;
  if(toSel)toSel.value=REVIEW_RANGE.to;
  if(scopeSel)scopeSel.onchange=()=>{if(rangeBox)rangeBox.style.display=scopeSel.value==='range'?'block':'none';};
  if(fromSel)fromSel.onchange=()=>{REVIEW_RANGE.from=fromSel.value; if(LESSONS.findIndex(l=>l.id===REVIEW_RANGE.from)>LESSONS.findIndex(l=>l.id===REVIEW_RANGE.to))REVIEW_RANGE.to=REVIEW_RANGE.from; pageReview(); $('#scope').value='range'; $('#review-range').style.display='block';};
  if(toSel)toSel.onchange=()=>{REVIEW_RANGE.to=toSel.value; if(LESSONS.findIndex(l=>l.id===REVIEW_RANGE.to)<LESSONS.findIndex(l=>l.id===REVIEW_RANGE.from))REVIEW_RANGE.from=REVIEW_RANGE.to; pageReview(); $('#scope').value='range'; $('#review-range').style.display='block';};
  root.querySelectorAll('[data-g]').forEach(c=>c.onclick=()=>{
    const v=scopeSel.value; let scope='all',lid=null,opts={};
    if(v==='due')scope='due';
    else if(v==='all')scope='all';
    else if(v==='range'){scope='range';lid=REVIEW_RANGE.from;opts.rangeTo=REVIEW_RANGE.to;}
    else {scope='lesson';lid=v.slice(4);}
    startGame(c.dataset.g,scope,lid,opts);
  });
}
function reviewPickGame(scope,lid){ // Học từ mới: giữ đúng thứ tự xuất hiện trong giáo trình
  startGame('flash',scope,lid,{preserveOrder:true,mode:'new-vocabulary'});
}

function buildQueue(scope,lid,rangeTo,opts){
  let words=[];
  if(scope==='due') words=dueList();
  else if(scope==='lesson'){ const l=LESSONS.find(x=>x.id===lid); words=l?l.words.map(w=>WORDMAP[w.id]):[]; }
  else if(scope==='range'){ const a=LESSONS.findIndex(x=>x.id===lid); const b=LESSONS.findIndex(x=>x.id===rangeTo); if(a<0||b<0)return []; words=LESSONS.slice(Math.min(a,b),Math.max(a,b)+1).flatMap(l=>l.words.map(w=>WORDMAP[w.id])); }
  else if(scope==='weak'){ words=ALLWORDS.filter(w=>{const c=CARDS[w.id]; return c&&isWeakCard(c);}); }
  else words=ALLWORDS.slice();
  // Ôn tập có thể xáo trộn; học từ mới giữ nguyên thứ tự trong vocab.js.
  if(!(opts&&opts.preserveOrder)){
    for(let i=words.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[words[i],words[j]]=[words[j],words[i]];}
  }
  return words.map(w=>({w, card: CARDS[w.id]||{wid:w.id,lessonId:w.lessonId,reps:0,ease:2.3,interval:0,due:'',correct:0,wrong:0,seen:0,mastery:0}}));
}
const GAME_NAMES={flash:'Thẻ lật',listen:'Nghe → gõ chữ',pinyin:'Gõ pinyin',hanzi:'Gõ chữ Hán',mean:'Chọn nghĩa'};

/* ================= TRUNG TÂM LUYỆN TẬP (练习中心 — mục 7) ================= */
let PRAC={scope:'lesson', lid:null, from:null, to:null, bankType:null};
function lessonNumber(id){ const m=String(id||'').match(/^L(\d+)$/); return m?Number(m[1]):0; }
async function runPublishedBankQuestion(q){
  const type=q.type||'';
  const practiceKey=({translate_zh_vi:'translate-zhvi',translate_vi_zh:'translate-vizh',sentence_order:'sentence-order',compose_sentence:'compose',read_aloud:'read-aloud'})[type]||type;
  const cfg=practiceSetting(practiceKey);
  const title=({dictation:'Nghe chép chính tả',translate_zh_vi:'Dịch Trung → Việt',translate_vi_zh:'Dịch Việt → Trung',cloze:'Điền từ',sentence_order:'Sắp xếp câu',compose_sentence:'Đặt câu',read_aloud:'Luyện đọc'})[type]||'Bài tập';
  const prompt=q.prompt||q.targetText||'';
  const answerRef=q.referenceAnswer||q.targetText||'';
  const linkedWord=(q.wordIds||[]).map(id=>WORDMAP[id]).find(Boolean)||ALLWORDS.find(w=>w.hanzi===q.targetText)||null;
  const appendLinkedWord=()=>{if(linkedWord){const block=document.createElement('div');block.className='xy-answer-word-block';block.innerHTML=answerWordBlock(linkedWord);fb.appendChild(block);}};
  const isRead=type==='read_aloud';
  const input=isRead?'':`<textarea id="bank-student-answer" class="ansbox" rows="3" style="width:100%;margin-top:12px" placeholder="${type==='dictation'?'Nghe và nhập chữ Hán':type==='translate_zh_vi'?'Nhập bản dịch tiếng Việt':'Nhập câu trả lời'}"></textarea>`;
  shell(`<div class="card" style="max-width:850px;margin:0 auto">
    <div class="spread"><span class="pill">${esc(title)}</span><button class="linklike" id="bank-student-back">← Quay lại</button></div>
    <h2 style="margin-top:14px">${esc(prompt)}</h2>
    ${q.audioText&&cfg.audio?`<div class="row" style="gap:8px;margin-top:10px"><button class="btn sm" id="bank-student-audio">🔊 Nghe câu hỏi</button>${cfg.slowAudio?'<button class="btn sm btn-light" id="bank-student-audio-slow">🐢 Nghe chậm</button>':''}</div>`:''}
    ${isRead?`<div class="soft" style="padding:14px;margin-top:12px"><b>Đọc câu sau:</b><div style="font-size:1.5rem;margin-top:8px">${esc(q.targetText||prompt)}</div><p class="muted">Nghe mẫu, ghi âm bằng công cụ ghi âm của thiết bị hoặc đọc thành tiếng rồi tự đối chiếu.</p></div>`:input}
    <div id="bank-student-feedback" style="margin-top:12px"></div>
    <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="bank-student-check">${isRead?'Hiện đáp án tham khảo':'Kiểm tra'}</button></div>
  </div>`);
  $('#bank-student-back').onclick=()=>pagePractice();
  const playBankAudio=slow=>{const text=q.audioText||q.targetText||'';if(text)playSmartAudio(AI_BASE.replace(/\/$/,'')+'/tts?text='+encodeURIComponent(text),text,slow);};
  const aud=$('#bank-student-audio'); if(aud)aud.onclick=()=>playBankAudio(false);
  const audSlow=$('#bank-student-audio-slow'); if(audSlow)audSlow.onclick=()=>playBankAudio(true);
  if(cfg.audio&&cfg.autoPlay&&q.audioText)playBankAudio(false);
  $('#bank-student-check').onclick=async()=>{
    const btn=$('#bank-student-check');btn.disabled=true;
    const answer=$('#bank-student-answer')?.value.trim()||'';
    const fb=$('#bank-student-feedback');
    if(!isRead&&!answer){btn.disabled=false;toast('Bạn hãy nhập câu trả lời trước');return;}
    if(isRead){
      fb.innerHTML=`<div class="soft" style="padding:12px"><b>Đáp án tham khảo:</b><div style="font-size:1.25rem;margin-top:6px">${esc(answerRef)}</div><p class="muted">${esc(q.explanation||'Hãy tự đối chiếu nội dung, độ rõ và thanh điệu.')}</p></div>`;
      appendLinkedWord();btn.textContent='Đã xem đáp án';return;
    }
    const exact=(q.acceptedAnswers||[]).some(x=>String(x).replace(/\s/g,'')===answer.replace(/\s/g,'')) || (!!answerRef&&answer.replace(/\s/g,'')===answerRef.replace(/\s/g,''));
    if(['dictation','cloze','sentence_order'].includes(type)){
      fb.innerHTML=`<div class="opt ${exact?'ok':'no'}">${exact?'✓ Chính xác':'Cần đối chiếu'}<div style="margin-top:6px"><b>Đáp án tham khảo:</b> ${esc(answerRef)}</div></div>`;
      appendLinkedWord();btn.textContent='Đã kiểm tra';return;
    }
    try{
      const task=type==='translate_zh_vi'?'zhvi':type==='translate_vi_zh'?'vizh':'';
      let resp;
      if(task){
        resp=await fetch(AI_BASE+'/evaluate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task,source:prompt,answer,meaning:answerRef})});
      }else if(type==='compose_sentence' && q.targetText){
        resp=await fetch(AI_BASE+'/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({word:q.targetText,sentence:answer,scene:prompt})});
      }
      if(resp&&resp.ok){
        const data=await resp.json();
        fb.innerHTML=`<div class="soft" style="padding:12px"><b>Kết quả AI ${data.score!=null?'· '+esc(data.score)+'/10':''}</b><p style="margin:6px 0">${esc(data.feedback||data.level||'Đã nhận kết quả')}</p>${data.suggestion?`<p><b>Gợi ý:</b> ${esc(data.suggestion)}</p>`:''}<p><b>Đáp án tham khảo:</b> ${esc(answerRef)}</p></div>`;
      }else{
        fb.innerHTML=`<div class="soft" style="padding:12px"><b>Chưa chấm được tự động.</b><p>${esc(answerRef)}</p><p class="muted">${esc(q.explanation||'Bạn hãy tự đối chiếu với đáp án tham khảo.')}</p></div>`;
      }
    }catch(e){
      fb.innerHTML=`<div class="soft" style="padding:12px"><b>Không kết nối được hệ thống chấm.</b><p>Đáp án tham khảo: ${esc(answerRef)}</p></div>`;
    }
    appendLinkedWord();
    btn.textContent='Đã kiểm tra';
  };
}

function normalizePracticeType(type){
  return ({translate_zh_vi:'translate-zhvi',translate_vi_zh:'translate-vizh',sentence_order:'sentence-order',compose_sentence:'compose',read_aloud:'read-aloud',dictation:'dictation'})[type]||type||'other';
}
function practiceTypeMeta(type){
  const map={
    mean:['Chọn nghĩa','Nhận diện từ vựng','🎯','#EAF4FF','#2F76B7','rabbit-pose-1.png'],
    flash:['Thẻ lật','Ghi nhớ chữ Hán, pinyin và nghĩa','📇','#FFF0F3','#C45E83','rabbit-pose-2.png'],
    listen:['Nghe → gõ chữ','Nghe âm thanh và nhập chữ Hán','🎧','#EAF8F2','#398B68','rabbit-pose-3.png'],
    hanzi:['Gõ chữ Hán','Nhìn nghĩa và nhập chữ Hán','✍️','#FFF5E6','#B47A2C','rabbit-pose-4.png'],
    pinyin:['Gõ pinyin','Luyện ghi nhớ phiên âm','🔤','#F2EDFF','#8063B5','rabbit-pose-1.png'],
    dictation:['Nghe chép chính tả','Nghe và ghi lại nội dung','🎧','#E8F7F7','#398B91','rabbit-pose-2.png'],
    'translate-zhvi':['Dịch Trung → Việt','Hiểu và chuyển nghĩa câu tiếng Trung','🇨🇳','#EAF2FF','#3975B8','rabbit-pose-3.png'],
    'translate-vizh':['Dịch Việt → Trung','Diễn đạt câu tiếng Việt bằng tiếng Trung','🇻🇳','#FFF1E8','#C77746','rabbit-pose-4.png'],
    cloze:['Điền từ vào câu','Chọn từ phù hợp với ngữ cảnh','🧩','#F2F7E9','#78934B','rabbit-pose-1.png'],
    'sentence-order':['Sắp xếp từ thành câu','Rèn trật tự từ trong câu','🧱','#F0EEFF','#7568B7','rabbit-pose-2.png'],
    compose:['Đặt câu','Vận dụng từ vựng để tự tạo câu','✍️','#FFF0F3','#C45E83','rabbit-pose-3.png'],
    'read-aloud':['Luyện đọc','Nghe mẫu và luyện đọc theo','🎙️','#EAF8F2','#398B68','rabbit-pose-4.png'],
    recognize:['Nhận diện nghĩa','Nhận biết nghĩa trong ngữ cảnh','💡','#FFF7E5','#B18431','rabbit-pose-1.png']
  };
  return map[type]||[String(type||'Bài luyện tập'),'Luyện tập theo nội dung giáo viên phát hành','📘','#EEF4FA','#52718D','rabbit-pose-2.png'];
}
function buildVocabPracticeQuestions(){
  const out=[];
  const specs=[
    ['mean',w=>`Từ “${w.hanzi}” có nghĩa tiếng Việt là gì?`,w=>w.vi,w=>[]],
    ['flash',w=>`Hãy ghi lại nghĩa tiếng Việt của từ “${w.hanzi}”.`,w=>w.vi,w=>[]],
    ['listen',w=>'Nghe âm thanh và nhập chữ Hán.',w=>w.hanzi,w=>[w.hanzi]],
    ['hanzi',w=>`Nhập chữ Hán tương ứng với nghĩa: ${w.vi}`,w=>w.hanzi,w=>[]],
    ['pinyin',w=>`Nhập pinyin có dấu thanh của từ: ${w.hanzi}`,w=>w.pinyin,w=>[]],
    ['recognize',w=>`Viết nghĩa tiếng Việt của từ: ${w.hanzi}`,w=>w.vi,w=>[]]
  ];
  specs.forEach(([type,prompt,answer,accepted])=>ALLWORDS.forEach(w=>out.push({id:`VOCAB-${type}-${w.id}`,type,prompt:prompt(w),referenceAnswer:answer(w),acceptedAnswers:[answer(w)],audioText:type==='listen'?w.hanzi:'',targetText:w.hanzi,wordIds:[w.id],lessonIds:[w.lessonId],sourceType:'vocab-derived',createdAt:0})));
  return out;
}
function groupPublishedPracticeSets(items){
  const grouped={};
  items.forEach(q=>{const type=normalizePracticeType(q.type);(grouped[type]||(grouped[type]=[])).push(q);});
  const out=[];
  Object.entries(grouped).forEach(([type,arr])=>{
    arr.sort((a,b)=>String(a.lessonIds?.[0]||'').localeCompare(String(b.lessonIds?.[0]||''))||Number(a.createdAt||0)-Number(b.createdAt||0)||String(a.id).localeCompare(String(b.id)));
    for(let i=0;i<arr.length;i+=20){const chunk=arr.slice(i,i+20);out.push({id:`${type}-${Math.floor(i/20)+1}`,type,number:Math.floor(i/20)+1,items:chunk,total:chunk.length,complete:chunk.length===20});}
  });
  return out;
}
async function loadStudentPracticeData(){
  const [aSnap,pSnap,nSnap,gSnap]=await Promise.all([
    clsRef(STATE.code).collection('practiceAttempts').where('uid','==',STATE.sid).get().catch(()=>({docs:[]})),
    clsRef(STATE.code).collection('practiceAssignments').where('targetUid','in',['all',STATE.sid]).get().catch(()=>({docs:[]})),
    clsRef(STATE.code).collection('studentNotifications').where('uid','==',STATE.sid).get().catch(()=>({docs:[]})),
    clsRef(STATE.code).collection('manualGrading').where('uid','==',STATE.sid).get().catch(()=>({docs:[]}))
  ]);
  return {attempts:aSnap.docs.map(d=>({id:d.id,...d.data()})),assignments:pSnap.docs.map(d=>({id:d.id,...d.data()})).filter(a=>a.targetUid===STATE.sid||a.targetUid==='all'),notifications:nSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)),manualGrades:gSnap.docs.map(d=>({id:d.id,...d.data()}))};
}
async function pagePractice(){
  ACTIVE_PRACTICE_TYPE=null;
  const lessons=LESSONS;
  let publishedBank=[];
  try{if(STATE.code){const ss=await practiceSettingsRef(STATE.code).get();PRACTICE_SETTINGS=ss.exists?(ss.data().types||{}):{};}}catch(e){console.warn(e);}
  try{if(STATE.code){const snap=await bankCol(STATE.code).where('status','==','published').get();publishedBank=snap.docs.map(d=>({id:d.id,...d.data()}));}}catch(e){console.warn('Không tải được câu hỏi đã phát hành',e);}
  let practiceData={attempts:[],assignments:[],notifications:[],manualGrades:[]};
  try{practiceData=await loadStudentPracticeData();}catch(e){console.warn('Không tải được tiến độ luyện tập',e);}
  // Ưu tiên bài có từ vựng đã được học/đã ôn gần nhất; nếu chưa có tiến độ thì dùng bài đang mở.
  const latestStudiedLesson=[...lessons].reverse().find(l=>(l.words||[]).some(w=>CARDS[w.id]&&Number(CARDS[w.id].seen||0)>0));
  if(!PRAC.lid||!lessons.some(l=>l.id===PRAC.lid))PRAC.lid=(latestStudiedLesson&&latestStudiedLesson.id)||STATE.lesson||(lessons[0]&&lessons[0].id)||null;
  const currentIndex=Math.max(0,lessons.findIndex(l=>l.id===PRAC.lid));
  const maxLesson=lessons[currentIndex]||lessons[0];
  if(!PRAC.from||!lessons.some(l=>l.id===PRAC.from))PRAC.from=lessons[0]?.id||null;
  if(!PRAC.to||!lessons.some(l=>l.id===PRAC.to))PRAC.to=maxLesson?.id||null;
  // Cho phép chọn toàn bộ bài đã có trong giáo trình, không khóa theo bài đang mở.
  const selectableLessons=lessons;
  const options=selectableLessons.map(l=>`<option value="${l.id}">${esc(l.title)}</option>`).join('');
  const scopes=[{k:'lesson',t:'Bài hiện tại'},{k:'range',t:'Chọn khoảng bài'},{k:'weak',t:'Nội dung thường sai'},{k:'all',t:'Tất cả bài đã học'}];
  // Chuẩn hóa lựa chọn cũ nếu học viên từng chọn mục '3 bài gần nhất' đã bỏ.
  if(PRAC.scope==='recent')PRAC.scope='lesson';
  const groups=[
    {t:'A · Nhận diện từ',games:[{g:'mean',ic:'🎯',t:'Chọn nghĩa',d:'Ôn nghĩa từ vựng trong bài học'},{g:'flash',ic:'📇',t:'Thẻ lật',d:'Ôn chữ Hán, pinyin và nghĩa'}]},
    {t:'B · Luyện nghe',games:[{g:'listen',ic:'🎧',t:'Nghe → gõ chữ',d:'Ôn nghe và nhận diện chữ Hán'}]},
    {t:'C · Luyện viết',games:[{g:'hanzi',ic:'✍️',t:'Gõ chữ Hán',d:'Ôn viết chữ theo nghĩa'},{g:'pinyin',ic:'🔤',t:'Gõ pinyin',d:'Ôn phiên âm theo từ đã học'}]}
  ];
  // Question Bank chỉ cấp dữ liệu cho nhóm bài mở rộng; không trộn với trò ôn tập theo bài.
  const lessonReviewTypes=new Set(['mean','flash','listen','hanzi','pinyin']);
  const assignmentSets=groupPublishedPracticeSets(publishedBank.concat(buildVocabPracticeQuestions()));
  const sets=groupPublishedPracticeSets(publishedBank.filter(q=>!lessonReviewTypes.has(normalizePracticeType(q.type))));
  // Danh mục D được khai báo cố định để giao diện luôn đầy đủ, không phụ thuộc Question Bank đã có dữ liệu hay chưa.
  const bankTypes=['dictation','translate-zhvi','translate-vizh','cloze','sentence-order','compose','read-aloud','recognize'];
  const bankTypeCards=bankTypes.map(type=>{
    const m=practiceTypeMeta(type),typeSets=sets.filter(x=>x.type===type);
    const total=typeSets.reduce((n,x)=>n+x.total,0);
    return `<button class="xy-type-card xy-bank-type-card" data-bank-type="${esc(type)}" style="--type-bg:${m[3]};--type-accent:${m[4]}"><span class="xy-type-emoji">${m[2]}</span><b>${esc(m[0])}</b><small>${esc(m[1])}</small><span class="xy-bank-type-count">${typeSets.length} bộ · ${total} câu</span><span class="xy-type-action">Xem các bộ <span>→</span></span></button>`;
  }).join('');
  const selectedType=PRAC.bankType;
  const selectedSets=selectedType?sets.filter(x=>x.type===selectedType):[];
  const selectedMeta=selectedType?practiceTypeMeta(selectedType):null;
  const setCards=selectedSets.map(set=>{
    const m=practiceTypeMeta(set.type),history=practiceData.attempts.filter(a=>a.setId===set.id),done=history.length;
    const latest=history.sort((a,b)=>(b.completedAt||0)-(a.completedAt||0))[0];
    const pct=latest?100:0;
    return `<button class="xy-set-card" data-set-id="${esc(set.id)}" style="--set-bg:${m[3]};--set-accent:${m[4]}"><span class="xy-set-icon">${m[2]}</span><span class="xy-set-type">${esc(m[0])}</span><b>Bộ ${set.number}</b><small>${set.total}/20 câu hỏi${set.complete?'':' · Chưa đủ 20 câu'}</small><span class="xy-set-progress"><i style="width:${pct}%"></i></span><small>${done?`${done} lượt làm · Điểm gần nhất ${latest?.officialScore??latest?.score??'—'}/100`:'Chưa làm'}</small></button>`;
  }).join('');
  const assignmentCards=practiceData.assignments.map(a=>{
    const set=assignmentSets.find(x=>x.id===a.setId),attempt=practiceData.attempts.find(x=>x.assignmentId===a.id);
    return `<div class="xy-assignment-row"><div><b>${esc(a.title||`${a.typeLabel||'Bài luyện tập'} · Bộ ${a.setNumber||1}`)}</b><small>${esc(a.teacherName||'Giáo viên')} · ${a.dueAt?`Hạn ${new Date(a.dueAt).toLocaleDateString('vi-VN')}`:'Không giới hạn hạn nộp'}</small></div><span class="pill ${attempt?'g':'y'}">${attempt?'Đã hoàn thành':'Bắt buộc'}</span>${set?`<button class="btn sm" data-assignment="${esc(a.id)}" data-set="${esc(set.id)}">${attempt?'Xem / làm lại':'Bắt đầu'}</button>`:'<small class="muted">Nội dung hiện không còn được phát hành</small>'}</div>`;
  }).join('');
  const displayName=(ME&&ME.name)||(auth?.currentUser?.displayName)||'bạn';
  const bankContent=selectedType?`
    <div class="xy-bank-detail-head"><button class="linklike" id="bank-type-back">← Tất cả dạng luyện tập</button><div><span class="xy-eyebrow">LUYỆN TẬP MỞ RỘNG</span><h3>${esc(selectedMeta[0])}</h3><p>${selectedSets.length} bộ · ${selectedSets.reduce((n,x)=>n+x.total,0)} câu hỏi đã phát hành</p></div></div>
    ${selectedSets.length?`<div class="xy-set-grid">${setCards}</div>`:'<div class="xy-empty-state"><b>Chưa có bộ câu hỏi</b><p>Giáo viên cần phát hành câu hỏi cho dạng bài này.</p></div>'}`:`
    <div class="xy-section-heading"><div><span class="xy-eyebrow">D · LUYỆN TẬP MỞ RỘNG</span><h3>📚 Chọn dạng bài mở rộng</h3><p>Chọn dạng bài để xem các bộ 20 câu. Những dạng chưa có dữ liệu vẫn được giữ sẵn và sẽ cập nhật khi giáo viên phát hành câu hỏi.</p></div><span class="pill">${publishedBank.filter(q=>!lessonReviewTypes.has(normalizePracticeType(q.type))).length} câu</span></div>
    <div class="xy-practice-type-grid">${bankTypeCards}</div>`;
  shell(`<div class="xy-practice-page">
    <section class="xy-practice-hero"><div><span class="xy-eyebrow">XIAOYU CHINESE · PRACTICE STUDIO</span><h2>Xin chào, ${esc(displayName)}! 👋</h2><p>Hôm nay mình cùng luyện thêm một chút nhé. Mỗi lần thực hành là một bước tiến bộ.</p><div class="xy-practice-hero-stats"><span><b>${sets.length}</b> bộ mở rộng</span><span><b>${practiceData.attempts.length}</b> lượt đã làm</span><span><b>${practiceData.assignments.length}</b> bài được giao</span></div></div></section>
    ${practiceData.notifications.length?`<section class="xy-practice-section xy-notification-panel"><div class="xy-section-heading"><h3>🔔 Thông báo của bạn</h3></div>${practiceData.notifications.slice(0,5).map(n=>{const g=practiceData.manualGrades.find(x=>x.id===n.requestId);return `<div class="xy-assignment-row"><div><b>${esc(n.title||'Thông báo')}</b><small>${esc(n.message||'')} · ${n.createdAt?new Date(n.createdAt).toLocaleString('vi-VN'):''}</small>${g&&g.status==='graded'?`<small><b>Điểm giáo viên: ${g.teacherScore}/100</b> · ${esc(g.teacherComment||'')}</small>`:''}</div>${n.type==='manual_grading_result'?'<span class="pill g">Đã có kết quả</span>':''}</div>`;}).join('')}</section>`:''}
    ${practiceData.assignments.length?`<section class="xy-practice-section"><div class="xy-section-heading"><div><span class="xy-eyebrow">TEACHER ASSIGNMENTS</span><h3>📌 Bài tập bắt buộc</h3></div><span class="pill y">${practiceData.assignments.filter(a=>!practiceData.attempts.some(x=>x.assignmentId===a.id)).length} chưa hoàn thành</span></div><div class="xy-assignment-list">${assignmentCards}</div></section>`:''}
    <section class="xy-practice-section"><div class="xy-section-heading"><div><span class="xy-eyebrow">A–C · ÔN TẬP THEO BÀI HỌC</span><h3>🎲 Luyện tập từ vựng</h3><p>Chọn phạm vi bài học rồi sử dụng các hoạt động ôn tập. Những hoạt động này không bị chia thành bộ câu hỏi cố định.</p></div></div>
      <div class="xy-scope-panel"><b>1. Chọn phạm vi kiến thức</b><div class="seg" id="prac-scope">${scopes.map(x=>`<button data-s="${x.k}" class="${PRAC.scope===x.k?'on':''}">${x.t}</button>`).join('')}</div><div id="prac-current-lesson" class="xy-current-lesson-picker" style="margin-top:12px" ${PRAC.scope==='lesson'?'':'hidden'}><label for="prac-lesson">Chọn bài học</label><select id="prac-lesson" class="ansbox" style="width:100%">${options}</select><small class="muted">Mặc định là bài mới nhất đã có tiến độ học. Bạn có thể chọn bài khác trong danh sách.</small></div><div id="prac-range" style="margin-top:12px" ${PRAC.scope==='range'?'':'hidden'}><div class="grid cols2"><div><label for="prac-from">Từ bài</label><select id="prac-from" class="ansbox" style="width:100%">${options}</select></div><div><label for="prac-to">Đến bài</label><select id="prac-to" class="ansbox" style="width:100%">${options}</select></div></div></div><p class="muted" id="prac-scope-note">${practiceScopeDescription(PRAC.scope,PRAC.lid,PRAC.from,PRAC.to)}</p></div>
      ${groups.map(gr=>`<div class="xy-practice-group"><h4>${gr.t}</h4><div class="xy-practice-type-grid">${gr.games.map(x=>{const m=practiceTypeMeta(x.g);return `<button class="xy-type-card" data-g="${x.g}" style="--type-bg:${m[3]};--type-accent:${m[4]}"><span class="xy-type-emoji">${x.ic}</span><img src="assets/rabbits/${m[5]}" alt="" loading="lazy"><b>${x.t}</b><small>${x.d}</small><span class="xy-type-action">Luyện ngay <span>→</span></span></button>`;}).join('')}</div></div>`).join('')}
    </section>
    <section class="xy-practice-section xy-bank-section">${bankContent}</section>
    <section class="xy-practice-section"><div class="xy-section-heading"><div><span class="xy-eyebrow">LEARNING HISTORY</span><h3>📈 Lịch sử luyện tập</h3></div></div>${practiceData.attempts.length?`<div class="xy-attempt-list">${practiceData.attempts.sort((a,b)=>(b.completedAt||0)-(a.completedAt||0)).slice(0,12).map(a=>`<div><div><b>${esc(a.typeLabel||a.type||'Bài luyện tập')} ${a.setNumber?`· Bộ ${a.setNumber}`:''}</b><small>${a.completedAt?new Date(a.completedAt).toLocaleString('vi-VN'):'—'} · ${a.total||0} câu · ${a.correct||0} đúng</small></div><strong>${a.officialScore??a.score??'—'}/100</strong></div>`).join('')}</div>`:'<p class="muted">Bạn chưa có lượt luyện tập nào được lưu.</p>'}</section>
  </div>`);
  const fromEl=$('#prac-from'),toEl=$('#prac-to'),lessonEl=$('#prac-lesson');if(fromEl)fromEl.value=PRAC.from;if(toEl)toEl.value=PRAC.to;if(lessonEl)lessonEl.value=PRAC.lid;
  if(lessonEl)lessonEl.onchange=()=>{PRAC.lid=lessonEl.value;pagePractice();};
  root.querySelectorAll('#prac-scope [data-s]').forEach(b=>b.onclick=()=>{PRAC.scope=b.dataset.s;pagePractice();});
  if(fromEl)fromEl.onchange=()=>{PRAC.from=fromEl.value;if(lessonNumber(PRAC.from)>lessonNumber(PRAC.to))PRAC.to=PRAC.from;pagePractice();};
  if(toEl)toEl.onchange=()=>{PRAC.to=toEl.value;if(lessonNumber(PRAC.to)<lessonNumber(PRAC.from))PRAC.from=PRAC.to;pagePractice();};
  root.querySelectorAll('.xy-type-card[data-g]').forEach(c=>c.onclick=()=>{const cfg=practiceQueueScope();if(!cfg)return toast('Phạm vi bài học không hợp lệ');startGame(c.dataset.g,cfg.scope,cfg.from||cfg.lid,{noSchedule:true,mode:'practice',rangeTo:cfg.to});});
  root.querySelectorAll('.xy-bank-type-card[data-bank-type]').forEach(c=>c.onclick=()=>{PRAC.bankType=c.dataset.bankType;pagePractice();});
  const back=$('#bank-type-back');if(back)back.onclick=()=>{PRAC.bankType=null;pagePractice();};
  root.querySelectorAll('.xy-set-card').forEach(b=>b.onclick=()=>{const set=sets.find(x=>x.id===b.dataset.setId);if(set)runPracticeSet(set,null);});
  root.querySelectorAll('[data-assignment]').forEach(b=>b.onclick=()=>{let set=assignmentSets.find(x=>x.id===b.dataset.set);const a=practiceData.assignments.find(x=>x.id===b.dataset.assignment);if(set){if(a.questionIds?.length){const byId=new Map(set.items.map(q=>[q.id,q]));set={...set,items:a.questionIds.map(id=>byId.get(id)).filter(Boolean)};}runPracticeSet(set,a);}else toast('Không tìm thấy bộ luyện tập tương ứng');});
}
async function runPracticeSet(set,assignment){
  const questions=set.items.slice();let index=0,answers=[],startedAt=Date.now(),activeMs=0,lastActivity=Date.now();
  const noteActivity=()=>{const t=Date.now();activeMs+=Math.min(60000,Math.max(0,t-lastActivity));lastActivity=t;};
  ['pointerdown','keydown','input'].forEach(ev=>document.addEventListener(ev,noteActivity,true));
  const type=set.type;const m=practiceTypeMeta(type);const pendingManualRequests=[];const activeTracker=beginActiveTracker();const activityRef=await logLearningActivity({eventType:'practice_set',title:`${m[0]} · Bộ ${set.number}`,activityType:type,setId:set.id,setNumber:set.number,assignmentId:assignment?.id||null,required:!!assignment,startedAt,status:'in_progress',totalQuestions:questions.length});
  const label=m[0];
  function draw(){
    if(index>=questions.length)return finish();
    const q=questions[index],prompt=q.prompt||q.targetText||'Câu hỏi';
    const hasAudio=!!q.audioText;
    shell(`<div class="xy-set-runner" style="--set-bg:${m[3]};--set-accent:${m[4]}"><div class="xy-runner-head"><button class="linklike" id="set-exit">← Thoát</button><span>${esc(label)} · Bộ ${set.number}</span><b>${index+1}/${questions.length}</b></div><div class="progressbar"><i style="width:${Math.round(index/questions.length*100)}%"></i></div><div class="xy-runner-card"><span class="pill">Câu ${index+1}</span><h2>${esc(prompt)}</h2>${hasAudio?'<button class="btn btn-light" id="set-audio">🔊 Nghe câu hỏi</button>':''}<textarea id="set-answer" class="ansbox" rows="4" placeholder="Nhập câu trả lời của bạn..."></textarea><div id="set-feedback"></div><button class="btn block" id="set-check">Kiểm tra câu trả lời</button></div></div>`);
    $('#set-exit').onclick=()=>{if(confirm('Thoát bộ luyện tập? Tiến độ chưa hoàn thành sẽ được lưu là đã tạm dừng.')){const endedAt=Date.now(),activeSeconds=activeTracker.stop();['pointerdown','keydown','input'].forEach(ev=>document.removeEventListener(ev,noteActivity,true));if(activityRef)activityRef.update({endedAt,activeSeconds,elapsedSeconds:Math.round((endedAt-startedAt)/1000),answered:answers.filter(Boolean).length,answers:answers.filter(Boolean),status:'paused'}).catch(()=>{});pagePractice();}};
    const au=$('#set-audio');if(au)au.onclick=()=>playSmartAudio(AI_BASE.replace(/\/$/,'')+'/tts?text='+encodeURIComponent(q.audioText),q.audioText,false);
    $('#set-check').onclick=async()=>{
      const btn=$('#set-check'),answer=$('#set-answer').value.trim();if(!answer)return toast('Bạn hãy nhập câu trả lời trước nhé');btn.disabled=true;btn.textContent='Đang kiểm tra…';
      let score=null,feedback='',aiGraded=false,correct=false;
      const ref=q.referenceAnswer||q.targetText||'';
      try{
        if(type==='translate-zhvi'||type==='translate-vizh'){
          const task=type==='translate-zhvi'?'zhvi':'vizh';const r=await fetch(AI_BASE+'/evaluate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task,source:q.prompt,answer,meaning:ref})});if(r.ok){const d=await r.json();if(d.score!=null){score=Math.max(0,Math.min(100,Math.round(Number(d.score)*10)));feedback=d.feedback||d.level||'';aiGraded=true;}}
        }else if(type==='compose'&&q.targetText){const r=await fetch(AI_BASE+'/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({word:q.targetText,sentence:answer,scene:q.prompt})});if(r.ok){const d=await r.json();if(d.score!=null){score=Math.max(0,Math.min(100,Math.round(Number(d.score)*10)));feedback=d.feedback||d.level||'';aiGraded=true;}}}
      }catch(e){feedback='Chưa kết nối được AI; bạn có thể đối chiếu đáp án tham khảo.';}
      if(!aiGraded){correct=(q.acceptedAnswers||[]).concat(ref?[ref]:[]).some(x=>String(x).replace(/\s/g,'')===answer.replace(/\s/g,''));score=correct?100:0;feedback=correct?'Đáp án khớp với đáp án được chấp nhận.':'Hãy đối chiếu với đáp án tham khảo.';}
      answers[index]={questionId:q.id,prompt,answer,referenceAnswer:ref,score,aiScore:aiGraded?score:null,feedback,aiGraded,correct:aiGraded?score>=70:correct,type:q.type||type};
      $('#set-feedback').innerHTML=`<div class="xy-answer-feedback"><b>${aiGraded?'Điểm AI':'Kết quả đối chiếu'}: ${score}/100</b><p>${esc(feedback)}</p><div><b>Đáp án tham khảo:</b> ${esc(ref||'Chưa có')}</div>${aiGraded?'<button type="button" class="linklike" id="request-manual">Nhờ giáo viên chấm thủ công</button>':''}</div>`;
      const manual=$('#request-manual');if(manual)manual.onclick=async()=>{manual.disabled=true;const id=await submitManualGradeRequest(set,assignment,q,answers[index]);if(id)pendingManualRequests.push(id);else manual.disabled=false;};
      btn.textContent=index===questions.length-1?'Hoàn thành bộ luyện tập':'Câu tiếp theo →';btn.disabled=false;btn.onclick=()=>{btn.onclick=null;index++;draw();};
    };
  }
  async function finish(){
    const correct=answers.filter(a=>a&&a.correct).length,total=answers.length,score=total?Math.round(answers.reduce((n,a)=>n+(a?.score||0),0)/total):0;const completedAt=Date.now(),activeSeconds=activeTracker.stop();
    const doc={uid:STATE.sid,studentName:(ME&&ME.name)||auth?.currentUser?.displayName||'',setId:set.id,setNumber:set.number,type,typeLabel:label,lessonIds:[...new Set(questions.flatMap(q=>q.lessonIds||[]))],assignmentId:assignment?.id||null,required:!!assignment,answers,total,correct,score,startedAt,completedAt,durationMs:completedAt-startedAt,activeDurationMs:activeSeconds*1000};
    ['pointerdown','keydown','input'].forEach(ev=>document.removeEventListener(ev,noteActivity,true));
    try{const attemptRef=await clsRef(STATE.code).collection('practiceAttempts').add(doc);for(const requestId of pendingManualRequests){await clsRef(STATE.code).collection('manualGrading').doc(requestId).update({attemptDocId:attemptRef.id});}if(assignment)await clsRef(STATE.code).collection('practiceAssignments').doc(assignment.id).collection('submissions').doc(STATE.sid).set({uid:STATE.sid,attemptId:attemptRef.id,score,completedAt,status:'submitted'},{merge:true});if(activityRef)await activityRef.update({attemptId:attemptRef.id,endedAt:completedAt,activeSeconds,elapsedSeconds:Math.round((completedAt-startedAt)/1000),answered:total,correct,wrong:total-correct,score,status:'completed'});}catch(e){console.error(e);toast('Không lưu được kết quả. Kiểm tra quyền Firestore rồi thử lại.');return;}
    shell(`<div class="xy-set-result"><span class="xy-eyebrow">PRACTICE COMPLETED</span><h2>Bạn đã hoàn thành Bộ ${set.number}! 🎉</h2><strong>${score}/100</strong><p>${correct}/${total} câu đạt theo tiêu chí hiện tại</p><div class="xy-result-actions"><button class="btn" id="set-again">Làm lại bộ này</button><button class="btn btn-light" id="set-back">Về trung tâm luyện tập</button></div><div class="xy-result-details">${answers.map((a,i)=>`<div><b>Câu ${i+1}</b><span>${a.officialScore??a.score??'—'}/100</span><small>${esc(a.prompt)}</small><p>${esc(a.answer)}</p></div>`).join('')}</div></div>`);
    $('#set-again').onclick=()=>runPracticeSet(set,assignment);$('#set-back').onclick=()=>pagePractice();
  }
  draw();
}
async function submitManualGradeRequest(set,assignment,q,result,extra={}){
  try{
    const data={...extra,uid:STATE.sid,studentName:(ME&&ME.name)||auth?.currentUser?.displayName||'',classCode:STATE.code,assignmentId:assignment?.id||null,setId:set.id,setNumber:set.number,type:set.type,typeLabel:practiceTypeMeta(set.type)[0],questionId:q.id,questionPrompt:q.prompt||'',studentAnswer:result.answer,referenceAnswer:result.referenceAnswer,aiScore:result.aiScore,aiFeedback:result.feedback,status:'pending',createdAt:Date.now()};
    const ref=await clsRef(STATE.code).collection('manualGrading').add(data);
    await clsRef(STATE.code).collection('teacherNotifications').add({uid:STATE.sid,studentName:data.studentName,type:'manual_grading_request',requestId:ref.id,title:'Có bài mới cần chấm',message:`${data.studentName||'Học viên'} gửi yêu cầu chấm ${data.typeLabel}.`,read:false,createdAt:Date.now()}).catch(e=>console.warn('Không tạo được thông báo giáo viên',e));
    toast('Đã gửi yêu cầu chấm thủ công');return ref.id;
  }catch(e){console.error(e);toast('Chưa gửi được yêu cầu. Vui lòng thử lại.');return null;}
}

// Cầu nối để module SBT dùng chung quy trình gửi yêu cầu chấm thủ công.
window.XYRequestSbtManualGrade = async ({unit, questionNumber, word, scene, answer, aiScore, feedback, attemptDocId}) => {
  const set={id:`sbt-unit-${unit}`,number:unit,type:'compose'};
  const q={id:`sbt-${unit}-compose-${questionNumber}`,prompt:`Bài tập SBT ${unit} – Câu ${questionNumber}: Đặt câu với từ “${word}”.${scene?` Bối cảnh tranh: ${scene}`:''}`};
  return submitManualGradeRequest(set,null,q,{
    answer:answer||'',
    aiScore:aiScore!==null&&aiScore!==undefined&&aiScore!==''&&Number.isFinite(Number(aiScore))?Number(aiScore):null,
    feedback:feedback||'Chưa có nhận xét từ AI.',
    referenceAnswer:''
  },{source:'sbt',sbtAttemptId:attemptDocId||null,sbtUnit:Number(unit),sbtQuestionNumber:Number(questionNumber)});
};

function practiceScopeDescription(scope,lid,from,to){
  if(scope==='lesson'){const l=LESSONS.find(x=>x.id===lid);return `Đang chọn: ${l?l.title:'bài hiện tại'}.`;}
  if(scope==='range')return `Đang chọn: ${from||'—'} đến ${to||'—'}.`;
  if(scope==='weak')return 'Đang chọn: các từ đã có lịch sử trả lời sai.';
  return 'Đang chọn: toàn bộ bài đã học.';
}
function practiceQueueScope(){
  const idx=Math.max(0,LESSONS.findIndex(l=>l.id===PRAC.lid));
  const learned=LESSONS.slice(0,idx+1);
  if(PRAC.scope==='lesson')return {scope:'lesson',lid:PRAC.lid};
  if(PRAC.scope==='weak')return {scope:'weak',lid:null};
  if(PRAC.scope==='all')return {scope:'range',from:learned[0]?.id,to:learned[learned.length-1]?.id};
  if(PRAC.scope==='range')return {scope:'range',from:PRAC.from,to:PRAC.to};
  return null;
}


function setStudyMode(on){
  document.body.classList.toggle('xy-study-mode',!!on);
  root.classList.toggle('xy-study-mode',!!on);
  if(on){ window.scrollTo(0,0); }
}

/* ================= BÀI TẬP MỞ RỘNG THEO TEMPLATE ================= */
function startTemplatePractice(kind, sourceWords){
  const ACTIVE_TYPE=kind; ACTIVE_PRACTICE_TYPE=kind; const cfg=practiceSetting(kind);
  const words=(sourceWords||[]).filter(w=>w&&w.hanzi&&w.vi);
  if(!words.length)return toast('Không có từ phù hợp trong phạm vi đã chọn');
  const shuffle=a=>{const x=a.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
  const take=shuffle(words).slice(0,Math.min(10,words.length));
  const labels={recognize:'Nhận diện nghĩa',dictation:'Nghe chép chính tả · 听写',pinyin:'Viết pinyin',cloze:'Điền từ vào câu', 'translate-zhvi':'Dịch Trung → Việt','translate-vizh':'Dịch Việt → Trung','sentence-order':'Sắp xếp từ thành câu',compose:'Đặt câu với từ mục tiêu','read-aloud':'Ghi âm và luyện đọc'};
  let index=0,correct=0,completed=0,checked=false,streak=0,mediaRecorder=null,recordedChunks=[],recordingUrl=null,stream=null,templateAnswers=[];const templateStartedAt=Date.now(),templateTracker=beginActiveTracker();const templateActivityPromise=logLearningActivity({eventType:'template_practice',title:labels[kind]||kind,activityType:kind,startedAt:templateStartedAt,status:'in_progress',required:false,lessonId:STATE.lesson});
  const cleanupRecording=()=>{try{if(mediaRecorder&&mediaRecorder.state==='recording')mediaRecorder.stop();}catch(e){}try{if(stream)stream.getTracks().forEach(t=>t.stop());}catch(e){}try{if(recordingUrl)URL.revokeObjectURL(recordingUrl);}catch(e){}mediaRecorder=null;stream=null;recordingUrl=null;recordedChunks=[];};
  // Enter: kiểm tra trước, sau khi hiện phản hồi thì chuyển sang câu kế tiếp.
  const templateEnter=e=>{
    if(e.key!=='Enter' || e.isComposing) return;
    const target=e.target;
    if(target && target.tagName==='TEXTAREA' && e.shiftKey) return;
    if(target && target.isContentEditable) return;
    const action=$('#template-check');
    if(!action || action.disabled) return;
    e.preventDefault(); action.click();
  };
  document.addEventListener('keydown',templateEnter);
  const sentenceTokens=sentence=>{
    try{if(window.Intl&&Intl.Segmenter){const seg=new Intl.Segmenter('zh',{granularity:'word'});const out=[...seg.segment(sentence)].map(x=>x.segment.trim()).filter(x=>x&&!/^[，。！？、,.!?；：]+$/.test(x));if(out.length>1)return out;}}catch(e){}
    return Array.from(sentence).filter(x=>!/[，。！？、,.!?；：]/.test(x));
  };
  function renderItem(){
    cleanupRecording();
    if(index>=take.length){
      document.removeEventListener('keydown',templateEnter);
      setStudyMode(false);
      const templateEndedAt=Date.now(),templateActiveSeconds=templateTracker.stop();templateActivityPromise.then(async ref=>{if(!FB_OK||!STATE.code||!STATE.sid)return;const attempt={uid:STATE.sid,studentName:(ME&&ME.name)||auth?.currentUser?.displayName||'',setId:`template-${kind}`,setNumber:1,type:kind,typeLabel:labels[kind]||kind,lessonIds:[...new Set(take.map(w=>w.lessonId).filter(Boolean))],assignmentId:null,required:false,answers:templateAnswers,total:templateAnswers.length,correct,score:Math.round(correct/Math.max(1,completed)*100),startedAt:templateStartedAt,completedAt:templateEndedAt,durationMs:templateEndedAt-templateStartedAt,activeDurationMs:templateActiveSeconds*1000};const attemptRef=await clsRef(STATE.code).collection('practiceAttempts').add(attempt);if(ref)await ref.update({attemptId:attemptRef.id,endedAt:templateEndedAt,activeSeconds:templateActiveSeconds,elapsedSeconds:Math.round((templateEndedAt-templateStartedAt)/1000),reviewed:completed,correct,wrong:Math.max(0,completed-correct),score:attempt.score,answers:templateAnswers,status:'completed'});}).catch(e=>console.warn('Không lưu được lượt template',e));
      shell(`<div class="card"><h2>🎉 Hoàn thành bài luyện</h2><p>Bạn đã hoàn thành ${completed}/${take.length} nhiệm vụ.</p><div class="soft" style="padding:16px;margin:12px 0"><b>Số câu tự chấm đúng: ${correct}</b><p class="muted" style="margin:6px 0 0">Các bài dịch, đặt câu và luyện đọc được tự đối chiếu hoặc tự đánh giá; hệ thống không tự nhận là đã chấm chính xác ngữ nghĩa/phát âm.</p></div><button class="btn" id="back-templates">Quay lại trung tâm luyện tập</button></div>`);
      $('#back-templates').onclick=()=>pagePractice();return;
    }
    const w=take[index]; let prompt='',extra='',answerLabel='Kiểm tra đáp án';
    if(kind==='recognize'){const opts=shuffle([w,...shuffle(words.filter(x=>x.id!==w.id)).slice(0,3)]);prompt=`<div class="muted">Chọn nghĩa tiếng Việt phù hợp</div>${cfg.showHanzi?`<h2 style="font-size:2.2rem">${esc(w.hanzi)}</h2>`:''}${cfg.showPinyin?`<p class="muted">${esc(w.pinyin)}</p>`:''}<div class="grid">${opts.map(o=>`<button class="btn btn-light template-option" data-answer="${esc(o.id)}">${esc(o.vi)}</button>`).join('')}</div>`;}
    if(kind==='dictation'){const dictSentence=w.ex||w.hanzi;prompt=`<div class="muted">Nghe câu tiếng Trung và chép lại toàn bộ câu</div><div style="margin:16px 0">${audioBtns('ex')}</div><input id="template-answer" class="ansbox" placeholder="Nghe và nhập cả câu tiếng Trung" autocomplete="off"><div id="dictation-slots" class="xy-dictation-slots" aria-live="polite"></div>`;extra='dictation';}
    if(kind==='pinyin'){prompt=`<div class="muted">Nhập pinyin có dấu thanh cho từ sau</div>${cfg.showHanzi?`<h2 style="font-size:2.2rem">${esc(w.hanzi)}</h2>`:''}${cfg.showMeaning?`<p class="muted">${esc(w.vi)}</p>`:''}<input id="template-answer" class="ansbox" placeholder="Ví dụ: hǎo" autocomplete="off">`;extra='pinyin';}
    if(kind==='cloze'){const sentence=w.ex||'';const at=sentence.indexOf(w.hanzi);const masked=at>=0?sentence.slice(0,at)+'＿＿＿'+sentence.slice(at+w.hanzi.length):sentence;prompt=`<div class="muted">Điền từ mục tiêu vào câu</div><h2>${esc(masked)}</h2><p class="muted">Nghĩa từ: ${esc(w.vi)}</p><input id="template-answer" class="ansbox" placeholder="Nhập từ còn thiếu">`;extra='hanzi';}
    if(kind==='translate-zhvi'){prompt=`<div class="muted">Dịch câu tiếng Trung sau sang tiếng Việt</div><h3 style="font-size:1.25rem;line-height:1.7">${esc(w.ex||w.hanzi)}</h3><textarea id="template-answer" class="ansbox" rows="3" placeholder="Nhập bản dịch tiếng Việt"></textarea>`;extra='self-translate-zhvi';answerLabel='Xem bản dịch tham khảo';}
    if(kind==='translate-vizh'){prompt=`<div class="muted">Dịch câu tiếng Việt sau sang tiếng Trung</div><h3 style="font-size:1.15rem;line-height:1.7">${esc(w.exVi||w.vi)}</h3><textarea id="template-answer" class="ansbox" rows="3" placeholder="输入中文句子"></textarea>`;extra='self-translate-vizh';answerLabel='Xem câu mẫu';}
    if(kind==='sentence-order'){const tokens=sentenceTokens(w.ex||w.hanzi);const scrambled=shuffle(tokens);prompt=`<div class="muted">Sắp xếp các cụm từ theo đúng trật tự để tạo thành câu</div><div id="order-pieces" class="xy-order-pieces" style="display:flex;flex-wrap:wrap;gap:7px">${scrambled.map((t,i)=>`<button type="button" class="btn btn-light order-piece" data-piece="${i}" data-value="${esc(t)}">${esc(t)}</button>`).join('')}</div><div style="margin-top:12px"><b>Câu của bạn</b><div id="order-answer" class="ansbox" style="min-height:48px;display:flex;flex-wrap:wrap;gap:6px;align-items:center"></div><button type="button" class="linklike" id="order-reset">Làm lại</button></div>`;extra='sentence-order';answerLabel='Kiểm tra thứ tự';}
    if(kind==='compose'){prompt=`<div class="muted">Hãy tự viết một câu tiếng Trung mới có sử dụng từ này</div>${cfg.showHanzi?`<h2 style="font-size:2.2rem">${esc(w.hanzi)}</h2>`:''}${cfg.showPinyin?`<span>${esc(w.pinyin)}</span>`:''}${cfg.showMeaning?`<p>${esc(w.vi)}</p>`:''}<textarea id="template-answer" class="ansbox" rows="3" placeholder="Viết câu của bạn..."></textarea><p class="muted">Gemini sẽ đánh giá cách dùng từ, ngữ pháp và độ tự nhiên của câu.</p>`;extra='compose';answerLabel='Xem câu mẫu tham khảo';}
    if(kind==='read-aloud'){prompt=`<div class="muted">Nghe mẫu, sau đó ghi âm giọng đọc của bạn</div><div style="font-size:1.6rem;font-weight:700;margin:14px 0">${esc(w.ex||w.hanzi)}</div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${audioBtns('ex')}<button type="button" class="btn btn-light" id="read-record">🔴 Bắt đầu ghi âm</button><button type="button" class="btn btn-light" id="read-stop" disabled>⏹ Dừng</button><button type="button" class="btn btn-light" id="read-play" disabled>▶ Nghe bản ghi</button></div><div id="read-status" class="muted" style="margin-top:10px">Cần cho phép trình duyệt sử dụng micro. Bản ghi chỉ phát lại trong lượt luyện này, không tải lên máy chủ.</div><p class="muted">Sau khi dừng ghi âm, Gemini sẽ nhận diện lời đọc và đối chiếu với câu mẫu. Ký tự chưa khớp sẽ được đánh dấu để bạn luyện lại.</p>`;extra='read-aloud';answerLabel='Hoàn thành lượt đọc';}
    if(!cfg.showHanzi && ['pinyin','compose'].includes(kind)) prompt=prompt.replace(`<h2 style="font-size:2.2rem">${esc(w.hanzi)}</h2>`,'');
    if(!cfg.showMeaning && ['cloze'].includes(kind)) prompt=prompt.replace(`<p class="muted">Nghĩa từ: ${esc(w.vi)}</p>`,'');
    if(!cfg.showPinyin && kind==='compose') prompt=prompt.replace(`${esc(w.pinyin)} · `,'');
    if(!cfg.showExample && ['read-aloud','translate-zhvi','sentence-order'].includes(kind)){}
    shell(`<div class="card practice-card"><div class="spread"><span class="pill">${labels[kind]} · ${index+1}/${take.length}</span><button class="linklike" id="template-exit">Thoát</button></div><div class="progressbar" style="margin:12px 0"><i style="width:${Math.round(index/take.length*100)}%"></i></div>${prompt}<div id="template-feedback" class="practice-feedback" aria-live="polite"></div></div><div class="practice-action-dock xy-dock">${cfg.audio&&['dictation','read-aloud'].includes(kind)?'<button type="button" class="btn btn-light" id="template-replay">🔊 Nghe lại</button>':''}<button class="btn xy-check-btn" id="template-check">${answerLabel}</button></div>`);
    setStudyMode(true);
    const replay=$('#template-replay');
    if(replay) replay.onclick=()=>{ if(kind==='read-aloud'||kind==='dictation')playEx(w,false); else if(['recognize','cloze','compose','translate-zhvi','translate-vizh','sentence-order'].includes(kind))return; else playWord(w,false); };
    if(kind==='dictation'){wireAudio(root,w);if(cfg.audio&&cfg.autoPlay)playEx(w,false);const di=$('#template-answer');const expected=Array.from(w.ex||w.hanzi).filter(ch=>!/[，。！？、,.!?；：\s]/.test(ch));const paintSlots=()=>{const typed=Array.from(di.value.replace(/[，。！？、,.!?；：\s]/g,''));$('#dictation-slots').innerHTML=expected.map((ch,i)=>`<span class="xy-dict-slot ${typed[i]?'filled':''} ${typed[i]&&typed[i]!==ch?'mismatch':''}">${typed[i]?esc(typed[i]):'　'}</span>`).join('');};di.addEventListener('input',paintSlots);paintSlots();} 
    else if(kind==='read-aloud'){wireAudio(root,w);if(cfg.audio&&cfg.autoPlay)playEx(w,false);} 
    else if(['translate-zhvi','translate-vizh','sentence-order'].includes(kind)){/* translation and ordering are silent tasks */} 
    else if(['recognize','cloze','compose'].includes(kind)){/* no automatic audio in text-only tasks */} 
    if(kind==='read-aloud'){
      wireAudio(root,w);
      const rec=$('#read-record'),stop=$('#read-stop'),play=$('#read-play'),status=$('#read-status');
      rec.onclick=async()=>{try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error('Trình duyệt chưa hỗ trợ ghi âm. Hãy dùng Chrome hoặc Edge mới.');stream=await navigator.mediaDevices.getUserMedia({audio:true});recordedChunks=[];mediaRecorder=new MediaRecorder(stream);mediaRecorder.ondataavailable=e=>{if(e.data&&e.data.size)recordedChunks.push(e.data);};mediaRecorder.onstop=async()=>{const blob=new Blob(recordedChunks,{type:mediaRecorder.mimeType||'audio/webm'});recordingUrl=URL.createObjectURL(blob);play.disabled=false;status.textContent='Đã ghi âm. Đang gửi Gemini nhận diện và đối chiếu…';stream?.getTracks().forEach(t=>t.stop());try{const fd=new FormData();fd.append('audio',blob,'shadowing.webm');fd.append('reference',w.ex||w.hanzi);const res=await fetch(AI_BASE.replace(/\/$/,'')+'/transcribe',{method:'POST',body:fd});const data=await res.json();if(!res.ok||data.error)throw new Error(data.error||'AI chưa nhận diện được');const ref=Array.from(w.ex||w.hanzi).filter(ch=>!/[，。！？、,.!?；：\s]/.test(ch));const got=Array.from(String(data.transcript||'')).filter(ch=>!/[，。！？、,.!?；：\s]/.test(ch));const dp=Array.from({length:ref.length+1},()=>Array(got.length+1).fill(0));for(let a=ref.length-1;a>=0;a--)for(let b=got.length-1;b>=0;b--)dp[a][b]=ref[a]===got[b]?1+dp[a+1][b+1]:Math.max(dp[a+1][b],dp[a][b+1]);const matched=new Set();let a=0,b=0;while(a<ref.length&&b<got.length){if(ref[a]===got[b]){matched.add(a);a++;b++;}else if(dp[a+1][b]>=dp[a][b+1])a++;else b++;}const same=matched.size;const cells=ref.map((ch,i)=>`<span class="xy-shadow-char ${matched.has(i)?'good':'bad'}">${esc(ch)}</span>`).join('');const pct=ref.length?Math.round(same/ref.length*100):0;status.innerHTML=`<b>Gemini nhận diện:</b> ${esc(data.transcript||'(chưa nghe rõ)')}<div class="xy-shadow-compare">${cells}</div><b>Mức độ trùng khớp ký tự: ${pct}%</b><br>${esc(data.note||'Các ký tự màu đỏ là vị trí bản nhận diện khác câu mẫu hoặc chưa nghe rõ. Đây là đối chiếu nhận diện lời nói, chưa phải đo chính xác thanh điệu/âm vị.')}<p><button type="button" class="linklike" id="read-manual-request">Nhờ giáo viên chấm thủ công</button></p>`;const mr=status.querySelector('#read-manual-request');if(mr)mr.onclick=async()=>{mr.disabled=true;const id=await submitManualGradeRequest({id:'read-aloud-'+w.id,number:1,type:'read-aloud' },null,{id:w.id,prompt:w.ex||w.hanzi},{answer:data.transcript||'',aiScore:pct,feedback:`Mức độ trùng khớp ký tự: ${pct}%. ${data.note||''}`,referenceAnswer:w.ex||w.hanzi});if(!id)mr.disabled=false;};}catch(err){status.textContent='Không thể chấm tự động: '+(err.message||'Lỗi kết nối')+'. Bạn vẫn có thể nghe lại bản ghi.';}};mediaRecorder.start();rec.disabled=true;stop.disabled=false;status.textContent='Đang ghi âm…';}catch(e){status.textContent='Không thể ghi âm: '+(e.message||'Bạn hãy kiểm tra quyền micro và dùng HTTPS.');}};
      stop.onclick=()=>{if(mediaRecorder&&mediaRecorder.state==='recording'){mediaRecorder.stop();rec.disabled=false;stop.disabled=true;}};
      play.onclick=()=>{if(recordingUrl){const a=new Audio(recordingUrl);a.play().catch(()=>status.textContent='Không phát được bản ghi trên thiết bị này.');}};
      
    }
    $('#template-exit').onclick=()=>{document.removeEventListener('keydown',templateEnter);cleanupRecording();setStudyMode(false);const endedAt=Date.now(),activeSeconds=templateTracker.stop();templateActivityPromise.then(ref=>ref&&ref.update({endedAt,activeSeconds,elapsedSeconds:Math.round((endedAt-templateStartedAt)/1000),reviewed:completed,correct,wrong:Math.max(0,completed-correct),status:'paused'})).catch(()=>{});pagePractice();};
    let orderSelected=[];
    if(kind==='sentence-order'){
      const paint=()=>{$('#order-answer').innerHTML=orderSelected.map((t,i)=>`<button type="button" class="btn sm" data-remove="${i}">${esc(t)} ×</button>`).join('');root.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{orderSelected.splice(+b.dataset.remove,1);paint();});};
      root.querySelectorAll('.order-piece').forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;orderSelected.push(b.dataset.value);paint();});
      $('#order-reset').onclick=()=>{orderSelected=[];root.querySelectorAll('.order-piece').forEach(b=>b.disabled=false);paint();};
    }
    root.querySelectorAll('.template-option').forEach(b=>b.onclick=()=>{if(checked)return;checked=true;const ok=b.dataset.answer===w.id;if(ok){correct++;streak++;playCorrectChime();showXiaoYuPraise(streak);}else streak=0;completed++;templateAnswers.push({questionId:w.id,prompt:`Chọn nghĩa của ${w.hanzi}`,answer:b.textContent.trim(),referenceAnswer:w.vi,score:ok?100:0,correct:ok,type:kind});$('#template-feedback').innerHTML=`<div class="opt ${ok?'ok':'no'}">${ok?'✅ Chính xác':'❌ Chưa đúng'} · ${esc(w.hanzi)} — ${esc(w.vi)}</div>${answerWordBlock(w)}`;root.querySelectorAll('.template-option').forEach(x=>x.disabled=true);$('#template-check').textContent='Tiếp theo →';$('#template-check').classList.add('is-next');});
    $('#template-check').onclick=async()=>{
      if(checked){index++;checked=false;renderItem();return;}
      if(extra==='read-aloud'){
        if(mediaRecorder&&mediaRecorder.state==='recording')return toast('Hãy dừng ghi âm trước khi hoàn thành');
        if(!recordingUrl)return toast('Hãy ghi âm và dừng để Gemini nhận diện trước nhé');
        if(!$('#read-status')?.textContent.includes('Gemini nhận diện:'))return toast('Đang chờ kết quả AI hoặc chưa nhận diện được.');
        completed++;checked=true;templateAnswers.push({questionId:w.id,prompt:w.ex||w.hanzi,answer:$('#read-status')?.textContent||'Đã ghi âm',referenceAnswer:w.ex||w.hanzi,score:null,correct:null,type:kind});$('#template-feedback').innerHTML='<div class="opt ok">Đã hoàn thành lượt shadowing và nhận kết quả nhận diện từ Gemini.</div>';
      } else if(extra==='sentence-order'){
        if(orderSelected.length!==sentenceTokens(w.ex||w.hanzi).length)return toast('Hãy chọn đủ các cụm từ');
        checked=true;const answer=orderSelected.join('');const ok=normHan(answer)===normHan(w.ex||w.hanzi);if(ok){correct++;streak++;playCorrectChime();showXiaoYuPraise(streak);}else streak=0;completed++;templateAnswers.push({questionId:w.id,prompt:'Sắp xếp thành câu hoàn chỉnh',answer,referenceAnswer:w.ex||w.hanzi,score:ok?100:0,correct:ok,type:kind});$('#template-feedback').innerHTML=`<div class="opt ${ok?'ok':'no'}">${ok?'✅ Đúng thứ tự!':'Chưa đúng thứ tự.'}<br><b>Câu hoàn chỉnh: ${esc(w.ex||w.hanzi)}</b><br><span class="muted">Nghĩa tiếng Việt: ${esc(w.exVi||w.vi)}</span></div>`;
      } else {
        const val=$('#template-answer')?.value||'';
        if(!val.trim())return toast('Bạn hãy nhập câu trả lời trước nhé');
        checked=true;let ok=false,fb='',aiScore=null;
        if(extra==='dictation'){
          const expected=w.ex||w.hanzi;
          const button=$('#template-check');button.disabled=true;button.textContent='Chấm điểm';
          try{
            const res=await fetch(AI_BASE.replace(/\/$/,'')+'/evaluate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task:'dictation',source:expected,answer:val,meaning:w.exVi||w.vi||''})});
            const data=await res.json();
            if(!res.ok||data.error)throw new Error(data.error||'Gemini chưa chấm được');
            const score=Math.max(0,Math.min(10,Number(data.score)||0));aiScore=Math.round(score*10);ok=score>=8;
            fb=`<b>Điểm nghe chép: ${score}/10 · ${esc(data.level||'')}</b><br>${esc(data.feedback||'')}<br><b>Câu đúng:</b> ${esc(expected)}<br><b>Nghĩa tiếng Việt:</b> ${esc(w.exVi||w.vi||'Chưa có nghĩa tham khảo')}`;
            if(ok){correct++;streak++;playCorrectChime();showXiaoYuPraise(streak);}else streak=0;
          }catch(err){checked=false;button.disabled=false;button.textContent=answerLabel;return toast('Không chấm được: '+(err.message||'Kiểm tra Worker và GEMINI_API_KEY'));}finally{button.disabled=false;}
        }
        else if(extra==='pinyin'){ok=normPinyin(val)===normPinyin(w.pinyin);fb=ok?'✅ Chính xác!':`❌ Pinyin: ${w.pinyin}`;}
        else if(extra==='hanzi'){ok=normHan(val)===normHan(w.hanzi);fb=ok?'✅ Chính xác!':`❌ Đáp án: ${w.hanzi}`;}
        else if(extra==='self-translate-zhvi'||extra==='self-translate-vizh'){
          const task=extra==='self-translate-zhvi'?'zhvi':'vizh';
          const source=task==='zhvi'?(w.ex||w.hanzi):(w.exVi||w.vi);
          const button=$('#template-check');button.disabled=true;button.textContent='Chấm điểm';
          try{const res=await fetch(AI_BASE.replace(/\/$/,'')+'/evaluate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task,source,answer:val})});const data=await res.json();if(!res.ok||data.error)throw new Error(data.error||'Không chấm được');fb=`<b>Chấm điểm: ${Number(data.score)||0}/10 · ${esc(data.level||'')}</b><br>${esc(data.feedback||'')}`;const sc=Number(data.score)||0;aiScore=Math.max(0,Math.min(100,Math.round(sc*10)));ok=sc>=6;if(ok){correct++;streak++;playCorrectChime();showXiaoYuPraise(streak);}else streak=0;}catch(err){checked=false;button.disabled=false;button.textContent=answerLabel;return toast('Không kết nối được AI: '+(err.message||'thử lại sau'));}finally{button.disabled=false;}
        }
        else if(extra==='compose'){
          const button=$('#template-check');button.disabled=true;button.textContent='Chấm điểm';
          try{const res=await fetch(AI_BASE.replace(/\/$/,'')+'/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({word:w.hanzi,sentence:val,scene:`Tự đặt câu HSK3 với từ ${w.hanzi} (${w.vi}).`})});const data=await res.json();if(!res.ok||data.error)throw new Error(data.error||'Không chấm được');fb=`<b>Chấm điểm: ${Number(data.score)||0}/10</b><br>${esc(data.feedback||'')}`;aiScore=Math.max(0,Math.min(100,Math.round((Number(data.score)||0)*10)));ok=!!data.correct;if(ok){correct++;streak++;playCorrectChime();showXiaoYuPraise(streak);}else streak=0;}catch(err){checked=false;button.disabled=false;button.textContent=answerLabel;return toast('Không kết nối được AI: '+(err.message||'thử lại sau'));}finally{button.disabled=false;}
        }
        if(['pinyin','hanzi'].includes(extra)&&ok){correct++;streak++;playCorrectChime();showXiaoYuPraise(streak);}else if(['pinyin','hanzi'].includes(extra))streak=0;
        completed++;templateAnswers.push({questionId:w.id,prompt:extra==='dictation'?'Nghe và chép lại':extra==='compose'?`Đặt câu với ${w.hanzi}`:extra,answer:val,referenceAnswer:w.ex||w.hanzi,score:aiScore??(ok?100:0),aiScore,feedback:fb,correct:ok,type:kind});
        if(extra==='dictation'||extra==='pinyin'||extra==='hanzi')$('#template-feedback').innerHTML=`<div class="opt ${ok?'ok':'no'}">${fb}</div>`;
        else $('#template-feedback').innerHTML=`<div class="opt">${fb}</div>`;
        const el=$('#template-answer');if(el)el.disabled=true;
      }
      const feedback=$('#template-feedback');
      if(feedback && ['self-translate-zhvi','self-translate-vizh'].includes(extra)){
        const sample=w.ex||w.hanzi||'';
        const samplePinyin=w.exPinyin||w.sentencePinyin||w.pinyin||'';
        const sampleMeaning=w.exVi||w.vi||'';
        const reference=document.createElement('div');
        reference.className='soft';
        reference.style.cssText='padding:12px;margin-top:10px';
        reference.innerHTML=`<b>Đáp án tham khảo</b><div style="font-size:1.2rem;font-weight:800;margin-top:6px">${esc(sample)}</div>${samplePinyin?`<div style="margin-top:4px">${esc(samplePinyin)}</div>`:''}${sampleMeaning?`<div class="muted" style="margin-top:4px">${esc(sampleMeaning)}</div>`:''}`;
        feedback.appendChild(reference);
      }else if(feedback && !feedback.querySelector('.xy-answer-word-block') && !['self-translate-zhvi','self-translate-vizh'].includes(extra)){
        const reveal=document.createElement('div');reveal.className='xy-answer-word-block';reveal.innerHTML=answerWordBlock(w);feedback.appendChild(reveal);
      }
      if(['dictation','self-translate-zhvi','self-translate-vizh','compose'].includes(extra)&&!feedback.querySelector('#template-manual-request')){const ask=document.createElement('button');ask.type='button';ask.id='template-manual-request';ask.className='btn btn-light block';ask.style.marginTop='10px';ask.textContent='📝 Nhờ giáo viên chấm thủ công';ask.onclick=async()=>{ask.disabled=true;const typeMap={'self-translate-zhvi':'translate-zhvi','self-translate-vizh':'translate-vizh'};const requestSet={id:`template-${kind}-${templateStartedAt}`,number:1,type:typeMap[extra]||kind};const requestQ={id:w.id,prompt:extra==='dictation'?(w.ex||w.hanzi):extra==='compose'?`Đặt câu với ${w.hanzi}`:(extra==='self-translate-zhvi'?(w.ex||w.hanzi):(w.exVi||w.vi)),lessonIds:[w.lessonId]};const id=await submitManualGradeRequest(requestSet,null,requestQ,{answer:val,aiScore,feedback:fb,referenceAnswer:w.ex||w.hanzi});if(!id)ask.disabled=false;else ask.textContent='✓ Đã gửi yêu cầu chấm';};feedback.appendChild(ask);}
      $('#template-check').textContent='Tiếp theo →';$('#template-check').classList.add('is-next');
    };
  }
  renderItem();
}

function startGame(game,scope,lid,opts){
  const ACTIVE_TYPE=game; ACTIVE_PRACTICE_TYPE=game; const cfg=practiceSetting(game);
  const queue=scope==='range' ? buildQueue('range',lid,opts&&opts.rangeTo,opts) : buildQueue(scope,lid,null,opts);
  if(!queue.length) return toast('Không có từ trong phạm vi này');
  const noSchedule=!!(opts&&opts.noSchedule);
  const session={startedAt:now(),game,reviewed:0,correct:0,wrong:0,scope:(scope==='lesson'?lid:(scope==='range'?`${lid}-${opts&&opts.rangeTo}`:scope)),noSchedule,mode:(opts&&opts.mode)||'review'};
  const gameTracker=beginActiveTracker();const gameActivityPromise=logLearningActivity({eventType:'vocabulary_practice',title:GAME_NAMES[game]||game,activityType:game,startedAt:session.startedAt,status:'in_progress',required:false,scope:session.scope,mode:session.mode,lessonId:scope==='lesson'?lid:STATE.lesson});
  let i=0, tStart=0, streak=0;
  // Enter: kiểm tra ở lượt đầu; khi nút đổi thành Tiếp theo thì Enter chuyển câu.
  // Textarea chỉ nhận Ctrl/Cmd+Enter để giữ phím Enter cho xuống dòng.
  const gameEnter=e=>{
    if(e.key!=='Enter' || e.isComposing) return;
    const target=e.target;
    if(target && target.tagName==='TEXTAREA' && e.shiftKey) return;
    if(target && target.isContentEditable) return;
    const action=$('#ck');
    if(!action || action.disabled) return;
    e.preventDefault();
    action.click();
  };
  // Dọn listener của lượt chơi trước (nếu người học rời màn hình giữa chừng).
  // Nếu không, một lần Enter có thể bị xử lý nhiều lần: kiểm tra rồi lập tức sang câu.
  clearActiveGameEnter();
  ACTIVE_GAME_ENTER=gameEnter;
  document.addEventListener('keydown',gameEnter);
  function celebrate(item, isCorrect){
    if(item && item._celebrated) return;
    if(item) item._celebrated=true;
    if(isCorrect){ streak++; playCorrectChime(); showXiaoYuPraise(streak); }
    else { streak=0; }
    const badge=document.getElementById('xy-streak');
    if(badge){ badge.textContent=`🔥 Liên hoàn: ${streak}`; badge.classList.toggle('active',streak>0); }
  }
  function frame(inner){
    // Gõ Pinyin cũng cần nút kiểm tra dùng chung với phím Enter.
    const dock=['listen','hanzi','pinyin'].includes(game)?`<div class="practice-action-dock xy-dock">${cfg.audio&&['listen','hanzi'].includes(game)?'<button type="button" class="btn btn-light" id="game-replay">🔊 Nghe lại</button>':''}<button type="button" class="btn xy-check-btn" id="ck">Kiểm tra</button></div>`:'';
    shell(`<div class="card practice-card">
      <div class="xy-game-head"><span class="pill">${GAME_NAMES[game]} · ${i+1}/${queue.length}</span><span class="xy-streak-badge" id="xy-streak">🔥 Liên hoàn: ${streak}</span><button class="linklike" id="x">Thoát</button></div>
      <div class="progressbar" style="margin:12px 0"><i style="width:${Math.round(i/queue.length*100)}%"></i></div>
      ${inner}</div>${dock}`);
    setStudyMode(true);
    const replay=$('#game-replay');if(replay)replay.onclick=()=>playWord(queue[i]?.w,false);
    $('#x').onclick=()=>finish(true);
  }
  async function grade(item,g){
    const ms=Date.now()-tStart;
    if(!item._celebrated) celebrate(item,g===2);
    const nextItem=queue[i+1];
    if(cfg.autoPlay && cfg.audio && !['pinyin','hanzi'].includes(game) && nextItem && nextItem.w && !nextItem._autoPlayed){ nextItem._autoPlayed=true; playWord(nextItem.w,false); }
    if(noSchedule){
      // Luyện tập thêm: KHÔNG tạo/đổi lịch ôn ngắt quãng. Chỉ cập nhật đúng/sai nếu thẻ đã tồn tại.
      const c=CARDS[item.w.id];
      if(c){ if(g===0)c.wrong=(c.wrong||0)+1; else c.correct=(c.correct||0)+1; c.timeMs=(c.timeMs||0)+ms; c.wid=item.w.id; c.lessonId=item.w.lessonId; await saveCard(c); }
    } else {
      item.card.timeMs=(item.card.timeMs||0)+ms;
      schedule(item.card,g);
      item.card.wid=item.w.id; item.card.lessonId=item.w.lessonId;
      await saveCard(item.card);
    }
    session.reviewed++; g===0?session.wrong++:session.correct++;
    i++; step();
  }
  function step(){
    if(i>=queue.length) return finish(false);
    const item=queue[i], w=item.w; tStart=Date.now();
    if(cfg.autoPlay && cfg.audio && !['pinyin','hanzi'].includes(game) && !item._autoPlayed){ item._autoPlayed=true; playWord(w,false); }
    if(game==='flash') return flashCard(item);
    if(game==='listen') return listenCard(item);
    if(game==='pinyin') return typeCard(item,'pinyin');
    if(game==='hanzi') return typeCard(item,'hanzi');
    if(game==='mean') return meanCard(item);
  }
  function flashCard(item){const w=item.w;
    const examples=w.ex?`<div class="xy-flash-examples"><div class="xy-flash-section-title">❝ Ví dụ</div><div class="xy-flash-example"><div class="zh">${esc(w.ex)}</div>${w.exVi?`<div class="vi">${esc(w.exVi)}</div>`:''}</div></div>`:'';
    frame(`<div class="xy-flash-layout">
      <section class="xy-flash-panel xy-flash-word" id="fc" role="button" tabindex="0" aria-label="Nhấn để lật thẻ">
        <span class="xy-flash-tag">Từ mới</span>
        <div class="xy-flash-hanzi">${cfg.showHanzi?esc(w.hanzi):'　'}</div>
        ${w.pos?`<span class="xy-flash-pos">${esc(w.pos)}</span>`:''}
        <button type="button" class="xy-flash-audio" id="fc-audio" aria-label="Nghe phát âm">🔊</button>
        <div class="xy-flash-tap-hint">Nhấn vào thẻ hoặc phím Space để lật</div>
      </section>
      <section class="xy-flash-panel xy-flash-side" id="fc-side">
        <div class="xy-flash-front" id="fc-front">
          <button type="button" class="xy-bunny-review" id="fc-bunny" aria-label="Nghe và học lại từ này">
            <img src="rabbit-mascot.png" alt="Thỏ XiaoYu đang đọc sách">
            <strong>Nhấn vào thẻ hoặc nhấn phím Space để lật thẻ</strong>
            <span>💡 Quên rồi? Nhấn vào thỏ để học lại bài nhé!</span>
          </button>
        </div>
        <div class="xy-flash-back" id="fc-back" hidden>
          <div class="xy-flash-section-title">📖 Cách đọc</div>
          <div class="xy-flash-pinyin">${cfg.showPinyin?esc(w.pinyin||''):'Ẩn theo cài đặt'}</div>
          <div class="xy-flash-section-title">📖 Nghĩa</div>
          <div class="xy-flash-meaning">${cfg.showMeaning?esc(w.vi||''):'Ẩn theo cài đặt'}</div>
          ${examples}
        </div>
      </section>
    </div>
    <div class="xy-flash-rating" id="fc-rating" hidden>
      <button type="button" class="xy-rate mastered" data-g="2"><span>✓</span><b>Thuộc</b><small>Đã ghi nhớ</small></button>
      <button type="button" class="xy-rate learning" data-g="1"><span>○</span><b>Chưa thuộc</b><small>Cần củng cố</small></button>
      <button type="button" class="xy-rate relearn" data-g="0"><span>↻</span><b>Cần học lại</b><small>Ưu tiên ôn lại</small></button>
    </div>`);
    const fc=$('#fc'), bunny=$('#fc-bunny'), audio=$('#fc-audio');
    let revealed=false;
    wireAudio(root,w);
    if(audio) audio.onclick=e=>{e.stopPropagation();playWord(w,false);};
    const reveal=()=>{
      if(revealed)return; revealed=true;
      $('#fc-front').hidden=true; $('#fc-back').hidden=false; $('#fc-rating').hidden=false;
      fc.classList.add('is-revealed');
    };
    const flip=()=>{ if(!revealed) reveal(); else { revealed=false; $('#fc-front').hidden=false; $('#fc-back').hidden=true; $('#fc-rating').hidden=true; fc.classList.remove('is-revealed'); } };
    fc.onclick=e=>{if(e.target.closest('button'))return;flip();};
    fc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip();}};
    const space=e=>{if(e.code!=='Space'||e.repeat||e.isComposing)return;const t=e.target;if(t&&(['INPUT','TEXTAREA','BUTTON'].includes(t.tagName)||t.isContentEditable))return;e.preventDefault();flip();};
    document.addEventListener('keydown',space);
    if(bunny)bunny.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      // Nhấn thỏ mở phần xem lại từ hiện tại và hiện các mức tự đánh giá.
      if(!revealed) reveal();
      playWord(w,false);
      toast('🐰 Cùng ôn lại từ này nhé! Hãy chọn mức độ ghi nhớ ở phía dưới.');
    };
    root.querySelectorAll('[data-g]').forEach(b=>b.onclick=async()=>{
      const g=+b.dataset.g;
      item.card.reviewHistory=Array.isArray(item.card.reviewHistory)?item.card.reviewHistory:[];
      item.card.reviewHistory.push({status:g===2?'mastered':g===1?'learning':'relearn',grade:g,at:new Date().toISOString(),mode:'flashcard'});
      if(item.card.reviewHistory.length>50)item.card.reviewHistory=item.card.reviewHistory.slice(-50);
      await grade(item,g);
    });
  }
  function listenCard(item){const w=item.w;
    frame(`<div class="center" style="padding:10px 0 4px">
        <div style="font-size:2.4rem">🎧</div>
        <p class="muted">Nghe rồi gõ lại chữ Hán 汉字</p>
        <div>${audioBtns('w')}</div>
      </div>
      <input id="in" class="ansbox" autocomplete="off" autocapitalize="off" placeholder="gõ 汉字" style="margin-top:12px">
      <div id="fb" class="practice-feedback" style="margin-top:12px" aria-live="polite"></div>`);
    wireAudio(root, w);
    const inp=$('#in'); inp.focus();
    $('#ck').onclick=check;
    function check(){
      const val=inp.value.trim(); if(!val)return;
      const ok=normHan(val)===normHan(w.hanzi);
      celebrate(item,ok);
      inp.disabled=true;$('#ck').disabled=false;
      $('#fb').innerHTML=`<div class="${ok?'opt ok':'opt no'}">${ok?'✅ Chính xác!':'❌ Chưa đúng'}</div>${answerWordBlock(w)}`;
      wireAudio($('#fb'), w);
      $('#ck').textContent='Tiếp theo →';$('#ck').classList.remove('good','coral');$('#ck').classList.add('is-next');$('#ck').onclick=()=>grade(item, ok?2:0);
    }
  }
  function typeCard(item,kind){const w=item.w;
    const prompt = kind==='pinyin'
      ? `${cfg.showHanzi?`<div class=\"hz\">${esc(w.hanzi)}</div>`:''}<p class=\"muted\">Gõ pinyin (có hoặc không dấu đều được)</p>`
      : `${cfg.showMeaning?`<div style=\"font-size:1.4rem;font-weight:800\">${esc(w.vi)}</div>`:''}${cfg.showPinyin?`<p class=\"muted\">${esc(w.pinyin)}</p>`:''}<p class=\"muted\">Gõ chữ Hán 汉字</p>`;
    frame(`<div class="center" style="padding:10px 0 4px">${prompt}</div>
      <input id="in" class="ansbox" autocomplete="off" autocapitalize="off" placeholder="${kind==='pinyin'?'vd: fuxi':'gõ 汉字'}" style="margin-top:12px">
      <div id="fb" class="practice-feedback" style="margin-top:12px" aria-live="polite"></div>`);
    const inp=$('#in'); inp.focus();
    $('#ck').onclick=check;
    function check(){
      const val=inp.value.trim(); if(!val)return;
      const ok = kind==='pinyin' ? normPinyin(val)===normPinyin(w.pinyin) : normHan(val)===normHan(w.hanzi);
      celebrate(item,ok);
      inp.disabled=true;$('#ck').disabled=false;
      $('#fb').innerHTML=`<div class="${ok?'opt ok':'opt no'}">${ok?'✅ Chính xác!':'❌ Chưa đúng'}</div>${answerWordBlock(w)}`;
      $('#ck').textContent='Tiếp theo →';$('#ck').classList.remove('good','coral');$('#ck').classList.add('is-next');$('#ck').onclick=()=>grade(item, ok?2:0);
    }
  }
  function meanCard(item){const w=item.w;
    // Phương án nhiễu chỉ lấy từ các từ trong chính phạm vi lượt học, tránh lộ từ ở bài chưa học.
    const pool=queue.map(q=>q.w).filter(x=>x.id!==w.id);
    const others=pool.sort(()=>Math.random()-0.5).slice(0,3).map(x=>x.vi);
    const opts=[w.vi,...others].sort(()=>Math.random()-0.5);
    frame(`<div class="center" style="padding:8px 0">${cfg.showHanzi?`<div class="hz">${esc(w.hanzi)}</div>`:''}${cfg.showPinyin?`<p class="muted">${esc(w.pinyin)}</p>`:''}<p class="muted">Chọn nghĩa đúng</p></div>
      <div id="opts">${opts.map(o=>`<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`);
    root.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      const ok=b.dataset.v===w.vi;
      celebrate(item,ok);
      const nextItem=queue[i+1]; if(cfg.autoPlay&&cfg.audio&&nextItem && nextItem.w && !nextItem._autoPlayed){nextItem._autoPlayed=true;playWord(nextItem.w,false);}
      root.querySelectorAll('.opt').forEach(x=>{x.disabled=true; if(x.dataset.v===w.vi)x.classList.add('ok'); else if(x===b)x.classList.add('no');});
      const reveal=document.createElement('div');reveal.innerHTML=answerWordBlock(w);$('#opts').after(reveal);
      setTimeout(()=>grade(item, ok?2:0), ok?1800:2200);
    });
  }
  async function finish(early){
    document.removeEventListener('keydown',gameEnter);
    if(ACTIVE_GAME_ENTER===gameEnter) ACTIVE_GAME_ENTER=null;
    setStudyMode(false);
    session.endedAt=now(); session.dur=Math.round((session.endedAt-session.startedAt)/1000); session.activeSeconds=gameTracker.stop(); session.week=weekOf(new Date());
    if(session.reviewed) await sessCol(STATE.code,STATE.sid).add(session);
    gameActivityPromise.then(ref=>ref&&ref.update({endedAt:session.endedAt,activeSeconds:session.activeSeconds,elapsedSeconds:session.dur,reviewed:session.reviewed,correct:session.correct,wrong:session.wrong,score:Math.round(session.correct/Math.max(1,session.reviewed)*100),status:early?'paused':'completed'})).catch(()=>{});
    if(early && !session.reviewed){ pageReview(); return; }
    const acc=session.reviewed?Math.round(session.correct/session.reviewed*100):0;
    shell(`<div class="card center"><div class="big">${acc>=80?'🎉':'💪'}</div><h2>${early?'Tạm dừng':'Hoàn thành'}!</h2>
      <p class="muted">${GAME_NAMES[game]}${session.mode==='new-vocabulary'?' · Học từ mới theo thứ tự giáo trình':''}</p>
      <div class="grid cols3" style="margin-top:14px"><div class="stat"><b>${session.reviewed}</b><span>TỪ ĐÃ XỬ LÝ</span></div><div class="stat"><b>${session.correct}</b><span>NHỚ / ĐÚNG</span></div><div class="stat"><b>${session.wrong}</b><span>CẦN ÔN LẠI</span></div></div>
      <button class="btn block" id="again" style="margin-top:16px">🎮 Ôn tiếp</button>
      <button class="btn block ghost" id="home" style="margin-top:10px">🏠 Về trang chính</button></div>`);
    $('#again').onclick=()=>pageReview();
    $('#home').onclick=()=>go('home');
  }
  step();
}

/* ================= BÀI TẬP SBT ================= */
function pageSBT(){
  shell(`<div class="card center">
    <div class="big">📝</div><h2 style="margin-top:6px">Bài tập Sách bài tập</h2>
    <p class="muted" style="margin-top:8px">Phần chữa bài tập 6 bài (tự động chấm, hiện đáp án & điểm) đang được cô cập nhật.</p>
    <p class="muted">Trong lúc chờ, hãy luyện tập tại <b>Trung tâm luyện tập</b> nhé! 💪</p>
    <button class="btn" id="go" style="margin-top:14px">🎮 Qua ôn từ vựng</button>
  </div>`);
  $('#go').onclick=()=>go('practice');
}

/* ================= TỔNG QUAN ================= */
async function pageStats(){
  shell(`<div class="card center muted">Đang tổng hợp…</div>`);
  const sess=(await sessCol(STATE.code,STATE.sid).get()).docs.map(d=>d.data());
  let practiceAttempts=[];try{practiceAttempts=(await clsRef(STATE.code).collection('practiceAttempts').where('uid','==',STATE.sid).get()).docs.map(d=>d.data());}catch(e){console.warn('Không tải được lịch sử luyện tập',e);}
  const cards=Object.values(CARDS);
  const totSec=sess.reduce((n,s)=>n+(s.dur||0),0)+Math.round(practiceAttempts.reduce((n,a)=>n+(a.activeDurationMs||0),0)/1000);
  const rev=sess.reduce((n,s)=>n+(s.reviewed||0),0), corr=sess.reduce((n,s)=>n+(s.correct||0),0);
  const acc=rev?Math.round(corr/rev*100):0;
  const mastered=ALLWORDS.filter(w=>masteryOf(w.id)>=5).length;
  const learned=cards.length;
  const weak=cards.filter(c=>(c.wrong||0)>(c.correct||0)).map(c=>WORDMAP[c.wid]).filter(Boolean);
  const lesDone=LESSONS.filter(l=>l.words.every(w=>masteryOf(w.id)>=5)).length;
  const practiceAvg=practiceAttempts.length?Math.round(practiceAttempts.reduce((n,a)=>n+(a.officialScore??a.score??0),0)/practiceAttempts.length):0;
  shell(`
    <div class="card xy-stats-practice"><h3>🎲 Hành trình luyện tập</h3><div class="grid cols3" style="margin-top:10px"><div class="stat"><b>${practiceAttempts.length}</b><span>LƯỢT ĐÃ LÀM</span></div><div class="stat"><b>${practiceAvg}</b><span>ĐIỂM TB /100</span></div><div class="stat"><b>${practiceAttempts.filter(a=>a.required).length}</b><span>BÀI BẮT BUỘC ĐÃ LÀM</span></div></div>${practiceAttempts.length?`<div class="xy-attempt-list" style="margin-top:12px">${practiceAttempts.sort((a,b)=>(b.completedAt||0)-(a.completedAt||0)).slice(0,5).map(a=>`<div><div><b>${esc(a.typeLabel||a.type||'Luyện tập')} · Bộ ${a.setNumber||1}</b><small>${a.completedAt?new Date(a.completedAt).toLocaleDateString('vi-VN'):''}</small></div><strong>${a.officialScore??a.score??'—'}/100</strong></div>`).join('')}</div>`:'<p class="muted">Hoàn thành bộ luyện tập đầu tiên để xem thống kê nhé.</p>'}<h4 style="margin:14px 0 6px">Tiến độ theo bài học</h4>${LESSONS.map(l=>{const ids=practiceAttempts.filter(a=>(a.lessonIds||[]).includes(l.id));return `<div class="xy-lesson-practice-row"><span>${esc(l.title)}</span><b>${ids.length} lượt</b></div>`;}).join('')}</div>
    <div class="card"><h2>📊 Tổng quan học tập</h2>
      <div class="grid cols3" style="margin-top:14px">
        <div class="stat"><b>${ME.streak||0}</b><span>CHUỖI 🔥</span></div>
        <div class="stat"><b>${(ME.days||[]).length}</b><span>NGÀY HỌC</span></div>
        <div class="stat"><b>${fmtDur(totSec)}</b><span>TỔNG T.GIAN</span></div>
        <div class="stat"><b>${learned}</b><span>TỪ ĐÃ HỌC</span></div>
        <div class="stat"><b>${mastered}</b><span>TỪ ĐÃ THUỘC</span></div>
        <div class="stat"><b>${acc}%</b><span>ĐỘ CHÍNH XÁC</span></div>
      </div>
      <p class="muted" style="margin-top:12px">Đã học xong <b>${lesDone}/${LESSONS.length}</b> bài · tổng <b>${rev}</b> lượt ôn trong <b>${sess.length}</b> buổi.</p>
    </div>
    <div class="card"><h3>📈 Tiến độ từng bài</h3>
      <div style="margin-top:10px">${LESSONS.map(l=>{const tot=l.words.length;const learned=l.words.filter(w=>{const c=CARDS[w.id];return c&&(c.seen||0)>0;}).length;const mas=l.words.filter(w=>masteryOf(w.id)>=5).length;const pct=Math.round(learned/tot*100);
        return `<div style="margin-bottom:12px"><div class="spread" style="margin-bottom:5px"><span style="font-weight:800">${esc(l.title)}</span><span class="muted" style="font-weight:800">${learned}/${tot}${mas?` · thuộc ${mas}`:''}</span></div><div class="progressbar"><i style="width:${pct}%"></i></div></div>`;}).join('')}</div>
    </div>
    <div class="card"><h3>⚠️ Từ cần ôn thêm (${weak.length})</h3>
      ${weak.length?`<div style="margin-top:10px">${weak.slice(0,30).map(w=>`<div class="vrow"><div class="vtop"><span class="vh">${esc(w.hanzi)}</span><span class="vp">${esc(w.pinyin)}</span><span style="margin-left:auto">${mbar(masteryOf(w.id))}</span></div><div class="vvi">${esc(w.vi)}</div></div>`).join('')}</div>
        <button class="btn block coral" id="fixweak" style="margin-top:12px">🎯 Ôn ngay nhóm từ yếu</button>`
      :`<p class="muted" style="margin-top:8px">Chưa có từ nào bị sai nhiều — giỏi quá! 🌟</p>`}
    </div>`);
  if(weak.length){ $('#fixweak').onclick=()=>{ // ôn riêng nhóm yếu bằng thẻ lật
    startGameFromWords('flash',weak); }; }
}
function startGameFromWords(game,words){
  // tạm thời dùng chọn nghĩa/flash trên danh sách tuỳ ý
  const ids=new Set(words.map(w=>w.id));
  const saved=ALLWORDS.slice();
  // dùng buildQueue 'all' rồi lọc — đơn giản: gọi startGame với scope all nhưng lọc
  const queue=words.map(w=>({w,card:CARDS[w.id]||{wid:w.id,lessonId:w.lessonId,reps:0,ease:2.3,interval:0,due:'',correct:0,wrong:0,seen:0,mastery:0}}));
  // tái dùng startGame bằng cách tạm thay thế: đơn giản hoá -> gọi startGame trên 1 "ảo"
  _customQueue=queue; startGame(game,'_custom',null);
}
let _customQueue=null;
// mở rộng buildQueue cho scope _custom
const _origBuildQueue=buildQueue;
buildQueue=function(scope,lid,rangeTo,opts){ if(scope==='_custom'&&_customQueue){const q=_customQueue;_customQueue=null;return q;} return _origBuildQueue(scope,lid,rangeTo,opts); };

/* ================= BẢNG XẾP HẠNG ================= */
async function pageRank(){
  shell(`<div class="card center muted">Đang xếp hạng…</div>`);
  const stus=await stuCol(STATE.code).get();
  const rows=[];
  for(const s of stus.docs){ const d=s.data();
    const cards=(await cardsCol(STATE.code,s.id).get()).docs.map(x=>x.data());
    const pts=cards.reduce((n,c)=>n+(c.mastery||0),0);
    const mastered=cards.filter(c=>(c.mastery||0)>=5).length;
    rows.push({id:s.id,name:d.name,streak:d.streak||0,learned:cards.length,mastered,pts});
  }
  rows.sort((a,b)=> b.pts-a.pts || b.mastered-a.mastered || b.streak-a.streak);
  const medal=i=>i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1);
  shell(`<div class="card">
    <div class="spread"><h2>🏆 Bảng xếp hạng lớp ${esc(STATE.codeShort||STATE.code)}</h2><span class="pill">${rows.length} bạn</span></div>
    <p class="muted" style="margin-top:4px">Điểm = tổng mức thành thạo của tất cả các từ. Chăm ôn là leo hạng! 🚀</p>
    <div style="margin-top:14px">${rows.map((r,i)=>`<div class="rankrow ${r.id===STATE.sid?'me':''}">
      <div class="rankno">${medal(i)}</div>
      <div style="flex:1;min-width:0"><b>${esc(r.name)}${r.id===STATE.sid?' (bạn)':''}</b><div class="muted" style="font-size:.82rem;font-weight:700">💎 ${r.mastered} thuộc · 📖 ${r.learned} đã học · 🔥 ${r.streak}</div></div>
      <div class="big" style="font-size:1.4rem;color:var(--brand-d)">${r.pts}</div>
    </div>`).join('')}</div>
  </div>`);
}

/* ================= tiện ích thời gian ================= */
function weekOf(d){const o=new Date(d);const day=(o.getDay()+6)%7;o.setDate(o.getDate()-day);return o.toISOString().slice(0,10);}
function fmtDur(s){s=s||0;const h=Math.floor(s/3600),m=Math.floor(s%3600/60);if(h)return `${h}h${String(m).padStart(2,'0')}`;return m?`${m}p${String(s%60).padStart(2,'0')}`:`${s}s`;}

/* ================= TRANG CHỦ / ĐĂNG NHẬP ================= */
const COURSES=[
  {id:'HSK1',sub:'Bắt đầu từ con số 0',       img:'c1.png',color:'#e8573f',ready:false},
  {id:'HSK2',sub:'Giao tiếp cơ bản',          img:'c2.png',color:'#2f7fd6',ready:false},
  {id:'HSK3',sub:'Tự tin nói – Hiểu sâu hơn', img:'c3.png',color:'#17936b',ready:true },
  {id:'HSK4',sub:'Nâng cao kỹ năng',          img:'c4.png',color:'#8257c4',ready:false},
  {id:'HSK5',sub:'Thành thạo tiếng Trung',    img:'c5.png',color:'#2f6fd6',ready:false}
];
function slug(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]/g,'');}
const mkCid=(lvl,ts,code)=>lvl+'__'+ts+'__'+code;
const ZALO='https://zalo.me/0368280988';
const soon=()=>toast('🚧 Mục này sắp ra mắt nha');

function viewLanding(){ showLanding(); }
function pickCourse(id){ const c=COURSES.find(x=>x.id===id); if(!c)return; if(!c.ready) return toast('🚧 '+id+' sắp ra mắt nha'); if(!FB_OK) return toast('Chưa kết nối máy chủ, thử lại sau'); STATE.courseId=id; STATE.authMode='login'; if(auth&&auth.currentUser){ return accountGate(id); } viewLogin(id); }
function accountGate(courseId){
  const u=auth.currentUser;
  if(!u) return viewLogin(courseId);
  authShell(courseId,'Tiếp tục', `
    <p style="text-align:center;line-height:1.7">Bạn đang đăng nhập bằng:<br><b>${esc(u.email||'')}</b></p>
    <button class="btn block" id="go">Tiếp tục vào học →</button>
    <p class="center" style="margin-top:12px"><button class="linklike" id="sw">Đăng nhập bằng tài khoản khác</button></p>`);
  $('#go').onclick=()=>routeByRole();
  $('#sw').onclick=async()=>{ try{ await auth.signOut(); }catch(e){} STATE.me=null; STATE.code=null; STATE.sid=null; STATE.authMode='login'; viewLogin(courseId); };
}

/* ================= AUTH (Firebase Authentication) ================= */
const usersCol=()=>db.collection('users');
const userRef=u=>usersCol().doc(u);
const CODE_CHARS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function genCode(level){
  const pre=(level||'HSK0').replace(/[^0-9]/g,'')||'0';
  let r=''; for(let i=0;i<5;i++) r+=CODE_CHARS[Math.floor(Math.random()*CODE_CHARS.length)];
  return 'H'+pre+'-'+r;
}
function authErr(e){
  const c=(e&&e.code)||'';
  if(c.includes('permission-denied')||c.includes('missing-permissions')) return 'Firebase từ chối quyền truy cập. Hãy cập nhật firestore.rules và triển khai lại Rules.';
  if(c.includes('unavailable')) return 'Firebase tạm thời không khả dụng. Kiểm tra mạng rồi thử lại.';
  if(c.includes('email-already-in-use')) return 'Email này đã đăng ký — thử Đăng nhập';
  if(c.includes('invalid-email')) return 'Email không hợp lệ';
  if(c.includes('weak-password')) return 'Mật khẩu quá yếu (cần ≥ 6 ký tự)';
  if(c.includes('wrong-password')||c.includes('invalid-credential')||c.includes('invalid-login')) return 'Sai email hoặc mật khẩu';
  if(c.includes('user-not-found')) return 'Chưa có tài khoản này — thử Đăng ký';
  if(c.includes('user-disabled')) return 'Tài khoản đã bị khóa';
  if(c.includes('too-many-requests')) return 'Thử lại sau ít phút nhé';
  if(c.includes('network')) return 'Lỗi mạng — kiểm tra kết nối (VPN?)';
  console.error(e); return 'Có lỗi, thử lại';
}
async function routeByRole(){
  const u=auth.currentUser; if(!u) return viewLogin(STATE.courseId);
  let us; try{ us=(await userRef(u.uid).get()).data(); }catch(e){ return toast(authErr(e)); }
  if(!us){ us={email:u.email,name:u.displayName||'',role:'student',createdAt:now()}; try{ await userRef(u.uid).set(us); }catch(e){} }
  try{ await userRef(u.uid).update({lastActive:now()}); }catch(e){}
  STATE.me=us; STATE.uid=u.uid;
  if(us.role==='owner') return viewOwner();
  if(us.role==='teacher') return viewTeacherHome();
  return enterStudent(us);
}
async function enterStudent(us){
  if(!us.classId) return viewJoinClass();
  const cls=await clsRef(us.classId).get();
  if(!cls.exists) return viewJoinClass('Lớp cũ không còn — nhập lại mã lớp mới nhé.');
  try{ const bn=await clsRef(us.classId).collection('banned').doc(auth.currentUser.uid).get(); if(bn.exists){ try{ await userRef(auth.currentUser.uid).update({classId:''}); }catch(e){} STATE.me.classId=''; return viewJoinClass('Bạn không còn trong lớp này. Liên hệ giáo viên nếu cần.'); } }catch(e){}
  const d=cls.data();
  STATE.code=us.classId; STATE.codeShort=d.code; STATE.courseId=d.level; STATE.cls=d; STATE.teacher=d.teacherName; STATE.sid=auth.currentUser.uid; STATE.role='student';
  const ref=stuRef(STATE.code,STATE.sid); const ss=await ref.get();
  if(!ss.exists) await ref.set({name:us.name||'',email:us.email||'',createdAt:now(),streak:0,lastDay:'',days:[]});
  await loadMe(); await loadCards(); DASH=null; ROUTE='lessons'; pageLesson();
}
function authShell(courseId,title,body){
  render(`<div class="wrap" style="max-width:520px"><div class="card login-compact">
    <p style="margin:0 0 4px"><button class="linklike" id="back">← Về trang chủ</button></p>
    <div class="center"><div class="avatar" style="width:52px;height:52px;margin-bottom:6px"><img src="avatar.png" alt=""></div><div><span class="coursebadge">📘 ${esc(courseId||'XiaoYu')}</span></div></div>
    <h2 class="center" style="margin-top:6px">${title}</h2>
    <div id="form" style="margin-top:16px">${body}</div>
  </div></div>`);
  $('#back').onclick=viewLanding;
}
function viewLogin(courseId){
  courseId=courseId||STATE.courseId||'HSK3'; STATE.courseId=courseId;
  STATE.authMode=STATE.authMode||'login';
  const mode=STATE.authMode;
  const seg=`<div class="seg" style="margin-bottom:16px"><button data-m="login" class="${mode==='login'?'on':''}">Đăng nhập</button><button data-m="signup" class="${mode==='signup'?'on':''}">Đăng ký</button></div>`;
  let body;
  if(mode==='login'){
    body=seg+`
      <div class="field ico"><label>Email</label><span class="ic">✉️</span><input id="email" type="email" autocomplete="email" placeholder="email@..." value="${esc(lsGet('lastEmail',''))}"></div>
      <div class="field ico"><label>Mật khẩu</label><span class="ic">🔑</span><input id="pw" type="password" autocomplete="current-password" placeholder="mật khẩu"></div>
      <button class="btn block" id="go">Đăng nhập</button>
      <p class="center" style="margin-top:10px"><button class="linklike" id="forgot">Quên mật khẩu?</button></p>`;
  }else{
    const r=STATE.signupRole||'student';
    body=seg+`
      <div class="seg" style="margin-bottom:12px"><button data-r="student" class="${r==='student'?'on':''}">🧑‍🎓 Học viên</button><button data-r="teacher" class="${r==='teacher'?'on':''}">👩‍🏫 Giáo viên</button></div>
      <div class="field ico"><label>Họ tên</label><span class="ic">🙂</span><input id="name" placeholder="VD: Minh Anh"></div>
      <div class="field ico"><label>Email</label><span class="ic">✉️</span><input id="email" type="email" autocomplete="email" placeholder="email@..."></div>
      <div class="field ico"><label>Mật khẩu (≥ 6 ký tự)</label><span class="ic">🔑</span><input id="pw" type="password" autocomplete="new-password" placeholder="mật khẩu"></div>
      ${r==='student'?`<div class="field ico"><label>Mã lớp (cô cấp)</label><span class="ic">🎫</span><input id="code" placeholder="VD: H3-ABC12" autocapitalize="characters"></div>`:''}
      <button class="btn block" id="go">Đăng ký</button>`;
  }
  authShell(courseId, (mode==='login'?'Đăng nhập':'Đăng ký')+' · '+esc(courseId), body);
  root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{STATE.authMode=b.dataset.m;viewLogin(courseId);});
  root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{STATE.signupRole=b.dataset.r;viewLogin(courseId);});
  if(mode==='login'){
    $('#go').onclick=doLogin; $('#forgot').onclick=doForgot;
    $('#pw').onkeydown=e=>{ if(e.key==='Enter') doLogin(); };
  }else{
    $('#go').onclick=doSignup;
  }
}
async function doLogin(){
  const email=($('#email').value||'').trim(), pw=$('#pw').value||'';
  if(!email||!pw) return toast('Nhập email + mật khẩu nha');
  const btn=$('#go'); btn.disabled=true; btn.textContent='Đang vào…';
  try{ await auth.signInWithEmailAndPassword(email,pw); lsSet('lastEmail',email); await routeByRole(); }
  catch(e){ btn.disabled=false; btn.textContent='Đăng nhập'; toast(authErr(e)); }
}
async function doSignup(){
  const role=STATE.signupRole||'student';
  const name=($('#name').value||'').trim(), email=($('#email').value||'').trim(), pw=$('#pw').value||'';
  if(!name||!email||!pw) return toast('Điền đủ họ tên, email, mật khẩu');
  if(pw.length<6) return toast('Mật khẩu cần từ 6 ký tự');
  let code='';
  if(role==='student'){
    code=($('#code').value||'').trim().toUpperCase(); if(!code) return toast('Nhập mã lớp cô cấp');
    const cls=await clsRef(code).get(); if(!cls.exists) return toast('Mã lớp không đúng — hỏi lại cô nhé');
  }
  const btn=$('#go'); btn.disabled=true; btn.textContent='Đang tạo…';
  try{
    const cred=await auth.createUserWithEmailAndPassword(email,pw);
    const uid=cred.user.uid;
    const doc={email,name,role,createdAt:now(),lastActive:now()};
    if(role==='student') doc.classId=code;
    await userRef(uid).set(doc);
    try{ await cred.user.updateProfile({displayName:name}); }catch(e){}
    lsSet('lastEmail',email);
    await routeByRole();
    toast('Tạo tài khoản thành công 🎉');
  }catch(e){ btn.disabled=false; btn.textContent='Đăng ký'; toast(authErr(e)); }
}
async function doForgot(){
  const email=(($('#email')&&$('#email').value)||'').trim();
  const to=email||prompt('Nhập email để nhận link đặt lại mật khẩu:');
  if(!to) return;
  try{ await auth.sendPasswordResetEmail(to); toast('Đã gửi mail đặt lại mật khẩu — kiểm tra hộp thư (cả Spam) nhé'); }
  catch(e){ toast(authErr(e)); }
}
function viewJoinClass(msg){
  authShell(STATE.courseId,'Vào lớp', `
    ${msg?`<p class="muted" style="margin-bottom:10px">${esc(msg)}</p>`:''}
    <div class="field ico"><label>Mã lớp (cô cấp)</label><span class="ic">🎫</span><input id="code" placeholder="VD: H3-ABC12" autocapitalize="characters"></div>
    <button class="btn block" id="go">Vào lớp</button>
    <p class="center muted" style="margin-top:10px"><button class="linklike" id="out">Đăng xuất</button></p>`);
  $('#out').onclick=doLogout;
  $('#go').onclick=async()=>{
    const code=($('#code').value||'').trim().toUpperCase(); if(!code) return toast('Nhập mã lớp');
    const cls=await clsRef(code).get(); if(!cls.exists) return toast('Mã lớp không đúng');
    const bn=await clsRef(code).collection('banned').doc(auth.currentUser.uid).get(); if(bn.exists) return toast('Bạn bị cấm vào lớp này');
    await userRef(auth.currentUser.uid).update({classId:code});
    STATE.me.classId=code; await enterStudent(STATE.me);
  };
}
async function doLogout(){ try{ await auth.signOut(); }catch(e){} STATE.role=null; STATE.me=null; STATE.code=null; STATE.sid=null; viewLanding(); }

/* ====== GIÁO VIÊN: chọn / tạo lớp ====== */
async function viewTeacherHome(){
  render(`<div class="wrap"><div class="card">
    <div class="apphero"><div class="spread"><div class="brand"><span class="mark" style="width:46px;height:46px"><img src="avatar.png" alt=""></span><span><b style="font-family:'Baloo 2';font-size:1.1rem">XiaoYu Class</b><small style="display:block;color:var(--muted);font-weight:700">Giáo viên · ${esc((STATE.me&&STATE.me.name)||'')}</small></span></div><span style="font-size:1.8rem">👩‍🏫</span></div></div>
    <div class="row" style="margin-top:16px"><button class="btn" id="mk">+ Tạo lớp mới</button></div>
    <div id="list" style="margin-top:14px"><p class="muted">Đang tải lớp…</p></div>
    <p class="center muted" style="margin-top:8px"><button class="linklike" id="out">Đăng xuất</button></p></div></div>`);
  $('#out').onclick=doLogout; $('#mk').onclick=()=>viewCreateClass(STATE.courseId);
  const list=$('#list');
  try{
    const q=await db.collection('classes').where('teacherUid','==',auth.currentUser.uid).get();
    if(q.empty){ list.innerHTML=`<div class="soft" style="padding:16px">Cô chưa có lớp nào. Bấm <b>+ Tạo lớp mới</b> — hệ thống sẽ cấp <b>mã lớp</b> để gửi cho học viên.</div>`; return; }
    list.innerHTML='';
    q.docs.forEach(dd=>{const c=dd.data();const b=document.createElement('button');b.className='listbtn';b.innerHTML=`<div class="spread"><b>Lớp ${esc(c.code)}</b><span class="pill">${esc(c.level)}</span></div>`;b.onclick=()=>{STATE.code=dd.id;STATE.codeShort=c.code;STATE.courseId=c.level;STATE.cls=c;STATE.teacher=c.teacherName;STATE.role='teacher';viewTeacher();};list.appendChild(b);});
  }catch(e){ list.innerHTML='<p class="muted">'+esc(authErr(e))+'</p>'; }
}
function viewCreateClass(courseId){
  courseId=courseId||STATE.courseId||'HSK3';
  render(`<div class="wrap"><div class="card"><h2>Tạo lớp mới</h2>
    <p class="muted">Hệ thống sẽ tự cấp <b>mã lớp</b> để cô gửi cho học viên.</p>
    <div style="margin-top:14px">
    <div class="field ico"><label>Trình độ</label><span class="ic">📘</span>
      <select id="lvl">${COURSES.map(c=>`<option value="${c.id}" ${c.id===courseId?'selected':''}>${c.id}</option>`).join('')}</select></div>
    <button class="btn block" id="save">Tạo lớp &amp; cấp mã</button>
    <p class="center" style="margin-top:12px"><button class="linklike" id="back">← Quay lại</button></p></div></div></div>`);
  $('#back').onclick=viewTeacherHome;
  $('#save').onclick=async()=>{
    const lvl=$('#lvl').value||courseId;
    const btn=$('#save'); btn.disabled=true; btn.textContent='Đang tạo…';
    try{
      let code, tries=0; do{ code=genCode(lvl); tries++; }while((await clsRef(code).get()).exists && tries<8);
      const data={code,level:lvl,teacherUid:auth.currentUser.uid,teacherName:(STATE.me&&STATE.me.name)||'',createdAt:now()};
      await clsRef(code).set(data);
      STATE.code=code; STATE.codeShort=code; STATE.courseId=lvl; STATE.cls=data; STATE.teacher=data.teacherName; STATE.role='teacher';
      toast('Đã tạo lớp 🎉 Mã: '+code); viewTeacher();
    }catch(e){ btn.disabled=false; btn.textContent='Tạo lớp & cấp mã'; toast(authErr(e)); }
  };
}

/* ================= CHỦ (OWNER) ================= */
async function viewOwner(){
  render(`<div class="wrap"><div class="card">
    <div class="apphero"><div class="spread"><div class="brand"><span class="mark" style="width:46px;height:46px"><img src="avatar.png" alt=""></span><span><b style="font-family:'Baloo 2';font-size:1.1rem">XiaoYu · Quản trị</b><small style="display:block;color:var(--muted);font-weight:700">Tài khoản chủ</small></span></div><span style="font-size:1.8rem">🛡️</span></div></div>
    <div class="seg" style="margin-top:16px"><button data-o="users" class="on">Tài khoản</button><button data-o="classes">Lớp học</button></div>
    <div id="opanel" style="margin-top:14px"><p class="muted">Đang tải…</p></div>
    <p class="center muted" style="margin-top:8px"><button class="linklike" id="teach">👩‍🏫 Chế độ giáo viên</button> &nbsp;·&nbsp; <button class="linklike" id="out">Đăng xuất</button></p></div></div>`);
  $('#out').onclick=doLogout; $('#teach').onclick=viewTeacherHome;
  root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-o]').forEach(x=>x.classList.remove('on'));b.classList.add('on'); b.dataset.o==='users'?ownerUsers():ownerClasses();});
  ownerUsers();
}
async function ownerUsers(){
  const p=$('#opanel'); p.innerHTML='<p class="muted">Đang tải tài khoản…</p>';
  try{
    const q=await usersCol().get();
    const rows=q.docs.map(d=>({uid:d.id,...d.data()}));
    const roleName={owner:'Chủ',teacher:'Giáo viên',student:'Học viên'};
    let html=`<div class="grid cols3"><div class="stat"><b>${rows.length}</b><span>TÀI KHOẢN</span></div><div class="stat"><b>${rows.filter(r=>r.role==='teacher').length}</b><span>GIÁO VIÊN</span></div><div class="stat"><b>${rows.filter(r=>r.role==='student').length}</b><span>HỌC VIÊN</span></div></div>
      <div class="tbl-wrap" style="margin-top:12px"><table><thead><tr><th>Email</th><th>Tên</th><th>Vai trò</th><th>Lớp</th><th>Hoạt động</th><th></th></tr></thead><tbody>`;
    rows.sort((a,b)=>(b.lastActive||0)-(a.lastActive||0)).forEach(r=>{
      html+=`<tr><td>${esc(r.email||'')}</td><td>${esc(r.name||'')}</td><td>${esc(roleName[r.role]||r.role||'')}</td><td>${esc(r.classId||'—')}</td><td class="muted">${r.lastActive?new Date(r.lastActive).toISOString().slice(0,10):'—'}</td><td><button class="btn sm reset" data-email="${esc(r.email||'')}">Reset MK</button></td></tr>`;
    });
    html+='</tbody></table></div><p class="muted" style="margin-top:8px">Mật khẩu được mã hóa — không hiển thị được. Dùng <b>Reset MK</b> để gửi mail đặt lại cho tài khoản.</p>';
    p.innerHTML=html;
    p.querySelectorAll('.reset').forEach(b=>b.onclick=async()=>{const em=b.dataset.email;if(!em)return;try{await auth.sendPasswordResetEmail(em);toast('Đã gửi mail đặt lại cho '+em);}catch(e){toast(authErr(e));}});
  }catch(e){ p.innerHTML='<p class="muted">Lỗi tải tài khoản — kiểm tra Security Rules đã cho owner đọc <b>users</b> chưa.</p>'; }
}
async function ownerClasses(){
  const p=$('#opanel'); p.innerHTML='<p class="muted">Đang tải lớp…</p>';
  try{
    const q=await db.collection('classes').get();
    if(q.empty){ p.innerHTML='<p class="muted">Chưa có lớp nào.</p>'; return; }
    let html=`<div class="tbl-wrap"><table><thead><tr><th>Mã lớp</th><th>Trình độ</th><th>Giáo viên</th><th>Tạo ngày</th></tr></thead><tbody>`;
    q.docs.forEach(d=>{const c=d.data();html+=`<tr><td><b>${esc(c.code)}</b></td><td>${esc(c.level)}</td><td>${esc(c.teacherName||'')}</td><td class="muted">${c.createdAt?new Date(c.createdAt).toISOString().slice(0,10):'—'}</td></tr>`;});
    html+='</tbody></table></div>'; p.innerHTML=html;
  }catch(e){ p.innerHTML='<p class="muted">Lỗi tải lớp.</p>'; }
}

/* ================= GIÁO VIÊN ================= */
/* ================= CONSOLE GIÁO VIÊN ================= */
const TC_CSS=`<style>
.tconsole{display:flex;gap:16px;max-width:1280px;margin:0 auto;padding:12px}
.tc-side{width:234px;flex:0 0 234px;background:var(--card,#fff);border:1px solid #e9eef5;border-radius:16px;padding:12px;position:sticky;top:12px;align-self:flex-start}
.tc-brand{display:flex;gap:10px;align-items:center;padding:6px 6px 12px;border-bottom:1px solid #eef2f7;margin-bottom:8px}
.tc-brand img{width:40px;height:40px;border-radius:50%}
.tc-nav{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:none;padding:9px 12px;border-radius:10px;font-weight:600;color:var(--fg,#243b53);cursor:pointer;font-size:.9rem}
.tc-nav:hover{background:#f1f5fb}
.tc-nav.on{background:#eef0ff;color:#4b43c4}
.tc-nav span{width:20px;text-align:center}
.tc-main{flex:1;min-width:0}
.tc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.tc-top h2{margin:0;font-family:'Baloo 2'}
.tc-ctx{background:#eef0ff;color:#4b43c4;padding:6px 12px;border-radius:999px;font-weight:700;font-size:.85rem;white-space:nowrap}
.dotc{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:middle}
.tc-tabs{display:flex;gap:2px;border-bottom:1px solid #eef2f7;margin:0 0 14px;flex-wrap:wrap}
.tc-tab{background:none;border:none;padding:8px 13px;font-weight:700;color:#8aa0b2;cursor:pointer;border-bottom:2px solid transparent;font-size:.88rem}
.tc-tab.on{color:#4b43c4;border-bottom-color:#4b43c4}
.tc-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.tc-filters select,.tc-filters input{padding:7px 10px;border:1px solid #e2e8f1;border-radius:9px;font:inherit;background:var(--card,#fff);color:inherit}
.tc-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.tc-head h3{margin:0;font-family:'Baloo 2';font-size:1.25rem}
.pbar{height:7px;background:#eef3f9;border-radius:5px;overflow:hidden;min-width:64px}
.pbar>span{display:block;height:100%;background:#6d5cf0;border-radius:5px}
.pbar.pg>span{background:#23b386}.pbar.py>span{background:#f0a500}.pbar.pr>span{background:#e5484d}
.barcell{display:flex;align-items:center;gap:8px}.barcell .pbar{flex:1}
.chip{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.78rem;font-weight:700;white-space:nowrap}
.chip.g{background:#e3f6ee;color:#17805a}.chip.y{background:#fdf1d6;color:#9a6a00}.chip.r{background:#fde8e8;color:#c0362f}.chip.b{background:#e7ecfb;color:#3a46b0}.chip.n{background:#eef2f7;color:#5b6b7b}
.avatarc{width:30px;height:30px;border-radius:50%;background:#e7ecfb;color:#3a46b0;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:.8rem;flex:0 0 30px}
.kv{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #f0f3f8;font-size:.88rem}
.kv:last-child{border-bottom:none}.kv b{text-align:right}
.dcard{border:1px dashed #cdd6e4!important}
.bubble{max-width:82%;padding:8px 11px;border-radius:12px;font-size:.88rem;line-height:1.5;margin:6px 0}
.bubble.ai{background:#f1f5fb;border-bottom-left-radius:3px}
.bubble.hs{background:#eef0ff;margin-left:auto;border-bottom-right-radius:3px}
.critbar{display:grid;grid-template-columns:120px 1fr 38px;gap:8px;align-items:center;margin:7px 0;font-size:.85rem}
.sk{background:linear-gradient(90deg,#f0f3f8,#e7edf4,#f0f3f8);border-radius:6px;color:transparent;user-select:none}
@media(max-width:760px){.tconsole{flex-direction:column;padding:8px}.tc-side{width:auto;flex:none;position:static;display:flex;gap:6px;overflow-x:auto;padding:8px}.tc-brand{display:none}.tc-nav{white-space:nowrap;width:auto}}
</style>`;
const TC_NAV=[['overview','📊','Tổng quan'],['classes','🏫','Quản lý lớp học'],['students','👥','Học viên'],['assignments','📝','Giao bài luyện tập'],['manualQueue','🧑‍🏫','Bài chờ chấm'],['practiceReports','📈','Báo cáo luyện tập'],['vocab','📖','Phân tích từ vựng'],['convo','💬','Lịch sử hội thoại AI'],['report','📋','Báo cáo buổi học'],['tests','🧾','Kiểm tra & đánh giá'],['progress','📊','Phân tích tiến bộ'],['settings','⚙️','Cài đặt']];
function viewTeacher(screen){
  liveCleanup();
  screen=screen||STATE.tcScreen||'overview'; STATE.tcScreen=screen;
  render(`${TC_CSS}<div class="tconsole">
    <aside class="tc-side">
      <div class="tc-brand"><img src="avatar.png" alt=""><div><b style="font-family:'Baloo 2'">XiaoYu Chinese</b><small style="display:block;color:var(--muted)">Giáo viên${STATE.me&&STATE.me.name?' · '+esc(STATE.me.name):''}</small></div></div>
      ${TC_NAV.map(([k,ic,lb])=>`<button class="tc-nav ${k===screen?'on':''}" data-s="${k}"><span>${ic}</span>${lb}</button>`).join('')}
      <button class="tc-nav" id="tc-out" style="margin-top:6px;color:#e5484d"><span>🚪</span>Đăng xuất</button>
    </aside>
    <main class="tc-main">
      <div class="tc-top"><div><h2 id="tc-title">…</h2><p class="muted" id="tc-sub" style="margin:2px 0 0;font-size:.9rem"></p></div><span class="tc-ctx">Lớp ${esc(STATE.codeShort||STATE.code)}</span></div>
      <div id="tc-teacher-notices" aria-live="polite"></div>
      <div id="panel"><p class="muted">Đang tải…</p></div>
    </main></div>`);
  root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>viewTeacher(b.dataset.s));
  $('#tc-out').onclick=doLogout;
  tcRoute(screen);
  clsRef(STATE.code).collection('manualGrading').get().then(snap=>{const n=snap.docs.filter(d=>['pending','in_review'].includes(d.data().status)).length;const nav=root.querySelector('[data-s=\"manualQueue\"]');if(nav){const old=nav.querySelector('.tc-pending-count');if(old)old.remove();if(n){const badge=document.createElement('b');badge.className='tc-pending-count';badge.textContent=n;nav.appendChild(badge);}}}).catch(e=>console.warn('Không tải được số bài chờ chấm',e));
  tcLoadTeacherNotifications();
}
async function tcLoadTeacherNotifications(){
  const host=$('#tc-teacher-notices');if(!host||!STATE.code)return;
  try{
    const snap=await clsRef(STATE.code).collection('teacherNotifications').where('read','==',false).get();
    const notices=snap.docs.map(d=>({id:d.id,...d.data()})).filter(n=>n.type==='manual_grading_request').sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
    if(!notices.length)return;
    host.innerHTML=`<section class="xy-teacher-card" style="margin:0 0 14px;border:1px solid #f4d58a;background:#fffaf0"><div class="spread"><div><b>🔔 Có ${notices.length} thông báo bài cần chấm</b><p class="muted" style="margin:4px 0 0">${notices.slice(0,3).map(n=>esc(n.message||n.title||'Học viên gửi yêu cầu chấm bài')).join('<br>')}</p></div><button type="button" class="btn sm" id="tc-open-manual-notices">Mở bài chờ chấm</button></div></section>`;
    toast(`🔔 Bạn có ${notices.length} yêu cầu chấm bài mới`);
    const btn=$('#tc-open-manual-notices');if(btn)btn.onclick=()=>viewTeacher('manualQueue');
    await Promise.all(notices.map(n=>clsRef(STATE.code).collection('teacherNotifications').doc(n.id).update({read:true,readAt:Date.now(),readBy:auth.currentUser.uid}).catch(e=>console.warn('Không đánh dấu được thông báo đã đọc',e))));
  }catch(e){console.warn('Không tải được thông báo giáo viên',e);}
}
function tcRoute(s){
  const meta={overview:['Bảng điều khiển giáo viên','Theo dõi & đánh giá quá trình học từ vựng của học viên'],assignments:['Giao bài luyện tập','Phân biệt nhiệm vụ bắt buộc và bài tự luyện'],manualQueue:['Bài chờ chấm','Các yêu cầu chấm thủ công từ học viên'],practiceReports:['Báo cáo luyện tập','Theo dõi lượt làm, điểm số và tiến độ theo học viên'],classes:['Quản lý lớp học','Danh sách lớp, lịch học & tài liệu'],students:['Học viên','Danh sách & hồ sơ từng học viên'],vocab:['Phân tích từ vựng','Tình trạng từ vựng của cả lớp'],convo:['Lịch sử hội thoại AI','Transcript & phân tích các buổi luyện nói'],report:['Báo cáo buổi học','Tổng kết từng buổi Live'],tests:['Kiểm tra & đánh giá','Bài kiểm tra & ngân hàng câu hỏi'],progress:['Phân tích tiến bộ','Xu hướng kết quả theo thời gian'],settings:['Cài đặt','Thông tin lớp học']};
  const t=$('#tc-title'),sub=$('#tc-sub'); if(t)t.textContent=(meta[s]||['',''])[0]; if(sub)sub.textContent=(meta[s]||['',''])[1];
  const body=$('#panel');
  if(s==='overview')return tcOverview(body);
  if(s==='assignments')return tcPracticeAssignments(body);
  if(s==='manualQueue')return tcManualQueue(body);
  if(s==='practiceReports')return tcPracticeReports(body);
  if(s==='classes')return tcClasses(body);
  if(s==='students')return teacherDash();
  if(s==='vocab')return tcVocab(body);
  if(s==='convo')return tcConvo(body);
  if(s==='report')return tcReport(body);
  if(s==='tests')return tcTests(body);
  if(s==='progress')return tcProgress(body);
  if(s==='settings')return tcSettings(body);
  body.innerHTML='<p class="muted">—</p>';
}
async function tcManualQueue(body){
  body.innerHTML='<div class="soft" style="padding:24px">Đang tải bài chờ chấm…</div>';
  try{const snap=await clsRef(STATE.code).collection('manualGrading').get();const rows=snap.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.status==='pending'||x.status==='in_review').sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
    body.innerHTML=`<section class="xy-teacher-card"><div class="spread"><div><h3>📥 Bài chờ chấm thủ công</h3><p class="muted">${rows.length} yêu cầu cần giáo viên xử lý.</p></div><span class="pill y">${rows.length} chờ chấm</span></div>${rows.length?rows.map(r=>`<article class="xy-manual-row"><div><b>${esc(r.studentName||'Học viên')}</b><small>${esc(r.typeLabel||r.type||'Bài luyện tập')} · Bộ ${r.setNumber||1} · ${r.createdAt?new Date(r.createdAt).toLocaleString('vi-VN'):''}</small><p>${esc(r.questionPrompt||'')}</p><div class="xy-student-answer">${esc(r.studentAnswer||'')}</div><small>AI: ${r.aiScore??'—'}/100 · ${esc(r.aiFeedback||'')}</small></div><button class="btn sm" data-grade="${esc(r.id)}">Mở chấm</button></article>`).join(''):'<div class="xy-empty-state"><b>Chưa có bài chờ chấm</b><p>Khi học viên gửi yêu cầu, bài sẽ xuất hiện tại đây.</p></div>'}</section>`;
    body.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{const r=rows.find(x=>x.id===b.dataset.grade);if(!r)return;body.innerHTML=`<section class="xy-teacher-card"><button class="linklike" id="grade-back">← Danh sách bài chờ chấm</button><h3>${esc(r.studentName||'Học viên')} · Chấm thủ công</h3><p class="muted">${esc(r.questionPrompt||'')}</p><div class="xy-student-answer">${esc(r.studentAnswer||'')}</div><p><b>Đáp án tham khảo:</b> ${esc(r.referenceAnswer||'—')}</p><p><b>Điểm AI:</b> ${r.aiScore??'—'}/100</p><label>Điểm giáo viên (0–100)</label><input id="manual-score" type="number" min="0" max="100" class="ansbox" value="${r.aiScore??''}"><label style="display:block;margin-top:12px">Nhận xét của giáo viên</label><textarea id="manual-comment" class="ansbox" rows="4" style="width:100%" placeholder="Nhập nhận xét và hướng dẫn sửa lỗi..."></textarea><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn btn-light" id="manual-draft">Lưu bản nháp</button><button class="btn" id="manual-send">Gửi kết quả cho học viên</button></div></section>`;$('#grade-back').onclick=()=>tcManualQueue(body);$('#manual-score').value=r.draftScore??r.aiScore??'';$('#manual-comment').value=r.draftComment||'';$('#manual-draft').onclick=async()=>{const raw=$('#manual-score').value,score=raw===''?null:Number(raw),comment=$('#manual-comment').value.trim();if(score!==null&&(!Number.isFinite(score)||score<0||score>100))return toast('Điểm phải từ 0 đến 100');try{await clsRef(STATE.code).collection('manualGrading').doc(r.id).update({status:'in_review',draftScore:score,draftComment:comment,draftSavedAt:Date.now(),teacherUid:auth.currentUser.uid});toast('Đã lưu bản nháp chấm');tcManualQueue(body);}catch(e){toast('Không lưu được bản nháp: '+authErr(e));}};$('#manual-send').onclick=async()=>{const score=Number($('#manual-score').value),comment=$('#manual-comment').value.trim();if(!Number.isFinite(score)||score<0||score>100)return toast('Điểm phải từ 0 đến 100');if(!comment)return toast('Bạn hãy nhập nhận xét cho học viên');const sendBtn=$('#manual-send');sendBtn.disabled=true;sendBtn.textContent='Đang gửi…';try{const cls=clsRef(STATE.code),gradeRef=cls.collection('manualGrading').doc(r.id),noticeRef=cls.collection('studentNotifications').doc(),attemptRef=r.attemptDocId?cls.collection('practiceAttempts').doc(r.attemptDocId):null;let attemptData=null;if(attemptRef){const attemptSnap=await attemptRef.get();if(attemptSnap.exists)attemptData=attemptSnap.data();}const sbtAttemptRef=(r.sbtAttemptId&&r.source==='sbt')?cls.collection('students').doc(r.uid).collection('sbt').doc(r.sbtAttemptId):null;let sbtAttemptData=null;if(sbtAttemptRef){const sbtSnap=await sbtAttemptRef.get();if(sbtSnap.exists)sbtAttemptData=sbtSnap.data();}const batch=db.batch(),gradedAt=Date.now();batch.update(gradeRef,{teacherUid:auth.currentUser.uid,teacherName:(STATE.me&&STATE.me.name)||'',teacherScore:score,teacherComment:comment,status:'graded',gradedAt});if(attemptRef&&attemptData){const answers=(attemptData.answers||[]).map(q=>q.questionId===r.questionId?{...q,teacherScore:score,teacherComment:comment}:q),officialScore=answers.length?Math.round(answers.reduce((n,q)=>n+(q.teacherScore??q.score??0),0)/answers.length):score;batch.update(attemptRef,{answers,teacherScore:score,teacherComment:comment,officialScore,gradingStatus:answers.some(q=>q.aiGraded&&q.teacherScore==null)?'partially_teacher_graded':'teacher_graded',gradedAt});}if(sbtAttemptRef&&sbtAttemptData){const zaoju=(sbtAttemptData.zaoju||[]).map(z=>Number(z.n)===Number(r.sbtQuestionNumber)?{...z,teacherScore:score,teacherComment:comment,teacherUid:auth.currentUser.uid,gradedAt}:z);batch.update(sbtAttemptRef,{zaoju,updatedAt:gradedAt});}batch.set(noticeRef,{uid:r.uid,type:'manual_grading_result',title:'Giáo viên đã chấm bài',message:`Giáo viên đã chấm ${r.typeLabel||'bài tập'} của bạn. Nhấn để xem điểm và nhận xét.`,requestId:r.id,teacherScore:score,teacherComment:comment,sbtAttemptId:r.sbtAttemptId||null,sbtUnit:r.sbtUnit||null,sbtQuestionNumber:r.sbtQuestionNumber||null,read:false,createdAt:gradedAt});await batch.commit();toast('Đã gửi kết quả chấm và thông báo cho học viên');tcManualQueue(body);}catch(e){console.error('Gửi kết quả chấm thủ công thất bại',e);sendBtn.disabled=false;sendBtn.textContent='Gửi kết quả cho học viên';toast('Không gửi được kết quả: '+authErr(e));}};});
  }catch(e){body.innerHTML=`<div class="soft">Không tải được danh sách: ${esc(authErr(e))}</div>`;}
}

async function tcPracticeAssignments(body){
  body.innerHTML='<div class="soft" style="padding:24px">Đang tải ngân hàng câu hỏi và danh sách học viên…</div>';
  try{
    const [bankSnap,stuSnap,asSnap]=await Promise.all([bankCol(STATE.code).where('status','==','published').get(),stuCol(STATE.code).get(),clsRef(STATE.code).collection('practiceAssignments').get()]);
    const sets=groupPublishedPracticeSets(bankSnap.docs.map(d=>({id:d.id,...d.data()})).concat(buildVocabPracticeQuestions()));
    const students=stuSnap.docs.map(d=>({id:d.id,...d.data()}));
    const assignments=asSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
    body.innerHTML=`<div class="xy-teacher-panel"><section class="xy-teacher-card"><span class="xy-eyebrow">CREATE ASSIGNMENT</span><h3>Giao bài luyện tập bắt buộc</h3><p class="muted">Bài được giao sẽ xuất hiện riêng trong giao diện học viên và được tính vào tiến độ bắt buộc.</p><label>Chọn bộ luyện tập</label><select id="assign-set" class="ansbox" style="width:100%">${sets.map(x=>`<option value="${esc(x.id)}">${esc(practiceTypeMeta(x.type)[0])} · Bộ ${x.number} (${x.total} câu)</option>`).join('')}</select><label style="display:block;margin-top:12px">Giao cho</label><select id="assign-target" class="ansbox" style="width:100%"><option value="all">Toàn bộ lớp</option>${students.map(s=>`<option value="${esc(s.id)}">${esc(s.name||s.displayName||s.id)}</option>`).join('')}</select><label style="display:block;margin-top:12px">Tên nhiệm vụ</label><input id="assign-title" class="ansbox" style="width:100%" placeholder="Ví dụ: Ôn tập Bài 5 - Dịch Việt sang Trung"><label style="display:block;margin-top:12px">Hạn hoàn thành (không bắt buộc)</label><input id="assign-due" type="date" class="ansbox"><button class="btn" id="assign-create" style="margin-top:14px" ${sets.length?'':'disabled'}>＋ Giao bài</button>${sets.length?'':'<p class="muted">Chưa có bộ luyện tập nào trong ngân hàng câu hỏi đã phát hành.</p>'}</section><section class="xy-teacher-card"><div class="spread"><h3>Danh sách nhiệm vụ đã giao</h3><span class="pill">${assignments.length}</span></div>${assignments.length?assignments.map(a=>`<div class="xy-assignment-row"><div><b>${esc(a.title||a.typeLabel||'Bài luyện tập')}</b><small>${a.targetUid==='all'?'Toàn bộ lớp':esc(students.find(s=>s.id===a.targetUid)?.name||'Học viên')} · ${a.createdAt?new Date(a.createdAt).toLocaleDateString('vi-VN'):''}</small></div><span class="pill">${a.status||'Đang giao'}</span></div>`).join(''):'<p class="muted">Chưa giao bài luyện tập nào.</p>'}</section></div>`;
    $('#assign-create').onclick=async()=>{const set=sets.find(x=>x.id===$('#assign-set').value);if(!set)return toast('Chưa có bộ luyện tập hợp lệ');const target=$('#assign-target').value;const due=$('#assign-due').value;const doc={setId:set.id,questionIds:set.items.map(q=>q.id),lessonIds:[...new Set(set.items.flatMap(q=>q.lessonIds||[]))],setNumber:set.number,type:set.type,typeLabel:practiceTypeMeta(set.type)[0],targetUid:target,title:$('#assign-title').value.trim()||`${practiceTypeMeta(set.type)[0]} · Bộ ${set.number}`,teacherUid:auth.currentUser.uid,teacherName:(STATE.me&&STATE.me.name)||'',createdAt:Date.now(),dueAt:due?new Date(due+'T23:59:59').getTime():null,status:'active'};try{await clsRef(STATE.code).collection('practiceAssignments').add(doc);toast('Đã giao bài luyện tập');tcPracticeAssignments(body);}catch(e){console.error(e);toast('Không giao được bài: '+authErr(e));}};
  }catch(e){body.innerHTML=`<div class="soft">Không tải được dữ liệu: ${esc(authErr(e))}</div>`;}
}
async function tcPracticeReports(body){
  body.innerHTML='<div class="soft" style="padding:24px">Đang tổng hợp báo cáo luyện tập…</div>';
  try{
    const [attemptSnap,stuSnap,assignSnap]=await Promise.all([clsRef(STATE.code).collection('practiceAttempts').get(),stuCol(STATE.code).get(),clsRef(STATE.code).collection('practiceAssignments').get()]);
    const students=stuSnap.docs.map(d=>({id:d.id,...d.data()}));const attempts=attemptSnap.docs.map(d=>({id:d.id,...d.data()}));const assignments=assignSnap.docs.map(d=>({id:d.id,...d.data()}));
    const avg=attempts.length?Math.round(attempts.reduce((n,a)=>n+(a.officialScore??a.score??0),0)/attempts.length):0;
    body.innerHTML=`<div class="grid cols3"><div class="stat"><b>${students.length}</b><span>HỌC VIÊN</span></div><div class="stat"><b>${attempts.length}</b><span>LƯỢT LUYỆN TẬP</span></div><div class="stat"><b>${avg}</b><span>ĐIỂM TRUNG BÌNH</span></div></div><section class="xy-teacher-card" style="margin-top:16px"><h3>Tiến độ từng học viên</h3><div class="xy-report-table"><div class="xy-report-row head"><span>Học viên</span><span>Lượt làm</span><span>Điểm TB</span><span>Bắt buộc</span></div>${students.map(st=>{const aa=attempts.filter(a=>a.uid===st.id);const req=new Set(aa.filter(a=>a.required&&a.assignmentId).map(a=>a.assignmentId)).size;const av=aa.length?Math.round(aa.reduce((n,a)=>n+(a.officialScore??a.score??0),0)/aa.length):0;const assigned=assignments.filter(a=>a.targetUid==='all'||a.targetUid===st.id).length;return `<div class="xy-report-row"><b>${esc(st.name||st.displayName||st.id)}</b><span>${aa.length}</span><span>${aa.length?av+'/100':'—'}</span><span>${req}/${assigned}</span></div>`;}).join('')}</div></section><section class="xy-teacher-card" style="margin-top:16px"><h3>Tiến độ theo bài học</h3>${LESSONS.map(l=>{const rows=attempts.filter(a=>(a.lessonIds||[]).includes(l.id));return `<div class="xy-lesson-practice-row"><span>${esc(l.title)}</span><b>${rows.length} lượt · ${rows.length?Math.round(rows.reduce((n,a)=>n+(a.officialScore??a.score??0),0)/rows.length):0} điểm TB</b></div>`;}).join('')}</section><section class="xy-teacher-card" style="margin-top:16px"><h3>Lịch sử bài làm gần đây</h3>${attempts.sort((a,b)=>(b.completedAt||0)-(a.completedAt||0)).slice(0,50).map(a=>`<div class="xy-assignment-row"><div><b>${esc(a.studentName||students.find(s=>s.id===a.uid)?.name||'Học viên')} · ${esc(a.typeLabel||a.type||'Luyện tập')} · Bộ ${a.setNumber||1}</b><small>${a.completedAt?new Date(a.completedAt).toLocaleString('vi-VN'):'—'} · ${a.correct||0}/${a.total||0} câu đạt</small></div><strong>${a.officialScore??a.score??'—'}/100</strong></div>`).join('')||'<p class="muted">Chưa có lượt làm nào.</p>'}</section>`;
  }catch(e){body.innerHTML=`<div class="soft">Không tải được báo cáo: ${esc(authErr(e))}</div>`;}
}

async function classData(force){
  if(!force && STATE._rowsCode===STATE.code && STATE._rows) return STATE._rows;
  const d=await loadClassRows(); STATE._rows=d; STATE._rowsCode=STATE.code; return d;
}
function classAgg(rows){
  const curr=(typeof ALLWORDS!=='undefined'?ALLWORDS.length:0);
  const n=rows.length;
  const avgAcc=n?Math.round(rows.reduce((a,r)=>a+r.acc,0)/n):0;
  const totTime=rows.reduce((a,r)=>a+r.time,0);
  const totSess=rows.reduce((a,r)=>a+(r.sessions||0),0);
  const avgProg=(curr&&n)?Math.round(rows.reduce((a,r)=>a+Math.min(r.learned,curr)/curr,0)/n*100):0;
  const classBk=rows.reduce((o,r)=>({g:o.g+r.bk.g,b:o.b+r.bk.b,a:o.a+r.bk.a,wt:o.wt+r.bk.wt,total:o.total+r.bk.total}),{g:0,b:0,a:0,wt:0,total:0});
  return {curr,n,avgAcc,totTime,totSess,avgProg,classBk};
}
function pctOf(v,t){ return t?Math.round(v/t*100):0; }
function tcShell(body,ic,title,desc){
  body.innerHTML=`<div class="soft" style="padding:40px 20px;text-align:center"><div style="font-size:2.4rem">${ic}</div><h3 style="margin:8px 0">${esc(title)}</h3><p class="muted" style="max-width:480px;margin:0 auto;line-height:1.6">${esc(desc)}</p><p style="margin-top:14px"><span class="pill">⏳ Sắp ra mắt</span></p></div>`;
}
async function loadClassRows(){
  const stus=await stuCol(STATE.code).get(); const WM=wordMap(); const rows=[]; const classWeak={};
  for(const s of stus.docs){ const d=s.data();
    const cards=(await cardsCol(STATE.code,s.id).get()).docs.map(x=>x.data());
    const sess=(await sessCol(STATE.code,s.id).get()).docs.map(x=>x.data());
    const cardMap={}; cards.forEach(c=>cardMap[c.wid]=c);
    const bk=bucketsFromCards(cardMap);
    cards.forEach(c=>{ if((c.wrong||0)>(c.correct||0)) classWeak[c.wid]=(classWeak[c.wid]||0)+1; });
    const totSec=sess.reduce((n,x)=>n+(x.dur||0),0), rev=sess.reduce((n,x)=>n+(x.reviewed||0),0), corr=sess.reduce((n,x)=>n+(x.correct||0),0);
    let results=[]; try{ results=(await resCol(STATE.code,s.id).get()).docs.map(x=>x.data()); }catch(e){}
    const scored=results.filter(x=>typeof x.score==='number');
    const testAvg=scored.length?Math.round(scored.reduce((n,x)=>n+x.score,0)/scored.length):null;
    rows.push({uid:s.id,name:d.name||'(chưa đặt tên)',email:d.email||'',streak:d.streak||0,learned:cards.length,mastered:bk.g,learning:bk.b,weak:bk.a,wait:bk.wt,bk,sessions:sess.length,time:totSec,acc:rev?Math.round(corr/rev*100):0,testAvg,results,cards,sess,cardMap});
  }
  return {rows,classWeak,WM};
}
function donutSvg(bk){
  const segs=[['#23b386',bk.g],['#2f9fd6',bk.b],['#f0a500',bk.a],['#e5484d',bk.wt]];
  const tot=bk.total||1; let off=25; let arcs='';
  segs.forEach(([c,v])=>{ const pct=tot?v/tot*100:0; if(pct>0.01){ arcs+=`<circle cx="21" cy="21" r="15.9" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="${pct.toFixed(2)} ${(100-pct).toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"></circle>`; } off-=pct; });
  return `<svg viewBox="0 0 42 42" width="126" height="126"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#eef3f9" stroke-width="5"></circle>${arcs}</svg>`;
}
function lineChart(points){
  const w=520,h=170,pad=28;
  if(!points||points.length<2) return '<p class="muted" style="padding:24px 0;text-align:center">Chưa đủ dữ liệu để vẽ biểu đồ (cần ít nhất 2 buổi học).</p>';
  const mx=w-pad,my=h-pad;
  const xs=i=>pad+(i/(points.length-1))*(mx-pad), ys=v=>my-(v/100)*(my-pad);
  const d=points.map((p,i)=>`${i?'L':'M'}${xs(i).toFixed(1)} ${ys(p.y).toFixed(1)}`).join(' ');
  const dots=points.map((p,i)=>`<circle cx="${xs(i).toFixed(1)}" cy="${ys(p.y).toFixed(1)}" r="3.2" fill="#6d5cf0"></circle>`).join('');
  let grid=''; [0,25,50,75,100].forEach(v=>{const y=ys(v).toFixed(1);grid+=`<line x1="${pad}" y1="${y}" x2="${mx}" y2="${y}" stroke="#eef2f7"></line><text x="4" y="${(+y+3).toFixed(1)}" font-size="9" fill="#9aa8b8">${v}</text>`;});
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;margin-top:8px">${grid}<path d="${d}" fill="none" stroke="#6d5cf0" stroke-width="2.5" stroke-linejoin="round"></path>${dots}</svg>`;
}
async function tcOverview(body){
  body.innerHTML='<p class="muted">Đang tổng hợp dữ liệu lớp…</p>';
  let data; try{ data=await loadClassRows(); }catch(e){ body.innerHTML='<p class="muted">Lỗi tải dữ liệu. Thử lại.</p>'; return; }
  const {rows,classWeak,WM}=data;
  const curr=(typeof ALLWORDS!=='undefined'?ALLWORDS.length:0);
  const n=rows.length;
  const avgAcc=n?Math.round(rows.reduce((a,r)=>a+r.acc,0)/n):0;
  const totTime=rows.reduce((a,r)=>a+r.time,0);
  const avgProg=(curr&&n)?Math.round(rows.reduce((a,r)=>a+Math.min(r.learned,curr)/curr,0)/n*100):0;
  const classBk=rows.reduce((o,r)=>({g:o.g+r.bk.g,b:o.b+r.bk.b,a:o.a+r.bk.a,wt:o.wt+r.bk.wt,total:o.total+r.bk.total}),{g:0,b:0,a:0,wt:0,total:0});
  const wa={}; rows.forEach(r=>r.cards.forEach(c=>{const x=wa[c.wid]||(wa[c.wid]={cr:0,wr:0});x.cr+=(c.correct||0);x.wr+=(c.wrong||0);}));
  const hard=Object.keys(classWeak).map(id=>{const a=wa[id]||{cr:0,wr:0};return{w:WM[id],n:classWeak[id],pct:(a.cr+a.wr)?Math.round(a.cr/(a.cr+a.wr)*100):0};}).filter(x=>x.w).sort((a,b)=>b.n-a.n).slice(0,5);
  const br={good:rows.filter(r=>r.acc>=90).length,ok:rows.filter(r=>r.acc>=75&&r.acc<90).length,help:rows.filter(r=>r.acc>=60&&r.acc<75).length,fail:rows.filter(r=>r.acc<60).length};
  const byDate={}; rows.forEach(r=>r.sess.forEach(s=>{const k=s.startedAt?new Date(s.startedAt).toISOString().slice(0,10):null;const rev=s.reviewed||0;if(!k||!rev)return;byDate[k]=byDate[k]||{rev:0,cr:0};byDate[k].rev+=rev;byDate[k].cr+=(s.correct||0);}));
  const linePts=Object.keys(byDate).sort().map(k=>({y:Math.round(byDate[k].cr/byDate[k].rev*100)}));
  const cm=[];
  if(!n) cm.push('Chưa có học sinh — gửi mã lớp để các em đăng ký.');
  else{
    cm.push(`Lớp có <b>${n}</b> học sinh, độ đúng trung bình <b>${avgAcc}%</b>.`);
    if(hard.length) cm.push(`Từ cả lớp hay sai: <b>${hard.slice(0,3).map(h=>esc(h.w.hanzi)).join('、')}</b> — nên ôn chung.`);
    if(br.fail) cm.push(`<b>${br.fail}</b> học viên dưới 60% — cần hỗ trợ thêm.`);
    if(totTime===0) cm.push('Chưa có hoạt động học — nhắc học sinh bắt đầu luyện.');
  }
  const dashed='border:1px dashed #cdd6e4';
  body.innerHTML=`
  ${!n?`<div class="soft" style="padding:14px;margin-bottom:12px"><p class="muted" style="margin:0">👋 Lớp chưa có học sinh. Gửi mã lớp <b>${esc(STATE.codeShort||STATE.code)}</b> để các em đăng ký — <b>mọi số liệu dưới đây sẽ tự cập nhật</b> khi học sinh bắt đầu học.</p></div>`:''}
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px">
    <div class="stat"><b>${n}</b><span>SỐ HỌC SINH</span></div>
    <div class="stat"><b>${avgProg}%</b><span>TIẾN ĐỘ GIÁO TRÌNH TB</span></div>
    <div class="stat"><b>${avgAcc}%</b><span>TỶ LỆ TRẢ LỜI ĐÚNG</span></div>
    <div class="stat"><b>${curr}</b><span>TỪ VỰNG GIÁO TRÌNH</span></div>
    <div class="stat"><b>${fmtDur(totTime)}</b><span>TỔNG THỜI GIAN HỌC</span></div>
  </div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px;margin-top:14px">
    <div class="soft" style="padding:14px;min-width:0"><b>📈 Tiến độ trung bình của lớp</b>${lineChart(linePts)}</div>
    <div class="soft" style="padding:14px"><b>🫧 Mức độ nắm vững từ vựng (toàn lớp)</b>
      <div style="display:flex;gap:16px;align-items:center;margin-top:10px;flex-wrap:wrap">${donutSvg(classBk)}
      <div style="font-size:.85rem;line-height:2">
        <div><span class="dotc" style="background:#23b386"></span>Vận dụng tốt <b>${classBk.g}</b></div>
        <div><span class="dotc" style="background:#2f9fd6"></span>Đã nhận biết <b>${classBk.b}</b></div>
        <div><span class="dotc" style="background:#f0a500"></span>Chưa vững <b>${classBk.a}</b></div>
        <div><span class="dotc" style="background:#e5484d"></span>Chưa ghi nhớ <b>${classBk.wt}</b></div>
      </div></div></div>
    <div class="soft" style="padding:14px"><div class="spread"><b>🎥 Lớp học trực tuyến (Live)</b></div>
      <p class="muted" style="margin:8px 0">Mở buổi luyện nghe–nói với AI: học sinh vào phòng, AI hỏi – học sinh nói – AI chấm, mọi lượt lưu vào Lịch sử hội thoại.</p>
      <button class="btn block" id="toLive">▶ Mở phòng Live</button></div>
  </div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:14px">
    <div class="soft" style="padding:14px"><b>🔥 Top từ vựng cần ôn tập của lớp</b>${hard.length?`<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Từ</th><th>Nghĩa</th><th>% đúng</th><th>Số em sai</th></tr></thead><tbody>${hard.map(h=>`<tr><td style="font-size:1.05rem">${esc(h.w.hanzi)}</td><td>${esc(h.w.vi)}</td><td>${h.pct}%</td><td><b>${h.n}</b></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted" style="margin-top:8px">Chưa có từ khó nổi bật.</p>'}</div>
    <div class="soft" style="padding:14px"><b>✨ Nhận xét & đề xuất</b><ul style="margin:8px 0 0;padding-left:18px;line-height:1.8;font-size:.9rem">${cm.map(c=>`<li>${c}</li>`).join('')}</ul><p class="muted" style="margin-top:8px;font-size:.76rem">*Tổng hợp tự động từ dữ liệu. Nhận xét bằng AI sẽ bổ sung sau.</p></div>
    <div class="soft" style="padding:14px"><div class="spread"><b>👥 Quản lý học viên</b><button class="linklike" id="toStu2">Chi tiết →</button></div><div style="margin-top:10px;font-size:.9rem;line-height:2.2">
      <div class="spread"><span>🟢 Đạt tốt (≥90%)</span><b>${br.good}</b></div>
      <div class="spread"><span>🔵 Đạt (75–89%)</span><b>${br.ok}</b></div>
      <div class="spread"><span>🟠 Cần hỗ trợ (60–74%)</span><b>${br.help}</b></div>
      <div class="spread"><span>🔴 Chưa đạt (&lt;60%)</span><b>${br.fail}</b></div>
    </div></div>
    <div class="soft" style="padding:14px"><div class="spread"><b>📖 Phân tích từ vựng</b><button class="linklike" id="toVocab">Chi tiết →</button></div>
      <div style="display:flex;gap:12px;align-items:center;margin-top:10px;flex-wrap:wrap">${donutSvg(classBk)}
      <div style="font-size:.84rem;line-height:1.95">
        <div>Tổng số từ <b>${curr}</b></div>
        <div><span class="dotc" style="background:#23b386"></span>Vận dụng tốt <b>${classBk.g}</b></div>
        <div><span class="dotc" style="background:#f0a500"></span>Chưa vững <b>${classBk.a}</b></div>
        <div><span class="dotc" style="background:#e5484d"></span>Cần ôn <b>${classBk.wt}</b></div>
      </div></div></div>
  </div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:14px">
    <div class="soft" style="padding:14px;${dashed}"><div class="spread"><b>📋 Báo cáo buổi học (tổng hợp)</b><button class="linklike" id="toReport">→</button></div><p class="muted" style="margin-top:10px">Báo cáo mỗi buổi Live (tỷ lệ đúng, vận dụng từ, nhận xét) — hiện khi có buổi Live.</p></div>
    <div class="soft" style="padding:14px;${dashed}"><div class="spread"><b>📝 Kiểm tra & đánh giá</b><button class="linklike" id="toTests">→</button></div><p class="muted" style="margin-top:10px">Chưa có bài kiểm tra. Tạo bài kiểm tra & ngân hàng câu hỏi — giai đoạn sau.</p></div>
    <div class="soft" style="padding:14px"><div class="spread"><b>📈 Phân tích tiến bộ</b><button class="linklike" id="toProg">→</button></div>${linePts.length>=2?lineChart(linePts):'<p class="muted" style="margin-top:10px">Cần ≥2 buổi học để thấy xu hướng tiến bộ.</p>'}</div>
  </div>`;
  const on=(id,s)=>{const b=$(id);if(b)b.onclick=()=>viewTeacher(s);};
  {const _l=$('#toLive');if(_l)_l.onclick=()=>liveSetup();}
  on('#toStu2','students');on('#toVocab','vocab');on('#toReport','report');on('#toTests','tests');on('#toProg','progress');
}
function bucketsForIds(rows, ids){
  let g=0,b=0,a=0,wt=0;
  rows.forEach(r=>{ ids.forEach(id=>{ const c=r.cardMap[id];
    if(!c){wt++;return;}
    if((c.mastery||0)>=5)g++;
    else if((c.wrong||0)>(c.correct||0))a++;
    else if((c.mastery||0)>=1)b++;
    else wt++;
  });});
  return {g,b,a,wt,total:g+b+a+wt};
}
function vocLegend(bk){
  const t=bk.total||1;
  return `<div style="font-size:.86rem;line-height:2.1">
    <div class="spread"><span><span class="dotc" style="background:#23b386"></span>Vận dụng tốt</span><b>${pctOf(bk.g,t)}% (${bk.g})</b></div>
    <div class="spread"><span><span class="dotc" style="background:#2f9fd6"></span>Đã nhận biết</span><b>${pctOf(bk.b,t)}% (${bk.b})</b></div>
    <div class="spread"><span><span class="dotc" style="background:#f0a500"></span>Chưa vững</span><b>${pctOf(bk.a,t)}% (${bk.a})</b></div>
    <div class="spread"><span><span class="dotc" style="background:#e5484d"></span>Chưa ghi nhớ</span><b>${pctOf(bk.wt,t)}% (${bk.wt})</b></div>
  </div>`;
}
async function tcVocab(body){
  body.innerHTML='<p class="muted">Đang phân tích từ vựng…</p>';
  let data; try{ data=await classData(); }catch(e){ body.innerHTML='<p class="muted">Lỗi tải dữ liệu.</p>'; return; }
  const {rows,classWeak,WM}=data;
  const curr=(typeof ALLWORDS!=='undefined'?ALLWORDS.length:0);
  const lessons=(typeof LESSONS!=='undefined'?LESSONS:[]);
  const wa={}; rows.forEach(r=>r.cards.forEach(c=>{const x=wa[c.wid]||(wa[c.wid]={cr:0,wr:0});x.cr+=(c.correct||0);x.wr+=(c.wrong||0);}));
  const waPct=id=>{const x=wa[id]||{cr:0,wr:0};const t=x.cr+x.wr;return t?Math.round(x.cr/t*100):null;};
  const allIds=(typeof ALLWORDS!=='undefined'?ALLWORDS.map(w=>w.id):[]);
  let tab='tq', lesId='all';
  const empty=!rows.length;
  function weakRows(ids){
    const set=ids?new Set(ids):null;
    return Object.keys(classWeak).map(id=>({w:WM[id],n:classWeak[id],pct:waPct(id)}))
      .filter(x=>x.w && (!set||set.has(x.w.id))).sort((a,b)=>b.n-a.n);
  }
  function wbar(pct){ const cls=pct==null?'':pct>=75?'pg':pct>=50?'py':'pr'; return `<div class="barcell"><div class="pbar ${cls}"><span style="width:${pct==null?0:pct}%"></span></div><span>${pct==null?'—':pct+'%'}</span></div>`; }
  function render(){
    const ids=lesId==='all'?allIds:(lessons.find(l=>l.id===lesId)||{words:[]}).words.map(w=>w.id);
    const bk=lesId==='all'?classAgg(rows).classBk:bucketsForIds(rows,ids);
    const centerN=lesId==='all'?curr:ids.length;
    const lesSel=`<select id="vles"><option value="all">Toàn giáo trình</option>${lessons.map(l=>`<option value="${l.id}" ${l.id===lesId?'selected':''}>${esc(l.title)}</option>`).join('')}</select>`;
    let html=`<div class="tc-head"><div class="tc-filters">${lesSel}<span class="chip b">Toàn lớp · ${rows.length} HV</span></div></div>
      <div class="tc-tabs">
        ${[['tq','Tổng quan'],['bai','Theo bài học'],['hv','Theo học viên'],['on','Từ cần ôn tập']].map(([k,l])=>`<button class="tc-tab ${tab===k?'on':''}" data-t="${k}">${l}</button>`).join('')}
      </div><div id="vbody"></div>`;
    body.innerHTML=html;
    body.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();});
    const vl=$('#vles')||$('#vles'); if(vl)vl.onchange=()=>{lesId=vl.value;render();};
    const vb=$('#vbody');
    if(empty){ vb.innerHTML='<div class="soft" style="padding:28px;text-align:center"><p class="muted">Chưa có dữ liệu học — số liệu từ vựng sẽ tự hiện khi học sinh bắt đầu học. Cấu trúc phân tích đã sẵn sàng.</p></div>'; return; }
    if(tab==='tq'){
      const hw=weakRows(lesId==='all'?null:ids).slice(0,8);
      vb.innerHTML=`<div class="grid" style="grid-template-columns:1fr 1.25fr;gap:14px">
        <div class="soft" style="padding:16px"><b>🫧 Mức độ nắm vững (lượt từ · toàn lớp)</b>
          <div style="display:flex;gap:18px;align-items:center;margin-top:12px;flex-wrap:wrap">
            <div style="position:relative;width:126px;height:126px">${donutSvg(bk)}<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><b style="font-size:1.3rem;font-family:'Baloo 2'">${centerN}</b><small class="muted">từ vựng</small></div></div>
            <div style="flex:1;min-width:150px">${vocLegend(bk)}</div></div></div>
        <div class="soft" style="padding:16px"><b>⚠️ Từ vựng cần ôn tập nhiều nhất</b>${hw.length?`<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Từ vựng</th><th>Nghĩa</th><th>Tỷ lệ dùng đúng</th></tr></thead><tbody>${hw.map(h=>`<tr><td style="font-size:1.1rem">${esc(h.w.hanzi)} <small class="muted" style="font-size:.72rem">${esc(h.w.pinyin)}</small></td><td>${esc(h.w.vi)}</td><td>${wbar(h.pct)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted" style="margin-top:8px">Chưa có từ nào bị sai nổi bật. 👍</p>'}</div></div>`;
    } else if(tab==='bai'){
      vb.innerHTML=lessons.length?lessons.map(l=>{const lb=bucketsForIds(rows,l.words.map(w=>w.id));return `<div class="soft" style="padding:14px;margin-bottom:10px"><div class="spread"><b>${esc(l.title)}</b><span class="pill">${l.words.length} từ · nắm vững ${pctOf(lb.g,lb.total)}%</span></div>${statusBar(lb)}<details style="margin-top:6px"><summary style="cursor:pointer;font-weight:600;font-size:.86rem;color:#4b43c4">Xem danh sách từ</summary><div class="tbl-wrap" style="margin-top:6px"><table><tbody>${l.words.map(w=>`<tr><td style="font-size:1.05rem">${esc(w.hanzi)}</td><td class="muted">${esc(w.pinyin)}</td><td>${esc(w.vi)}</td><td style="width:120px">${wbar(waPct(w.id))}</td></tr>`).join('')}</tbody></table></div></details></div>`;}).join(''):'<p class="muted">Chưa nạp danh sách bài.</p>';
    } else if(tab==='hv'){
      vb.innerHTML=`<div class="soft" style="padding:12px"><div class="tbl-wrap"><table><thead><tr><th>Học viên</th><th>Vận dụng tốt</th><th>Đã nhận biết</th><th>Chưa vững</th><th>Chưa ghi nhớ</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.name)}</b></td><td><span class="chip g">${r.bk.g}</span></td><td><span class="chip b">${r.bk.b}</span></td><td><span class="chip y">${r.bk.a}</span></td><td><span class="chip n">${r.bk.wt}</span></td></tr>`).join('')}</tbody></table></div></div>`;
    } else {
      const wr=weakRows(lesId==='all'?null:ids);
      vb.innerHTML=`<div class="soft" style="padding:12px"><b>Từ cần ôn tập (${wr.length})</b>${wr.length?`<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Từ</th><th>Pinyin</th><th>Nghĩa</th><th>Số em sai</th><th>Tỷ lệ đúng</th></tr></thead><tbody>${wr.map(h=>`<tr><td style="font-size:1.1rem">${esc(h.w.hanzi)}</td><td class="muted">${esc(h.w.pinyin)}</td><td>${esc(h.w.vi)}</td><td><b>${h.n}</b></td><td style="width:130px">${wbar(h.pct)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted" style="margin-top:8px">Chưa có từ cần ôn nổi bật. 👍</p>'}</div>`;
    }
  }
  render();
}
function tcSettings(body){
  const c=STATE.cls||{};
  body.innerHTML=`<div class="soft" style="padding:16px"><b>Thông tin lớp</b>
    <div class="tbl-wrap" style="margin-top:10px"><table><tbody>
      <tr><td class="muted">Mã lớp</td><td><b>${esc(STATE.codeShort||STATE.code)}</b></td></tr>
      <tr><td class="muted">Trình độ</td><td>${esc(c.level||STATE.courseId||'')}</td></tr>
      <tr><td class="muted">Giáo viên</td><td>${esc(c.teacherName||(STATE.me&&STATE.me.name)||'')}</td></tr>
      <tr><td class="muted">Ngày tạo</td><td>${c.createdAt?new Date(c.createdAt).toISOString().slice(0,10):'—'}</td></tr>
    </tbody></table></div>
    <p class="muted" style="margin-top:10px;font-size:.85rem">Chia sẻ <b>mã lớp</b> cho học sinh để các em đăng ký vào lớp.</p>
    <p style="margin-top:12px"><button class="linklike" id="home">← Về danh sách lớp</button></p></div>`;
  const h=$('#home'); if(h)h.onclick=viewTeacherHome;
}
async function tcClasses(body){
  body.innerHTML='<p class="muted">Đang tải danh sách lớp…</p>';
  let tab='list', classes=[];
  try{ const q=await db.collection('classes').where('teacherUid','==',auth.currentUser.uid).get(); classes=q.docs.map(d=>({id:d.id,...d.data()})); }
  catch(e){ body.innerHTML='<p class="muted">Lỗi tải lớp.</p>'; return; }
  for(const c of classes){ try{ c._n=(await stuCol(c.id).get()).size; }catch(e){ c._n='—'; } }
  let agg=null; try{ agg=classAgg((await classData()).rows); }catch(e){}
  const cur=classes.find(c=>c.id===STATE.code)||classes[0]||{};
  function render(){
    const tabs=[['list','Danh sách lớp'],['sched','Lịch học'],['assign','Phân công'],['mat','Tài liệu lớp']];
    const trs=classes.map(c=>`<tr><td><b>Lớp ${esc(c.code)}</b></td><td>${esc(c.level||'')}</td><td>${c._n}</td><td class="muted">—</td><td><span class="chip g">Đang học</span></td><td><button class="btn sm go" data-id="${esc(c.id)}" title="Mở lớp">Mở</button></td></tr>`).join('');
    const other=tab==='sched'?'Lịch học từng lớp — sẽ bổ sung khi cô thiết lập thời khoá biểu.':tab==='assign'?'Phân công giáo viên/trợ giảng — dành cho giai đoạn nhiều lớp.':'Tài liệu & giáo trình của lớp — sắp bổ sung.';
    body.innerHTML=`<div class="tc-head"><div class="tc-tabs">${tabs.map(([k,l])=>`<button class="tc-tab ${tab===k?'on':''}" data-t="${k}">${l}</button>`).join('')}</div><div style="display:flex;gap:6px"><button class="btn sm" id="live">🎥 Mở phòng Live</button><button class="btn sm" id="mk">+ Tạo lớp học</button></div></div>
    <div class="grid" style="grid-template-columns:1.6fr 1fr;gap:14px">
      <div class="soft" style="padding:10px">${tab==='list'?`<div class="tbl-wrap"><table><thead><tr><th>Tên lớp</th><th>Khóa học</th><th>Số học viên</th><th>Lịch học</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>${classes.length?trs:`<tr><td colspan="6" class="muted" style="text-align:center;padding:16px">Chưa có lớp nào.</td></tr>`}</tbody></table></div>`:`<div style="padding:28px;text-align:center" class="muted">${other}</div>`}</div>
      <div class="soft" style="padding:16px"><b>Thông tin lớp: ${esc(cur.code||'—')}</b><div style="margin-top:10px">
        <div class="kv"><span>Khóa học</span><b>${esc(cur.level||'—')}</b></div>
        <div class="kv"><span>Số học viên</span><b>${agg?agg.n:(cur._n||'—')}</b></div>
        <div class="kv"><span>Đã tổ chức</span><b>${agg?agg.totSess+' buổi':'—'}</b></div>
        <div class="kv"><span>Tổng thời lượng</span><b>${agg?fmtDur(agg.totTime):'—'}</b></div>
        <div class="kv"><span>Tỷ lệ tham gia TB</span><b>—</b></div>
        <div class="kv"><span>Ngày tạo</span><b>${cur.createdAt?new Date(cur.createdAt).toISOString().slice(0,10):'—'}</b></div>
      </div><button class="btn block" id="detail" style="margin-top:12px">Xem chi tiết lớp →</button></div>
    </div>`;
    body.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();});
    const mk=$('#mk'); if(mk)mk.onclick=()=>viewCreateClass(STATE.courseId);
    const lv=$('#live'); if(lv)lv.onclick=()=>liveSetup();
    const dt=$('#detail'); if(dt)dt.onclick=()=>viewTeacher('students');
    body.querySelectorAll('.go').forEach(b=>b.onclick=()=>{const c=classes.find(x=>x.id===b.dataset.id);if(!c)return;STATE.code=c.id;STATE.codeShort=c.code;STATE.courseId=c.level;STATE.cls=c;STATE._rows=null;viewTeacher('overview');});
  }
  render();
}
async function tcConvo(body){
  body.innerHTML='<p class="muted">Đang tải hội thoại…</p>';
  let turns=[];
  try{ const q=await turnsCol(STATE.code).get(); turns=q.docs.map(d=>d.data()); }catch(e){}
  turns.sort((a,b)=>(a.at||0)-(b.at||0));
  if(!turns.length){
    body.innerHTML=`<div class="soft dcard" style="padding:20px;text-align:center"><div style="font-size:1.8rem">💬</div><p class="muted" style="max-width:520px;margin:8px auto 0">Chưa có hội thoại nào. Khi cô <b>mở phòng Live</b> và học sinh luyện nói với AI, mỗi lượt nói + điểm sẽ tự lưu vào đây — cô xem lại các em đã nói gì, dùng từ và diễn đạt ra sao.</p><p style="margin-top:10px"><button class="btn sm" id="golive">🎥 Mở phòng Live</button></p></div>`;
    const g=$('#golive'); if(g)g.onclick=()=>liveSetup(); return;
  }
  const byUid={}; turns.forEach(t=>{ (byUid[t.uid]=byUid[t.uid]||{name:t.name||'(học viên)',items:[]}).items.push(t); });
  const uids=Object.keys(byUid); let sel=uids[0];
  function render(){
    const list=uids.map(u=>`<button class="listbtn ${u===sel?'on':''}" data-u="${esc(u)}" style="${u===sel?'border-color:#6d5cf0':''}"><div class="spread"><b>${esc(byUid[u].name)}</b><span class="pill">${byUid[u].items.length} lượt</span></div></button>`).join('');
    const g=byUid[sel]||{items:[]};
    const nUsed=g.items.filter(t=>t.usedTarget).length, nOk=g.items.filter(t=>t.correct).length;
    const avg=g.items.length?Math.round(g.items.reduce((n,t)=>n+(t.score||0),0)/g.items.length*10):0;
    const detail=g.items.map(t=>`<div style="margin-bottom:12px"><div class="bubble ai">🔊 ${esc(t.qzh||'')}</div><div class="bubble hs">${esc(t.transcript||'')}</div><div style="font-size:.82rem;margin-top:2px"><span class="pill ${t.correct?'jade':''}">⭐ ${t.score||0}/10</span> ${t.usedTarget?'<span class="chip g">có dùng từ mục tiêu</span>':'<span class="chip n">chưa dùng từ mục tiêu</span>'}</div><div class="muted" style="font-size:.82rem;margin-top:3px">AI: ${esc(t.feedback||'')}</div></div>`).join('');
    body.innerHTML=`<div class="grid" style="grid-template-columns:.9fr 1.4fr 1fr;gap:12px">
      <div class="soft" style="padding:12px"><b>Học viên</b><div style="margin-top:8px">${list}</div></div>
      <div class="soft" style="padding:12px"><b>Chi tiết hội thoại — ${esc(g.name||'')}</b><div style="margin-top:10px">${detail}</div></div>
      <div class="soft" style="padding:12px"><b>Đánh giá tổng hợp</b><div style="margin-top:8px">
        <div class="kv"><span>Số lượt nói</span><b>${g.items.length}</b></div>
        <div class="kv"><span>Điểm TB (quy đổi)</span><b>${avg}/100</b></div>
        <div class="kv"><span>Lượt dùng từ mục tiêu</span><b>${nUsed}/${g.items.length}</b></div>
        <div class="kv"><span>Lượt đạt</span><b>${nOk}/${g.items.length}</b></div>
      </div><div class="soft dcard" style="padding:10px;margin-top:10px"><b>Nhận xét AI nâng cao</b><p class="muted" style="margin:6px 0 0;font-size:.82rem">Hiện dùng chấm cục bộ (dùng từ mục tiêu + độ dài câu). Khi cắm LLM, phần này sẽ phân tích ngữ pháp & phát âm chi tiết.</p></div></div>
    </div>`;
    body.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{sel=b.dataset.u;render();});
  }
  render();
}
async function tcReport(body){
  body.innerHTML='<p class="muted">Đang tải…</p>';
  let agg=null; try{ agg=classAgg((await classData()).rows); }catch(e){}
  const crit=[['Độ chính xác (tỷ lệ đúng)',agg?agg.avgAcc:null],['Vận dụng từ đã học',null],['Ngữ pháp',null],['Phản hồi hội thoại',null],['Hoàn thành nhiệm vụ',null]];
  const bar=(l,v)=>`<div class="critbar"><span>${l}</span><div class="pbar ${v==null?'':v>=75?'pg':v>=50?'py':'pr'}"><span style="width:${v==null?0:v}%"></span></div><span>${v==null?'—':v+'%'}</span></div>`;
  body.innerHTML=`
  <div class="soft dcard" style="padding:12px;margin-bottom:12px"><p class="muted" style="margin:0">📋 Báo cáo tổng kết <b>mỗi buổi học Live</b>. Các chỉ số buổi Live (thời lượng, tham gia, vận dụng từ, nhận xét AI) sẽ tự tạo khi có buổi Live với AI. Chỉ số tỷ lệ đúng dưới đây lấy từ dữ liệu tự luyện thật.</p></div>
  <div class="tc-head"><h3>Báo cáo lớp học Live</h3><div class="tc-filters"><select disabled><option>Lớp ${esc(STATE.codeShort||STATE.code)}</option></select><select disabled><option>Chọn buổi (chưa có)</option></select></div></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px">
    <div class="stat"><b>—</b><span>THỜI LƯỢNG</span></div>
    <div class="stat"><b>${agg&&agg.n?agg.n+'/'+agg.n:'—'}</b><span>THAM GIA</span></div>
    <div class="stat"><b>${agg?agg.avgAcc+'%':'—'}</b><span>TỶ LỆ ĐÚNG</span></div>
    <div class="stat"><b>—</b><span>VẬN DỤNG TỪ</span></div>
  </div>
  <div class="grid" style="grid-template-columns:1.3fr 1fr;gap:14px;margin-top:14px">
    <div class="soft" style="padding:16px"><b>Kết quả theo tiêu chí (toàn lớp)</b><div style="margin-top:10px">${crit.map(([l,v])=>bar(l,v)).join('')}</div></div>
    <div class="soft" style="padding:16px"><b>✨ Nhận xét & đề xuất AI</b><p class="muted" style="margin-top:8px;font-size:.86rem">Nhận xét tổng hợp của AI về buổi học (điểm mạnh, lỗi thường gặp, từ cần ôn, đề xuất bài sau) sẽ hiện sau mỗi buổi Live.</p><button class="btn block" id="toStu" style="margin-top:10px">Xem danh sách chi tiết học viên →</button></div>
  </div>`;
  const b=$('#toStu'); if(b)b.onclick=()=>viewTeacher('students');
}
async function tcTests(body){
  body.innerHTML='<p class="muted">Đang tải dữ liệu lớp…</p>';
  let tests=[],rows=[],bank=[];
  try{ const q=await testsCol(STATE.code).get(); tests=q.docs.map(d=>({id:d.id,...d.data()})); }catch(e){}
  tests.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  try{ rows=(await classData()).rows; }catch(e){}
  async function loadBank(){
    const q=await bankCol(STATE.code).get();
    bank=q.docs.map(d=>({id:d.id,...d.data()}));
    // Quy trình mới: câu hỏi cũ ở trạng thái nháp được đưa vào sử dụng ngay.
    const drafts=bank.filter(x=>x.status==='draft');
    for(let i=0;i<drafts.length;i+=400){
      const batch=db.batch();
      drafts.slice(i,i+400).forEach(x=>batch.update(bankCol(STATE.code).doc(x.id),{status:'published',autoApproved:true,updatedAt:now()}));
      await batch.commit();
    }
    if(drafts.length) bank=bank.map(x=>x.status==='draft'?{...x,status:'published',autoApproved:true}:x);
    if(!bank.length && window.XIAOYU_EXERCISES?.items?.length){
      const seed=window.XIAOYU_EXERCISES.items;
      for(let i=0;i<seed.length;i+=400){
        const batch=db.batch();
        seed.slice(i,i+400).forEach(x=>batch.set(bankCol(STATE.code).doc(String(x.id)),{...x,createdAt:now(),updatedAt:now(),status:'published',autoApproved:true}));
        await batch.commit();
      }
      const q2=await bankCol(STATE.code).get();
      bank=q2.docs.map(d=>({id:d.id,...d.data()}));
    }
  }
  try{await loadBank();}catch(e){toast('Không tải được ngân hàng câu hỏi: '+authErr(e));}
  try{const ss=await practiceSettingsRef(STATE.code).get();PRACTICE_SETTINGS=ss.exists?(ss.data().types||{}):{};}catch(e){}
  const resAgg={}; rows.forEach(r=>(r.results||[]).forEach(x=>{const a=resAgg[x.tid]||(resAgg[x.tid]={done:0,sum:0,scored:0});a.done++;if(typeof x.score==='number'){a.sum+=x.score;a.scored++;}}));
  let tab='list', filterStatus='all', filterLesson='all', filterType='all';
  let selectedBankIds=new Set();
  const lessonOpts=BANK_LESSON_OPTIONS.map(l=>`<option value="${esc(l.id)}">${esc(l.title)}</option>`).join('');
  const typeName={dictation:'Nghe chép',translate_zh_vi:'Dịch Trung → Việt','translate-zhvi':'Dịch Trung → Việt',translate_vi_zh:'Dịch Việt → Trung','translate-vizh':'Dịch Việt → Trung',cloze:'Điền từ',sentence_order:'Sắp xếp câu','sentence-order':'Sắp xếp câu',compose_sentence:'Đặt câu',compose:'Đặt câu',read_aloud:'Luyện đọc','read-aloud':'Luyện đọc',recognize:'Nhận diện nghĩa',pinyin:'Gõ pinyin',hanzi:'Gõ chữ Hán',listen:'Nghe → gõ chữ',mean:'Chọn nghĩa',flash:'Thẻ lật'};
  const statusName={draft:'Đang sử dụng',published:'Đang sử dụng',rejected:'Đã từ chối'};
  const canonicalBankType=t=>({flashcard:'flash',flashcards:'flash',vocabulary:'flash',vocab:'flash',flash_card:'flash','thẻ lật':'flash'}[String(t||'').toLowerCase()]||t);
  function render(){
    const tabs=[['list','Bài kiểm tra'],['crit','Đánh giá theo tiêu chí'],['bank','Ngân hàng câu hỏi'],['settings','Thiết lập luyện tập']];
    let inner='', list=[];
    if(tab==='list'){
      const trs=tests.map(t=>{const a=resAgg[t.id]||{done:0,sum:0,scored:0};const avg=a.scored?Math.round(a.sum/a.scored):null;return `<tr><td><b>${esc(t.title||'—')}</b></td><td>${esc(t.lessonTitle||'—')}</td><td>Trắc nghiệm</td><td>${(t.questions||[]).length}</td><td>${a.done}/${rows.length||0}</td><td>${avg==null?'—':'<b>'+avg+'</b>'}</td><td><span class="chip ${a.done?'g':'n'}">${a.done?'Đang mở':'Chưa có bài làm'}</span></td><td><button class="btn sm del" data-id="${esc(t.id)}" style="background:#e5484d;color:#fff">Xóa</button></td></tr>`;}).join('');
      inner=tests.length?`<div class="tbl-wrap"><table><thead><tr><th>Tên bài kiểm tra</th><th>Bài học</th><th>Hình thức</th><th>Số câu</th><th>Đã làm</th><th>Điểm TB</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>${trs}</tbody></table></div>`:`<div style="padding:22px;text-align:center" class="muted">Chưa có bài kiểm tra. Bấm <b>➕ Tạo đề mẫu</b> để thử ngay.</div>`;
    }else if(tab==='crit'){
      inner=`<div style="padding:24px;text-align:center" class="muted">Thiết lập thang điểm theo tiêu chí (từ vựng, ngữ pháp, phát âm, phản hồi…) sẽ được bổ sung ở giai đoạn tiếp theo.</div>`;
    }else if(tab==='settings'){
      inner=`<h3>Thiết lập riêng cho từng dạng luyện tập</h3><p class="muted">Các lựa chọn dưới đây chỉ áp dụng trước khi học viên trả lời. Sau khi kiểm tra, hệ thống luôn hiển thị chữ Hán, pinyin, nghĩa tiếng Việt và câu ví dụ nếu có.</p><div class="tbl-wrap"><table><thead><tr><th>Dạng luyện tập</th><th>Chữ Hán</th><th>Pinyin</th><th>Nghĩa</th><th>Ví dụ</th><th>Audio</th><th>Tự phát</th><th>Nghe chậm</th></tr></thead><tbody>${PRACTICE_TYPES.map(([k,n])=>{const c=practiceSetting(k);return `<tr><td><b>${n}</b></td>${['showHanzi','showPinyin','showMeaning','showExample','audio','autoPlay','slowAudio'].map(f=>`<td><input type="checkbox" data-ps-type="${k}" data-ps-field="${f}" ${c[f]?'checked':''}></td>`).join('')}</tr>`;}).join('')}</tbody></table></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="save-practice-settings">Lưu thiết lập cho lớp</button></div>`;
    }else{
      list=bank.filter(q=>((filterStatus==='all')||(filterStatus==='published'&&(q.status==='published'||q.status==='draft'))||(filterStatus==='rejected'&&q.status==='rejected'))&&(filterLesson==='all'||(q.lessonIds||[]).includes(filterLesson))&&(filterType==='all'||canonicalBankType(q.type)===canonicalBankType(filterType)));
      const counts={draft:bank.filter(x=>x.status==='draft').length,published:bank.filter(x=>x.status==='published').length,rejected:bank.filter(x=>x.status==='rejected').length};
      inner=`<div class="grid cols3" style="margin-bottom:12px">
        <div class="stat"><b>${bank.length}</b><span>TỔNG CÂU HỎI</span></div>
        <div class="stat"><b>${counts.published+counts.draft}</b><span>ĐANG SỬ DỤNG</span></div>
        <div class="stat"><b>${counts.rejected}</b><span>ĐÃ TỪ CHỐI</span></div>
      </div>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <select id="bank-status" class="ansbox"><option value="all">Tất cả câu hỏi</option><option value="published">Đang sử dụng</option><option value="rejected">Đã từ chối</option></select>
        <select id="bank-lesson" class="ansbox"><option value="all">Tất cả bài học</option>${lessonOpts}</select>
        <select id="bank-type" class="ansbox"><option value="all">Tất cả dạng bài</option>${Object.entries(typeName).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
        <button class="btn sm" id="bank-refresh">↻ Làm mới</button>
        <button class="btn sm" id="bank-add">＋ Thêm câu hỏi</button>
        <button class="btn sm" id="bank-upload">⇧ Tải tài liệu</button>
      </div>
      <div class="row" style="gap:7px;flex-wrap:wrap;margin:8px 0 12px;padding:10px;background:#f3f8ff;border:1px solid #d7e7f7;border-radius:12px">
        <label style="display:flex;align-items:center;gap:7px;font-weight:700"><input type="checkbox" id="bank-select-all" ${list.length && list.every(q=>selectedBankIds.has(q.id))?'checked':''}> Chọn tất cả (${list.length})</label>
        <span class="muted" id="bank-selected-count">Đã chọn ${list.filter(q=>selectedBankIds.has(q.id)).length}</span>
        
        
        <button class="btn sm" id="bank-bulk-edit">Sửa hàng loạt</button>
        <button class="btn sm" id="bank-bulk-delete" style="background:#dc4c55;color:white">Xóa đã chọn</button>
      </div>
      <div class="muted" style="font-size:.84rem;margin-bottom:10px">Câu hỏi tải lên được đưa vào sử dụng ngay trong lớp. Nếu câu nào không phù hợp, giáo viên có thể xóa trực tiếp.</div>
      <div class="tbl-wrap"><table><thead><tr><th>Chọn</th><th>Bài</th><th>Dạng</th><th>Nội dung</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>${list.map(q=>`<tr>
        <td><input type="checkbox" class="bank-select" data-id="${esc(q.id)}" ${selectedBankIds.has(q.id)?'checked':''}></td>
        <td>${esc((q.lessonIds||[]).join(', ')||'—')}</td><td>${esc(typeName[q.type]||q.type||'—')}</td>
        <td style="min-width:220px"><b>${esc(q.prompt||q.targetText||'—')}</b><div class="muted" style="font-size:.8rem">${esc(q.referenceAnswer||q.targetText||'')}</div></td>
        <td><span class="chip ${q.status==='published'?'g':q.status==='rejected'?'n':'y'}">${esc(statusName[q.status]||'Đang sử dụng')}</span></td>
        <td><div style="display:flex;gap:5px;flex-wrap:wrap"><button class="btn sm bank-edit" data-id="${esc(q.id)}">Sửa</button><button class="btn sm bank-delete-one" data-id="${esc(q.id)}" style="background:#dc4c55;color:#fff">Xóa</button></div></td>
      </tr>`).join('')||`<tr><td colspan="6" class="muted center">Không có câu hỏi phù hợp bộ lọc.</td></tr>`}</tbody></table></div>`;
    }
    body.innerHTML=`<div class="tc-head"><div class="tc-tabs">${tabs.map(([k,l])=>`<button class="tc-tab ${k===tab?'on':''}" data-t="${k}">${l}</button>`).join('')}</div>${tab==='list'?'<button class="btn sm" id="seed">➕ Tạo đề mẫu</button>':''}</div><div class="soft" style="padding:10px">${inner}</div><p class="muted" style="margin-top:8px;font-size:.82rem">Ngân hàng câu hỏi được lưu theo lớp trên Firebase. Câu hỏi tải lên được phát hành ngay; giáo viên có thể chỉnh sửa hoặc xóa câu không phù hợp.</p>`;
    body.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();});
    const sd=$('#seed'); if(sd)sd.onclick=seedSampleTest;
    body.querySelectorAll('.del').forEach(b=>b.onclick=async()=>{if(!confirm('Xóa bài kiểm tra này?'))return;try{await testsCol(STATE.code).doc(b.dataset.id).delete();toast('Đã xóa');tcTests(body);}catch(e){toast(authErr(e));}});
    if(tab==='settings'){
      $('#save-practice-settings').onclick=async()=>{const types={};PRACTICE_TYPES.forEach(([k])=>types[k]=practiceSetting(k));body.querySelectorAll('[data-ps-type]').forEach(el=>{types[el.dataset.psType][el.dataset.psField]=el.checked;});try{await practiceSettingsRef(STATE.code).set({types,updatedAt:now(),updatedBy:(auth&&auth.currentUser&&auth.currentUser.uid)||null},{merge:true});PRACTICE_SETTINGS=types;toast('Đã lưu thiết lập riêng cho từng dạng luyện tập');}catch(e){toast('Không lưu được thiết lập: '+authErr(e));}};
    }
    if(tab==='bank'){
      const fs=$('#bank-status'),fl=$('#bank-lesson'),ft=$('#bank-type');
      if(fs)fs.value=filterStatus;if(fl)fl.value=filterLesson;if(ft)ft.value=filterType;
      if(fs)fs.onchange=()=>{filterStatus=fs.value;selectedBankIds.clear();render();};
      if(fl)fl.onchange=()=>{filterLesson=fl.value;selectedBankIds.clear();render();};
      if(ft)ft.onchange=()=>{filterType=ft.value;selectedBankIds.clear();render();};
      body.querySelector('#bank-refresh').onclick=async()=>{try{await loadBank();render();toast('Đã đồng bộ ngân hàng câu hỏi');}catch(e){toast(authErr(e));}};
      body.querySelector('#bank-add').onclick=()=>openBankImport();
      body.querySelector('#bank-upload').onclick=()=>openBankImport();
      const visibleIds=list.map(q=>q.id);
      const updateSelected=()=>{
        const n=visibleIds.filter(id=>selectedBankIds.has(id)).length;
        const c=body.querySelector('#bank-selected-count');if(c)c.textContent='Đã chọn '+n;
        const all=body.querySelector('#bank-select-all');if(all){all.checked=visibleIds.length>0&&n===visibleIds.length;all.indeterminate=n>0&&n<visibleIds.length;}
        body.querySelectorAll('.bank-select').forEach(el=>{el.checked=selectedBankIds.has(el.dataset.id);});
      };
      const allBox=body.querySelector('#bank-select-all');
      if(allBox)allBox.onchange=()=>{
        visibleIds.forEach(id=>allBox.checked?selectedBankIds.add(id):selectedBankIds.delete(id));
        updateSelected();
      };
      body.querySelectorAll('.bank-select').forEach(el=>el.onchange=()=>{
        el.checked?selectedBankIds.add(el.dataset.id):selectedBankIds.delete(el.dataset.id);updateSelected();
      });
      const chosen=()=>Array.from(selectedBankIds).filter(id=>bank.some(q=>q.id===id));
      const runBulk=async(label,work)=>{
        const ids=chosen();if(!ids.length){toast('Bạn chưa chọn câu hỏi nào. Hãy tích chọn câu hỏi trước.');return;}
        if(!confirm(`${label} ${ids.length} câu hỏi đã chọn?`))return;
        try{
          await work(ids);
          await loadBank();
          ids.forEach(id=>selectedBankIds.delete(id));
          toast(`Đã ${label.toLowerCase()} ${ids.length} câu hỏi.`);
          render();
        }catch(e){console.error('Question bank bulk action failed',e);toast(`${label} thất bại: ${authErr(e)}`);}
      };
      const del=body.querySelector('#bank-bulk-delete');if(del)del.onclick=()=>runBulk('Xóa',async ids=>{
        for(let i=0;i<ids.length;i+=400){const batch=db.batch();ids.slice(i,i+400).forEach(id=>batch.delete(bankCol(STATE.code).doc(id)));await batch.commit();}
      });
      const edit=body.querySelector('#bank-bulk-edit');if(edit)edit.onclick=()=>{const ids=chosen();if(!ids.length){toast('Bạn chưa chọn câu hỏi nào. Hãy tích chọn câu hỏi trước.');return;}bulkEditBankQuestions(ids);};
      body.querySelectorAll('.bank-edit').forEach(b=>b.onclick=()=>editBankQuestion(bank.find(q=>q.id===b.dataset.id)));
      body.querySelectorAll('.bank-delete-one').forEach(b=>b.onclick=async()=>{
        if(!confirm('Xóa câu hỏi này khỏi ngân hàng?'))return;
        try{await bankCol(STATE.code).doc(b.dataset.id).delete();bank=bank.filter(x=>x.id!==b.dataset.id);selectedBankIds.delete(b.dataset.id);render();toast('Đã xóa câu hỏi');}
        catch(e){toast('Không xóa được: '+authErr(e));}
      });
    }
  }
  async function setBankStatus(id,status){
    try{await bankCol(STATE.code).doc(id).update({status,updatedAt:now()});const q=await bankCol(STATE.code).doc(id).get();const item={id,...q.data()};bank=bank.map(x=>x.id===id?item:x);toast(status==='published'?'Đã phát hành cho học viên':status==='draft'?'Đã thu hồi khỏi học viên':'Đã từ chối câu hỏi');render();}
    catch(e){toast('Không cập nhật được: '+authErr(e));}
  }
  function bulkEditBankQuestions(ids){
    const overlay=document.createElement('div');overlay.className='modal-backdrop';
    overlay.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(20,35,55,.48);display:flex;align-items:center;justify-content:center;padding:16px';
    overlay.innerHTML=`<div class="modal" style="background:#fff;width:min(560px,96vw);max-height:90vh;overflow:auto;padding:22px;border-radius:18px;box-shadow:0 18px 60px #10243b44"><div class="spread"><h3>Sửa hàng loạt (${ids.length} câu)</h3><button class="linklike" id="bulk-close">✕</button></div><p class="muted">Chỉ cập nhật những trường bạn chọn. Để nguyên lựa chọn “Không thay đổi” nếu muốn giữ dữ liệu hiện tại.</p><label>Dạng bài</label><select id="bulk-type" class="ansbox" style="width:100%"><option value="">Không thay đổi</option>${Object.entries(typeName).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><label style="display:block;margin-top:12px">Bài học</label><select id="bulk-lesson" class="ansbox" style="width:100%"><option value="">Không thay đổi</option>${BANK_LESSON_SELECT}</select><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" id="bulk-save">Áp dụng cho ${ids.length} câu</button></div></div>`;
    document.body.appendChild(overlay);const $m=x=>overlay.querySelector(x);const close=()=>overlay.remove();$m('#bulk-close').onclick=close;
    $m('#bulk-save').onclick=async()=>{const type=$m('#bulk-type').value,lesson=$m('#bulk-lesson').value;if(!type&&!lesson){toast('Hãy chọn ít nhất một trường cần thay đổi');return;}try{for(let i=0;i<ids.length;i+=400){const batch=db.batch();ids.slice(i,i+400).forEach(id=>{const patch={updatedAt:now()};if(type)patch.type=type;if(lesson)patch.lessonIds=[lesson];batch.update(bankCol(STATE.code).doc(id),patch);});await batch.commit();}close();await loadBank();toast('Đã cập nhật hàng loạt');render();}catch(e){toast('Không cập nhật được: '+authErr(e));}};
  }
  async function openBankImport(){
    const overlay=document.createElement('div');overlay.className='modal-backdrop xy-bank-overlay';
    overlay.innerHTML=`<section class="xy-bank-modal" role="dialog" aria-modal="true" aria-label="Thêm câu hỏi">
      <header class="xy-bank-modal-head"><div><span class="xy-bank-kicker">NGÂN HÀNG CÂU HỎI</span><h3>Thêm câu hỏi</h3><p>Nhập thủ công hoặc tải tài liệu để tách thành nhiều câu hỏi.</p></div><button class="xy-icon-close" id="bi-close" aria-label="Đóng">×</button></header>
      <div class="xy-bank-modal-body">
        <div class="xy-upload-panel"><div class="xy-upload-icon">⇧</div><div><b>Tải tài liệu từ máy tính</b><p>Hỗ trợ Excel (.xlsx, .xls), CSV, Word (.docx), PDF có thể chọn văn bản.</p><label class="btn xy-upload-btn" for="bi-file">Chọn tệp tải lên</label><input id="bi-file" type="file" accept=".xlsx,.xls,.csv,.docx,.pdf" hidden><span id="bi-file-name" class="xy-file-name">Chưa chọn tệp</span></div></div>
        <div class="xy-import-hint">Có đủ phạm vi HSK1 (15 bài), HSK2 (15 bài) và HSK3 3.0 (18 bài). Hãy chọn đúng cấp độ/bài học khớp với file đang tải lên. Excel/CSV nên có các cột <b>Nội dung câu hỏi</b>, <b>Đáp án</b>, <b>Giải thích</b>.</div>
        <div class="xy-bank-divider"><span>HOẶC NHẬP THỦ CÔNG</span></div>
        <div class="xy-bank-form-grid"><label>Bài học<select id="b-lesson" class="ansbox">${BANK_LESSON_SELECT}</select></label><label>Dạng bài<select id="b-type" class="ansbox">${Object.entries(typeName).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label></div>
        <label class="xy-bank-field">Nội dung câu hỏi / đề bài<textarea id="b-prompt" class="ansbox" rows="3" placeholder="Nhập câu hỏi hoặc yêu cầu bài tập..."></textarea></label>
        <label class="xy-bank-field">Đáp án / nội dung tham khảo<textarea id="b-answer" class="ansbox" rows="2" placeholder="Nhập đáp án đúng hoặc nội dung tham khảo..."></textarea></label>
        <div class="xy-bank-form-grid"><label>Từ mục tiêu (nếu có)<input id="b-target" class="ansbox" placeholder="Ví dụ: 机场"></label><label>Giải thích (không bắt buộc)<input id="b-explain" class="ansbox" placeholder="Ghi chú / giải thích đáp án"></label></div>
        <div id="bi-preview" class="xy-import-preview" hidden></div>
      </div><footer class="xy-bank-modal-foot"><button class="btn btn-light" id="bi-cancel">Hủy</button><button class="btn" id="b-save">Thêm và phát hành</button></footer>
    </section>`;
    document.body.appendChild(overlay);const $m=id=>overlay.querySelector(id);const close=()=>overlay.remove();$m('#bi-close').onclick=close;$m('#bi-cancel').onclick=close;
    const lessonSelect=$m('#b-lesson'),typeSelect=$m('#b-type');let imported=[];
    const loadScript=(src,test)=>new Promise((resolve,reject)=>{if(test()){resolve();return;}const el=document.createElement('script');el.src=src;el.onload=()=>test()?resolve():reject(new Error('Không tải được thư viện đọc tệp'));el.onerror=()=>reject(new Error('Không thể tải thư viện đọc tệp. Kiểm tra kết nối mạng.'));document.head.appendChild(el);});
    const parseCSV=text=>{const rows=[];let row=[],cell='',q=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'&&text[i+1]==='"'&&q){cell+='"';i++;}else if(c==='"')q=!q;else if((c===','||c===';'||c==='\t')&&!q){row.push(cell);cell='';}else if((c==='\n'||c==='\r')&&!q){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell='';}else cell+=c;}row.push(cell);if(row.some(x=>x.trim()))rows.push(row);return rows;};
    const normalizeRows=(rows,selectedType='flash',selectedLesson='')=>{
      if(!rows.length)return[];
      const norm=v=>String(v??'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      const scan=rows.slice(0,15).map(r=>r.map(norm));
      let hi=scan.findIndex(h=>{
        const vocab=h.some(x=>x.includes('tu vung')||x.includes('hanzi')||x.includes('chinese word')||x.includes('词语')||x.includes('生词'));
        const meaning=h.some(x=>x.includes('nghia')||x.includes('meaning')||x.includes('越南语'));
        const prompt=h.some(x=>x.includes('noi dung cau hoi')||x==='cau hoi'||x==='prompt'||x==='question'||x==='题目');
        const answer=h.some(x=>x.includes('dap an')||x==='answer'||x.includes('参考答案')||x==='答案');
        return (vocab&&meaning)||(prompt&&answer);
      });
      if(hi<0)hi=0;
      const head=scan[hi],find=terms=>head.findIndex(h=>terms.some(k=>h.includes(norm(k))));
      const wordI=find(['từ vựng','từ mới','chữ hán','hanzi','chinese word','词语','生词']);
      const pyI=find(['pinyin','phiên âm']);
      const posI=find(['từ loại','loại từ','part of speech']);
      const meaningI=find(['nghĩa tiếng việt','nghĩa','meaning','越南语意思']);
      const lessonI=find(['bài học','bài','lesson','课次']);
      const exampleI=find(['ví dụ','例句','example']);
      const exViI=find(['dịch ví dụ','nghĩa ví dụ','example translation']);
      const promptI=find(['nội dung câu hỏi','câu hỏi','đề bài','prompt','question','题目']);
      const answerI=find(['đáp án','đáp an','answer','参考答案','答案']);
      const explainI=find(['giải thích','explanation','说明']);
      const isVocab=wordI>=0&&meaningI>=0;
      const data=rows.slice(hi+1);
      const prefix=(String(selectedLesson||'').match(/^(HSK[123])/i)||[])[1]||'';
      return data.map(r=>{
        if(isVocab){
          const prompt=String(r[wordI]??'').trim(),answer=String(r[meaningI]??'').trim();
          if(!prompt||!answer)return null;
          const rawLesson=lessonI>=0?String(r[lessonI]??'').trim():'';
          const lessonNo=(rawLesson.match(/\d+/)||[])[0];
          const lessonId=lessonNo&&prefix?`${prefix}-L${Number(lessonNo)}`:selectedLesson;
          return {prompt,answer,meaning:answer,pinyin:String(r[pyI]??'').trim(),partOfSpeech:String(r[posI]??'').trim(),
            example:String(r[exampleI]??'').trim(),exampleTranslation:String(r[exViI]??'').trim(),
            lessonId,isVocabularyCard:true};
        }
        const prompt=String(r[promptI>=0?promptI:0]??'').trim();
        const answer=String(r[answerI>=0?answerI:1]??'').trim();
        if(!prompt)return null;
        const rawLesson=lessonI>=0?String(r[lessonI]??'').trim():'';
        const lessonNo=(rawLesson.match(/\d+/)||[])[0];
        return {prompt,answer,explanation:String(r[explainI]??'').trim(),
          lessonId:lessonNo&&prefix?`${prefix}-L${Number(lessonNo)}`:selectedLesson};
      }).filter(Boolean);
    };
    async function readFile(file){const ext=file.name.split('.').pop().toLowerCase();if(ext==='csv'){return normalizeRows(parseCSV(await file.text()),typeSelect.value,lessonSelect.value);}
      if(ext==='xlsx'||ext==='xls'){await loadScript('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',()=>!!window.XLSX);const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});return normalizeRows(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''}),typeSelect.value,lessonSelect.value);}
      if(ext==='docx'){await loadScript('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js',()=>!!window.mammoth);const r=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});const lines=r.value.split(/\n+/).map(x=>x.trim()).filter(Boolean);return lines.map(line=>{const parts=line.split(/\t|\s*\|\s*/);return{prompt:parts[0]||'',answer:parts[1]||'',explanation:parts[2]||''};}).filter(x=>x.prompt);}
      if(ext==='pdf'){await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',()=>!!window.pdfjsLib);pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;let lines=[];for(let n=1;n<=pdf.numPages;n++){const page=await pdf.getPage(n),c=await page.getTextContent();lines.push(c.items.map(x=>x.str).join(' '));}return lines.join('\n').split(/\n+/).map(x=>x.trim()).filter(Boolean).map(line=>{const parts=line.split(/\s{2,}|\s*\|\s*/);return{prompt:parts[0]||'',answer:parts[1]||'',explanation:parts[2]||''};});}
      throw new Error('Định dạng tệp chưa được hỗ trợ.');}
    $m('#bi-file').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;$m('#bi-file-name').textContent=f.name;try{imported=await readFile(f);if(!imported.length)throw new Error('Không tìm thấy dòng câu hỏi. Với PDF scan/ảnh, hệ thống chưa đọc được nội dung.');if(imported.some(x=>x.isVocabularyCard)){typeSelect.value='flash';}const preview=$m('#bi-preview');preview.hidden=false;preview.innerHTML=`<div class="spread"><b>Đã đọc ${imported.length} dòng/câu hỏi</b><button class="linklike" id="bi-clear">Bỏ tệp</button></div><p class="muted">Nội dung sẽ được phát hành ngay sau khi tải lên. Giáo viên có thể xóa câu không phù hợp trong danh sách ngân hàng.</p><div class="xy-preview-list">${imported.slice(0,5).map((x,i)=>`<div><b>${i+1}. ${esc(x.prompt)}</b><small>${esc([x.pinyin,x.partOfSpeech,x.answer].filter(Boolean).join(' · ')||'Chưa có đáp án')}</small></div>`).join('')}${imported.length>5?`<small>… và ${imported.length-5} câu khác</small>`:''}</div><button class="btn" id="bi-import-save">Tải lên và phát hành ${imported.length} câu</button>`;$m('#bi-clear').onclick=()=>{imported=[];$m('#bi-file').value='';$m('#bi-file-name').textContent='Chưa chọn tệp';preview.hidden=true;};$m('#bi-import-save').onclick=async()=>{const type=typeSelect.value,lesson=lessonSelect.value;const items=imported.filter(x=>x.prompt.trim()).map((x,i)=>{const id='IMP-'+Date.now()+'-'+i;return{id,lessonIds:[x.lessonId||lesson],wordIds:[],skill:type.includes('translate')?'translation':type==='dictation'?'listening':'usage',type,difficulty:2,prompt:x.prompt,referenceAnswer:x.answer||'',targetText:x.prompt,pinyin:x.pinyin||'',partOfSpeech:x.partOfSpeech||'',meaning:x.meaning||x.answer||'',example:x.example||'',exampleTranslation:x.exampleTranslation||'',isVocabularyCard:!!x.isVocabularyCard,acceptedAnswers:x.answer?[x.answer]:[],audioText:type==='dictation'?(x.answer||x.prompt):type==='flash'?x.prompt:'',explanation:x.explanation||'',sourceType:'teacher-import',status:'published',autoApproved:true,createdAt:now(),updatedAt:now()};});if(!items.length)return toast('Không có câu hỏi hợp lệ');try{for(let i=0;i<items.length;i+=400){const batch=db.batch();items.slice(i,i+400).forEach(x=>{const{id,...data}=x;batch.set(bankCol(STATE.code).doc(id),data);});await batch.commit();}await loadBank();close();render();toast('Đã tải lên và phát hành '+items.length+' câu hỏi');}catch(err){toast('Không lưu được: '+authErr(err));}};}catch(err){imported=[];toast(err.message||'Không đọc được tệp');}};
    $m('#b-save').onclick=async()=>{const lesson=lessonSelect.value,typ=typeSelect.value,prompt=$m('#b-prompt').value.trim(),answer=$m('#b-answer').value.trim(),target=$m('#b-target').value.trim();if(!prompt||!answer){toast('Cần nhập nội dung câu hỏi và đáp án tham khảo');return;}const docId='T-'+Date.now();const doc={lessonIds:[lesson],wordIds:[],skill:typ.includes('translate')?'translation':typ==='dictation'?'listening':typ==='read_aloud'?'speaking':'usage',type:typ,difficulty:2,prompt,referenceAnswer:answer,targetText:target,acceptedAnswers:typ==='dictation'||typ==='cloze'?[answer]:[],audioText:typ==='dictation'?(target||answer):'',explanation:$m('#b-explain').value.trim(),sourceType:'teacher',status:'published',autoApproved:true,updatedAt:now(),createdAt:now()};try{await bankCol(STATE.code).doc(docId).set(doc);await loadBank();close();render();toast('Đã thêm và phát hành câu hỏi');}catch(e){toast('Không lưu được: '+authErr(e));}};
  }
  function editBankQuestion(q){
    const overlay=document.createElement('div');overlay.className='modal-backdrop xy-bank-overlay';
    overlay.innerHTML=`<section class="xy-bank-modal" role="dialog" aria-modal="true"><header class="xy-bank-modal-head"><div><span class="xy-bank-kicker">NGÂN HÀNG CÂU HỎI</span><h3>Chỉnh sửa câu hỏi</h3><p>Cập nhật nội dung; thay đổi sẽ áp dụng ngay cho học viên.</p></div><button class="xy-icon-close" id="bclose">×</button></header><div class="xy-bank-modal-body"><div class="xy-bank-form-grid"><label>Bài học<select id="b-lesson" class="ansbox">${BANK_LESSON_SELECT}</select></label><label>Dạng bài<select id="b-type" class="ansbox">${Object.entries(typeName).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label></div><label class="xy-bank-field">Nội dung câu hỏi / đề bài<textarea id="b-prompt" class="ansbox" rows="3"></textarea></label><label class="xy-bank-field">Đáp án / nội dung tham khảo<textarea id="b-answer" class="ansbox" rows="2"></textarea></label><div class="xy-bank-form-grid"><label>Từ mục tiêu (nếu có)<input id="b-target" class="ansbox"></label><label>Giải thích<input id="b-explain" class="ansbox"></label></div></div><footer class="xy-bank-modal-foot"><button class="btn btn-light" id="bclose2">Hủy</button><button class="btn" id="b-save">Lưu thay đổi</button></footer></section>`;
    document.body.appendChild(overlay);const $m=id=>overlay.querySelector(id);$m('#b-lesson').value=(q?.lessonIds||[LESSONS[0]?.id||'L1'])[0];$m('#b-type').value=q?.type||'dictation';$m('#b-prompt').value=q?.prompt||'';$m('#b-answer').value=q?.referenceAnswer||q?.targetText||'';$m('#b-target').value=q?.targetText||'';$m('#b-explain').value=q?.explanation||'';const close=()=>overlay.remove();$m('#bclose').onclick=close;$m('#bclose2').onclick=close;
    $m('#b-save').onclick=async()=>{const lesson=$m('#b-lesson').value,typ=$m('#b-type').value,prompt=$m('#b-prompt').value.trim(),answer=$m('#b-answer').value.trim(),target=$m('#b-target').value.trim();if(!prompt||!answer){toast('Cần nhập nội dung câu hỏi và đáp án tham khảo');return;}const docId=q?.id||'T-'+Date.now();const doc={id:docId,lessonIds:[lesson],wordIds:q?.wordIds||[],skill:typ.includes('translate')?'translation':typ==='dictation'?'listening':typ==='read_aloud'?'speaking':'usage',type:typ,difficulty:q?.difficulty||2,prompt,referenceAnswer:answer,targetText:target,acceptedAnswers:typ==='dictation'||typ==='cloze'?[answer]:[],audioText:typ==='dictation'?(target||answer):'',explanation:$m('#b-explain').value.trim(),sourceType:'teacher',status:'published',autoApproved:true,updatedAt:now(),createdAt:q?.createdAt||now()};try{await bankCol(STATE.code).doc(docId).set(doc,{merge:true});await loadBank();close();render();toast('Đã cập nhật câu hỏi đang sử dụng');}catch(e){toast('Không lưu được: '+authErr(e));}};
  }
  if(!document.getElementById('xy-bank-modal-css')){const st=document.createElement('style');st.id='xy-bank-modal-css';st.textContent=`
  .xy-bank-overlay{position:fixed;inset:0;z-index:100000;background:rgba(23,42,64,.48);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:20px}
  .xy-bank-modal{width:min(760px,96vw);max-height:min(90vh,900px);display:flex;flex-direction:column;background:#fff;border:1px solid #dce9f5;border-radius:22px;box-shadow:0 24px 80px rgba(28,64,102,.24);overflow:hidden;color:#29445e}
  .xy-bank-modal-head{display:flex;justify-content:space-between;gap:18px;align-items:flex-start;padding:22px 26px 18px;background:linear-gradient(135deg,#eef7ff,#f8fbff);border-bottom:1px solid #e2edf7}.xy-bank-modal-head h3{font-size:1.35rem;margin:4px 0;color:#214b70}.xy-bank-modal-head p{margin:0;color:#71869a;font-size:.9rem}.xy-bank-kicker{font-size:.7rem;letter-spacing:.12em;font-weight:800;color:#3291d1}.xy-icon-close{width:38px;height:38px;border:1px solid #d6e5f2;border-radius:12px;background:#fff;color:#55728d;font-size:25px;cursor:pointer;line-height:1}
  .xy-bank-modal-body{padding:22px 26px;overflow:auto}.xy-upload-panel{display:flex;gap:16px;align-items:center;padding:18px;border:1.5px dashed #9fc9e9;border-radius:16px;background:#f5faff}.xy-upload-icon{width:48px;height:48px;border-radius:14px;background:#e0f1ff;color:#2489cb;display:grid;place-items:center;font-size:26px;flex:none}.xy-upload-panel b{font-size:1rem;color:#284d6d}.xy-upload-panel p{font-size:.84rem;color:#74899d;margin:4px 0 10px}.xy-upload-btn{display:inline-flex;align-items:center;cursor:pointer}.xy-file-name{font-size:.8rem;color:#7890a6;margin-left:10px}.xy-import-hint{font-size:.82rem;color:#6e8398;background:#f7fafc;padding:10px 12px;border-radius:10px;margin-top:10px}.xy-bank-divider{display:flex;align-items:center;gap:12px;color:#91a4b5;font-size:.7rem;font-weight:800;letter-spacing:.1em;margin:20px 0}.xy-bank-divider:before,.xy-bank-divider:after{content:'';height:1px;background:#e5edf4;flex:1}.xy-bank-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.xy-bank-form-grid label,.xy-bank-field{display:flex;flex-direction:column;gap:7px;font-size:.87rem;font-weight:700;color:#48647d;margin-bottom:14px}.xy-bank-form-grid .ansbox,.xy-bank-field .ansbox{width:100%;min-height:42px;border:1px solid #d7e4ef;border-radius:10px;padding:10px 12px;background:#fbfdff;color:#29445e;font:inherit;font-weight:400}.xy-bank-field{margin-top:14px}.xy-bank-modal-foot{display:flex;justify-content:flex-end;gap:10px;padding:15px 26px;border-top:1px solid #e8eff5;background:#fbfdff}.xy-import-preview{margin-top:16px;padding:14px;border:1px solid #d8e9f6;border-radius:14px;background:#f7fbff}.xy-preview-list{display:grid;gap:7px;margin:10px 0}.xy-preview-list div{padding:9px 11px;background:#fff;border:1px solid #e5edf4;border-radius:9px}.xy-preview-list small{display:block;color:#7b8fa2;margin-top:3px}.xy-import-preview #bi-import-save{margin-top:8px}@media(max-width:600px){.xy-bank-overlay{padding:8px}.xy-bank-modal{width:100%;max-height:94vh;border-radius:16px}.xy-bank-modal-head,.xy-bank-modal-body{padding:16px}.xy-bank-form-grid{grid-template-columns:1fr}.xy-bank-modal-foot{padding:12px 16px}}
  `;document.head.appendChild(st);}
  render();
}
async function seedSampleTest(){
  try{
    const words=(typeof ALLWORDS!=='undefined'?ALLWORDS:[]).slice();
    if(words.length<4){ toast('Chưa có từ vựng để tạo đề'); return; }
    const pick=shuffle(words.slice()).slice(0,5);
    const questions=pick.map(w=>{const others=shuffle(words.filter(x=>x.id!==w.id)).slice(0,3).map(x=>x.vi);const opts=shuffle([w.vi,...others]);return {type:'mc',q:`Nghĩa của 「${w.hanzi}」(${w.pinyin}) là gì?`,options:opts,answer:opts.indexOf(w.vi),points:1};});
    const lesTitle=(typeof LESSONS!=='undefined'&&LESSONS[0])?LESSONS[0].title:'';
    await testsCol(STATE.code).add({title:'Đề mẫu – Trắc nghiệm nghĩa từ',lessonTitle:lesTitle,questions,createdAt:now()});
    toast('Đã tạo đề mẫu 🎉');
    const body=$('#panel'); if(body)tcTests(body);
  }catch(e){ toast('Lỗi tạo đề: '+authErr(e)); }
}
/* ================= LỚP HỌC TRỰC TUYẾN (LIVE – realtime) ================= */
const LIVE_PHASES=[['Khởi động',5],['Luyện tập',15],['Vận dụng',10],['Tổng kết',5]];
const LIVE_CSS=`<style id="livecss">
.live-wrap{max-width:1180px;margin:0 auto;padding:12px}
.live-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.live-grid{display:grid;grid-template-columns:230px 1fr 240px;gap:12px}
.live-board{background:linear-gradient(135deg,#2f6b4f,#255a42);border-radius:14px;padding:26px 16px;color:#fff;text-align:center}
.live-q{font-size:1.5rem;font-weight:800;font-family:'Baloo 2',sans-serif;line-height:1.4}
.phbtn{display:block;width:100%;text-align:left;background:none;border:1px solid #eef2f7;border-radius:9px;padding:8px 10px;margin-bottom:6px;cursor:pointer;font-weight:600;color:inherit}
.phbtn.on{background:#eef0ff;color:#4b43c4;border-color:#d8dcff}
.live-join{padding:34px 22px;text-align:center;background:linear-gradient(135deg,#eef0ff,#fff)}
.live-head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#fde8e8;color:#c0362f;font-weight:700}
.live-progress{display:flex;gap:4px;padding:10px 14px;flex-wrap:wrap}
.live-progress span{flex:1;text-align:center;font-size:.78rem;font-weight:700;color:#9aa8b8;border-bottom:3px solid #eef2f7;padding-bottom:4px}
.live-progress span.on{color:#4b43c4;border-bottom-color:#4b43c4}
@media(max-width:820px){.live-grid{grid-template-columns:1fr}}
.live-stage{position:relative;width:100%;max-width:620px;margin:0 auto;aspect-ratio:1200/941;border-radius:14px;overflow:hidden;background:#f3e9d9 center/cover no-repeat;background-image:url(live-room.jpg)}
.live-sign{position:absolute;top:16.5%;left:50%;transform:translateX(-50%);width:26%;text-align:center;font-family:'Baloo 2',sans-serif;font-weight:800;color:#6b4a2b;font-size:clamp(.55rem,1.9vw,.95rem);line-height:1.05}
.live-mascot{position:absolute;right:0;bottom:0;height:74%;transform:scaleX(-1);filter:drop-shadow(0 4px 8px rgba(0,0,0,.22))}
.live-bubble{position:absolute;left:4%;top:28%;max-width:52%;background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 6px 18px rgba(0,0,0,.18);font-family:'Baloo 2',sans-serif;font-weight:700;font-size:clamp(.95rem,3vw,1.5rem);color:#243b53}
.live-bubble:after{content:'';position:absolute;right:-9px;top:42%;border:9px solid transparent;border-left-color:#fff}
.live-ring{position:absolute;right:14%;bottom:62%;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.05rem;opacity:0;transition:opacity .2s}
.live-stage.speaking .live-ring.spk{opacity:1;background:rgba(79,110,247,.92);color:#fff;animation:lrpulse 1.2s infinite}
.live-stage.recording .live-ring.rec{opacity:1;background:rgba(168,85,247,.94);color:#fff;animation:lrpulse 1.05s infinite}
@keyframes lrpulse{0%{box-shadow:0 0 0 0 rgba(120,100,240,.5)}70%{box-shadow:0 0 0 15px rgba(120,100,240,0)}100%{box-shadow:0 0 0 0 rgba(120,100,240,0)}}
.live-badge{position:absolute;left:6%;top:15%;background:#ffd54a;color:#7a5600;font-weight:800;border-radius:999px;padding:4px 12px;font-size:.9rem;opacity:0;transition:.3s}
.live-badge.show{opacity:1}
</style>`;
function ensureLiveCss(){ if(!document.getElementById('livecss')){ const d=document.createElement('div'); d.innerHTML=LIVE_CSS; const s=d.firstChild; if(s)document.head.appendChild(s); } }
let LIVE_TIMER=null;
function liveCleanup(){
  if(STATE._liveUnsub){ STATE._liveUnsub.forEach(u=>{try{u();}catch(e){}}); }
  STATE._liveUnsub=[];
  if(LIVE_TIMER){ clearInterval(LIVE_TIMER); LIVE_TIMER=null; }
  try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
  if(STATE._rec){ try{STATE._rec.abort();}catch(e){} STATE._rec=null; }
  if(STATE._audio){ try{STATE._audio.pause();}catch(e){} STATE._audio=null; }
  if(STATE._mr){ try{ if(STATE._mr.state==='recording')STATE._mr.stop(); }catch(e){} STATE._mr=null; }
  if(STATE._recTimer){ clearTimeout(STATE._recTimer); STATE._recTimer=null; }
}
function speakZh(text,rate){
  if(!('speechSynthesis' in window)||!text) return;
  try{ speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text); u.lang='zh-CN'; u.rate=rate||0.95;
    const vs=speechSynthesis.getVoices()||[]; const zhs=vs.filter(v=>/zh|cmn|chinese|普通话|中文/i.test((v.lang+' '+v.name).toLowerCase()));
    const best=zhs.find(v=>/google|microsoft|微软|xiaoxiao|yaoyao|huihui|mei-?jia|ting-?ting|sinji/i.test(v.name.toLowerCase()))||zhs.find(v=>/zh-cn|zh_cn/i.test(v.lang.toLowerCase()))||zhs[0];
    if(best)u.voice=best;
    u.onstart=()=>liveSetState('speaking');
    u.onend=()=>{ const el=document.getElementById('stage'); if(el&&el.classList.contains('speaking'))liveSetState(''); };
    speechSynthesis.speak(u);
  }catch(e){}
}
function liveStage(qzh,opts){ opts=opts||{};
  return `<div class="live-stage" id="stage">
    <div class="live-sign">${esc(opts.sign||'XiaoYu Class')}</div>
    <div class="live-badge" id="livebadge"></div>
    <div class="live-bubble">${esc(qzh||'…')}</div>
    <div class="live-ring spk">🔊</div>
    <div class="live-ring rec">🎤</div>
    <img class="live-mascot" src="live-teacher.png?v=2" alt="">
  </div>`;
}
function liveSetState(s){ const el=document.getElementById('stage'); if(!el)return; el.classList.remove('speaking','recording','praise'); if(s)el.classList.add(s); }
function liveBadge(txt){ const b=document.getElementById('livebadge'); if(!b)return; b.textContent=txt||''; b.classList.toggle('show',!!txt); }
async function blobToWav(blob){
  const ab=await blob.arrayBuffer();
  const AC=window.AudioContext||window.webkitAudioContext;
  const ctx=new AC();
  const buf=await ctx.decodeAudioData(ab);
  try{ ctx.close(); }catch(e){}
  const ch=buf.numberOfChannels,len=buf.length,mono=new Float32Array(len);
  for(let c=0;c<ch;c++){ const d=buf.getChannelData(c); for(let i=0;i<len;i++) mono[i]+=d[i]/ch; }
  const target=16000,ratio=buf.sampleRate/target,outLen=buf.sampleRate>target?Math.floor(len/ratio):len;
  const data=new Float32Array(outLen);
  for(let i=0;i<outLen;i++) data[i]=mono[buf.sampleRate>target?Math.floor(i*ratio):i];
  const n=outLen,out=new ArrayBuffer(44+n*2),v=new DataView(out);
  const W=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
  W(0,'RIFF');v.setUint32(4,36+n*2,true);W(8,'WAVE');W(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,target,true);v.setUint32(28,target*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);W(36,'data');v.setUint32(40,n*2,true);
  let off=44; for(let i=0;i<n;i++){ let s=Math.max(-1,Math.min(1,data[i])); v.setInt16(off,s<0?s*0x8000:s*0x7fff,true); off+=2; }
  return new Blob([out],{type:'audio/wav'});
}
function aiSpeak(text,rate){
  if(!text)return;
  if(!AI_BASE){ speakZh(text,rate); return; }
  liveSetState('speaking');
  fetch(AI_BASE.replace(/\/$/,'')+'/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})})
    .then(r=>r.ok?r.blob():Promise.reject())
    .then(b=>{ try{ if(STATE._audio)STATE._audio.pause(); }catch(e){} const a=new Audio(URL.createObjectURL(b)); STATE._audio=a; a.onended=()=>{ const el=document.getElementById('stage'); if(el&&el.classList.contains('speaking'))liveSetState(''); }; a.play().catch(()=>speakZh(text,rate)); })
    .catch(()=>speakZh(text,rate));
}
function fmtClock(sec){ sec=Math.max(0,Math.floor(sec)); const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60; const p=n=>String(n).padStart(2,'0'); return (h?p(h)+':':'')+p(m)+':'+p(s); }
async function liveLoadScript(src, test){
  if(test()) return;
  await new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.onload=resolve;el.onerror=()=>reject(new Error('Không tải được thư viện đọc file'));document.head.appendChild(el);});
}
async function liveReadUpload(file){
  const ext=(file.name.split('.').pop()||'').toLowerCase();
  if(ext==='txt'||ext==='csv') return await file.text();
  if(ext==='docx'){
    await liveLoadScript('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js',()=>!!window.mammoth);
    const ab=await file.arrayBuffer(); const out=await window.mammoth.extractRawText({arrayBuffer:ab}); return out.value||'';
  }
  if(ext==='pdf'){
    await liveLoadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',()=>!!window.pdfjsLib);
    window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf=await window.pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise; let out='';
    for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i);const c=await page.getTextContent();out+=c.items.map(x=>x.str).join(' ')+'\n';}
    return out;
  }
  throw new Error('Định dạng chưa hỗ trợ. Hãy dùng DOCX, PDF có text, TXT hoặc CSV.');
}
function liveSetup(){
  ensureLiveCss();
  const lessons=(typeof LESSONS!=='undefined'?LESSONS:[]);
  let lid=(lessons[0]&&lessons[0].id)||'', questions=[], importText='', fileName='';
  const escv=x=>esc(String(x??''));
  function renderQuestions(){
    const list=$('#live-import-preview'); if(!list)return;
    list.innerHTML=questions.length?questions.map((q,i)=>`<div class="soft" style="padding:12px;margin:8px 0"><div class="spread"><b>Câu ${i+1}</b><select data-qtype="${i}" class="ansbox" style="max-width:220px"><option value="scene" ${q.type==='scene'?'selected':''}>Dạng 1 · Nghe tình huống – nói từ</option><option value="qa" ${q.type==='qa'?'selected':''}>Dạng 2 · Nghe câu hỏi – trả lời</option></select></div><label style="display:block;margin-top:8px">Câu hỏi tiếng Trung</label><textarea data-qzh="${i}" class="ansbox" rows="2" style="width:100%">${escv(q.zh)}</textarea><label style="display:block;margin-top:8px">Đáp án tham khảo (ngăn cách bằng /)</label><input data-qans="${i}" class="ansbox" style="width:100%" value="${escv((q.referenceAnswers||[]).join(' / '))}"><label style="display:block;margin-top:8px">Từ bắt buộc (nếu đề yêu cầu)</label><input data-qtarget="${i}" class="ansbox" style="width:100%" value="${escv((q.requiredWords||[]).join(' / '))}" placeholder="Ví dụ: 以为"><button class="linklike" data-qdel="${i}" style="margin-top:7px;color:#c44">Xóa câu này</button></div>`).join(''):'<p class="muted">Chưa có câu hỏi. Tải file lên hoặc nhập thủ công rồi bấm phân tích.</p>';
    list.querySelectorAll('[data-qtype]').forEach(e=>e.onchange=()=>questions[+e.dataset.qtype].type=e.value);
    list.querySelectorAll('[data-qzh]').forEach(e=>e.onchange=()=>questions[+e.dataset.qzh].zh=e.value.trim());
    list.querySelectorAll('[data-qans]').forEach(e=>e.onchange=()=>questions[+e.dataset.qans].referenceAnswers=e.value.split('/').map(x=>x.trim()).filter(Boolean));
    list.querySelectorAll('[data-qtarget]').forEach(e=>e.onchange=()=>questions[+e.dataset.qtarget].requiredWords=e.value.split('/').map(x=>x.trim()).filter(Boolean));
    list.querySelectorAll('[data-qdel]').forEach(e=>e.onclick=()=>{questions.splice(+e.dataset.qdel,1);renderQuestions();});
  }
  render(`<div class="wrap" style="max-width:900px"><div class="card"><div class="spread"><h2 style="margin:0">🎥 Chuẩn bị phòng Live</h2><button class="linklike" id="bk">← Quay lại</button></div><p class="muted">Tải tài liệu hoặc nhập câu hỏi. AI sẽ phân loại từng câu và trích xuất đáp án để giáo viên kiểm tra trước khi mở phòng.</p>
    <div class="field" style="margin-top:14px"><label>Bài học</label><select id="les">${lessons.map(l=>`<option value="${escv(l.id)}" ${l.id===lid?'selected':''}>${escv(l.title)}</option>`).join('')}</select></div>
    <section style="margin-top:18px"><b>1. Tải file câu hỏi lên</b><p class="muted" style="font-size:.85rem">Hỗ trợ DOCX, PDF có văn bản, TXT và CSV. File scan/ảnh chưa hỗ trợ ở phiên bản này.</p><label class="soft" style="display:flex;align-items:center;gap:12px;padding:18px;border:1.5px dashed #9fc9e9;cursor:pointer;border-radius:14px"><span style="font-size:1.8rem">📤</span><span><b>Chọn file từ máy tính</b><small class="muted" style="display:block">Hoặc kéo thả file vào vùng này</small><small id="live-file-name" class="muted">Chưa chọn file</small></span><input id="live-file" type="file" accept=".docx,.pdf,.txt,.csv" style="display:none"></label></section>
    <div style="text-align:center;margin:15px 0;color:#91a4b5;font-size:.8rem;font-weight:700">HOẶC NHẬP THỦ CÔNG</div>
    <section><label for="live-raw"><b>2. Nội dung câu hỏi</b></label><p class="muted" style="font-size:.84rem">Có thể nhập câu hỏi kèm đáp án theo dòng: câu hỏi | đáp án. Nếu chưa có đáp án, AI sẽ để trống để giáo viên bổ sung.</p><textarea id="live-raw" rows="7" class="ansbox" style="width:100%;line-height:1.7" placeholder="坐飞机的时候要带，没有它不能上飞机。|护照&#10;请用「以为」说一句话。&#10;你周末打算做什么？|我打算在家休息。">${escv(importText)}</textarea><button class="btn block" id="live-analyze" style="margin-top:10px">✨ AI phân loại câu hỏi và đáp án</button></section>
    <section style="margin-top:18px"><div class="spread"><b>3. Kiểm tra và chỉnh sửa kết quả AI</b><span class="pill" id="live-qcount">0 câu</span></div><div id="live-import-preview"></div><button class="btn btn-light" id="live-add" style="margin-top:8px">＋ Thêm câu thủ công</button></section>
    <div class="soft" style="padding:13px;margin-top:16px"><b>Thiết lập tự động</b><p class="muted" style="margin:5px 0 0">Dạng 1: 25 giây/câu · Dạng 2: 60 giây/câu. Gemini TTS đọc câu hỏi, học sinh trả lời bằng micro. Học sinh có thể bấm “Hiển thị câu hỏi” nếu không nghe rõ.</p></div>
    <button class="btn block" id="open" style="margin-top:14px" disabled>▶ Mở phòng Live</button></div></div>`);
  $('#bk').onclick=()=>viewTeacher('overview');
  $('#les').onchange=e=>lid=e.target.value;
  $('#live-file').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#live-file-name').textContent=f.name;fileName=f.name;try{const txt=await liveReadUpload(f);$('#live-raw').value=txt;toast('Đã đọc nội dung file. Bấm AI phân loại để tiếp tục.');}catch(err){toast(err.message||'Không đọc được file');}};
  const drop=root.querySelector('label[for="live-file"]');
  const panel=$('#live-file')?.parentElement;
  if(panel){panel.ondragover=e=>{e.preventDefault();panel.style.background='#eaf6ff';};panel.ondragleave=()=>panel.style.background='';panel.ondrop=async e=>{e.preventDefault();panel.style.background='';const f=e.dataTransfer.files[0];if(!f)return;$('#live-file').files=e.dataTransfer.files;$('#live-file').dispatchEvent(new Event('change'));};}
  $('#live-analyze').onclick=async()=>{
    const raw=$('#live-raw').value.trim();if(!raw)return toast('Hãy tải file hoặc nhập nội dung câu hỏi.');
    const b=$('#live-analyze');b.disabled=true;b.textContent='AI đang đọc và phân loại…';
    try{const r=await fetch(AI_BASE.replace(/\/$/,'')+'/live-import',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:raw})});const d=await r.json();if(!r.ok)throw new Error(d.error||'AI phân tích thất bại');questions=(d.questions||[]).map((q,i)=>({id:'q'+(i+1),zh:q.question||q.zh||'',type:q.type==='scene'?'scene':'qa',referenceAnswers:q.referenceAnswers||q.answers||[],requiredWords:q.requiredWords||[],timeLimit:q.type==='scene'?25:60}));if(!questions.length)throw new Error('AI chưa tìm thấy câu hỏi hợp lệ');renderQuestions();$('#live-qcount').textContent=questions.length+' câu';$('#open').disabled=false;toast('AI đã phân loại '+questions.length+' câu. Hãy kiểm tra đáp án trước khi mở phòng.');}catch(err){toast(err.message||'Lỗi phân tích file');}finally{b.disabled=false;b.textContent='✨ AI phân loại câu hỏi và đáp án';}
  };
  $('#live-add').onclick=()=>{questions.push({id:'q'+(questions.length+1),zh:'',type:'qa',referenceAnswers:[],requiredWords:[],timeLimit:60});renderQuestions();$('#live-qcount').textContent=questions.length+' câu';$('#open').disabled=false;};
  $('#open').onclick=async()=>{
    questions=questions.map((q,i)=>({...q,id:'q'+(i+1),zh:String(q.zh||'').trim(),referenceAnswers:(q.referenceAnswers||[]).map(String).filter(Boolean),requiredWords:(q.requiredWords||[]).map(String).filter(Boolean),timeLimit:q.type==='scene'?25:60}));
    if(!questions.length||questions.some(q=>!q.zh))return toast('Mỗi câu hỏi cần có nội dung tiếng Trung.');
    if(questions.some(q=>!q.referenceAnswers.length))return toast('Hãy bổ sung đáp án tham khảo cho các câu còn thiếu trước khi mở phòng.');
    const lesson=lessons.find(l=>l.id===lid)||{};const btn=$('#open');btn.disabled=true;btn.textContent='Đang mở phòng…';
    try{const ps=await partsCol(STATE.code).get();if(!ps.empty){const batch=db.batch();ps.docs.forEach(d=>batch.delete(d.ref));await batch.commit();}const ts=await turnsCol(STATE.code).get();if(!ts.empty){const batch=db.batch();ts.docs.forEach(d=>batch.delete(d.ref));await batch.commit();}
      await liveRef(STATE.code).set({status:'open',lessonTitle:lesson.title||'',greeting:'大家好！准备好了吗？我们开始练习吧。',questions,phaseIndex:1,curIndex:0,startedAt:now(),endedAt:null,teacherName:(STATE.me&&STATE.me.name)||'',version:3,sourceFile:fileName||null});
      // Khởi tạo TTS cache trước cho các câu; không chặn việc mở phòng nếu một audio lỗi.
      Promise.allSettled(questions.map(q=>fetch(AI_BASE.replace(/\/$/,'')+'/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:q.zh})}))).catch(()=>{});
      toast('Đã mở phòng Live 🎉');liveTeacherConsole();
    }catch(e){btn.disabled=false;btn.textContent='▶ Mở phòng Live';toast(authErr(e));}
  };
}
function liveTeacherConsole(){
  liveCleanup(); ensureLiveCss(); STATE._liveUnsub=[];
  let room=null, parts=[], turns=[];
  function setIdx(i){ const total=((room&&room.questions)||[]).length; if(i<0||i>=total)return; liveRef(STATE.code).update({curIndex:i}).catch(()=>{}); }
  async function endLive(){ if(!confirm('Kết thúc buổi Live?'))return; try{ await liveRef(STATE.code).update({status:'ended',endedAt:now()}); }catch(e){} liveReport(); }
  function paint(){
    if(!room){ render('<div class="wrap"><div class="card"><p class="muted">Đang tải phòng…</p></div></div>'); return; }
    if(room.status!=='open'){ liveReport(); return; }
    const total=(room.questions||[]).length, cur=(room.questions||[])[room.curIndex]||{};
    const answered=parts.filter(p=>p.state==='answered').length;
    const acc=turns.length?Math.round(turns.filter(t=>t.correct).length/turns.length*100):0;
    const usedPct=turns.length?Math.round(turns.filter(t=>t.usedTarget).length/turns.length*100):0;
    const wc={}; (room.targetWords||[]).forEach(w=>wc[w.hanzi]=0);
    turns.forEach(t=>{ (room.targetWords||[]).forEach(w=>{ if((t.transcript||'').includes(w.hanzi)) wc[w.hanzi]++; }); });
    const wcArr=Object.keys(wc).map(h=>({h,n:wc[h]})).sort((a,b)=>b.n-a.n);
    const stChip=s=>s==='speaking'?'<span class="chip r">Đang nói</span>':s==='answered'?'<span class="chip g">Đã trả lời</span>':s==='listening'?'<span class="chip b">Đang nghe</span>':'<span class="chip n">Chờ lượt</span>';
    const elapsed=room.startedAt?(Date.now()-room.startedAt)/1000:0;
    render(`<div class="live-wrap">
      <div class="live-top">
        <div><b style="font-family:'Baloo 2'">🎥 Lớp Live – ${esc(STATE.codeShort||STATE.code)}</b> · ${esc(room.lessonTitle||'')}</div>
        <div style="display:flex;gap:8px;align-items:center"><span class="chip r">● Đang diễn ra</span><span class="pill" id="clk">${fmtClock(elapsed)}</span><button class="btn sm" id="end" style="background:#e5484d;color:#fff">⏹ Kết thúc</button></div>
      </div>
      <div class="live-grid">
        <aside class="soft" style="padding:12px"><b>Tiến trình buổi học</b>
          <div style="margin-top:8px">${LIVE_PHASES.map((p,i)=>`<button class="phbtn ${i===room.phaseIndex?'on':''}" data-ph="${i}">${i<room.phaseIndex?'✅':i===room.phaseIndex?'◉':'○'} ${p[0]} <small class="muted">(${p[1]}p)</small></button>`).join('')}</div>
          <b style="display:block;margin-top:12px">Từ vựng mục tiêu</b>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${(room.targetWords||[]).map(w=>`<span class="pill">${esc(w.hanzi)}</span>`).join('')||'—'}</div>
        </aside>
        <main class="soft" style="padding:14px">
          <div class="spread"><b>Câu ${room.curIndex+1}/${total}</b><span class="muted">${parts.length} tham gia</span></div>
          <div style="margin-top:8px">${liveStage(cur.zh)}</div>
          <div class="row" style="justify-content:center;gap:8px;margin-top:10px"><button class="btn sm" id="prev" ${room.curIndex<=0?'disabled':''}>← Câu trước</button><button class="btn sm" id="say">🔊 Đọc câu</button><button class="btn sm" id="next" ${room.curIndex>=total-1?'disabled':''}>Câu tiếp →</button></div>
          <b style="display:block;margin-top:14px">Danh sách học sinh (${parts.length})</b>
          <div class="tbl-wrap" style="margin-top:6px"><table><tbody>${parts.length?parts.map(p=>`<tr><td><b>${esc(p.name||'')}</b></td><td>${stChip(p.state)}</td><td class="muted">${p.answered||0} lượt</td></tr>`).join(''):'<tr><td class="muted">Chưa có học sinh vào phòng…</td></tr>'}</tbody></table></div>
        </main>
        <aside class="soft" style="padding:12px"><b>Thông tin lớp học</b>
          <div class="kv"><span>Tham gia</span><b>${parts.length}</b></div>
          <div class="kv"><span>Đã trả lời</span><b>${answered}</b></div>
          <div class="kv"><span>Tỷ lệ trả lời đúng</span><b>${acc}%</b></div>
          <div class="kv"><span>Dùng từ mục tiêu</span><b>${usedPct}%</b></div>
          <b style="display:block;margin-top:12px">Từ được dùng nhiều</b>
          <div style="margin-top:6px">${wcArr.map(x=>`<div class="kv"><span>${esc(x.h)}</span><b>${x.n} lần</b></div>`).join('')||'<span class="muted">—</span>'}</div>
        </aside>
      </div></div>`);
    $('#end').onclick=endLive; $('#say').onclick=()=>aiSpeak(cur.zh);
    $('#prev').onclick=()=>setIdx(room.curIndex-1); $('#next').onclick=()=>setIdx(room.curIndex+1);
    root.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>liveRef(STATE.code).update({phaseIndex:+b.dataset.ph}).catch(()=>{}));
  }
  STATE._liveUnsub.push(liveRef(STATE.code).onSnapshot(d=>{ room=d.exists?d.data():null; paint(); }));
  STATE._liveUnsub.push(partsCol(STATE.code).onSnapshot(q=>{ parts=q.docs.map(x=>({uid:x.id,...x.data()})); paint(); }));
  STATE._liveUnsub.push(turnsCol(STATE.code).onSnapshot(q=>{ turns=q.docs.map(x=>x.data()); paint(); }));
  LIVE_TIMER=setInterval(()=>{ const c=$('#clk'); if(c&&room&&room.startedAt)c.textContent=fmtClock((Date.now()-room.startedAt)/1000); },1000);
}
function liveReport(){
  liveCleanup(); ensureLiveCss();
  render('<div class="wrap"><div class="card"><p class="muted">Đang tổng kết…</p></div></div>');
  Promise.all([liveRef(STATE.code).get(),partsCol(STATE.code).get(),turnsCol(STATE.code).get()]).then(([rd,ps,ts])=>{
    const room=rd.exists?rd.data():{}; const parts=ps.docs.map(d=>d.data()); const turns=ts.docs.map(d=>d.data());
    const nJoin=parts.length; const acc=turns.length?Math.round(turns.filter(t=>t.correct).length/turns.length*100):0;
    const used=turns.length?Math.round(turns.filter(t=>t.usedTarget).length/turns.length*100):0;
    const dur=room.startedAt&&room.endedAt?Math.round((room.endedAt-room.startedAt)/60000):0;
    render(`<div class="wrap" style="max-width:640px"><div class="card center">
      <div class="big">📋</div><h2>Báo cáo buổi học</h2>
      <div class="grid cols3" style="margin-top:14px">
        <div class="stat"><b>${nJoin}</b><span>THAM GIA</span></div>
        <div class="stat"><b>${acc}%</b><span>TRẢ LỜI ĐÚNG</span></div>
        <div class="stat"><b>${used}%</b><span>VẬN DỤNG TỪ</span></div>
        <div class="stat"><b>${dur}p</b><span>THỜI LƯỢNG</span></div>
      </div>
      <button class="btn block" id="hist" style="margin-top:14px">Xem lịch sử hội thoại →</button>
      <p style="margin-top:8px"><button class="linklike" id="bk">← Về bảng điều khiển</button></p>
    </div></div>`);
    $('#hist').onclick=()=>viewTeacher('convo'); $('#bk').onclick=()=>viewTeacher('overview');
  }).catch(()=>viewTeacher('overview'));
}
async function tcProgress(body){
  body.innerHTML='<p class="muted">Đang tải…</p>';
  let data; try{ data=await classData(); }catch(e){ body.innerHTML='<p class="muted">Lỗi tải dữ liệu.</p>'; return; }
  const {rows}=data; const agg=classAgg(rows);
  const byDate={}; rows.forEach(r=>r.sess.forEach(s=>{const k=s.startedAt?new Date(s.startedAt).toISOString().slice(0,10):null;const rev=s.reviewed||0;if(!k||!rev)return;byDate[k]=byDate[k]||{rev:0,cr:0};byDate[k].rev+=rev;byDate[k].cr+=(s.correct||0);}));
  const days=Object.keys(byDate).sort();
  const linePts=days.map(k=>({y:Math.round(byDate[k].cr/byDate[k].rev*100)}));
  let dAcc=null;
  if(days.length>=4){const h=Math.floor(days.length/2);const avg=ks=>{let r=0,c=0;ks.forEach(k=>{r+=byDate[k].rev;c+=byDate[k].cr;});return r?Math.round(c/r*100):0;};dAcc=avg(days.slice(h))-avg(days.slice(0,h));}
  let tab='chung';
  function render(){
    const tabs=[['chung','Tiến bộ chung'],['hv','Theo học viên'],['tv','Theo từ vựng'],['gd','So sánh giai đoạn']];
    const sign=v=>v==null?'—':(v>0?'+'+v:''+v);
    let main;
    if(tab==='chung'){
      main=`<div class="grid" style="grid-template-columns:1.4fr 1fr;gap:14px">
        <div class="soft" style="padding:16px"><b>📈 Xu hướng điểm trung bình của lớp</b>${linePts.length>=2?lineChart(linePts):'<p class="muted" style="margin-top:10px">Cần ≥2 buổi học để vẽ xu hướng.</p>'}</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="soft" style="padding:16px"><b>Mức tiến bộ (so với giai đoạn trước)</b><div style="margin-top:8px">
            <div class="kv"><span>Tỷ lệ đúng</span><b style="color:${dAcc>0?'#17805a':dAcc<0?'#c0362f':'inherit'}">${sign(dAcc)}${dAcc==null?'':'%'}</b></div>
            <div class="kv"><span>Số từ vận dụng tốt</span><b>${agg.classBk.g}</b></div>
          </div></div>
          <div class="soft" style="padding:16px"><b>Thời gian học tập</b><div style="margin-top:8px">
            <div class="kv"><span>Tổng thời gian lớp</span><b>${fmtDur(agg.totTime)}</b></div>
            <div class="kv"><span>TB mỗi học viên</span><b>${agg.n?fmtDur(Math.round(agg.totTime/agg.n)):'—'}</b></div>
            <div class="kv"><span>Thời gian/buổi TB</span><b>${agg.totSess?fmtDur(Math.round(agg.totTime/agg.totSess)):'—'}</b></div>
          </div></div>
        </div></div>`;
    } else if(tab==='hv'){
      main=`<div class="soft" style="padding:12px"><div class="tbl-wrap"><table><thead><tr><th>Học viên</th><th>Tỷ lệ đúng</th><th>Từ nắm vững</th><th>Số buổi</th><th>Thời gian</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.name)}</b></td><td>${r.acc}%</td><td>${r.bk.g}</td><td>${r.sessions}</td><td class="muted">${fmtDur(r.time)}</td></tr>`).join('')}</tbody></table></div></div>`;
    } else if(tab==='tv'){
      main=`<div class="soft" style="padding:12px"><p class="muted">Tiến bộ theo nhóm từ (số từ vận dụng tốt tăng dần theo thời gian) — cần tích lũy nhiều buổi để so sánh. Dữ liệu sẽ tự tổng hợp.</p></div>`;
    } else {
      main=`<div class="soft" style="padding:12px"><p class="muted">So sánh giữa hai giai đoạn (ví dụ trước/sau giữa kỳ) — cần đủ dữ liệu theo mốc thời gian.</p></div>`;
    }
    body.innerHTML=`<div class="tc-tabs">${tabs.map(([k,l])=>`<button class="tc-tab ${tab===k?'on':''}" data-t="${k}">${l}</button>`).join('')}</div>${main}`;
    body.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();});
  }
  render();
}
function wordMap(){ const m={}; (typeof ALLWORDS!=='undefined'?ALLWORDS:[]).forEach(w=>m[w.id]=w); return m; }
function bucketsFromCards(cardMap){
  let g=0,b=0,a=0,wt=0; const words=(typeof ALLWORDS!=='undefined'?ALLWORDS:[]);
  words.forEach(w=>{const c=cardMap[w.id];
    if(!c){wt++;return;}
    if((c.mastery||0)>=5)g++;
    else if((c.wrong||0)>(c.correct||0))a++;
    else if((c.mastery||0)>=1)b++;
    else wt++;
  });
  return {g,b,a,wt,total:words.length};
}
function statusBar(bk){
  const seg=[['#23b386',bk.g,'Nắm vững'],['#2f9fd6',bk.b,'Đang học'],['#f0a500',bk.a,'Cần củng cố'],['#b9c7d6',bk.wt,'Chờ ôn']];
  const tot=bk.total||1;
  let bar='<div style="display:flex;height:14px;border-radius:7px;overflow:hidden;margin:8px 0;background:#eef3f9">';
  seg.forEach(([c,v])=>{ if(v) bar+=`<span style="background:${c};width:${(v/tot*100).toFixed(1)}%"></span>`; });
  bar+='</div><div style="display:flex;flex-wrap:wrap;gap:12px;font-size:.84rem">';
  seg.forEach(([c,v,lb])=>bar+=`<span><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${c};margin-right:4px;vertical-align:middle"></span>${lb}: <b>${v}</b></span>`);
  bar+='</div>'; return bar;
}
async function teacherDash(){
  const panel=$('#panel'); panel.innerHTML='<p class="muted">Đang tải dữ liệu học viên…</p>';
  let data; try{ data=await classData(); }catch(e){ panel.innerHTML='<p class="muted">Lỗi tải dữ liệu học viên.</p>'; return; }
  const {rows,classWeak,WM}=data;
  const curr=(typeof ALLWORDS!=='undefined'?ALLWORDS.length:0);
  if(!rows.length){ panel.innerHTML=`<div class="soft" style="padding:16px">Chưa có học viên nào vào lớp.<br>Gửi <b>mã lớp ${esc(STATE.codeShort||STATE.code)}</b> cho các em để đăng ký nhé.</div>`; return; }
  const hard=Object.keys(classWeak).map(id=>({w:WM[id],n:classWeak[id]})).filter(x=>x.w).sort((a,b)=>b.n-a.n).slice(0,8);
  const prog=r=>curr?Math.round(Math.min(r.learned,curr)/curr*100):0;
  const statusOf=r=>!(r.sessions)?['n','Chưa học']:r.acc>=75?['g','Đang học']:['y','Cần hỗ trợ'];
  const initials=nm=>{const p=(nm||'?').trim().split(/\s+/);return (((p[0]||'')[0]||'')+((p[p.length-1]||'')[0]||'')).toUpperCase();};
  let q='',fSt='all',fLv='all';
  function pass(r){
    if(q){const s=(r.name+' '+r.email).toLowerCase();if(!s.includes(q.toLowerCase()))return false;}
    const st=statusOf(r)[1];
    if(fSt==='active'&&st!=='Đang học')return false;
    if(fSt==='help'&&st!=='Cần hỗ trợ')return false;
    if(fSt==='none'&&st!=='Chưa học')return false;
    if(fLv==='good'&&!(r.acc>=90))return false;
    if(fLv==='ok'&&!(r.acc>=75&&r.acc<90))return false;
    if(fLv==='weak'&&!(r.acc<75))return false;
    return true;
  }
  function draw(){
    const list=rows.filter(pass); const tb=$('#stub');
    tb.innerHTML=list.length?list.map(r=>{const idx=rows.indexOf(r);const st=statusOf(r);const pv=prog(r);return `<tr>
      <td>${idx+1}</td>
      <td><div style="display:flex;align-items:center;gap:9px"><span class="avatarc">${esc(initials(r.name))}</span><div style="min-width:0"><b>${esc(r.name)}</b>${r.email?`<small class="muted" style="display:block">${esc(r.email)}</small>`:''}</div></div></td>
      <td style="min-width:120px"><div class="barcell"><div class="pbar"><span style="width:${pv}%"></span></div><span>${pv}%</span></div></td>
      <td title="Điểm trung bình các bài kiểm tra">${r.testAvg==null?'—':'<b>'+r.testAvg+'</b>'}</td>
      <td><b>${r.acc}%</b></td>
      <td class="muted">${fmtDur(r.time)}</td>
      <td><span class="chip ${st[0]}">${st[1]}</span></td>
      <td style="white-space:nowrap"><button class="btn sm open" data-i="${idx}" title="Xem chi tiết">👁</button> <button class="btn sm reset" data-email="${esc(r.email)}" title="Gửi mail đặt lại mật khẩu">MK</button> <button class="btn sm kick" data-uid="${esc(r.uid)}" data-name="${esc(r.name)}" data-email="${esc(r.email)}" style="background:#e5484d;color:#fff" title="Xóa & cấm">🚫</button></td></tr>`;}).join(''):`<tr><td colspan="8" class="muted" style="text-align:center;padding:16px">Không có học viên khớp bộ lọc.</td></tr>`;
    tb.querySelectorAll('.open').forEach(b=>b.onclick=()=>studentDetail(rows[+b.dataset.i]));
    tb.querySelectorAll('.reset').forEach(b=>b.onclick=async()=>{const em=b.dataset.email;if(!em)return toast('Học viên này chưa có email');try{await auth.sendPasswordResetEmail(em);toast('Đã gửi mail đặt lại cho '+em);}catch(e){toast(authErr(e));}});
    tb.querySelectorAll('.kick').forEach(b=>b.onclick=async()=>{const uid=b.dataset.uid,nm=b.dataset.name||'học viên này',em=b.dataset.email||'';if(!confirm('Xóa & cấm '+nm+' khỏi lớp?\nBạn này sẽ không vào lại được (có thể Bỏ cấm sau).'))return;b.disabled=true;try{await removeAndBan(STATE.code,uid,em,nm);toast('Đã xóa & cấm '+nm);await classData(true);teacherDash();}catch(e){b.disabled=false;toast(authErr(e));}});
  }
  panel.innerHTML=`
    <div class="tc-head"><h3>Danh sách học viên <span class="muted" style="font-weight:600;font-size:.9rem">· ${esc(STATE.codeShort||STATE.code)}</span></h3>
      <div class="tc-filters">
        <input id="fq" placeholder="🔎 Tìm theo tên, email…" style="min-width:170px">
        <select id="fst"><option value="all">Tất cả trạng thái</option><option value="active">Đang học</option><option value="help">Cần hỗ trợ</option><option value="none">Chưa học</option></select>
        <select id="flv"><option value="all">Tất cả mức độ</option><option value="good">Tốt (≥90%)</option><option value="ok">Khá (75–89%)</option><option value="weak">Yếu (&lt;75%)</option></select>
        <button class="btn sm" id="csv">⬇️ Xuất Excel</button>
      </div></div>
    ${hard.length?`<div class="soft" style="padding:12px;margin-bottom:12px"><b>🔥 Từ khó của cả lớp</b> <small class="muted">(nhiều em đang sai)</small><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${hard.map(h=>`<span class="pill" title="${esc(h.w.pinyin)} · ${esc(h.w.vi)}">${esc(h.w.hanzi)} <b>×${h.n}</b></span>`).join('')}</div></div>`:''}
    <div class="soft" style="padding:10px"><div class="tbl-wrap"><table><thead><tr><th>STT</th><th>Học viên</th><th>Tiến độ</th><th>Điểm TB</th><th>Tỷ lệ đúng</th><th>Thời gian tích luỹ</th><th>Trạng thái</th><th></th></tr></thead><tbody id="stub"></tbody></table></div></div>
    <div id="banbox" style="margin-top:14px"></div>`;
  $('#csv').onclick=()=>exportCSV(rows);
  $('#fq').oninput=e=>{q=e.target.value;draw();};
  $('#fst').onchange=e=>{fSt=e.target.value;draw();};
  $('#flv').onchange=e=>{fLv=e.target.value;draw();};
  draw();
  await renderBanned();
}
async function studentDetail(r){
  const panel=$('#panel');if(!panel)return;
  panel.innerHTML='<div class="soft" style="padding:24px;text-align:center">Đang tổng hợp hồ sơ học tập…</div>';
  const WM=wordMap();
  const weakWords=(r.cards||[]).filter(c=>(c.wrong||0)>(c.correct||0)).map(c=>({c,w:WM[c.wid]})).filter(x=>x.w).sort((a,b)=>(b.c.wrong||0)-(b.c.correct||0)-(a.c.wrong||0)+(a.c.correct||0));
  const [activitySnap,attemptSnap,assignSnap,gradeSnap,sbtSnap]=await Promise.all([
    learningActivityCol(STATE.code,r.uid).get().catch(()=>({docs:[]})),
    clsRef(STATE.code).collection('practiceAttempts').where('uid','==',r.uid).get().catch(()=>({docs:[]})),
    clsRef(STATE.code).collection('practiceAssignments').get().catch(()=>({docs:[]})),
    clsRef(STATE.code).collection('manualGrading').where('uid','==',r.uid).get().catch(()=>({docs:[]})),
    clsRef(STATE.code).collection('students').doc(r.uid).collection('sbt').get().catch(()=>({docs:[]}))
  ]);
  const activity=activitySnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.occurredAt||b.startedAt||0)-(a.occurredAt||a.startedAt||0));
  const attempts=attemptSnap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.completedAt||b.startedAt||0)-(a.completedAt||a.startedAt||0));
  const assignments=assignSnap.docs.map(d=>({id:d.id,...d.data()})).filter(a=>a.targetUid==='all'||a.targetUid===r.uid);
  const grades=gradeSnap.docs.map(d=>({id:d.id,...d.data()}));
  const sbt=sbtSnap.docs.map(d=>({id:d.id,...d.data()}));
  const course=String(STATE.courseId||'HSK3').toUpperCase();
  const lessonCount=course.includes('HSK3')?18:15;
  const lessonPrefix=course.includes('HSK3')?'HSK3':course.includes('HSK2')?'HSK2':'HSK1';
  const curriculum=Array.from({length:lessonCount},(_,i)=>({id:`${lessonPrefix}-L${i+1}`,name:`Bài ${i+1}`}));
  const lessonTokenMatch=(id,i)=>{const str=String(id||'');return str===`L${i+1}`||str===`${lessonPrefix}-L${i+1}`||str.endsWith(`-L${i+1}`);};
  const lessonRows=curriculum.map((l,i)=>{
    const ev=activity.filter(a=>lessonTokenMatch(a.lessonId,i)||(a.lessonIds||[]).some(x=>lessonTokenMatch(x,i)));
    const at=attempts.filter(a=>(a.lessonIds||[]).some(x=>lessonTokenMatch(x,i))||lessonTokenMatch(a.lessonId,i));
    const sb=sbt.filter(a=>Number(a.unit)===i+1);
    const assigned=assignments.filter(a=>(a.lessonIds||[]).some(x=>lessonTokenMatch(x,i)));
    const complete=at.some(a=>a.completedAt)||ev.some(a=>a.status==='completed')||sb.length>0;
    const progress=ev.some(a=>a.status==='in_progress'||a.status==='paused')||at.some(a=>!a.completedAt);
    const status=complete?'completed':progress?'in_progress':'not_started';
    return {...l,events:ev,attempts:at,sbt:sb,assignments:assigned,status};
  });
  const done=lessonRows.filter(x=>x.status==='completed').length;
  const active=lessonRows.filter(x=>x.status==='in_progress').length;
  const requiredDone=assignments.filter(a=>attempts.some(t=>t.assignmentId===a.id&&t.completedAt)).length;
  const requiredPending=Math.max(0,assignments.length-requiredDone);
  const allEvents=[
    ...activity.map(a=>({...a,kind:'activity',occurredAt:a.occurredAt||a.startedAt||0})),
    ...attempts.map(a=>({kind:'attempt',title:`${a.typeLabel||a.type||'Luyện tập'} · Bộ ${a.setNumber||1}`,startedAt:a.startedAt,endedAt:a.completedAt,occurredAt:a.completedAt||a.startedAt,activeSeconds:Math.round((a.activeDurationMs||0)/1000),score:a.officialScore??a.score,status:a.gradingStatus==='pending'?'pending':a.completedAt?'completed':'in_progress',raw:a})),
    ...sbt.map(a=>({kind:'sbt',title:`Bài tập SBT · Bài ${a.unit||'—'}`,startedAt:a.startedAt||a.createdAt,endedAt:a.submittedAt||a.endedAt,occurredAt:a.submittedAt||a.createdAt||0,activeSeconds:a.duration||a.dur||0,score:a.score100,status:'completed',raw:a}))
  ].sort((a,b)=>(b.occurredAt||0)-(a.occurredAt||0));
  const fmtScore=v=>typeof v==='number'?`${Math.round(v)}/100`:'—';
  const renderEvent=a=>`<article class="soft xy-history-event" style="padding:11px 13px;margin:8px 0"><div class="spread" style="gap:12px;align-items:flex-start"><div style="min-width:0"><b>${esc(a.title||a.activityType||'Hoạt động học tập')}</b><div class="muted" style="font-size:.82rem;margin-top:4px">Bắt đầu: ${localDateTime(a.startedAt||a.occurredAt)}${a.endedAt?` · Kết thúc: ${localDateTime(a.endedAt)}`:''}</div><div class="muted" style="font-size:.82rem;margin-top:3px">${a.activeSeconds?`Thời gian hoạt động: ${fmtDur(a.activeSeconds)} · `:''}${a.reviewed!=null?`${a.reviewed} mục · Đúng ${a.correct||0} · Sai ${a.wrong||0}`:''}</div></div><div style="text-align:right;white-space:nowrap"><b>${fmtScore(a.score)}</b><div class="pill">${learningStatusLabel(a.status)}</div></div></div></article>`;
  const attemptCards=attempts.map((a,idx)=>{
    const linkedGrades=grades.filter(g=>g.attemptDocId===a.id);
    const questions=(a.answers||[]).map((q,i)=>{const g=linkedGrades.find(x=>x.questionId===q.questionId);return `<details class="soft" style="padding:10px;margin:7px 0"><summary style="cursor:pointer"><b>Câu ${i+1}</b> · ${fmtScore(g?.teacherScore??q.teacherScore??q.officialScore??q.aiScore??q.score)}</summary><p><b>Đề bài:</b> ${esc(q.prompt||'—')}</p><p><b>Câu trả lời:</b> ${esc(q.answer||'—')}</p><p><b>Đáp án tham khảo:</b> ${esc(q.referenceAnswer||'—')}</p>${q.aiGraded?`<p><b>Điểm AI:</b> ${fmtScore(q.aiScore)} · ${esc(q.feedback||'')}</p>`:''}${g?`<p><b>Điểm giáo viên:</b> ${fmtScore(g.teacherScore)} · ${esc(g.teacherComment||'')}</p>`:''}</details>`;}).join('');
    return `<details class="soft xy-attempt-detail" style="padding:12px;margin:9px 0"><summary style="cursor:pointer"><b>${esc(a.typeLabel||a.type||'Luyện tập')} · Bộ ${a.setNumber||1}</b><span class="pill" style="float:right">${a.officialScore!=null?'Điểm GV '+a.officialScore:a.score??'—'}/100</span><div class="muted" style="font-size:.82rem;margin-top:5px">${localDateTime(a.startedAt)} → ${localDateTime(a.completedAt)} · ${fmtDur(Math.round((a.activeDurationMs||0)/1000))} · ${a.answers?.length||0} câu · ${a.required?'Bắt buộc':'Tự luyện'}</div></summary><div style="margin-top:10px"><div class="grid cols3"><div>Điểm AI: <b>${fmtScore(a.score)}</b></div><div>Điểm giáo viên: <b>${fmtScore(a.officialScore??a.teacherScore)}</b></div><div>Trạng thái: <b>${learningStatusLabel(a.gradingStatus||'completed')}</b></div></div>${a.teacherComment?`<p><b>Nhận xét GV:</b> ${esc(a.teacherComment)}</p>`:''}${linkedGrades.map(g=>`<p><b>Phản hồi giáo viên:</b> ${esc(g.teacherComment||'')} · ${fmtScore(g.teacherScore)}</p>`).join('')}${questions||'<p class="muted">Lượt làm cũ chưa lưu chi tiết từng câu trả lời.</p>'}</div></details>`;
  }).join('');
  panel.innerHTML=`<div class="row" style="margin-bottom:10px"><button class="linklike" id="back">← Danh sách lớp</button><button class="btn sm" id="export-learning">Xuất hồ sơ CSV</button></div>
    <h3 style="margin:0">${esc(r.name)} ${r.email?`<small class="muted" style="font-weight:600">· ${esc(r.email)}</small>`:''}</h3>
    <div class="grid cols3" style="margin-top:12px"><div class="stat"><b>${r.acc}%</b><span>ĐÚNG TB TỪ VỰNG</span></div><div class="stat"><b>${r.mastered}</b><span>TỪ NẮM VỮNG</span></div><div class="stat"><b>${r.weak}</b><span>TỪ CẦN CỦNG CỐ</span></div><div class="stat"><b>${attempts.length}</b><span>LƯỢT LUYỆN TẬP</span></div><div class="stat"><b>${requiredDone}/${assignments.length}</b><span>BÀI BẮT BUỘC HOÀN THÀNH</span></div><div class="stat"><b>${fmtDur((r.time||0)+Math.round(attempts.reduce((n,a)=>n+(a.activeDurationMs||0),0)/1000))}</b><span>THỜI GIAN HOẠT ĐỘNG ĐÃ GHI</span></div></div>
    <section class="soft" style="padding:14px;margin-top:14px"><div class="spread"><b>📚 Tiến độ toàn khóa · ${lessonCount} bài</b><b>${done}/${lessonCount} hoàn thành</b></div><div class="pbar" style="margin-top:8px"><span style="width:${Math.round(done/lessonCount*100)}%"></span></div><div class="grid cols3" style="margin-top:10px"><div>Hoàn thành: <b>${done}</b></div><div>Đang học: <b>${active}</b></div><div>Chưa bắt đầu: <b>${lessonCount-done-active}</b></div></div><p class="muted" style="margin:8px 0 0">Bài bắt buộc: ${requiredDone} đã hoàn thành · ${requiredPending} chưa hoàn thành. Bài tự luyện không tính vào tỷ lệ bắt buộc.</p></section>
    <section style="margin-top:16px"><b>🗂️ Chi tiết từng bài học</b><div class="grid cols2" style="margin-top:8px">${lessonRows.map(l=>`<details class="soft" style="padding:10px 12px"><summary style="cursor:pointer;font-weight:700">${esc(l.name)} <span class="pill" style="float:right">${learningStatusLabel(l.status)}</span></summary><div class="muted" style="font-size:.82rem;margin-top:8px">${l.events.length} hoạt động · ${l.attempts.length} lượt luyện tập · ${l.sbt.length} lượt SBT · ${l.assignments.length} bài được giao</div>${l.assignments.map(a=>{const done=attempts.some(t=>t.assignmentId===a.id&&t.completedAt);const pending=grades.some(g=>g.assignmentId===a.id&&g.status==='pending');return `<div class="xy-assignment-row"><div><b>${esc(a.title||a.typeLabel||'Bài tập được giao')}</b><small>${a.dueAt?`Hạn ${localDateTime(a.dueAt)}`:'Không có hạn nộp'}</small></div><span class="pill">${done?(pending?'Chờ chấm':'Đã nộp'):'Chưa hoàn thành'}</span></div>`;}).join('')}${[...l.events.map(e=>({...e,title:e.title||e.activityType})),...l.attempts.map(a=>({title:`${a.typeLabel||a.type} · Bộ ${a.setNumber}`,startedAt:a.startedAt,endedAt:a.completedAt,score:a.officialScore??a.score,status:a.completedAt?'completed':'in_progress'}))].sort((a,b)=>(b.startedAt||0)-(a.startedAt||0)).map(renderEvent).join('')||'<p class="muted">Chưa có hoạt động được ghi nhận.</p>'}</details>`).join('')}</div></section>
    <section style="margin-top:16px"><div class="spread" style="flex-wrap:wrap"><b>🕘 Nhật ký hoạt động</b><div class="row"><select id="learning-filter" class="ansbox" style="width:auto"><option value="today">Hôm nay</option><option value="7">7 ngày gần nhất</option><option value="30">30 ngày gần nhất</option><option value="all" selected>Toàn khóa</option><option value="custom">Khoảng ngày tùy chọn</option></select></div></div><div id="learning-custom" class="row" style="margin-top:8px" hidden><input id="learning-from" type="date" class="ansbox"><input id="learning-to" type="date" class="ansbox"><button class="btn sm" id="learning-apply">Lọc</button></div><div id="learning-timeline" style="margin-top:8px"></div></section>
    <section style="margin-top:16px"><b>📝 Lịch sử từng lượt làm (${attempts.length})</b>${attemptCards||'<p class="muted">Chưa có lượt luyện tập được lưu.</p>'}</section>
    <section style="margin-top:16px"><b>🧑‍🏫 Trạng thái chấm của giáo viên (${grades.length})</b>${grades.length?grades.map(g=>`<div class="soft" style="padding:10px;margin:7px 0"><b>${esc(g.typeLabel||g.type||'Bài làm')}</b> · ${learningStatusLabel(g.status)}<p>${esc(g.questionPrompt||'')}</p><p>Điểm AI: ${fmtScore(g.aiScore)} · Điểm GV: ${fmtScore(g.teacherScore)}</p><p>${esc(g.teacherComment||g.aiFeedback||'')}</p></div>`).join(''):'<p class="muted">Chưa có yêu cầu chấm thủ công.</p>'}</section>
    <section style="margin-top:16px"><b>⚠️ Từ cần củng cố (${weakWords.length})</b>${weakWords.length?`<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Từ</th><th>Pinyin</th><th>Nghĩa</th><th>Đúng</th><th>Sai</th></tr></thead><tbody>${weakWords.map(({c,w})=>`<tr><td>${esc(w.hanzi)}</td><td>${esc(w.pinyin)}</td><td>${esc(w.vi)}</td><td>${c.correct||0}</td><td>${c.wrong||0}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Chưa có từ nào sai nhiều hơn đúng.</p>'}</section>
    <p class="muted" style="font-size:.8rem;margin-top:16px">Lưu ý: dữ liệu cũ chỉ hiển thị những gì hệ thống từng lưu. Nhật ký chi tiết chỉ bắt đầu từ khi phiên bản này được triển khai; không thể khôi phục thời điểm hoặc thời lượng cũ chưa được ghi nhận.</p>`;
  const timeline=$('#learning-timeline');
  const filter=()=>{const f=$('#learning-filter').value;let from=0,to=Date.now();if(f==='today')from=new Date().setHours(0,0,0,0);else if(f==='7'||f==='30')from=Date.now()-Number(f)*86400000;else if(f==='custom'){const a=$('#learning-from').value,b=$('#learning-to').value;if(a)from=new Date(a+'T00:00:00').getTime();if(b)to=new Date(b+'T23:59:59').getTime();}timeline.innerHTML=allEvents.filter(a=>(a.occurredAt||a.startedAt||0)>=from&&(a.occurredAt||a.startedAt||0)<=to).map(renderEvent).join('')||'<p class="muted">Không có hoạt động trong khoảng thời gian này.</p>';};
  $('#learning-filter').onchange=()=>{$('#learning-custom').hidden=$('#learning-filter').value!=='custom';filter();};$('#learning-apply').onclick=filter;filter();
  $('#back').onclick=teacherDash;
  $('#export-learning').onclick=()=>{const rows=[['Loại','Hoạt động','Bắt đầu','Kết thúc','Giây hoạt động','Điểm','Trạng thái']];allEvents.forEach(a=>rows.push([a.kind||'',a.title||a.activityType||'',localDateTime(a.startedAt||a.occurredAt),localDateTime(a.endedAt),a.activeSeconds||0,a.score??'',learningStatusLabel(a.status)]));const csv='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`ho-so-hoc-tap_${r.uid}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
}

async function removeAndBan(code, uid, email, name){
  const batch=db.batch();
  (await cardsCol(code,uid).get()).docs.forEach(d=>batch.delete(d.ref));
  (await sessCol(code,uid).get()).docs.forEach(d=>batch.delete(d.ref));
  batch.delete(stuRef(code,uid));
  batch.set(clsRef(code).collection('banned').doc(uid), {email:email||'',name:name||'',bannedAt:now()});
  await batch.commit();
}
async function renderBanned(){
  const box=$('#banbox'); if(!box) return;
  try{
    const q=await clsRef(STATE.code).collection('banned').get();
    if(q.empty){ box.innerHTML=''; return; }
    let h=`<div class="soft" style="padding:12px"><b>🚫 Danh sách bị cấm (${q.size})</b><div class="tbl-wrap" style="margin-top:8px"><table><tbody>`;
    q.docs.forEach(d=>{const b=d.data();h+=`<tr><td>${esc(b.name||'')}</td><td class="muted">${esc(b.email||'')}</td><td><button class="btn sm unban" data-uid="${esc(d.id)}">Bỏ cấm</button></td></tr>`;});
    h+='</tbody></table></div></div>'; box.innerHTML=h;
    box.querySelectorAll('.unban').forEach(b=>b.onclick=async()=>{try{await clsRef(STATE.code).collection('banned').doc(b.dataset.uid).delete();toast('Đã bỏ cấm');renderBanned();}catch(e){toast(authErr(e));}});
  }catch(e){ box.innerHTML=''; }
}
function exportCSV(rows){
  let lines=[['Tên','Chuỗi','Đã học','Thuộc','Từ yếu','Số buổi','Tổng giây','% đúng'].join(',')];
  rows.forEach(r=>lines.push([r.name,r.streak,r.learned,r.mastered,r.weak,r.sessions,r.time,r.acc].join(',')));
  lines.push(''); lines.push(['Tên','Tuần','Ngày','Kiểu','Số từ','Đúng','Sai','Giây'].join(','));
  rows.forEach(r=>(r.sess||[]).forEach(s=>lines.push([r.name,s.week||'',s.startedAt?new Date(s.startedAt).toISOString().slice(0,10):'',s.game||'',s.reviewed||0,s.correct||0,s.wrong||0,s.dur||0].join(','))));
  const blob=new Blob(['﻿'+lines.join('\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='xiaoyu_'+(STATE.codeShort||'lop')+'_'+todayKey()+'.csv'; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function teacherContent(){
  const panel=$('#panel');
  let html=`<p class="muted">Nội dung 6 bài (${TOTAL_WORDS} từ) đã nạp sẵn trong hệ thống. Học viên học & ôn theo đây.</p>`;
  LESSONS.forEach(l=>{
    html+=`<div class="soft" style="padding:14px;margin-top:12px"><div class="spread"><b>${esc(l.title)}</b><span class="pill">${l.words.length} từ</span></div>
      <div class="tbl-wrap" style="margin-top:8px"><table><tbody>`;
    l.words.forEach(w=>html+=`<tr><td style="font-family:'Baloo 2'">${esc(w.hanzi)}</td><td>${esc(w.pinyin)}</td><td class="muted">${esc(w.pos)}</td><td>${esc(w.vi)}</td></tr>`);
    html+=`</tbody></table></div></div>`;
  });
  panel.innerHTML=html;
}

initLanding();
