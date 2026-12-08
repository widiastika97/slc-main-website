(function(){
const DEFAULT_TEAMS=[{"id": "hdpe", "name": "HDPE", "short": "HDPE", "tag": "Heavy Duty Project Engineer", "logo": "img/hdpe.webp", "players": [{"pos": "Goldlane", "name": "Ibad", "nick": "BedoeL1824", "c": true}, {"pos": "Midlane", "name": "Bayu Tessa", "nick": "StarDutss", "c": false}, {"pos": "Jungler", "name": "Sang Gede", "nick": "Rezor", "c": false}, {"pos": "Roamer", "name": "Ahok", "nick": "onekhodir", "c": false}, {"pos": "EXPlane", "name": "Dode", "nick": "d'Godhel", "c": false}]}, {"id": "ayce", "name": "AYCE", "short": "AYCE", "tag": "Awas Ya Core Elu Indomaret", "logo": "img/ayce.webp", "players": [{"pos": "Goldlane", "name": "Kaka Dwi Setyawan", "nick": "Onii-chan", "c": false}, {"pos": "Midlane", "name": "Irwan Maulana", "nick": "Fluffy-AF", "c": false}, {"pos": "Jungler", "name": "Denylson Marjana", "nick": "Mas Denylson", "c": true}, {"pos": "Roamer", "name": "Esa Juniarto", "nick": "J U N S", "c": false}, {"pos": "EXPlane", "name": "Theodore Tampung", "nick": "Cosmic", "c": false}]}, {"id": "syn", "name": "Syndicate", "short": "Syndicate", "tag": "Syndicate", "logo": "img/syn.webp", "players": [{"pos": "Goldlane", "name": "Khrisna", "nick": "Inizio", "c": true}, {"pos": "Midlane", "name": "Arik", "nick": "Genetic.", "c": false}, {"pos": "Jungler", "name": "Nabil", "nick": "Camello", "c": false}, {"pos": "Roamer", "name": "Jeril M.", "nick": "Jijayoong", "c": false}, {"pos": "EXPlane", "name": "Apriadi N.K", "nick": "Walkers.ppy", "c": false}]}, {"id": "bt", "name": "Black Thorn", "short": "Black Thorn", "tag": "Inter Spinas, Victoria", "logo": "img/bt.webp", "players": [{"pos": "Goldlane", "name": "Gus Jaka", "nick": "ə-du̇mb", "c": false}, {"pos": "Midlane", "name": "Shinta", "nick": "kiKii", "c": false}, {"pos": "Jungler", "name": "Widi", "nick": "WayAnd", "c": false}, {"pos": "Roamer", "name": "Bima", "nick": "littlemouse", "c": false}, {"pos": "EXPlane", "name": "Bayu", "nick": "Puciny", "c": true}]}, {"id": "xdv", "name": "XDV", "short": "XDV", "tag": "X Division", "logo": "img/xdv.webp", "players": [{"pos": "Goldlane", "name": "Athenk", "nick": "Chains", "c": false}, {"pos": "Midlane", "name": "Kadek Suko", "nick": "Red_Bird", "c": false}, {"pos": "Jungler", "name": "Ade", "nick": "Doubledecker", "c": true}, {"pos": "Roamer", "name": "Cellica", "nick": "CeLo", "c": false}, {"pos": "EXPlane", "name": "Dana/ Prana", "nick": "LalaMarion/ Ki Prana Lewu", "c": false}]}, {"id": "mdr", "name": "Madura", "short": "Madura", "tag": "Mau Duduk Atau Rata?", "logo": "img/mdr.webp", "players": [{"pos": "Goldlane", "name": "Miftah", "nick": "TakMelihat", "c": false}, {"pos": "Midlane", "name": "Vian", "nick": "PUKULL 7", "c": false}, {"pos": "Jungler", "name": "Randy", "nick": "just friends.", "c": false}, {"pos": "Roamer", "name": "Yudha", "nick": "mas yuda", "c": false}, {"pos": "EXPlane", "name": "Gilbert", "nick": "NAPIGA 69", "c": true}]}, {"id": "bbm", "name": "BBM", "short": "BBM", "tag": "Biji Bunga Matahari", "logo": "img/bbm.webp", "players": [{"pos": "Goldlane", "name": "Pieter", "nick": "Whoops", "c": false}, {"pos": "Midlane", "name": "Imani", "nick": "ѕ a т y r", "c": false}, {"pos": "Jungler", "name": "Ramdani", "nick": "ʏαмвяαυ", "c": true}, {"pos": "Roamer", "name": "Rifanda", "nick": "BARANGIN", "c": false}, {"pos": "EXPlane", "name": "Victor", "nick": "138 KudaCuki", "c": false}]}, {"id": "cwp", "name": "Cawapres", "short": "Cawapres", "tag": "Cemangat Walaupun Stress", "logo": "img/cwp.webp", "players": [{"pos": "Goldlane", "name": "Nindy", "nick": "VanGoghzilla", "c": false}, {"pos": "Midlane", "name": "Diar", "nick": "kumisklimis", "c": false}, {"pos": "Jungler", "name": "Indra", "nick": "preacher", "c": false}, {"pos": "Roamer", "name": "Robby", "nick": "obbynson", "c": false}, {"pos": "EXPlane", "name": "Fendik", "nick": "Mahesh", "c": true}]}];

const SLC={DEFAULT_TEAMS,T:{},busy:false,dirty:false,subs:[],onStatus:()=>{}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okScore=(r,max)=>!!r&&Number.isInteger(r.a)&&Number.isInteger(r.b)&&r.a>=0&&r.b>=0&&r.a<=max&&r.b<=max&&r.a!==r.b&&(r.a===Math.ceil((max+1)/2)||r.b===Math.ceil((max+1)/2));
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
 const matches=Array.isArray(d.matches)?d.matches:defaultMatches(teams,d.days);
 const known=new Set(teams.map(t=>t.id));
 const normTeams=teams.map((t,i)=>{
  const o={...t,id:slug(t.id)||('t'+i),logo:t.logo||'img/slc.webp'};
  o.players=(Array.isArray(t.players)?t.players:[]).map(p=>({pos:(p&&p.pos)||'Player',name:(p&&p.name)||'',nick:(p&&p.nick)||'',photo:(p&&p.photo)||'',c:!!(p&&p.c)}));
  return o});
 const results={};
 const normMatches=matches
  .filter(m=>m&&m.a&&m.b&&known.has(m.a)&&known.has(m.b))
  .map(m=>{
   const id=m.id||'legacy-'+m.a+'-'+m.b;
   const result=d.results?.[m.id||m.a+'_'+m.b];
   if(result)results[id]=result;
   return{id,a:m.a,b:m.b,week:Math.max(0,Math.floor(+m.week||0)),date:m.date||'',time:m.time||'',bo:Math.max(1,Math.min(9,Math.floor(+m.bo||3)))};
  });
 return{teams:normTeams,matches:normMatches,results,weeks:Math.max(0,Math.floor(+d.weeks||0))}}

SLC.state=normalize(null);rebuildT();

SLC.teams=()=>SLC.state.teams;
SLC.team=id=>SLC.T[id];
SLC.matches=()=>SLC.state.matches;
SLC.mmatch=i=>SLC.state.matches[i]||{};
SLC.raw=id=>SLC.state.results[id]||{};
SLC.score=id=>{const m=SLC.state.matches.find(x=>x.id===id);const r=SLC.raw(id);return m&&okScore(r,(m.bo||3)-1)?{a:r.a,b:r.b}:null};
SLC.dateIso=i=>SLC.mmatch(i).date||'';
SLC.date=i=>{const v=SLC.dateIso(i);return v?new Date(v+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):''};
SLC.time=i=>SLC.mmatch(i).time||'';
const scheduledWeekCount=()=>SLC.state.matches.reduce((last,m)=>Math.max(last,m.week+1),1);
const keepWeekCount=count=>{SLC.state.weeks=Math.max(0,count-scheduledWeekCount())};
SLC.weekCount=()=>scheduledWeekCount()+(SLC.state.weeks||0);
SLC.setWeekCount=n=>{n=Math.max(1,Math.min(52,Math.floor(+n||1)));
 SLC.state.matches.forEach(m=>{if(m.week>=n){delete SLC.state.results[m.id]}});
 SLC.state.matches=SLC.state.matches.filter(m=>m.week<n);
 keepWeekCount(n)};
SLC.addWeek=()=>{SLC.setWeekCount(SLC.weekCount()+1)};
SLC.removeWeek=()=>{SLC.setWeekCount(SLC.weekCount()-1)};
SLC.hasResultsIn=w=>SLC.matchesOf(w).some(({m})=>SLC.score(m.id));
SLC.matchesOf=w=>{const o=[];SLC.state.matches.forEach((m,i)=>{if(m.week===w)o.push({m,i})});return o};
SLC.all=()=>SLC.state.matches.map((m,i)=>({m,i,w:m.week,x:m.a,y:m.b}));
SLC.next=()=>SLC.state.matches.find(m=>!SLC.score(m.id))||null;
SLC.doneCount=()=>SLC.state.matches.filter(m=>SLC.score(m.id)).length;
SLC.table=()=>{const S=Object.fromEntries(SLC.state.teams.map(t=>[t.id,{id:t.id,p:0,w:0,l:0,gw:0,gl:0}]));
 SLC.state.matches.forEach(m=>{const s=SLC.score(m.id);if(!s)return;const X=S[m.a],Y=S[m.b];if(!X||!Y)return;X.p++;Y.p++;X.gw+=s.a;X.gl+=s.b;Y.gw+=s.b;Y.gl+=s.a;if(s.a>s.b){X.w++;Y.l++}else{Y.w++;X.l++}});
 return Object.values(S).sort((x,y)=>y.w-x.w||(y.gw-y.gl)-(x.gw-x.gl)||y.gw-x.gw)};
SLC.subscribe=f=>{SLC.subs.push(f);return f};

const emit=()=>SLC.subs.forEach(f=>{try{f()}catch(e){}});

// mutasi jadwal & tim
SLC.setMatch=(i,f,v)=>{const m=SLC.state.matches[i];if(!m)return;
 if(f==='bo'){const n=Math.max(1,Math.min(9,Math.floor(+v||3)));if(n===m.bo)return;m.bo=n;
  // skor yang tidak sah untuk BO baru dibersihkan
  if(!okScore(SLC.state.results[m.id],n-1))SLC.clearResult(m.id);
  return}
 m[f]=v};
SLC.setScore=(k,side,v)=>{const r=SLC.state.results[k]=SLC.state.results[k]||{a:null,b:null};r[side]=v===''?null:+v;
 if(r.a==null&&r.b==null&&!r.shot)delete SLC.state.results[k]};
SLC.addMatch=(a,b,week)=>{if(!a||!b||a===b)return;const count=SLC.weekCount();SLC.state.matches.push({id:crypto.randomUUID(),a,b,week:Math.max(0,Math.floor(+week||0)),date:'',time:'',bo:3});keepWeekCount(count)};
SLC.removeMatch=i=>{const m=SLC.state.matches[i];if(!m)return;const count=SLC.weekCount();delete SLC.state.results[m.id];SLC.state.matches.splice(i,1);keepWeekCount(count)};
SLC.setTeam=(id,f,v)=>{const t=SLC.T[id];if(!t)return;t[f]=v};
SLC.setPlayer=(tid,pi,f,v)=>{const p=(SLC.T[tid]||{players:[]}).players[pi];if(p)p[f]=v};
SLC.setPlayerPhoto=(tid,pi,id)=>{const p=(SLC.T[tid]||{players:[]}).players[pi];if(p)p.photo=id||''};
SLC.clearResult=id=>{delete SLC.state.results[id]};
SLC.logoSrc=t=>{const v=(t&&t.logo)||'';return /^img\/[\w.-]+$/.test(v)?v:'/api/screenshots/'+encodeURIComponent(v)};
SLC.photoSrc=p=>p&&p.photo?'/api/screenshots/'+encodeURIComponent(p.photo):'img/slc.webp';
SLC.toggleCaptain=(tid,pi,on)=>{const p=(SLC.T[tid]||{players:[]}).players[pi];if(p)p.c=!!on};
SLC.removePlayer=(tid,pi)=>{const t=SLC.T[tid];if(t)t.players.splice(pi,1)};
SLC.addPlayer=tid=>{const t=SLC.T[tid];if(t)t.players.push({pos:'',name:'',nick:'',c:false})};

let version;
let conflicted = false;
const admin = () => typeof location !== 'undefined' && location.pathname === '/admin.html';
async function refresh() {
 const response = await fetch('/api/state', {cache:'no-store'});
 if(!response.ok) throw new Error('Gagal membaca data');
 const next = normalize(await response.json());
 version = response.headers.get('ETag');
 if(JSON.stringify(next)!==JSON.stringify(SLC.state)){
  SLC.state=next;rebuildT();emit();
 }
}
SLC.connect=async()=>{
 await refresh();
 if(admin()){
  SLC.assets={
   async upload(blob){
    const response=await fetch('/api/admin/assets',{
     method:'POST', headers:{'Content-Type':blob.type,'X-SLC-Request':'1'}, body:blob
    });
    if(!response.ok) throw new Error('Upload gagal');
    return response.json();
   }
  };
 }else{
  const poll=()=>refresh().catch(()=>{}).finally(()=>setTimeout(poll,5000));
  setTimeout(poll,5000);
 }
};
SLC.save=async()=>{
 if(conflicted){SLC.onStatus('conflict');return}
 if(SLC.busy){SLC.dirty=true;return}
 SLC.busy=true;
 try{
  do{
   SLC.dirty=false;SLC.onStatus('saving');
   const response=await fetch('/api/admin/state',{
    method:'PUT',
    headers:{'Content-Type':'application/json','If-Match':version,'X-SLC-Request':'1'},
    body:JSON.stringify(SLC.state)
   });
   if(response.status===412){conflicted=true;SLC.onStatus('conflict');return}
   if(!response.ok) throw new Error('Gagal menyimpan');
   version=response.headers.get('ETag');
  }while(SLC.dirty);
  SLC.onStatus('saved');
 }catch{SLC.onStatus('error')}
 finally{SLC.busy=false}
};
SLC.shot=id=>SLC.raw(id).shot||'';
SLC.shotUrl=id=>'/api/screenshots/'+encodeURIComponent(id);
SLC.setShot=(k,id)=>{if(!SLC.state.matches.some(m=>m.id===k))return;const r=SLC.state.results[k]=SLC.state.results[k]||{a:null,b:null};r.shot=id||null;
 if(!r.shot&&r.a==null&&r.b==null)delete SLC.state.results[k]};

SLC.normalize=normalize;
if(typeof module!=='undefined') module.exports=SLC;
else window.SLC=SLC;
})();