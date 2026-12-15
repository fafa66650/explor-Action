const VERSION = '5.4.15';
const BUILD = '2026-12-13-consolidation';
const STORAGE_KEY = 'explorActionV54';
const PUBLIC_KEY_JWK = {"key_ops":["verify"],"ext":true,"kty":"EC","x":"qii46hISdPRes3l3xjnIWduApWmuuHPADLBdOLOuTRw","y":"dqbMtZ4IDfebDiz98TrVa0Bmx6ZnAa3k7voi9uZHj3s","crv":"P-256"};
const ACTIVE_KEY_ID = 'explor-action-v54-20260910-a';
const ACCESS_PROTOCOL = 'EA1';
const LEGACY_ACCESS_VERSIONS = new Set(['5.4.0','5.4.1','5.4.2','5.4.3','5.4.4','5.4.5','5.4.6','5.4.7','5.4.8','5.4.9','5.4.10','5.4.11','5.4.12','5.4.13','5.4.14']);
const FIRE_RISK_URL = 'https://www.risque-prevention-incendie.fr/pyrenees-orientales/';
const ASSETS = {
  guard:'assets/guide-guard.webp', think:'assets/guide-think.webp', welcome:'assets/guide-welcome.webp',
};
const MISSION_GUIDE = {}; // Le territoire reste prioritaire; FAFA intervient seulement comme guide contextuel.
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const app = $('#app');
const LEGACY_STORAGE_KEYS=['explorActionV53','explorActionV52','explorActionV51','explorActionV5','explorActionV4'];
let state = loadState();
let verifiedPlayer=null,verifiedAdmin=null;
let playerSnapshot=null;
function setOrganizerTest(active){if(active&&!state.organizerTest){for(const p of Object.values(state.progress))if(p.runningSince)pauseClock(p);playerSnapshot={progress:state.progress,territoryFinales:state.territoryFinales,lastMission:state.lastMission,team:{...state.team},settings:JSON.parse(JSON.stringify(state.settings))};state.progress={};state.territoryFinales={};state.lastMission=null;state.organizerTest=true;}else if(!active&&state.organizerTest){if(playerSnapshot)Object.assign(state,playerSnapshot);playerSnapshot=null;state.organizerTest=false;currentMission=null;}save();}
let currentMission = null;
let currentStep = 0;
let timer = null;
let installPrompt = null;
let geoWatch = null;
let heading = null;
let currentBearing = null;
let compassSession=0, compassFix=null, compassTarget=null, compassExpiry=null, compassScreen=null, headingTime=0;
let photoObjectUrls = [];
let effectiveRadius, renderSolutions, renderDataAudit, territoryMissionProgress, renderTerritoryHub, renderAdventureDetail, refreshSettings, renderPreflight, renderMission, renderTab, challengeHTML, labelForType, bindChallenge, discoveryHTML, renderMapTab, renderBag, renderHelp, renderFinal, showPremiumResult, renderTerritoryFinale, renderGuide;

function readStoredState(key){try{const raw=localStorage.getItem(key);if(!raw)return null;const value=JSON.parse(raw);return value&&typeof value==='object'&&!Array.isArray(value)?value:null}catch{return null}}
function cleanupLegacyState(){try{LEGACY_STORAGE_KEYS.forEach(k=>localStorage.removeItem(k))}catch{}}

function defaultState(){
  return {
    access:null,
    progress:{},
    territoryFinales:{},
    recognition:{},
    lastMission:null,
    adminAccess:null,
    organizerTest:false,
    team:{name:'', players:1, names:''},
    settings:{public:'ado', routeFilter:'all', sound:true, language:'fr', a11y:{largeText:false, highContrast:false, reduceMotion:false, autoSpeak:false}},
    version:VERSION
  };
}
function loadState(){
  let s=readStoredState(STORAGE_KEY),migratedFrom=null;
  if(!s){for(const key of LEGACY_STORAGE_KEYS){const candidate=readStoredState(key);if(candidate){s=candidate;migratedFrom=key;break}}}
  const d = defaultState();
  s = {...d, ...(s||{})};
  s.settings = {...d.settings, ...(s.settings||{})};
  s.settings.a11y = {...d.settings.a11y, ...(s.settings.a11y||{})};
  s.team = {...d.team, ...(s.team||{})};
  for(const k of ['progress','territoryFinales','recognition'])if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={};
  s.team.name=typeof s.team.name==='string'?s.team.name:'';s.team.names=typeof s.team.names==='string'?s.team.names:'';s.team.players=Math.max(1,Math.min(30,Math.trunc(Number(s.team.players)||1)));
  if(!['enfant','ado','adulte'].includes(s.settings.public))s.settings.public='ado';
  if(!['all','facile','intermediaire','difficile'].includes(s.settings.routeFilter))s.settings.routeFilter='all';
  for(const [id,p] of Object.entries(s.progress)){const m=MISSIONS.find(m=>m.id===id);if(!m||!p||typeof p!=='object'||Array.isArray(p)){delete s.progress[id];continue}for(const k of ['done','reached','skipped','manualArrival'])p[k]=Array.isArray(p[k])?[...new Set(p[k].filter(i=>Number.isInteger(i)&&i>=0&&i<m.steps.length))].sort((a,b)=>a-b):[];let prefix=0;while(p.done[prefix]===prefix)prefix++;p.done=p.done.slice(0,prefix);p.started=!!(p.started||p.done.length||p.reached.length||p.finalDone||p.runningSince||p.elapsedMs);for(const k of ['score','hints','errors','elapsedMs'])p[k]=Math.max(0,Number.isFinite(p[k])?p[k]:0);p.hintStages=p.hintStages&&typeof p.hintStages==='object'&&!Array.isArray(p.hintStages)?p.hintStages:{};p.tokens=Array.isArray(p.tokens)?p.tokens:[];p.finalDone=!!p.finalDone&&p.done.length===m.steps.length;if(p.finalDone){p.runningSince=null;p.paused=true;}else if(p.runningSince&&Number.isFinite(p.runningSince)){p.elapsedMs+=Math.max(0,Date.now()-p.runningSince);p.runningSince=null;p.paused=true;}else{p.runningSince=null;p.paused=true;}}
  s.lastMission ||= null;
  s.adminAccess = s.adminAccess && Date.now()<s.adminAccess.exp ? s.adminAccess : null;
  s.organizerTest = false;
  s.version = VERSION;
  if(migratedFrom){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(s));cleanupLegacyState()}catch{}}
  return s;
}
let storageWarningShown=false;
function save(){
  state.version = VERSION;
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.organizerTest&&playerSnapshot?{...state,...playerSnapshot,organizerTest:false}:state));
    cleanupLegacyState();
    return true;
  }catch{
    if(!storageWarningShown){storageWarningShown=true;setTimeout(()=>toast('Sauvegarde locale indisponible : la progression peut être perdue si cette page est fermée.'),0)}
    return false;
  }
}
function norm(s){return (s||'').toString().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function escapeHtml(s){return String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function safeHttpUrl(value){try{const u=new URL(String(value||''),location.href);return (u.protocol==='https:'||u.protocol==='http:')?u.href:'#'}catch{return '#'}}
function missionSafety(m){return String(m?.safety||m?.safetyWarning||'Respecte la signalisation, les fermetures et l’état réel du terrain. Si un passage paraît dangereux ou inaccessible, arrête-toi et utilise Aide/SOS.').trim()}
function playerFinalPrompt(m){
  const text=String(m?.finalPrompt||'Quel est le mot-clé final ?').trim();
  return text.replace(/\s*Réponse\s*:\s*[^.?!]+[.?!]?\s*$/i,'').trim()||'Quel est le mot-clé final ?';
}
function playerClueText(m,c){
  const text=String(c?.text||'').trim(),answer=norm(m?.final||'');
  if(answer&&norm(text).includes(answer))return 'Relie les repères déjà traversés et le thème commun de l’aventure : le mot final doit résumer ce que tu as observé.';
  return text;
}
function toast(t){const x=$('#toast');if(!x)return;x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),2400)}
function haptic(pattern=30){try{navigator.vibrate?.(pattern)}catch{}}
function chime(ok=true){if(!state.settings.sound)return;try{const A=window.AudioContext||window.webkitAudioContext,a=new A(),o=a.createOscillator(),g=a.createGain();o.frequency.value=ok?660:180;g.gain.setValueAtTime(.07,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.22);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.24)}catch{}}
function speak(text){if(!state.settings.sound)return toast('Audio désactivé');if(!('speechSynthesis' in window))return toast('Lecture vocale indisponible');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=state.settings.language==='ca'?'ca-ES':state.settings.language==='en'?'en-GB':'fr-FR';u.rate=.96;speechSynthesis.speak(u)}
function logoHTML(premium=false,cls='brand-logo'){return `<span class="ft-explore-mark ${cls} ${premium?'premium':''}" role="img" aria-label="FAFATRAINING Exploration"><span class="ft-explore-emblem" aria-hidden="true"><i></i><b>FT</b></span><span class="ft-explore-name"><b>FAFATRAINING</b><small>EXPLORATION</small></span></span>`}
function guideHTML(pose,title,text,extra=''){return `<aside class="guide-card"><div class="guide-visual"><img src="${ASSETS[pose]||ASSETS.welcome}" alt="FAFA, guide Explor’Action"></div><div class="guide-copy"><span class="guide-label">FAFA te guide</span><h3>${title}</h3><p>${text}</p>${extra}</div></aside>`}
function scenarioDetails(text,label='À propos de cette aventure'){return text?`<details class="scenario-details"><summary>${escapeHtml(label)}</summary><p>${escapeHtml(text)}</p></details>`:''}
function formatMs(ms){const sec=Math.max(0,Math.floor(ms/1000)),h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;return h?`${h}h ${String(m).padStart(2,'0')}m`:`${m}m ${String(s).padStart(2,'0')}s`}
function pct(m,p){return Math.min(100,Math.round((p.done.length/Math.max(1,m.steps.length))*100))}
function missionMaxScore(m){const r=scoreRules();return m.steps.length*r.success+r.final}
function prog(m){
  if(!state.progress[m.id])state.progress[m.id]={done:[],score:0,hints:0,errors:0,tokens:[],hintStages:{},elapsedMs:0,runningSince:null,paused:true,reached:[],skipped:[],finalDone:false,started:false};
  const p=state.progress[m.id];
  p.done||=[];p.tokens||=[];p.hintStages||={};p.reached||=[];p.skipped||=[];p.manualArrival||=[];p.elapsedMs||=0;p.paused??=true;p.finalDone??=false;
  return p;
}
function liveElapsed(p){return (p.elapsedMs||0)+(p.runningSince?Math.max(0,Date.now()-p.runningSince):0)}
function startClock(p){if(!p.finalDone&&!p.runningSince){p.runningSince=Date.now();p.paused=false;p.started=true;save()}}
function pauseClock(p){if(p.runningSince){p.elapsedMs=(p.elapsedMs||0)+Math.max(0,Date.now()-p.runningSince);p.runningSince=null}p.paused=true;save()}
function resumeClock(p){startClock(p)}
function bearing(a,b,c,d){const p1=a*Math.PI/180,p2=c*Math.PI/180,dl=(d-b)*Math.PI/180;let y=Math.sin(dl)*Math.cos(p2),x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);return (Math.atan2(y,x)*180/Math.PI+360)%360}
function cardinal(deg){return ['N','NE','E','SE','S','SO','O','NO'][Math.round(deg/45)%8]}
function scoreRules(){return {success:100,hint:20,hint2:35,error:10,skip:65,final:250}}
function recalculateScore(p){const r=scoreRules(),cost=Object.values(p.hintStages||{}).reduce((n,v)=>n+(Number(v)>=1?r.hint:0)+(Number(v)>=2?r.hint2:0),0);p.score=Math.max(0,p.done.length*r.success+(p.finalDone?r.final:0)-cost-(p.errors||0)*r.error-p.skipped.length*r.skip);}
function factText(s){return s.fact||''}
function discoveryCategory(s){
  const t=`${s?.name||''} ${s?.fact||''}`.toLowerCase();
  if(/retirada|mémorial|memoire|mémoire|guerre|exil|frontière/.test(t))return {key:'memoire',icon:'🕯️',label:'Mémoire'};
  if(/église|abbaye|abbatiale|cloître|roman|chapelle|château|fort|tour|dolmen|monument|obélisque|phare|patrimoine|architecture|linteau|maçonnerie/.test(t))return {key:'patrimoine',icon:'🏛️',label:'Patrimoine'};
  if(/maillol|fauve|derain|matisse|\bart\b|artiste|peinture|sculpture|galerie|musée/.test(t))return {key:'art',icon:'🎨',label:'Art & culture'};
  if(/vigne|mer|littoral|réserve|nature|massif|albères|faune|flore|plage|rivage|cap|panorama/.test(t))return {key:'nature',icon:'🌿',label:'Nature & paysage'};
  if(/siècle|année|construit|fondation|consacré|histor|ancien|époque/.test(t))return {key:'histoire',icon:'⌛',label:'Histoire'};
  return {key:'territoire',icon:'🧭',label:'Territoire'};
}
function discoveryAudienceLabel(cat){
  if(state.settings.public==='enfant')return 'À RETENIR';
  if(state.settings.public==='ado')return 'INFO EXPRESS';
  return cat.key==='nature'?'REPÈRE NATURE':'REPÈRE CULTUREL';
}
function discoveryTimeMarker(s){
  const f=s?.fact||'';
  const century=f.match(/\b(?:XI{0,3}|IV|V?I{0,3}|IX|X|XXI?)e siècle\b/i);
  if(century)return century[0];
  const year=f.match(/\b(?:8\d{2}|9\d{2}|1\d{3}|20\d{2})\b/);
  return year?year[0]:'';
}
function discoveryCardBody(s,i,compact=false){
  const cat=discoveryCategory(s),marker=discoveryTimeMarker(s),label=discoveryAudienceLabel(cat);
  return `<article class="discovery-learning-card discovery-${cat.key} ${compact?'compact':''}"><div class="discovery-card-head"><span class="discovery-kind">${cat.icon} ${cat.label}</span><span class="discovery-number">CARTE ${i+1}</span></div><h4>${escapeHtml(s.name)}</h4><div class="discovery-fact"><small>${label}</small><p>${escapeHtml(factText(s))}</p></div>${marker?`<div class="discovery-marker"><span>📌 Repère</span><b>${escapeHtml(marker)}</b></div>`:''}</article>`;
}
function routeLevelClass(level){return `route-${norm(level)||'unknown'}`}
function applyAccessibility(){const a=state.settings.a11y;document.body.classList.toggle('a11y-large',!!a.largeText);document.body.classList.toggle('a11y-contrast',!!a.highContrast);document.body.classList.toggle('a11y-reduce',!!a.reduceMotion)}
function stopCompass(){compassSession++;if(geoWatch!==null){window.OutdoorGPS?.clear(geoWatch);geoWatch=null}window.removeEventListener('deviceorientationabsolute',onOrientation);window.removeEventListener('deviceorientation',onOrientation);clearInterval(compassExpiry);compassExpiry=null;heading=null;headingTime=0;currentBearing=null;compassFix=null;compassTarget=null;compassScreen=null;}
function stopLive(){stopCompass();photoObjectUrls.forEach(u=>URL.revokeObjectURL(u));photoObjectUrls=[]}


// Signed access codes (ECDSA P-256). The private key is never present in the GitHub package.
function b64uToBytes(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
function bytesToText(b){return new TextDecoder().decode(b)}
function accessReasonMessage(reason){
  const map={
    format:'Ce code n\'a pas le format Explor’Action attendu.',
    payload:'Le contenu du code est illisible.',
    protocol:'Ce code utilise un ancien protocole non compatible.',
    key:'Ce code a été créé avec une autre clé de sécurité.',
    expired:'Ce code a expiré. Demande un nouvel accès à l’organisateur.',
    future:'La date de création du code semble incorrecte. Vérifie l’heure de l’appareil.',
    nonce:'Ce code est incomplet.',
    scope:'Ce code ne correspond plus à une aventure disponible.',
    signature:'La signature du code est invalide.',
    crypto:'La vérification sécurisée est indisponible dans ce navigateur.'
  };
  return map[reason]||'Accès invalide. Demande un nouveau QR à l’organisateur.';
}
async function verifyCodeDetailed(code){
  try{
    if(!globalThis.crypto?.subtle)return {ok:false,reason:'crypto'};
    if(typeof code!=='string'||code.length>8192)return {ok:false,reason:'format'};const p=code.trim().split('.');
    if(p.length!==3||p[0]!=='FAFA5')return {ok:false,reason:'format'};
    const payloadBytes=b64uToBytes(p[1]);
    let payload;try{payload=JSON.parse(bytesToText(payloadBytes))}catch{return {ok:false,reason:'payload'}}
    if(!payload||typeof payload!=='object'||!['player','admin'].includes(payload.role))return {ok:false,reason:'payload'};const expiresAt=Number(payload.expiresAt||0),issuedAt=Number(payload.issuedAt||0);if(!Number.isFinite(expiresAt)||!Number.isFinite(issuedAt)||expiresAt<=issuedAt)return {ok:false,reason:'payload'};
    const protocolOk=payload.protocol===ACCESS_PROTOCOL || (!payload.protocol&&LEGACY_ACCESS_VERSIONS.has(String(payload.version||'')));
    if(!protocolOk)return {ok:false,reason:'protocol'};
    if(payload.keyId!==ACTIVE_KEY_ID)return {ok:false,reason:'key'};
    if(!expiresAt||Date.now()>=expiresAt)return {ok:false,reason:'expired'};
    if(!issuedAt||issuedAt>Date.now()+300000)return {ok:false,reason:'future'};
    if(!payload.nonce||String(payload.nonce).length<12)return {ok:false,reason:'nonce'};
    const role=payload.role==='admin'?'admin':'player';
    if(role==='admin'&&payload.scope!=='admin')return {ok:false,reason:'scope'};
    if(role==='player'&&payload.scope!=='all'&&!MISSIONS.some(m=>m.id===payload.scope&&missionPublished(m))&&!(String(payload.scope||'').startsWith('territory:')&&TERRITORIES.some(t=>t.id===String(payload.scope).slice(10)&&t.status==='ready')))return {ok:false,reason:'scope'};
    const key=await crypto.subtle.importKey('jwk',PUBLIC_KEY_JWK,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    const ok=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,b64uToBytes(p[2]),payloadBytes);
    if(!ok)return {ok:false,reason:'signature'};
    return {ok:true,value:{exp:expiresAt,scope:payload.scope||(role==='admin'?'admin':'all'),role,keyId:payload.keyId,protocol:payload.protocol||'legacy',generatorVersion:payload.generatorVersion||payload.version||'legacy'}};
  }catch{return {ok:false,reason:'payload'}}
}
function playerAccessValid(){return !!(verifiedPlayer&&state.access===verifiedPlayer&&Date.now()<verifiedPlayer.exp)}
function adminAccessValid(){return !!(verifiedAdmin&&state.adminAccess===verifiedAdmin&&Date.now()<verifiedAdmin.exp)}
function accessValid(){return (state.organizerTest&&adminAccessValid())||playerAccessValid()}
function missionPublished(m){const t=TERRITORIES.find(v=>v.id===m.territoryId);return !!(t&&t.status==='ready'&&m.developmentStatus!=='hidden-until-field-validation'&&m.validationTier!=='recognition-only')}
function scopeAllowsMission(m){const s=state.access?.scope;return s==='all'||s===m.id||s===`territory:${m.territoryId}`}
function allowed(m){return (state.organizerTest&&adminAccessValid())||(missionPublished(m)&&playerAccessValid()&&scopeAllowsMission(m))}

// IndexedDB photos + reconnaissance. Les anciennes bases V5.x sont supprimées explicitement par purgeOldVersionData().
function photoDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('ExplorActionV54Media',2);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains('photos'))db.createObjectStore('photos',{keyPath:'id'});if(!db.objectStoreNames.contains('recoPhotos'))db.createObjectStore('recoPhotos',{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function photoPut(mid,i,blob){const db=await photoDB();return new Promise((resolve,reject)=>{const tx=db.transaction('photos','readwrite');tx.objectStore('photos').put({id:`${mid}:${i}`,mission:mid,step:i,blob,updated:Date.now()});tx.oncomplete=()=>{db.close();resolve()};tx.onabort=tx.onerror=()=>{db.close();reject(tx.error)}})}
async function photoList(mid){const db=await photoDB();return new Promise((resolve,reject)=>{const r=db.transaction('photos').objectStore('photos').getAll();r.onsuccess=()=>{db.close();resolve(r.result.filter(x=>x.mission===mid&&x.blob instanceof Blob).sort((a,b)=>a.step-b.step))};r.onerror=()=>{db.close();reject(r.error)}})}
async function recoPhotoPut(stepId,blob){const db=await photoDB();return new Promise((resolve,reject)=>{const tx=db.transaction('recoPhotos','readwrite');tx.objectStore('recoPhotos').put({id:stepId,blob,updated:Date.now()});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
async function photoClear(){try{const db=await photoDB();await new Promise((resolve,reject)=>{const tx=db.transaction(['photos','recoPhotos'],'readwrite');tx.objectStore('photos').clear();tx.objectStore('recoPhotos').clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}catch{}}
async function savePhoto(mid,i,file){
  if(!file)return;if(state.organizerTest)return toast('Les photos souvenirs ne sont pas conservées en mode test.');
  const status=$('#photoStatus');const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const c=document.createElement('canvas'),max=1280,scale=Math.min(1,max/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(async blob=>{try{if(!blob)throw new Error('Image non convertible');await photoPut(mid,i,blob);if(status?.isConnected)status.innerHTML='<span class="good">Photo enregistrée dans IndexedDB ✓</span>'}catch{toast('Impossible d’enregistrer la photo')}URL.revokeObjectURL(url)},'image/jpeg',.72)};
  img.onerror=()=>{URL.revokeObjectURL(url);toast('Image illisible ou format non pris en charge.')};img.src=url;
}

function accessTargetFromText(value){
  const text=String(value||'').trim();
  if(!text)return {};
  if(text.startsWith('FAFA5.'))return {access:text};
  try{
    const u=new URL(text,location.href);
    const h=new URLSearchParams(u.hash.slice(1));return {access:u.searchParams.get('access')||h.get('access'),mission:u.searchParams.get('mission')||h.get('mission'),territory:u.searchParams.get('territory')||h.get('territory')};
  }catch{return {}}
}
async function activatePlayerAccess(code,target={}){
  const gate=$('#accessCode');const check=await verifyCodeDetailed(code),v=check.ok?check.value:null;
  if(gate&&!gate.isConnected)return {ok:false,message:'Vérification annulée.'};
  if(!v||v.role==='admin')return {ok:false,message:v?.role==='admin'?'Ce code est réservé à l’espace organisateur.':accessReasonMessage(check.reason)};
  if(state.organizerTest)setOrganizerTest(false);closeQrScanner();state.access=verifiedPlayer={...v,code:String(code).trim()};save();window.ExplorDeepLink?.clean?.();haptic([30,50,30]);
  if(target.mission){const m=MISSIONS.find(x=>x.id===target.mission);if(m&&allowed(m)){renderAdventureDetail(m.id);return {ok:true}}}
  if(target.territory){const t=TERRITORIES.find(x=>x.id===target.territory);if(t&&t.status==='ready'&&MISSIONS.some(m=>m.territoryId===t.id&&allowed(m))){renderTerritoryHub(t.id);return {ok:true}}}
  renderHome();return {ok:true};
}
let qrStream=null,qrFrame=null,qrPending=false,qrEpoch=0;
function closeQrScanner(){qrEpoch++;qrPending=false;if(qrFrame)cancelAnimationFrame(qrFrame);qrFrame=null;if(qrStream){qrStream.getTracks().forEach(t=>t.stop());qrStream=null}$('#qrScanner')?.remove()}
async function openQrScanner(){
  if(qrPending||$('#qrScanner'))return;const epoch=++qrEpoch;qrPending=true;
  if(!navigator.mediaDevices?.getUserMedia||!('BarcodeDetector' in window)){
    app.insertAdjacentHTML('beforeend',`<div class="modal" id="qrScanner" role="dialog" aria-modal="true"><section class="card qr-help"><button class="modal-close" id="closeQr" aria-label="Fermer">×</button><div class="eyebrow">ACCÈS PAR QR</div><h2>Scanne le QR avec l’appareil photo</h2><p>Sur cet appareil, le lecteur QR intégré à Explor’Action n’est pas disponible. Ouvre l’appareil photo du téléphone, vise le QR puis touche le lien qui apparaît.</p><p class="small">Tu peux aussi coller directement le lien reçu ou entrer le code d’accès affiché sur cette page.</p></section></div>`);$('#closeQr').onclick=closeQrScanner;qrPending=false;return;
  }
  try{
    const detector=new BarcodeDetector({formats:['qr_code']});
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(epoch!==qrEpoch||!$('#scanQr')){stream.getTracks().forEach(t=>t.stop());return;}qrStream=stream;qrPending=false;
    app.insertAdjacentHTML('beforeend',`<div class="modal" id="qrScanner" role="dialog" aria-modal="true"><section class="card qr-scanner-card"><button class="modal-close" id="closeQr" aria-label="Fermer">×</button><div class="eyebrow">FAFATRAINING EXPLORATION</div><h2>Place le QR dans le cadre</h2><div class="qr-camera"><video id="qrVideo" playsinline muted></video><span class="qr-frame" aria-hidden="true"></span></div><p id="qrReadStatus" class="small" role="status">Recherche du QR…</p></section></div>`);
    $('#closeQr').onclick=closeQrScanner;const video=$('#qrVideo');video.srcObject=qrStream;await video.play();
    const scan=async()=>{if(epoch!==qrEpoch||!$('#qrScanner'))return;try{const codes=await detector.detect(video);if(epoch!==qrEpoch||!$('#qrScanner'))return;if(codes?.length){const target=accessTargetFromText(codes[0].rawValue||'');if(target.access){$('#qrReadStatus').textContent='QR reconnu • vérification…';closeQrScanner();const r=await activatePlayerAccess(target.access,target);if(!r.ok)toast(r.message);return}}}catch{}qrFrame=requestAnimationFrame(scan)};scan();
  }catch(e){closeQrScanner();toast('Caméra indisponible. Utilise le lien ou le code de secours.');}
}
function renderAccess(){
  closeQrScanner();stopLive();clearInterval(timer);applyAccessibility();
  const dl=window.ExplorDeepLink?.read?.()||{};
  app.innerHTML=`<main class="shell access-player exploration-access"><header class="simple-brand">${logoHTML(false,'access-logo')}</header><section class="card hero exploration-gate ux-access-gate"><div><div class="eyebrow">ACCÈS À L’AVENTURE</div><h1 class="title">Prêt à explorer ?</h1><p class="access-promise">Scanne le QR reçu de l’organisateur : l’accès s’ouvre automatiquement. Aucun compte, aucun mot de passe.</p><div id="deepStatus" class="deep-status ${dl.access?'':'hidden'}" role="status">Lien Explor’Action détecté • vérification sécurisée…</div><div class="access-actions"><button class="btn big-cta qr-primary" id="scanQr">Scanner le QR d’accès</button><section class="access-method" aria-labelledby="accessLinkTitle"><div class="access-method-title" id="accessLinkTitle">🔗 Ouvrir un lien reçu</div><label for="accessLink">Colle le lien Explor’Action</label><input id="accessLink" class="input" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://…"><button class="btn secondary full-btn" id="openLink">Ouvrir l’aventure</button></section><section class="access-method access-backup" aria-labelledby="accessCodeTitle"><div class="access-method-title" id="accessCodeTitle">⌨️ Entrer un code d’accès</div><p class="small">Colle ici le code commençant par FAFA5.</p><label for="accessCode">Code d’accès</label><textarea id="accessCode" class="input code-input" rows="4" autocomplete="one-time-code" autocapitalize="off" spellcheck="false" placeholder="FAFA5.…">${escapeHtml(dl.access||'')}</textarea><button class="btn secondary full-btn" id="enter">Valider le code</button></section></div><div class="access-trust"><span>✓ Accès vérifié localement</span><span>✓ Aucun compte joueur</span><span>✓ Progression sur cet appareil</span></div><button class="text-link admin-entry" id="admin">Accès organisateur</button></div><div class="access-landscape" aria-hidden="true"><span class="landscape-compass">⌖</span><span class="landscape-route route-a"></span><span class="landscape-route route-b"></span><span class="landscape-pin pin-a">●</span><span class="landscape-pin pin-b">●</span><strong>EXPLORE<br>LE TERRAIN</strong><small>territoire • patrimoine • orientation</small></div></section></main>`;
  let pending=false;const run=async(target,button)=>{if(pending)return;const status=$('#deepStatus');if(!target.access){status.classList.remove('hidden');status.textContent='Lien ou code non reconnu. Vérifie le contenu copié.';return;}pending=true;status.classList.remove('hidden');status.textContent='Vérification du code…';if(button){button.disabled=true;button.textContent='Vérification…'}const r=await activatePlayerAccess(target.access,target);if(button){button.disabled=false;button.textContent=button.id==='enter'?'Valider le code':'Ouvrir l’aventure'}pending=false;if(!r.ok){if(status.isConnected)status.textContent=r.message;toast(r.message)}};
  $('#scanQr').onclick=openQrScanner;$('#openLink').onclick=()=>run(accessTargetFromText($('#accessLink').value),$('#openLink'));$('#enter').onclick=()=>run(accessTargetFromText($('#accessCode').value),$('#enter'));$('#admin').onclick=renderAdminLogin;if(dl.access)run(dl,null);
}
function renderAdminLogin(){
  closeQrScanner();stopLive();clearInterval(timer);applyAccessibility();
  app.innerHTML=`<main class="shell access-player"><header class="simple-brand">${logoHTML(false,'access-logo')}<span>FAFATRAINING</span></header><section class="card hero access-immersive admin-access-card"><div><div class="eyebrow">ESPACE ORGANISATEUR</div><h1 class="title">Accès organisateur</h1><p class="subtitle">Entre un code organisateur signé avec le générateur privé hors ligne. La clé privée de signature n’est jamais publiée dans l’application.</p><label for="adminCode">Code organisateur</label><textarea id="adminCode" class="input code-input" rows="4" autocomplete="one-time-code" placeholder="FAFA5.…"></textarea><button class="btn big-cta" id="openAdmin">Ouvrir l’administration</button><button class="text-link" id="backPlayer">← Retour à l’accès joueur</button></div><img class="access-avatar" src="${ASSETS.guard}" alt="FAFA, guide organisateur Explor’Action"></section></main>`;
  $('#backPlayer').onclick=()=>accessValid()?renderHome():renderAccess();
  $('#openAdmin').onclick=async()=>{const b=$('#openAdmin'),code=$('#adminCode').value.trim();if(!code)return toast('Entre un code organisateur');b.disabled=true;b.textContent='Vérification…';const check=await verifyCodeDetailed(code),v=check.ok?check.value:null;b.disabled=false;b.textContent='Ouvrir l’administration';if(!v||v.role!=='admin')return toast(v?.role!=='admin'&&v?'Ce code est réservé au joueur.':accessReasonMessage(check.reason));if(!b.isConnected)return;state.adminAccess=verifiedAdmin={...v,code};save();haptic([30,50,30]);renderAdmin()};
}
function renderAdmin(){
  stopLive();clearInterval(timer);applyAccessibility();
  if(!adminAccessValid())return renderAccess();
  const remain=Math.max(0,state.adminAccess.exp-Date.now());
  const adminTime=remain>86400000?`${Math.ceil(remain/86400000)} j`:`${Math.max(1,Math.ceil(remain/3600000))} h`;
  app.innerHTML=`<main class="shell"><button class="btn secondary back" id="back">← Retour</button><div class="top">${logoHTML(true,'brand')}<div><div class="eyebrow">Administration locale</div><h1 class="title">Explor’Action V${VERSION}</h1></div></div>${guideHTML('guard','Pilotage terrain','L’administration est ouverte uniquement avec un code organisateur signé par la clé privée hors ligne. Aucun secret administrateur n’est intégré au site public.')}<div class="grid" style="margin-top:16px"><section class="card"><h2>🧪 Mode Test organisateur</h2><p>Déverrouille toutes les missions et permet de tester les étapes sans validation GPS. Les résultats produits dans ce mode restent non officiels.</p><button class="btn ${state.organizerTest?'danger':'secondary'}" id="testMode">${state.organizerTest?'Désactiver le mode Test':'Activer le mode Test'}</button></section><section class="card"><h2>🔐 Contrôle des accès</h2><p class="small">Codes ECDSA P-256. Le site public contient uniquement la clé publique de vérification. Comme toute application statique hors ligne, les données nécessaires au jeu restent présentes sur l’appareil.</p><div class="warning">Session organisateur signée valide encore environ <b>${adminTime}</b>. La clé privée reste exclusivement dans le générateur et le Studio privés.</div></section></div><h2 class="section-title">Contrôle terrain</h2><div class="grid"><section class="card"><h3>Solutions</h3><button class="btn gold" id="solutions">Réponses & finales</button></section><section class="card"><h3>Données & sources</h3><button class="btn secondary" id="audit">Audit des étapes</button></section><section class="card"><h3>Reconnaissance terrain</h3><button class="btn secondary" id="recognition">Mode Reconnaissance</button></section><section class="card"><h3>Recherche territoires</h3><button class="btn secondary" id="research">Références des 11 territoires</button></section><section class="card"><h3>Réinitialiser cet appareil</h3><button class="btn danger" id="reset">Effacer progression + photos</button></section></div></main>`;
  $('#back').onclick=()=>accessValid()?renderHome():renderAccess();
  $('#testMode').onclick=()=>{setOrganizerTest(!state.organizerTest);renderAdmin()};
  $('#solutions').onclick=renderSolutions;$('#audit').onclick=renderDataAudit;$('#research').onclick=renderAllTerritoryResearch;$('#recognition').onclick=renderRecognitionHome;
  $('#reset').onclick=async()=>{if(confirm('Effacer progression, accès, profil équipe, autorisation organisateur et photos de cet appareil ?')){playerSnapshot=null;state=defaultState();save();await photoClear();renderAccess()}};
}
function territoryVisual(v,compact=false){const words=(v.themeWords||[]).slice(0,3);return `<div class="territory-vista territory-vista-${escapeHtml(v.id)} ${compact?'compact':''}" aria-hidden="true"><span class="vista-icon">${escapeHtml(v.icon||'🧭')}</span><span class="vista-compass">⌖</span><span class="vista-route"></span>${words.map((w,i)=>`<i class="vista-word word-${i+1}">${escapeHtml(w)}</i>`).join('')}</div>`}
function publicRouteRows(r={}){const rows=[['Distance',r.playerDistance||r.distanceLabel],['Dénivelé',r.playerAscent],['Durée de marche',r.playerWalk||r.walkTime],['Durée avec jeu',r.gameTime],['Terrain',r.playerTerrain||r.surface],['Accessibilité',r.accessibility]].filter(([,v])=>v);return rows.map(([k,v])=>`<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
function utilityTop(){return `<header class="topbar compact-top">${logoHTML()}<button class="icon-btn" id="utility" title="Menu" aria-label="Ouvrir le menu">☰</button></header>`}
function bindUtility(){const u=$('#utility');if(u)u.onclick=renderUtilityMenu;updateExpiry();clearInterval(timer);timer=setInterval(updateExpiry,1000)}

function renderHome(){
  stopLive();clearInterval(timer);applyAccessibility();if(!accessValid())return renderAccess();
  const published=MISSIONS.filter(m=>missionPublished(m)&&allowed(m)),bp={done:published.filter(m=>prog(m).finalDone).length,total:published.length};
  const resume=(state.lastMission&&published.find(m=>m.id===state.lastMission&&prog(m).started&&!prog(m).finalDone))||published.find(m=>prog(m).started&&!prog(m).finalDone);
  app.innerHTML=`<main class="shell home-clean">${state.organizerTest?'<div class="test-banner">🧪 MODE TEST ORGANISATEUR — scores non officiels</div>':''}${utilityTop()}<section class="card hero clean-home-hero exploration-home ux-home"><div class="home-copy"><div class="eyebrow">FAFATRAINING EXPLORATION</div><h1>Explor’Action</h1><p class="home-mantra">Explore. Observe. Résous. Découvre.</p><p class="subtitle">Choisis un territoire. Explor’Action te propose ensuite les aventures disponibles, leur durée et leur niveau de terrain.</p>${resume?`<div class="resume-home-card"><small>AVENTURE EN COURS</small><b>${escapeHtml(resume.title)}</b><span>${pct(resume,prog(resume))}% accompli</span><button class="btn big-cta" id="resumeHome">▶ Reprendre</button></div>`:''}<button class="btn ${resume?'secondary':'big-cta'} home-territory-cta" id="startHome">🧭 Choisir un territoire</button><div class="home-secondary"><button class="text-link" id="scores">Mes aventures & scores</button>${bp.done?`<span class="home-progress">${bp.done}/${bp.total} aventures accomplies</span>`:''}</div></div><div class="home-landscape" aria-hidden="true"><span>⌖</span><b>PYRÉNÉES<br>MÉDITERRANÉE</b><i></i></div></section></main>`;
  $('#startHome').onclick=renderTerritories;$('#scores').onclick=renderScores;if($('#resumeHome'))$('#resumeHome').onclick=()=>renderPreflight(resume.id);bindUtility();
}
function renderScores(){
  stopLive();clearInterval(timer);applyAccessibility();if(!accessValid())return renderAccess();
  const missions=MISSIONS.filter(m=>missionPublished(m)&&allowed(m));
  const rows=missions.map(m=>{const p=prog(m),t=TERRITORIES.find(x=>x.id===m.territoryId);return `<button class="mission-player-card" data-score-mid="${m.id}"><small>${escapeHtml(t?.name||m.territoryId)}</small><h3>${escapeHtml(m.title)}</h3><p>${p.finalDone?'✅ Terminée':p.started?`▶️ En cours • ${pct(m,p)}%`:'Pas encore commencée'}</p><div class="player-metrics"><span><b>🏆</b>${p.score} pts</span><span><b>⏱</b>${formatMs(liveElapsed(p))}</span></div></button>`}).join('');
  app.innerHTML=`<main class="shell">${utilityTop()}<button class="text-link back-link" id="back">← Accueil</button><section class="screen-intro slim-intro"><div><div class="eyebrow">MES AVENTURES</div><h1>Progression & scores</h1><p class="subtitle">Tout reste enregistré sur cet appareil.</p></div></section><div class="mission-grid player-mission-grid">${rows}</div></main>`;
  $('#back').onclick=renderHome;$$('[data-score-mid]').forEach(b=>b.onclick=()=>renderAdventureDetail(b.dataset.scoreMid));bindUtility();
}

function renderUtilityMenu(){
  stopLive();clearInterval(timer);applyAccessibility();
  app.innerHTML=`<main class="shell"><header class="topbar">${logoHTML()}<button class="btn secondary" id="back">← Retour</button></header><section class="card"><div class="eyebrow">RÉGLAGES</div><h1>Mon Explor’Action</h1><div class="utility-grid"><button class="utility-card" id="audio"><b>${state.settings.sound?'🔊 Audio activé':'🔇 Audio coupé'}</b><small>Lecture vocale et sons du jeu</small></button><button class="utility-card" id="guide"><b>❓ Guide FAFA</b><small>Comprendre le fonctionnement</small></button><button class="utility-card" id="installApp"><b>📲 Installer</b><small>Ajouter l’application à l’appareil</small></button><button class="utility-card" id="scores"><b>🏆 Mes scores</b><small>Résultats enregistrés localement</small></button><button class="utility-card" id="mapAll"><b>🗺️ Carte des territoires</b><small>Vue générale sans spoiler</small></button></div><details class="settings-details"><summary>♿ Accessibilité & confort</summary><div class="a11y-grid"><label><input type="checkbox" id="largeText" ${state.settings.a11y.largeText?'checked':''}> Texte agrandi</label><label><input type="checkbox" id="highContrast" ${state.settings.a11y.highContrast?'checked':''}> Contraste renforcé</label><label><input type="checkbox" id="reduceMotion" ${state.settings.a11y.reduceMotion?'checked':''}> Réduire les animations</label><label><input type="checkbox" id="autoSpeak" ${state.settings.a11y.autoSpeak?'checked':''}> Lecture automatique des découvertes</label></div></details><button class="text-link admin-entry" id="adminTop">Administration organisateur</button></section></main>`;
  $('#back').onclick=renderHome;$('#audio').onclick=()=>{state.settings.sound=!state.settings.sound;save();renderUtilityMenu()};$('#guide').onclick=renderGuide;$('#installApp').onclick=installApplication;$('#scores').onclick=renderScores;$('#mapAll').onclick=renderTerritoryMap;$('#adminTop').onclick=renderAdminLogin;
  ['largeText','highContrast','reduceMotion','autoSpeak'].forEach(id=>$('#'+id).onchange=()=>{state.settings.a11y[id]=$('#'+id).checked;save();applyAccessibility()});
}

function renderTerritories(){
  stopLive();clearInterval(timer);if(!accessValid())return renderAccess();
  const territorySummary=v=>{const n=MISSIONS.filter(m=>m.territoryId===v.id&&missionPublished(m)&&allowed(m)).length,words=(v.themeWords||[]).slice(0,3).join(' • ');return {n,words}};
  const ready=TERRITORIES.filter(v=>v.status==='ready'&&(state.organizerTest||territorySummary(v).n>0));
  const dev=state.organizerTest?TERRITORIES.filter(v=>v.status!=='ready'&&MISSIONS.some(m=>m.territoryId===v.id)):[];
  const countLabel=`${ready.length} TERRITOIRE${ready.length>1?'S':''} DISPONIBLE${ready.length>1?'S':''}`;
  app.innerHTML=`<main class="shell">${utilityTop()}<button class="text-link back-link back-link-top" id="back">← Accueil</button><section class="screen-intro slim-intro exploration-intro"><div><div class="eyebrow">${countLabel}</div><h1>Choisis un territoire</h1><p class="subtitle">Le lieu d’abord. Tu choisiras ensuite la durée, le niveau et le type d’aventure.</p></div></section><div class="territory-grid featured-territories exploration-territories">${ready.map(v=>{const x=territorySummary(v);return `<button class="territory-player-card ready featured-territory territory-card-${escapeHtml(v.id)}" data-village="${escapeHtml(v.id)}">${territoryVisual(v,true)}<div class="territory-card-copy"><small>${escapeHtml(v.kicker||'')}</small><h2>${escapeHtml(v.name)}</h2><p><b>${x.n} aventure${x.n>1?'s':''}</b>${x.words?` • ${escapeHtml(x.words)}`:''}</p><span class="territory-card-cta">Explorer →</span></div></button>`}).join('')}</div>${dev.length?`<details class="coming-territories" open><summary>🧪 Territoires en développement — organisateur</summary><div class="territory-grid soon-territory-grid">${dev.map(v=>{const n=MISSIONS.filter(m=>m.territoryId===v.id).length;return `<button class="territory-player-card soon compact-soon testable" data-village="${escapeHtml(v.id)}"><span class="territory-icon">${escapeHtml(v.icon||'🧭')}</span><div><small>${escapeHtml(v.kicker||'')}</small><h2>${escapeHtml(v.name)}</h2><b>🧪 Tester ${n} aventure${n>1?'s':''}</b></div></button>`}).join('')}</div></details>`:''}</main>`;
  $('#back').onclick=renderHome;$$('[data-village]').forEach(b=>b.onclick=()=>{const id=b.dataset.village,v=TERRITORIES.find(x=>x.id===id),hasM=MISSIONS.some(m=>m.territoryId===id);if(v?.status==='ready'||(state.organizerTest&&hasM))renderTerritoryHub(id);else renderTerritoryResearch(id)});bindUtility();
}
function missionCard(m){const p=prog(m),r=m.route,progress=pct(m,p),distance=r.playerDistance||r.distanceLabel||'À mesurer',ascent=r.playerAscent||'À contrôler',duration=r.gameTime||r.playerWalk||r.walkTime||'À estimer';return `<button class="mission-player-card ${routeLevelClass(r.level)}" data-mid="${escapeHtml(m.id)}"><div class="mission-card-top"><span class="mission-icon">${escapeHtml(m.icon||'🧭')}</span><b class="difficulty-chip ${routeLevelClass(r.level)}">${escapeHtml(r.levelLabel||'')}</b></div>${m.expedition?'<span class="expedition-badge">EXPÉDITION</span>':''}${m.flatRoute?'<span class="flat-badge">FAIBLE DÉNIVELÉ</span>':''}<h3>${escapeHtml(m.title)}</h3><div class="mission-key-metrics"><span><b>${escapeHtml(distance)}</b><small>distance</small></span><span><b>${escapeHtml(ascent)}</b><small>dénivelé</small></span><span><b>${escapeHtml(duration)}</b><small>avec jeu</small></span></div><p class="mission-teaser">${escapeHtml(m.teaser||m.story||'')}</p><div class="card-bottom"><span>${progress?`${progress}% accompli`:'À découvrir'}</span><b>Découvrir →</b></div></button>`}

function renderPlayerSetup(mid){
  stopLive();clearInterval(timer);const m=MISSIONS.find(x=>x.id===mid);if(!m)return renderTerritories();if(!allowed(m))return renderTerritoryHub(m.territoryId);
  app.innerHTML=`<main class="shell">${utilityTop()}<button class="text-link back-link" id="back">← ${escapeHtml(m.title)}</button><section class="screen-intro"><div><div class="eyebrow">ÉQUIPE & STYLE D’EXPLORATION</div><h1>Qui part à l’aventure ?</h1><p class="subtitle">Le style d’énigmes adapte la formulation et les aides. Il ne change jamais la difficulté physique du parcours.</p></div></section><div class="setting-grid"><section class="card"><h2>Style d’énigmes</h2><div class="toggle big-toggle"><button data-public="enfant">👨‍👩‍👧 Enfant / Famille</button><button data-public="ado">🧑 Ado</button><button data-public="adulte">🧑‍🦱 Adulte</button></div><p class="small" id="publicHelp"></p></section><section class="card team-card"><h2>Équipe</h2><label for="teamName">Nom de l’équipe</label><input class="input" id="teamName" value="${escapeHtml(state.team.name)}" placeholder="Ex. Les Albères"><label for="teamPlayers">Nombre de joueurs</label><input class="input" id="teamPlayers" type="number" min="1" max="30" value="${state.team.players}"><label for="teamNames">Prénoms (facultatif)</label><input class="input" id="teamNames" value="${escapeHtml(state.team.names)}" placeholder="Fafa, Julie, …"></section></div><details class="card settings-details"><summary>♿ Accessibilité & confort</summary><div class="a11y-grid"><label><input type="checkbox" id="largeText" ${state.settings.a11y.largeText?'checked':''}> Texte agrandi</label><label><input type="checkbox" id="highContrast" ${state.settings.a11y.highContrast?'checked':''}> Contraste renforcé</label><label><input type="checkbox" id="reduceMotion" ${state.settings.a11y.reduceMotion?'checked':''}> Réduire les animations</label><label><input type="checkbox" id="autoSpeak" ${state.settings.a11y.autoSpeak?'checked':''}> Lecture automatique des découvertes</label></div></details><div class="setup-next"><button class="btn big-cta" id="continue">Continuer vers le briefing</button></div></main>`;
  $('#back').onclick=()=>renderAdventureDetail(mid);$$('[data-public]').forEach(b=>b.onclick=()=>{state.settings.public=b.dataset.public;save();refreshSettings()});$('#continue').onclick=()=>{state.team.name=$('#teamName').value.trim();state.team.players=Math.max(1,Math.min(30,Math.trunc(+$('#teamPlayers').value||1)));state.team.names=$('#teamNames').value.trim();save();renderPreflight(mid)};['largeText','highContrast','reduceMotion','autoSpeak'].forEach(id=>$('#'+id).onchange=()=>{state.settings.a11y[id]=$('#'+id).checked;save();applyAccessibility()});refreshSettings();bindUtility();
}

function updateExpiry(){if(state.organizerTest){const el=$('#expiry');if(el)el.textContent='Mode test';return}if(!accessValid()){enforceExpiry();clearInterval(timer);if(!$('#accessCode'))renderAccess();return}const el=$('#expiry');if(el){const ms=state.access.exp-Date.now();el.textContent=`Accès : ${ms>86400000?Math.ceil(ms/86400000)+' j':Math.ceil(ms/3600000)+' h'}`}}

function renderTerritoryResearch(id){
  const v=TERRITORIES.find(x=>x.id===id);if(!v)return renderTerritories();stopLive();clearInterval(timer);
  app.innerHTML=`<main class="shell">${utilityTop()}<button class="text-link back-link" id="back">← Territoires</button><section class="card hero soon-hero"><div><span class="pill">🧪 EN DÉVELOPPEMENT</span><h1>${escapeHtml(v.icon||'🧭')} ${escapeHtml(v.name)}</h1><p class="subtitle">${escapeHtml(v.kicker||'')}</p><p>${escapeHtml(v.soonText||'Territoire non publié : reconnaissance et validation à terminer avant toute ouverture aux joueurs.')}</p><p class="soon-promise">Cet écran est réservé au contrôle organisateur tant que le territoire n’est pas publiable.</p></div><img class="hero-avatar" src="${ASSETS.think}" alt="FAFA"></section></main>`;
  $('#back').onclick=renderTerritories;bindUtility();
}
function renderAllTerritoryResearch(){if(!adminAccessValid())return renderAdminLogin();app.innerHTML=`<main class="shell"><button class="btn secondary back" id="back">← Admin</button><h1>Recherche des 11 territoires</h1><p class="subtitle">Catalogue documentaire uniquement. Aucun point GPS joueur n’est créé à partir de ces références sans reconnaissance terrain.</p>${TERRITORIES.map(v=>`<section class="card audit-card"><h2>${escapeHtml(v.icon||'🧭')} ${escapeHtml(v.name)}</h2>${v.research?.length?v.research.map(r=>`<p><b>${escapeHtml(r.name||'Référence')}</b> — ${escapeHtml(r.distanceKm??'?')} km • +${escapeHtml(r.ascentM??'?')} m • ${escapeHtml(r.time||'durée non renseignée')}<br><a href="${escapeHtml(safeHttpUrl(r.source))}" target="_blank" rel="noopener noreferrer">Source ↗</a></p>`).join(''):'<p class="small">Aucune référence documentaire intégrée à cette base.</p>'}</section>`).join('')}</main>`;$('#back').onclick=renderAdmin}
async function runPreflightChecks(){
  const off=$('#chkOffline'),gps=$('#chkGps'),bat=$('#chkBattery');
  if(off){off.textContent='⏳ Vérification du hors connexion…';try{const reg=await navigator.serviceWorker?.getRegistration();if(!reg)throw Error('Service worker absent');const cacheName='explor-action-v5-4-15-20261213-r1'+'::'+encodeURIComponent(new URL(reg.scope).href);if(!(await caches.has(cacheName)))throw Error('Cache absent');const cache=await caches.open(cacheName);const ready=!!navigator.serviceWorker?.controller&&(await Promise.all(['./','./index.html','./style.css?v=5.4.15','./app.js?v=5.4.15','./data.js?v=5.4.15','./js/gps-navigation.js?v=5.4.15','./js/offline-map.js?v=5.4.15','./js/deeplink.js?v=5.4.15','./js/a11y-runtime.js?v=5.4.15','./manifest.webmanifest?v=5.4.15','./icon-192.png','./icon-512.png','./assets/guide-guard.webp','./assets/guide-think.webp','./assets/guide-welcome.webp','./privacy.html','./terrain.html'].map(x=>cache.match(new URL(x,reg.scope).href)))).every(Boolean);off.textContent=ready?'✅ Fichiers essentiels disponibles hors connexion':'⚠️ Ouvre l’application en ligne avant le départ';}catch{off.textContent='⚠️ Hors connexion non confirmé';}}
  if(bat){try{const b=await navigator.getBattery?.();bat.textContent=b?`${b.level>.35?'✅':'⚠️'} Batterie ${Math.round(b.level*100)}%${b.charging?' • en charge':''}`:'ℹ️ Niveau de batterie non communiqué par cet appareil'}catch{bat.textContent='ℹ️ Niveau de batterie non communiqué par cet appareil'}}
  if(gps){if(!navigator.geolocation)gps.textContent='❌ GPS indisponible';else navigator.geolocation.getCurrentPosition(p=>gps.textContent=`${p.coords.accuracy<=80?'✅':'⚠️'} GPS prêt • précision ±${Math.round(p.coords.accuracy)} m`,e=>gps.textContent=e.code===1?'⚠️ Autorisation GPS refusée : vérifie les réglages du navigateur.':'⚠️ GPS indisponible : réessaie à découvert.',{enableHighAccuracy:true,timeout:10000,maximumAge:10000})}
}
function unlockTest(i){const p=prog(currentMission);if(!p.reached.includes(i))p.reached.push(i);save();renderTab('mission')}
function iconForType(t){return {cipher:'🔐',choice:'🔘',riddle:'🧩',sequence:'🔢',observation:'👀',logic:'🧠',multi:'🔗',numeric:'🔢',finalpiece:'🗝️',word:'🔤'}[t]||'🧩'}
function bindDiscovery(s,i){$('#speakFact').onclick=()=>speak(factText(s));if(state.settings.a11y.autoSpeak)speak(factText(s));if($('#photoInput'))$('#photoInput').onchange=e=>savePhoto(currentMission.id,i,e.target.files?.[0]);$('#continue').onclick=()=>{currentStep=Math.min(prog(currentMission).done.length,currentMission.steps.length-1);renderTab('mission');window.scrollTo(0,0)}}
async function checkGeoAndUnlock(s,i){
  const el=$('#navInfo'),mission=currentMission,button=$('#gpsCheck');if(!el||!button||button.disabled)return;button.disabled=true;stopCompass();if($('#compass'))$('#compass').textContent='Activer le guidage';if(!window.OutdoorGPS){el.textContent='Service GPS indisponible.';button.disabled=false;return}
  el.innerHTML='<b>Stabilisation GPS…</b><br><small>Reste quelques secondes à découvert.</small>';
  try{const fix=await OutdoorGPS.stableSample({count:7,timeout:12000,maxAccuracy:90});if(!el.isConnected||currentMission!==mission||currentStep!==i||!allowed(mission))return;const ev=OutdoorGPS.evaluateTarget(fix,{lat:s.lat,lng:s.lng},effectiveRadius(s));currentBearing=bearing(fix.lat,fix.lng,s.lat,s.lng);el.innerHTML=`<div class="gps-quality ${fix.quality}"><b>${escapeHtml(fix.qualityLabel)}</b> • ${ev.distance} m du repère<br><small>Précision médiane ±${Math.round(fix.accuracy)} m • stabilité ${Math.round(fix.spread)} m • rayon de confirmation ${ev.threshold} m</small><br><small>${escapeHtml(fix.message)}</small></div>`;if(ev.canUnlock&&s.gpsConfidence!=='field-verified'){el.innerHTML+='<p class="small">Tu es dans la zone indicative. Identifie maintenant le repère nommé et confirme-le visuellement : cette position n’est pas un point de validation certifié.</p>';toast('Zone indicative atteinte : confirme le repère à vue.');}else if(ev.canUnlock){const p=prog(currentMission);if(!p.reached.includes(i))p.reached.push(i);save();chime(true);haptic([40,40,40]);window.ExplorA11y?.announce?.('Zone confirmée. Épreuve déverrouillée.');toast('Zone confirmée ✓');renderTab('mission')}else if(ev.inside&&!ev.reliable){toast('Tu sembles proche, mais le GPS est trop imprécis. Réessaie à découvert.')}else toast(`Encore environ ${ev.distance} m`)}catch(e){el.textContent=e.message||'GPS indisponible';}finally{button.disabled=false;}
}
function hasGuidePoint(s){return Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&Math.abs(s.lat)<=90&&Math.abs(s.lng)<=180&&(s.locationMode==='gps'||(s.gpsConfidence==='navigation-zone'&&Number(s.radius)>0&&Number(s.radius)<=220));}
function compassDistance(m){return m>=1000?`${(m/1000).toLocaleString('fr-FR',{maximumFractionDigits:2})} km`:`${Math.round(m)} m`}
function paintCompass(){const el=compassScreen,g=compassFix,s=compassTarget;if(!el?.isConnected||!g||!s)return;const d=OutdoorGPS.distanceM(g,s),b=bearing(g.lat,g.lng,s.lat,s.lng);currentBearing=b;const stale=Date.now()-g.timestamp>15000,weak=stale||g.accuracy>45||g.accuracy<=0,near=d<=Math.max(g.accuracy,Number(effectiveRadius(s))||25),oriented=Number.isFinite(heading)&&Date.now()-headingTime<5000&&!weak&&!near;const arrow=el.querySelector('.nav-needle');if(arrow){arrow.hidden=weak||near;arrow.style.transform=`rotate(${oriented?(b-heading+360)%360:b}deg)`}el.querySelector('.nav-distance').textContent=stale?'—':weak?'≈ '+compassDistance(d):compassDistance(d);el.querySelector('.nav-status').textContent=stale?'Signal ancien : attends une nouvelle mesure.':weak?'Position imprécise : utilise les indications et attends à découvert.':near?'Tu approches de la zone. Arrête-toi et vérifie ta position.':oriented?'Direction par rapport au téléphone. Reste sur les chemins autorisés.':'Cap par rapport au nord : utilise la carte ou les repères.';el.querySelector('.nav-accuracy').textContent=stale?'Dernière position trop ancienne':`Précision estimée ±${Math.round(g.accuracy)} m • cap ${Math.round(b)%360}° ${cardinal(b)}`;el.querySelector('.nav-north').textContent=oriented?'HAUT DU TÉLÉPHONE':'NORD DE RÉFÉRENCE';el.querySelector('.nav-dial').classList.toggle('relative-heading',oriented);el.querySelector('.nav-status').textContent+=s.locationMode==='trail'?' Repère approximatif : confirme par observation.':'';}
async function startCompass(s){const el=$('#navInfo'),btn=$('#compass');if(!el||!btn)return;if(compassScreen===el){stopCompass();el.innerHTML='';btn.textContent='Activer le guidage';return;}if(!window.OutdoorGPS||!navigator.geolocation){el.textContent='GPS indisponible. Utilise la carte et les indications.';return;}if(!hasGuidePoint(s)){el.textContent='Aucun point GPS exploitable pour ce repère.';return;}stopCompass();const session=compassSession;btn.disabled=true;el.textContent='Recherche de ta position…';try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){const perm=await DeviceOrientationEvent.requestPermission();if(perm!=='granted')heading=null;}}catch{}if(session!==compassSession||!el.isConnected)return;btn.disabled=false;btn.textContent='Arrêter le guidage';compassScreen=el;compassTarget=s;el.innerHTML=`<div class="navigation-panel"><div class="nav-north">NORD DE RÉFÉRENCE</div><div class="nav-dial" aria-hidden="true"><span class="nav-n">N</span><span class="nav-e">E</span><span class="nav-s">S</span><span class="nav-w">O</span><svg class="nav-needle" hidden viewBox="0 0 100 100"><path d="M50 8 L72 76 L50 63 L28 76 Z" fill="currentColor"/></svg></div><strong class="nav-distance">—</strong><small>Distance à vol d’oiseau vers ${s.locationMode==='trail'?'le centre de la zone indicative':'le repère'}</small>${s.locationMode==='trail'?`<small>Zone documentaire, rayon indicatif ${Math.round(s.radius)} m ; arrivée non validée par GPS.</small>`:''}<p class="nav-status" role="status">Recherche GPS…</p><small class="nav-accuracy"></small></div>`;window.addEventListener('deviceorientationabsolute',onOrientation);window.addEventListener('deviceorientation',onOrientation);geoWatch=OutdoorGPS.watch(g=>{if(session!==compassSession||!el.isConnected)return;if(!Number.isFinite(g.timestamp)||g.timestamp>Date.now()+5000||!Number.isFinite(g.lat)||!Number.isFinite(g.lng)||!Number.isFinite(g.accuracy)||g.accuracy<=0||Math.abs(g.lat)>90||Math.abs(g.lng)>180)return;compassFix=g;paintCompass()},e=>{if(session===compassSession&&el.isConnected){compassFix=null;el.querySelector('.nav-needle').hidden=true;el.querySelector('.nav-distance').textContent='—';el.querySelector('.nav-status').textContent=e?.code===1?'Autorisation GPS refusée : utilise la carte et les indications.':'Signal GPS indisponible : utilise les repères du terrain.';el.querySelector('.nav-accuracy').textContent='';if(e?.code===1){stopCompass();btn.textContent='Réessayer le guidage';}}});compassExpiry=setInterval(paintCompass,3000);}
function onOrientation(e){if(!compassScreen?.isConnected)return;let h=null;if(Number.isFinite(e.webkitCompassHeading)&&e.webkitCompassHeading>=0&&(e.webkitCompassAccuracy==null||(e.webkitCompassAccuracy>=0&&e.webkitCompassAccuracy<=45)))h=e.webkitCompassHeading;else if((e.absolute===true||e.type==='deviceorientationabsolute')&&Number.isFinite(e.alpha))h=(360-e.alpha)%360;if(h===null)return;heading=(h+(screen.orientation?.angle||0)+360)%360;headingTime=Date.now();paintCompass();}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&compassScreen){const btn=$('#compass'),el=compassScreen;stopCompass();if(btn)btn.textContent='Relancer le guidage';if(el.isConnected)el.textContent='Guidage suspendu pendant la mise en veille.';}});


function visibleIndices(m,p){if(p.finalDone)return m.steps.map((_,i)=>i);const set=new Set(p.done);if(p.done.length<m.steps.length)set.add(p.done.length);return [...set].sort((a,b)=>a-b)}
function accessibleTerritoryIds(){return new Set(TERRITORIES.filter(t=>t.status==='ready'&&MISSIONS.some(m=>m.territoryId===t.id&&missionPublished(m)&&allowed(m))).map(t=>t.id))}
function renderTerritoryMap(){stopLive();const ids=accessibleTerritoryIds(),count=ids.size;app.innerHTML=`<main class="shell"><header class="topbar">${logoHTML()}<button class="btn secondary" id="back">← Retour</button></header><section class="card"><h1>🗺️ Territoires Explor’Action</h1><p class="subtitle">Carte locale des ${count} territoire${count>1?'s':''} inclus dans ton accès. Elle fonctionne sans réseau et n’affiche aucun spoiler d’étape.</p><div id="territoryMap" class="offline-map-shell"></div><p class="small">Fond volontairement simplifié : la carte hors connexion sert à s’orienter entre territoires, pas à remplacer une carte topographique officielle.</p></section></main>`;$('#back').onclick=renderUtilityMenu;setTimeout(initTerritoryLeaflet,0)}
async function initTerritoryLeaflet(){const el=$('#territoryMap');if(!el)return;const ids=accessibleTerritoryIds(),pts=[['argeles','Argelès-sur-Mer',42.546,3.023],['standre','Saint-André',42.552,2.972],['collioure','Collioure',42.526,3.083],['portvendres','Port-Vendres',42.518,3.106],['banyuls','Banyuls-sur-Mer',42.483,3.128]].filter(p=>ids.has(p[0])).map((p,i)=>({title:p[1],lat:p[2],lng:p[3],label:i+1,current:false,done:false}));OfflineMap.render(el,{points:pts,label:'Carte hors connexion des territoires inclus dans cet accès'});}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(/macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1)}
function isStandalone(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}
async function installApplication(){if(isStandalone())return toast('Explor’Action est déjà installée.');if(installPrompt){installPrompt.prompt();const r=await installPrompt.userChoice;installPrompt=null;return toast(r.outcome==='accepted'?'Installation lancée ✓':'Installation annulée');}if(isIOS()){app.insertAdjacentHTML('beforeend',`<div class="modal" id="installHelp" role="dialog" aria-modal="true"><section class="card"><h2>Installer sur iPhone / iPad</h2><ol><li>Ouvre Explor’Action dans <b>Safari</b>.</li><li>Touche <b>Partager</b>.</li><li>Choisis <b>Sur l’écran d’accueil</b> / <b>Ajouter à l’écran d’accueil</b>.</li><li>Confirme avec <b>Ajouter</b>.</li></ol><p class="small">Une fois ouverte depuis l’icône, l’application et sa carte terrain locale peuvent fonctionner hors connexion après le premier chargement complet.</p><button class="btn" id="closeInstall">Compris</button></section></div>`);$('#closeInstall').onclick=()=>$('#installHelp').remove();return;}toast('Utilise le menu du navigateur puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».')}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
window.addEventListener('pagehide',()=>{for(const p of Object.values(state.progress))if(p.runningSince){p.elapsedMs=liveElapsed(p);p.runningSince=null;p.paused=true;}save()});
window.addEventListener('pageshow',e=>{if(e.persisted&&currentMission&&$('#view'))renderMission()});
window.addEventListener('online',()=>toast('Connexion retrouvée'));window.addEventListener('offline',()=>toast('Mode hors connexion'));
if('serviceWorker' in navigator)window.addEventListener('load',async()=>{try{const hadController=!!navigator.serviceWorker.controller;const reg=await navigator.serviceWorker.register('./sw.js');const notify=()=>toast('Mise à jour prête. Ferme puis rouvre l’application après avoir terminé ton exploration.');if(hadController&&reg.waiting)notify();reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)notify()})});reg.update().catch(()=>{});let reloading=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading||!navigator.serviceWorker.controller)return;reloading=true;if(hadController)toast('Mise à jour prête. Ferme puis rouvre l’application après avoir terminé ton exploration.')})}catch{}});


/* =============================================================
   V5.4 QUALITY — couche joueur consolidée
   - navigation plus légère
   - difficulté physique séparée des énigmes
   - défis réellement variés (choix, multi, ordre, texte/nombre)
   - repères de randonnée sans faux géofencing
   - carte schématique sans faux tracé de sentier
   - sources déplacées dans le Journal pour préserver l'immersion
   - épilogues par territoire
   ============================================================= */

effectiveRadius = function(s){ return Math.max(15, Math.round(Number(s.radius)||40)); };

function stepView(s){
  const variant=s?.audience?.[state.settings.public]||{};
  return {...s,...variant, answers:variant.answers||s.answers||[], choices:variant.choices||s.choices||[], interaction:variant.interaction||s.interaction||s.type||'text', hint:variant.hint||s.hint||''};
}
refreshSettings = function(){
  $$('[data-public]').forEach(b=>{const active=b.dataset.public===state.settings.public;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
  $$('[data-filter]').forEach(b=>{const active=b.dataset.filter===state.settings.routeFilter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
  const ph=$('#publicHelp'); if(ph) ph.textContent={
    enfant:'Énigmes plus guidées et indices progressifs. Le niveau physique du parcours ne change pas.',
    ado:'Équilibre entre observation, logique et autonomie. Le niveau physique du parcours ne change pas.',
    adulte:'Formulation plus autonome et moins d’indices immédiats. Le niveau physique du parcours ne change pas.'
  }[state.settings.public];
};

territoryMissionProgress = function(territoryId){
  const published=MISSIONS.filter(m=>m.territoryId===territoryId&&missionPublished(m));
  const fullAccess=state.organizerTest||state.access?.scope==='all'||state.access?.scope===`territory:${territoryId}`;
  const visible=state.organizerTest?published:published.filter(m=>allowed(m));
  const done=visible.filter(m=>prog(m).finalDone).length;
  return {done,total:visible.length,complete:visible.length>0&&done===visible.length,fullAccess,finaleReady:fullAccess&&published.length>0&&published.every(m=>prog(m).finalDone)};
};

renderTerritoryHub = function(territoryId='banyuls'){
  stopLive();clearInterval(timer);
  const v=TERRITORIES.find(x=>x.id===territoryId);if(!v)return renderTerritories();
  if(v.status!=='ready'&&!state.organizerTest)return renderTerritoryResearch(territoryId);
  const tp=territoryMissionProgress(territoryId),available=MISSIONS.filter(m=>m.territoryId===territoryId&&allowed(m)&&(missionPublished(m)||state.organizerTest));if(!state.organizerTest&&!available.length)return renderTerritories();const filtered=available.filter(m=>state.settings.routeFilter==='all'||norm(m.route.level)===state.settings.routeFilter),hasFinale=!!v.finale&&tp.finaleReady;
  app.innerHTML=`<main class="shell">${state.organizerTest&&v.status!=='ready'?'<div class="test-banner">🧪 TERRITOIRE EN DÉVELOPPEMENT — non publiable avant reconnaissance terrain</div>':''}${utilityTop()}<button class="text-link back-link" id="back">← Territoires</button>
  <section class="card hero territory-story exploration-territory-hero territory-${escapeHtml(v.id)}"><div><div class="eyebrow">${available.length} AVENTURE${available.length>1?'S':''} • ${escapeHtml(v.name.toUpperCase())}</div><h1>${escapeHtml(v.universeTitle||v.name)}</h1><p class="territory-lead">${escapeHtml(v.story||v.promise||'')}</p>${scenarioDetails(v.storyNote,'À propos de ce territoire')}${tp.done?`<div class="territory-progress"><b>${tp.done}/${tp.total}</b><span>${tp.complete?(tp.fullAccess?'Toutes les aventures sont accomplies.':'Toutes les aventures de ton accès sont accomplies.'):'aventures déjà accomplies'}</span></div>`:''}${hasFinale?`<button class="btn territory-finale-btn" id="territoryFinale">${state.territoryFinales?.[territoryId]?'🏆 Revoir l’épilogue':'✨ Ouvrir l’épilogue du territoire'}</button>`:''}</div>${territoryVisual(v)}</section>
  <section class="section-block compact-section"><div class="section-head"><div><div class="eyebrow">AVENTURES • ${escapeHtml(v.name.toUpperCase())}</div><h2>Choisis ta façon d’explorer</h2></div></div><div class="route-filter clean-filter"><button data-filter="all">Toutes</button><button data-filter="facile">🟢 Facile</button><button data-filter="intermediaire">🔵 Intermédiaire</button><button data-filter="difficile">⚫ Difficile</button></div><div class="mission-grid player-mission-grid">${filtered.map(m=>missionCard(m)).join('')||'<div class="card">Aucune aventure disponible avec ce filtre.</div>'}</div></section></main>`;
  $('#back').onclick=renderTerritories;
  if($('#territoryFinale'))$('#territoryFinale').onclick=()=>renderTerritoryFinale(territoryId);
  $$('[data-filter]').forEach(b=>b.onclick=()=>{state.settings.routeFilter=b.dataset.filter;save();renderTerritoryHub(territoryId)});
  $$('[data-mid]').forEach(b=>b.onclick=()=>renderAdventureDetail(b.dataset.mid));refreshSettings();bindUtility();
};

renderAdventureDetail = function(mid){
  stopLive();clearInterval(timer);const m=MISSIONS.find(x=>x.id===mid);if(!m)return renderTerritories();const v=TERRITORIES.find(x=>x.id===m.territoryId);if(!allowed(m))return renderTerritoryHub(m.territoryId);const r=m.route,p=prog(m),publicLabel=state.settings.public==='enfant'?'Enfant / Famille':state.settings.public==='adulte'?'Adulte':'Ado';
  app.innerHTML=`<main class="shell">${utilityTop()}<button class="text-link back-link" id="back">← ${escapeHtml(v?.name||'Territoire')}</button><section class="card hero adventure-detail exploration-adventure-detail ux-adventure-detail"><div><div class="eyebrow">${escapeHtml(v?.name||'Explor’Action')}</div><div class="mission-kickers"><span class="pill">${escapeHtml(m.icon||'🧭')} ${escapeHtml(m.tag||'')}</span><b class="difficulty-chip ${routeLevelClass(r.level)}">${escapeHtml(r.levelLabel||'')}</b></div><h1>${escapeHtml(m.title)}</h1><p class="adventure-teaser">${escapeHtml(m.teaser||'')}</p><div class="mission-key-metrics detail-metrics"><span><b>${escapeHtml(r.playerDistance||r.distanceLabel||'À contrôler')}</b><small>distance</small></span><span><b>${escapeHtml(r.playerAscent||'À contrôler')}</b><small>dénivelé</small></span><span><b>${escapeHtml(r.gameTime||'À estimer')}</b><small>avec jeu</small></span></div><button class="btn big-cta" id="choose">${p.finalDone?'Voir le résultat':'Préparer le départ'}</button><button class="text-link adventure-settings-link" id="customize">⚙ ${state.team.players} joueur${state.team.players>1?'s':''} • ${escapeHtml(publicLabel)} • modifier</button></div><div class="adventure-territory-art">${territoryVisual(v)}</div></section><section class="detail-grid compact-details"><article class="card"><h2>Ta mission</h2><div class="objective-box"><b>${escapeHtml(m.objective||'')}</b></div><p class="small">Le briefing complet s’ouvrira juste avant le départ.</p>${scenarioDetails(m.scenarioDisclaimer,'Fiction et réalité du parcours')}</article><article class="card"><h2>Le parcours en bref</h2><dl class="terrain-dl">${publicRouteRows(r)}</dl><p class="small terrain-context">${escapeHtml(r.playerNote||'')}</p></article></section>${state.settings.public==='enfant'&&r.level==='difficile'?'<section class="card child-route-warning"><b>⚠️ Parcours physique exigeant</b><p>Le mode Enfant adapte les énigmes, pas le terrain. Un adulte responsable doit vérifier que cette randonnée convient au groupe.</p></section>':''}${p.started?`<section class="card resume-strip"><div><b>Aventure déjà commencée</b><span>${p.done.length}/${m.steps.length} étapes</span></div><button class="btn secondary" id="resumeDirect">Reprendre</button></section>`:''}</main>`;
  $('#back').onclick=()=>renderTerritoryHub(m.territoryId);$('#choose').onclick=()=>{if(p.finalDone){currentMission=m;currentStep=m.steps.length-1;renderMission()}else renderPreflight(mid)};$('#customize').onclick=()=>renderPlayerSetup(mid);if($('#resumeDirect'))$('#resumeDirect').onclick=()=>renderPreflight(mid);bindUtility();
};

renderPreflight = async function(mid){
  stopLive();clearInterval(timer);const m=MISSIONS.find(x=>x.id===mid);if(!m)return renderTerritories();if(!allowed(m))return renderTerritoryHub(m.territoryId);currentMission=m;const p=prog(m),r=m.route,v=TERRITORIES.find(x=>x.id===m.territoryId),hasTrail=m.steps.some(s=>s.locationMode==='trail');
  app.innerHTML=`<main class="shell">${state.organizerTest?'<div class="test-banner">🧪 MODE TEST ORGANISATEUR</div>':''}<header class="topbar exploration-topbar">${logoHTML()}<button class="btn secondary" id="back">← Aventure</button></header><section class="card exploration-briefing ux-briefing"><div class="briefing-copy"><div class="eyebrow">BRIEFING • ${escapeHtml(v?.name||'Explor’Action')}</div><h1>${escapeHtml(m.title)}</h1><div class="briefing-guide"><img src="${ASSETS.welcome}" alt="FAFA, ton guide"><div><small>LE BRIEFING DE FAFA</small><p class="briefing-story">${escapeHtml(m.briefing||'')}</p></div></div><div class="objective-box"><small>TA MISSION</small><b>${escapeHtml(m.objective||'')}</b></div>${scenarioDetails(m.scenarioDisclaimer,'Fiction et réalité du parcours')}</div><div class="briefing-territory-art">${territoryVisual(v)}</div></section><section class="card departure-card"><div class="departure-main"><div><div class="eyebrow">AVANT DE PARTIR</div><h2>${p.started?'Tout est prêt pour reprendre':'3 vérifications rapides'}</h2><div class="mission-key-metrics departure-metrics"><span><b>${escapeHtml(r.playerDistance||r.distanceLabel||'À contrôler')}</b><small>distance</small></span><span><b>${escapeHtml(r.playerAscent||'À contrôler')}</b><small>dénivelé</small></span><span><b>${escapeHtml(r.gameTime||'À estimer')}</b><small>avec jeu</small></span></div></div><div class="checklist quick-checklist"><div id="chkGps">⏳ GPS</div><div id="chkOffline">⏳ Hors connexion</div><div id="chkBattery">⏳ Batterie</div></div></div><div class="departure-actions"><button class="btn secondary" id="runChecks">↻ Revérifier</button><button class="btn big-cta" id="goMission">${p.finalDone?'Voir le résultat':p.started?'▶ Reprendre':'🧭 Commencer'}</button></div>${m.fieldValidation!=='certified'?`<div class="warning terrain-verification"><b>Reconnaissance terrain non certifiée</b><p>Cette aventure reste en phase de vérification. Pour une sortie réelle, fais reconnaître le parcours et les accès par l’organisateur avant le départ. Les coordonnées documentaires ne garantissent pas la praticabilité.</p></div>`:''}<p class="small team-summary">${escapeHtml(state.team.name||'Équipe sans nom')} • ${state.team.players} joueur${state.team.players>1?'s':''} • ${state.settings.public==='enfant'?'Enfant / Famille':state.settings.public==='adulte'?'Adulte':'Ado'}</p></section><details class="card departure-details" ${m.expedition?'open':''}><summary>Terrain, sécurité et préparation${m.expedition?' • Expédition':''}</summary><div class="departure-detail-grid"><div><h3>Terrain</h3><p>🥾 ${escapeHtml(r.playerTerrain||r.surface||'')}</p><p>♿ ${escapeHtml(r.accessibility||'')}</p>${hasTrail?'<p class="trail-note">🟨 Sur les portions de randonnée, le balisage et les indications officielles passent avant l’écran.</p>':''}</div><div><h3>Sécurité</h3><p>${escapeHtml(missionSafety(m))}</p><a class="btn danger" href="${FIRE_RISK_URL}" target="_blank" rel="noopener">🔥 Risque incendie du jour ↗</a></div></div>${m.expedition?`<div class="warning expedition-essentials"><b>Expédition :</b> eau suffisante, nourriture, chaussures adaptées, protection solaire, vêtements adaptés, téléphone chargé, batterie externe et contenu hors connexion.</div>`:''}</details><section class="safety-strip"><b>Le terrain passe avant le jeu.</b><span>Si un passage est fermé, dévié ou dangereux, arrête-toi et utilise Aide/SOS.</span></section>${state.organizerTest?`<details class="card admin-debug"><summary>🧪 Données de validation organisateur</summary><p><b>Statut métriques :</b> ${escapeHtml(r.metricsStatus||'')}</p><p>${escapeHtml(r.note||'')}</p><p>${m.steps.length} étapes à auditer dans Administration → Données & sources.</p></details>`:''}</main>`;
  $('#back').onclick=()=>renderAdventureDetail(mid);$('#runChecks').onclick=runPreflightChecks;$('#goMission').onclick=()=>{if(!allowed(m))return renderAccess();if(!state.organizerTest&&!p.started&&m.fieldValidation!=='certified'&&!confirm('Le parcours doit avoir été reconnu par l’organisateur. Confirme seulement si les accès, la sécurité et le cheminement ont été vérifiés. Sinon, reviens à l’aventure.'))return;if(!p.started){p.elapsedMs=0;p.done=[];p.reached=[];p.skipped=[];p.manualArrival=[];p.tokens=[];p.hintStages={};p.score=0;p.hints=0;p.errors=0;p.finalDone=false;currentStep=0}else currentStep=Math.min(p.done.length,m.steps.length-1);state.lastMission=m.id;startClock(p);save();renderMission()};runPreflightChecks();
};

renderMission = function(tab='mission'){
  stopLive();clearInterval(timer);const m=currentMission;if(!m)return renderHome();const p=prog(m);if(!allowed(m))return renderHome();const territory=TERRITORIES.find(t=>t.id===m.territoryId);
  if(p.paused&&!p.finalDone){app.innerHTML=`<main class="shell"><header class="topbar">${logoHTML()}<button class="btn secondary" id="quit">← Accueil</button></header><section class="card pause-screen ux-pause"><div><span class="pill">EXPLORATION EN PAUSE</span><h1>${escapeHtml(m.title)}</h1><p>Ta progression est enregistrée.</p><div class="pause-metrics"><span><b>${p.done.length}/${m.steps.length}</b><small>étapes</small></span><span><b>${formatMs(liveElapsed(p))}</b><small>temps</small></span></div><button class="btn big-cta" id="resume">▶ Reprendre l’exploration</button></div></section></main>`;$('#quit').onclick=renderHome;$('#resume').onclick=()=>{resumeClock(p);renderMission()};return}
  app.innerHTML=`<main class="shell mission-shell">${state.organizerTest?'<div class="test-banner compact">🧪 TEST</div>':''}<header class="mission-head explorer-mission-head"><div class="mission-head-copy"><small>${escapeHtml(territory?.name||'Explor’Action')}</small><b class="mission-title-mini">${escapeHtml(m.title)}</b><div class="mission-progress"><i style="width:${pct(m,p)}%"></i></div><span class="mission-mini-status">Étape ${Math.min(p.done.length+1,m.steps.length)} sur ${m.steps.length} • ${pct(m,p)}%</span></div><button class="icon-btn" id="pause" aria-label="Mettre en pause">⏸</button><button class="icon-btn" id="home" aria-label="Accueil">⌂</button></header><nav class="mission-nav thumb-nav" aria-label="Navigation de l’aventure"><button data-tab="mission"><span>🎯</span><b>Mission</b></button><button data-tab="map"><span>🗺</span><b>Carte</b></button><button data-tab="bag"><span>📖</span><b>Journal</b></button><button data-tab="help"><span>🆘</span><b>Aide</b></button></nav><section id="view"></section></main>`;
  $('#pause').onclick=()=>{pauseClock(p);renderMission()};$('#home').onclick=()=>{pauseClock(p);renderHome()};$$('[data-tab]').forEach(b=>b.onclick=()=>renderTab(b.dataset.tab));renderTab(tab);
};

function routeGateHTML(s,reached,rules){
  if(reached)return '';
  const trail=s.locationMode==='trail', instruction=escapeHtml(s.routeInstruction||'Suis les voies publiques et la signalisation locale.'), fallback=`<p class="small">Respecte les accès et la signalisation sur place. Ne te fie pas à une direction indicative pour traverser un obstacle.</p>`;
  if(trail)return `<div class="gps-gate trail-gate"><h3>${escapeHtml(s.name)}</h3><p>${instruction}</p>${hasGuidePoint(s)?'<p class="small">Guidage vers une zone indicative, puis confirmation par observation. Reste sur les voies autorisées.</p><button class="btn big-cta" id="compass">Activer le guidage indicatif</button><div id="navInfo" class="nav-info"></div><button class="btn secondary" id="navMap">Carte</button>':'<p class="small">Repère à confirmer par observation : aucun point GPS suffisamment précis pour te guider.</p><button class="btn secondary" id="navMap">Carte et repères</button>'}${fallback}<button class="btn" id="trailReached">J’ai trouvé ce repère</button><button class="sos-link" id="sos">Passage fermé ou inaccessible ?</button></div>`;
  return `<div class="gps-gate"><h3>${escapeHtml(s.name)}</h3><p>${instruction}</p><p class="small">La direction est indicative : reste sur les chemins autorisés.</p><button class="btn big-cta" id="compass">Activer le guidage</button><div id="navInfo" class="nav-info"></div><div class="row"><button class="btn secondary" id="gpsCheck">${s.gpsConfidence==='field-verified'?'Vérifier mon arrivée':'Vérifier ma proximité'}</button><button class="btn secondary" id="navMap">Carte</button></div>${fallback}<button class="text-link" id="manualArrival">Confirmer le repère à vue</button><button class="sos-link" id="sos">Lieu fermé ou inaccessible ?</button></div>`;
}

renderTab = function(tab){
  const m=currentMission;if(!m||!allowed(m))return renderAccess();const p=prog(m),v=$('#view');if(!v)return;stopLive();const progress=$('.mission-progress i'),status=$('.mission-mini-status');if(progress)progress.style.width=`${pct(m,p)}%`;if(status)status.textContent=`Étape ${Math.min(p.done.length+1,m.steps.length)} sur ${m.steps.length} • ${pct(m,p)}%`;$$('[data-tab]').forEach(b=>{const active=b.dataset.tab===tab;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  if(tab==='mission'){
    if(p.finalDone)return showPremiumResult(v,m,p);
    if(p.done.length>=m.steps.length)return renderFinal(v,m,p);
    currentStep=Math.min(currentStep,p.done.length,m.steps.length-1);
    const raw=m.steps[currentStep];if(p.done.includes(currentStep)){v.innerHTML=`<section class="card"><span class="pill">Étape ${currentStep+1}/${m.steps.length} • terminée</span><h2>${escapeHtml(raw.name)}</h2>${discoveryCardBody(raw,currentStep)}<button class="btn" id="nextUnfinished">Continuer l’aventure</button></section>`;$('#nextUnfinished').onclick=()=>{currentStep=p.done.length;renderTab('mission')};return;}const s=stepView(raw),reached=state.organizerTest||p.reached.includes(currentStep)||p.skipped.includes(currentStep)||p.done.includes(currentStep),rules=scoreRules();
    const guidance=raw.locationMode==='trail'?'Suis le balisage et les indications de l’itinéraire officiel.':'Suis la carte ou la boussole sans quitter les cheminements sûrs.';
    v.innerHTML=`<section class="card step-card"><div class="step-top"><div><span class="pill">Étape ${currentStep+1}/${m.steps.length}</span><h2>${p.done.includes(currentStep)?escapeHtml(raw.name):(reached?'Défi sur place':'Prochaine découverte')}</h2><p class="small">${p.done.includes(currentStep)?'Lieu découvert.':reached?'Résous le défi à partir du lieu et des informations disponibles.':guidance}</p></div></div>${routeGateHTML(raw,reached,rules)}<div id="challengeZone">${reached?challengeHTML(raw,p,rules):'<div class="locked-challenge">🔒 L’énigme apparaît lorsque le repère est confirmé.</div>'}</div></section>`;
    if($('#gpsCheck'))$('#gpsCheck').onclick=()=>state.organizerTest?unlockTest(currentStep):checkGeoAndUnlock(raw,currentStep);
    if($('#compass'))$('#compass').onclick=()=>startCompass(raw);if($('#navMap'))$('#navMap').onclick=()=>renderTab('map');
    if($('#trailReached'))$('#trailReached').onclick=()=>{if(!allowed(m))return renderAccess();if(!p.reached.includes(currentStep))p.reached.push(currentStep);save();renderTab('mission')};
    if($('#manualArrival'))$('#manualArrival').onclick=()=>{if(!allowed(m))return renderAccess();if(confirm('As-tu réellement identifié le repère depuis un endroit sûr ? La confirmation sera manuelle, sans pénalité. Si tu ne peux pas le voir, ne te mets pas en danger.')){if(!p.manualArrival.includes(currentStep))p.manualArrival.push(currentStep);if(!p.reached.includes(currentStep))p.reached.push(currentStep);save();renderTab('mission')}};
    if($('#sos'))$('#sos').onclick=()=>{if(!allowed(m))return renderAccess();if(confirm(`Débloquer cette étape en mode SOS ? Pénalité -${rules.skip} points et assistance enregistrée.`)){if(!p.skipped.includes(currentStep))p.skipped.push(currentStep);if(!p.reached.includes(currentStep))p.reached.push(currentStep);recalculateScore(p);save();renderTab('mission')}};
    if(reached)bindChallenge(raw,p,rules);
  }else if(tab==='map')renderMapTab(v,m,p);else if(tab==='bag')renderBag(v,m,p);else renderHelp(v,m,p);
};

challengeHTML = function(raw,p,rules){
  const s=stepView(raw),kind=s.interaction||'text',stage=Number(p.hintStages?.[currentStep]||0);
  let input='';
  if(kind==='multi') input=`<div class="choice-grid multi-grid">${(s.choices||[]).map(c=>`<button class="btn secondary multi-choice" aria-pressed="false" data-v="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}</div>`;
  else if(kind==='sequence') input=`<div class="sequence-answer" id="sequenceAnswer"><span>Construis l’ordre ici…</span></div><div class="choice-grid sequence-bank">${(s.choices||[]).map(c=>`<button class="btn secondary sequence-choice" data-v="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}</div><button class="text-link" id="resetSequence">↺ Recommencer l’ordre</button>`;
  else if(kind==='choice') input=`<div class="choice-grid">${(s.choices||[]).map(c=>`<button class="btn secondary choice" aria-pressed="false" data-v="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}</div>`;
  else input=`<input class="input" id="answer" aria-label="Ta réponse" ${kind==='numeric'?'inputmode="numeric"':''} placeholder="Ta réponse…" autocomplete="off">`;
  const h1=stage>=1?guideHTML('think','Indice 1',escapeHtml(s.hint||raw.hint||'Observe le lieu sous un autre angle.')):'';
  const h2=stage>=2?guideHTML('think','Indice 2',escapeHtml(s.hint2||raw.hint2||'Relis le lieu ou le repère avant de répondre.')):'';
  const hintButton=stage===0?`<button class="btn secondary" id="hint">Indice 1 (-${rules.hint})</button>`:stage===1?`<button class="btn secondary" id="hint">Indice 2 (-${rules.hint2})</button>`:`<button class="btn secondary" disabled>Indices utilisés</button>`;
  return `<div class="challenge-block"><div class="challenge-type">${iconForType(kind==='text'?raw.type||kind:kind)} ${labelForType(kind==='text'?raw.type||kind:kind)}</div><h3>Épreuve</h3><p class="challenge">${escapeHtml(s.q||'')}</p>${input}<div class="row challenge-actions"><button class="btn" id="validate">Valider (+${rules.success})</button>${hintButton}</div><p id="feedback" class="feedback" aria-live="polite"></p><div id="hintbox">${h1}${h2}</div><div id="discovery"></div></div>`;
};
labelForType = function(t){return {cipher:'Code',choice:'Choix',riddle:'Énigme',sequence:'Remettre dans l’ordre',observation:'Observation',logic:'Logique',multi:'Sélection multiple',numeric:'Calcul',text:'Réponse terrain',finalpiece:'Fragment final',word:'Jeu de mots'}[t]||'Défi'};

bindChallenge = function(raw,p,rules){
  const s=stepView(raw),kind=s.interaction||'text';let selected='',multi=new Set(),sequence=[];
  $$('.choice').forEach(b=>b.onclick=()=>{selected=b.dataset.v;$$('.choice').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.choice').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
  $$('.multi-choice').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(multi.has(v))multi.delete(v);else multi.add(v);b.classList.toggle('active',multi.has(v));b.setAttribute('aria-pressed',multi.has(v)?'true':'false')});
  function drawSequence(){const box=$('#sequenceAnswer');if(!box)return;box.innerHTML=sequence.length?sequence.map((x,i)=>`<span>${i+1}. ${escapeHtml(x)}</span>`).join(''):'<span>Construis l’ordre ici…</span>';$$('.sequence-choice').forEach(b=>b.disabled=sequence.includes(b.dataset.v));}
  $$('.sequence-choice').forEach(b=>b.onclick=()=>{sequence.push(b.dataset.v);drawSequence()}); if($('#resetSequence'))$('#resetSequence').onclick=()=>{sequence=[];drawSequence()};
  if($('#hint'))$('#hint').onclick=()=>{
    p.hintStages||={};const stage=Number(p.hintStages[currentStep]||0);if(stage>=2)return;
    const answer=$('#answer')?.value||'',chosen=selected,multiValues=[...multi],sequenceValues=[...sequence];
    p.hints++;p.hintStages[currentStep]=stage+1;recalculateScore(p);save();haptic(20);renderTab('mission');
    if($('#answer'))$('#answer').value=answer;
    $$('.choice').find(b=>b.dataset.v===chosen)?.click();
    $$('.multi-choice').filter(b=>multiValues.includes(b.dataset.v)).forEach(b=>b.click());
    for(const value of sequenceValues)$$('.sequence-choice').find(b=>b.dataset.v===value)?.click();
    $('#hint')?.focus({preventScroll:true});
  };
  $('#validate').onclick=()=>{
    if(p.done.includes(currentStep)||!allowed(currentMission))return;
    let ok=false,display='';
    if(kind==='multi'){
      const expected=(s.multiAnswers||raw.multiAnswers||[]).map(norm).sort(),got=[...multi].map(norm).sort();ok=expected.length===got.length&&expected.every((x,i)=>x===got[i]);display=[...multi].join(' + ');
    }else if(kind==='sequence'){
      const expected=s.sequence||raw.sequence||[];ok=expected.length===sequence.length&&expected.every((x,i)=>norm(x)===norm(sequence[i]));display=sequence.join(' > ');
    }else if(kind==='choice'){display=selected;ok=(s.answers||[]).some(x=>norm(x)===norm(display));}
    else {display=$('#answer')?.value||'';ok=(s.answers||[]).some(x=>norm(x)===norm(display));}
    if(!display.trim()||(kind==='sequence'&&sequence.length!==(s.sequence||raw.sequence||[]).length)||(kind==='multi'&&multi.size<(s.multiAnswers||raw.multiAnswers||[]).length)){const fb=$('#feedback');fb.className='feedback';fb.textContent='Complète ta réponse avant de valider.';return;}
    if(ok){
      const before=unlockedClueCards(currentMission,p).length;
      if(!p.done.includes(currentStep)){p.done.push(currentStep);recalculateScore(p);save()}
      const bar=$('.mission-progress i'),caption=$('.mission-mini-status');if(bar)bar.style.width=`${pct(currentMission,p)}%`;if(caption)caption.textContent=`${p.done.length}/${currentMission.steps.length} étapes • ${pct(currentMission,p)}%`;const after=unlockedClueCards(currentMission,p).length,newCard=after>before?currentMission.clueCards?.[after-1]:null;
      chime(true);haptic([40,60,80]);$('#feedback').className='feedback good';$('#feedback').textContent=newCard?'Réussi ! Une nouvelle carte-indice est débloquée.':'Réussi ! Le chapitre avance.';$('#validate').disabled=true;if($('#hint'))$('#hint').disabled=true;$('#discovery').innerHTML=discoveryHTML(raw,currentStep,newCard);bindDiscovery(raw,currentStep);
    }else {p.errors++;recalculateScore(p);save();chime(false);haptic([80,40,80]);$('#feedback').className='feedback bad';$('#feedback').textContent=`Pas encore. -${rules.error} pts. Observe de nouveau le lieu.`;}
  };
};
discoveryHTML = function(s,i,newCard=null){
  const beat=currentMission?.storyBeats?.[i],title=typeof beat==='object'?beat.title:`Chapitre ${i+1}`,text=typeof beat==='object'?beat.text:beat;
  return `<div class="discovery">${text?`<div class="story-beat"><small>CHAPITRE ${i+1}</small><h4>${escapeHtml(title||`Chapitre ${i+1}`)}</h4><p>${escapeHtml(text)}</p></div>`:''}${newCard?`<div class="new-clue"><small>NOUVELLE CARTE-INDICE</small><h4>${escapeHtml(newCard.title)}</h4><p>${escapeHtml(playerClueText(currentMission,newCard))}</p></div>`:''}<div class="discovery-unlock"><span aria-hidden="true">✦</span><div><small>DÉCOUVERTE DÉBLOQUÉE</small><b>Une nouvelle carte rejoint ton Carnet</b></div></div>${discoveryCardBody(s,i)}<div class="discovery-actions"><button class="speak-btn discovery-listen" id="speakFact" aria-label="Écouter la découverte">🔊 Écouter</button><span>✓ Sauvegardée dans le Carnet</span></div>${s.photoBonus?`<div class="photo-bonus"><b>📸 Souvenir facultatif</b><p class="small">La photo reste sur cet appareil.</p><input id="photoInput" type="file" accept="image/*" capture="environment"><div id="photoStatus"></div></div>`:''}<div class="row"><button class="btn" id="continue">Continuer l’exploration →</button></div><p class="small source-moved">La source documentaire reste disponible dans ton Carnet d’exploration.</p></div>`;
};
renderMapTab = function(v,m,p){
  const vis=visibleIndices(m,p),gpsVis=vis.filter(i=>hasGuidePoint(m.steps[i])),hasTrail=vis.some(i=>m.steps[i].locationMode==='trail');
  v.innerHTML=`<section class="card"><div class="section-head"><div><h2>Carte de l’aventure</h2><p class="small">Hors connexion • seulement ce que tu as déjà découvert et le prochain repère.</p></div><span class="pill">${pct(m,p)}%</span></div>${gpsVis.length?'<div id="offlineMissionMap" class="offline-map-shell"></div>':'<div class="schematic-note">🥾 Cette portion repose sur des repères terrain : suis le balisage et les indications de Mission.</div>'}${hasTrail?'<details class="map-note"><summary>À savoir sur le sentier</summary><p class="small">Les zones indicatives ne valident pas ton arrivée. Les autres étapes sentier n’ont pas de point exploitable : suis le balisage et les indications de Mission.</p></details>':''}<div class="row map-actions">${gpsVis.length?'<button class="btn secondary" id="mapgps">📍 Actualiser ma position</button>':''}<a class="btn secondary" href="https://www.openstreetmap.org/" target="_blank" rel="noopener">Carte en ligne ↗</a></div><div class="map-list">${m.steps.map((s,i)=>vis.includes(i)?`<button class="map-row ${p.done.includes(i)?'done':'current'}" data-step="${i}"><span>${p.done.includes(i)?'✓':i+1}</span><div><b>${escapeHtml(s.name)}</b><small>${p.done.includes(i)?'Terminée':s.locationMode==='trail'?'Repère à trouver sur l’itinéraire':'Repère à confirmer'}</small></div></button>`:`<div class="map-row lock"><span>🔒</span><div><b>Étape à découvrir</b><small>Nom masqué</small></div></div>`).join('')}</div></section>`;
  const mapBox=$('#offlineMissionMap');const draw=async(withGps=false)=>{if(!gpsVis.length||!mapBox?.isConnected)return;let player=null;const btn=$('#mapgps');if(withGps&&btn){if(btn.disabled)return;btn.disabled=true;btn.textContent='Localisation…';try{player=await OutdoorGPS.stableSample({count:4,timeout:7000,maxAccuracy:120})}catch(e){if(mapBox.isConnected)toast(e.message||'Position indisponible');}finally{btn.disabled=false;btn.textContent='📍 Actualiser ma position';}}if(!mapBox.isConnected)return;const pts=gpsVis.map(i=>({lat:m.steps[i].lat,lng:m.steps[i].lng,label:i+1,title:(p.done.includes(i)?m.steps[i].name:'Prochaine découverte')+(m.steps[i].locationMode==='trail'?' (zone indicative)':''),done:p.done.includes(i),current:!p.done.includes(i)}));OfflineMap.render(mapBox,{points:pts,player,label:`Carte hors connexion : ${m.title}`});};draw();if($('#mapgps'))$('#mapgps').onclick=()=>draw(true);
  $$('[data-step]').forEach(b=>b.onclick=()=>{const i=+b.dataset.step;if(vis.includes(i)){currentStep=i;renderTab('mission')}});
};

function unlockedClueCards(m,p){const done=p?.done?.length||0;return (m.clueCards||[]).filter(c=>done>=Number(c.unlockAt||0))}
function clueCardsHTML(m,p){const unlocked=new Set(unlockedClueCards(m,p));return (m.clueCards||[]).map((c,i)=>unlocked.has(c)?`<article class="clue-card unlocked"><small>CARTE ${i+1}</small><h4>${escapeHtml(c.title||`Indice ${i+1}`)}</h4><p>${escapeHtml(playerClueText(m,c))}</p></article>`:`<article class="clue-card locked"><small>CARTE ${i+1}</small><h4>🔒 À débloquer</h4><p>Poursuis l’aventure pour révéler cet indice.</p></article>`).join('')}

renderBag = async function(v,m,p){
  const journal=p.done.map(i=>{const s=m.steps[i],beat=m.storyBeats?.[i],bt=typeof beat==='object'?beat.title:`Chapitre ${i+1}`,bx=typeof beat==='object'?beat.text:beat;return `<details class="journal-discovery"><summary><span>${discoveryCategory(s).icon}</span><div><b>${i+1}. ${escapeHtml(s.name)}</b><small>${escapeHtml(discoveryCategory(s).label)}</small></div></summary>${bx?`<div class="journal-chapter"><b>${escapeHtml(bt||'Chapitre')}</b><p>${escapeHtml(bx)}</p></div>`:''}${discoveryCardBody(s,i,true)}<div class="row journal-actions"><button class="speak-btn journal-speak" data-i="${i}">🔊 Écouter</button>${s.source?`<a class="text-link" href="${escapeHtml(safeHttpUrl(s.source))}" target="_blank" rel="noopener noreferrer">Voir la source ↗</a>`:''}</div></details>`}).join('');
  v.innerHTML=`<section class="card"><div class="section-head"><div><div class="eyebrow">CARNET D’EXPLORATION</div><h2>📖 Ce que tu as découvert</h2><p class="small">Chaque étape réussie débloque une carte réelle sur le patrimoine, la nature, l’histoire ou le territoire.</p></div><span class="pill">${p.done.length}/${m.steps.length}</span></div><div class="discovery-counter"><b>${p.done.length}</b><span>carte${p.done.length>1?'s':''} Découverte débloquée${p.done.length>1?'s':''}</span></div>${journal||'<p class="small">Résous une étape pour débloquer ta première Carte Découverte.</p>'}</section><section class="card"><h3>🧩 Cartes-indices du grand final</h3><p class="small">Elles servent à résoudre la finale et restent séparées des Cartes Découverte.</p><div class="clue-cards-grid">${clueCardsHTML(m,p)}</div></section><section class="card journal-card"><h3>📸 Souvenirs locaux</h3><div class="photo-grid" id="photos"><p class="small">Chargement…</p></div></section>`;
  $$('.journal-speak').forEach(b=>b.onclick=()=>speak(factText(m.steps[+b.dataset.i])));
  const box=$('#photos');try{const photos=state.organizerTest?[]:await photoList(m.id);if(!box?.isConnected)return;if(!photos.length)box.innerHTML='<p class="small">Aucune photo enregistrée.</p>';else box.innerHTML=photos.map(x=>{const u=URL.createObjectURL(x.blob);photoObjectUrls.push(u);return `<figure><img src="${u}" alt="Souvenir étape ${x.step+1}"><figcaption>${escapeHtml(m.steps[x.step]?.name||`Étape ${x.step+1}`)}</figcaption></figure>`}).join('')}catch{if(box?.isConnected)box.innerHTML='<p class="small">Stockage photo indisponible.</p>'}
};

function finalFor(m,a=state.settings.public){return m.finalAudience?.[a]||m.finalChallenge||{interaction:'text',q:playerFinalPrompt(m),answers:[m.final]};}
renderFinal = function(v,m,p){
  const rules=scoreRules(),cards=unlockedClueCards(m,p),f=finalFor(m),kind=f.interaction;let selected='',sequence=[],multi=new Set();
  const options=()=>`<div class="choice-grid">${(f.choices||[]).map(x=>`<button class="btn secondary final-choice" aria-pressed="false" data-v="${escapeHtml(x)}">${escapeHtml(x)}</button>`).join('')}</div>`;
  const input=kind==='sequence'?`<div id="finalorder" class="sequence-answer" aria-live="polite">Sélectionne les repères dans l’ordre.</div>${options()}<button class="text-link" id="finalreset">Recommencer l’ordre</button>`:kind==='choice'||kind==='multi'?options():`<input class="input" id="finalanswer" aria-label="Réponse finale" ${kind==='numeric'?'inputmode="numeric"':''} placeholder="Ta réponse finale" autocomplete="off">`;
  v.innerHTML=`<section class="card hero success-screen final-screen"><img class="final-avatar" src="${ASSETS.welcome}" alt="FAFA"><div><span class="pill">${cards.length}/${m.clueCards?.length||cards.length} cartes-indices</span><h2>Dernière révélation</h2><p class="subtitle">${kind==='sequence'?'Recompose le fil de ton aventure à partir de tes découvertes.':kind==='multi'?'Vérifie les conclusions à partir des découvertes de ton carnet.':'Relie les découvertes de ton carnet et les cartes-indices.'}</p><div class="clue-cards-grid final-clues">${clueCardsHTML(m,p)}</div><div class="final-question"><b>${escapeHtml(f.q)}</b></div>${input}<button class="btn" id="finalbtn">Résoudre le mystère (+${rules.final})</button><button class="text-link" id="reviewFinalJournal">Revoir mon carnet</button><p class="feedback" id="finalfb" aria-live="polite"></p></div></section>`;
  function draw(){if(kind==='sequence'){$('#finalorder').textContent=sequence.length?sequence.map((x,i)=>`${i+1}. ${x}`).join(' → '):'Sélectionne les repères dans l’ordre.';$$('.final-choice').forEach(b=>{b.disabled=sequence.includes(b.dataset.v);b.setAttribute('aria-pressed',String(b.disabled))})}}
  $$('.final-choice').forEach(b=>b.onclick=()=>{if(kind==='sequence'){sequence.push(b.dataset.v);draw()}else if(kind==='multi'){const k=b.dataset.v;if(multi.has(k))multi.delete(k);else multi.add(k);b.classList.toggle('active',multi.has(k));b.setAttribute('aria-pressed',String(multi.has(k)))}else{selected=b.dataset.v;$$('.final-choice').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))})}});if($('#finalreset'))$('#finalreset').onclick=()=>{sequence=[];draw()};
  $('#reviewFinalJournal').onclick=()=>renderTab('bag');
  $('#finalbtn').onclick=()=>{if(!allowed(m))return renderAccess();const answer=kind==='choice'?selected:$('#finalanswer')?.value||'',expected=kind==='multi'?(f.multiAnswers||[]):kind==='sequence'?(f.sequence||[]):(f.answers||[m.final]);const got=kind==='multi'?[...multi]:sequence;
  if(kind==='sequence'||kind==='multi'?got.length!==expected.length:!answer.trim()){$('#finalfb').textContent='Complète ta réponse avant de valider.';return;}
  const ok=kind==='sequence'?expected.every((x,i)=>norm(x)===norm(got[i])):kind==='multi'?expected.map(norm).sort().every((x,i)=>x===got.map(norm).sort()[i]):expected.some(x=>norm(x)===norm(answer));
  if(ok){if(!p.finalDone){p.finalDone=true;p.finalPublic=state.settings.public;recalculateScore(p);pauseClock(p);save()}chime(true);haptic([100,50,100,50,180]);showPremiumResult(v,m,p)}else{chime(false);$('#finalfb').className='feedback bad';$('#finalfb').textContent=kind==='sequence'?'Pas encore. Rouvre ton Journal pour retrouver l’ordre des repères.':'Pas encore. Relis les découvertes du Journal et compare les propositions.'}};
};

renderHelp = function(v,m,p){
  const trail=m.steps.some(s=>s.locationMode==='trail');
  v.innerHTML=`<section class="card help-player"><div class="eyebrow">AIDE TERRAIN</div><h2>Besoin d’aide ?</h2><div class="emergency-card"><b>Danger ou urgence réelle ?</b><p>Quitte le jeu, mets le groupe en sécurité et contacte les secours si nécessaire.</p><a class="btn danger" href="tel:112">Appeler le 112</a></div><div class="help-grid"><div><h3>📍 GPS</h3><button class="btn secondary" id="testGps">Tester mon GPS</button><p id="gpsRes" class="small"></p></div><div><h3>🔊 Audio</h3><button class="btn secondary" id="sound">${state.settings.sound?'Activé':'Coupé'}</button></div><div><h3>📴 Hors connexion</h3><p class="small">${navigator.serviceWorker?.controller?'Service hors connexion actif. Vérifie les fichiers au briefing avant de partir.':'⚠️ Ouvre l’aventure une fois en ligne avant le départ.'}</p></div></div>${trail?'<p class="trail-note">🟨 Sur le sentier, le balisage et les indications officielles passent avant l’écran.</p>':''}<a class="btn secondary" href="${FIRE_RISK_URL}" target="_blank" rel="noopener">🔥 Voir le risque incendie du jour ↗</a><details><summary>Règles de sécurité du parcours</summary><p>${escapeHtml(missionSafety(m))}</p></details><details><summary>Score et pénalités</summary><p class="small">${p.score} pts • ${p.hints} indice(s) • ${p.errors} erreur(s) • ${p.skipped.length} SOS. Le score ne justifie jamais de prendre un risque.</p></details></section>`;
  $('#testGps').onclick=async()=>{const out=$('#gpsRes');out.textContent='Stabilisation GPS…';try{const g=await OutdoorGPS.stableSample({count:6,timeout:10000,maxAccuracy:120});out.textContent=`${g.qualityLabel} • précision ±${Math.round(g.accuracy)} m • stabilité ${Math.round(g.spread)} m`;}catch(e){out.textContent=e.message}};$('#sound').onclick=()=>{state.settings.sound=!state.settings.sound;save();renderTab('help')};
};

renderSolutions = function(){if(!adminAccessValid())return renderAdminLogin();
  app.innerHTML=`<main class="shell"><button class="btn secondary back" id="back">← Admin</button><h1>Solutions maître du jeu</h1><p class="subtitle">Solutions locales des trois publics. Les contenus embarqués dans le site statique ne sont pas confidentiels.</p>${MISSIONS.map(m=>`<section class="card" style="margin:14px 0"><h2>${escapeHtml(m.icon||'🧭')} ${escapeHtml(m.title)}</h2><p><b>Final :</b> ${escapeHtml(m.final)} — ${['enfant','ado','adulte'].map(a=>{const f=finalFor(m,a);return '<br>'+escapeHtml(a+' : '+f.q+' — '+(f.sequence||f.multiAnswers||f.answers||[m.final]).join(' / '))}).join('')}</p>${m.steps.map((s,i)=>{const e=s.audience?.enfant,a=s.audience?.adulte;return `<details class="solution"><summary>${i+1}. ${escapeHtml(s.name)}</summary><p class="small"><b>Ado :</b> ${escapeHtml(s.q)}<br><b>Réponse :</b> ${escapeHtml((s.interaction==='sequence'?s.sequence:s.interaction==='multi'?s.multiAnswers:s.answers||[]).join(' / '))}<br><b>Indice 1 :</b> ${escapeHtml(s.hint||'')}<br><b>Indice 2 :</b> ${escapeHtml(s.hint2||'')}</p>${e?`<p class="small"><b>Enfant/Famille :</b> ${escapeHtml(e.q||'')}<br><b>Réponse :</b> ${escapeHtml((e.interaction==='sequence'?e.sequence||s.sequence||[]:e.interaction==='multi'?e.multiAnswers||s.multiAnswers||[]:e.answers||s.answers||[]).join(' / '))}</p>`:''}${a?`<p class="small"><b>Adulte :</b> ${escapeHtml(a.q||'')}<br><b>Réponse :</b> ${escapeHtml((a.interaction==='sequence'?a.sequence||s.sequence||[]:a.interaction==='multi'?a.multiAnswers||s.multiAnswers||[]:a.answers||s.answers||[]).join(' / '))}</p>`:''}<p class="small"><b>Validation :</b> ${s.locationMode==='trail'?'repère sentier / confirmation terrain':`GPS • rayon ${s.radius} m • ${escapeHtml(s.gpsConfidence)}`}</p></details>`}).join('')}</section>`).join('')}</main>`;$('#back').onclick=renderAdmin;
};

function getBadges(m,p){const out=[];if(p.finalDone)out.push('🏁 Aventurier');if((p.errors||0)===0)out.push('🎯 Sans faute');if((p.hints||0)===0)out.push('🧠 Sans indice');if((p.skipped||[]).length===0&&(p.manualArrival||[]).length===0)out.push('🧭 Terrain maîtrisé');if(p.score>=Math.round(missionMaxScore(m)*.85))out.push('⭐ Excellence');return out.length?out:['🌿 Explorateur'];}
function rank(m,p){const max=Math.max(1,missionMaxScore(m)),r=p.score/max;return r>=.9?'Or':r>=.75?'Argent':r>=.55?'Bronze':'Explorateur';}
async function shareResult(m,p,r){const t=`${state.organizerTest?'TEST NON OFFICIEL — ':''}Explor’Action — ${m.title} : ${p.score} points, rang ${r}.`;try{if(navigator.share)await navigator.share({title:'Explor’Action',text:t});else if(navigator.clipboard){await navigator.clipboard.writeText(t);toast('Résultat copié ✓')}else toast(t)}catch(e){if(e?.name!=='AbortError')toast('Partage indisponible')}}
function downloadDiploma(m,p,r){const team=state.team.name||'Équipe Explor’Action',html=`<!doctype html><html lang="fr"><meta charset="utf-8"><title>Diplôme Explor’Action</title><style>body{font-family:system-ui;text-align:center;padding:8vh;color:#07130d}h1{font-size:3rem;color:#178643}.box{border:5px solid #178643;border-radius:28px;padding:50px;max-width:850px;margin:auto}</style><div class="box"><h1>Diplôme Explor’Action</h1><p>Décerné à</p><h2>${escapeHtml(team)}</h2><p>pour avoir terminé</p><h2>${escapeHtml(m.title)}</h2><p><b>${p.score} points • Rang ${escapeHtml(r)}</b></p><p>FAFATRAINING • Explor’Action</p></div><script>print()<\/script></html>`;downloadText(`diplome-${m.id}.html`,html,'text/html')}

showPremiumResult = function(v,m,p){
  const badges=getBadges(m,p),r=rank(m,p),team=state.team.name||'Équipe Explor’Action',t=TERRITORIES.find(x=>x.id===m.territoryId),tp=territoryMissionProgress(m.territoryId),canFinale=!!t?.finale&&tp.finaleReady;
  v.innerHTML=`<section class="card premium-result"><div class="result-head">${logoHTML(true,'result-brand-mark')}<div><span class="pill">🏁 MISSION ACCOMPLIE</span><h1>${escapeHtml(m.title)}</h1><p>${escapeHtml(team)} • ${state.team.players} joueur${state.team.players>1?'s':''}</p></div></div><div class="ending-story"><small>${escapeHtml((t?.name||'TERRITOIRE').toUpperCase())} • FRAGMENT : ${escapeHtml(m.territoryFragment||'Découverte')}</small><p>${escapeHtml(m.ending||'')}</p>${p.finalPublic&&finalFor(m,p.finalPublic).explanation?`<p class="small"><b>Pourquoi cette résolution ?</b> ${escapeHtml(finalFor(m,p.finalPublic).explanation)}</p>`:''}</div><div class="result-grid"><div><b>${p.score}</b><small>score</small></div><div><b>${formatMs(liveElapsed(p))}</b><small>temps</small></div><div><b>${r}</b><small>rang</small></div><div><b>${p.hints}</b><small>indices</small></div><div><b>${p.errors}</b><small>erreurs</small></div><div><b>${p.skipped.length}</b><small>SOS</small></div></div>${p.manualArrival?.length?`<p class="small">${p.manualArrival.length} arrivée(s) confirmée(s) visuellement sans mesure GPS.</p>`:''}<h3>Badges obtenus</h3><div class="badges">${badges.map(x=>`<span class="badge">${x}</span>`).join('')}</div><div class="territory-result"><b>${escapeHtml(t?.name||'Territoire')} : ${tp.done}/${tp.total} aventures accomplies</b><span>${tp.complete?(canFinale?`✨ Toutes les aventures sont réunies : l’épilogue de ${escapeHtml(t?.name||'ce territoire')} est ouvert.`:(tp.fullAccess?'✨ Toutes les aventures de ce territoire sont accomplies.':'✓ Toutes les aventures de ton accès sont accomplies.')):'Une autre aventure révélera un nouveau visage du territoire.'}</span></div><div class="row result-actions"><button class="btn" id="shareResult">Partager</button><button class="btn secondary" id="diploma">Diplôme</button>${canFinale?`<button class="btn" id="territoryFinal">Épilogue ${escapeHtml(t?.name||'territoire')} ✨</button>`:'<button class="btn secondary" id="another">Autre aventure</button>'}</div>${state.organizerTest?'<p class="warning">Mode test organisateur : résultat non officiel.</p>':''}</section>`;
  $('#shareResult').onclick=()=>shareResult(m,p,r);$('#diploma').onclick=()=>state.organizerTest?toast('Diplôme indisponible en mode test.'):downloadDiploma(m,p,r);if($('#another'))$('#another').onclick=()=>renderTerritoryHub(m.territoryId);if($('#territoryFinal'))$('#territoryFinal').onclick=()=>renderTerritoryFinale(m.territoryId);
};

renderTerritoryFinale = function(territoryId='banyuls'){
  stopLive();clearInterval(timer);const v=TERRITORIES.find(x=>x.id===territoryId),f=v?.finale,tp=territoryMissionProgress(territoryId);if(!v||!f||!tp.finaleReady)return renderTerritoryHub(territoryId);const done=!!state.territoryFinales?.[territoryId],ms=MISSIONS.filter(m=>m.territoryId===territoryId&&missionPublished(m));
  const fragments=ms.map(m=>`${m.icon||'✦'} ${m.territoryFragment||'Découverte'}`);
  app.innerHTML=`<main class="shell territory-epilogue"><button class="text-link back-link" id="back">← ${escapeHtml(v.name)}</button><section class="card hero final-territory-hero"><div><span class="pill">${escapeHtml(f.kicker)}</span><h1>${escapeHtml(f.title)}</h1><p class="territory-lead">${escapeHtml(f.intro)}</p><div class="four-fragments">${fragments.map(x=>`<span>${escapeHtml(x)}</span>`).join('')}</div></div><img class="hero-avatar" src="${ASSETS.welcome}" alt="FAFA"></section><section class="card territory-final-question"><h2>${done?`Tu as déjà ouvert l’épilogue de ${escapeHtml(v.name)}`:'Une dernière question'}</h2><p>${escapeHtml(f.question)}</p><div class="choice-grid">${f.choices.map(c=>`<button class="btn secondary territory-answer" data-v="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}</div><p id="territoryFeedback" class="feedback" aria-live="polite"></p><div id="territoryEnding">${done?`<div class="territory-ending"><div class="trophy">🏆</div><h2>${escapeHtml(f.badge)}</h2><p>${escapeHtml(f.ending)}</p></div>`:''}</div></section></main>`;
  $('#back').onclick=()=>renderTerritoryHub(territoryId);$$('.territory-answer').forEach(b=>b.onclick=()=>{if(norm(b.dataset.v)===norm(f.answer)){state.territoryFinales||={};state.territoryFinales[territoryId]={done:true,date:Date.now()};save();chime(true);haptic([80,50,140]);$('#territoryFeedback').className='feedback good';$('#territoryFeedback').textContent=`Exact. Tous les fragments racontent ensemble ${v.name}.`;$('#territoryEnding').innerHTML=`<div class="territory-ending"><div class="trophy">🏆</div><h2>${escapeHtml(f.badge)}</h2><p>${escapeHtml(f.ending)}</p><button class="btn" id="finishTerritory">Retour aux aventures</button></div>`;$('#finishTerritory').onclick=()=>renderTerritoryHub(territoryId)}else{chime(false);$('#territoryFeedback').className='feedback bad';$('#territoryFeedback').textContent=`Relis tous les fragments : ${fragments.map(x=>x.replace(/^\S+\s*/, '')).join(', ')}.`}});
};

renderDataAudit = function(){if(!adminAccessValid())return renderAdminLogin();
  app.innerHTML=`<main class="shell"><button class="btn secondary back" id="back">← Admin</button><h1>Audit données terrain</h1><p class="subtitle">Revue documentaire : ${BUILD}. Une source officielle ne remplace jamais une reconnaissance GNSS sur le point exact du jeu. Les repères « sentier » ne sont volontairement pas présentés comme des géofences précises.</p>${MISSIONS.map(m=>`<section class="card audit-card"><h2>${escapeHtml(m.icon||'🧭')} ${escapeHtml(m.title)} • ${m.steps.length} étapes</h2><p><b>Base :</b> ${escapeHtml(m.route.officialBasis||m.route.metricsStatus)}</p><p><b>Statut métriques :</b> ${escapeHtml(m.route.metricsStatus)}</p>${m.steps.map((s,i)=>`<details><summary>${i+1}. ${escapeHtml(s.name)} — ${s.locationMode==='trail'?'repère sentier':'GPS'}</summary>${s.locationMode==='trail'?`<p><b>Navigation :</b> ${escapeHtml(s.routeInstruction||'Balisage / repère terrain')}</p>`:`<p><b>GPS de travail :</b> ${s.lat}, ${s.lng} • rayon ${s.radius} m • ${escapeHtml(s.gpsConfidence)}</p>`}<p><b>Accès :</b> ${escapeHtml(s.access)}</p><p><b>Saisonnalité :</b> ${escapeHtml(s.season)}</p><p><b>Interaction :</b> ${escapeHtml(s.interaction||s.type||'text')}</p><p><a href="${escapeHtml(safeHttpUrl(s.source))}" target="_blank" rel="noopener noreferrer">Source documentaire ↗</a></p></details>`).join('')}</section>`).join('')}</main>`;$('#back').onclick=renderAdmin;
};


function recognitionRecord(m,s){state.recognition||={};state.recognition[m.id]||={};state.recognition[m.id][s.id]||={missionId:m.id,stepId:s.id,stepName:s.name,checkedAt:null};return state.recognition[m.id][s.id]}
function downloadText(name,text,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function recognitionGPX(m){const rows=Object.values(state.recognition?.[m.id]||{}).filter(r=>Number.isFinite(r.lat)&&Number.isFinite(r.lng));return `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="ExplorAction 5.4" xmlns="http://www.topografix.com/GPX/1/1">${rows.map(r=>`<wpt lat="${r.lat}" lon="${r.lng}"><name>${escapeHtml(r.stepName)}</name>${Number.isFinite(r.altitude)?`<ele>${r.altitude}</ele>`:''}<time>${new Date(r.checkedAt||Date.now()).toISOString()}</time></wpt>`).join('')}</gpx>`}
function renderRecognitionHome(){if(!adminAccessValid())return renderAdminLogin();
  stopLive();clearInterval(timer);if(!adminAccessValid())return renderAdminLogin();
  app.innerHTML=`<main class="shell"><button class="btn secondary" id="back">← Admin</button><div class="eyebrow">MODE ORGANISATEUR</div><h1>Mode Reconnaissance</h1><p class="subtitle">Ce mode enregistre uniquement des contrôles effectués physiquement sur place. Une donnée non relevée reste non certifiée.</p><div class="mission-grid">${MISSIONS.map(m=>`<button class="mission-player-card" data-reco="${m.id}"><small>${escapeHtml(TERRITORIES.find(t=>t.id===m.territoryId)?.name||m.territoryId)}</small><h3>${escapeHtml(m.icon||'🧭')} ${escapeHtml(m.title)}</h3><p>${m.steps.length} étapes • ${m.validationTier==='recognition-only'?'Réservée reconnaissance':'Application/test'}</p></button>`).join('')}</div></main>`;
  $('#back').onclick=renderAdmin;$$('[data-reco]').forEach(b=>b.onclick=()=>renderRecognitionMission(b.dataset.reco));
}
function renderRecognitionMission(mid){if(!adminAccessValid())return renderAdminLogin();
  const m=MISSIONS.find(x=>x.id===mid);if(!m)return renderRecognitionHome();
  app.innerHTML=`<main class="shell"><button class="btn secondary" id="back">← Reconnaissance</button><h1>${escapeHtml(m.icon||'🧭')} ${escapeHtml(m.title)}</h1><p class="subtitle">Enregistre le point réel plusieurs secondes, puis qualifie l’observabilité, l’accès, le danger et le guidage.</p><div class="row"><button class="btn secondary" id="exportJson">Exporter JSON</button><button class="btn secondary" id="exportGpx">Exporter GPX</button></div>${m.steps.map((s,i)=>{const r=recognitionRecord(m,s);return `<section class="card reco-card"><h2>${i+1}. ${escapeHtml(s.name)}</h2><p class="small">ID : ${escapeHtml(s.id)}</p><div class="row"><button class="btn" data-gps="${i}">📍 Mesurer le point réel</button><span id="gps-${i}" class="small">${r.lat?`${r.lat.toFixed(6)}, ${r.lng.toFixed(6)} • ±${Math.round(r.accuracy||0)} m`:'Aucun relevé réel'}</span></div><div class="reco-grid"><label>Lieu accessible<select data-field="accessible" data-i="${i}"><option value="">Non contrôlé</option><option value="oui" ${r.accessible==='oui'?'selected':''}>Oui</option><option value="non" ${r.accessible==='non'?'selected':''}>Non</option></select></label><label>Étape observable<select data-field="observable" data-i="${i}"><option value="">Non contrôlé</option><option value="oui" ${r.observable==='oui'?'selected':''}>Oui</option><option value="non" ${r.observable==='non'?'selected':''}>Non</option></select></label><label>Danger<select data-field="danger" data-i="${i}"><option value="">Non contrôlé</option><option value="aucun" ${r.danger==='aucun'?'selected':''}>Aucun constaté</option><option value="attention" ${r.danger==='attention'?'selected':''}>Attention</option><option value="bloquant" ${r.danger==='bloquant'?'selected':''}>Bloquant</option></select></label></div><label>Réponse réellement visible / contrôlée<input class="input" data-field="visibleAnswer" data-i="${i}" value="${escapeHtml(r.visibleAnswer||'')}"></label><label>Guidage, sentier, balisage, intersection<textarea class="input" data-field="navigation" data-i="${i}" rows="2">${escapeHtml(r.navigation||'')}</textarea></label><label>Commentaire / modification nécessaire<textarea class="input" data-field="comment" data-i="${i}" rows="2">${escapeHtml(r.comment||'')}</textarea></label><label>Photo témoin<input type="file" accept="image/*" capture="environment" data-photo="${i}"></label></section>`}).join('')}</main>`;
  $('#back').onclick=renderRecognitionHome;
  $$('[data-field]').forEach(el=>el.onchange=()=>{const s=m.steps[+el.dataset.i],r=recognitionRecord(m,s);r[el.dataset.field]=el.value;r.checkedAt=Date.now();save()});
  $$('[data-photo]').forEach(el=>el.onchange=async()=>{const s=m.steps[+el.dataset.photo],f=el.files?.[0];if(!f)return;try{await recoPhotoPut(s.id,f)}catch{return toast('Impossible d’enregistrer la photo témoin.')}const r=recognitionRecord(m,s);r.photo=true;r.checkedAt=Date.now();save();toast('Photo témoin enregistrée')});
  $$('[data-gps]').forEach(b=>b.onclick=()=>measureRecognitionPoint(m,+b.dataset.gps));
  $('#exportJson').onclick=()=>downloadText(`reconnaissance-${m.id}.json`,JSON.stringify({version:VERSION,exportedAt:new Date().toISOString(),mission:{id:m.id,title:m.title,territoryId:m.territoryId},records:Object.values(state.recognition?.[m.id]||{})},null,2));
  $('#exportGpx').onclick=()=>downloadText(`reconnaissance-${m.id}.gpx`,recognitionGPX(m),'application/gpx+xml');
}
async function measureRecognitionPoint(m,i){
  const s=m.steps[i],out=$(`#gps-${i}`);if(!window.OutdoorGPS){out.textContent='GPS indisponible';return}
  out.textContent='Mesure stabilisée en cours… reste immobile et à découvert.';try{const fix=await OutdoorGPS.stableSample({count:10,timeout:15000,maxAccuracy:100});const r=recognitionRecord(m,s);Object.assign(r,{lat:fix.lat,lng:fix.lng,accuracy:fix.accuracy,spread:fix.spread,sampleCount:fix.sampleCount,gpsQuality:fix.quality,altitude:fix.altitude,checkedAt:Date.now(),userAgent:navigator.userAgent});save();out.textContent=`${fix.lat.toFixed(6)}, ${fix.lng.toFixed(6)} • ±${Math.round(fix.accuracy)} m • stabilité ${Math.round(fix.spread)} m • ${fix.sampleCount} mesures`;toast(fix.quality==='poor'?'Relevé enregistré, précision insuffisante : à contrôler de nouveau.':'Relevé GPS enregistré')}catch(e){out.textContent=e.message||'Aucun relevé exploitable'}
}

renderGuide = function(){
  stopLive();app.innerHTML=`<main class="shell"><header class="topbar">${logoHTML()}<button class="btn secondary" id="back">← Retour</button></header><section class="card hero guide-page"><img class="hero-avatar" src="${ASSETS.think}" alt="FAFA"><div><span class="pill">❓ Guide FAFA</span><h1>Comment ça marche ?</h1><div class="guide-steps"><p><b>1.</b> Choisis un territoire puis une aventure selon le niveau physique, la distance, le dénivelé et le terrain.</p><p><b>2.</b> Choisis Enfant, Ado ou Adulte : cela adapte les énigmes, jamais la difficulté de la randonnée.</p><p><b>3.</b> Lis le briefing et vérifie GPS, batterie, météo, risque incendie et accessibilité.</p><p><b>4.</b> Le GPS t’oriente vers des zones indicatives ; confirme les repères à vue. Sur les sentiers, le balisage officiel passe avant l’écran.</p><p><b>5.</b> Observe le lieu réel : choix, calculs, ordre, sélection multiple et énigmes alternent selon l’aventure.</p><p><b>6.</b> Chaque réussite débloque une <b>Carte Découverte</b> : une information courte et sourcée sur le lieu, sauvegardée automatiquement dans ton Carnet d’exploration.</p><p><b>7.</b> Chaque territoire réunit plusieurs aventures. Son épilogue se débloque lorsque toutes les aventures publiées du territoire sont accomplies.</p></div><button class="btn" id="listen">🔊 Écouter FAFA</button></div></section></main>`;$('#back').onclick=renderUtilityMenu;$('#listen').onclick=()=>speak('Choisis une aventure adaptée au terrain. Le public adapte les énigmes, pas la randonnée. En ville utilise le GPS, sur les sentiers suis le balisage officiel. Observe le lieu réel, résous les défis et collectionne les Cartes Découverte sourcées dans ton Carnet d’exploration.');
};


async function boot(){
 applyAccessibility();app.innerHTML='<main class="shell"><section class="card" role="status">Ouverture d’Explor’Action…</section></main>';
 const oldAccess=state.access,oldAdmin=state.adminAccess;
 for(const [field,role,stored] of [['access','player',oldAccess],['adminAccess','admin',oldAdmin]]){
   const result=typeof stored?.code==='string'?await verifyCodeDetailed(stored.code):null;
   const value=result?.ok&&result.value.role===role?{...result.value,code:stored.code}:null;
   state[field]=value;if(role==='player')verifiedPlayer=value;else verifiedAdmin=value;
 }
 save();const deep=window.ExplorDeepLink?.read?.().access;
 if(deep||!accessValid()){renderAccess();if(oldAccess&&!state.access&&!deep)toast('Réactive ton accès avec ton QR, ton lien ou ton code. Ta progression est conservée.');}else renderHome();
 setInterval(enforceExpiry,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)enforceExpiry()});
}
boot();
function enforceExpiry(){if(state.organizerTest&&!adminAccessValid()){setOrganizerTest(false);renderAccess();toast('Accès organisateur expiré.');return;}if(state.access&&!playerAccessValid()&&!state.organizerTest){state.access=null;if(currentMission){const p=prog(currentMission);if(p.runningSince)pauseClock(p);}save();if(!$('#accessCode')&&!$('#adminCode')){renderAccess();toast('Accès expiré. Ta progression est conservée.');}}if(state.adminAccess&&!adminAccessValid()){state.adminAccess=null;save();if($('#solutions')||$('#exportJson')||$('.audit-card')||$('.solution')||$('#reset')||$('.reco-card'))renderAdminLogin();}}
