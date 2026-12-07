(function(){
const DEFAULT_TEAMS=[{"id": "hdpe", "name": "SPN HDPE", "short": "HDPE", "tag": "Heavy Duty Project Engineer", "logo": "img/hdpe.webp", "players": [{"pos": "Goldlane", "name": "Ibad", "nick": "BedoeL1824", "c": true}, {"pos": "Midlane", "name": "Bayu Tessa", "nick": "StarDutss", "c": false}, {"pos": "Jungler", "name": "Sang Gede", "nick": "Rezor", "c": false}, {"pos": "Roamer", "name": "Ahok", "nick": "onekhodir", "c": false}, {"pos": "EXPlane", "name": "Dode", "nick": "d'Godhel", "c": false}]}, {"id": "ayce", "name": "SPN AYCE", "short": "AYCE", "tag": "Awas Ya Core Elu Indomaret", "logo": "img/ayce.webp", "players": [{"pos": "Goldlane", "name": "Kaka Dwi Setyawan", "nick": "Onii-chan", "c": false}, {"pos": "Midlane", "name": "Irwan Maulana", "nick": "Fluffy-AF", "c": false}, {"pos": "Jungler", "name": "Denylson Marjana", "nick": "Mas Denylson", "c": true}, {"pos": "Roamer", "name": "Esa Juniarto", "nick": "J U N S", "c": false}, {"pos": "EXPlane", "name": "Theodore Tampung", "nick": "Cosmic", "c": false}]}, {"id": "syn", "name": "SPN Syndicate", "short": "Syndicate", "tag": "SPN Syndicate", "logo": "img/syn.webp", "players": [{"pos": "Goldlane", "name": "Khrisna", "nick": "Inizio", "c": true}, {"pos": "Midlane", "name": "Arik", "nick": "Genetic.", "c": false}, {"pos": "Jungler", "name": "Nabil", "nick": "Camello", "c": false}, {"pos": "Roamer", "name": "Jeril M.", "nick": "Jijayoong", "c": false}, {"pos": "EXPlane", "name": "Apriadi N.K", "nick": "Walkers.ppy", "c": false}]}, {"id": "bt", "name": "SPN Black Thorn", "short": "Black Thorn", "tag": "Inter Spinas, Victoria", "logo": "img/bt.webp", "players": [{"pos": "Goldlane", "name": "Gus Jaka", "nick": "ə-du̇mb", "c": false}, {"pos": "Midlane", "name": "Shinta", "nick": "kiKii", "c": false}, {"pos": "Jungler", "name": "Widi", "nick": "WayAnd", "c": false}, {"pos": "Roamer", "name": "Bima", "nick": "littlemouse", "c": false}, {"pos": "EXPlane", "name": "Bayu", "nick": "Puciny", "c": true}]}, {"id": "xdv", "name": "SPN XDV", "short": "XDV", "tag": "X Division", "logo": "img/xdv.webp", "players": [{"pos": "Goldlane", "name": "Athenk", "nick": "Chains", "c": false}, {"pos": "Midlane", "name": "Kadek Suko", "nick": "Red_Bird", "c": false}, {"pos": "Jungler", "name": "Ade", "nick": "Doubledecker", "c": true}, {"pos": "Roamer", "name": "Cellica", "nick": "CeLo", "c": false}, {"pos": "EXPlane", "name": "Dana/ Prana", "nick": "LalaMarion/ Ki Prana Lewu", "c": false}]}, {"id": "mdr", "name": "SPN Madura", "short": "Madura", "tag": "Mau Duduk Atau Rata?", "logo": "img/mdr.webp", "players": [{"pos": "Goldlane", "name": "Miftah", "nick": "TakMelihat", "c": false}, {"pos": "Midlane", "name": "Vian", "nick": "PUKULL 7", "c": false}, {"pos": "Jungler", "name": "Randy", "nick": "just friends.", "c": false}, {"pos": "Roamer", "name": "Yudha", "nick": "mas yuda", "c": false}, {"pos": "EXPlane", "name": "Gilbert", "nick": "NAPIGA 69", "c": true}]}, {"id": "bbm", "name": "SPN BBM", "short": "BBM", "tag": "Biji Bunga Matahari", "logo": "img/bbm.webp", "players": [{"pos": "Goldlane", "name": "Pieter", "nick": "Whoops", "c": false}, {"pos": "Midlane", "name": "Imani", "nick": "ѕ a т y r", "c": false}, {"pos": "Jungler", "name": "Ramdani", "nick": "ʏαмвяαυ", "c": true}, {"pos": "Roamer", "name": "Rifanda", "nick": "BARANGIN", "c": false}, {"pos": "EXPlane", "name": "Victor", "nick": "138 KudaCuki", "c": false}]}, {"id": "cwp", "name": "SPN Cawapres", "short": "Cawapres", "tag": "Cemangat Walaupun Stress", "logo": "img/cwp.webp", "players": [{"pos": "Goldlane", "name": "Nindy", "nick": "VanGoghzilla", "c": false}, {"pos": "Midlane", "name": "Diar", "nick": "kumisklimis", "c": false}, {"pos": "Jungler", "name": "Indra", "nick": "preacher", "c": false}, {"pos": "Roamer", "name": "Robby", "nick": "obbynson", "c": false}, {"pos": "EXPlane", "name": "Fendik", "nick": "Mahesh", "c": true}]}];

const SLC={DEFAULT_TEAMS,T:{},ref:null,busy:false,dirty:false,edit:false,loaded:false,subs:[],onStatus:()=>{}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okScore=r=>!!r&&Number.isInteger(r.a)&&Number.isInteger(r.b)&&r.a>=0&&r.b>=0&&r.a<=2&&r.b<=2&&r.a!==r.b&&(r.a===2||r.b===2);
SLC.esc=esc;SLC.okScore=okScore;

const slug=id=>String(id||'').toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,12);
const clone=v=>JSON.parse(JSON.stringify(v));
const rebuildT=()=>{SLC.T=Object.fromEntries(SLC.state.teams.map(t=>[t.id,t]))};

function roundRobin(teams){
 const a=teams.map(t=>t.id),n=a.length,arr=[...a],weeks=[];
 if(n<2)return weeks;
 const half=Math.floor(n/2);
 for(let r=0;r<n-1;r++){const ms=[];
  for(let i=0;i<half;i++)ms.push(r%2?[arr[n-1-i],arr[i]]:[arr[i],arr[n-1-i]]);
  weeks.push(ms);arr.splice(1,0,arr[n-1]);arr.pop()}
 return weeks}

function defaultMatches(teams,oldDays){
 const out=[];
 roundRobin(teams).forEach((ms,w)=>ms.forEach(([x,y],i)=>{
  const d=w*4+i,D=(oldDays&&oldDays[d])||{};
  out.push({a:x,b:y,week:w,date:D.date||'',time:D.time||''})}));
 return out}

// normalisasi tim + jadwal: dipakai saat menerima snapshot maupun inisialisasi awal
function normalize(d){
 d=d||{};
 const teams=Array.isArray(d.teams)&&d.teams.length?d.teams:clone(SLC.DEFAULT_TEAMS);
 const matches=Array.isArray(d.matches)&&d.matches.length?d.matches:defaultMatches(teams,d.days);
 const known=new Set(teams.map(t=>t.id));
 const normTeams=teams.map((t,i)=>{
  const o={...t,id:slug(t.id)||('t'+i),logo:t.logo||'img/slc.webp'};
  o.players=(Array.isArray(t.players)?t.players:[]).map(p=>({pos:(p&&p.pos)||'Player',name:(p&&p.name)||'',nick:(p&&p.nick)||'',photo:(p&&p.photo)||'',c:!!(p&&p.c)}));
  return o});
 const normMatches=matches
  .filter(m=>m&&m.a&&m.b&&known.has(m.a)&&known.has(m.b))
  .map(m=>({a:m.a,b:m.b,week:Math.max(0,Math.floor(+m.week||0)),date:(m&&m.date)||'',time:(m&&m.time)||''}));
 return{teams:normTeams,matches:normMatches,results:d.results||{}}}

SLC.state=normalize(null);rebuildT();

SLC.teams=()=>SLC.state.teams;
SLC.team=id=>SLC.T[id];
SLC.matches=()=>SLC.state.matches;
SLC.mmatch=i=>SLC.state.matches[i]||{};
SLC.raw=(a,b)=>SLC.state.results[a+'_'+b]||{};
SLC.score=(a,b)=>{const r=SLC.state.results[a+'_'+b];return okScore(r)?{a:r.a,b:r.b}:null};
SLC.dateIso=i=>SLC.mmatch(i).date||'';
SLC.date=i=>{const v=SLC.dateIso(i);return v?new Date(v+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):''};
SLC.time=i=>SLC.mmatch(i).time||'';
SLC.weekCount=()=>SLC.state.matches.reduce((m,x)=>Math.max(m,x.week||0),0)+1;
SLC.matchesOf=w=>{const o=[];SLC.state.matches.forEach((m,i)=>{if(m.week===w)o.push({m,i})});return o};
SLC.all=()=>SLC.state.matches.map((m,i)=>({m,i,w:m.week,x:m.a,y:m.b}));
SLC.next=()=>SLC.state.matches.find(m=>!SLC.score(m.a,m.b))||null;
SLC.doneCount=()=>SLC.state.matches.filter(m=>SLC.score(m.a,m.b)).length;
SLC.table=()=>{const S=Object.fromEntries(SLC.state.teams.map(t=>[t.id,{id:t.id,p:0,w:0,l:0,gw:0,gl:0}]));
 SLC.state.matches.forEach(m=>{const s=SLC.score(m.a,m.b);if(!s)return;const X=S[m.a],Y=S[m.b];if(!X||!Y)return;X.p++;Y.p++;X.gw+=s.a;X.gl+=s.b;Y.gw+=s.b;Y.gl+=s.a;if(s.a>s.b){X.w++;Y.l++}else{Y.w++;X.l++}});
 return Object.values(S).sort((x,y)=>y.w-x.w||(y.gw-y.gl)-(x.gw-x.gl)||y.gw-x.gw)};
SLC.subscribe=f=>{SLC.subs.push(f);return f};

const emit=()=>SLC.subs.forEach(f=>{try{f()}catch(e){}});

// mutasi jadwal & tim
SLC.setMatch=(i,f,v)=>{const m=SLC.state.matches[i];if(!m)return;m[f]=v};
SLC.setScore=(a,b,side,v)=>{const k=a+'_'+b,r=SLC.state.results[k]=SLC.state.results[k]||{a:null,b:null};r[side]=v===''?null:+v;
 if(r.a==null&&r.b==null&&!r.shot)delete SLC.state.results[k]};
SLC.addMatch=(a,b,week)=>{if(!a||!b||a===b)return;SLC.state.matches.push({a,b,week:Math.max(0,Math.floor(+week||0)),date:'',time:''})};
SLC.removeMatch=i=>{const m=SLC.state.matches[i];if(!m)return;delete SLC.state.results[m.a+'_'+m.b];SLC.state.matches.splice(i,1)};
SLC.setTeam=(id,f,v)=>{const t=SLC.T[id];if(!t)return;t[f]=v;rebuildT();emit()};
SLC.setPlayer=(tid,pi,f,v)=>{const p=(SLC.T[tid]||{players:[]}).players[pi];if(p)p[f]=v};
SLC.setPlayerPhoto=(tid,pi,id)=>{const p=(SLC.T[tid]||{players:[]}).players[pi];if(p)p.photo=id||''};
SLC.clearResult=(a,b)=>{delete SLC.state.results[a+'_'+b]};
SLC.logoSrc=t=>{const v=(t&&t.logo)||'';return /^(https?:|\/|img\/)/.test(v)?v:'/_blob/'+encodeURIComponent(v)};
SLC.photoSrc=p=>p&&p.photo?'/_blob/'+encodeURIComponent(p.photo):'img/slc.webp';
SLC.toggleCaptain=(tid,pi,on)=>{const p=(SLC.T[tid]||{players:[]}).players[pi];if(p)p.c=!!on};
SLC.removePlayer=(tid,pi)=>{const t=SLC.T[tid];if(t)t.players.splice(pi,1)};
SLC.addPlayer=tid=>{const t=SLC.T[tid];if(t)t.players.push({pos:'',name:'',nick:'',c:false})};

SLC.connect=async()=>{const c=window.claude;if(!c||!c.use)return{db:false,edit:false};
 try{const u=await c.use('user');SLC.edit=u?!!(await u.canEdit()):false}catch(e){}
 let db=null;try{db=await c.use('db')}catch(e){}
 try{SLC.assets=await c.use('assets')}catch(e){}
 if(db){SLC.ref=db.doc('league/state');
  SLC.ref.onSnapshot(snap=>{if(SLC.busy)return;const ns=normalize(snap.exists?snap.data():{});
   if(JSON.stringify(ns)===JSON.stringify(SLC.state)&&SLC.loaded)return;
   SLC.state=ns;SLC.loaded=true;rebuildT();emit()},()=>{})}
 return{db:!!db,edit:SLC.edit}};

SLC.save=async()=>{if(!SLC.ref)return;if(SLC.busy){SLC.dirty=true;return}SLC.busy=true;
 do{SLC.dirty=false;SLC.onStatus('saving');try{await SLC.ref.set(clone(SLC.state));SLC.onStatus('saved')}catch(e){SLC.onStatus('error')}}while(SLC.dirty);SLC.busy=false};

SLC.shot=(a,b)=>SLC.raw(a,b).shot||'';
SLC.shotUrl=id=>'/_blob/'+encodeURIComponent(id);
SLC.setShot=(a,b,id)=>{const k=a+'_'+b,r=SLC.state.results[k]=SLC.state.results[k]||{a:null,b:null};r.shot=id||null;
 if(!r.shot&&r.a==null&&r.b==null)delete SLC.state.results[k]};

window.SLC=SLC;
})();