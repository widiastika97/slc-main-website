(function(){
const TEAMS=[{"id": "hdpe", "name": "HDPE", "short": "HDPE", "tag": "Heavy Duty Project Engineer", "logo": "img/hdpe.webp", "players": [{"pos": "Goldlane", "name": "Ibad", "nick": "BedoeL1824", "c": true}, {"pos": "Midlane", "name": "Bayu Tessa", "nick": "StarDutss", "c": false}, {"pos": "Jungler", "name": "Sang Gede", "nick": "Rezor", "c": false}, {"pos": "Roamer", "name": "Ahok", "nick": "onekhodir", "c": false}, {"pos": "EXPlane", "name": "Dode", "nick": "d'Godhel", "c": false}]}, {"id": "ayce", "name": "AYCE", "short": "AYCE", "tag": "Awas Ya Core Elu Indomaret", "logo": "img/ayce.webp", "players": [{"pos": "Goldlane", "name": "Kaka Dwi Setyawan", "nick": "Onii-chan", "c": false}, {"pos": "Midlane", "name": "Irwan Maulana", "nick": "Fluffy-AF", "c": false}, {"pos": "Jungler", "name": "Denylson Marjana", "nick": "Mas Denylson", "c": true}, {"pos": "Roamer", "name": "Esa Juniarto", "nick": "J U N S", "c": false}, {"pos": "EXPlane", "name": "Theodore Tampung", "nick": "Cosmic", "c": false}]}, {"id": "syn", "name": "Syndicate", "short": "Syndicate", "tag": "Syndicate", "logo": "img/syn.webp", "players": [{"pos": "Goldlane", "name": "Khrisna", "nick": "Inizio", "c": true}, {"pos": "Midlane", "name": "Arik", "nick": "Genetic.", "c": false}, {"pos": "Jungler", "name": "Nabil", "nick": "Camello", "c": false}, {"pos": "Roamer", "name": "Jeril M.", "nick": "Jijayoong", "c": false}, {"pos": "EXPlane", "name": "Apriadi N.K", "nick": "Walkers.ppy", "c": false}]}, {"id": "bt", "name": "Black Thorn", "short": "Black Thorn", "tag": "Inter Spinas, Victoria", "logo": "img/bt.webp", "players": [{"pos": "Goldlane", "name": "Gus Jaka", "nick": "ə-du̇mb", "c": false}, {"pos": "Midlane", "name": "Shinta", "nick": "kiKii", "c": false}, {"pos": "Jungler", "name": "Widi", "nick": "WayAnd", "c": false}, {"pos": "Roamer", "name": "Bima", "nick": "littlemouse", "c": false}, {"pos": "EXPlane", "name": "Bayu", "nick": "Puciny", "c": true}]}, {"id": "xdv", "name": "XDV", "short": "XDV", "tag": "X Division", "logo": "img/xdv.webp", "players": [{"pos": "Goldlane", "name": "Athenk", "nick": "Chains", "c": false}, {"pos": "Midlane", "name": "Kadek Suko", "nick": "Red_Bird", "c": false}, {"pos": "Jungler", "name": "Ade", "nick": "Doubledecker", "c": true}, {"pos": "Roamer", "name": "Cellica", "nick": "CeLo", "c": false}, {"pos": "EXPlane", "name": "Dana/ Prana", "nick": "LalaMarion/ Ki Prana Lewu", "c": false}]}, {"id": "mdr", "name": "Madura", "short": "Madura", "tag": "Mau Duduk Atau Rata?", "logo": "img/mdr.webp", "players": [{"pos": "Goldlane", "name": "Miftah", "nick": "TakMelihat", "c": false}, {"pos": "Midlane", "name": "Vian", "nick": "PUKULL 7", "c": false}, {"pos": "Jungler", "name": "Randy", "nick": "just friends.", "c": false}, {"pos": "Roamer", "name": "Yudha", "nick": "mas yuda", "c": false}, {"pos": "EXPlane", "name": "Gilbert", "nick": "NAPIGA 69", "c": true}]}, {"id": "bbm", "name": "BBM", "short": "BBM", "tag": "Biji Bunga Matahari", "logo": "img/bbm.webp", "players": [{"pos": "Goldlane", "name": "Pieter", "nick": "Whoops", "c": false}, {"pos": "Midlane", "name": "Imani", "nick": "ѕ a т y r", "c": false}, {"pos": "Jungler", "name": "Ramdani", "nick": "ʏαмвяαυ", "c": true}, {"pos": "Roamer", "name": "Rifanda", "nick": "BARANGIN", "c": false}, {"pos": "EXPlane", "name": "Victor", "nick": "138 KudaCuki", "c": false}]}, {"id": "cwp", "name": "Cawapres", "short": "Cawapres", "tag": "Cemangat Walaupun Stress", "logo": "img/cwp.webp", "players": [{"pos": "Goldlane", "name": "Nindy", "nick": "VanGoghzilla", "c": false}, {"pos": "Midlane", "name": "Diar", "nick": "kumisklimis", "c": false}, {"pos": "Jungler", "name": "Indra", "nick": "preacher", "c": false}, {"pos": "Roamer", "name": "Robby", "nick": "obbynson", "c": false}, {"pos": "EXPlane", "name": "Fendik", "nick": "Mahesh", "c": true}]}];
const T=Object.fromEntries(TEAMS.map(t=>[t.id,t]));
let a=TEAMS.map(t=>t.id);const n=a.length,weeks=[];
for(let r=0;r<n-1;r++){const ms=[];for(let i=0;i<n/2;i++)ms.push(r%2?[a[n-1-i],a[i]]:[a[i],a[n-1-i]]);weeks.push(ms);a=[a[0],a[n-1],...a.slice(1,n-1)]}
const SLC={TEAMS,T,weeks,state:{days:{},results:{}},subs:[],onStatus:()=>{}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okScore=r=>!!r&&Number.isInteger(r.a)&&Number.isInteger(r.b)&&r.a>=0&&r.b>=0&&r.a<=2&&r.b<=2&&r.a!==r.b&&(r.a===2||r.b===2);
SLC.esc=esc;SLC.okScore=okScore;
SLC.score=(x,y)=>{const r=SLC.state.results[x+'_'+y];return okScore(r)?{a:r.a,b:r.b}:null};
SLC.raw=(x,y)=>SLC.state.results[x+'_'+y]||{};
SLC.dateIso=d=>(SLC.state.days[d]||{}).date||'';
SLC.date=d=>{const v=SLC.dateIso(d);return v?new Date(v+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):''};
SLC.time=d=>(SLC.state.days[d]||{}).time||'';
SLC.all=()=>{const o=[];weeks.forEach((ms,w)=>ms.forEach(([x,y],i)=>o.push({w,i,d:w*4+i,x,y})));return o};
SLC.next=()=>SLC.all().find(m=>!SLC.score(m.x,m.y))||null;
SLC.doneCount=()=>SLC.all().filter(m=>SLC.score(m.x,m.y)).length;
SLC.table=()=>{const S=Object.fromEntries(TEAMS.map(t=>[t.id,{id:t.id,p:0,w:0,l:0,gw:0,gl:0}]));
 SLC.all().forEach(m=>{const s=SLC.score(m.x,m.y);if(!s)return;const X=S[m.x],Y=S[m.y];X.p++;Y.p++;X.gw+=s.a;X.gl+=s.b;Y.gw+=s.b;Y.gl+=s.a;if(s.a>s.b){X.w++;Y.l++}else{Y.w++;X.l++}});
 return Object.values(S).sort((x,y)=>y.w-x.w||(y.gw-y.gl)-(x.gw-x.gl)||y.gw-x.gw)};
SLC.subscribe=f=>{SLC.subs.push(f);return f};
const emit=()=>SLC.subs.forEach(f=>{try{f()}catch(e){}});
let queue = Promise.resolve();
let pending = 0;
async function refresh() {
  const response = await fetch('/api/state', { cache: 'no-store' });
  if (!response.ok) throw new Error('Gagal membaca data turnamen');
  const state = await response.json();
  if (!pending && JSON.stringify(state) !== JSON.stringify(SLC.state)) {
    SLC.state = state;
    emit();
  }
}
SLC.connect = async () => {
  await refresh();
  setInterval(() => { if (!pending) refresh().catch(() => {}); }, 5000);
};
SLC.write = (url, method, body, type) => {
  pending++;
  const write = async () => {
    SLC.onStatus('saving');
    try {
      const response = await fetch('/api/admin/' + url, {
        method, headers: { 'X-SLC-Request': '1', ...(type && { 'Content-Type': type }) }, body
      });
      if (!response.ok) throw new Error('Gagal menyimpan perubahan');
      SLC.state = await response.json();
      emit();
      SLC.onStatus('saved');
    } catch (error) {
      SLC.onStatus('error');
      emit();
      throw error;
    } finally {
      pending--;
    }
  };
  const request = queue.then(write);
  queue = request.catch(() => {});
  return request;
};
SLC.update = (group, key, field, value) => SLC.write(
  'state', 'PATCH', JSON.stringify({ group, key, field, value }), 'application/json'
);
SLC.shot=(x,y)=>SLC.raw(x,y).shot||'';
SLC.shotUrl=id=>'/api/screenshots/'+encodeURIComponent(id);
if (typeof module !== 'undefined') module.exports = SLC;
else window.SLC = SLC;
})();
