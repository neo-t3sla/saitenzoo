{
/* Anhalten: solange das Menü über einer Lektion liegt, ruhen Tonuhr, Mikrofon und alle laufenden Zeitgeber.
   setTimeout und clearTimeout sind dafür hier im Programm ersetzt. Während der Pause neu gestellte Zeitgeber laufen normal. */
let PAUSED=0;const TM=new Map();let tmN=0;
const tmArm=(k,o)=>{o.at=performance.now();o.h=window.setTimeout(()=>{TM.delete(k);o.f()},o.ms)};
const setTimeout=(f,ms=0)=>{const k=++tmN,o={f,ms:+ms||0};TM.set(k,o);tmArm(k,o);return k};
const clearTimeout=k=>{const o=TM.get(k);if(o){window.clearTimeout(o.h);TM.delete(k)}};
function pause(){if(PAUSED)return;PAUSED=performance.now();TM.forEach(o=>{window.clearTimeout(o.h);o.ms=Math.max(0,o.ms-(PAUSED-o.at));o.z=1});if(ac)ac.suspend().catch(()=>{})}
function unpause(){if(!PAUSED)return;const d=performance.now()-PAUSED;PAUSED=0;if(speakEnd)speakEnd+=d;TM.forEach((o,k)=>{if(o.z){o.z=0;tmArm(k,o)}});wake()}
const S=[
 {n:'E',name:'Emil',k:'ele',f:82.41,c:'#a0704c',d:'#76502f',w:7,tier:'Elefanten'},
 {n:'A',name:'Anni',k:'affe',f:110,c:'#ff9f1c',d:'#cc7600',w:6,tier:'Affen'},
 {n:'D',name:'Dodo',k:'dino',f:146.83,c:'#e6b800',d:'#b38f00',w:5,tier:'Dino'},
 {n:'G',name:'Gina',k:'gir',f:196,c:'#36b865',d:'#23874a',w:4,tier:'Giraffe'},
 {n:'H',name:'Hops',k:'hase',f:246.94,c:'#3a86ff',d:'#2462c6',w:3,tier:'Hasen'},
 {n:'e',name:'Elli',k:'ente',f:329.63,c:'#a35cff',d:'#7a3bd1',w:2,tier:'Ente'}];
const L=[
 {t:'Hallo Saitenzoo',a:0},{t:'Emils Tanz',a:0},{t:'Laut und leise',a:2},{t:'Dick und dünn',a:5},
 {t:'Konzert-Tag',a:1},{t:'Hüpf im Takt',a:3},{t:'Regenbogen',a:4},{t:'Echo-Spiel',a:1},{t:'Emil weckt Elli',a:5},{t:'Großes Konzert',a:0},
 {t:'Finger-Nummern',a:1},{t:'Elli klettert',a:5},{t:'Hops klettert',a:4},{t:'Ton-Treppe',a:3},{t:'Hänschen klein',a:2},{t:'Der erste Griff',a:4},{t:'Noch ein Griff',a:5},{t:'Griff-Wechsel',a:1},{t:'Der große Griff',a:0},{t:'Griffe-Konzert',a:3},{t:'Bald: Mehr Griffe und Lieder',a:2,soon:1}];
const BPM=[40,55,70];
/*VOX*/
const VP=['Das hast du toll gemacht!','Gut gemacht!','Hallo!'];
const S4='Spiel den Griff viermal, dann bekommst du drei Sterne.';
const S3='Wenn du fast alle Töne gleich triffst, bekommst du drei Sterne.';
const INFO=[
 ['Hallo Saitenzoo.','Du lernst die sechs Saiten-Tiere kennen.','Weck alle sechs Tiere auf, dann bekommst du drei Sterne.','Als Nächstes kommt: Hallo Saitenzoo.'],
 ['Emils Tanz.','Du übst das Zupfen mit dem Daumen auf der dicksten Saite.','Zupf achtmal, dann bekommst du drei Sterne.','Als Nächstes kommt: Emils Tanz.'],
 ['Laut und leise.','Du lernst, laut und leise zu spielen.','Spiel sechsmal mit, dann bekommst du drei Sterne.','Als Nächstes kommt: Laut und leise.'],
 ['Dick und dünn.','Du lernst, die dickste und die dünnste Saite zu finden.','Wenn du fast immer gleich die richtige Saite triffst, bekommst du drei Sterne.','Als Nächstes kommt: Dick und dünn.'],
 ['Konzert-Tag.','Heute gibt es nichts Neues, du spielst frei mit der Band.','Spiel einfach mit, dann bekommst du drei Sterne.','Als Nächstes kommt: der Konzert-Tag.'],
 ['Hüpf im Takt.','Du lernst, im Takt zu zupfen.','Triff sechs von acht Schlägen, dann bekommst du drei Sterne.','Als Nächstes kommt: Hüpf im Takt.'],
 ['Regenbogen.','Du spielst alle Saiten nacheinander, von dick nach dünn.','Mal den ganzen Regenbogen, dann bekommst du drei Sterne.','Als Nächstes kommt: der Regenbogen.'],
 ['Echo-Spiel.','Du hörst genau zu und spielst nach.','Wenn du fast alles gleich beim ersten Mal nachspielst, bekommst du drei Sterne.','Als Nächstes kommt: das Echo-Spiel.'],
 ['Emil weckt Elli.','Du spielst dein erstes Lied auf leeren Saiten.','Spiel das Lied bis zum Ende, dann bekommst du drei Sterne.','Als Nächstes kommt dein erstes Lied: Emil weckt Elli.'],
 ['Großes Konzert.','Du zeigst alles, was du in Stufe eins gelernt hast.','Am Ende bekommst du deine Urkunde.','Als Nächstes kommt: das große Konzert mit Urkunde.'],
 ['Finger-Nummern.','Du lernst die Nummern deiner Finger.','Finde achtmal den richtigen Finger, dann bekommst du drei Sterne.','Als Nächstes kommt Stufe zwei: Finger-Nummern.','Tipp hier auf dem Bildschirm auf den gelben Finger. Die Gitarre brauchst du noch nicht.'],
 ['Elli klettert.','Du greifst deine ersten Töne mit einem Finger.',S3,'Als Nächstes kommt: Elli klettert.'],
 ['Hops klettert.','Du greifst Töne auf einer neuen Saite.',S3,'Als Nächstes kommt: Hops klettert.'],
 ['Ton-Treppe.','Du spielst fünf Töne hintereinander, hoch und wieder runter.',S3,'Als Nächstes kommt: die Ton-Treppe.'],
 ['Hänschen klein.','Du spielst ein echtes Lied mit gegriffenen Tönen.','Am Ende bekommst du die Urkunde für Stufe drei.','Als Nächstes kommt ein echtes Lied: Hänschen klein.'],
 ['Der erste Griff.','Du lernst deinen ersten Griff: Mehrere Saiten klingen zusammen.',S4,'Als Nächstes kommt: der erste Griff.'],
 ['Noch ein Griff.','Du lernst den kleinen Griff G.',S4,'Als Nächstes kommt: noch ein Griff.'],
 ['Griff-Wechsel.','Du übst, von einem Griff zum anderen zu wechseln.','Wenn du fast alle Griffe gleich triffst, bekommst du drei Sterne.','Als Nächstes kommt: der Griff-Wechsel.'],
 ['Der große Griff.','Du lernst E-Moll, einen Griff mit allen sechs Saiten.',S4,'Als Nächstes kommt: der große Griff.'],
 ['Griffe-Konzert.','Du spielst alle drei Griffe in einem kleinen Stück.','Am Ende bekommst du deine Urkunde.','Als Nächstes kommt: das Griffe-Konzert mit Urkunde.']];
/* Griffe: nt = klingende Töne [Saite, Feld], fg = Finger [Saite, Feld, Fingernummer] */
const CH={C:{t:'C',nt:[[3,0],[4,1],[5,0]],fg:[[4,1,1]],say:'Griff C. Finger eins ins erste Feld.'},
 G:{t:'G',nt:[[3,0],[4,0],[5,3]],fg:[[5,3,3]],say:'Griff G. Finger drei ins dritte Feld.'},
 Em:{t:'E-Moll',nt:[[0,0],[1,2],[2,2],[3,0],[4,0],[5,0]],fg:[[1,2,2],[2,2,3]],say:'Griff E-Moll. Zwei Finger ins zweite Feld.'}};
const CL=[
 [['C','C','C','C'],'Jetzt kommt dein erster Griff! Bei einem Griff klingen mehrere Saiten zusammen. Das ist der kleine Griff C. Finger eins auf die Saite von Hops ins erste Feld. Dann streich mit dem Daumen über die drei dünnen Saiten.','Das war dein erster Griff! Er heißt C.'],
 [['G','G','G','G'],'Jetzt lernst du den kleinen Griff G. Finger drei auf die Saite von Elli ins dritte Feld. Dann streich über die drei dünnen Saiten.','Jetzt kennst du schon zwei Griffe!'],
 [['C','C','G','G','C','G','C','G'],'Jetzt wechseln wir die Griffe. Das Bild zeigt dir immer den nächsten Griff. Lass dir Zeit beim Umgreifen.','Du kannst Griffe wechseln! Das ist das Schwerste an der Gitarre.'],
 [['Em','Em','Em','Em'],'Jetzt kommt ein großer Griff mit allen sechs Saiten. Er heißt E-Moll. Finger zwei auf die Saite von Anni ins zweite Feld. Finger drei auf die Saite von Dodo ins zweite Feld. Dann streich über alle Saiten.','Wow, das klingt nach einer großen Gitarre!'],
 [['Em','Em','C','C','G','G','C','C','Em','G','C','C'],'Das Griffe-Konzert! Spiel alle drei Griffe nacheinander. Das Bild zeigt dir immer den nächsten Griff. Am Ende gibt es eine Urkunde!','Bravo! Hier ist deine Urkunde.']];
/* Kurs für Jugendliche und Erwachsene: volle Akkorde, Notennamen, sachliche Texte */
const AC={Em:{t:'Em',nt:[[0,0],[1,2],[2,2],[3,0],[4,0],[5,0]],fg:[[1,2,2],[2,2,3]],say:'Akkord E-Moll.'},
 Am:{t:'Am',nt:[[1,0],[2,2],[3,2],[4,1],[5,0]],fg:[[2,2,2],[3,2,3],[4,1,1]],say:'Akkord A-Moll.'},
 C:{t:'C',nt:[[1,3],[2,2],[3,0],[4,1],[5,0]],fg:[[1,3,3],[2,2,2],[4,1,1]],say:'Akkord C-Dur.'},
 G:{t:'G',nt:[[0,3],[1,2],[2,0],[3,0],[4,0],[5,3]],fg:[[0,3,2],[1,2,1],[5,3,3]],say:'Akkord G-Dur.'},
 D:{t:'D',nt:[[2,0],[3,2],[4,3],[5,2]],fg:[[3,2,1],[4,3,3],[5,2,2]],say:'Akkord D-Dur.'}};
const AL=[
 {t:'Die sechs Saiten',n:'00 10 20 30 40 50 50 40 30 20 10 00',txt:"Die Saiten heißen von der dicksten zur dünnsten: E, A, D, G, H, e. Merksatz: Eine alte Dame geht Heringe essen. Spiel jede leere Saite einmal an, erst bis zur dünnsten, dann zurück.",say:['Spiel die sechs leeren Saiten nacheinander an. Die leuchtende Saite ist dran.','Das waren alle sechs Saiten.']},
 {t:'Töne auf H- und e-Saite',n:'40 41 43 50 51 53 51 50 43 41 40',txt:"Mit drei Fingern der Greifhand erreichst du auf den beiden dünnen Saiten sechs Töne: H, C, D auf der H-Saite und E, F, G auf der e-Saite. Greif dicht vor dem Bundstäbchen und drück mit der Fingerkuppe.",say:['Sechs Töne auf den beiden dünnen Saiten. Spiel Ton für Ton.','Gut. Diese sechs Töne reichen schon für viele Melodien.']},
 {t:'C-Dur-Tonleiter',n:'13 20 22 23 30 32 40 41 40 32 30 23 22 20 13',rp:380,txt:"Die C-Dur-Tonleiter über eine Oktave: C, D, E, F, G, A, H, C. Sie beginnt im dritten Feld der A-Saite. Faustregel: Feld eins greift Finger eins, Feld zwei Finger zwei, Feld drei Finger drei.",say:['Die C-Dur-Tonleiter, einmal hoch und wieder runter.','Das war die C-Dur-Tonleiter.']},
 {t:'Melodie: Ode an die Freude',n:'50 50 51 53 53 51 50 43 41 41 43 50 50:1.5 43:.5 43:2 50 50 51 53 53 51 50 43 41 41 43 50 43:1.5 41:.5 41:2',rp:420,txt:"Deine erste Melodie: das Thema aus Beethovens neunter Sinfonie. Es braucht nur fünf Töne auf zwei Saiten.",say:['Eine Melodie von Beethoven. Spiel Ton für Ton.','Hör mal, so klingt dein Lied.']},
 {t:'Akkorde E-Moll und A-Moll',ch:['Em','Em','Em','Am','Am','Am','Em','Am'],txt:"Bei einem Akkord klingen mehrere Saiten zusammen. E-Moll braucht zwei Finger und alle sechs Saiten. A-Moll braucht drei Finger, die dicke E-Saite bleibt stumm. Schlag mit dem Daumen von oben nach unten über die hell gezeigten Saiten.",say:['Zwei Akkorde: E-Moll und A-Moll. Das Bild zeigt dir die Finger.','Zwei Akkorde sitzen.']},
 {t:'Akkorde C-Dur und G-Dur',ch:['C','C','C','G','G','G','C','G'],txt:"C-Dur und G-Dur sind die wichtigsten Dur-Akkorde für die Liedbegleitung. G-Dur ist am Anfang ein weiter Griff. Nimm dir Zeit und achte darauf, dass jede Saite klingt.",say:['Jetzt C-Dur und G-Dur.','C-Dur und G-Dur sitzen.']},
 {t:'D-Dur und Akkordwechsel',ch:['D','D','D','G','D','G','D','Em','D','G'],txt:"D-Dur wird nur auf den vier dünnen Saiten gespielt. Danach übst du den Wechsel: Schau schon beim Anschlag auf den nächsten Akkord und setz alle Finger möglichst gleichzeitig um.",say:['D-Dur, und dann der Wechsel zwischen den Akkorden.','Der Akkordwechsel ist das Wichtigste beim Begleiten.']},
 {t:'Begleitung: G, Em, C, D',ch:['G','G','Em','Em','C','C','D','D','G','G','Em','Em','C','C','D','D'],txt:"Mit der Folge G-Dur, E-Moll, C-Dur, D-Dur lassen sich sehr viele bekannte Lieder begleiten. Spiel jeden Akkord zweimal und wiederhole die Folge.",say:['Die vier Akkorde hintereinander, jeden zweimal.','Mit diesen vier Akkorden kannst du schon viele Lieder begleiten.']}];
const CNOPE='Drück die Finger fest auf die Punkte und streich nochmal.';
const VX=['Drei Sterne!','Zwei Sterne!','Ein Stern!','Und ein neuer Sticker für dein Heft!','Mit Nochmal kannst du drei Sterne holen.','Für heute bist du fertig.','Morgen wartet ein neuer Stein auf dich.','Du hast alles geschafft, was es bis jetzt gibt!','Schau auf die Punkte ganz oben.','Bei jedem Treffer wird ein Punkt gelb.','Spiel so oft, bis alle Punkte gelb sind!'];
/*END*/
/* Lieder auf leeren Saiten am Ende von Stufe 1: Das Kind zupft den Bass, Elli spielt nach jedem Zupfer das nächste Stück der Melodie.
   s = Saite, die das Kind zupft; m = Melodie dazu als Halbtöne über dem hohen A, mit :Länge in Schlägen */
const OPEN1={21:{s:'1010101010100101',m:'0 2|4 0|0 2|4 0|4 5|7:2|4 5|7:2|7:.5 9:.5 7:.5 5:.5|4 0|7:.5 9:.5 7:.5 5:.5|4 0|0 -5|0:2|0 -5|0:2'},
 22:{s:'11112212212211001',m:'0 2|4 5|7:2|7:2|9 9|9 9|7:4|9 9|9 9|7:4|5 5|5 5|4:2|4:2|7 7|7 7|0:4'}};
L[21]={t:'Bruder Jakob',a:1};L[22]={t:'Alle meine Entchen',a:2};
[21,22].forEach(k=>{INFO[k]=[L[k].t+'.','Zupf die leuchtende Saite. Ich warte auf dich.','Spiel das Lied bis zum Ende, dann bekommst du drei Sterne.','Als Nächstes kommt ein Lied: '+L[k].t+'.']});
/* Reihenfolge der Steine. Sterne, Tage und Sticker sind unter der Nummer der Lektion gespeichert. Neue Lektionen bekommen deshalb
   eine neue Nummer am Ende von L und hier ihren Platz, vorhandene Nummern bleiben, wie sie sind. */
/* Stufe 2 bleibt bei Finger 1, Finger 3 kommt erst in Stufe 3 dazu. */
L[23]={t:'Elli ganz oben',a:5};L[24]={t:'Hops ganz oben',a:4};L[25]={t:'Kletterlied',a:3};
INFO[23]=['Elli ganz oben.','Finger drei ins dritte Feld.',S3,'Als Nächstes kommt: Elli ganz oben.'];
INFO[24]=['Hops ganz oben.','Finger drei ins dritte Feld.',S3,'Als Nächstes kommt: Hops ganz oben.'];
INFO[25]=['Kletterlied.','Du spielst ein echtes Lied mit gegriffenen Tönen.','Am Ende bekommst du die Urkunde für Stufe zwei.','Als Nächstes kommt: das Kletterlied.'];
/* Greif-Lektionen, die Kinder bis 7 an zwei Tagen spielen, bevor die nächste aufgeht */
const TWO=[11,12,15,25,23,24,16,13,14,17,18];
const SONG1=[21,22],SEQ=[0,1,2,3,4,5,6,7,8,...SONG1,9,10,11,12,15,25,23,24,16,13,14,17,18,19,20];
const LV=[{n:'Stufe 1 · Hallo Gitarre',sub:'Saiten, Rhythmus, erste Lieder · etwa 2 Wochen',a:0,b:9},{n:'Stufe 2 · Erster Finger',sub:'Nur Finger eins, dazu der erste Griff · etwa 2 Wochen',a:10,b:25},{n:'Stufe 3 · Hoch hinaus',sub:'Finger drei, der Griff G und Hänschen klein · etwa 3 Wochen',a:23,b:14},{n:'Stufe 4 · Griffe wechseln',sub:'Griffwechsel, E-Moll und das Griffe-Konzert · etwa 2 Wochen',a:17,b:19}];
LV.forEach(v=>{v.ks=SEQ.slice(SEQ.indexOf(v.a),SEQ.indexOf(v.b)+1)});
const $=id=>document.getElementById(id);
const INK='#1d2b4f';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* Versionsnummer als Text: nach Version 45 folgt 0.108, danach 0.109 und so weiter */
const VER='0.123';
/* ---------- speicher ---------- */
const DEF={stars:{},day:{},stk:[],tuned:[],set:{tol:10,start:'home',sens:2,speed:0,who:'eltern',perDay:1,lefty:false,voice:true,unlock:false}};
const mkP=p=>{p=Object.assign(JSON.parse(JSON.stringify(DEF)),p||{});p.set=Object.assign({},DEF.set,p.set||{});p.day=p.day||{};if(!p.tolV2){if(p.set.tol===5)p.set.tol=10;p.tolV2=1}if(!p.d2){/* vor Version 0.114: Gespieltes gilt als geübt, die alte Urkunde für Stufe 2 bleibt */p.d2={};Object.keys(p.stars).forEach(k=>p.d2[k]=1);if(p.stk.includes('L14')&&!p.stk.includes('L25'))p.stk.push('L25')}if(!p.id)p.id=Math.random().toString(36).slice(2,10)+Date.now().toString(36);return p};
/* Profile: bis zu 6 in der Familie (Kinder und Große), jedes mit Namen und eigenem Fortschritt */
const MAXP=6;
/* leeres Profil: Einrichtung nie beendet und nichts gespielt. Solche Reste werden nicht behalten. */
const isBlank=p=>!p.onb&&!(p.name||'').trim()&&!['stars','songs','astars','apl'].some(k=>p[k]&&Object.keys(p[k]).length)&&!['stk','tuned','mySongs'].some(k=>p[k]&&p[k].length);
let root=null;try{root=JSON.parse(localStorage.getItem('saitenzoo-v4'))}catch(e){}
let st=null;if(!root||!Array.isArray(root.profiles)||!root.profiles.length){try{st=JSON.parse(localStorage.getItem('saitenzoo-v3'));if(!st){const o=JSON.parse(localStorage.getItem('saitenzoo-v2'));if(o){const mv=m=>{const r={};for(const k in m||{})r[+k>=6?+k+1:k]=m[k];return r};o.stars=mv(o.stars);o.day=mv(o.day);o.stk=(o.stk||[]).map(x=>x==='L6'?'L7':x==='L7'?'L8':x);st=o}}}catch(e){}root={cur:0,profiles:[st||{}]}}
{const cp=root.profiles[root.cur|0],f=root.profiles.filter(p=>p&&!isBlank(p));if(f.length&&f.length<root.profiles.length){root.profiles=f;root.cur=Math.max(0,f.indexOf(cp))}}
root.profiles=root.profiles.slice(0,MAXP).map(mkP);root.cur=Math.min(Math.max(0,root.cur|0),root.profiles.length-1);st=root.profiles[root.cur];
/* Altersgruppen: steuern Tempo, Tageslimit und wie die App fragt */
const GRP=[['k1','4 bis 5 Jahre',4],['k2','6 bis 7 Jahre',6],['k3','8 bis 10 Jahre',8],['teen','11 bis 17 Jahre',12],['adult','Erwachsene (ab 18)',18]];
const grpP=p=>p.set.grp||((p.set.age||5)<=5?'k1':'k2'),bigP=p=>['teen','adult'].includes(grpP(p));
const grpOf=()=>grpP(st);
const isBig=()=>bigP(st);
function setGrp(g){const s=st.set;s.grp=g;s.age=GRP.find(x=>x[0]===g)[2];if(g==='k1'||g==='k2'){s.perDay=1;s.speed=0}else if(g==='k3'){s.perDay=2;s.speed=1;s.who='kind'}else{s.perDay=0;s.speed=2;s.who='kind'}save()}
const pJ=p=>JSON.stringify(p,(k,v)=>k==='mod'?undefined:v),lastJ={};root.profiles.forEach(p=>lastJ[p.id]=pJ(p));
let DEMO=null;
const save=()=>{if(DEMO)return;try{if(st&&st.id){const j=pJ(st);if(j!==lastJ[st.id]){if(lastJ[st.id]!==undefined||!st.mod)st.mod=Date.now();lastJ[st.id]=j;syDirty()}}localStorage.setItem('saitenzoo-v4',JSON.stringify(root))}catch(e){}};
/* Abgleich mit einem privaten GitHub-Repository. Repository-Name und Zugangsschlüssel liegen nur in diesem Browser, nie im Programm und nie in der Sicherungsdatei. */
save();
let SY=null;try{SY=JSON.parse(localStorage.getItem('saitenzoo-sync'))}catch(e){}
let syBusy=false,syT=0,syAgain=false;
const ghOn=()=>!!(SY&&SY.repo&&SY.tok),sySave=()=>{try{SY?localStorage.setItem('saitenzoo-sync',JSON.stringify(SY)):localStorage.removeItem('saitenzoo-sync')}catch(e){}};
const SYF='/contents/saitenzoo-profile.json';
const syApi=(p,o)=>fetch('https://api.github.com/repos/'+SY.repo+p,Object.assign({cache:'no-store'},o,{headers:Object.assign({Accept:'application/vnd.github+json',Authorization:'Bearer '+SY.tok,'X-GitHub-Api-Version':'2022-11-28'},o&&o.headers)}));
const b64e=t=>{const b=new TextEncoder().encode(t);let r='';for(let i=0;i<b.length;i+=0x8000)r+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(r)};
const b64d=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const sySig=d=>d.profiles.map(p=>p.id+':'+(p.mod||0)).join()+'|'+(d.del||[]).slice().sort().join();
async function syGet(){const r=await syApi(SYF);if(r.status===404)return{sha:null,data:null};if(!r.ok)throw r.status;const j=await r.json();let t;if(j.content)t=b64d(j.content);else{const r2=await syApi(SYF,{headers:{Accept:'application/vnd.github.raw+json'}});if(!r2.ok)throw r2.status;t=await r2.text()}let d=null;try{const o=JSON.parse(t);if(o&&o.app==='saitenzoo'&&o.data&&Array.isArray(o.data.profiles))d=o.data}catch(e){}return{sha:j.sha,data:d}}
/* übernimmt aus o jeden höheren Sternestand nach w */
const mx=(w,o)=>{let c=false;['stars','astars'].forEach(k=>{const a=o[k];if(!a||typeof a!=='object')return;w[k]=w[k]||{};for(const i in a)if((+a[i]||0)>(+w[k][i]||0)){w[k][i]=a[i];c=true}});return c};
function syMerge(rem){const del=new Set([...(root.del||[]),...(Array.isArray(rem.del)?rem.del:[])]),curId=st.id,m=new Map();let ch=false;
 root.profiles.forEach(p=>m.set(p.id,p));
 rem.profiles.forEach(p=>{if(!p||typeof p!=='object'||!p.id)return;const l=m.get(p.id);if(!l){const q=mkP(p);m.set(q.id,q);lastJ[q.id]=pJ(q);ch=true}
  else if((p.mod||0)>(l.mod||0)){const q=mkP(p);if(mx(q,l))q.mod=Date.now();m.set(q.id,q);lastJ[q.id]=pJ(q);ch=true}
  else if((p.mod||0)<(l.mod||0)&&mx(l,p)){l.mod=Date.now();lastJ[l.id]=pJ(l);ch=true}});
 let ps=[...m.values()].filter(p=>!del.has(p.id));if(ps.length!==m.size)ch=true;{const full=ps.filter(p=>!isBlank(p)||(scr==='on'&&p.id===curId));if(full.length&&full.length!==ps.length){ps.forEach(p=>{if(!full.includes(p))delete lastJ[p.id]});ps=full;ch=true}}if(!ps.length){ps=[st];del.delete(st.id)}
 root.profiles=ps.slice(0,MAXP);root.del=[...del].slice(-40);
 if(ch){let i=root.profiles.findIndex(p=>p.id===curId);if(i<0)i=0;useProfile(i);try{if(scr==='who')who();else if(scr==='home')home();else if(scr==='par')parents();else if(scr==='hello'&&root.profiles.some(p=>p.onb))start()}catch(e){}}
 return ch}
/* Familienkonto auf einem eigenen Supabase-Server. Adresse und öffentlicher Schlüssel (publishable key) dürfen im Programm stehen, der Zugriff ist durch Zeilenschutz auf das eigene Konto begrenzt. */
const SBC={url:'',key:''};
let SBX=null,AU=null,sbRec=false;try{SBX=JSON.parse(localStorage.getItem('saitenzoo-server'))}catch(e){}try{AU=JSON.parse(localStorage.getItem('saitenzoo-auth'))}catch(e){}
const auSave=()=>{try{AU?localStorage.setItem('saitenzoo-auth',JSON.stringify(AU)):localStorage.removeItem('saitenzoo-auth')}catch(e){}};
const sbBase=()=>SBC.url?SBC:SBX&&SBX.url&&SBX.key?SBX:null,sbHome=()=>location.origin+location.pathname;
async function sbAuth(path,body,tok,method){const c=sbBase();let r;try{r=await fetch(c.url+'/auth/v1/'+path,{method:method||'POST',cache:'no-store',headers:Object.assign({apikey:c.key,'Content-Type':'application/json'},tok?{Authorization:'Bearer '+tok}:{}),body:body?JSON.stringify(body):undefined})}catch(e){throw{st:0}}
 let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw{st:r.status,code:String(j.error_code||j.code||j.error||''),msg:String(j.msg||j.error_description||j.message||'')};return j}
const sbSess=j=>{if(!j||!j.access_token)return false;AU=Object.assign({},AU||{},{email:j.user&&j.user.email||AU&&AU.email||'',at:j.access_token,rt:j.refresh_token,exp:Date.now()+((+j.expires_in||3600)-60)*1000});delete AU.err;auSave();return true};
async function sbTok(){if(!AU||!AU.rt)throw 401;if(Date.now()<AU.exp)return AU.at;try{sbSess(await sbAuth('token?grant_type=refresh_token',{refresh_token:AU.rt}))}catch(e){if(e.st>=400&&e.st<500){AU.at=AU.rt=null;auSave();throw 401}throw 0}return AU.at}
async function sbRest(q,o){const c=sbBase(),t=await sbTok();let r;try{r=await fetch(c.url+'/rest/v1/saitenzoo_familie'+q,Object.assign({cache:'no-store'},o,{headers:{apikey:c.key,Authorization:'Bearer '+t,'Content-Type':'application/json',Prefer:'return=representation'}}))}catch(e){throw 0}
 if(r.status===401){AU.exp=0;auSave()}if(r.status===404)throw 'tab';return r}
const BK={
 sb:{get:async()=>{const r=await sbRest('?select=data,rev');if(!r.ok)throw r.status;const a=await r.json();if(!a.length)return{sha:null,data:null};const d=a[0].data;return{sha:a[0].rev|0,data:d&&Array.isArray(d.profiles)?d:null}},
  put:async(d,sha)=>{const r=sha==null?await sbRest('',{method:'POST',body:JSON.stringify({data:d,rev:1})}):await sbRest('?rev=eq.'+sha,{method:'PATCH',body:JSON.stringify({data:d,rev:sha+1})});if(r.status===409)return 'again';if(!r.ok)throw r.status;const a=await r.json();return a.length?true:'again'}},
 gh:{get:()=>syGet(),put:async(d,sha)=>{const r=await syApi(SYF,{method:'PUT',body:JSON.stringify(Object.assign({message:'Saitenzoo Abgleich',content:b64e(JSON.stringify({app:'saitenzoo',v:4,saved:new Date().toISOString(),data:d}))},sha?{sha}:{}))});if(r.ok)return true;if(r.status===409||r.status===422)return 'again';throw r.status}}};
const syMode=()=>sbBase()&&AU&&AU.rt?'sb':ghOn()?'gh':null,syOn=()=>!!syMode(),syS=md=>md==='sb'?AU:SY;
const syErr=e=>e===401?"Der Zugangsschlüssel ist ungültig oder abgelaufen.":e===403||e===404?"Kein Zugriff auf das Repository. Bitte Namen und Rechte des Zugangsschlüssels prüfen.":e==='pub'?"Das Repository ist öffentlich. Die Daten der Kinder werden nur in ein privates Repository übertragen.":"Keine Verbindung zu GitHub. Die App versucht es später noch einmal.";
const acErr=e=>e===401?"Die Anmeldung ist abgelaufen. Bitte neu anmelden.":e==='tab'?"Die Datenbank ist noch nicht eingerichtet. Bitte das Skript aus der Anleitung im Supabase-SQL-Editor ausführen.":e===413||e===400?"Die Daten sind zu groß für den Server.":e===403?"Der Server erlaubt den Zugriff nicht. Bitte das Skript aus der Anleitung prüfen.":"Keine Verbindung zum Server. Die App versucht es später noch einmal.";
async function syNow(){const md=syMode();if(!md)return false;if(syBusy){syAgain=true;return false}syBusy=true;clearTimeout(syT);syT=0;const S=syS(md);let ok=false;
 try{for(let n=0;;n++){const g=await BK[md].get();if(g.data)syMerge(g.data);if(g.data&&sySig(g.data)===sySig(root))break;
   if(await BK[md].put({profiles:root.profiles,del:root.del||[]},g.sha)===true)break;if(n>=2)throw 0}
  S.last=Date.now();delete S.err;ok=true;try{localStorage.setItem('saitenzoo-v4',JSON.stringify(root))}catch(e){}}
 catch(e){S.err=typeof e==='number'||e==='pub'||e==='tab'?e:0}
 md==='sb'?auSave():sySave();syBusy=false;if(typeof syShow==='function')syShow();if(syAgain){syAgain=false;syDirty()}return ok}
function syDirty(){if(!syOn())return;clearTimeout(syT);syT=setTimeout(syNow,8000)}
document.addEventListener('visibilitychange',()=>{const md=syMode();if(!md)return;if(document.hidden){if(syT){clearTimeout(syT);syT=0;syNow()}}else if(Date.now()-(syS(md).last||0)>120000)syNow()});
/* Rückkehr aus einer E-Mail (Bestätigung oder neues Passwort): Anmeldedaten stehen hinter dem # der Adresse */
async function sbHash(){const h=location.hash;if(!/access_token=|error_code=/.test(h)||!sbBase())return;const q=new URLSearchParams(h.slice(1));try{history.replaceState(null,'',sbHome())}catch(e){}
 if(q.get('error_code')){AU=Object.assign({},AU||{},{note:q.get('error_code')==='otp_expired'?"Der Link aus der E-Mail ist abgelaufen oder wurde schon benutzt. Bitte neu anfordern.":"Der Link aus der E-Mail hat nicht funktioniert."});auSave();return}
 sbSess({access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_in:q.get('expires_in')});try{const u=await sbAuth('user',null,AU.at,'GET');AU.email=u.email||AU.email;auSave()}catch(e){}
 if(q.get('type')==='recovery')sbRec=true;else AU.note="Die E-Mail-Adresse ist bestätigt und das Gerät ist angemeldet.";auSave()}
let syShow=null;
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pname=i=>(root.profiles[i].name||'').trim()||({adult:'Erwachsen',teen:'Jugendlich'}[grpP(root.profiles[i])]||'Kind')+' '+(i+1);
/* Vornamen, die Grady sprechen kann: Name → [Start, Dauer] für „Mia!“ und „Hallo Mia!“ in names-grady.mp3 */
const NDUR=619.522,NIX={"Mia":[0.7,0.57,1.97,0.815],"Emma":[3.485,0.495,4.68,0.79],"Hannah":[6.17,0.515,7.385,0.825],"Emilia":[8.91,0.71,10.32,0.975],"Sophia":[11.995,0.745,13.441,0.955],"Lina":[15.096,0.59,16.386,0.805],"Mila":[17.891,0.595,19.186,0.835],"Ella":[20.721,0.475,21.896,0.81],"Lea":[23.406,0.565,24.671,0.795],"Clara":[26.166,0.66,27.526,0.925],"Marie":[29.151,0.615,30.466,0.8],"Leni":[31.966,0.61,33.277,0.81],"Lia":[34.787,0.585,36.072,0.805],"Ida":[37.577,0.495,38.772,0.83],"Frieda":[40.302,0.64,41.642,0.875],"Charlotte":[43.217,0.73,44.647,0.925],"Mathilda":[46.272,0.755,47.727,0.975],"Luisa":[49.402,0.69,50.792,0.895],"Anna":[52.387,0.475,53.562,0.81],"Lena":[55.072,0.605,56.377,0.815],"Emily":[57.892,0.54,59.132,0.865],"Leonie":[60.697,0.67,62.068,0.91],"Amelie":[63.678,0.565,64.943,0.875],"Nora":[66.518,0.645,67.863,0.845],"Johanna":[69.408,0.66,70.768,0.92],"Maja":[72.388,0.63,73.718,0.875],"Lotta":[75.293,0.605,76.598,0.835],"Greta":[78.133,0.62,79.453,0.93],"Paula":[81.083,0.57,82.353,0.89],"Laura":[83.943,0.63,85.273,0.885],"Sarah":[86.858,0.675,88.233,0.895],"Lara":[89.829,0.64,91.169,0.875],"Nele":[92.744,0.6,94.044,0.855],"Malia":[95.599,0.68,96.979,0.9],"Juna":[98.579,0.59,99.869,0.86],"Lilly":[101.429,0.545,102.674,0.775],"Thea":[104.149,0.54,105.389,0.86],"Romy":[106.949,0.605,108.254,0.87],"Zoe":[109.824,0.58,111.104,0.845],"Ava":[112.649,0.535,113.884,0.875],"Elisa":[115.46,0.655,116.815,0.925],"Merle":[118.44,0.64,119.78,0.875],"Pia":[121.355,0.51,122.565,0.835],"Isabella":[124.1,0.75,125.55,1.035],"Victoria":[127.285,0.85,128.835,1.08],"Helena":[130.615,0.64,131.955,0.945],"Elena":[133.6,0.645,134.945,0.94],"Alma":[136.585,0.55,137.836,0.865],"Tilda":[139.401,0.565,140.666,0.88],"Marlene":[142.246,0.745,143.691,0.925],"Carla":[145.316,0.58,146.596,0.88],"Lotte":[148.176,0.565,149.441,0.825],"Martha":[150.966,0.65,152.316,0.895],"Rosalie":[153.911,0.68,155.291,0.96],"Melina":[156.951,0.7,158.352,0.93],"Finja":[159.981,0.62,161.301,0.9],"Stella":[162.901,0.65,164.251,0.87],"Luna":[165.822,0.59,167.112,0.845],"Lucy":[168.657,0.61,169.967,0.855],"Mira":[171.522,0.61,172.832,0.875],"Hanna":[174.407,0.51,175.617,0.785],"Sophie":[177.102,0.699,178.501,0.87],"Sofia":[180.071,0.68,181.451,0.9],"Maya":[183.051,0.575,184.326,0.79],"Lilli":[185.816,0.545,187.061,0.755],"Antonia":[188.516,0.75,189.966,1.01],"Josephine":[191.676,0.78,193.156,1.035],"Katharina":[194.891,0.765,196.357,1.03],"Annika":[198.087,0.6,199.387,0.865],"Carlotta":[200.952,0.7,202.352,0.95],"Elif":[204.002,0.62,205.322,0.85],"Leyla":[206.872,0.61,208.182,0.82],"Aylin":[209.702,0.68,211.082,0.915],"Amira":[212.697,0.68,214.077,0.935],"Ronja":[215.712,0.645,217.057,0.86],"Fiona":[218.617,0.68,219.997,0.905],"Jule":[221.602,0.58,222.882,0.81],"Julia":[224.392,0.645,225.737,0.88],"Jana":[227.318,0.605,228.623,0.835],"Svea":[230.158,0.665,231.523,0.855],"Smilla":[233.078,0.65,234.428,0.845],"Pauline":[235.973,0.685,237.358,0.945],"Elli":[239.003,0.475,240.178,0.77],"Magdalena":[241.648,0.86,243.208,1.045],"Valentina":[244.953,0.865,246.518,1.065],"Olivia":[248.283,0.67,249.654,0.94],"Amy":[251.293,0.53,252.524,0.81],"Emely":[254.034,0.555,255.289,0.85],"Marla":[256.839,0.615,258.154,0.83],"Elsa":[259.684,0.585,260.969,0.84],"Karla":[262.509,0.58,263.789,0.86],"Selma":[265.349,0.655,266.704,0.855],"Robin":[268.259,0.6,269.559,0.845],"Noah":[271.104,0.555,272.36,0.79],"Matteo":[273.85,0.69,275.24,0.885],"Elias":[276.825,0.78,278.305,1.03],"Finn":[280.035,0.54,281.275,0.8],"Leon":[282.775,0.62,284.095,0.84],"Theo":[285.635,0.535,286.87,0.82],"Paul":[288.39,0.54,289.63,0.795],"Emil":[291.125,0.61,292.435,0.835],"Henry":[293.97,0.57,295.24,0.82],"Ben":[296.76,0.53,297.99,0.745],"Luca":[299.435,0.58,300.716,0.825],"Louis":[302.241,0.69,303.631,0.89],"Felix":[305.221,0.75,306.671,0.99],"Jonas":[308.361,0.745,309.806,0.96],"Liam":[311.466,0.595,312.761,0.82],"Anton":[314.281,0.62,315.601,0.9],"Jakob":[317.201,0.64,318.541,0.895],"Oskar":[320.136,0.575,321.411,0.855],"Luis":[322.966,0.71,324.376,0.895],"Max":[325.971,0.65,327.321,0.865],"Milan":[328.887,0.675,330.262,0.895],"Leo":[331.857,0.565,333.122,0.775],"Lukas":[334.597,0.725,336.022,0.945],"Jonah":[337.667,0.635,339.002,0.845],"Moritz":[340.547,0.76,342.007,0.995],"David":[343.702,0.705,345.107,0.905],"Maximilian":[346.712,1.0,348.413,1.21],"Julian":[350.323,0.715,351.738,0.983],"Niklas":[353.421,0.725,354.846,0.96],"Tim":[356.506,0.485,357.691,0.755],"Tom":[359.146,0.505,360.351,0.755],"Jan":[361.806,0.55,363.056,0.735],"Erik":[364.491,0.6,365.791,0.875],"Samuel":[367.366,0.705,368.771,0.875],"Carl":[370.346,0.545,371.592,0.78],"Karl":[373.072,0.55,374.322,0.79],"Mats":[375.812,0.66,377.172,0.835],"Lio":[378.707,0.565,379.972,0.76],"Levi":[381.432,0.575,382.707,0.76],"Jona":[384.167,0.605,385.472,0.805],"Elia":[386.977,0.645,388.322,0.84],"Malte":[389.862,0.625,391.187,0.805],"Hannes":[392.692,0.665,394.057,0.89],"Fabian":[395.647,0.77,397.117,0.99],"Simon":[398.807,0.67,400.178,0.825],"Philipp":[401.703,0.54,402.943,0.675],"Alexander":[404.318,0.81,405.828,1.03],"Jannik":[407.558,0.62,408.878,0.805],"Linus":[410.383,0.735,411.818,0.905],"Mika":[413.423,0.625,414.748,0.795],"Adam":[416.243,0.605,417.548,0.885],"Ole":[419.133,0.505,420.338,0.79],"Bruno":[421.828,0.6,423.128,0.815],"Fritz":[424.643,0.65,425.993,0.855],"Johann":[427.548,0.68,428.928,0.88],"Johannes":[430.508,0.795,432.003,0.975],"Konstantin":[433.679,0.91,435.289,1.14],"Vincent":[437.129,0.765,438.594,0.91],"Raphael":[440.204,0.76,441.664,0.955],"Daniel":[443.319,0.635,444.654,0.885],"Benjamin":[446.239,0.715,447.654,0.96],"Julius":[449.314,0.82,450.834,0.995],"Lennard":[452.529,0.66,453.889,0.835],"Lenny":[455.424,0.555,456.68,0.725],"Till":[458.105,0.48,459.285,0.725],"Nico":[460.71,0.62,462.03,0.79],"Rafael":[463.52,0.79,465.01,0.96],"Joshua":[466.67,0.63,468.0,0.89],"Aaron":[469.59,0.625,470.915,0.9],"Jonathan":[472.515,0.76,473.975,0.985],"Lian":[475.66,0.6,476.96,0.805],"Kian":[478.465,0.595,479.761,0.855],"Emir":[481.316,0.615,482.631,0.82],"Ali":[484.151,0.53,485.381,0.8],"Mohammed":[486.881,0.725,488.306,0.92],"Yusuf":[489.926,0.53,491.156,0.75],"Can":[492.606,0.56,493.866,0.755],"Pepe":[495.321,0.55,496.571,0.81],"Toni":[498.081,0.57,499.352,0.805],"Piet":[500.857,0.5,502.057,0.755],"Fiete":[503.512,0.59,504.802,0.78],"Bo":[506.282,0.5,507.482,0.685],"Joris":[508.867,0.745,510.312,0.955],"Nils":[511.967,0.7,513.367,0.855],"Lasse":[514.922,0.58,516.202,0.765],"Jasper":[517.667,0.635,519.003,0.825],"Kilian":[520.528,0.66,521.888,0.95],"Florian":[523.538,0.81,525.048,1.033],"Tobias":[526.781,0.825,528.306,1.02],"Sebastian":[530.026,0.83,531.556,1.015],"Michael":[533.271,0.61,534.581,0.83],"Thomas":[536.111,0.675,537.486,0.915],"Stefan":[539.101,0.695,540.496,0.9],"Kevin":[542.096,0.535,543.331,0.82],"Marc":[544.851,0.62,546.171,0.805],"Marco":[547.676,0.67,549.046,0.865],"Mario":[550.611,0.71,552.021,0.875],"Peter":[553.597,0.535,554.832,0.79],"Otto":[556.322,0.53,557.552,0.79],"Oscar":[559.042,0.575,560.317,0.85],"Arthur":[561.867,0.59,563.157,0.805],"Theodor":[564.662,0.745,566.107,0.92],"Leopold":[567.727,0.855,569.282,1.02],"Valentin":[571.002,0.835,572.537,1.015],"Lars":[574.252,0.71,575.662,0.86],"Sam":[577.222,0.615,578.537,0.76],"Ilyas":[579.997,0.69,581.387,0.965],"Malik":[583.052,0.645,584.398,0.82],"Jannis":[585.918,0.73,587.348,0.9],"Yannick":[588.948,0.63,590.278,0.81],"Noel":[591.788,0.63,593.118,0.795],"Milo":[594.613,0.63,595.943,0.8],"Mio":[597.443,0.58,598.723,0.735],"Nick":[600.158,0.505,601.363,0.705],"Lionel":[602.768,0.695,604.163,0.89],"Charlie":[605.753,0.575,607.028,0.835],"Frida":[608.563,0.62,609.883,0.82],"Sina":[611.404,0.575,612.679,0.775],"Nina":[614.154,0.575,615.429,0.76],"Kim":[616.889,0.485,618.074,0.749]};const NAMEN=Object.keys(NIX);
const fixName=v=>{v=v.trim().slice(0,20);return NAMEN.find(x=>x.toLowerCase()===v.toLowerCase())||(v?v[0].toUpperCase()+v.slice(1):'')};
const nameKey=()=>{const n=(st.name||'').trim().toLowerCase();return n?NAMEN.find(x=>x.toLowerCase()===n)||'':''};
/* ---------- tiere ---------- */
function ani(i,mood='calm'){
 const s=S[i],c=s.c,d=s.d;let back='',pre='',post='',mouth=true;
 if(s.k==='ele'){back=`<ellipse cx="20" cy="62" rx="21" ry="28" fill="${d}"/><ellipse cx="100" cy="62" rx="21" ry="28" fill="${d}"/><ellipse cx="22" cy="62" rx="12" ry="17" fill="#e9c3a5"/><ellipse cx="98" cy="62" rx="12" ry="17" fill="#e9c3a5"/>`;
  post=`<g class="mouth trunk"><path d="M53 70 Q52 96 42 104 Q46 112 53 107 Q67 96 67 70Z" fill="${c}" stroke="${d}" stroke-width="3"/></g>`;mouth=false}
 if(s.k==='affe'){back=`<circle cx="18" cy="60" r="15" fill="${d}"/><circle cx="102" cy="60" r="15" fill="${d}"/><circle cx="18" cy="60" r="8" fill="#ffe3c4"/><circle cx="102" cy="60" r="8" fill="#ffe3c4"/>`;pre=`<ellipse cx="60" cy="80" rx="27" ry="19" fill="#ffe3c4"/>`}
 if(s.k==='dino'){back=`<path d="M38 34 46 8 56 28ZM54 27 62 0 70 27ZM66 28 76 8 84 35Z" fill="${d}"/>`;pre=`<circle cx="34" cy="92" r="4" fill="${d}"/><circle cx="88" cy="90" r="5" fill="${d}"/>`}
 if(s.k==='gir'){back=`<path d="M46 34 40 8M74 34 80 8" stroke="${d}" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="8" r="7" fill="${d}"/><circle cx="80" cy="8" r="7" fill="${d}"/>`;pre=`<circle cx="34" cy="90" r="6" fill="${d}" opacity=".6"/><circle cx="88" cy="88" r="7" fill="${d}" opacity=".6"/><circle cx="82" cy="38" r="5" fill="${d}" opacity=".6"/><circle cx="36" cy="40" r="4" fill="${d}" opacity=".6"/>`}
 if(s.k==='hase'){back=`<ellipse cx="44" cy="16" rx="11" ry="27" fill="${c}"/><ellipse cx="76" cy="16" rx="11" ry="27" fill="${c}"/><ellipse cx="44" cy="17" rx="5" ry="18" fill="#ffc2d1"/><ellipse cx="76" cy="17" rx="5" ry="18" fill="#ffc2d1"/>`}
 if(s.k==='ente'){back=`<path d="M58 28q-8-16 4-22q-2 10 6 22z" fill="${d}"/>`;mouth=false;
  post=mood==='happy'?`<g class="mouth beak"><ellipse cx="60" cy="78" rx="19" ry="7" fill="#ffb020" stroke="#c97f00" stroke-width="2"/><ellipse cx="60" cy="90" rx="15" ry="6" fill="#ffb020" stroke="#c97f00" stroke-width="2"/></g>`:`<g class="mouth beak"><ellipse cx="60" cy="82" rx="19" ry="8" fill="#ffb020" stroke="#c97f00" stroke-width="2"/></g>`}
 let eyes='',m='';const E=[46,74];
 if(mood==='happy')eyes=E.map(x=>`<path d="M${x-7} 60q7-10 14 0" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('');
 else if(mood==='low')eyes=E.map(x=>`<path d="M${x-7} 56q7 7 14 0" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('')+`<text x="96" y="30" font-size="20" font-weight="800" fill="${INK}" font-family="sans-serif">z</text><text x="106" y="16" font-size="14" font-weight="800" fill="${INK}" font-family="sans-serif">z</text>`;
 else if(mood==='high')eyes=`<g class="eye" style="animation-delay:-${i*.7}s">`+E.map(x=>`<circle cx="${x}" cy="56" r="10" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="${x}" cy="54" r="4.5" fill="${INK}"/>`).join('')+'</g>';
 else eyes=`<g class="eye" style="animation-delay:-${i*.7}s">`+E.map(x=>`<circle cx="${x}" cy="58" r="6.5" fill="${INK}"/><circle cx="${x+2}" cy="56" r="2.2" fill="#fff"/>`).join('')+'</g>';
 if(mouth){m=mood==='happy'?`<path d="M46 78q14 20 28 0z" fill="#6b2a3a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`:mood==='low'?`<path d="M51 86q4-3 9 0t9 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:mood==='high'?`<circle cx="60" cy="84" r="6" fill="#6b2a3a" stroke="${INK}" stroke-width="2.5"/>`:`<path d="M50 80q10 9 20 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
 return `<svg class="ani" viewBox="0 -12 120 132" role="img" aria-label="${s.name}">${back}<ellipse cx="60" cy="110" rx="34" ry="6" fill="#0002"/><circle cx="60" cy="64" r="40" fill="${c}"/><path d="M30 44a40 40 0 0 1 26-18" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none" stroke-linecap="round"/>${pre}<circle cx="34" cy="74" r="6.5" fill="#ff8fa3" opacity=".6"/><circle cx="86" cy="74" r="6.5" fill="#ff8fa3" opacity=".6"/>${eyes}${m?`<g class="mouth">${m}</g><ellipse class="tm" cx="60" cy="84" rx="9" ry="8" fill="#6b2a3a" stroke="${INK}" stroke-width="2.5"/>`:''}${post}</svg>`}
const STARP='<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z"';
const STAR=(on=true)=>`<svg viewBox="0 0 24 24">${STARP} fill="${on?'#ffd23f':'none'}" stroke="${on?'#b38600':'#9fb3cc'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
/* Kostüme für die Band: Sterne sammeln schaltet nacheinander ein Kostüm frei */
const COST=[{n:'Zylinder',need:2,say:'Emil hat einen Zylinder bekommen!',g:`<g transform="rotate(-8 60 20)"><ellipse cx="60" cy="24" rx="26" ry="6" fill="#1d2b4f"/><rect x="44" y="-6" width="32" height="30" rx="4" fill="#1d2b4f"/><rect x="44" y="14" width="32" height="6" fill="#a35cff"/><rect x="48" y="-3" width="5" height="16" rx="2.5" fill="#fff" opacity=".18"/></g>`},
 {n:'Schleife',need:6,say:'Anni hat eine Schleife bekommen!',g:`<g transform="translate(86 30) rotate(18)"><path d="M0 0-16-10Q-20 0-16 10ZM0 0 16-10Q20 0 16 10Z" fill="#ff5fa2" stroke="#1d2b4f" stroke-width="2.5" stroke-linejoin="round"/><circle r="5" fill="#ff8fc0" stroke="#1d2b4f" stroke-width="2.5"/></g>`},
 {n:'Sonnenbrille',need:10,say:'Dodo hat eine Sonnenbrille bekommen!',g:`<g><path d="M33 52h54" stroke="#1d2b4f" stroke-width="4"/><rect x="32" y="49" width="26" height="17" rx="8" fill="#1d2b4f"/><rect x="62" y="49" width="26" height="17" rx="8" fill="#1d2b4f"/><path d="M37 54l7-2M67 54l7-2" stroke="#7fd6ff" stroke-width="3" stroke-linecap="round"/></g>`},
 {n:'Krone',need:15,say:'Gina hat eine Krone bekommen!',g:`<g><path d="M40 28 36 6 50 18 60 2 70 18 84 6 80 28Z" fill="#ffd23f" stroke="#b38600" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="20" r="3.5" fill="#a35cff"/><circle cx="47" cy="23" r="2.5" fill="#3a86ff"/><circle cx="73" cy="23" r="2.5" fill="#36b865"/></g>`},
 {n:'Fliege',need:21,say:'Hops hat eine Fliege bekommen!',g:`<g transform="translate(60 103)"><path d="M0 0-15-9V9ZM0 0 15-9V9Z" fill="#ff9f1c" stroke="#1d2b4f" stroke-width="2.5" stroke-linejoin="round"/><circle r="4.5" fill="#ffd23f" stroke="#1d2b4f" stroke-width="2.5"/></g>`},
 {n:'Kopfhörer',need:28,say:'Elli hat Kopfhörer bekommen!',g:`<g><path d="M24 62a36 36 0 0 1 72 0" fill="none" stroke="#1d2b4f" stroke-width="6" stroke-linecap="round"/><rect x="14" y="56" width="16" height="24" rx="7" fill="#36b865" stroke="#1d2b4f" stroke-width="2.5"/><rect x="90" y="56" width="16" height="24" rx="7" fill="#36b865" stroke="#1d2b4f" stroke-width="2.5"/></g>`}];
const totStars=()=>{let n=0;[st.stars,st.songs,st.beat,st.astars,st.quiz].forEach(o=>{for(const k in o||{})n+=+o[k]||0});return n};
const costN=()=>{const t=totStars();return COST.filter(c=>t>=c.need).length};
const dress=(i,svg,extra='')=>{const own=i<costN()?COST[i].g:'';return own||extra?svg.replace(/<\/svg>$/,own+extra+'</svg>'):svg};
const MOON=`<svg class="moon" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#1d2b4f"/><path d="M24 9a11 11 0 1 0 8 17A9 9 0 0 1 24 9z" fill="#ffd23f"/></svg>`;
function head(i){const pos=[[0,3],[0,2],[0,1],[1,1],[1,2],[1,3]];const l=st.set.lefty;
 let g=`<path d="M38 140 L34 20 Q60 4 86 20 L82 140Z" fill="#c98a4b" stroke="${INK}" stroke-width="3"/>`;
 pos.forEach(([side,row],k)=>{const y=20+row*30,x=side?96:24,x0=side?82:38;const X=l?120-x:x,X0=l?120-x0:x0;
  g+=`<line x1="${X0}" y1="${y}" x2="${X}" y2="${y}" stroke="${INK}" stroke-width="3"/><circle cx="${X}" cy="${y}" r="${k===i?13:9}" fill="${k===i?S[k].c:'#f3efe6'}" stroke="${INK}" stroke-width="3"/>`});
 return `<svg viewBox="0 0 120 150">${g}</svg>`}
const ICON={
 snail:`<svg viewBox="0 0 64 64"><path d="M6 52h44q8 0 10-8l-6 2" fill="#3ec46d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="36" r="16" fill="#ff9f1c" stroke="${INK}" stroke-width="3"/><path d="M30 36a6 6 0 1 1 6-6" fill="none" stroke="${INK}" stroke-width="3"/><path d="M52 44V30M56 44l4-12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`,
 cheetah:`<svg viewBox="0 0 64 64"><circle cx="16" cy="16" r="8" fill="#e6b800" stroke="${INK}" stroke-width="3"/><circle cx="48" cy="16" r="8" fill="#e6b800" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="36" r="24" fill="#ffd23f" stroke="${INK}" stroke-width="3"/><circle cx="18" cy="30" r="3" fill="${INK}"/><circle cx="46" cy="28" r="3" fill="${INK}"/><circle cx="44" cy="48" r="3" fill="${INK}"/><circle cx="25" cy="34" r="3.5" fill="${INK}"/><circle cx="39" cy="34" r="3.5" fill="${INK}"/><path d="M28 44q4 4 8 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`};
/* ---------- audio ---------- */
let ac,touched=false,quitted=false,wakeFail=0,lastCT=-1,stall=0;const wake=()=>{try{if(!PAUSED&&ac&&ac.state!=='running'){const r=ac.resume();if(r&&r.catch)r.catch(()=>{})}}catch(e){}};
/* iPhone: Ton auch bei Stummschalter und über den Lautsprecher, wenn das Mikrofon läuft */
/* nur auf iPhone und iPad: auf dem Mac kann das Umschalten in Safari die laufende Tonausgabe unterbrechen */
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const audioMode=m=>{if(!isIOS)return;try{if(navigator.audioSession&&navigator.audioSession.type!==m)navigator.audioSession.type=m}catch(e){}};audioMode('playback');
const A=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();ac.onstatechange=()=>audioBadge()}wake();return ac};
/* Ton-Wächter: Browser halten den Ton manchmal an oder die Ausgabe bleibt hängen (Gerätewechsel, Ruhezustand, Mikrofon-Freigabe).
   Jede Berührung weckt ihn. Hilft das nicht oder steht die Ton-Uhr still, wird die Tonausgabe neu aufgebaut. */
function rebuildAudio(){if(quitted)return;try{ac&&ac.close()}catch(e){}ac=null;vSrc=[];vG=null;speakEnd=0;lastCT=-1;stall=0;A();try{if(mic.on&&mic.rehook)mic.rehook()}catch(e){}}
function audioBadge(){const b=$('unmute');if(b)b.hidden=quitted||!!PAUSED||!(touched&&ac&&ac.state!=='running')}
let unlocked=null;const unlock=()=>{try{const a=A();if(unlocked===a)return;unlocked=a;const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(e){}};
['pointerdown','keydown','touchend'].forEach(ev=>document.addEventListener(ev,()=>{touched=true;if(quitted||PAUSED)return;unlock();if(ac&&ac.state!=='running'){if(wakeFail>=2||ac.state==='closed'){wakeFail=0;rebuildAudio()}else{wakeFail++;wake()}}else wakeFail=0;setTimeout(audioBadge,600)},true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!quitted){wake();setTimeout(audioBadge,600)}});
setInterval(()=>{audioBadge();if(quitted||!ac||document.hidden)return;if(ac.state==='running'){if(ac.currentTime===lastCT){if(++stall>=2)rebuildAudio()}else stall=0;lastCT=ac.currentTime}},2000);
/* Bildschirm anlassen, solange die App offen ist. Der Browser nimmt die Sperre beim Wegwischen der App (und manchmal im
   Energiesparmodus) zurück, deshalb wird sie bei jeder Rückkehr, bei Berührung und alle 15 Sekunden erneuert. */
let WL=null,wlBusy=false,wlErr=false;
async function keepAwake(){if(quitted||document.hidden||WL||wlBusy)return;if(!navigator.wakeLock){wlErr=true;return wlShow()}wlBusy=true;
 try{const l=await navigator.wakeLock.request('screen');wlErr=false;if(quitted)l.release();else if(!l.released){WL=l;l.addEventListener('release',()=>{if(WL===l)WL=null;keepAwake()})}}catch(e){wlErr=!document.hidden}wlBusy=false;wlShow()}
function wlOff(){const l=WL;WL=null;try{if(l)l.release().catch(()=>{})}catch(e){}}
function wlShow(){const e=$('wlTxt');if(e)e.textContent=wlErr?'Der Bildschirm lässt sich hier nicht wach halten. Bitte den Energiesparmodus ausschalten, das Gerät aktualisieren oder in den Geräte-Einstellungen eine längere Zeit bis zur Bildschirmsperre wählen.':'Der Bildschirm bleibt an, solange die App offen ist.'}
document.addEventListener('visibilitychange',()=>keepAwake());['pointerup','keydown'].forEach(ev=>document.addEventListener(ev,()=>keepAwake(),true));setInterval(()=>keepAwake(),15000);keepAwake();
const kc={};
function ksBuf(f){if(kc[f])return kc[f];const a=A(),sr=a.sampleRate,len=Math.floor(sr*2.4),b=a.createBuffer(1,len,sr),y=b.getChannelData(0);
 const N=sr/f-.5,Ni=Math.floor(N),fr=N-Ni;for(let n=0;n<Ni+2;n++)y[n]=(Math.random()*2-1)*.5;
 for(let n=1;n<Ni+2;n++)y[n]=.5*(y[n]+y[n-1]);
 for(let n=Ni+2;n<len;n++){const a1=y[n-Ni]*(1-fr)+y[n-Ni-1]*fr,a2=y[n-Ni-1]*(1-fr)+y[n-Ni-2]*fr;y[n]=.996*.5*(a1+a2)}
 return kc[f]=b}
function playF(f,when=0,vol=.7){const a=A(),src=a.createBufferSource(),g=a.createGain();src.buffer=ksBuf(Math.round(f*100)/100);g.gain.value=vol;src.connect(g).connect(a.destination);const t=a.currentTime+when;src.start(t);mic.mute(t+1.1)}
function playStr(i,when=0,vol=.7,quiet){const a=A(),src=a.createBufferSource(),g=a.createGain();src.buffer=ksBuf(S[i].f);g.gain.value=vol;src.connect(g).connect(a.destination);const t=a.currentTime+when;src.start(t);if(!quiet)mic.mute(t+1.1);setTimeout(()=>vib(i),when*1000)}
function tone(f,t,d=.15,type='triangle',v=.25,att=.01){const a=A(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
function jingle(){const a=A(),t=a.currentTime+.02;[523,659,784,1047].forEach((f,k)=>tone(f,t+k*.11,.3));mic.mute(t+.8)}
function blip(){const a=A();tone(880,a.currentTime,.12,'sine',.2)}
function click(t,acc){tone(acc?1200:900,t,.06,'sine',.35)}
/* ---------- sprache ---------- */
let curSay='',vox=null;
const vScore=v=>{const n=v.name;let s=0;if(/^de(-|_)DE/i.test(v.lang))s+=10;if(/Natural|Neural|Online/i.test(n))s+=60;if(/Premium|Enhanced|Erweitert|Siri/i.test(n))s+=45;if(/Google/i.test(n))s+=30;if(/Anna|Petra|Helena|Katja|Seraphina|Amala|Vicki|Marlene|Sandy|Shelley/i.test(n))s+=15;if(/Compact|eSpeak|Hedda|Stefan|Grandma|Grandpa|Rocko|Eddy|Reed|Flo/i.test(n))s-=25;return s};
const deVoices=()=>window.speechSynthesis?speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang)).sort((a,b)=>vScore(b)-vScore(a)):[];
function pickVoice(){const vs=deVoices();vox=vs.find(v=>v.name===st.set.voiceName)||vs[0]||null}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
let sayT=0,sayWait=null;
/* Grady-Stimme: vorab erzeugte Ansagen (Higgsfield, ElevenLabs v4) in einer Datei, Satz für Satz */
const VIX={"Alle Tiere sind wach!":[0.5,1.445],"Alle sechs Tiere klingen richtig.":[2.445,2.085],"Als Nächstes kommt Stufe zwei: Finger-Turnen.":[5.03,3.16],"Als Nächstes kommt dein erstes Lied: Emil weckt Elli.":[8.69,3.615],"Als Nächstes kommt ein echtes Lied: Hänschen klein.":[12.805,3.315],"Als Nächstes kommt: Dick und dünn.":[16.621,2.36],"Als Nächstes kommt: Elli klettert.":[19.481,2.37],"Als Nächstes kommt: Emils Tanz.":[22.351,2.44],"Als Nächstes kommt: Hallo Saitenzoo.":[25.291,2.505],"Als Nächstes kommt: Hops klettert.":[28.296,2.34],"Als Nächstes kommt: Hüpf im Takt.":[31.136,2.36],"Als Nächstes kommt: Laut und leise.":[33.996,2.575],"Als Nächstes kommt: das Echo-Spiel.":[37.071,2.335],"Als Nächstes kommt: das große Konzert mit Urkunde.":[39.906,3.385],"Als Nächstes kommt: der Konzert-Tag.":[43.792,2.4],"Als Nächstes kommt: der Regenbogen.":[46.692,2.315],"Als Nächstes kommt: die Ton-Treppe.":[49.507,2.18],"Am Ende bekommst du deine Urkunde.":[52.187,2.21],"Am Ende bekommst du die Urkunde für Stufe zwei.":[54.897,2.875],"Am Ende der Stufe bekommst du eine Urkunde.":[58.272,2.455],"Am Ende gibt es eine Urkunde!":[61.227,1.795],"Andersrum drehen!":[63.522,1.18],"Andersrum drehen, lockerer!":[65.203,1.985],"Anni ist jetzt dein Tier.":[67.688,1.7],"Anni ist zu hoch und piepst.":[69.888,1.94],"Anni ist zu tief und brummt.":[72.328,2.175],"Anni klingt richtig und spielt jetzt in der Band!":[75.003,2.91],"Anni spielt einen Rhythmus, du klatschst oder zupfst ihn nach.":[78.413,3.66],"Anni will tanzen!":[82.573,1.34],"Bei jedem Treffer wird ein Punkt gelb.":[84.413,2.415],"Bei jedem Zupfer tanzt Emil.":[87.328,2.075],"Bravo!":[89.904,0.84],"Da fehlt noch was.":[91.244,1.175],"Dann höre ich deine Gitarre.":[92.919,1.54],"Dann ist es vielleicht der falsche Wirbel.":[94.959,2.155],"Dann tipp auf den Haken.":[97.614,1.52],"Das bist du!":[99.634,1.03],"Das ganze Lied!":[101.164,1.385],"Das große Konzert!":[103.049,1.54],"Das hast du toll gemacht!":[105.09,1.64],"Das ist Anni, die dickste Saite.":[107.23,2.385],"Das ist Anni, die dünnste Saite.":[110.115,2.235],"Das ist Anni, sie leuchtet.":[112.85,2.2],"Das ist Dodo, die dickste Saite.":[115.55,2.34],"Das ist Dodo, die dünnste Saite.":[118.39,2.205],"Das ist Dodo, sie leuchtet.":[121.095,2.29],"Das ist Elli, die dickste Saite.":[123.885,2.335],"Das ist Elli, die dünnste Saite.":[126.72,2.19],"Das ist Elli, sie leuchtet.":[129.411,2.235],"Das ist Emil, die dickste Saite.":[132.146,2.385],"Das ist Emil, die dünnste Saite.":[135.031,2.22],"Das ist Emil, sie leuchtet.":[137.751,2.3],"Das ist Emil.":[140.551,1.13],"Das ist Gina, die dickste Saite.":[142.181,2.33],"Das ist Gina, die dünnste Saite.":[145.011,2.195],"Das ist Gina, sie leuchtet.":[147.706,2.265],"Das ist Hops, die dickste Saite.":[150.472,2.28],"Das ist Hops, die dünnste Saite.":[153.252,2.145],"Das ist Hops, sie leuchtet.":[155.897,2.23],"Das ist deine linke Hand.":[158.627,1.64],"Das ist deine rechte Hand.":[160.767,1.68],"Das ist der Mittelfinger.":[162.947,1.405],"Das ist der Ringfinger.":[164.852,1.305],"Das ist der Zeigefinger.":[166.658,1.51],"Das ist der kleine Finger.":[168.668,1.5],"Das kommt bald!":[170.668,1.023],"Das war Anni.":[172.191,1.075],"Das war Dodo.":[173.766,1.125],"Das war Elli.":[175.391,1.03],"Das war Emil.":[176.921,1.1],"Das war Gina.":[178.521,1.035],"Das war Hops.":[180.056,1.095],"Das war ein bisschen viel.":[181.651,1.475],"Dein Heft ist noch leer.":[183.627,1.365],"Deine Finger sind bereit zum Greifen.":[185.492,2.17],"Deine linke Hand hält den Hals.":[188.162,1.85],"Deine rechte Hand hält den Hals.":[190.512,1.795],"Der lange Hals zeigt zur linken Seite.":[192.807,2.235],"Der lange Hals zeigt zur rechten Seite.":[195.542,2.285],"Dick und dünn.":[198.327,1.145],"Die Band ist komplett!":[199.972,1.62],"Die Band spielt Musik.":[202.093,1.525],"Die Gitarre schläft jetzt.":[204.118,1.515],"Die Schnecke ist schön langsam.":[206.133,2.095],"Die Ton-Treppe!":[208.728,1.09],"Die dickste Saite ist oben, ganz nah bei deinem Kinn.":[210.318,3.285],"Die dünnste Saite ist unten.":[214.103,1.865],"Dodo ist jetzt dein Tier.":[216.468,1.675],"Dodo ist zu hoch und piepst.":[218.643,2.065],"Dodo ist zu tief und brummt.":[221.209,2.25],"Dodo klingt richtig und spielt jetzt in der Band!":[223.959,3.08],"Dodo schläft.":[227.539,1.18],"Dreh den Wirbel etwa eine Viertelumdrehung, fester.":[229.219,3.06],"Dreh den Wirbel etwa eine Viertelumdrehung, lockerer.":[232.779,3.085],"Dreh den Wirbel etwa eine ganze Umdrehung, fester.":[236.364,3.06],"Dreh den Wirbel etwa eine ganze Umdrehung, lockerer.":[239.924,3.118],"Dreh den Wirbel etwa eine halbe Umdrehung, fester.":[243.542,3.35],"Dreh den Wirbel etwa eine halbe Umdrehung, lockerer.":[247.393,3.44],"Dreh den Wirbel nur ein winziges Stück, fester.":[251.333,3.245],"Dreh den Wirbel nur ein winziges Stück, lockerer.":[255.078,3.225],"Drei Sterne!":[258.803,1.135],"Dreimal!":[260.438,0.88],"Drück den Finger fest auf den leuchtenden Punkt und zupf nochmal.":[261.818,3.71],"Drück fest und zupf!":[266.028,1.535],"Drück gleich neben das Metallstäbchen, dann klingt es schön.":[268.063,3.18],"Du bist ein Echo-Profi!":[271.744,1.83],"Du greifst Töne auf einer neuen Saite.":[274.074,2.275],"Du greifst deine ersten Töne mit einem Finger.":[276.849,2.585],"Du hast Hänschen klein gespielt!":[279.934,1.915],"Du hast Stufe 1 geschafft!":[282.349,1.745],"Du hast alles geschafft, was es bis jetzt gibt!":[284.594,2.69],"Du hast schon 1 Sticker gesammelt!":[287.784,1.98],"Du hast schon 10 Sticker gesammelt!":[290.264,2.08],"Du hast schon 11 Sticker gesammelt!":[292.845,2.0],"Du hast schon 2 Sticker gesammelt!":[295.345,2.045],"Du hast schon 3 Sticker gesammelt!":[297.89,2.0],"Du hast schon 4 Sticker gesammelt!":[300.39,2.005],"Du hast schon 5 Sticker gesammelt!":[302.895,2.05],"Du hast schon 6 Sticker gesammelt!":[305.445,1.97],"Du hast schon 7 Sticker gesammelt!":[307.915,2.075],"Du hast schon 8 Sticker gesammelt!":[310.49,1.985],"Du hast schon 9 Sticker gesammelt!":[312.976,2.035],"Du hörst genau zu und spielst nach.":[315.511,2.52],"Du kannst alles andere nochmal spielen.":[318.531,2.285],"Du kannst alles nochmal spielen.":[321.316,1.86],"Du kannst jetzt Töne greifen.":[323.676,1.71],"Du kannst laut und leise!":[325.886,2.08],"Du kennst die dicke und die dünne Saite!":[328.466,2.335],"Du lernst die Nummern deiner Finger.":[331.301,1.745],"Du lernst die sechs Saiten-Tiere kennen.":[333.547,2.24],"Du lernst, die dickste und die dünnste Saite zu finden.":[336.287,3.395],"Du lernst, im Takt zu zupfen.":[340.182,1.965],"Du lernst, laut und leise zu spielen.":[342.647,2.665],"Du spielst alle Saiten nacheinander, von dick nach dünn.":[345.812,3.595],"Du spielst dein erstes Lied auf leeren Saiten.":[349.907,2.83],"Du spielst ein echtes Lied mit gegriffenen Tönen.":[353.237,3.025],"Du spielst fünf Töne hintereinander, hoch und wieder runter.":[356.762,3.7],"Du zeigst alles, was du in Stufe eins gelernt hast.":[360.963,3.0],"Du übst das Zupfen mit dem Daumen auf der dicksten Saite.":[364.463,3.22],"Echo-Spiel!":[368.183,0.91],"Echo-Spiel.":[369.593,0.88],"Ein Regenbogen aus Musik!":[370.973,2.005],"Ein Stern!":[373.478,0.91],"Ein echtes Lied: Hänschen klein.":[374.888,2.61],"Ein großes und ein kleines Tier.":[377.998,2.31],"Elli ist ganz oben!":[380.809,1.635],"Elli ist jetzt dein Tier.":[382.944,1.75],"Elli ist zu hoch und piepst.":[385.194,1.955],"Elli ist zu tief und brummt.":[387.649,2.18],"Elli klettert!":[390.329,1.205],"Elli klettert.":[392.034,1.175],"Elli klingt richtig und spielt jetzt in der Band!":[393.709,3.035],"Emil hat getanzt wie nie!":[397.244,1.9],"Emil ist jetzt dein Tier.":[399.644,1.72],"Emil ist zu hoch und piepst.":[401.864,2.02],"Emil ist zu tief und brummt.":[404.385,2.17],"Emil klingt richtig und spielt jetzt in der Band!":[407.055,3.1],"Emil tanzt gern!":[410.655,1.395],"Emil weckt Elli.":[412.55,1.315],"Emil wohnt ganz oben auf der dicksten Saite.":[414.365,3.13],"Emils Tanz.":[417.995,1.215],"Er wohnt auf der dicken Saite oben.":[419.71,2.105],"Er wohnt auf der dicksten Saite, ganz oben.":[422.315,2.68],"Er wohnt auf der dicksten Saite.":[425.495,1.83],"Erst klatschen wir.":[427.826,1.185],"Erst zählen wir bis vier.":[429.511,1.485],"Erst üben: Zupf eine Saite, dann hüpft der Ball auf Gina.":[431.496,4.04],"Es gibt kein Falsch!":[436.036,1.35],"Fast!":[437.886,0.66],"Finde achtmal den richtigen Finger, dann bekommst du drei Sterne.":[439.046,3.77],"Finger drei ins dritte Feld.":[443.316,1.89],"Finger eins ins erste Feld.":[445.706,1.93],"Finger zwei ins zweite Feld.":[448.136,2.02],"Finger-Turnen!":[450.656,1.03],"Finger-Turnen.":[452.186,1.01],"Folge der leuchtenden Saite mit dem Finger bis zu ihrem Wirbel.":[453.696,3.52],"Für heute bist du fertig.":[457.716,1.595],"Für heute hast du alles Neue geschafft.":[459.811,2.27],"Ganz sanft, wie eine Feder.":[462.581,2.165],"Gina ist jetzt dein Tier.":[465.246,1.65],"Gina ist zu hoch und piepst.":[467.397,2.006],"Gina ist zu tief und brummt.":[469.902,2.3],"Gina klingt richtig und spielt jetzt in der Band!":[472.702,3.005],"Großes Konzert.":[476.207,1.235],"Gut gemacht!":[477.943,0.865],"Halbzeit!":[479.308,0.835],"Hallo Saitenzoo.":[480.643,1.2],"Hallo!":[482.343,0.555],"Hallo, ich bin Anni!":[483.398,1.3],"Hallo, ich bin Dodo!":[485.198,1.36],"Hallo, ich bin Elli!":[487.058,1.325],"Hallo, ich bin Emil!":[488.883,1.445],"Hallo, ich bin Gina!":[490.828,1.395],"Hallo, ich bin Hops!":[492.724,1.37],"Halt die Gitarre etwas näher.":[494.594,1.595],"Halte die Gitarre wie ein Baby im Arm.":[496.689,2.325],"Heute gibt es nichts Neues, du spielst frei mit der Band.":[499.514,3.15],"Hier ist deine Urkunde.":[503.164,1.23],"Hoch und wieder runter!":[504.894,1.455],"Hops ist jetzt dein Tier.":[506.849,1.605],"Hops ist oben angekommen!":[508.954,1.67],"Hops ist zu hoch und piepst.":[511.124,2.055],"Hops ist zu tief und brummt.":[513.68,2.22],"Hops klettert!":[516.4,1.125],"Hops klettert.":[518.025,1.125],"Hops klingt richtig und spielt jetzt in der Band!":[519.65,2.845],"Hänschen klein.":[522.995,1.06],"Hör gut zu.":[524.555,0.91],"Hör mal, deine Ton-Treppe.":[525.965,1.64],"Hör mal, so klingt dein Lied.":[528.105,1.88],"Hör mal, so klingt es.":[530.485,1.661],"Hör nochmal.":[532.647,0.81],"Hör nochmal: Anni.":[533.957,1.385],"Hör nochmal: Dodo.":[535.842,1.51],"Hör nochmal: Elli.":[537.852,1.39],"Hör nochmal: Emil.":[539.742,1.48],"Hör nochmal: Gina.":[541.722,1.48],"Hör nochmal: Hops.":[543.702,1.46],"Hüpf im Takt!":[545.662,1.13],"Hüpf im Takt.":[547.292,1.165],"Ich bin die Stimme vom Saitenzoo.":[548.958,1.93],"Ich hab dich nicht gut gehört.":[551.388,1.48],"Ich höre zu!":[553.368,0.91],"Ich spiele ein Tier, du spielst es nach.":[554.778,2.58],"Ich warte auf dich.":[557.858,1.13],"Jede Saite ist ein Tier.":[559.488,1.775],"Jede Saite malt eine Farbe.":[561.763,2.005],"Jeder Finger hat eine Nummer.":[564.268,1.795],"Jetzt du!":[566.564,0.765],"Jetzt geht es los mit Spielen.":[567.829,1.74],"Jetzt greifen wir auf der Saite von Hops, eine Saite höher als Elli.":[570.069,4.05],"Jetzt mit Takt.":[574.619,1.2],"Jetzt mit Tönen!":[576.319,1.245],"Jetzt ohne Finger.":[578.064,1.312],"Jetzt stimmen wir zusammen die Gitarre.":[579.876,2.04],"Jetzt streich mit dem Daumen über alle Saiten auf einmal, von oben nach unten.":[582.417,4.74],"Juhu!":[587.657,0.795],"Juhu, dein erster Ton!":[588.952,2.05],"Klatsch oder zupf nach.":[591.502,1.65],"Klingt deine Saite genauso?":[593.652,1.62],"Konzert-Tag!":[595.772,1.17],"Konzert-Tag.":[597.442,1.17],"Laut und leise.":[599.112,1.4],"Leg die Gitarre auf dein Bein.":[601.012,1.665],"Mal den ganzen Regenbogen, dann bekommst du drei Sterne.":[603.178,3.49],"Mama oder Papa dreht am Wirbel, du zupfst.":[607.168,3.115],"Mama oder Papa dreht am Wirbel, und du zupfst.":[610.783,3.37],"Mama oder Papa, dreht den Wirbel etwa eine Viertelumdrehung, fester.":[614.653,4.355],"Mama oder Papa, dreht den Wirbel etwa eine Viertelumdrehung, lockerer.":[619.508,4.395],"Mama oder Papa, dreht den Wirbel etwa eine ganze Umdrehung, fester.":[624.403,4.34],"Mama oder Papa, dreht den Wirbel etwa eine ganze Umdrehung, lockerer.":[629.243,4.465],"Mama oder Papa, dreht den Wirbel etwa eine halbe Umdrehung, fester.":[634.208,4.63],"Mama oder Papa, dreht den Wirbel etwa eine halbe Umdrehung, lockerer.":[639.339,4.785],"Mama oder Papa, dreht den Wirbel nur ein winziges Stück, fester.":[644.624,4.345],"Mama oder Papa, dreht den Wirbel nur ein winziges Stück, lockerer.":[649.469,4.3],"Mit Nochmal kannst du drei Sterne holen.":[654.269,2.425],"Mit dem Daumen der linken Hand zupfst du über dem runden Loch.":[657.194,3.385],"Mit dem Daumen der rechten Hand zupfst du über dem runden Loch.":[661.079,3.355],"Mit ihr greifst du die Töne.":[664.934,1.655],"Mit Üben wird es immer leichter.":[667.089,2.025],"Morgen geht es hier weiter!":[669.615,1.47],"Morgen wartet ein neuer Stein auf dich.":[671.585,2.175],"Morgen wartet ein neuer Stein.":[674.26,1.85],"Nimm den Finger weg und zupf die leuchtende Saite.":[676.61,2.685],"Noch ein bisschen lauter!":[679.795,1.425],"Noch leiser.":[681.72,0.925],"Nochmal?":[683.145,0.685],"Nur noch ein winziges Stück.":[684.33,1.67],"Probier die leuchtende Saite!":[686.501,1.545],"Regenbogen!":[688.546,1.04],"Regenbogen.":[690.086,1.03],"Richtig so, weiter!":[691.616,1.56],"Sammle Sterne.":[693.676,1.045],"Schau auf die Punkte ganz oben.":[695.221,1.821],"Schön, dass du da bist.":[697.542,1.365],"Setz dich hin.":[699.407,0.845],"Sie wohnt auf der dünnen Saite unten.":[700.752,2.25],"So hältst du die Gitarre.":[703.503,1.45],"Spiel Anni nach.":[705.453,1.21],"Spiel Dodo nach.":[707.163,1.25],"Spiel Elli nach.":[708.913,1.24],"Spiel Emil nach.":[710.653,1.365],"Spiel Gina nach.":[712.518,1.27],"Spiel Hops nach.":[714.288,1.195],"Spiel Ton für Ton.":[715.983,1.56],"Spiel das Lied bis zum Ende, dann bekommst du drei Sterne.":[718.043,3.425],"Spiel einfach mit, dann bekommst du drei Sterne.":[721.968,2.73],"Spiel immer das große Tier.":[725.198,1.925],"Spiel sechsmal mit, dann bekommst du drei Sterne.":[727.623,3.125],"Spiel so oft, bis alle Punkte gelb sind!":[731.249,2.885],"Spiel und sammle Sticker!":[734.634,1.855],"Spiel zuerst den Stein davor.":[736.989,1.93],"Spiel, was du magst!":[739.419,1.455],"Stopp!":[741.374,0.54],"Such dir ein Tier aus.":[742.414,1.5],"Super gehüpft!":[744.414,1.255],"Super!":[746.169,0.87],"Super, weiter so!":[747.54,1.7],"Tipp auf Finger drei.":[749.74,1.36],"Tipp auf Finger eins.":[751.6,1.475],"Tipp auf Finger vier.":[753.575,1.355],"Tipp auf Finger zwei.":[755.43,1.392],"Tipp auf Zuhören.":[757.322,1.675],"Tipp auf dein Tier.":[759.497,1.265],"Tipp auf den gelben Finger.":[761.262,1.52],"Tipp auf den leuchtenden Stein!":[763.283,1.895],"Tipp auf die leuchtende Saite!":[765.678,1.825],"Toll gegriffen.":[768.003,1.015],"Toll!":[769.518,0.645],"Ton-Treppe.":[770.663,0.725],"Triff sechs von acht Schlägen, dann bekommst du drei Sterne.":[771.888,3.465],"Und ein neuer Sticker für dein Heft!":[775.853,2.0],"Unser erstes Lied: Emil weckt Elli.":[778.353,2.685],"Viel zu hoch.":[781.538,1.19],"Was für ein Konzert!":[783.228,1.58],"Weck alle sechs Tiere auf, dann bekommst du drei Sterne.":[785.308,3.535],"Weiter so!":[789.344,0.9],"Wenn du einen Finger auf die Saite drückst, wird der Ton höher.":[790.744,3.225],"Wenn du fast alle Töne gleich triffst, bekommst du drei Sterne.":[794.469,3.8],"Wenn du fast alles gleich beim ersten Mal nachspielst, bekommst du drei Sterne.":[798.769,4.655],"Wenn du fast immer gleich die richtige Saite triffst, bekommst du drei Sterne.":[803.924,4.42],"Wenn du fertig bist, tipp auf Los geht's.":[808.844,2.975],"Wer spielt heute?":[812.319,1.11],"Wie schnell willst du?":[813.93,1.135],"Willkommen im Saitenzoo.":[815.565,1.79],"Willst du stimmen oder spielen?":[817.855,1.845],"Wir steigen fünf Töne hoch und wieder runter.":[820.2,2.775],"Wir suchen Anni, die dritte Saite von oben.":[823.475,2.905],"Wir suchen Anni, die erste Saite von oben.":[826.88,2.915],"Wir suchen Anni, die fünfte Saite von oben.":[830.295,2.91],"Wir suchen Anni, die sechste Saite von oben.":[833.705,2.895],"Wir suchen Anni, die vierte Saite von oben.":[837.1,2.88],"Wir suchen Anni, die zweite Saite von oben.":[840.481,2.92],"Wir suchen Dodo, die dritte Saite von oben.":[843.901,2.89],"Wir suchen Dodo, die erste Saite von oben.":[847.291,2.93],"Wir suchen Dodo, die fünfte Saite von oben.":[850.721,2.95],"Wir suchen Dodo, die sechste Saite von oben.":[854.171,2.905],"Wir suchen Dodo, die vierte Saite von oben.":[857.576,2.9],"Wir suchen Dodo, die zweite Saite von oben.":[860.976,2.93],"Wir suchen Elli, die dritte Saite von oben.":[864.406,2.85],"Wir suchen Elli, die erste Saite von oben.":[867.757,2.905],"Wir suchen Elli, die fünfte Saite von oben.":[871.162,2.92],"Wir suchen Elli, die sechste Saite von oben.":[874.582,2.91],"Wir suchen Elli, die vierte Saite von oben.":[877.992,2.89],"Wir suchen Elli, die zweite Saite von oben.":[881.382,2.92],"Wir suchen Emil, die dritte Saite von oben.":[884.802,2.94],"Wir suchen Emil, die erste Saite von oben.":[888.242,2.983],"Wir suchen Emil, die fünfte Saite von oben.":[891.726,2.935],"Wir suchen Emil, die sechste Saite von oben.":[895.161,2.855],"Wir suchen Emil, die vierte Saite von oben.":[898.516,2.915],"Wir suchen Emil, die zweite Saite von oben.":[901.931,2.92],"Wir suchen Gina, die dritte Saite von oben.":[905.351,2.835],"Wir suchen Gina, die erste Saite von oben.":[908.686,2.875],"Wir suchen Gina, die fünfte Saite von oben.":[912.062,2.89],"Wir suchen Gina, die sechste Saite von oben.":[915.452,2.88],"Wir suchen Gina, die vierte Saite von oben.":[918.832,2.87],"Wir suchen Gina, die zweite Saite von oben.":[922.202,2.885],"Wir suchen Hops, die dritte Saite von oben.":[925.587,2.735],"Wir suchen Hops, die erste Saite von oben.":[928.822,2.83],"Wir suchen Hops, die fünfte Saite von oben.":[932.152,2.825],"Wir suchen Hops, die sechste Saite von oben.":[935.477,2.805],"Wir suchen Hops, die vierte Saite von oben.":[938.783,2.78],"Wir suchen Hops, die zweite Saite von oben.":[942.063,2.8],"Wo ist Elli, die kleine Ente?":[945.363,2.05],"Wo ist Emil, der große Elefant?":[947.913,2.365],"Wow!":[950.778,0.915],"Wow, du rockst!":[952.193,1.84],"Wow, genau im Takt!":[954.533,2.11],"Wunderschön!":[957.143,1.095],"Zeig der Band alles, was du kannst: dicke und dünne Saiten, laut und leise, Regenbogen.":[958.739,6.615],"Zupf achtmal, dann bekommst du drei Sterne.":[965.854,2.815],"Zupf die Saiten nacheinander, von der dicksten oben bis zur dünnsten unten.":[969.169,4.995],"Zupf die dritte Saite von oben.":[974.664,2.06],"Zupf die erste Saite von oben.":[977.224,2.0],"Zupf die fünfte Saite von oben.":[979.724,2.01],"Zupf die leuchtende Saite.":[982.234,1.73],"Zupf die sechste Saite von oben.":[984.464,2.02],"Zupf die vierte Saite von oben.":[986.984,1.96],"Zupf die zweite Saite von oben.":[989.444,2.025],"Zupf ganz, ganz leise, dann träumt er schön.":[991.969,3.49],"Zupf immer wieder, während gedreht wird.":[995.959,2.41],"Zupf immer, wenn der Ball landet.":[998.869,1.985],"Zupf laut!":[1001.354,1.035],"Zupf mal die dicke Saite!":[1002.889,1.47],"Zupf mit dem Daumen die dickste Saite oben.":[1004.86,2.64],"Zupf mit dem Daumen jede Saite einmal und weck alle Tiere auf!":[1008.0,4.085],"Zupf sie mit dem Daumen!":[1012.585,1.405],"Zupf so viele Saiten, wie du magst.":[1014.49,2.19],"Zupf viermal, so langsam du willst.":[1017.18,2.585],"Zwei Sterne!":[1020.265,1.055],"Ändert sich der Ton beim Drehen nicht?":[1021.82,1.93],"Ich bin Anni!":[1024.25,0.95],"Ich bin Dodo!":[1025.7,1.055],"Ich bin Elli!":[1027.255,0.95],"Ich bin Emil!":[1028.705,1.075],"Ich bin Gina!":[1030.28,1.005],"Ich bin Hops!":[1031.786,1.025],"Das hast du toll gemacht,":[1033.311,1.615],"Dein Heft ist noch leer,":[1035.426,1.265],"Fast,":[1037.191,0.68],"Für heute hast du alles Neue geschafft,":[1038.371,2.265],"Gut gemacht,":[1041.136,0.815],"Juhu,":[1042.451,0.795],"Juhu, dein erster Ton,":[1043.746,2.095],"So hältst du die Gitarre,":[1046.341,1.415],"Spiel, was du magst,":[1048.257,1.31],"Super,":[1050.066,0.78],"Super, weiter so,":[1051.347,1.635],"Tipp auf den leuchtenden Stein,":[1053.482,1.895],"Toll,":[1055.877,0.505],"Weiter geht es!":[1056.882,1.055],"Weiter geht es,":[1058.437,1.085],"Weiter so,":[1060.022,0.85],"Wow,":[1061.372,0.85],"Wow, du rockst,":[1062.722,1.805],"Wunderschön,":[1065.028,1.045],"Bis bald im Saitenzoo.":[1066.573,1.875],"Tschüss!":[1068.948,0.635],"Tschüss,":[1070.083,0.57],"Das Liederbuch!":[1071.153,1.155],"Ein Lied aus dem Liederbuch.":[1072.808,1.632],"Geschafft!":[1074.94,0.835],"Such dir ein Lied aus.":[1076.275,1.39],"Als Nächstes kommt Stufe drei: der erste Griff.":[1078.165,3.245],"Als Nächstes kommt: das Griffe-Konzert mit Urkunde.":[1081.91,3.295],"Als Nächstes kommt: der Griff-Wechsel.":[1085.705,2.27],"Als Nächstes kommt: der große Griff.":[1088.475,2.445],"Als Nächstes kommt: noch ein Griff.":[1091.42,2.225],"Am Ende bekommst du die Urkunde für Stufe drei.":[1094.145,2.78],"Am Ende gibt es die Urkunde für Stufe drei!":[1097.426,2.625],"Bei einem Griff klingen mehrere Saiten zusammen.":[1100.551,2.785],"Dann streich mit dem Daumen über die drei dünnen Saiten.":[1103.836,3.085],"Dann streich über alle Saiten.":[1107.421,1.895],"Dann streich über die drei dünnen Saiten.":[1109.816,2.33],"Das Bild zeigt dir immer den nächsten Griff.":[1112.646,2.385],"Das Griffe-Konzert!":[1115.531,1.59],"Das ist das Schwerste an der Gitarre.":[1117.622,2.12],"Das ist der kleine Griff C.":[1120.242,1.76],"Das war dein erster Griff!":[1122.502,1.755],"Der erste Griff.":[1124.757,1.175],"Der große Griff.":[1126.432,1.175],"Drück die Finger fest auf die Punkte und streich nochmal.":[1128.107,3.05],"Du hast Stufe drei geschafft!":[1131.657,1.78],"Du kannst Griffe wechseln!":[1133.938,1.437],"Du lernst E-Moll, einen Griff mit allen sechs Saiten.":[1135.875,3.48],"Du lernst deinen ersten Griff: Mehrere Saiten klingen zusammen.":[1139.855,3.85],"Du lernst den kleinen Griff G.":[1144.205,1.925],"Du spielst alle drei Griffe in einem kleinen Stück.":[1146.63,2.89],"Du übst, von einem Griff zum anderen zu wechseln.":[1150.02,2.95],"Er heißt C.":[1153.47,0.985],"Er heißt E-Moll.":[1154.955,1.195],"Finger drei auf die Saite von Dodo ins zweite Feld.":[1156.65,3.4],"Finger drei auf die Saite von Elli ins dritte Feld.":[1160.55,3.23],"Finger eins auf die Saite von Hops ins erste Feld.":[1164.28,3.15],"Finger zwei auf die Saite von Anni ins zweite Feld.":[1167.93,3.315],"Griff C.":[1171.745,0.88],"Griff E-Moll.":[1173.125,1.115],"Griff G.":[1174.741,0.86],"Griff-Wechsel.":[1176.101,0.845],"Griffe-Konzert.":[1177.446,1.095],"Jetzt kennst du schon zwei Griffe!":[1179.041,1.75],"Jetzt kommt dein erster Griff!":[1181.291,1.75],"Jetzt kommt ein großer Griff mit allen sechs Saiten.":[1183.541,3.065],"Jetzt lernst du den kleinen Griff G.":[1187.106,2.13],"Jetzt wechseln wir die Griffe.":[1189.736,1.585],"Lass dir Zeit beim Umgreifen.":[1191.821,1.84],"Noch ein Griff.":[1194.162,0.975],"Spiel alle drei Griffe nacheinander.":[1195.637,2.24],"Spiel den Griff viermal, dann bekommst du drei Sterne.":[1198.377,3.3],"Wenn du fast alle Griffe gleich triffst, bekommst du drei Sterne.":[1202.177,3.805],"Wow, das klingt nach einer großen Gitarre!":[1206.482,2.895],"Zwei Finger ins zweite Feld.":[1209.877,1.98],"Akkord A-Moll.":[1212.357,1.24],"Akkord C-Dur.":[1214.097,1.305],"Akkord D-Dur.":[1215.902,1.305],"Akkord E-Moll.":[1217.707,1.3],"Akkord G-Dur.":[1219.507,1.245],"C-Dur und G-Dur sitzen.":[1221.253,2.05],"D-Dur, und dann der Wechsel zwischen den Akkorden.":[1223.803,2.985],"Das Bild zeigt dir die Finger.":[1227.288,1.555],"Das war die C-Dur-Tonleiter.":[1229.343,1.995],"Das waren alle sechs Saiten.":[1231.838,1.99],"Der Akkordwechsel ist das Wichtigste beim Begleiten.":[1234.328,2.68],"Die C-Dur-Tonleiter, einmal hoch und wieder runter.":[1237.508,3.36],"Die leuchtende Saite ist dran.":[1241.368,1.815],"Die vier Akkorde hintereinander, jeden zweimal.":[1243.684,2.935],"Diese sechs Töne reichen schon für viele Melodien.":[1247.119,2.925],"Eine Melodie von Beethoven.":[1250.544,1.795],"Gut.":[1252.839,0.495],"Jetzt C-Dur und G-Dur.":[1253.834,1.985],"Mit diesen vier Akkorden kannst du schon viele Lieder begleiten.":[1256.319,3.275],"Sechs Töne auf den beiden dünnen Saiten.":[1260.094,2.41],"Spiel die sechs leeren Saiten nacheinander an.":[1263.004,2.84],"Zwei Akkorde sitzen.":[1266.345,1.42],"Zwei Akkorde: E-Moll und A-Moll.":[1268.265,2.55],"Alle sechs Saiten sind gestimmt.":[1271.315,1.945],"Das war die A-Saite.":[1273.76,1.5],"Das war die D-Saite.":[1275.76,1.46],"Das war die G-Saite.":[1277.72,1.47],"Das war die H-Saite.":[1279.69,1.495],"Das war die hohe e-Saite.":[1281.685,1.865],"Das war die tiefe E-Saite.":[1284.05,1.935],"Die A-Saite ist zu hoch.":[1286.486,1.7],"Die A-Saite ist zu tief.":[1288.686,1.805],"Die A-Saite stimmt.":[1290.991,1.475],"Die D-Saite ist zu hoch.":[1292.966,1.605],"Die D-Saite ist zu tief.":[1295.071,1.811],"Die D-Saite stimmt.":[1297.382,1.43],"Die G-Saite ist zu hoch.":[1299.312,1.9],"Die G-Saite ist zu tief.":[1301.712,1.915],"Die G-Saite stimmt.":[1304.128,1.38],"Die H-Saite ist zu hoch.":[1306.008,1.865],"Die H-Saite ist zu tief.":[1308.373,1.81],"Die H-Saite stimmt.":[1310.683,1.41],"Die hohe e-Saite ist zu hoch.":[1312.593,2.245],"Die hohe e-Saite ist zu tief.":[1315.338,2.125],"Die hohe e-Saite stimmt.":[1317.963,1.74],"Die tiefe E-Saite ist zu hoch.":[1320.203,2.425],"Die tiefe E-Saite ist zu tief.":[1323.128,2.195],"Die tiefe E-Saite stimmt.":[1325.824,1.86],"Erst zählen wir bis vier, dann spielst du mit.":[1328.184,2.725],"Finger drei, drittes Feld.":[1331.409,1.81],"Finger eins, erstes Feld.":[1333.719,1.85],"Finger zwei, zweites Feld.":[1336.069,1.85],"Gesucht ist die A-Saite.":[1338.419,1.72],"Gesucht ist die D-Saite.":[1340.639,1.72],"Gesucht ist die G-Saite.":[1342.859,1.69],"Gesucht ist die H-Saite.":[1345.049,1.71],"Gesucht ist die hohe e-Saite.":[1347.259,2.065],"Gesucht ist die tiefe E-Saite.":[1349.824,2.145],"Jetzt im Takt.":[1352.47,1.145],"Leere Saite.":[1354.115,1.04],"Nicht ganz.":[1355.655,0.89],"Prüf die Finger und schlag den Akkord nochmal an.":[1357.045,2.705],"Schlag den gezeigten Ton nochmal an.":[1360.25,2.18],"Zupf die A-Saite.":[1362.93,1.42],"Zupf die D-Saite.":[1364.85,1.41],"Zupf die G-Saite.":[1366.76,1.46],"Zupf die H-Saite.":[1368.72,1.487],"Zupf die hohe e-Saite.":[1370.707,1.8],"Zupf die tiefe E-Saite.":[1373.007,1.97],"Im Saitenzoo ist es ganz still.":[1375.477,2.055],"Die sechs Tiere schlafen noch.":[1378.032,1.59],"Emil ruft: Morgen ist das große Konzert!":[1380.122,3.11],"Aber ohne Musik wacht niemand auf.":[1383.732,2.385],"Hilf Emil, die Band zu wecken.":[1386.618,1.76],"Jeder Stein auf dem Weg ist ein Lied für einen Freund.":[1388.878,3.2],"Die Band macht einen Ausflug in den Dschungel.":[1392.578,2.285],"Elli und Hops wollen hoch hinaus.":[1395.363,2.245],"Hops sagt: Die Bäume sind so hoch!":[1398.108,2.885],"Wie kommen wir da hinauf?":[1401.493,1.495],"Mit deinem Finger auf den Feldern klettern die Töne nach oben.":[1403.488,3.275],"Hilf ihnen beim Klettern!":[1407.263,1.36],"In der Savanne gibt es ein großes Fest.":[1409.123,2.43],"Gina und Dodo haben die Band eingeladen.":[1412.054,2.49],"Gina sagt: Für das Fest brauchen wir Griffe.":[1415.044,2.86],"Viele Saiten klingen dann zusammen, wie ein Chor.":[1418.404,2.85],"Lerne die Griffe, dann tanzt die ganze Savanne mit dir!":[1421.754,3.215],"Hände ausschütteln!":[1425.469,1.105],"Mach mit wie Anni.":[1427.074,1.21],"Faust machen, Finger auf!":[1428.784,1.906],"Jeder Finger tippt den Daumen.":[1431.19,1.995],"Finger-Regen auf dem Tisch!":[1433.685,1.53],"Erst die Finger aufwärmen.":[1435.715,1.56],"Mach mit!":[1437.775,0.775],"Jetzt sind deine Finger warm.":[1439.05,1.825],"Los geht’s!":[1441.376,1.02],"Das war die Demo.":[1442.896,1.255],"Alle Stufen sind gespielt!":[1444.651,1.72],"Erst klatschen!":[1446.871,1.045],"Klatsch in die Hände, immer wenn Dodo trommelt.":[1448.416,2.725],"Du kannst auch auf das Bild tippen.":[1451.641,1.71],"Toll geklatscht!":[1453.851,1.075],"Jetzt mit der Gitarre.":[1455.426,1.28],"Jetzt probieren wir es mit der Gitarre.":[1457.207,1.89],"Duett: Eine Person spielt die Griffe, die andere die Melodie.":[1459.597,3.99],"Die App zählt bis vier und gibt den Takt vor.":[1464.087,2.48],"Ein Duett!":[1467.067,0.79],"Mama oder Papa spielt die Griffe, du spielst die Melodie.":[1468.357,3.38],"Tipp auf Los, dann zählen wir bis vier.":[1472.237,2.43],"Was für ein tolles Duett!":[1475.167,1.77],"Ihr seid eine richtige Band.":[1477.437,1.815],"Gehörtraining.":[1479.752,0.925],"Hör den Ton und tipp auf die passende Saite.":[1481.178,2.515],"Wer singt da?":[1484.193,0.995],"Hör gut zu und tipp auf das Tier, das singt.":[1485.688,2.65],"Alles Gute zum Geburtstag,":[1488.838,1.715],"Alles Gute zum Geburtstag!":[1491.053,1.75],"Die Band spielt dir ein Lied.":[1493.303,1.565],"Emil hat einen Zylinder bekommen!":[1495.368,2.055],"Schau ins Stickerheft.":[1497.923,1.365],"Anni hat eine Schleife bekommen!":[1499.789,1.875],"Dodo hat eine Sonnenbrille bekommen!":[1502.164,1.985],"Gina hat eine Krone bekommen!":[1504.649,1.77],"Hops hat eine Fliege bekommen!":[1506.919,1.64],"Elli hat Kopfhörer bekommen!":[1509.059,1.83],"Richtig!":[1511.389,0.795],"Das bin ich, Emil.":[1512.684,1.73],"Gesungen hat Emil.":[1514.914,1.41],"Hör mal.":[1516.824,0.585],"Gesungen hat Anni.":[1517.91,1.255],"Gesungen hat Dodo.":[1519.665,1.31],"Gesungen hat Gina.":[1521.475,1.35],"Gesungen hat Hops.":[1523.325,1.36],"Gesungen hat Elli.":[1525.185,1.285],"Das bin ich, Anni.":[1526.97,1.5],"Das bin ich, Dodo.":[1528.97,1.59],"Das bin ich, Gina.":[1531.061,1.64],"Das bin ich, Hops.":[1533.201,1.7],"Das bin ich, Elli.":[1535.401,1.51],"Die Demo läuft.":[1537.411,1.145],"Starte eine Lektion, die App spielt die Gitarre für dich.":[1539.056,3.28],"Das Grundmuster sitzt.":[1542.836,1.597],"Übung geschafft.":[1544.933,1.078],"Das Muster Daumen, Zeigefinger, Mittelfinger, Ringfinger.":[1546.511,4.685],"Neuer Tempo-Rekord!":[1551.696,1.63],"Spiel mit, wenn die Band einzählt.":[1553.826,1.975],"Dein Übungsplan beginnt.":[1556.301,1.61],"Tipp auf einen Griff, dann hörst du ihn.":[1558.411,2.155],"Wechsle so oft du kannst zwischen den beiden Griffen.":[1561.066,2.75],"Runde geschafft.":[1564.316,1.17],"Jeder Finger kennt seine Saite.":[1565.987,1.965],"Jetzt die Finger: Zeigefinger, Mittelfinger, Ringfinger.":[1568.452,3.74],"Das klingt schon wie eine Ballade.":[1572.692,1.885],"Der Daumen spielt die dicken Saiten.":[1575.077,1.955],"C-Dur und A-Moll mit dem Zupfmuster.":[1577.532,2.57],"Wechselbass: Der Daumen springt zwischen zwei Saiten.":[1580.602,3.49],"Zeit für den nächsten Schritt.":[1584.592,1.46],"Los!":[1586.552,0.715],"Der Wechselbass läuft.":[1587.767,1.515],"Der Daumen sitzt.":[1589.782,1.265],"Die vier Akkorde als Arpeggio.":[1591.548,1.945],"Die Finger sind warm.":[1593.993,1.325],"Finger-Lauf: Feld eins, zwei, drei auf jeder Saite.":[1595.818,4.14],"Neuer Meilenstein!":[1600.458,1.525],"Zwei Akkorde gezupft.":[1602.483,1.65],"Die Minute ist um.":[1604.633,1.11],"Neuer Rekord!":[1606.243,1.26],"Psst!":[1608.003,0.415],"Sei kurz ganz leise, ich höre mich im Raum um.":[1608.918,2.985],"Jetzt höre ich dich gut!":[1612.403,1.345],"Ich höre dich noch zu leise.":[1614.249,1.695],"Stell das Gerät näher an die Gitarre.":[1616.444,1.98],"Hier ist es gerade ziemlich laut.":[1618.924,2.04],"Such dir einen ruhigeren Platz.":[1621.464,1.72],"Deine Gitarre klingt verstimmt.":[1623.684,1.79],"Erst kurz stimmen, dann spielen wir.":[1625.974,2.19],"Erst üben wir kurz, was noch wackelt.":[1628.664,2.005],"Das klappt schon viel besser!":[1631.169,1.655],"Deine Tagesrunde beginnt.":[1633.324,1.47],"Jetzt kommt etwas Neues.":[1635.294,1.445],"Zum Schluss spielen wir ein Lied.":[1637.239,1.72],"Das war deine Tagesrunde!":[1639.459,1.45],"Deine Tagesrunde wartet auf dich.":[1641.41,1.816],"Finger-Nummern.":[1644.283,0.89],"Als Nächstes kommt Stufe zwei: Finger-Nummern.":[1645.673,3.165],"Tipp hier auf dem Bildschirm auf den gelben Finger.":[1649.338,2.68],"Die Gitarre brauchst du noch nicht.":[1652.519,1.7],"Als Nächstes kommt: der erste Griff.":[1654.719,2.655],"Bruder Jakob.":[1657.874,1.04],"Als Nächstes kommt ein Lied: Bruder Jakob.":[1659.414,2.95],"Alle meine Entchen.":[1662.864,1.26],"Als Nächstes kommt ein Lied: Alle meine Entchen.":[1664.624,3.16],"Elli ganz oben.":[1668.284,1.325],"Als Nächstes kommt: Elli ganz oben.":[1670.109,2.805],"Hops ganz oben.":[1673.415,1.275],"Als Nächstes kommt: Hops ganz oben.":[1675.19,2.645],"Kletterlied.":[1678.335,0.87],"Als Nächstes kommt: das Kletterlied.":[1679.705,2.594]};
let vSlow=false,sayForce=0,VB=null,vLoad=null,vSrc=[],vDone=false,vProg=0;
/* Die Stimme bleibt als kleine MP3 im Speicher. Entschlüsselt wird nur der Satz, der gerade gebraucht wird (schont Handys). */
let VBY=null,VU=null,VALL=null,sayTok=0;const vbps=6000,clipC=new Map();
/* Dekodieren in einem eigenen Offline-Kontext: hängt nicht davon ab, ob die Tonausgabe gerade läuft, und gibt nach 10 s auf */
let dctx=null;const decCtx=()=>{if(!dctx){try{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;dctx=new O(1,1,44100)}catch(e){dctx=false}}return dctx||A()};
const decA=buf=>new Promise(res=>{const to=setTimeout(()=>res(null),10000),ok=b=>{clearTimeout(to);res(b||null)};try{const c=decCtx(),r=c.decodeAudioData(buf,ok,()=>ok(null));if(r&&r.catch)r.catch(()=>ok(null))}catch(e){if(dctx){dctx=false;try{A().decodeAudioData(buf,ok,()=>ok(null))}catch(x){ok(null)}}else ok(null)}});
function mp3Sync(u,from){let h=0;while(h<4096&&!(u[h]===0xFF&&(u[h+1]&0xE0)===0xE0))h++;if(h>=4096)return from;const b1=u[h+1],ok=i=>u[i]===0xFF&&u[i+1]===b1;/* drei Rahmen in Folge (je 156 oder 157 Bytes) */for(let i=Math.max(h,from);i<u.length-330;i++)if(ok(i))for(const L of [156,157])if(ok(i+L)&&(ok(i+L+156)||ok(i+L+157)))return i;return from}
function cutClip(b){const x=b.getChannelData(0),sr=b.sampleRate;let i=Math.floor(.08*sr),j=x.length-1;while(i<j&&Math.abs(x[i])<.03)i++;while(j>i&&Math.abs(x[j])<.03)j--;const s0=Math.max(0,i/sr-.04),e0=Math.min(b.duration,j/sr+.12);return [s0,Math.max(.2,e0-s0)]}
function getClip(k){let p=clipC.get(k);if(p)return p;const [o,d]=VIX[k];
 p=VALL?Promise.resolve([VALL,o+.02,d+.08]):decA(VBY.slice(mp3Sync(VU,Math.max(0,Math.floor((o-.3)*vbps))),Math.ceil((o+d+.3)*vbps))).then(b=>{if(!b)throw 0;const r=cutClip(b);return [b,r[0],r[1]]});
 clipC.set(k,p);p.catch(()=>clipC.delete(k));if(clipC.size>60)clipC.delete(clipC.keys().next().value);return p}
/* Die Stimme wird nur angehängt, ältere Sätze bleiben an derselben Stelle. Nach einem Update spricht deshalb sofort
   die gespeicherte vorige Stimme, während die neue im Hintergrund lädt. Klappt das Laden nicht, wird es später noch einmal versucht. */
let VLIM=Infinity,vTry=0;
const vUrl=()=>'grady.mp3?v='+Object.keys(VIX).length+'-'+Math.round(Object.values(VIX).pop()[0]);
const vOk=p=>p[0]==='@'||(VIX[p]&&(VIX[p][0]+VIX[p][1]+.3)*vbps<=VLIM);
function useVoice(b){VBY=b;VU=new Uint8Array(b);VALL=null;clipC.clear();return getClip(Object.keys(VIX)[5]).then(()=>true,()=>false)}
async function oldVoice(url){try{if(!window.caches)return null;if(await caches.match(url))return null;
 for(const n of (await caches.keys()).filter(n=>/^saitenzoo/.test(n)).sort((x,y)=>(y==='saitenzoo-stimme')-(x==='saitenzoo-stimme'))){const c=await caches.open(n);
  for(const q of await c.keys())if(/\/grady\.mp3$/.test(new URL(q.url).pathname)){const r=await c.match(q);if(r)return await r.arrayBuffer()}}}catch(e){}return null}
/* auch ohne aktiven Service Worker (erster Besuch) dauerhaft ablegen, ältere Fassungen dann wegräumen */
function keepV(url,b){if(!window.caches)return;const abs=new URL(url,location.href).href;caches.open('saitenzoo-stimme').then(async c=>{if(!await c.match(abs))await c.put(abs,new Response(b.slice(0),{headers:{'content-type':'audio/mpeg'}}));
 for(const q of await c.keys())if(/\/(voice|names|grady)\.mp3$/.test(new URL(q.url).pathname)&&q.url!==abs)await c.delete(q)}).catch(()=>{})}
function loadVoice(){if(vLoad)return vLoad;const url=vUrl();let full=false;
 oldVoice(url).then(async b=>{if(!b||full||b.byteLength<1e5)return;VLIM=b.byteLength;const ok=await useVoice(b);if(full)return;if(ok){VB=true;vDone=true}else{VBY=VU=null;VLIM=Infinity;clipC.clear()}});
 vLoad=fetch(url).then(async r=>{if(!r.ok)throw 0;const tot=+r.headers.get('content-length')||1e7;if(!r.body||!r.body.getReader)return r.arrayBuffer();
   const rd=r.body.getReader(),ch=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;vProg=Math.min(.98,n/tot)}const u=new Uint8Array(n);let o=0;ch.forEach(c=>{u.set(c,o);o+=c.length});return u.buffer})
  .then(async b=>{full=true;VLIM=Infinity;if(!await useVoice(b)){clipC.clear();VALL=await decA(b.slice(0));if(!VALL)throw 0}VB=true;keepV(url,b)})
  .catch(()=>{if(full||VLIM===Infinity)VB=null;if(vTry++<3)setTimeout(()=>{vLoad=null;loadVoice()},15000*vTry)}).finally(()=>{vDone=true;vProg=1});return vLoad}
/* Eingebaute Stimme. Der gespeicherte Wert heißt aus älteren Versionen weiter „thorsten“. */
const ownVoice=()=>!st.set.voiceName||st.set.voiceName==='thorsten';
let speakEnd=0,afterT=0,NB=null,NBr=[0,0];
/* Name des Kindes: Grady-Clip, sonst die Aufnahme der Eltern, sonst ohne Namen */
function nm(t,hi){const n=(st.name||'').trim();if(!n)return hi?'Hallo! '+t:t;if(!ownVoice()||(vDone&&!VB))return (hi?'Hallo ':'')+n+'! '+t;return (hi?'@H! ':'@! ')+t}
/* Name im Satz: „Super, Mia!“ Ohne Namen: „Super!“ */
function nE(b,p='!'){const n=(st.name||'').trim();if(!n)return b+p;if(!ownVoice()||(vDone&&!VB))return b+', '+n+'!';return b+', @!'}
let nameAll=null,NBh=null,NBhr=[0,0],nameBytes=null,nLoad=null,nDone=true;
const b64buf=d=>{const bin=atob(d.split(',')[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u.buffer};
function loadNameRec(){NB=NBh=null;const who=st,k=nameKey(),d=st.nameRec,ok=()=>who===st&&nameKey()===k;const dec=decA;
 if(k){nDone=false;const my=nLoad=(nameBytes||(nameBytes=fetch('names-grady.mp3?v='+Math.round(NDUR)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}))).then(buf=>{const u=new Uint8Array(buf),bps=buf.byteLength/NDUR,[o1,d1,o2,d2]=NIX[k],cut=(o,d)=>dec(buf.slice(mp3Sync(u,Math.max(0,Math.floor((o-.45)*bps))),Math.ceil((o+d+.45)*bps)));
   return Promise.all([cut(o1,d1),cut(o2,d2)]).then(([b1,b2])=>{if(b1&&b2){if(!ok())return;NB=b1;NBr=cutClip(b1);NBh=b2;NBhr=cutClip(b2);return}
    /* Notlösung: ganze Datei entschlüsseln und die Stelle direkt abspielen */
    return (nameAll||(nameAll=dec(buf.slice(0)))).then(all=>{if(!all||!ok())return;NB=NBh=all;NBr=[o1+.02,d1+.1];NBhr=[o2+.02,d2+.1]})})}).catch(()=>{nameBytes=null}).finally(()=>{if(nLoad===my)nDone=true});return}
 nDone=true;if(d)dec(b64buf(d)).then(b=>{if(b&&ok()&&st.nameRec===d){NB=b;NBr=cutClip(b)}})}
function useProfile(i){root.cur=i;st=root.profiles[i];save();document.body.classList.toggle('lefty',!!st.set.lefty);pickVoice();loadNameRec()}
/* spricht erst, wenn die laufende Ansage zu Ende ist (schneidet nichts ab) */
function sayAfter(t,min=500){clearTimeout(afterT);const go=()=>{const w=speakEnd-performance.now();if(w>0)afterT=setTimeout(go,w+250);else say(t)};afterT=setTimeout(go,min)}
let vG=null,waitT=0,cutNow=false;
/* spricht die App gerade oder steht noch eine Ansage an? */
const speaking=()=>speakEnd>performance.now()||!!waitT||mic.hold;
/* laufende Ansage weich ausblenden statt hart abschneiden */
function hush(){speakEnd=0;sayTok++;clearTimeout(waitT);waitT=0;if(vG&&ac){const g=vG,old=vSrc,t=ac.currentTime;try{g.gain.setTargetAtTime(0,t,.03)}catch(e){}old.forEach(x=>{try{x.stop(t+.15)}catch(e){}});vG=null}else vSrc.forEach(x=>{try{x.stop()}catch(e){}});vSrc=[];try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
/* Ansage in Satzteile zerlegen; null, wenn eine Aufnahme fehlt */
function sayParts(t){const parts=[];t.trim().split(/(?<=[^\d][.!?])\s+/).forEach(p=>{if(p==='@H!'){if(NBh)parts.push(p);else{parts.push('Hallo!');if(NB)parts.push('@!')}}else if(p.endsWith(', @!')){const b=p.slice(0,-4);if(NB&&VIX[b+',']){parts.push(b+',');parts.push('@!')}else parts.push(VIX[b+'!']?b+'!':b+'.')}else if(p!=='@!'||NB)parts.push(p)});return VB&&parts.every(vOk)?parts:null}
const partClips=parts=>Promise.all(parts.map(p=>p==='@H!'?[NBh,NBhr[0],NBhr[1]]:p==='@!'?[NB,NBr[0],NBr[1]]:getClip(p)));
/* legt die Satzteile auf die Tonuhr a und gibt das Ende zurück */
function layParts(a,g,parts,cl,out){let w=a.currentTime+.05;
  /* jeder Satz klingt aus, dann eine hörbare Pause vor dem nächsten */
  parts.forEach((p,k)=>{const own=p[0]==='@',[bf,o,d]=cl[k];const src=a.createBufferSource();src.buffer=bf;src.connect(g);const lead=!own&&p.endsWith(',')&&parts[k+1]==='@!';src.start(w,o,own||lead?d:Math.min(d+.1,bf.duration-o));out.push(src);w+=d+(lead?-.06:k===parts.length-1?.15:p==='@!'&&parts[k-1]&&parts[k-1].endsWith(',')?.45:p==='@!'?.25:.45)});
  return w}
function sayClips(t){const parts=sayParts(t);if(!parts)return false;
 const tok=++sayTok,est=parts.reduce((q,p)=>q+(p==='@H!'?NBhr[1]:p==='@!'?NBr[1]:VIX[p][1])+.45,0);
 speakEnd=performance.now()+est*1000+200;mic.hold=true;clearTimeout(sayT);sayT=setTimeout(()=>{mic.hold=false},est*1000+2500);
 partClips(parts).then(cl=>{if(tok!==sayTok)return;
  const a=A(),g=a.createGain();g.connect(a.destination);vG=g;talkTap(g);const w=layParts(a,g,parts,cl,vSrc);
  speakEnd=performance.now()+(w-a.currentTime)*1000;talk();clearTimeout(sayT);sayT=setTimeout(()=>{mic.hold=false;mic.mute(a.currentTime+.25)},(w-a.currentTime)*1000)})
 .catch(()=>{if(tok!==sayTok)return;speakEnd=0;mic.hold=false;saySynth(t)});return true}
let lastSay='',nowSay='';
const plain=t=>{const n=(st.name||'').trim();return t.replace(/@H! /g,n?`Hallo ${n}! `:'Hallo! ').replace(/, @!/g,n?`, ${n}!`:'!').replace(/@! /g,n?n+'! ':'')};
function say(t,keep=true){if(keep)curSay=t;lastSay=t;if(pzOn){pzNext=t;return}if(!st.set.voice&&performance.now()>sayForce){nowSay=t;return}
 /* läuft noch eine Ansage, die gleich fertig ist: ausreden lassen, kurze Pause, dann die neue */
 {const rem=speakEnd-performance.now();if(!cutNow&&rem>0&&rem<2500){clearTimeout(waitT);waitT=setTimeout(()=>{waitT=0;say(t,false)},rem+350);return}cutNow=false}
 nowSay=t;hush();if(ownVoice()&&!vDone&&vLoad&&!vSlow){const my=t;sayWait=my;Promise.race([vLoad,new Promise(r=>setTimeout(()=>{vSlow=true;r()},5000))]).then(()=>{if(sayWait===my)say(t,false)});return}if(ownVoice()&&!nDone&&nLoad&&t.includes('@')){const my=t;sayWait=my;Promise.race([nLoad,new Promise(r=>setTimeout(r,4000))]).then(()=>{nDone=true;if(sayWait===my)say(t,false)});return}sayWait=null;if(ownVoice()&&sayClips(t))return;saySynth(t)}
function saySynth(t){if(!window.speechSynthesis)return;t=plain(t);speakEnd=performance.now()+t.length*80+400;try{const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=(st.set.age||5)<6?.86:.93;u.pitch=1.03;if(vox)u.voice=vox;mic.hold=true;clearTimeout(sayT);
 u.onend=u.onerror=()=>{speakEnd=0;mic.hold=false;if(ac)mic.mute(ac.currentTime+.25)};speechSynthesis.speak(u);vG=null;talk();sayT=setTimeout(()=>{mic.hold=false},t.length*110+1500)}catch(e){mic.hold=false}}
/* ---------- tonhöhe (YIN, 4096 Samples, halbiert) ---------- */
let yinC=1;/* Unklarheit der letzten Messung: 0 = reiner Ton, ab etwa 0,3 Rauschen */
function yin(buf,sr,nearF){yinC=1;const h=buf.length>>1,x=new Float32Array(h);for(let k=0;k<h;k++)x[k]=.5*(buf[2*k]+buf[2*k+1]);const r=sr/2;
 const maxT=Math.floor(r/65),minT=Math.floor(r/900),W=h-maxT;const d=new Float32Array(maxT+2);
 for(let t=1;t<=maxT+1;t++){let s=0;for(let j=0;j<W;j++){const q=x[j]-x[j+t];s+=q*q}d[t]=s}
 let run=0,tau=-1;const c=new Float32Array(maxT+2);c[0]=1;
 for(let t=1;t<=maxT+1;t++){run+=d[t];c[t]=run?d[t]*t/run:1}
 /* nearF: nur in der Nähe eines schon bekannten Tons genau nachmessen */
 if(nearF){const t0=Math.max(minT,Math.floor(r/(nearF*1.07))),t1=Math.min(maxT,Math.ceil(r/(nearF/1.07)));let bt=t0;for(let t=t0;t<=t1;t++)if(c[t]<c[bt])bt=t;if(bt<=t0||bt>=t1)return -1;tau=bt}
 else for(let t=minT;t<=maxT;t++){if(c[t]<.15){while(t+1<=maxT&&c[t+1]<c[t])t++;tau=t;break}}
 if(tau<0){let bm=1;for(let t=minT;t<=maxT;t++)if(c[t]<bm)bm=c[t];if(bm>.3)return -1;/* unsauberer Ton: die kürzeste passende Periode nehmen, nicht ein Vielfaches davon */for(let t=minT;t<=maxT;t++){if(c[t]<bm+.06){while(t+1<=maxT&&c[t+1]<c[t])t++;tau=t;break}}}
 yinC=c[tau];const a=c[tau-1],b=c[tau],e=c[tau+1],den=a+e-2*b;const bt=den?tau+(a-e)/(2*den):tau;return r/bt}
/* Genaue Messung fürs Stimmen. Hört bis 50 Hz hinunter (stark verstimmte E-Saite), lässt sich von einem lauten Oberton nicht
   zur falschen Oktave verleiten (kleine Mikrofone geben den Grundton oft kaum wieder) und misst über mehrere Schwingungen nach. */
function pitchFine(buf,sr){const h=buf.length>>1,x=new Float32Array(h);for(let k=0;k<h;k++)x[k]=.5*(buf[2*k]+buf[2*k+1]);const r=sr/2;
 const maxT=Math.floor(r/50),minT=Math.floor(r/700),W=h-maxT-2,d=new Float32Array(maxT+2),c=new Float32Array(maxT+2);let run=0;c[0]=1;
 for(let t=1;t<=maxT+1;t++){let s=0;for(let j=0;j<W;j++){const q=x[j]-x[j+t];s+=q*q}d[t]=s;run+=s;c[t]=run?s*t/run:1}
 let bm=1;for(let t=minT;t<=maxT;t++)if(c[t]<bm)bm=c[t];if(bm>.3)return -1;
 let tau=-1;for(let t=minT;t<=maxT;t++)if(c[t]<bm+.06){while(t+1<=maxT&&c[t+1]<c[t])t++;tau=t;break}
 /* bei Rauschen ist das Tal zackig: tiefste Stelle in der Umgebung nehmen */
 if(tau>0)for(let t=tau+1,e=Math.min(maxT,Math.ceil(tau*1.12));t<=e;t++)if(c[t]<c[tau])tau=t;
 if(tau<=minT||tau>=maxT)return -1;
 const vtx=(a,b,e)=>{const q=a+e-2*b;return q>0?Math.max(-1,Math.min(1,(a-e)/(2*q))):0};
 let T=tau+vtx(d[tau-1],d[tau],d[tau+1]);
 /* Nachmessen bei 2, 3, 4 … Schwingungen Abstand: der Messfehler teilt sich durch diese Anzahl */
 for(let n=2;n<=8&&n*T<h*.45;n++){const m=Math.round(n*T),w=h-m-3,D=[];for(let t=m-2;t<=m+2;t++){let s=0;for(let j=0;j<w;j++){const q=x[j]-x[j+t];s+=q*q}D.push(s)}
  let b=1;for(let i=2;i<4;i++)if(D[i]<D[b])b=i;const T2=(m-2+b+vtx(D[b-1],D[b],D[b+1]))/n;if(Math.abs(T2/T-1)>.02)break;T=T2}
 return r/T}
const cents=(f,g)=>1200*Math.log2(f/g);
const near=f=>{let bi=-1,bc=1e9;S.forEach((s,i)=>{const c=Math.abs(cents(f,s.f));if(c<bc){bc=c;bi=i}});return bc<150?bi:-1};
const match=(f,t)=>f>0&&[0,1200,-1200].some(o=>Math.abs(cents(f,S[t].f)-o)<=50);
const hit=(t,i,f)=>!!DEMO||i===t||match(f,t),hitG=hit;
const med=a=>{const s=[...a].sort((p,q)=>p-q);return s[s.length>>1]};
/* Welcher Griff klingt? Anteil der Griff-Töne an allen Tönen, die in einem der Griffe vorkommen */
function chordHeard(CS){mic.snap();const U={};Object.values(CS).forEach(c=>c.nt.forEach(n=>{const f=S[n[0]].f*2**(n[1]/12);U[Math.round(f)]=mic.peak(f)}));const tot=Object.values(U).reduce((a,b)=>a+b,0)||1,r={};
 for(const k in CS){let q=0;CS[k].nt.forEach(n=>{q+=U[Math.round(S[n[0]].f*2**(n[1]/12))]});r[k]=q/tot/Math.sqrt(CS[k].nt.length/3)}return r}
/* ---------- mikrofon: freundlicher Zuhörer ---------- */
const mic={on:false,was:false,wait:null,tune:false,fast:false,rej:0,thr:0,fail:false,hold:false,muteT:0,floor:0,subs:new Set(),stream:null,
 mute(t){this.muteT=Math.max(this.muteT,t)},
 emit(e){this.subs.forEach(f=>f(e))},
 /* Zwei Starts gleichzeitig teilen sich eine Anfrage, sonst bliebe ein zweites Mikrofon offen, das niemand mehr abschaltet */
 start(){return this.wait||(this.wait=this.open().finally(()=>{this.wait=null}))},
 async open(){if(DEMO)return false;if(this.on)return true;if(this.fail)return false;
  try{let a=A();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('kein getUserMedia');
   audioMode('play-and-record');const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
   this.stream=s;let src,an,an2,sr,bw;const F2=new Float32Array(8192);
   /* feines Klangbild für Griffe: Stärke rund um eine Frequenz */
   this.peak=f=>{const b=sr/16384,i0=Math.floor(f*.98/b),i1=Math.ceil(f*1.02/b);let m=-200;for(let i=i0;i<=i1;i++)if(F2[i]>m)m=F2[i];return 10**(m/20)};this.snap=()=>{an2.getFloatFrequencyData(F2)};
   /* Klingt der gesuchte Ton deutlich mit, auch wenn daneben noch eine Saite klingt? Tiefe Töne an ihren Obertönen prüfen,
      dort liegen Nachbartöne weiter auseinander. */
   this.sounds=f=>{this.snap();const b=sr/16384,am=i=>10**(F2[i]/20);let mx=0;for(let i=Math.floor(75/b);i<1100/b;i++)mx=Math.max(mx,am(i));
    const at=g=>{const i0=Math.floor(g*.955/b),i1=Math.ceil(g*1.047/b);let k=i0;for(let i=i0;i<=i1;i++)if(F2[i]>F2[k])k=i;return Math.abs(cents(k*b,g))<=Math.max(45,1200*Math.log2(1+b*.6/g))&&F2[k]>=F2[k-1]&&F2[k]>=F2[k+1]?am(k):0};
    const h=[1,2,3].map(n=>at(f*n)),own=f<170?Math.min(h[1],h[2])*1.5:h[0];return own>mx*.25&&(f<170||h[1]>mx*.02)};
   const buf=new Float32Array(4096);this.on=this.was=true;wake();
   const NB2=320,spec=new Float32Array(2048),HW=[1,.9,.8,.6,.5];let ring=[];
   /* Klingt noch eine andere Saite, hört YIN die alte. Dann zählt, was im Klangbild NEU dazugekommen ist. */
   const sal=(D,f)=>{let q=0;for(let h=1;h<=5;h++){const b=f*h/bw,i=Math.floor(b);if(i+1>=NB2)break;q+=HW[h-1]*(D[i]+(D[i+1]-D[i])*(b-i))}return q};
   const best=D=>{let bs=0,bf=0;for(let m=40;m<=76;m++){const f=440*2**((m-69)/12),q=sal(D,f);if(q>bs){bs=q;bf=f}}return [bf,bs]};
   let lv=[],lastOn=-9,lastPl=-9,lastPf=0,cal=[],low=[],cand=null,noT=[];
   /* Gitarre oder Gespräch? Ein gezupfter Ton steht sofort still und wird nur noch leiser. Beim Sprechen gleitet die Tonhöhe,
      und der Pegel schwillt wieder an. Deshalb zählt ein Anschlag erst, wenn der Ton kurz ruhig gestanden hat. */
   const steady=(k,w)=>{const F=cand.H.filter((h,j,H)=>h[0]>=cand.t+.085&&(h[0]>=cand.now-w||j>=H.length-3));/* langsame Geräte: mindestens drei Messungen */if(F.length<3||F[F.length-1][0]-F[0][0]<w*.7)return 0;const V=F.filter(h=>h[k]>0);if(V.length<F.length*.8)return 0;
    const m=med(V.map(h=>h[k])),near1=f=>[1,2,.5,3,1/3].some(o=>Math.abs(cents(f,m*o))<13);
    return V.filter(h=>near1(h[k])).length>=F.length*.8&&med(V.map(h=>h[k+1]))<(k===1?.2:.3)&&Math.max(...F.map(h=>h[5]))<cand.top*1.1?m:0};
   /* an die (evtl. neu aufgebaute) Tonausgabe hängen */
   const hook=()=>{a=A();src=a.createMediaStreamSource(s);an=a.createAnalyser();an.fftSize=4096;an.smoothingTimeConstant=0;src.connect(an);an2=a.createAnalyser();an2.fftSize=16384;an2.smoothingTimeConstant=0;src.connect(an2);sr=a.sampleRate;bw=sr/4096;this.muteT=0;lastOn=-9;lastPl=-9;ring=[];cand=null;lv=[]};hook();this.rehook=hook;
   const loop=()=>{if(!this.on||this.stream!==s)return;requestAnimationFrame(loop);if(PAUSED)return;an.getFloatTimeDomainData(buf);const N=buf.length;let q=0,qs=0;for(let k=0;k<N;k++){const v=buf[k]*buf[k];q+=v;if(k>=N-1024)qs+=v}
    const rms=Math.sqrt(q/N),rs=Math.sqrt(qs/1024),now=a.currentTime,muted=this.hold||now<this.muteT;
    /* Stimmgerät: feinere Messung. Auch leise, ausklingende Töne zählen, weil nur ein klarer Ton eine Tonhöhe ergibt. */
    if(this.tune){if(muted){low=[];return this.emit({type:'frame',f:-1,rms,rs,thr:0,muted:true})}
     const t=now*4|0;if(!low.length||low[low.length-1][0]!==t)low.push([t,rms]);else{const l=low[low.length-1];l[1]=Math.min(l[1],rms)}if(low.length>32)low.shift();
     const g=Math.max(.0006,Math.min(.004,...low.map(l=>l[1]))*(low.length>3?1.5:1));
     return this.emit({type:'frame',f:rms>g?pitchFine(buf,sr):-1,rms,rs,thr:g})}
    /* Raumgeräusch nebenbei messen: Die leisen Momente zählen, gezupft werden darf dabei schon */
    if(cal&&!muted){cal.push(rms);if(cal.length>=45){this.floor=Math.min(cal.sort((a,b)=>a-b)[9],.004);cal=null}}
    const thr=Math.max([0,.008,.004,.002][st.set.sens],this.floor*3);this.thr=thr;
    $('ear').style.opacity=muted?.25:1;$('ear').style.transform=`scale(${1+Math.min(rms*20,1.2)})`;
    if(muted){/* was danach noch nachklingt, ist kein neuer Ton: gezählt wird nur ein Anschlag */lv=[];ring=[];cand=null;noT=[];this.emit({type:'frame',f:-1,rms,thr,muted:true});return}
    /* Anschlag: kurzer Pegel steigt deutlich über sein letztes Minimum (auch wenn die Saite noch nachklingt) */
    an.getFloatFrequencyData(spec);const cur=new Float32Array(NB2);for(let k=0;k<NB2;k++)cur[k]=10**(spec[k]/20);ring.push(cur);if(ring.length>5)ring.shift();
    /* Zuwachs im Klangbild gegenüber kurz zuvor: findet einen neuen Ton auch, wenn noch einer klingt */
    let flux=0;if(ring.length>=5){let p=0,g=0;const pre=ring[0];for(let k=5;k<NB2;k++){p+=pre[k];const d=cur[k]-pre[k];if(d>0)g+=d}flux=p>0?g/p:0}
    const lo=lv.length?Math.min(...lv):rs;/* der Anstieg eines Anschlags zählt nur einmal, auch wenn das Gerät langsam misst */if(now-lastOn<=.14)lv=[];lv.push(rs);if(lv.length>8)lv.shift();
    const hard=now-lastOn>.14&&rs>lo*1.8+.001;if(rs>thr*1.25&&(hard||(now-lastOn>.25&&lo>thr&&flux>.5))){if(cand){noT.push(now);this.rej++}lastOn=now;
     cand={t:now,now,peak:rs,top:rs,H:[],pre:lo>thr&&ring.length>=5?ring[0]:null,ps:0,re:0,fx:!hard};if(cand.pre)cand.ps=best(cand.pre)[1];this.emit({type:'onset',t:now-.03})}
    const f=rms>thr?yin(buf,sr):-1,fc=yinC;
    if(cand){const c=cand,dt=now-c.t;c.now=now;c.peak=Math.max(c.peak,rs);if(dt<=.085)c.top=Math.max(c.top,rs);
     /* klingt noch eine andere Saite: den neu dazugekommenen Ton suchen und verfolgen */
     let g=-1;if(c.pre&&dt>=.085&&rms>thr){const [bf,bs]=best(cur.map((v,k)=>Math.max(0,v-c.pre[k])));if(bf&&bs>c.ps*.25)g=bf}
     /* erst ein Kratzer am Finger, dann der eigentliche Ton: ab dem Ton neu messen */
     if(dt>.03&&dt<.3&&rs>c.top*1.3&&c.re<2){c.re++;c.t=now;c.top=rs;c.H=[]}
     c.H.push([now,f,fc,g,0,rs]);
     while(noT.length&&now-noT[0]>2.5)noT.shift();
     /* wird gerade geredet, muss der Ton länger ruhig stehen */
     const w=noT.length?.22:this.fast?.07:.13;
     if(dt>=.085+w*.7){let p=c.pre?steady(3,w):steady(1,w);
      if(p){if(c.pre){const q=yin(buf,sr,p);if(q>0)p=q}const same=lastPf>0&&Math.abs(cents(p,lastPf))<80;cand=null;
       /* derselbe Ton nochmal: nur nach deutlichem Anschlag, und nicht doppelt kurz hintereinander */
       if(!(same&&(c.fx||c.t-lastPl<.3))){this.emit({type:'pluck',i:near(p),f:p,peak:c.peak,t:c.t});lastPl=c.t;lastPf=p}}
      else if(dt>.45){cand=null;/* kein klarer Ton. Mehrere Saiten zusammen klingen gleichmäßig aus, Sprache nicht */
       const E=c.H.filter(h=>h[0]>=c.t+.085).map(h=>h[5]);let lift=0,mn=9;E.forEach(v=>{mn=Math.min(mn,v);lift=Math.max(lift,v/mn)});
       if(noT.length<2&&Math.max(...E)<c.top*1.25&&mn>c.top*.12&&lift<1.6){this.emit({type:'pluck',i:-1,f:-1,peak:c.peak,t:c.t});lastPl=c.t}else{noT.push(now);this.rej++}}}}
    this.emit({type:'frame',f,rms,thr})};
   loop();return true}
  catch(e){/* hat es seit dem Öffnen schon funktioniert, darf es die nächste Übung noch einmal versuchen */this.fail=!this.was;this.err=e;audioMode('playback');return false}},
 stop(){this.on=false;this.rehook=null;this.hold=false;try{this.stream&&this.stream.getTracks().forEach(t=>t.stop())}catch(e){}this.stream=null;this.subs.clear();audioMode('playback');const e=$('ear');if(e)e.style.opacity=.25}};
/* Mikrofon abschalten, sobald niemand mehr zuhört: nach Abbruch, Verlassen einer Übung oder wenn die Erlaubnis erst danach kam.
   Wer das Mikrofon braucht, trägt sich in mic.subs ein. Die kurze Frist verhindert Aus und An zwischen zwei Übungen.
   Beim Einrichten (Seite „on“) bleibt es bis zum ersten Ton an. */
let micIdle=0;setInterval(()=>{if(!mic.on||mic.subs.size||recNow||scr==='on'){micIdle=0;return}const n=performance.now();if(!micIdle){micIdle=n;return}
 if(n-micIdle>700){micIdle=0;const h=mic.hold;mic.stop();mic.hold=h/* eine laufende Ansage bleibt geschützt */}},300);
/* ---------- navigation ---------- */
let cleanup=null,scr='home',lastRec=null,lastLog=null;
let backFn=null;
const setBack=f=>{backFn=f;$('bBack').style.visibility=f?'visible':'hidden'};
/* Zurück: erst ein offenes Dialogfeld schließen, sonst eine Ebene nach oben */
function back(){A();if(!$('menu').hidden)return menuX();if(pzOn)return pzGo();if(!$('gate').hidden){$('gate').hidden=true;return}if(!$('mck').hidden){$('mcX').onclick();return}if(!$('warm').hidden){$('wX').onclick();return}if(!$('story').hidden){$('stX').onclick();return}if(!$('intro').hidden){$('intro').hidden=true;cutNow=true;hush();roundX();return}if(!$('done').hidden)return $('dNext').onclick();if(backFn){const f=backFn;backFn=null;return f()}({les:map,hold:home}[scr]||home)()}
function show(id,title){pzShut();menuShut();unpause();if(rpClose)rpClose();if(warmX)warmX();if(id!=='par')GATE=false;$('gate').hidden=true;clearTimeout(afterT);{const br=document.getElementById('bandRow');if(br)br.remove()}clearTimeout(waitT);waitT=0;cutNow=true;backFn=null;$('bBack').style.visibility=id==='home'||id==='bye'||id==='ahome'?'hidden':'visible';$('menu').hidden=true;if(cleanup){cleanup();cleanup=null}mic.subs.clear();mic.fast=false;document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+id));scr=id;applyLook();meChip();$('bPz').hidden=!PZSCR.includes(id);$('bSay').style.visibility=['hello','xfer'].includes(id)?'hidden':'';$('ttl').textContent=title||'Saitenzoo';$('done').hidden=true;$('intro').hidden=true;$('story').hidden=true;$('warm').hidden=true;mckX();if(id!=='les')roundX();scrollTo(0,0)}
function confetti(){const fx=$('fx'),cols=S.map(s=>s.c).concat('#ffd23f');for(let k=0;k<40;k++){const d=document.createElement('i');d.className='cf '+['','r','s','b'][k%4];d.style.setProperty('--r',(Math.random()*900-450|0)+'deg');d.style.left=Math.random()*100+'%';d.style.background=cols[k%cols.length];d.style.setProperty('--x',(Math.random()*160-80)+'px');d.style.animationDelay=Math.random()*.4+'s';fx.appendChild(d);setTimeout(()=>d.remove(),2200)}}
function home(){if(isBig())return ahome();show('home');$('parade').style.display=isBig()?'none':'';$('goStick').style.visibility=isBig()?'hidden':'';$('gearLbl').textContent=isBig()?'Einstellungen':'Eltern: halten';{const n=Object.values(st.stars).reduce((a,b)=>a+b,0);let c=$('goStick').querySelector('.cnt');if(!c){c=document.createElement('span');c.className='cnt';$('goStick').appendChild(c)}c.textContent='★ '+n}$('ttl').textContent=(st.name||'').trim()||'Saitenzoo';$('parade').innerHTML=S.map((s,i)=>`<div data-i="${i}" style="width:${100-i*5}%;justify-self:center">${stageDress(i)}</div>`).join('');bdayParty();
 $('parade').querySelectorAll('[data-i]').forEach(d=>d.onpointerdown=e=>{e.preventDefault();const i=+d.dataset.i;A();playStr(i,0,.6);d.classList.remove('hop');void d.offsetWidth;d.classList.add('hop');d.onanimationend=()=>d.classList.remove('hop');const r=d.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.3,4,[S[i].c])});
 {const n=costN(),seen=st.costSeen||0;if(n>seen){st.costSeen=n;save();const c=COST[n-1],i=n-1;setTimeout(()=>{if(scr!=='home')return;const d=$('parade').querySelector(`[data-i="${i}"]`);if(!d)return;d.classList.add('newc');const r=d.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,10);confetti();buzz(60);sayAfter(c.say+' Schau ins Stickerheft.',300);setTimeout(()=>d.classList.remove('newc'),4000)},1200)}}roundBtn();offShow();say(nm('Willkommen im Saitenzoo. '+(roundToday()?'Willst du stimmen oder spielen?':nv('Deine Tagesrunde wartet auf dich.','Willst du stimmen oder spielen?')),1))}
/* ---------- Profile: Familien-Auswahl, Menü und Wechsel ----------
   Kinder tippen einfach auf ihr Tier. Alles für Große (Profile von Erwachsenen, Elternbereich) öffnet sich
   durch 2 Sekunden Halten, solange es Kinderprofile gibt. Vom Profil eines Erwachsenen aus genügt überall ein Tipp. */
const GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>';
const RING='<span class="ring"></span>';
const face=(p,i)=>bigP(p)?`<span class="ini">${esc((p.name||'').trim()[0]||'♪')}</span>`:ani(p.avatar??i%6,'happy');
const hasKids=()=>root.profiles.some(p=>!bigP(p));
/* 2 Sekunden halten; kurzes Tippen zeigt den Hinweis, Tastatur und Vorlesehilfe lösen direkt aus */
function holdBtn(el,fn){let t=0;const off=()=>{clearTimeout(t);el.classList.remove('hold')};
 el.addEventListener('pointerdown',()=>{A();clearTimeout(t);el.classList.add('hold');t=setTimeout(()=>{off();fn()},2000)});
 ['pointerup','pointerleave','pointercancel'].forEach(v=>el.addEventListener(v,off));el.oncontextmenu=e=>e.preventDefault();
 el.onclick=e=>{if(e.detail===0)return fn();el.classList.remove('nudge');void el.offsetWidth;el.classList.add('nudge')}}
/* Start der App und Weg nach dem Laden von Profilen */
function start(){if(root.profiles.length>1)who();else if(!st.onb)hello();else enter()}
function enter(){if(!st.onb)onboard(null,root.profiles.length>1?who:hello);else if(st.set.start==='play')map();else home()}
/* Laufendes sauber beenden, bevor der Fortschritt einem anderen Profil gehört */
function leave(){pzShut();menuShut();unpause();if(rpClose)rpClose();if(warmX)warmX();if(cleanup){cleanup();cleanup=null}mic.subs.clear();PLAN=null;planBar();lastLog=null;pracAcc=0;hush()}
function switchTo(id){const i=root.profiles.findIndex(p=>p.id===id);if(i<0)return who();leave();useProfile(i);blip();enter()}
function newProfile(kind,ret){if(root.profiles.length>=MAXP)return;leave();const o=st.set,prev=st.id,set={sens:o.sens,voice:o.voice};if(o.voiceName)set.voiceName=o.voiceName;const p=mkP({set});root.profiles.push(p);useProfile(root.profiles.length-1);
 onboard(kind,()=>{const k=root.profiles.findIndex(x=>x.id===p.id);if(k>=0&&!root.profiles[k].onb){root.profiles.splice(k,1);delete lastJ[p.id];if(p.mod){root.del=(root.del||[]).concat(p.id).slice(-40);syDirty()}}useProfile(Math.max(0,root.profiles.findIndex(x=>x.id===prev)));ret()})}
/* Elternbereich merkt sich, woher er geöffnet wurde. Wurde darin ein anderes Profil gewählt, geht es zur Auswahl zurück. */
let PRET=null,GATE=false;
function openParents(f){PRET={f,id:st.id};parents()}
function parBack(){const r=PRET;PRET=null;if(r&&r.id===st.id)return r.f();start()}
/* Erster Start: neu anfangen oder Profile von einem anderen Gerät holen */
function hello(){show('hello','Saitenzoo');setBack(null);const T=(id,ic,t,s,c='')=>`<button class="big hopt ${c}" id="${id}"><span class="hic">${ic}</span><span class="htt"><b>${t}</b><small>${s}</small></span></button>`;
 $('helloBox').innerHTML=`<div class="hband">${[0,3,5].map(i=>ani(i,'happy')).join('')}</div><h1>Willkommen im Saitenzoo!</h1><p>Wer lernt Gitarre?</p>`
 +T('heKid',ani(4,'happy'),'Ein Kind','4 bis 10 Jahre, mit Tieren und Vorlesen','sun')
 +T('heBig','<span class="ini">♪</span>','Jugendliche oder Erwachsene','Ab 11 Jahren, mit Songbuch und Übungsplan')
 +`<div class="hlow"><button class="quiet" id="heGet">Profil vom anderen Gerät holen</button><button class="quiet" id="heSet">Einstellungen</button><button class="quiet" id="heQuit">App beenden</button></div>`;$('heQuit').onclick=()=>{A();quit()};
 $('heKid').onclick=()=>{A();onboard('kid',hello)};$('heBig').onclick=()=>{A();onboard('big',hello)};$('heGet').onclick=()=>{A();xfer()};$('heSet').onclick=()=>{A();openParents(hello)};curSay=''}
/* Profile holen, noch bevor es hier ein eigenes Profil gibt */
function xfer(){show('xfer','Profile holen');setBack(start);$('xfHost').appendChild($('xferCard'));$('xfDone').hidden=true;xferBind();$('xfGo').onclick=()=>{A();start()};curSay=''}
function xfState(){if(scr!=='xfer')return;const ps=root.profiles.filter(p=>p.onb);$('xfDone').hidden=!ps.length;if(ps.length)$('xfNames').innerHTML=root.profiles.map((p,i)=>p.onb?`<span class="fc">${face(p,i)}<b>${esc(pname(i))}</b></span>`:'').join('')}
/* Familien-Auswahl: das Hauptmenü über allen Profilen */
function who(){show('who','Wer spielt heute?');setBack(null);const P=root.profiles.map((p,i)=>({p,i})),kids=P.filter(x=>!bigP(x.p)),bigs=P.filter(x=>bigP(x.p)),lock=kids.length>0,adult=bigs.some(x=>grpP(x.p)==='adult');
 $('whoBox').innerHTML=(kids.length?`<div class="who">${kids.map(({p,i})=>`<button class="big" data-p="${esc(p.id)}">${face(p,i)}<span>${esc(pname(i))}</span></button>`).join('')}</div>`:'')
 +`<div class="grown"><h2>Für Große</h2>${bigs.map(({p,i})=>{const l=lock&&grpP(p)==='adult';return `<button class="gro${l?' lk':''}" data-p="${esc(p.id)}">${l?RING:''}${face(p,i)}<span><b>${esc(pname(i))}</b><small>${l?'2 Sekunden halten':grpP(p)==='teen'?'11 bis 17 Jahre':'Erwachsen'}</small></span></button>`}).join('')}
 ${!adult&&P.length<MAXP?`<button class="gro add${lock?' lk':''}" id="whoAdd">${lock?RING:''}<span class="ini">+</span><span><b>Selbst mitlernen</b><small>Eigenes Profil für Erwachsene${lock?', 2 Sekunden halten':''}</small></span></button>`:''}
 <button class="gro${lock?' lk':''}" id="whoPar">${lock?RING:''}<span class="ini g">${GEAR}</span><span><b>${lock?'Elternbereich':'Einstellungen'}</b><small>${lock?'2 Sekunden halten':'Profile, Sichern, Mikrofon'}</small></span></button></div><div class="hlow"><button class="quiet" id="whoQuit">${OFFIC}App beenden</button></div>`;$('whoQuit').onclick=()=>{A();quit()};
 const on=(el,l,fn)=>{if(!el)return;l?holdBtn(el,fn):el.onclick=()=>{A();fn()}};
 $('whoBox').querySelectorAll('[data-p]').forEach(b=>on(b,b.classList.contains('lk'),()=>switchTo(b.dataset.p)));
 on($('whoAdd'),lock,()=>newProfile('adult',who));on($('whoPar'),lock,()=>openParents(who));
 if(kids.length)say('Wer spielt heute? Tipp auf dein Tier.');else curSay=''}
/* Weg ins Hauptmenü: oben rechts auf jedem Bildschirm und oben links in jedem Dialog (.mnb).
   Nicht auf der Familien-Auswahl und beim ersten Start, denn das sind schon Hauptmenüs mit „App beenden“. */
const NOME=['hello','who','bye'],LEAN=['on','xfer','par'],OVS=['intro','warm','story','mck','done','rp'];
const HOUSE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>';
const OFFIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 3v8"/><path d="M6.3 7.2a8 8 0 1 0 11.4 0"/></svg>';
function meChip(){const b=$('bMe');b.hidden=!!DEMO||NOME.includes(scr);if(!b.hidden)b.innerHTML=LEAN.includes(scr)?HOUSE:face(st,root.cur)+`<i class="mhb">${HOUSE}</i>`}
let menuSaid='',mnZ=false,mnFrom=null;
const ovOpen=()=>OVS.some(k=>!$(k).hidden);
function menu(){if(!$('menu').hidden)return;A();$('gate').hidden=true;mnFrom=document.activeElement;
 const big=isBig(),lean=LEAN.includes(scr),over=ovOpen(),play=over||PZSCR.includes(scr),at=!over&&(scr==='home'||scr==='ahome'&&!!$('ahPlan')),own=grpOf()==='adult',P=root.profiles.map((p,i)=>({p,i})).filter(x=>x.p!==st),kids=P.filter(x=>!bigP(x.p)),bigs=P.filter(x=>bigP(x.p));
 menuSaid='';if(rpHold)rpHold();
 if(pzOn){pzHush();$('pz').hidden=true}/* aus der Pause geöffnet: sie bleibt darunter bestehen */
 else{const sp=speakEnd>performance.now();
  /* Gerätestimme lässt sich nicht anhalten: Ansage nach dem Schließen neu sprechen */
  if(sp&&!(play&&vG)){menuSaid=lastSay;hush();clearTimeout(sayT);mic.hold=false}
  if(play){mnZ=true;freeze()}else hush()}
 const F=({p,i})=>{const l=!own&&grpP(p)==='adult'&&hasKids();return `<button class="fc${l?' lk':''}" data-p="${esc(p.id)}">${l?RING:''}${face(p,i)}<b>${esc(pname(i))}</b>${l?'<small>halten</small>':''}</button>`};
 const G=(h,x)=>x.length?`<div class="mgrp"><h3>${h}</h3><div class="fcs">${x.map(F).join('')}</div></div>`:'';
 $('menuBox').innerHTML=`<div class="mtop">${lean?'':face(st,root.cur)}<h2 id="menuT">${lean?'Saitenzoo':esc(pname(root.cur))}</h2></div>
 <div class="mgo"><button class="big sun" id="mnX"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>${['les','duet','quiz'].includes(scr)&&!over?'Weiterspielen':'Weiter'}</button>${at?'':`<button class="big" id="mnHome">${HOUSE}Zum Hauptmenü</button>`}<button class="big" id="mnQuit">${OFFIC}App beenden</button></div>
 ${lean?'':`${own?G('An ein Kind übergeben',kids)+G('Andere Große',bigs):G('Wer spielt?',kids.concat(bigs))}
 <div class="mlow"><button class="quiet" id="mnWho">Alle Profile</button><button class="quiet${big?'':' lk'}" id="mnPar">${big?'':RING}${GEAR}${big?'Einstellungen':'Eltern: halten'}</button></div>`}`;
 $('menuBox').querySelectorAll('[data-p]').forEach(b=>{const f=()=>switchTo(b.dataset.p);b.classList.contains('lk')?holdBtn(b,f):b.onclick=()=>{A();f()}});
 $('mnX').onclick=menuX;if($('mnHome'))$('mnHome').onclick=()=>{A();toMain()};$('mnQuit').onclick=()=>{A();if(scr==='on')toMain();else leave();quit()};
 if(!lean){$('mnWho').onclick=()=>{A();leave();who()};const pf=()=>{leave();openParents(home)};big?$('mnPar').onclick=pf:holdBtn($('mnPar'),pf)}
 $('menu').hidden=false;$('mnX').focus({preventScroll:true})}
/* Menü schließen, ohne weiterzuspielen (auch beim Verlassen des Bildschirms) */
function menuShut(){$('menu').hidden=true;if(mnZ){mnZ=false;thaw()}}
function menuX(){menuShut();if(pzOn){$('pz').hidden=false;return $('pzGo').focus({preventScroll:true})}
 unpause();(mnFrom&&mnFrom.isConnected&&mnFrom.focus?mnFrom:$('bMe')).focus({preventScroll:true});const t=menuSaid;menuSaid='';if(t){cutNow=true;say(t,false)}else if(speakEnd>performance.now())talk()}
/* Ins Hauptmenü. Eine angefangene Einrichtung wird wie mit „Zurück“ abgebrochen, damit kein halbes Profil übrig bleibt.
   Aus dem Elternbereich geht es wie mit „Zurück“ zur Familien-Auswahl, wenn er von dort kam oder ein anderes Profil gewählt wurde. */
let onRet=null;
function toMain(){const f=scr==='on'&&!st.onb&&onRet,r=PRET,fam=scr==='xfer'||scr==='par'&&!(r&&r.id===st.id&&r.f===home);
 if(scr==='ahome'&&!$('ahPlan')){st.aon=1;save()}
 leave();if(f)return f();if(fam&&root.profiles.length>1)return who();st.onb?home():start()}
/* ---------- Pause: Eltern oder Lehrer erklären etwas. Ansage, Übung und Mikrofon ruhen, die Ansage lässt sich wiederholen ---------- */
const PZSCR=['tune','hold','map','les','duet','quiz'];
let pzOn=false,pzNext='',pzCut=false,pzHeard=false,pzAn=[],pzRec=null,pzAt=0,pzC=null,pzTok=0,pzBtn=null,pzFrom=null;
const PZI={say:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>',stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/></svg>'};
/* Übung, Aufnahme und Bewegungen anhalten und wieder loslassen (Pause und Menü) */
function freeze(){pause();pzAt=performance.now();if(pzRec)pzRec.stop();
 pzAn=document.getAnimations?document.getAnimations().filter(a=>a.playState==='running'):[];pzAn.forEach(a=>{try{a.pause()}catch(e){}})}
function thaw(){pzAn.forEach(a=>{try{a.play()}catch(e){}});pzAn=[];if(pzRec)pzRec.go(performance.now()-pzAt)}
function pzOpen(){if(pzOn||PAUSED)return;A();const speaking=speakEnd>performance.now();pzFrom=document.activeElement;pzNext='';pzHeard=false;pzCut=speaking&&!!vG;
 /* Gerätestimme oder noch ladende Aufnahme: lässt sich nicht anhalten, beginnt nach der Pause neu */
 if(speaking&&!vG){pzNext=lastSay;hush();clearTimeout(sayT);mic.hold=false}
 pzOn=true;freeze();
 /* die Aufgabe nur zeigen, wenn sie zum Bildschirm gehört und etwas anderes ist als der letzte Satz */
 const over=['intro','warm','story','mck','done'].some(k=>!$(k).hidden),rows=[];if(nowSay)rows.push([nowSay,'Ansage wiederholen']);
 if(!over&&curSay&&curSay!==nowSay)rows.push([curSay,nowSay?'Aufgabe wiederholen':'Ansage wiederholen']);
 $('pzL').innerHTML=rows.map(([t,l],i)=>`<div class="pzr"><p>„${esc(plain(t))}“</p><button class="big" data-i="${i}">${PZI.say}<span>${l}</span></button></div>`).join('');
 $('pzL').querySelectorAll('button').forEach(b=>{const [t,l]=rows[+b.dataset.i];b.dataset.l=l;b.onclick=()=>{if(pzBtn===b)return pzHush();pzSay(t,b)}});
 $('pz').hidden=false;$('pzGo').focus({preventScroll:true})}
/* Wiederholen in der Pause: eigene Tonuhr, weil die der Übung steht */
function pzHush(){pzTok++;if(pzC){try{pzC.close()}catch(e){}pzC=null}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
 if(pzBtn){pzBtn.innerHTML=PZI.say+`<span>${pzBtn.dataset.l}</span>`;pzBtn=null}}
function pzSay(t,b){pzHush();const my=pzTok,fin=()=>{if(my===pzTok)pzHush()};pzBtn=b;b.innerHTML=PZI.stop+'<span>Anhalten</span>';if(t===nowSay)pzHeard=true;
 const synth=()=>{if(!window.speechSynthesis)return fin();try{const u=new SpeechSynthesisUtterance(plain(t));u.lang='de-DE';u.rate=(st.set.age||5)<6?.86:.93;if(vox)u.voice=vox;u.onend=u.onerror=fin;speechSynthesis.speak(u)}catch(e){fin()}};
 const parts=ownVoice()&&sayParts(t);if(!parts)return synth();
 try{const c=pzC=new(window.AudioContext||window.webkitAudioContext)();c.resume().catch(()=>{});
  partClips(parts).then(cl=>{if(my!==pzTok)return;const w=layParts(c,c.destination,parts,cl,[]);const end=()=>{if(my!==pzTok)return;c.currentTime>=w?fin():setTimeout(end,200)};end()}).catch(()=>{if(my===pzTok)synth()})}catch(e){synth()}}
/* Pause beenden, ohne die Ansage neu zu starten (auch beim Verlassen des Bildschirms) */
function pzShut(){if(!pzOn)return;pzHush();pzOn=false;$('pz').hidden=true;thaw()}
function pzGo(){if(!pzOn)return;pzShut();unpause();let t=pzNext;pzNext='';
 /* schon in der Pause wiederholt: den Rest der angehaltenen Ansage nicht noch einmal sprechen */
 if(!t&&pzCut&&pzHeard){if(lastSay!==nowSay)t=lastSay;hush();clearTimeout(sayT);mic.hold=false}
 if(ac)mic.mute(ac.currentTime+.4);if(t){cutNow=true;say(t,false)}else if(speakEnd>performance.now())talk();
 if(pzFrom&&pzFrom.isConnected&&pzFrom.focus)pzFrom.focus({preventScroll:true})}
/* ---------- stimmen ---------- */
let tSel=0,introDone=false;
/* Gitarre von oben gesehen, wie das Kind sie auf dem Schoß hat: Kopf links, dicke Saite oben */
function gview(i){const Y=k=>58+k*11,post=[[70,0],[45,0],[20,0],[20,1],[45,1],[70,1]];
 let g=`<circle cx="388" cy="85" r="86" fill="#d79a58" stroke="${INK}" stroke-width="3"/><circle cx="346" cy="85" r="24" fill="#5a3517"/><rect x="395" y="52" width="10" height="66" rx="3" fill="#5a3517"/>`;
 g+=`<rect x="95" y="50" width="230" height="71" fill="#8a5a2b" stroke="${INK}" stroke-width="3"/>`;
 [128,158,186,212,236,258,278,296,312].forEach(x=>g+=`<line x1="${x}" y1="51" x2="${x}" y2="120" stroke="#d9cbb5" stroke-width="2"/>`);
 g+=`<path d="M95 46 L6 28 L6 143 L95 125Z" fill="#c98a4b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><rect x="92" y="48" width="6" height="75" fill="#f3efe6"/>`;
 S.forEach((s,k)=>{const [px,side]=post[k],py=side?119:52,ky=side?156:15,on=k===i,col=on?s.c:'#e8e1d4',y=Y(k),w=s.w*.55+1;
  const path=`M400 ${y} L95 ${y} L${px} ${py}`;
  g+=`<g data-s="${k}">`+(on?`<path d="${path}" stroke="#fff" stroke-width="${w+9}" opacity=".9" fill="none" stroke-linejoin="round"/>`:'')+
   `<path d="${path}" stroke="${on?s.c:'#e9e4da'}" stroke-width="${on?w+2:w}" fill="none" stroke-linejoin="round"/><path d="${path}" stroke="transparent" stroke-width="12" fill="none"/>`+
   `<line x1="${px}" y1="${py}" x2="${px}" y2="${ky}" stroke="${INK}" stroke-width="4"/><circle cx="${px}" cy="${py}" r="4" fill="${INK}"/>`+
   `<ellipse cx="${px}" cy="${ky}" rx="${on?13:9}" ry="${on?15:11}" fill="${col}" stroke="${INK}" stroke-width="3"/></g>`});
 const a=ani(i,'happy').replace('<svg class="ani"',`<svg x="404" y="${Y(i)-20}" width="36" height="40"`);
 const body=`<g ${st.set.lefty?'transform="translate(470,0) scale(-1,1)"':''}>${g}</g>`;
 return `<svg viewBox="0 0 470 172" role="img" aria-label="Gitarre, Saite ${S[i].n} leuchtet">${body}${st.set.lefty?a.replace(/x="404"/,'x="30"'):a}</svg>`}
function gcap(i){return `<span class="num" style="background:${S[i].c}">${S[i].n}</span><span>${i===0?'Oberste Saite – die dickste':i===5?'Unterste Saite – die dünnste':ORD[i][0].toUpperCase()+ORD[i].slice(1)+' Saite von oben'}</span><small>Folge der leuchtenden Saite mit dem Finger bis zu ihrem Wirbel. (Für Eltern: Saite ${S[i].n}; in Gitarrenbüchern heißt sie „${6-i}. Saite“, weil dort von der dünnsten aus gezählt wird.)</small>`}
/* Kind hält Gitarre: Bild */
function holdPic(){const l=st.set.lefty;const g=`
 <rect x="0" y="236" width="520" height="24" fill="#7dd56f"/>
 <rect x="170" y="190" width="200" height="16" rx="8" fill="#c98a4b"/><rect x="190" y="200" width="12" height="40" fill="#c98a4b"/><rect x="340" y="200" width="12" height="40" fill="#c98a4b"/>
 <g class="hk"><rect x="200" y="176" width="44" height="64" rx="18" fill="#2462c6"/><rect x="262" y="176" width="44" height="64" rx="18" fill="#2462c6"/>
 <rect x="196" y="90" width="114" height="100" rx="40" fill="#ff9f1c"/>
 <circle cx="253" cy="54" r="40" fill="#f6c9a0"/><path d="M213 48q8-38 46-36q36 2 34 40q-14-20-40-20t-40 16z" fill="#6b3f1f"/>
 <circle cx="239" cy="58" r="5" fill="${INK}"/><circle cx="267" cy="58" r="5" fill="${INK}"/><path d="M242 72q11 9 22 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
 <g class="hg"><g transform="rotate(-8 250 150)">
  <rect x="270" y="132" width="200" height="30" fill="#8a5a2b" stroke="${INK}" stroke-width="3"/>
  <path d="M470 128 L510 120 L510 172 L470 166Z" fill="#c98a4b" stroke="${INK}" stroke-width="3"/>
  <circle cx="205" cy="148" r="58" fill="#d79a58" stroke="${INK}" stroke-width="3"/><circle cx="262" cy="146" r="44" fill="#d79a58" stroke="${INK}" stroke-width="3"/><circle cx="246" cy="147" r="15" fill="#5a3517"/>
  ${[0,1,2,3,4,5].map(k=>`<line x1="190" y1="${136+k*4.4}" x2="472" y2="${136+k*4.4}" stroke="${k===0?S[0].c:k===5?S[5].c:'#efe7da'}" stroke-width="${k===0?4:k===5?1.6:1.4}" ${k===0?'class="hs0"':''}/>`).join('')}
  <g class="hh"><circle cx="420" cy="152" r="14" fill="#f6c9a0" stroke="${INK}" stroke-width="2.5"/><circle class="ht" cx="232" cy="160" r="14" fill="#f6c9a0" stroke="${INK}" stroke-width="2.5"/></g>
 </g></g>
`;
 const lab=(x,y,t,c)=>`<text x="${x}" y="${y}" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="20" fill="${c}" text-anchor="middle">${t}</text>`;
 const X=x=>l?520-x:x;
 return `<svg viewBox="0 0 520 260" role="img" aria-label="So hält man die Gitarre"><g ${l?'transform="translate(520,0) scale(-1,1)"':''}>${g}<g class="hl"><path d="M440 92 L432 124" stroke="${S[0].d}" stroke-width="4" marker-end="url(#ar)"/><path d="M426 208 L420 176" stroke="${S[5].d}" stroke-width="4"/></g></g>
 <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${S[0].d}"/></marker></defs>
 <g class="hl">${lab(X(444),84,'dicke Saite oben',S[0].d)}${lab(X(430),226,'dünne Saite unten',S[5].d)}</g></svg>`}
function hold(after){show('hold','So hältst du die Gitarre');$('stepHand').innerHTML=`<b>4</b>${st.set.lefty?'Rechte':'Linke'} Hand am Hals, ${st.set.lefty?'linker':'rechter'} Daumen zupft`;$('holdpic').innerHTML=holdPic();
 say(nE('So hältst du die Gitarre','.')+(` Setz dich hin. Leg die Gitarre auf dein Bein. Der lange Hals zeigt zur ${st.set.lefty?'rechten':'linken'} Seite. Die dickste Saite ist oben, ganz nah bei deinem Kinn. Die dünnste Saite ist unten. Deine ${st.set.lefty?'rechte':'linke'} Hand hält den Hals. Mit dem Daumen der ${st.set.lefty?'linken':'rechten'} Hand zupfst du über dem runden Loch. Wenn du fertig bist, tipp auf Los geht's.`));
 $('holdGo').onclick=()=>{st.holdSeen=true;save();after()}}
/* Wirbel mit ungefährer Drehmenge */
function pegSvg(turn,dir){if(!turn)return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="13" fill="#e8e1d4" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="32" r="4" fill="${INK}"/></svg>`;
 const ang=Math.min(turn,.999)*2*Math.PI,r=25,x=32+r*Math.sin(ang),y=32-r*Math.cos(ang),large=ang>Math.PI?1:0;
 const ex=32+r*Math.sin(ang),ey=32-r*Math.cos(ang),tx=Math.cos(ang),ty=Math.sin(ang);
 const head=`M${ex+tx*7} ${ey+ty*7} L${ex-tx*7} ${ey-ty*7} L${ex+8*Math.sin(ang+.35)-0} ${ey-8*Math.cos(ang+.35)+0}`;
 const a=`<path d="M32 7 A25 25 0 ${large} 1 ${x.toFixed(1)} ${y.toFixed(1)}" stroke="#ffd23f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M32 7 A25 25 0 ${large} 1 ${x.toFixed(1)} ${y.toFixed(1)}" stroke="${INK}" stroke-width="2" fill="none"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="6" fill="${INK}"/>`;
 return `<svg viewBox="0 0 64 64"><g ${dir<0?'transform="translate(64,0) scale(-1,1)"':''}>${a}</g><circle cx="32" cy="32" r="13" fill="#e8e1d4" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="32" r="4" fill="${INK}"/></svg>`}
const ORD=['erste','zweite','dritte','vierte','fünfte','sechste'];
const turnFor=a=>a>150?[1,'etwa eine ganze Umdrehung']:a>60?[.5,'etwa eine halbe Umdrehung']:a>25?[.25,'etwa eine Viertelumdrehung']:[.1,'nur ein winziges Stück'];
const mpos=c=>{const v=Math.min(Math.abs(c),200)/200;return 50+Math.sign(c)*Math.sqrt(v)*47};
const SN=['tiefe E-Saite','A-Saite','D-Saite','G-Saite','H-Saite','hohe e-Saite'];
/* Stimmen ohne Tiere für Jugendliche und Erwachsene */
const TA=(i,m)=>isBig()?`<div class="nn fit" style="--c:${S[i].c}">${S[i].n}</div>`:ani(i,m);
function tune(){if(!st.holdSeen)return hold(()=>tune());
 show('tune','Gitarre stimmen');st.tday=st.tday||{};const done=new Set(Object.keys(st.tday).filter(k=>st.tday[k]===today()).map(Number));if(done.size===6)done.clear();if(done.has(tSel)){let n=0;while(done.has(n))n++;tSel=n}let hold0=0,lastOk=0,lastT=0,hist=[],state='',lastSay=-1e9,busy=false,ema=null,trend='',heard=false,stRef=null,stT=0,wrongT=-1e9,lastF=-1e9,noteAt=0,lvs=[],trRef=null,own=null,said={},pend=null,noisy=0,lsT='';
 const kid=st.set.who==='kind';let hears=mic.on||mic.was;/* schon einmal erlaubt: gleich zuhören, ohne extra Tipp */
 const chips=()=>{$('chips').innerHTML=S.map((s,i)=>`<button class="chip ${i===tSel?'sel':''} ${done.has(i)?'done':''}" style="--c:${s.c}" data-i="${i}" aria-label="${s.name}">${TA(i,done.has(i)?'happy':'calm')}<b style="color:${s.c}">${s.n}</b><span class="ok">${STAR()}</span></button>`).join('');
  $('chips').querySelectorAll('.chip').forEach(b=>b.onclick=()=>pick(+b.dataset.i))};
 const face=m=>{$('tHero').innerHTML=TA(tSel,m)};
 const tilt=(c,lvl)=>{const ang=c==null?0:Math.max(-60,Math.min(60,c))/60*14;$('pw').style.transform=`rotate(${ang}deg)`;$('pw').classList.toggle('lvl',!!lvl)};
 const meter=c=>{const d=$('mdot');if(c==null){d.style.opacity=0;return}d.style.opacity=1;d.style.left=mpos(c)+'%';const r=Math.round(c);$('mval').textContent=Math.abs(r)<=st.set.tol?'✓':(r>0?'+':'−')+Math.abs(r)+' %'};
 const zones=()=>{const w=x=>(mpos(x)-50)*2+'%';$('zo').style.width=w(st.set.tol);$('zf').style.width=w(25);
  $('mtr').querySelectorAll('.tk').forEach(e=>e.remove());[-100,-50,50,100].forEach(c=>$('mtr').insertAdjacentHTML('beforeend',`<span class="tk" style="left:${mpos(c)}%"></span>`))};
 const setHint=(dir,turn,txt,sub,stop)=>{$('peg').className='peg '+(dir>0?'cw':dir<0?'ccw':'');$('peg').innerHTML=pegSvg(turn,dir);$('hintTx').textContent=txt;$('hintTx').classList.toggle('stop',!!stop);$('hintSub').textContent=sub||''};
 const setTrend=t=>{trend=t;$('trend').innerHTML=t==='good'?'<span class="trend good">Richtig so, weiter!</span>':t==='bad'?'<span class="trend bad">Andersrum drehen!</span>':''};
 function pick(i){tSel=i;hold0=0;stRef=null;stT=performance.now();state='';ema=null;hist=[];trRef=null;own=null;said={};pend=null;heard=false;chips();face('calm');tilt(null);meter(null);setTrend('');$('gv').innerHTML=gview(i);$('gvHint').textContent=`Aus deiner Sicht: Hals nach ${st.set.lefty?'rechts':'links'}, dicke Saite oben`;$('gcap').innerHTML=gcap(i);$('mh').classList.remove('dim');
  $('gv').querySelectorAll('[data-s]').forEach(el=>el.onclick=()=>pick(+el.dataset.s));
  setHint(0,0,isBig()?`${S[i].n}-Saite zupfen`:`Zupf ${S[i].name}!`,`${ORD[i][0].toUpperCase()+ORD[i].slice(1)} Saite von oben`);
  say(hears&&isBig()?`Zupf die ${SN[i]}.`:hears?`Zupf die ${ORD[i]} Saite von oben. Das ist ${S[i].name}, ${i===0?'die dickste Saite':i===5?'die dünnste Saite':'sie leuchtet'}.`:(kid?'Tipp auf Zuhören. Dann höre ich deine Gitarre.':'Tipp auf Zuhören. Mama oder Papa dreht am Wirbel, und du zupfst.'))}
 function success(){busy=true;done.add(tSel);st.tday=st.tday||{};st.tday[tSel]=today();save();if(!st.tuned.includes(tSel)){st.tuned.push(tSel);save()}chips();face('happy');tilt(0,true);meter(0);setTrend('');setHint(0,0,isBig()?'Gestimmt':'Juhu!','Diese Saite stimmt.');jingle();confetti();say(isBig()?`Die ${SN[tSel]} stimmt.`:nE('Juhu')+` ${S[tSel].name} klingt richtig und spielt jetzt in der Band!`);
  setTimeout(()=>{busy=false;if(scr!=='tune')return;if(done.size===6)finishTune();else{let n=(tSel+1)%6;while(done.has(n))n=(n+1)%6;pick(n)}},2400)}
 const listen=(t,w)=>{const k=t+w;if(k===lsT)return;lsT=k;const e=$('lst');e.hidden=false;e.textContent=t;e.classList.toggle('wait',!!w)};
 /* Während die App spricht, ist das Mikrofon taub. Deshalb kommt nur der erste Hinweis je Saite sofort, alle weiteren erst, wenn nichts mehr klingt. */
 const tell=(k,text,gap)=>{const now=performance.now();if(said[k]&&now-said[k]<gap)return;if(k==='stop'||k==='bad'||((k==='low'||k==='high')&&!said.low&&!said.high&&!said.fast)){pend=null;said[k]=lastSay=now;say(text,false)}else pend={k,text,at:now}};
 const flush=now=>{if(!pend||now-lastF<600||now-lastSay<4000)return;const p=pend;pend=null;if(now-p.at>3000)return;said[p.k]=lastSay=now;say(p.text,false)};
 function frame(e){if(busy)return;const now=performance.now(),dt=lastT?Math.min(now-lastT,100):16;lastT=now;
  if(e.muted){hist=[];lvs=[];noisy=0;return listen('Moment, gleich höre ich wieder zu',1)}
  /* neuer Anschlag: die ersten Millisekunden klingen zu hoch und zählen nicht */
  const lo=lvs.length?Math.min(...lvs):e.rs;lvs.push(e.rs);if(lvs.length>8)lvs.shift();if(e.rs>lo*1.8+.0006&&now-noteAt>200){noteAt=now;hist=[]}
  if(e.f<0){noisy=e.rms>Math.max(e.thr,.004)?noisy+dt:0;listen(noisy>1200?'Nur diese eine Saite klingen lassen':'Ich höre zu',noisy>1200);
   if(now-lastF>250)hist=[];if(now-lastF>700&&heard&&state!=='quiet'){state='quiet';
    /* Pfeil und letzte Messung bleiben stehen, damit man in Ruhe drehen kann */
    if(own!=null){$('mh').classList.add('dim');if(Math.abs(own)<=st.set.tol)setHint(0,0,'Fast geschafft!','Nochmal zupfen und klingen lassen.');else $('hintSub').textContent='Ein Stück drehen, dann nochmal zupfen.'}else{tilt(null);face('calm');setHint(0,0,'Nochmal zupfen!','Ich zeige dir, wo du gerade bist.')}}
   return flush(now)}
  noisy=0;listen('Ich höre zu');if(now-lastF>250)noteAt=Math.max(noteAt,now-40);lastF=now;hist.push([now,e.f]);while(now-hist[0][0]>220)hist.shift();
  if(hist.length<3||now-noteAt<140)return;
  const f=med(hist.map(h=>h[1])),T=S[tSel].f;if(med(hist.map(h=>Math.abs(cents(h[1],f))))>25)return;
  heard=true;$('mh').classList.remove('dim');const c=cents(f,T);
  /* Näher an einer anderen Saite: vermutlich die falsche gezupft. Außer die Tonhöhe hat sich beim Drehen dorthin bewegt. */
  let o=0;S.forEach((s,i)=>{if(Math.abs(cents(f,s.f))<Math.abs(cents(f,S[o].f)))o=i});
  if(o!==tSel&&Math.abs(c)>150&&!(own!=null&&Math.abs(c-own)<150)){if(state!=='other'+o){const again=state.startsWith('other');state='other'+o;hold0=0;pend=null;own=null;ema=null;trRef=null;face('calm');if(!again){const h=$('tHero');h.classList.remove('shake');void h.offsetWidth;h.classList.add('shake')}tilt(null);meter(null);setTrend('');
    setHint(0,0,isBig()?`Klingt wie die ${S[o].n}-Saite`:`Das klingt wie ${S[o].name}!`,`Such die ${ORD[tSel]} Saite von oben.${Math.abs(c)<700?` Ist sie es schon? Dann ${c<0?'kräftig fester':'lockerer'} drehen.`:''}`);
    tell('other',isBig()?`Das war die ${SN[o]}. Gesucht ist die ${SN[tSel]}.`:`Das war ${S[o].name}. Wir suchen ${S[tSel].name}, die ${ORD[tSel]} Saite von oben.`,8000)}return}
  own=c;ema=(ema==null||Math.abs(c-ema)>60)?c:ema+(c-ema)*(1-Math.exp(-dt/90));const a=Math.abs(ema),tol=st.set.tol;
  /* Trend: erst messen, wenn der Ton steht. Jede Saite sinkt nach dem Anschlag von selbst ein wenig ab. */
  if(stRef==null||Math.abs(ema-stRef)>6){stRef=ema;stT=now}
  if(now-noteAt>400){if(trRef==null||trRef*ema<0)trRef=ema;const d=Math.abs(trRef)-a;if(d>5){trRef=ema;if(a>tol)setTrend('good')}else if(d<-10){trRef=ema;setTrend('bad');tell('bad','Andersrum drehen!',7000)}}
  if(trend&&now-stT>2500&&now-wrongT>6000)setTrend('');
  const ns=ema>250?'stop':a<=tol?'ok':a<=25?'fast':ema<0?'low':'high';
  if(ns==='ok'){pend=null;/* nur ein ruhig stehender Ton zählt, nicht das Vorbeidrehen */if(Math.abs(c-ema)<6)hold0+=dt;lastOk=now;if(hold0>800)return success()}else if(now-lastOk>300&&now-noteAt>400)hold0=0;
  tilt(ema,ns==='ok');meter(ema);
  const [tn,tt]=turnFor(a),dir=ema<0?1:-1,cc=Math.round(a);
  const sub=ns==='ok'?'Klingen lassen … gleich geschafft':`${tt} ${ema<0?'fester':'lockerer'} · noch ${cc} % zu ${ema<0?'tief':'hoch'}`;
  if(ns==='ok')setHint(0,0,'Genau so!',sub);
  else if(ns==='stop')setHint(-1,1,'Stopp! Andersrum',`viel zu hoch: ${cc} % · lockerer drehen`,true);
  else setHint(dir,tn,ns==='fast'?(ema<0?'Fast! Etwas fester':'Fast! Etwas lockerer'):ema<0?'Fester drehen':'Lockerer drehen',sub);
  if((ns==='low'||ns==='high')&&now-stT>12000&&now-wrongT>25000){wrongT=now;stT=now;$('trend').innerHTML='<span class="trend bad">Ändert sich nichts? Vielleicht der falsche Wirbel.</span>';said.peg=0;tell('peg','Ändert sich der Ton beim Drehen nicht? Dann ist es vielleicht der falsche Wirbel. Folge der leuchtenden Saite mit dem Finger bis zu ihrem Wirbel.',0)}
  if(ns!==state){state=ns;const nm=S[tSel].name,who=kid?'Dreh':'Mama oder Papa, dreht';
   face(ns==='ok'||ns==='fast'?'happy':ns==='low'?'low':'high');
   if(ns==='ok')setTrend('');
   /* Große lesen die Richtung ab, das Mikrofon bleibt dabei offen */
   if(ns==='low'&&!isBig())tell('low',`${done.size?'':nm+' ist zu tief und brummt. '}${who} den Wirbel ${tt}, fester.`,40000);
   else if(ns==='high'&&!isBig())tell('high',`${done.size?'':nm+' ist zu hoch und piepst. '}${who} den Wirbel ${tt}, lockerer.`,40000);
   else if(ns==='stop')tell('stop','Stopp! Viel zu hoch. Andersrum drehen, lockerer!',6000);
   else if(ns==='fast'&&!isBig())tell('fast',nE('Fast')+' Nur noch ein winziges Stück.',20000)}}
 let gone=false;const hook=()=>{hears=true;mic.subs.add(e=>e.type==='frame'&&frame(e));$('bMic').hidden=true;$('bEar').hidden=true;$('micNote').hidden=true};
 async function startMic(auto){const ok=await mic.start();if(gone)return;hears=ok;if(ok){hook();if(auto===true)return;
   say((!introDone&&!kid?'Mama oder Papa dreht am Wirbel, du zupfst. ':'')+`Ich höre zu! Zupf die ${ORD[tSel]} Saite von oben. Zupf immer wieder, während gedreht wird.`);introDone=true}
  else{$('bMic').hidden=true;$('bEar').hidden=false;$('micNote').hidden=false;$('micNote').textContent='Das Mikrofon ist hier nicht verfügbar. Ohr-Modus: Ton hören, Saite zupfen, vergleichen. Klingt es gleich, tippe auf den Haken.';say('Hör gut zu. Klingt deine Saite genauso? Dann tipp auf den Haken.')}}
 $('bMic').onclick=startMic;$('bRef').onclick=()=>{playStr(tSel,0,.8)};$('bEar').onclick=()=>{if(!busy)success()};$('bHold').onclick=()=>hold(()=>tune());$('bPlayT').onclick=()=>map();
 zones();chips();pick(tSel);
 if(mic.on)hook();else{$('bMic').hidden=hears;$('bEar').hidden=true;$('micNote').hidden=true;if(hears||mic.fail)startMic(true)}
 mic.tune=true;cleanup=()=>{gone=busy=true;mic.tune=false}}
function finishTune(){if(!st.stk.includes('tune')){st.stk.push('tune');save()}[0,1,2,3,4,5,5,4,3,2,1,0].forEach((i,j)=>playStr(i,.3+j*.18,.5));
 over({title:'Die Band ist komplett!',stars:3,stk:'tune',again:()=>tune(),next:()=>map()});say(isBig()?'Alle sechs Saiten sind gestimmt.':nE('Wow')+' Alle sechs Tiere klingen richtig. Die Band ist komplett!')}
/* ---------- Einstieg beim ersten Start ---------- */
const GUIT=['1/4-Gitarre','1/2-Gitarre','3/4 oder größer','Noch keine Gitarre'];
/* Die Fragen sind so formuliert, dass Eltern oder ein lesendes Kind sie beantworten können.
   kind: 'kid' (bis 10), 'big' (ab 11), 'adult' (Erwachsene, ohne Altersfrage), leer = alle Altersgruppen; ret: Ziel von „Zurück“ bei der ersten Frage */
function onboard(kind,ret){const s=st.set;if(kind==='kid'&&isBig()){delete s.grp;s.age=5}if(kind==='adult'||(kind==='big'&&!isBig()))setGrp('adult');onRet=ret||start;show('on','Willkommen');const box=$('onb');let q=0;
 const big=()=>isBig();let Q=[];const QA=[
  {age:1,h:()=>'Welches Alter passt?',o:GRP.filter(x=>!kind||['teen','adult'].includes(x[0])===(kind==='big')).map(x=>x[1]),v:()=>s.grp?GRP.find(x=>x[0]===s.grp)[1]:'',set:x=>{setGrp(GRP.find(g=>g[1]===x)[0]);reQ()}},
  {name:1},
  {h:()=>'Welche Gitarre ist da?',o:GUIT,v:()=>GUIT[s.guitar??0],set:x=>{s.guitar=GUIT.indexOf(x)}},
  {h:()=>'Welche Hand zupft?',o:['Rechts (Rechtshänder)','Links (Linkshänder)'],v:()=>s.lefty?'Links (Linkshänder)':'Rechts (Rechtshänder)',set:x=>{s.lefty=x.startsWith('Links')}},
  {kid:1,h:()=>'Wer dreht beim Stimmen am Wirbel?',o:['Ein Erwachsener hilft','Das Kind dreht selbst'],v:()=>s.who==='kind'?'Das Kind dreht selbst':'Ein Erwachsener hilft',set:x=>{s.who=x.startsWith('Das Kind')?'kind':'eltern'}}];
 const reQ=()=>{Q=QA.filter(x=>(!x.kid||!big())&&!(x.age&&kind==='adult'))};reQ();
 const dotsH=n=>`<div class="dots">${[0,1,2,3,4].map(k=>`<i class="${k<n?'f':''}"></i>`).join('')}</div>`;
 const ask=()=>{if(q>=Q.length)return advice();setBack(q>0?()=>{q--;ask()}:ret||start);const it=Q[q];if(it.name)return nameStep();
  box.innerHTML=`${dotsH(q)}<div class="par"><p class="tiny" style="margin:0 0 4px">Frage ${q+1} von ${Q.length}</p><h2>${it.h()}</h2><div class="opts">${it.o.map(o=>`<button class="big ${o===it.v()?'sun':''}" data-o="${o}">${o}</button>`).join('')}</div><button class="skip" id="oSkip">Überspringen</button></div>`;
  box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{it.set(b.dataset.o);save();q++;ask()});$('oSkip').onclick=()=>{q++;ask()}};
 const lastQ=()=>{q=Q.length-1;ask()};const advice=()=>{document.body.classList.toggle('lefty',s.lefty);if(s.guitar!==3)return micStep();setBack(lastQ);
  box.innerHTML=`${dotsH(4)}<div class="par"><h2>Welche Gitarre passt?</h2><ul><li><b>4 bis 6 Jahre:</b> 1/4-Gitarre (ca. 75 cm lang)</li><li><b>6 bis 8 Jahre:</b> 1/2-Gitarre (ca. 85 cm)</li><li><b>8 bis 11 Jahre:</b> 3/4-Gitarre (ca. 92 cm)</li><li><b>Ab etwa 12 Jahren und Erwachsene:</b> 4/4-Gitarre (ca. 100 cm)</li><li><b>Nylonsaiten</b> statt Stahlsaiten: weicher für kleine Finger</li><li>Gezupft wird mit dem <b>Daumen</b>, ein Plektrum braucht es nicht.</li></ul><p style="font-size:16px">Bis die Gitarre da ist, geht es mit der Bildschirm-Gitarre: einfach die bunten Saiten antippen. Alle Lektionen funktionieren so.</p><button class="big sun" id="oNext" style="width:100%">Weiter</button></div>`;
  $('oNext').onclick=handover};
 const micStep=()=>{setBack(lastQ);box.innerHTML=`${dotsH(4)}<div class="par" style="text-align:center"><svg viewBox="0 0 220 110" style="width:min(100%,320px)"><circle cx="50" cy="55" r="40" fill="#e9f3ff"/><path d="M38 40h10l14-12v54L48 70H38z" fill="${INK}"/><path d="M70 42a18 18 0 0 1 0 26M78 34a28 28 0 0 1 0 42" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M100 55h26" stroke="#3ec46d" stroke-width="5" stroke-dasharray="6 6"/><rect x="140" y="20" width="56" height="74" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="160" y="34" width="16" height="28" rx="8" fill="${INK}"/><path d="M152 54a16 16 0 0 0 32 0M168 70v10" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
  <h2>Der Saitenzoo hört zu</h2><p style="font-size:16px;text-align:left">Über das Mikrofon erkennt die App, welche Saite gespielt wird und ob sie gestimmt ist. Die Töne werden nur auf diesem Gerät ausgewertet und nirgendwohin gesendet. Gleich fragt das Gerät nach der Erlaubnis.</p>
  <button class="big sun" id="oMic" style="width:100%">Mikrofon erlauben</button><button class="skip" id="oLater">Später, erst mit Antippen spielen</button><p class="tiny" id="oMsg"></p></div>`;
  $('oMic').onclick=async()=>{const ok=await mic.start();if(ok)handover();else{$('oMsg').textContent='Das Mikrofon ist nicht verfügbar. Kein Problem: Die Saiten lassen sich auch auf dem Bildschirm antippen. Erlauben geht auch später in den Browser-Einstellungen.';$('oMic').textContent='Weiter mit Antippen';$('oMic').onclick=handover}};
  $('oLater').onclick=handover};
 const handover=()=>{if(big()){A();st.onb=true;save();mic.subs.clear();return s.guitar===3?map():tune()}setBack(lastQ);box.innerHTML=`<div class="par" style="text-align:center"><div style="width:min(70%,260px);margin:0 auto">${holdHand()}</div><h2>Jetzt bist du dran!</h2><p style="font-size:16px">Ab hier liest die App alles vor. Wer nur beim Einrichten geholfen hat, gibt das Gerät jetzt weiter. Über das kleine Tier oben rechts geht es jederzeit ins Hauptmenü, zu anderen Profilen und zum Elternbereich.</p><button class="big sun" id="oKid" style="width:100%">Bereit!</button></div>`;
  $('oKid').onclick=()=>{A();pickAvatar()}};
 const pickAvatar=()=>{setBack(big()?lastQ:handover);mic.subs.clear();box.innerHTML=`<div class="g6 av">${S.map((x,i)=>`<button class="big" data-a="${i}" aria-label="${x.name}">${ani(i,'happy')}</button>`).join('')}</div>`;
  say(nm('Schön, dass du da bist. Such dir ein Tier aus. Das bist du!',1));
  box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{st.avatar=+b.dataset.a;save();b.classList.add('dance');blip();say(`Super! ${S[st.avatar].name} ist jetzt dein Tier.`,false);setTimeout(()=>{if(scr==='on'&&b.isConnected)firstTone()},1800)})};
 const firstTone=()=>{setBack(pickAvatar);const noG=s.guitar===3;let n=0;
  box.innerHTML=`<div class="lstage"><div class="one" id="ft">${ani(0,'calm')}</div></div><div class="gtr" id="gtr"></div><div class="mode">${mic.on?'Ich höre dich. Du kannst auch auf die Saite tippen.':'Tipp auf die leuchtende Saite.'}</div>`;gtr();glow(0);
  say(noG?'Das ist Emil. Er wohnt auf der dicksten Saite. Tipp auf die leuchtende Saite!':'Das ist Emil. Er wohnt auf der dicksten Saite, ganz oben. Zupf sie mit dem Daumen!');
  const go=()=>{n++;const el=$('ft');if(!el)return;el.innerHTML=ani(0,'happy');bounce(el);vib(0);if(n===3){cheer0();st.onb=true;save();mic.subs.clear();
    say(nE('Juhu, dein erster Ton')+(noG?' Jetzt geht es los mit Spielen.':' Jetzt stimmen wir zusammen die Gitarre.'),false);setTimeout(()=>{if(scr==='on')noG?map():tune()},3200)}};
  $('gtr').querySelectorAll('.str').forEach(b=>b.onpointerdown=ev=>{ev.preventDefault();const i=+b.dataset.i;playStr(i);if(i===0)go();else vib(i)});
  mic.subs.add(e=>{if(e.type==='pluck'&&e.f>0)go()})};
 const cheer0=()=>{jingle();confetti()};
 const nameStep=()=>{setBack(q>0?()=>{q--;ask()}:ret||start);box.innerHTML=`${dotsH(q)}<div class="par"><p class="tiny" style="margin:0 0 4px">Frage ${q+1} von ${Q.length}</p><h2>Wie ist der Vorname?</h2><p style="font-size:16px;margin:0 0 10px">Damit klingt vor allem das Lob persönlicher. Der Name bleibt auf diesem Gerät, solange kein Abgleich eingerichtet ist.</p><input id="oName" class="tin" maxlength="20" autocomplete="off" placeholder="Vorname" value="${esc(st.name||'')}"><p class="tiny" id="oNameMsg" style="min-height:2.6em"></p><button class="big sun" id="oNext" style="width:100%">Weiter</button><button class="skip" id="oSkip">Überspringen</button></div>`;
  const inp=$('oName'),msg=()=>{const o=st.name;st.name=inp.value;const v=inp.value.trim();$('oNameMsg').textContent=!v?'':nameKey()?'Die Stimme kann diesen Namen sprechen.':'Diesen Namen kann die eingebaute Stimme noch nicht sprechen. '+(big()?'In den Einstellungen':'Im Elternbereich')+' unter „Profile“ lässt er sich einmal selbst einsprechen.';st.name=o};inp.oninput=msg;msg();
  $('oNext').onclick=()=>{const v=fixName(inp.value);if(v!==(st.name||'')){st.name=v;delete st.nameRec;loadNameRec()}save();q++;ask()};$('oSkip').onclick=()=>{q++;ask()}};
 ask()}
function holdHand(){return `<svg viewBox="0 0 120 100" class="ani"><rect x="30" y="8" width="60" height="84" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="38" y="18" width="44" height="58" rx="4" fill="#bfe9ff"/><circle cx="60" cy="84" r="3" fill="${INK}"/><path d="M90 60q22 4 26 22" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M110 74l6 8 4-10" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
/* ---------- karte ---------- */
/* Hat ein Kind das Konzert schon gespielt, Stufe 2 aber noch nicht begonnen, kommen zuerst die neuen Lieder dran */
const songGap=()=>st.stars[9]&&!LV.slice(1).some(v=>v.ks.some(k=>st.stars[k]))?SONG1.find(k=>!st.stars[k]):undefined;
/* Steine, nach denen der nächste bis morgen schläft (sonst nur der direkt davor) */
const PRE={21:[8,9],10:[9,...SONG1],14:[13,15,16],17:[14,15,16]};
/* Wer die Ton-Treppe schon nach dem alten Aufbau geschafft hat, kann die leichteren neuen Steine auslassen; sie stehen offen */
const skip=k=>!st.stars[k]&&((SONG1.includes(k)&&!!st.stars[9])||([23,24,25].includes(k)&&!!st.stars[13]));
const before=k=>{let j=SEQ.indexOf(k)-1;while(j>0&&[23,24,25].includes(SEQ[j])&&skip(SEQ[j]))j--;return SEQ[j]};
/* Stein, der vor k noch an einem zweiten Tag gespielt werden soll */
const again=k=>{const p=before(k);return !st.set.unlock&&st.set.perDay>0&&['k1','k2'].includes(grpOf())&&!st.stars[k]&&TWO.includes(p)&&st.stars[p]&&!st.d2[p]?p:null};
/* Alter Aufbau: Töne schon weiter als die Griffe C und G. Dann kommen zuerst die Griffe. */
const chordGap=k=>[15,16].find(c=>!st.stars[c]&&SEQ.indexOf(c)<SEQ.indexOf(k));
function lstate(k){if(L[k].soon)return 'soon';if(k===0||st.set.unlock||st.stars[k]||(skip(k)&&[23,24,25].includes(k)))return 'open';const p=before(k);if(!st.stars[p])return 'lock';
 const n=st.set.perDay,td=today(),g=again(k);if(g!=null)return st.day[g]===td?'sleep':'lock';
 if(n>0&&(PRE[k]||[p]).some(q=>st.day[q]===td)&&Object.values(st.day).filter(d=>d===td).length>=n)return 'sleep';return 'open'}
/* Leuchtender Stein: der nach dem zuletzt gespielten oder der, der noch einen zweiten Tag braucht, sonst der erste offene ohne Sterne;
   -1, wenn keiner. Wer schon in Stufe 2 ist, wird nicht zu den neuen Liedern zurückgeschickt; sie stehen ihm offen. */
function nextStone(){const g=songGap();if(g!=null&&lstate(g)!=='lock')return lstate(g)==='open'?g:-1;
 const last=SEQ.reduce((m,k,j)=>st.stars[k]?j:m,-1);let n=SEQ.slice(last+1).find(k=>!skip(k));const c=n==null?null:chordGap(n);if(c!=null)n=c;
 if(n!=null&&!L[n].soon){if(lstate(n)==='open')return n;const a=again(n);if(a!=null)return st.day[a]===today()?-1:a;if(c!=null)return -1}
 const f=SEQ.find(k=>!st.stars[k]&&!skip(k)&&lstate(k)==='open');return f==null?-1:f}
function afterStone(k){const g=songGap();if(k===9&&g!=null)return g;const r=SEQ.slice(SEQ.indexOf(k)+1);if(SONG1.includes(k))return r.find(x=>!st.stars[x]);const n=r.find(x=>!skip(x));return chordGap(n)??n}
function goalCard(i){const v=LV[i];let d=0,stars=0;v.ks.forEach(k=>{if(st.stars[k])d++;stars+=st.stars[k]||0});const tot=v.ks.filter(k=>!skip(k)||SONG1.includes(k)).length,got=st.stk.includes('L'+v.b);
 return `<div class="lvlh">${v.n}<small>${v.sub}</small></div><div class="goal"><div><div class="gt"><span>${d} von ${tot} geschafft</span><span>★ ${stars} von ${tot*3}</span></div><div class="pb"><i style="width:${d/tot*100}%"></i></div><div class="gz">${got?'Urkunde geschafft!':`Ziel: alle ${tot} Steine spielen, dann gibt es die Urkunde.`}</div></div><div class="gc ${got?'':'no'}">${cert(i+1)}</div></div>`}
function finishA(i,n){const as=st.astars=st.astars||{};as[i]=Math.max(as[i]||0,n);save();over({title:'Geschafft!',stars:n,stk:'',again:()=>runLesson({al:i}),next:()=>map(),nx:AL[i+1]?'Als Nächstes: '+AL[i+1].t:'Der Grundkurs ist abgeschlossen. Weiter geht es im Liederbuch.'});sayAfter(VX[3-n],500)}
function map(){if(isBig())return amap();show('map','Spielen');const best=k=>st.stars[k]||0;const states=L.map((l,k)=>lstate(k));/* leuchtender Stein */const nextK=nextStone();
 $('path').innerHTML=SEQ.map(k=>{const l=L[k],s=states[k];const lvI=LV.findIndex(v=>v.a===k),z0=lvI>=0||(l.soon&&!(L[k-1]||{}).soon),hd=lvI>=0?goalCard(lvI):l.soon?'<div class="lvlh">Stufe 5 · Kleine Lieder<small>Kommt bald</small></div>':'';
  const zs=z0?(k?'</div></div>':'')+`<div class="zone z${lvI>=0?lvI:3}"><i class="zdeco zl"></i><i class="zdeco zr"></i><i class="zfl"></i><div class="zin">`:'';
  return zs+hd+`<button class="stone ${s==='open'?'':s==='sleep'?'sleep':'lock'} ${k===nextK?'next':best(k)?'done':''}" data-k="${k}" ${s==='open'?'':'aria-disabled="true"'}><div class="ph">${ani(l.a,best(k)?'happy':s==='sleep'?'low':'calm')}${s==='sleep'?MOON:''}</div><div><div class="nm">${l.t}</div><div class="stars">${[1,2,3].map(n=>STAR(best(k)>=n)).join('')}</div></div></button>`}).join('')+'</div></div>';
 $('path').insertAdjacentHTML('afterbegin',roundHtml('mapRound'));$('mapRound').onclick=()=>{A();roundStart()};
 $('path').querySelectorAll('.zone').forEach((z,zi)=>{if(zi<STORY.length){const b=document.createElement('button');b.className='zst';b.setAttribute('aria-label','Geschichte hören');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z" fill="#fff"/><path d="M12 6v14"/></svg>';b.onclick=()=>{A();story(zi)};z.appendChild(b)}});
 {const lvN=LV.findIndex(v=>v.ks.includes(nextK));if(nextK>=0&&lvN>=0&&!(st.story||{})[lvN]&&!isBig()&&!(DEMO&&DEMO.auto)){setTimeout(()=>{if(scr==='map'&&$('intro').hidden)story(lvN)},700)}}
 {const nx=$('path').querySelector('.stone.next'),rt=nx&&nx.getBoundingClientRect();if(nx&&(rt.top>innerHeight*.7||rt.top<90))setTimeout(()=>nx.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'}),600)}
 $('path').querySelectorAll('.stone').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,s=states[k];if(s!=='open'){blip();say(s==='soon'?'Das kommt bald!':s==='sleep'?'Die Gitarre schläft jetzt. Morgen geht es hier weiter! Du kannst alles andere nochmal spielen.':'Spiel zuerst den Stein davor.',false);return}lesson(k)});
 const sl=states.includes('sleep');
 say(nextK>=0?nE('Tipp auf den leuchtenden Stein')+(INFO[nextK]?' '+INFO[nextK][3]:'')+' Sammle Sterne. Am Ende der Stufe bekommst du eine Urkunde.':sl?nE('Für heute hast du alles Neue geschafft','.')+' Morgen wartet ein neuer Stein. Du kannst alles nochmal spielen.':nE('Spiel, was du magst'))}
/* ---------- lektionen ---------- */
function gtr(){$('gtr').hidden=false;$('gtr').classList.remove('neck');$('gtr').innerHTML=S.map((s,i)=>`<button class="str" data-i="${i}" style="--c:${s.c};--w:${s.w}px" aria-label="Saite ${s.n}, ${s.name}"><b>${s.n}</b><i></i></button>`).join('');
 document.body.classList.toggle('lefty',st.set.lefty)}
function vib(i){const b=document.querySelector(`.str[data-i="${i}"]`);if(!b)return;b.classList.remove('vib');void b.offsetWidth;b.classList.add('vib')}
function glow(i){document.querySelectorAll('.str').forEach(b=>b.classList.toggle('glow',+b.dataset.i===i))}
let dotN=0,dotT=0;
function dots(n,tot){if(tot===dotT&&n>dotN&&n>0)hitFx();dotN=n;dotT=tot;$('lDots').innerHTML=Array.from({length:tot},(_,k)=>`<i class="${k<n?'f':k===n?'nx':''}"></i>`).join('')+(tot?`<span class="dl">${n<tot?`Noch ${tot-n}`:'Geschafft!'}</span>`:'')}
function bounce(el){if(!el)return;el.classList.remove('dance');void el.offsetWidth;el.classList.add('dance')}
/* Treffer spüren: Noten fliegen aus dem Schallloch, die Bühne leuchtet kurz, das Gerät vibriert */
const NOTE_SVG=c=>`<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="3.2" fill="${c}"/><circle cx="17.5" cy="16" r="3.2" fill="${c}"/></svg>`;
function burst(x,y,n=7,cols){const fx=$('fx');cols=cols||S.map(s=>s.c);for(let k=0;k<n;k++){const d=document.createElement('i');d.className='nfly';d.innerHTML=k%3===2?STAR(true):NOTE_SVG(cols[k%cols.length]);d.style.left=x+'px';d.style.top=y+'px';d.style.setProperty('--dx',(Math.random()*220-110|0)+'px');d.style.setProperty('--dy',-(120+Math.random()*160|0)+'px');d.style.setProperty('--rt',(Math.random()*80-40|0)+'deg');d.style.animationDelay=(k*35)+'ms';fx.appendChild(d);setTimeout(()=>d.remove(),1500)}}
function buzz(ms=30){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
function hitFx(){const g=$('gtr'),ls=$('lStage');let x=innerWidth/2,y=innerHeight/2;
 if(g&&!g.hidden&&scr==='les'){const r=g.getBoundingClientRect();if(r.height){x=r.left+r.width*(st.set.lefty?.25:.75);y=r.top+r.height/2}}
 burst(x,y);buzz(35);if(ls){ls.classList.remove('flash');void ls.offsetWidth;ls.classList.add('flash')}
 const d=document.querySelector('#lDots i.f:last-of-type');if(d){d.classList.remove('spark');void d.offsetWidth;d.classList.add('spark')}}
/* Sprechende Tiere: das Tier im Bild bewegt den Mund, solange die Stimme spricht (bei Grady nach der Lautstärke) */
let tAn=null,tBuf=null,tEl=null,tRaf=0;
function talkTap(g){try{const a=A();if(!tAn){tAn=a.createAnalyser();tAn.fftSize=512;tBuf=new Float32Array(tAn.fftSize);const z=a.createGain();z.gain.value=0;tAn.connect(z).connect(a.destination)}g.connect(tAn)}catch(e){tAn=null}}
function talkWho(){const Q=['.scr.on .qopt.say .ani','#intro:not([hidden]) .ani','#done:not([hidden]) .ani','#quiz .qhero .ani','#warm:not([hidden]) .ani','#story:not([hidden]) .ani','.scr.on #lStage .ani','.scr.on #tHero .ani','.scr.on .who .ani','.scr.on .parade .ani','#ttl .ani'];
 for(const q of Q){const e=document.querySelector(q);if(e&&e.getClientRects().length)return e}return null}
function talk(){if(tRaf)return;const loop=()=>{const now=performance.now();if(now>speakEnd+150||!speakEnd){if(tEl)tEl.classList.remove('talk');tEl=null;tRaf=0;return}
  const w=talkWho();if(w!==tEl){if(tEl)tEl.classList.remove('talk');tEl=w;if(w)w.classList.add('talk')}
  if(tEl){let v;if(tAn&&vG&&ac&&ac.state==='running'){tAn.getFloatTimeDomainData(tBuf);let q=0;for(let k=0;k<tBuf.length;k++)q+=tBuf[k]*tBuf[k];v=Math.min(1,Math.sqrt(q/tBuf.length)*7)}else v=.5+.5*Math.sin(now/90)*Math.sin(now/37);tEl.style.setProperty('--mo',(.15+v*.85).toFixed(2))}
  tRaf=requestAnimationFrame(loop)};tRaf=requestAnimationFrame(loop)}
const shuffle=a=>{for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
function lesson(k){const I=INFO[k];if(!I)return runLesson(k);hush();$('iA').innerHTML=ani(L[k].a,'happy');$('iT').textContent=L[k].t;$('iG').textContent=I[1]+(I[4]?' '+I[4]:'');$('iS').textContent=I[2];$('intro').hidden=false;
 st.dh=(st.dh||0)+1;save();const sp=(k===0?nm(I[1],1):nE('Weiter geht es')+' '+I[0]+' '+I[1]+(I[4]?' '+I[4]:''))+' '+I[2]+(st.dh<=4?' '+VX[8]+' '+VX[9]+' '+VX[10]:'');say(sp);$('iGo').onclick=()=>{$('intro').hidden=true;hush();warmUp(()=>runLesson(k))}}
async function runLesson(k){const job=k;
 /* vor dem Spielen: einmal am Tag das Mikrofon prüfen, dann kurz üben, was zuletzt wackelte */
 if(micDue())return micCheck(()=>runLesson(job));
 if(!k.rev&&!k.jam&&k.fp!=='w'&&revDue())return runLesson({rev:revPick(),then:()=>runLesson(job),song:null,from:k.song?songs:null});
 if(k.jam)k=4;
 show('les',job.rev?'Kurz wiederholen':job.jam?'Mit der Band':k.song?k.song.t:k.al!=null?AL[k.al].t:k.fp!=null?(k.fp==='w'?FPW:FP[k.fp]).t:L[k].t);if(k.song)setBack(songs);if(job.rev&&job.from)setBack(job.from);const trOff=k===7||k.beat||job.jam;gtr();glow(-1);dots(0,0);const stage=$('lStage');let timers=[],alive=true,raf=0,iv=0,rec=null;stage.innerHTML='';
 const later=(fn,ms)=>{const h=setTimeout(()=>alive&&fn(),ms);timers.push(h);return h};
 cleanup=()=>{alive=false;timers.forEach(clearTimeout);cancelAnimationFrame(raf);clearInterval(iv);pzRec=null;if(rec&&rec.state!=='inactive')rec.stop()};
 const ok=await mic.start();if(!alive)return;
 /* Mitschnitt: Ton aufnehmen und jeden Anschlag mit Zeit, Saite, Ton und (wenn bekannt) dem richtigen Ton merken */
 const RL={ev:[],t0:performance.now(),title:$('ttl').textContent,cs:null,audio:null};lastLog=null;
 if(ok&&mic.stream&&window.MediaRecorder){try{const ch=[];rec=new MediaRecorder(mic.stream);rec.ondataavailable=e=>ch.push(e.data);rec.onstart=()=>{RL.t0=performance.now()};rec.onstop=()=>{try{if(lastRec)URL.revokeObjectURL(lastRec)}catch(e){}lastRec=RL.audio=URL.createObjectURL(new Blob(ch,{type:rec.mimeType||'audio/webm'}))};rec.start()}catch(e){rec=null}}
 /* in der Pause nichts aufnehmen, die Zeiten der Anschläge rücken mit */
 pzRec={stop(){try{if(rec&&rec.state==='recording')rec.pause()}catch(e){}},go(d){RL.t0+=d;try{if(rec&&rec.state==='paused')rec.resume()}catch(e){}}};
 const logP=(i,f,p,tap)=>{if(!alive)return;RL.ev.push({t:Math.max(0,(performance.now()-RL.t0)/1000-(tap?0:.12)),i,f:f>0?f:0,p:p||null,tap:!!tap})};
 const mark=(exp,good)=>{if(!trOff)trbRec(tKey(exp),good);const e=RL.ev[RL.ev.length-1];if(e&&e.exp===undefined&&performance.now()-RL.t0-e.t*1000<2500){e.exp=exp;e.ok=!!good}};
 const hit=(t,i,f)=>{const r=hitG(t,i,f);mark(t,r);accRec(t,r);return r};
 $('lMode').textContent=st.set.guitar===3?'Bildschirm-Gitarre: Tipp auf die bunten Saiten.':ok?'Ich höre deine Gitarre. Du kannst auch auf die Saiten tippen.':'Tipp-Modus: Tipp auf die bunten Saiten.';
 let onPluck=()=>{},onOnset=()=>{},pitchy=true,lastDeaf=-1e9,modeT=0;
 /* aim: Tonhöhe, die gerade dran ist (0 = keine). Klingen mehrere Saiten zusammen, reicht es, wenn sie deutlich dabei ist.
    Ausnahme: Der dritte Teilton einer tieferen Saite ist kein gespielter Ton. */
 let aim=()=>0,onUnclear=null;
 const alsoAim=(f,g)=>!(f>0&&([0,1200,-1200].some(o=>Math.abs(cents(f,g)-o)<=50)||Math.abs(cents(g,f*3))<=60))&&mic.sounds(g);
 /* Anschlag gehört, aber kein klarer Ton: Das liegt fast nie an der Entfernung. Nur bei wirklich leisem Ton um mehr Nähe bitten. */
 const unclear=peak=>{const n=performance.now();if(peak<mic.thr*2){if(n-lastDeaf>6e4){lastDeaf=n;say('Ich hab dich nicht gut gehört. Nochmal? Halt die Gitarre etwas näher.',false)}return}
  const m=$('lMode'),t='Das klang noch nicht klar. Zupf nur eine Saite und lass sie klingen.';if(m.textContent!==t){const old=m.textContent;m.textContent=t;clearTimeout(modeT);modeT=later(()=>{if(m.textContent===t)m.textContent=old},5000)}if(onUnclear)onUnclear()};
 /* Gegriffene Töne und Griffe: erst die Ansage ausreden lassen, dann zuhören. Solange gate zu ist, zählt nichts, was das Mikrofon hört.
    Danach zählt nur ein neuer Anschlag, kein Nachklingen. */
 let gate=true,gateN=0;
 const turn=()=>{const e=$('ngT');if(e){e.textContent=gate?'Jetzt du! Ich warte auf dich.':'Hör erst zu …';e.classList.toggle('on',gate)}};
 const quiet=(fn,ms=0)=>{const my=gateN,go=()=>{if(my!==gateN)return;if(speaking()||sayWait)return later(go,80);fn()};later(go,ms)};
 const shut=()=>{gateN++;gate=!!DEMO;turn()};
 /* Bei einem falschen Ton kurz abwarten: Geht es mit Reden weiter, war es kein Ton von der Gitarre, und die App sagt nichts dazu */
 let calmN=0;const calm=fn=>{const my=calmN,g=gateN,q=mic.rej;later(()=>{if(my===calmN&&g===gateN&&q===mic.rej)fn()},700)};
 const listen=(ms=0)=>quiet(()=>{gate=true;turn()},ms);
 mic.subs.add(e=>{if(!alive||(!gate&&e.type!=='frame'))return;if(e.type==='pluck'){let {i,f}=e;const g=pitchy?aim():0;if(g&&alsoAim(f,g)){f=g;i=near(g)}if(i>=0)vib(i);calmN++;if(f<0&&pitchy)return unclear(e.peak);logP(i,f);onPluck(i,f,e.peak,e.t)}if(e.type==='onset')onOnset(e.t)});
 $('gtr').querySelectorAll('.str').forEach(b=>b.onpointerdown=ev=>{ev.preventDefault();if(!alive)return;const i=+b.dataset.i;playStr(i);logP(i,S[i].f,[i,0],1);onOnset(A().currentTime);onPluck(i,-1,null)});
 const end=n=>{if(RL.ev.length)lastLog=RL;if(rec&&rec.state==='recording')try{rec.stop()}catch(e){}alive=false;glow(-1);clearInterval(iv);setTimeout(()=>job.rev?job.then():job.jam?job.jam():k.song?finishSong(k.song,n,k.beat):k.al!=null?finishA(k.al,n):k.fp!=null?finishFP(k.fp,n):finish(k,n),900)};
 const cheer=()=>{jingle();confetti()};
 /* 3-Versuche-Regel: nach drei Fehlversuchen geht es weiter */
 const tries=()=>{let m=0;return{miss(){return ++m>=3},reset(){m=0}}};
 if(k===0){const got=new Set();dots(0,6);stage.innerHTML=`<div class="g6">${S.map((s,i)=>`<div class="slot off" id="sl${i}">${ani(i,'calm')}</div>`).join('')}</div>`;
  say('Halte die Gitarre wie ein Baby im Arm. Jede Saite ist ein Tier. Zupf mit dem Daumen jede Saite einmal und weck alle Tiere auf!');
  onPluck=i=>{if(i<0)return;const el=$('sl'+i);if(!got.has(i)){got.add(i);el.classList.remove('off');el.innerHTML=ani(i,'happy');say(got.size===1?nm(`Ich bin ${S[i].name}!`,1):`Hallo, ich bin ${S[i].name}!`,false);dots(got.size,6);if(got.size===6){cheer();say('Alle Tiere sind wach!',false);end(3)}}el.classList.add('hi');later(()=>el.classList.remove('hi'),300)}}
 if(k===1){const N=8;let n=0;const tr=tries();dots(0,N);stage.innerHTML=`<div class="one" id="em">${ani(0,'calm')}</div>`;glow(0);
  say('Emil tanzt gern! Zupf mit dem Daumen die dickste Saite oben. Bei jedem Zupfer tanzt Emil.');
  aim=()=>S[0].f;onPluck=(i,f)=>{if(hit(0,i,f)||tr.miss()){tr.reset();n++;dots(n,N);const em=$('em');em.innerHTML=ani(0,'happy');bounce(em);blip();if(n===4)say(nE('Super, weiter so'),false);if(n>=N){cheer();say('Emil hat getanzt wie nie!',false);end(3)}}
   else calm(()=>say(`Das war ${S[i>=0?i:0].name}. Emil wohnt ganz oben auf der dicksten Saite.`,false))}}
 if(k===2){const seq=['leise','laut','leise','laut','leise','laut'];let r=0,ref=null,lastL=null,lastS=null;const tr=tries();dots(0,6);pitchy=false;
  const ask=()=>{const s=seq[r],ai=s==='leise'?2:1;stage.innerHTML=`<div class="one" id="ll" style="width:${s==='leise'?'min(170px,50%)':'min(240px,70%)'}">${ani(ai,s==='leise'?'low':'high')}</div><div class="bub">${s==='leise'?'Pssst … leise':'Laut!'}</div>`;
   say(s==='leise'?'Dodo schläft. Zupf ganz, ganz leise, dann träumt er schön.':'Anni will tanzen! Zupf laut!',false)};
  say('Laut und leise. Hör gut zu.');later(ask,2200);
  onPluck=(i,f,p)=>{const s=seq[r];if(!s)return;let good=true;
   if(p!=null){if(s==='leise'&&lastL!=null)good=p<lastL*.75;if(s==='laut'&&lastS!=null)good=p>lastS*1.3}
   if(good||tr.miss()){tr.reset();if(s==='leise')lastS=p;else lastL=p;const ll=$('ll');if(ll){ll.innerHTML=ani(s==='leise'?2:1,'happy');bounce(ll)}blip();r++;dots(r,6);
    if(r>=6){cheer();say('Du kannst laut und leise! Toll!',false);end(3)}else later(ask,1400)}
   else say(s==='leise'?'Noch leiser. Ganz sanft, wie eine Feder.':'Noch ein bisschen lauter!',false)}}
 if(k===3){const seq=shuffle([0,5,0,5,0,5]);let r=0,miss=0,wait=false;const tr=tries();dots(0,6);
  const ask=()=>{const t=seq[r];wait=true;stage.innerHTML=`<div class="one" id="dd" style="width:${t===0?'min(260px,75%)':'min(150px,45%)'}">${ani(t,'calm')}</div><div class="bub" style="color:${S[t].d}">${S[t].name}</div>`;
   say(t===0?'Wo ist Emil, der große Elefant? Er wohnt auf der dicken Saite oben.':'Wo ist Elli, die kleine Ente? Sie wohnt auf der dünnen Saite unten.',false);if(r<2)glow(t)};
  say('Dick und dünn. Ein großes und ein kleines Tier.');later(ask,1800);
  aim=()=>wait?S[seq[r]].f:0;onPluck=(i,f)=>{if(!wait)return;const t=seq[r];if(hit(t,i,f)||tr.miss()){wait=false;tr.reset();const dd=$('dd');dd.innerHTML=ani(t,'happy');bounce(dd);blip();r++;dots(r,6);glow(-1);
    if(r>=6){cheer();say('Super! Du kennst die dicke und die dünne Saite!',false);end(miss<3?3:2)}else later(ask,1300)}
   else{miss++;glow(t);calm(()=>say(`Das war ${S[i>=0?i:0].name}. Probier die leuchtende Saite!`,false))}}}
 if(k===4||k===9){const fin=k===9,DUR=DEMO&&DEMO.auto?30:fin?60:45,P=60/(fin?80:70);let n=0,t1=0;pitchy=false;dots(0,3);
  stage.innerHTML=`<div style="width:100%;display:grid;gap:16px"><div class="band">${S.map((s,i)=>`<div id="bd${i}">${ani(i,'calm')}</div>`).join('')}</div><div class="bub" id="cc">Konzert!</div></div>`;
  say(fin?'Das große Konzert! Zeig der Band alles, was du kannst: dicke und dünne Saiten, laut und leise, Regenbogen. Am Ende gibt es eine Urkunde!':'Konzert-Tag! Die Band spielt Musik. Zupf so viele Saiten, wie du magst. Es gibt kein Falsch!');
  later(()=>{const a=A();let bt=a.currentTime+.2,beat=0;t1=bt+DUR;
   const sched=()=>{while(bt<a.currentTime+.5&&bt<t1){const prog=fin?[[164.81,196,246.94],[220,261.63,329.63],[196,246.94,293.66],[164.81,196,246.94]]:[[164.81,196,246.94],[196,246.94,293.66]];const ch=prog[Math.floor(beat/8)%prog.length];
     if(beat%4===0)ch.forEach(f=>tone(f,bt,P*4,'triangle',.05,.5));if(beat%2===0)tone(ch[0]/2,bt,P*1.8,'sine',.12,.12);bt+=P;beat++}
    if(a.currentTime>t1+.5){clearInterval(iv);if(rec&&rec.state==='recording')rec.stop();cheer();say(fin?'Bravo! Du hast Stufe 1 geschafft! Hier ist deine Urkunde.':'Bravo! Was für ein Konzert!',false);end(3)}};
   iv=setInterval(sched,100);sched()},5200);
  onPluck=i=>{n++;const j=i>=0?i:Math.floor(Math.random()*6);bounce($('bd'+j));const el=$('bd'+j);if(el)el.innerHTML=ani(j,'happy');if(n===5||n===15||n===30){dots(n===5?1:n===15?2:3,3);say((n===5?nE('Toll'):n===15?nE('Weiter so'):nE('Wow, du rockst')),false)}}}
 /* Klatschen vor dem Zupfen: erst den Takt mit den Händen spüren, dann mit der Gitarre */
 const clapPhase=(P,next)=>{const N=8;let hits=new Set(),t0=0,on=false;const prev=onOnset;dots(0,N);
  const hand=(x,f)=>`<g transform="translate(${x} 0) scale(${f} 1)"><path d="M0 70c-12-6-16-20-14-34l2-20c1-5 8-5 8 0v18-30c0-6 9-6 9 0v28-34c0-6 9-6 9 0v34-28c0-6 9-6 9 0v40c4-6 10-12 15-8 3 3 0 8-4 14L22 78c-6 6-14 0-22-8Z" fill="#f6c9a0" stroke="#1d2b4f" stroke-width="3" stroke-linejoin="round"/></g>`;
  stage.innerHTML=`<div class="clap" id="clap"><div class="cring" id="cring"></div><svg viewBox="-80 -10 160 100" class="chands"><g class="hl">${hand(-16,-1)}</g><g class="hr">${hand(16,1)}</g></svg><div class="bub" id="cb">Klatsch mit!</div><div class="cdodo" id="cdodo">${dress(2,ani(2,'happy'))}</div></div>`;
  stage.onpointerdown=ev=>{if(on&&ev.target.closest('#lStage'))onOnset(A().currentTime)};
  const flash=()=>{const c=$('clap');if(!c)return;c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit')};
  onOnset=t=>{flash();if(!on)return;const b=Math.round((t-t0)/P);if(b<0||b>=N||hits.has(b))return;if(Math.abs(t-(t0+b*P))<Math.min(.3,P*.4)){hits.add(b);dots(hits.size,N)}};
  say('Erst klatschen! Klatsch in die Hände, immer wenn Dodo trommelt. Du kannst auch auf das Bild tippen.',false);
  later(()=>{const a=A(),s0=a.currentTime+.2;t0=s0+4*P;demoBeats(t0,P,N,t=>onOnset(t));for(let b=0;b<4;b++)click(s0+b*P,b===0);for(let b=0;b<N;b++)click(t0+b*P,b%4===0);on=true;
   for(let b=0;b<4;b++)later(()=>{const e=$('cb');if(e)e.textContent=String(b+1)},(.2+b*P)*1000);
   for(let b=0;b<N;b++)later(()=>{const e=$('cb');if(e)e.textContent='Klatsch!';const d=$('cdodo'),r=$('cring');[d,r].forEach(x=>{if(x){x.classList.remove('beat');void x.offsetWidth;x.classList.add('beat')}})},(.2+(4+b)*P)*1000);
   later(()=>{on=false;onOnset=prev;stage.onpointerdown=null;const h=hits.size,e=$('cb');if(e)e.textContent=h+' von '+N;say(h>=6?'Toll geklatscht! Jetzt mit der Gitarre.':'Gut gemacht! Jetzt probieren wir es mit der Gitarre.',false);later(next,3200)},(.2+(4+N)*P+.6)*1000)},5600)};
 if(k===5){let sp=st.set.speed;pitchy=false;
  const choose=()=>{stage.innerHTML=`<div class="speeds">${[ICON.snail,ani(4,'happy'),ICON.cheetah].map((ic,j)=>`<button class="big ${j===sp?'on':''}" data-j="${j}">${ic}${['Schnecke','Hase','Gepard'][j]}</button>`).join('')}</div>`;
   stage.querySelectorAll('.speeds .big').forEach(b=>b.onclick=()=>{sp=+b.dataset.j;run()});
   say('Hüpf im Takt! Wie schnell willst du? Die Schnecke ist schön langsam.')};
  let clapped=false;
  const run=()=>{if(!clapped){clapped=true;return clapPhase(60/BPM[sp],run)}const bpm=BPM[sp],P=60/bpm,N=8;let t0=0,hits=new Set(),started=false;dots(0,N);
   stage.innerHTML=`<div class="hits" id="hits"></div><div class="ball" id="ball"></div><div class="rh" id="rh">${ani(3,'calm')}</div><div class="bub" id="rb" style="position:absolute;top:10px;right:18px">Bereit?</div>`;
   let warm=0;say('Erst üben: Zupf eine Saite, dann hüpft der Ball auf Gina. Zupf viermal, so langsam du willst.',false);
   const drop=()=>{const el=$('ball');el.style.transition='transform .25s ease-in';el.style.transform='translateY(150px)';const r=$('rh');r.innerHTML=ani(3,'happy');later(()=>{el.style.transition='transform .35s ease-out';el.style.transform='translateY(0)';r.innerHTML=ani(3,'calm')},280)};
   const go=()=>{const a=A();const s0=a.currentTime+.3;t0=s0+4*P;demoBeats(t0,P,N,t=>onOnset(t));for(let b=0;b<4;b++)click(s0+b*P,b===0);for(let b=0;b<N;b++)click(t0+b*P,false);started=true;
    ['1','2','3','4'].forEach((x,j)=>later(()=>{const r=$('rb');if(r)r.textContent=x},(.3+j*P)*1000));later(()=>{const r=$('rb');if(r)r.textContent=''},(.3+4*P)*1000);
    const draw=()=>{raf=requestAnimationFrame(draw);const now=A().currentTime,ph=(now-s0)/P;const el=$('ball');if(!el)return;
     const fr=((ph%1)+1)%1;const hgt=1-4*(fr-.5)*(fr-.5);el.style.transform=`translateY(${(1-hgt)*150}px)`;
     if((now-t0)/P>N+.5){cancelAnimationFrame(raf);const h=hits.size;cheer();say(h>=6?'Wow, genau im Takt!':h>=3?'Super gehüpft!':'Gut gemacht! Mit Üben wird es immer leichter.',false);end(h>=6?3:h>=3?2:1)}};$('ball').style.transition='';draw()};
   onOnset=t=>{if(warm<4){if(started)return;warm++;drop();dots(warm,4);if(warm===4){started=null;later(()=>{dots(0,N);say(nE('Super')+' Jetzt mit Takt. Zupf immer, wenn der Ball landet. Erst zählen wir bis vier.',false);later(go,4300)},700)}return}if(!started)return;const b=Math.round((t-t0)/P);if(b<0||b>=N||hits.has(b))return;if(Math.abs(t-(t0+b*P))<Math.min(.35,P*.4)){hits.add(b);$('hits').insertAdjacentHTML('beforeend',STAR());dots(hits.size,N);const r=$('rh');r.innerHTML=ani(3,'happy');later(()=>{const q=$('rh');if(q)q.innerHTML=ani(3,'calm')},250)}}};
  choose()}
 if(k===6){const tr=tries();let step=0,strum=0;pitchy=true;dots(0,9);
  const R=r=>`M${150-r} 150 A${r} ${r} 0 0 1 ${150+r} 150`;
  stage.innerHTML=`<div style="width:100%;display:grid;justify-items:center;gap:8px"><svg class="rain" viewBox="0 0 300 160">${S.map((x,k)=>`<path id="rb${k}" d="${R(128-k*15)}" stroke="#e3e8f0" stroke-width="13" fill="none" stroke-linecap="round"/>`).join('')}<g id="rsun" opacity="0"><circle cx="150" cy="150" r="30" fill="#ffd23f" stroke="#b38600" stroke-width="3"/></g></svg><div class="bub" id="rbub">Von dick nach dünn</div></div>`;
  const color=k=>{const el=$('rb'+k);if(el)el.setAttribute('stroke',S[k].c)};
  say('Regenbogen! Zupf die Saiten nacheinander, von der dicksten oben bis zur dünnsten unten. Jede Saite malt eine Farbe.');glow(0);
  aim=()=>step<6?S[step].f:0;onPluck=(i,f)=>{if(step<6){if(hit(step,i,f)||tr.miss()){tr.reset();color(step);blip();step++;dots(step,9);glow(step<6?step:-1);
     if(step===6){pitchy=false;$('rbub').textContent='Jetzt alle zusammen!';$('rsun').setAttribute('opacity','1');say(nE('Wunderschön')+' Jetzt streich mit dem Daumen über alle Saiten auf einmal, von oben nach unten. Dreimal!',false)}}
    else calm(()=>say(`Das war ${S[i>=0?i:0].name}. Probier die leuchtende Saite!`,false));return}
   if(strum<3){strum++;dots(6+strum,9);S.forEach((x,k)=>{const el=$('rb'+k);if(el){el.setAttribute('stroke','#fff');setTimeout(()=>el.setAttribute('stroke',x.c),120+k*60)}});if(strum===3){cheer();say('Ein Regenbogen aus Musik!',false);end(3)}}}}
 if(k===7){const pats=[[0,1,2],[0,.5,1],[0,1,1.5,2]],P=.7;let r=0,miss=0,wait=false,got=[],first=0;const tr=tries();dots(0,6);pitchy=false;
  const play=()=>{const pt=pats[r];wait=false;got=[];stage.innerHTML=`<div class="one" id="ec">${ani(1,'high')}</div><div class="bub" id="eb">Hör zu …</div><div class="hits" id="eh"></div>`;
   const a=A(),t0=a.currentTime+.4;pt.forEach(b=>{tone(1500,t0+b*P,.09,'square',.1);setTimeout(()=>bounce($('ec')),(.4+b*P)*1000)});mic.mute(t0+pt[pt.length-1]*P+.5);
   later(()=>{const e=$('eb');if(e)e.textContent='Jetzt du!';$('ec').innerHTML=ani(1,'calm');wait=true;say('Jetzt du! Klatsch oder zupf nach.',false)},(.6+pt[pt.length-1]*P)*1000+500)};
  const judge=()=>{if(!wait)return;wait=false;const pt=pats[r];if(got.length===pt.length||tr.miss()){tr.reset();$('ec').innerHTML=ani(1,'happy');bounce($('ec'));$('eb').textContent='Ja!';blip();r++;dots(r,6);
    if(r<3)later(play,1400);else later(tone3,1400)}else{miss++;say(nE('Fast')+(got.length<pt.length?' Da fehlt noch was. Hör nochmal.':' Das war ein bisschen viel. Hör nochmal.'),false);later(play,2600)}};
  onOnset=t=>{if(!wait||r>=3)return;if(!got.length)first=performance.now(),later(judge,pats[r][pats[r].length-1]*P*1000+1300);got.push(t);$('eh').insertAdjacentHTML('beforeend',STAR())};
  say('Echo-Spiel! Erst klatschen wir. Anni spielt einen Rhythmus, du klatschst oder zupfst ihn nach.');later(play,3200);
  const tone3=()=>{onOnset=()=>{};pitchy=true;const seq=Array.from({length:3},()=>Math.floor(Math.random()*3));let q=0;say('Jetzt mit Tönen! Ich spiele ein Tier, du spielst es nach.',false);
   const round=()=>{const t=seq[q];wait=false;glow(-1);stage.innerHTML=`<div class="one" id="ec">${ani(t,'high')}</div><div class="bub" id="eb">Hör zu …</div>`;
    later(()=>playStr(t,0,.8),q===0?2800:500);later(()=>{$('ec').innerHTML=ani(t,'calm');$('eb').textContent='Jetzt du!';wait=true;say(`Jetzt du! Spiel ${S[t].name} nach.`,false)},q===0?4100:1800)};
   aim=()=>wait?S[seq[q]].f:0;onPluck=(i,f)=>{if(!wait)return;const t=seq[q];if(hit(t,i,f)||tr.miss()){wait=false;tr.reset();$('ec').innerHTML=ani(t,'happy');bounce($('ec'));$('eb').textContent='Ja!';blip();q++;dots(3+q,6);
     if(q>=3){cheer();say('Toll! Du bist ein Echo-Profi!',false);end(miss<3?3:2)}else later(round,1300)}
    else{miss++;glow(t);say(nE('Fast')+` Hör nochmal: ${S[t].name}.`,false);wait=false;later(()=>{playStr(t,0,.8)},1800);later(()=>{wait=true},2900)}};round()}}
 /* ---------- Stufe 2: gegriffene Töne ---------- */
 const nf=([s,fr])=>S[s].f*2**(fr/12);
 const noteIs=(f,n)=>!!DEMO||f>0&&[0,1200,-1200].some(o=>Math.abs(cents(f,nf(n))-o)<=50);
 const noteHit=(f,n)=>{const r=noteIs(f,n);mark(n,r);return r};
 const fb=(tg,onNote)=>{const g=$('gtr');g.classList.add('neck');
  g.innerHTML=`<div class="frow fh"><span class="fo"></span><div class="fcells"><span>1</span><span>2</span><span>3</span></div></div>`+S.map((s,i)=>`<div class="frow" style="--c:${s.c};--w:${s.w}px"><button class="fo ${tg&&tg[0]===i&&tg[1]===0?'glow':''}" data-s="${i}" data-f="0" aria-label="Saite ${s.n} leer">${s.n}</button><div class="fcells">${[1,2,3].map(f=>`<button data-s="${i}" data-f="${f}" aria-label="Saite ${s.n}, Feld ${f}">${tg&&tg[0]===i&&tg[1]===f?`<b class="fdot">${f}</b>`:''}</button>`).join('')}</div></div>`).join('');
  g.querySelectorAll('button').forEach(b=>b.onpointerdown=ev=>{ev.preventDefault();if(!alive)return;const n=[+b.dataset.s,+b.dataset.f];playF(nf(n));logP(n[0],nf(n),n,1);onNote(n)})};
 const TURN='<div class="turn" id="ngT" role="status"></div>';
 const chip=(n,cls)=>`<span class="nt ${cls}${nLen(n)>=2?' lg':nLen(n)<1?' sh':''}" style="--c:${S[n[0]].c}">${n[1]||'○'}</span>`;
 const micOn=()=>ok&&st.set.guitar!==3;
 const bandCh=(H,c)=>{const e=$('bCh');if(e)e.textContent=CHN[c[0]]};
 const bandBeat=(H,b,t,B)=>{const c=H.chordAt(b),q=Math.floor(b)%4,full=!micOn();bandCh(H,c);
  if(full){if(q===0||q===2){drum('k',t);bassN(bassM(q===0?c[0]:c[2]),t);bandHit(0)}else{drum('sn',t,.8)}drum('h',t);drum('h',t+B/2000,.6);bandHit(1)}
  if(q===1||q===3){glock(glM(c[1]),t+B/2000);glock(glM(c[2]),t+B/2000+.02,.06);bandHit(2)}};
 const bandAnswer=(H,j)=>{const a=A(),t=a.currentTime+.08,c=H.chordOf(j);bandCh(H,c);[0,1,2].forEach((x,k)=>glock(glM(c[x]),t+k*.07,.07));bandHit(2);if(!micOn()){bassN(bassM(c[0]),t,.45);drum('h',t);bandHit(0);bandHit(1)}};
 const bandReplay=(H,seq,beat,t0)=>{const a=A(),base=a.currentTime+t0/1000;for(let b=0;b<Math.ceil(H.beats);b++){const t=base+b*beat/1000;later(()=>{const c=H.chordAt(b),q=b%4;bandCh(H,c);if(q===0||q===2){bassN(bassM(q===0?c[0]:c[2]),A().currentTime,.5);drum('k',A().currentTime);bandHit(0)}else drum('sn',A().currentTime,.7);drum('h',A().currentTime,.7);bandHit(1);if(q===1||q===3){glock(glM(c[1]),A().currentTime,.06);bandHit(2)}},t0+b*beat)}};
 const noteGame=(seq,intro,outro,replay)=>{let r=0,miss=0,last=-1;const tr=tries();dots(0,seq.length);const BH=seq.length>=8?harm(seq):null;bandUI(!!BH);
  const adv=()=>{shut();/* die App hört ihr eigenes Lob nicht als Ton */mic.mute(A().currentTime+.35);tr.reset();if(BH)bandAnswer(BH,r);else blip();r++;dots(r,seq.length);bounce($('ng'));if(r>=seq.length){fb(null,()=>{});draw();say(outro,false);
     if(replay){const [tm,te]=playSeq(seq,replay,2600,()=>alive);if(BH)bandReplay(BH,seq,replay,2600);later(()=>{cheer();end(miss<4?3:2)},te+400)}else{cheer();end(miss<4?3:2)}}else{draw();tell()}};
  const tell=()=>{if(r>=seq.length)return;listen(60);const fr=seq[r][1];if(fr===last&&r>2)return;last=fr;say(isBig()?(fr===0?'Leere Saite.':fr===1?'Finger eins, erstes Feld.':fr===2?'Finger zwei, zweites Feld.':'Finger drei, drittes Feld.'):fr===0?'Jetzt ohne Finger. Zupf die leuchtende Saite.':fr===1?'Finger eins ins erste Feld. Drück fest und zupf!':fr===2?'Finger zwei ins zweite Feld. Drück fest und zupf!':'Finger drei ins dritte Feld. Drück fest und zupf!',false)};
  const draw=()=>{const n=seq[Math.min(r,seq.length-1)],fin=r>=seq.length;stage.innerHTML=`<div style="width:100%;display:grid;gap:10px;justify-items:center"><div class="one" id="ng" style="width:min(150px,42%)">${isBig()?`<div class="nn" style="--c:${S[n[0]].c}">${fin?'✓':NN(n)}</div>`:ani(n[0],fin?'happy':'calm')}</div><div class="bub">${fin?'Geschafft!':(isBig()?`Ton ${NN(n)} · ${S[n[0]].n}-Saite · `:'')+(n[1]?`Finger ${n[1]} · Feld ${n[1]}`:isBig()?'leer':'Ohne Finger')}</div>${fin?'':TURN}<div class="song">${seq.map((x,j)=>chip(x,j<r?'past':j===r?'cur':'')).join('')}</div></div>`;if(!fin)fb(n,onN);turn()};
  const onN=n=>{if(r>=seq.length)return;const t=seq[r],g=!!DEMO||n[0]===t[0]&&n[1]===t[1];mark(t,g);if(g)adv();else nope()};
  const nope=()=>{miss++;if(tr.miss())return adv();shut();listen(60);say(isBig()?'Nicht ganz. Schlag den gezeigten Ton nochmal an.':nE('Fast')+(seq[r][1]?' Drück den Finger fest auf den leuchtenden Punkt und zupf nochmal.':' Nimm den Finger weg und zupf die leuchtende Saite.'),false)};
  aim=()=>r<seq.length?nf(seq[r]):0;const right=()=>{mark(seq[r],true);adv()};let foggy=-1;
  /* vor „Fast!“ noch einmal hinhören: Der richtige Ton kann neben einer mitgezupften Saite etwas später deutlich werden */
  const check=f=>calm(()=>{if(alsoAim(f,aim()))return right();mark(seq[r],false);nope()});
  onPluck=(i,f)=>{if(r>=seq.length)return;if(noteIs(f,seq[r]))right();else check(f)};
  /* unklarer Ton: beim ersten Mal nur anzeigen, danach mit der Ansage helfen */
  onUnclear=()=>{if(r>=seq.length)return;if(foggy===r)check(-1);else{foggy=r;calm(()=>{if(alsoAim(-1,aim()))right()})}};
  shut();say(intro);draw();quiet(tell,500)};
 if(k===10){const l=st.set.lefty,X=[196,150,104,58],H=[78,60,68,92];let seq=[0,1,2,3,...shuffle([0,1,2,3])],r=0,tapped=false;const tr=tries();dots(0,8);pitchy=false;$('gtr').hidden=true;$('lMode').textContent='';
  const names=['Zeigefinger','Mittelfinger','Ringfinger','kleine Finger'];
  const draw=()=>{const t=seq[r];stage.innerHTML=`<div style="width:100%;display:grid;justify-items:center;gap:6px"><svg viewBox="0 0 280 250" style="width:min(100%,330px)"><g ${l?'transform="translate(280,0) scale(-1,1)"':''}><rect x="34" y="130" width="188" height="112" rx="44" fill="#f6c9a0" stroke="${INK}" stroke-width="3"/><rect x="214" y="128" width="40" height="84" rx="20" fill="#f6c9a0" stroke="${INK}" stroke-width="3" transform="rotate(28 234 170)"/>${X.map((x,j)=>`<g data-g="${j}" style="cursor:pointer"><rect x="${x-19}" y="${H[j]-40}" width="38" height="${190-H[j]}" rx="19" fill="${t===j&&r<8?'#ffe680':'#f6c9a0'}" stroke="${INK}" stroke-width="3"/></g>`).join('')}</g>${X.map((x,j)=>`<g data-g="${j}" style="cursor:pointer"><circle cx="${l?280-x:x}" cy="${H[j]-14}" r="16" fill="${t===j&&r<8?'#ffd23f':'#fff'}" stroke="${INK}" stroke-width="3"/><text x="${l?280-x:x}" y="${H[j]-7}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="20" fill="${INK}">${j+1}</text></g>`).join('')}${r<8?`<g transform="translate(${l?280-X[t]:X[t]},${H[t]-14})" pointer-events="none"><circle class="tapring" r="18" fill="none" stroke="#ff5f7a" stroke-width="4"/><g class="taphand"><path transform="translate(0,10)" d="M-6 10a6 6 0 0 1 12 0v20l15 4a9 9 0 0 1 7 10l-3 16a10 10 0 0 1-10 8H-3a10 10 0 0 1-8-4l-14-19a6 6 0 0 1 9-8l10 8z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g></g>`:''}</svg><div class="bub">${r<8?`Tipp auf Finger ${t+1}`:'Geschafft!'}</div>${r<8?'<p class="taphint">Hier auf dem Bildschirm. Die Gitarre brauchst du noch nicht.</p>':''}</div>`;
   stage.querySelectorAll('[data-g]').forEach(e=>e.onpointerdown=ev=>{ev.preventDefault();if(!alive||r>=8)return;tapped=true;if(+e.dataset.g===seq[r]||tr.miss()){tr.reset();blip();r++;dots(r,8);if(r>=8){draw();cheer();say('Super! Deine Finger sind bereit zum Greifen.',false);end(3)}else{draw();ask()}}else say(nE('Fast')+' Tipp auf den gelben Finger.',false)})};
  const ask=()=>{const t=seq[r];say(t===0?'Tipp auf Finger eins. Das ist der Zeigefinger.':t===1?'Tipp auf Finger zwei. Das ist der Mittelfinger.':t===2?'Tipp auf Finger drei. Das ist der Ringfinger.':'Tipp auf Finger vier. Das ist der kleine Finger.',false)};
  /* erst fragen, wenn die Einleitung zu Ende gesprochen ist; wer schon getippt hat, bekam die Frage bereits */
  const first=()=>{if(tapped)return;if(speakEnd>performance.now())later(first,400);else ask()};
  say(`Das ist deine ${l?'rechte':'linke'} Hand. Mit ihr greifst du die Töne. Jeder Finger hat eine Nummer. Tipp hier auf dem Bildschirm auf den gelben Finger. Die Gitarre brauchst du noch nicht.`);draw();later(first,7500)}
 /* Mitspielen im Takt: Die App gibt das Tempo vor. Ein Ton zählt, wenn er gespielt wird, solange er dran ist. */
 const beatGame=seq=>{mic.fast=true;if(st.clapDay!==today()){st.clapDay=today();save();return clapPhase(60/[60,80,100][st.set.speed||0],()=>beatGame(seq))}const B=60000/[60,80,100][st.set.speed||0],N=seq.length,at=[];let t=0,i=-1,hits=0,got=false;seq.forEach(n=>{at.push(t);t+=nLen(n)*B});dots(0,N);const BH=harm(seq);bandUI(true);
  const draw=()=>{const fin=i>=N,n=seq[Math.max(0,Math.min(i,N-1))];stage.innerHTML=`<div style="width:100%;display:grid;gap:10px;justify-items:center"><div class="one" id="ng" style="width:min(150px,42%)">${isBig()?`<div class="nn" style="--c:${S[n[0]].c}">${fin?'✓':NN(n)}</div>`:ani(n[0],fin?'happy':'calm')}</div><div class="bub" id="bgB">${fin?`${hits} von ${N} Tönen im Takt`:i<0?'Gleich geht es los …':n[1]?`Finger ${n[1]} · Feld ${n[1]}`:'Ohne Finger'}</div><div class="song">${seq.map((x,j)=>chip(x,j<i?'past':j===i?'cur':'')).join('')}</div></div>`;fb(fin||i<0?null:n,n2=>{if(i>=0&&i<N&&!got){const g=!!DEMO||n2[0]===seq[i][0]&&n2[1]===seq[i][1];mark(seq[i],g);if(g)ok()}})};
  const ok=()=>{if(got)return;got=true;hits++;dots(hits,N);bounce($('ng'))};
  aim=()=>i>=0&&i<N&&!got?nf(seq[i]):0;onPluck=(pi,f)=>{if(i>=0&&i<N&&!got&&noteHit(f,seq[i]))ok()};
  say('Jetzt im Takt. Erst zählen wir bis vier, dann spielst du mit.');draw();const lead=5600+4*B;
  for(let c=0;c<4;c++)later(()=>{click(A().currentTime,c===0);const e=$('bgB');if(e)e.textContent=String(4-c)},5600+c*B);
  for(let b2=0;b2*B<t;b2++)later(()=>{const tt=A().currentTime;if(micOn())click(tt,b2%4===0);bandBeat(BH,b2,tt,B)},lead+b2*B);
  seq.forEach((n,j)=>later(()=>{i=j;got=false;draw()},lead+at[j]-Math.min(160,B*.22)));if(DEMO)seq.forEach((n,j)=>later(()=>{if(Math.random()<.92)onPluck(n[0],-1,null)},lead+at[j]+60));
  later(()=>{i=N;draw();cheer();end(hits>=N*.8?3:hits>=N*.5?2:1)},lead+t+500)};
 const chordGame=(seq,intro,outro,CS,aI)=>{RL.cs=CS===CH?'CH':'AC';let r=0,miss=0,last='',busy=0;const tr=tries();pitchy=false;dots(0,seq.length);
  const cfb=c=>{const g=$('gtr');g.classList.add('neck');const on=i=>c&&c.nt.some(n=>n[0]===i),fg=(i,f)=>c&&c.fg.find(x=>x[0]===i&&x[1]===f);
   g.innerHTML=`<div class="frow fh"><span class="fo"></span><div class="fcells"><span>1</span><span>2</span><span>3</span></div></div>`+S.map((q,i)=>`<div class="frow" style="--c:${q.c};--w:${q.w}px;${on(i)?'':'opacity:.3'}"><span class="fo">${q.n}</span><div class="fcells">${[1,2,3].map(f=>`<span>${fg(i,f)?`<b class="fdot">${fg(i,f)[2]}</b>`:''}</span>`).join('')}</div></div>`).join('');
   g.onpointerdown=ev=>{ev.preventDefault();if(!alive||r>=seq.length)return;const c=CS[seq[r]];c.nt.forEach((n,j)=>playF(NF(n),j*.045,.5));logP(-1,0,null,1);Object.assign(RL.ev[RL.ev.length-1]||{},{ch:seq[r],exp:seq[r],ok:true});trbRec(tKey(seq[r],CS===CH?'CH':'AC'),true);adv()}};
  const draw=()=>{const fin=r>=seq.length,c=CS[seq[Math.min(r,seq.length-1)]];stage.innerHTML=`<div style="width:100%;display:grid;gap:10px;justify-items:center"><div class="one" id="ng" style="width:min(140px,40%)">${CS===CH?ani(aI,fin?'happy':'calm'):`<div class="nn" style="--c:${S[aI].c}">${fin?'✓':c.t}</div>`}</div><div class="bub">${fin?'Geschafft!':(CS===CH?'Griff ':'Akkord ')+c.t}</div>${fin?'':TURN}<div class="song">${seq.map((x,j)=>`<span class="nt ${j<r?'past':j===r?'cur':''}" style="--c:${S[x==='C'?4:x==='G'?5:x==='D'?3:x==='Am'?1:0].c};font-size:${x.length>1?14:20}px">${x}</span>`).join('')}</div></div>`;cfb(fin?null:c);turn()};
  const tell=()=>{if(r>=seq.length)return;listen(60);if(seq[r]===last)return;last=seq[r];say(CS[last].say,false)};
  const adv=()=>{shut();mic.mute(A().currentTime+.35);tr.reset();blip();r++;dots(r,seq.length);draw();bounce($('ng'));if(r>=seq.length){$('gtr').onpointerdown=null;say(outro,false);cheer();end(miss<3?3:2)}else tell()};
  onPluck=(pi,pf,pk,t)=>{const now=performance.now();if(r>=seq.length||now<busy)return;busy=now+900;later(()=>{if(r>=seq.length)return;const h=chordHeard(CS),t=seq[r],mx=Math.max(...Object.values(h)),best=Object.keys(h).find(x=>h[x]===mx)||t,good=h[t]>=mx*.92;const at=Math.max(0,(performance.now()-RL.t0)/1000-.5),fin=()=>{RL.ev.push({t:at,i:-1,f:0,ch:good?t:best,exp:t,ok:good});trbRec(tKey(t,CS===CH?'CH':'AC'),good);if(good||tr.miss())return adv();miss++;shut();listen(60);say(CS===CH?nE('Fast')+' '+CNOPE:'Nicht ganz. Prüf die Finger und schlag den Akkord nochmal an.',false)};good?fin():calm(fin)},Math.max(0,380-(t?(A().currentTime-t)*1000:0)))};
  cleanup=(c0=>()=>{c0();$('gtr').onpointerdown=null})(cleanup);
  shut();say(intro);draw();quiet(tell,500)};
 /* Kurz wiederholen: höchstens zwei Töne oder Griffe, die zuletzt oft danebengingen */
 const strGame=(seq,intro,outro)=>{let r=0,wait=false;const tr=tries();dots(0,seq.length);
  const ask=()=>{const t=seq[r];wait=true;stage.innerHTML=`<div class="one" id="rv" style="width:min(200px,55%)">${ani(t,'calm')}</div><div class="bub" style="color:${S[t].d}">${S[t].name}</div>`;glow(t);say(`Zupf die ${ORD[t]} Saite von oben.`,false)};
  aim=()=>wait?S[seq[r]].f:0;onPluck=(i,f)=>{if(!wait)return;const t=seq[r];if(hit(t,i,f)||tr.miss()){wait=false;tr.reset();$('rv').innerHTML=ani(t,'happy');bounce($('rv'));blip();r++;dots(r,seq.length);glow(-1);if(r>=seq.length){cheer();say(outro,false);later(()=>end(3),1400)}else later(ask,1300)}
   else calm(()=>say(`Das war ${S[i>=0?i:0].name}. Probier die leuchtende Saite!`,false))};
  stage.innerHTML=`<div class="one" style="width:min(200px,55%)">${ani(seq[0],'calm')}</div>`;say(intro);later(ask,2800)};
 if(job.rev){const it=job.rev.map(tParse),q=it.length>1?[0,1,0,1]:[0,0,0],intro=nv('Erst üben wir kurz, was noch wackelt.','Mit Üben wird es immer leichter.'),outro=nv('Das klappt schon viel besser!',isBig()?'Gut.':'Super!');st.revAt=Date.now();save();
  if(it[0].ch)chordGame(q.map(x=>it[x].ch),intro,outro,it[0].cs==='CH'?CH:AC,isBig()?0:4);
  else if(!isBig()&&it.every(x=>!x.n[1]))strGame(q.map(x=>it[x].n[0]),intro,outro);
  else noteGame(q.map(x=>it[x].n),intro,outro)}
 if(k>=15&&k<=19){const c=CL[k-15];chordGame(c[0],c[1],c[2],CH,L[k].a)}
 if(k.fp!=null){const a=k.fp==='w'?FPW:FP[k.fp];noteGame(sNotes(a),a.say[0],a.say[1],a.rp)}
 if(k.al!=null){const a=AL[k.al];if(a.ch)chordGame(a.ch,a.say[0],a.say[1],AC,k.al%6);else noteGame(sNotes(a),a.say[0],a.say[1],a.rp)}
 if(k.song&&k.beat)beatGame(sNotes(k.song));else if(k.song)noteGame(sNotes(k.song),'Ein Lied aus dem Liederbuch. Spiel Ton für Ton. Ich warte auf dich.','Geschafft! Hör mal, so klingt dein Lied.',480);
 if(k===11)noteGame([[5,0],[5,1],[5,0],[5,1],[5,1],[5,0],[5,1],[5,0]],'Elli klettert! Wenn du einen Finger auf die Saite drückst, wird der Ton höher. Drück gleich neben das Metallstäbchen, dann klingt es schön.','Super! Du kannst jetzt Töne greifen.');
 if(k===12)noteGame([[4,0],[4,1],[4,0],[4,1],[4,1],[4,0],[4,1],[4,0]],'Hops klettert! Jetzt greifen wir auf der Saite von Hops, eine Saite höher als Elli.','Super! Toll gegriffen.');
 if(k===23)noteGame([[5,0],[5,3],[5,0],[5,3],[5,3],[5,1],[5,3],[5,0]],'Elli klettert! Finger drei auf die Saite von Elli ins dritte Feld.','Elli ist ganz oben! Toll gegriffen.');
 if(k===24)noteGame([[4,0],[4,3],[4,0],[4,3],[4,3],[4,1],[4,3],[4,0]],'Hops klettert! Finger drei ins dritte Feld.','Hops ist oben angekommen! Toll gegriffen.');
 /* eigenes kleines Stück: nur leere Saiten und Finger 1 */
 if(k===25)noteGame([[3,0],[4,1],[4,1],[5,0],[5,1],[5,0],[4,0],[4,0],[3,0],[4,1,2]],'Spiel Ton für Ton. Ich warte auf dich.','Geschafft! Hör mal, so klingt dein Lied.',480);
 if(k===13)noteGame([[4,1],[4,3],[5,0],[5,1],[5,3],[5,1],[5,0],[4,3],[4,1]],'Die Ton-Treppe! Wir steigen fünf Töne hoch und wieder runter. Ich warte auf dich.','Hoch und wieder runter! Hör mal, deine Ton-Treppe.',450);
 if(k===14)noteGame([[5,3],[5,0],[5,0],[5,1],[4,3],[4,3],[4,1],[4,3],[5,0],[5,1],[5,3],[5,3],[5,3]],'Ein echtes Lied: Hänschen klein. Spiel Ton für Ton. Ich warte auf dich.','Du hast Hänschen klein gespielt! Hör mal, so klingt dein Lied.',520);
 if(k===8){const song=[0,0,5,0,0,5,1,2,3,4,5,5,0];let r=0;const tr=tries();dots(0,1);
  const draw=()=>{stage.innerHTML=`<div style="width:100%;display:grid;gap:12px;justify-items:center"><div class="one" id="sg" style="width:min(180px,50%)">${ani(song[Math.min(r,song.length-1)],r>=song.length?'happy':'calm')}</div><div class="song">${song.map((t,j)=>`<span class="${j<r?'past':j===r?'cur':''}">${ani(t,j<r?'happy':'calm')}</span>`).join('')}</div></div>`;glow(r<song.length?song[r]:-1)};
  say('Unser erstes Lied: Emil weckt Elli. Spiel immer das große Tier. Ich warte auf dich.');draw();
  aim=()=>r<song.length?S[song[r]].f:0;onPluck=(i,f)=>{if(r>=song.length)return;if(hit(song[r],i,f)||tr.miss()){tr.reset();r++;draw();bounce($('sg'));if(r===6)say('Halbzeit! '+nE('Super'),false);
    if(r>=song.length){glow(-1);dots(1,1);say('Das ganze Lied! Hör mal, so klingt es.',false);song.forEach((t,j)=>playStr(t,2.2+j*.6,.6));later(()=>{cheer();end(3)},(2.2+song.length*.6)*1000)}}}}
 /* Lied auf leeren Saiten: Es geht erst weiter, wenn das Kind wirklich zupft. Solange Elli spielt, hört das Mikrofon weg. */
 if(OPEN1[k]){const o=OPEN1[k],seq=[...o.s].map(Number),B=480,ph=o.m.split('|').map(x=>x.split(' ').map(y=>{const [h,d]=y.split(':');return [+h,d?+d:1]})),pl=ph.map(x=>x.reduce((a,q)=>a+q[1],0)),N=seq.length;
  let r=0,wait=false,heard=false;const tr=tries();dots(0,N);bandUI(true);
  const draw=()=>{const fin=r>=N;stage.innerHTML=`<div style="width:100%;display:grid;gap:10px;justify-items:center"><div class="one" id="sg" style="width:min(150px,42%)">${ani(seq[Math.min(r,N-1)],fin?'happy':'calm')}</div><div class="bub" id="sb"></div><div class="song osong">${seq.map((t,j)=>`<span class="${j<r?'past':j===r?'cur':''}">${ani(t,j<r?'happy':'calm')}</span>`).join('')}</div></div>`};
  const bub=t=>{const e=$('sb');if(e)e.textContent=t};
  const turn=()=>{wait=true;heard=false;draw();glow(seq[r]);bub(`Du bist dran: ${S[seq[r]].name}`)};
  const phrase=j=>{let t=.04;const a=A(),t0=a.currentTime;ph[j].forEach(([h,d])=>{glock(81+h,t0+t,.16);later(()=>bandHit(2),t*1000);t+=d*B/1000});mic.mute(t0+t+.15);return t*1000};
  /* Nachklingende Saiten zählen nicht: nötig ist ein neuer Anschlag oder vorher Stille */
  mic.subs.add(e=>{if(alive&&wait&&e.type==='frame'&&!e.muted&&e.rms<=e.thr)heard=true});onOnset=()=>{if(wait)heard=true};
  aim=()=>wait?S[seq[r]].f:0;onPluck=(i,f,p)=>{if(!wait||(p!==null&&!heard))return;const t=seq[r];
   if(!(hit(t,i,f)||tr.miss())){heard=false;return calm(()=>say(`Das war ${S[i>=0?i:0].name}. Probier die leuchtende Saite!`,false))}
   wait=false;tr.reset();glow(-1);const sg=$('sg');sg.innerHTML=ani(t,'happy');bounce(sg);bub('Elli spielt die Melodie');const ms=phrase(r);r++;dots(r,N);
   if(r<N)return later(turn,ms);
   later(()=>{draw();bub('Geschafft!');say('Das ganze Lied! Hör mal, so klingt es.',false);let at=3400;seq.forEach((q,j)=>{later(()=>{playStr(q,0,.6);bandHit(0);phrase(j)},at);at+=pl[j]*B});later(()=>{cheer();end(3)},at+500)},ms)};
  say('Zupf die leuchtende Saite. Ich warte auf dich.');turn()}
}
function finish(k,n){st.stars[k]=Math.max(st.stars[k]||0,n);if(!st.day[k])st.day[k]=today();else if(st.day[k]!==today())st.d2[k]=1;const key='L'+k;const nu=!st.stk.includes(key);if(nu)st.stk.push(key);save();
 const nk=afterStone(k),ns=L[nk]?lstate(nk):'soon',fresh1=!st.stars[nk];const nx=ns==='open'&&INFO[nk]?`Als Nächstes: ${L[nk].t}`:ns==='sleep'?'Für heute geschafft! Morgen wartet ein neuer Stein.':ns==='soon'?'Du hast alles geschafft, was es bis jetzt gibt!':'';
 over({title:['Toll!','Super!','Klasse!','Wow!','Bravo!'][k%5],stars:n,stk:key,rec:(k===4||k===9)&&lastRec,again:()=>runLesson(k),next:()=>map(),nx});
 const sp=(n===3?nE('Das hast du toll gemacht'):nE('Gut gemacht'))+' '+VX[3-n]+(nu?' '+VX[3]:'')+(ROUND?'':(n<3?' '+VX[4]:'')+(ns==='open'&&INFO[nk]&&fresh1?' '+INFO[nk][3]:ns==='sleep'?' '+VX[5]+' '+VX[6]:ns==='soon'?' '+VX[7]:''));sayAfter(sp,500)}
/* Replay: Aufnahme anhören, dabei sehen, welche Saite und welcher Ton gespielt wurde, und auf Wunsch die Korrektur */
function rpPos(e){if(e.p)return e.p;const ex=Array.isArray(e.exp)?e.exp:null;if(e.ok&&ex)return ex;if(e.ok&&typeof e.exp==='number')return [e.exp,0];
 if(!(e.f>0))return e.i>=0?[e.i,0]:null;const fr=s=>Math.round(12*Math.log2(e.f/S[s].f)),fits=s=>{const x=12*Math.log2(e.f/S[s].f);return Math.abs(x-Math.round(x))<.45&&fr(s)>=0&&fr(s)<=12};
 if(ex&&fits(ex[0]))return [ex[0],fr(ex[0])];if(typeof e.exp==='number'&&fits(e.exp))return [e.exp,fr(e.exp)];if(e.i>=0&&fits(e.i))return [e.i,fr(e.i)];
 let b=null;for(let s=5;s>=0;s--)if(fits(s)&&(!b||fr(s)<b[1]))b=[s,fr(s)];return b}
let rpHold=null,rpClose=null;
function replay(L){if(!L||!L.ev.length)return;hush();const ov=$('rp'),fix=$('rpFix'),CSx=L.cs==='AC'?AC:L.cs==='CH'?CH:null,big=isBig();
 const ev=L.ev.map(e=>Object.assign({},e,{pos:e.ch?null:rpPos(e)}));
 const want=e=>Array.isArray(e.exp)?e.exp:typeof e.exp==='number'?[e.exp,0]:null;
 let nf=6;ev.forEach(e=>{[e.pos,want(e)].forEach(p=>{if(p)nf=Math.max(nf,p[1]+2)})});nf=Math.min(nf,14);
 const marked=ev.filter(e=>e.exp!==undefined),good=marked.filter(e=>e.ok).length;
 $('rpT').textContent=L.title||'Anhören';
 $('rpSum').textContent=ev.length+(ev.length===1?' Anschlag':' Anschläge')+(marked.length?' · '+good+' von '+marked.length+' richtig':'')+(L.audio?'':' · ohne Ton (kein Mikrofon)');
 fix.checked=st.set.rpFix!==false;
 const pn=p=>p?(big?NN(p):(p[1]?p[1]:'○')):'?',lbl=e=>e.ch?e.ch:pn(e.pos),wl=e=>e.ch!=null||typeof e.exp==='string'?e.exp:pn(want(e));
 const drawList=()=>{const fx=fix.checked;$('rpL').innerHTML=ev.map((e,j)=>{const c=e.pos?S[e.pos[0]].c:'#8a94a6',cls=fx&&e.exp!==undefined?(e.ok?'ok':'no'):'';
   return `<button class="rpk" data-j="${j}"><i class="${cls}" style="--c:${c}">${esc(lbl(e))}</i>${fx&&e.exp!==undefined&&!e.ok?`<i class="w" style="--c:${want(e)?S[want(e)[0]].c:'#1f9d4c'}">${esc(wl(e))}</i>`:''}</button>`}).join('');
  $('rpL').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{seek(ev[+b.dataset.j].t-.15);if(!playing)play()})};
 const board=(cur)=>{const fx=fix.checked,dots={};const put=(p,html)=>{if(p)dots[p[0]+'-'+p[1]]=(dots[p[0]+'-'+p[1]]||'')+html};
  if(cur){const e=cur,old=cur.age>1.2?' fade':'';
   if(e.ch&&CSx){const pc=CSx[e.ch],wc=CSx[e.exp];if(pc)pc.fg.forEach(([s2,f2,fi])=>put([s2,f2],`<span class="rpd ${fx&&e.exp!==undefined?(e.ok?'ok':'no'):'pl'}${old}" style="--c:${S[s2].c}">${fi}</span>`));
    if(fx&&!e.ok&&wc)wc.fg.forEach(([s2,f2,fi])=>put([s2,f2],`<span class="rpd want${old}">${fi}</span>`))}
   else{const w=want(e);put(e.pos,`<span class="rpd ${fx&&e.exp!==undefined?(e.ok?'ok':'no'):'pl'}${old}" style="--c:${e.pos?S[e.pos[0]].c:'#888'}">${e.pos&&e.pos[1]?e.pos[1]:''}</span>`);
    if(fx&&e.exp!==undefined&&!e.ok&&w)put(w,`<span class="rpd want${old}">${w[1]||''}</span>`)}}
  const strOn=cur&&!cur.ch&&cur.pos?cur.pos[0]:-1;
  $('rpB').innerHTML=`<div class="rph" style="--nf:${nf}"><span></span>${Array.from({length:nf},(_,f)=>`<span>${f?f:''}</span>`).join('')}</div>`+S.map((q,i)=>`<div class="rpr" style="--c:${q.c};--w:${Math.max(2,q.w-1)}px;--nf:${nf};${strOn>=0&&strOn!==i?'opacity:.55':''}"><b>${q.n}</b>${Array.from({length:nf},(_,f)=>`<span>${dots[i+'-'+f]||''}</span>`).join('')}</div>`).join('');
  const inf=$('rpI');if(!cur){inf.innerHTML='&nbsp;';return}const e=cur;
  inf.textContent=e.ch?(e.exp!==undefined&&fix.checked?(e.ok?'Griff '+e.ch+' · richtig':'Gespielt: '+e.ch+' · richtig wäre '+e.exp):'Griff '+e.ch):
   (e.pos?(big?NN(e.pos)+' · '+S[e.pos[0]].n+'-Saite'+(e.pos[1]?' · Bund '+e.pos[1]:' · leer'):S[e.pos[0]].name+(e.pos[1]?' · Feld '+e.pos[1]:' · ohne Finger')):'Ton nicht erkannt')+
   (fix.checked&&e.exp!==undefined?(e.ok?' · richtig':' · richtig wäre '+(want(e)?(big?NN(want(e))+' · '+S[want(e)[0]].n+'-Saite':S[want(e)[0]].name+(want(e)[1]?' · Feld '+want(e)[1]:' · ohne Finger')):String(e.exp))):'')};
 let au=null,playing=false,raf=0,clk=0,clkAt=0;const end0=ev[ev.length-1].t+1.5;
 if(L.audio){au=new Audio(L.audio);au.onended=()=>{playing=false;btn()}}
 const ct=()=>au?au.currentTime:playing?clk+(performance.now()-clkAt)/1000:clk;
 const dur=()=>au&&isFinite(au.duration)&&au.duration>0?au.duration:end0;
 const seek=t=>{t=Math.max(0,t);if(au){try{au.currentTime=t}catch(e){}}else{clk=t;clkAt=performance.now()}tick(1)};
 const btn=()=>{$('rpPlay').textContent=playing?'❚❚ Pause':'▶ Abspielen'};
 let lastJ=-2;
 const tick=force=>{const t=ct();let j=-1;for(let q=0;q<ev.length;q++){if(ev[q].t<=t)j=q;else break}
  $('rpPos').style.width=Math.min(100,t/dur()*100)+'%';
  const cur=j>=0?Object.assign({},ev[j],{age:t-ev[j].t}):null,key=j+(cur&&cur.age>1.2?'f':'');
  if(force||key!==lastJ){lastJ=key;board(cur);$('rpL').querySelectorAll('.rpk').forEach((b,q)=>{b.classList.toggle('cur',q===j);if(q===j&&playing)b.scrollIntoView({block:'nearest'})})}
  if(!au&&playing&&t>=end0){playing=false;clk=end0;btn()}
  if(playing)raf=requestAnimationFrame(()=>tick())};
 const play=()=>{if(playing)return;if(!au&&ct()>=end0)clk=0;if(au&&au.ended)au.currentTime=0;playing=true;clkAt=performance.now();if(au){const p=au.play();if(p&&p.catch)p.catch(()=>{playing=false;btn()})}btn();tick(1)};
 const pause=()=>{if(!playing)return;if(au)au.pause();else clk=ct();playing=false;cancelAnimationFrame(raf);btn()};
 $('rpPlay').onclick=()=>playing?pause():play();
 $('rpAgain').onclick=()=>{seek(0);if(!playing)play()};
 $('rpBar').onclick=ev2=>{const r=ev2.currentTarget.getBoundingClientRect();seek((ev2.clientX-r.left)/r.width*dur())};
 fix.onchange=()=>{st.set.rpFix=fix.checked;save();drawList();tick(1)};
 const close=()=>{pause();if(au){au.src='';au=null}ov.hidden=true;rpHold=rpClose=null};rpHold=pause;rpClose=close;
 $('rpX').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
 drawList();ov.hidden=false;lastJ=-2;tick(1);play()}
/* ---------- Jahreszeiten und Geburtstag ---------- */
const SEASON=(()=>{const m=new Date().getMonth();return m===11||m<2?'winter':m<5?'spring':m<8?'summer':'autumn'})();
document.documentElement.classList.add('s-'+SEASON);
(()=>{const f=document.getElementById('fall');if(!f||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const n=SEASON==='winter'?26:SEASON==='summer'?5:12;
 const leaf=c=>`<svg viewBox="0 0 24 24"><path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16Z" fill="${c}"/><path d="M4 20 16 8" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/></svg>`;
 const fly=c=>`<svg viewBox="0 0 24 24"><g fill="${c}"><path class="wl" d="M12 12C8 2 1 4 3 10s9 2 9 2Z"/><path class="wr" d="M12 12c4-10 11-8 9-2s-9 2-9 2Z"/></g><path d="M12 8v9" stroke="#1d2b4f" stroke-width="1.6" stroke-linecap="round"/></svg>`;
 for(let k=0;k<n;k++){const d=document.createElement('i');d.style.left=(Math.random()*100)+'%';d.style.animationDelay=-(Math.random()*14)+'s';d.style.animationDuration=(SEASON==='winter'?9+Math.random()*8:12+Math.random()*8)+'s';
  const z=.5+Math.random()*.8;d.style.setProperty('--z',z.toFixed(2));d.style.setProperty('--sw',(Math.random()*60-30|0)+'px');
  d.innerHTML=SEASON==='spring'?`<b style="background:${['#ffc2d9','#ffd9ea','#fff'][k%3]}"></b>`:SEASON==='autumn'?leaf(['#ff9f1c','#e6b800','#c9632c','#a0704c'][k%4]):SEASON==='summer'?fly(['#ff9f1c','#3a86ff','#a35cff','#ffd23f','#36b865'][k%5]):'';f.appendChild(d)}})();
const MUETZE=i=>`<g><path d="M28 34a32 22 0 0 1 64 0z" fill="${['#3a86ff','#36b865','#a35cff','#ff9f1c','#ffd23f','#3a86ff'][i]}" stroke="#1d2b4f" stroke-width="2.5"/><rect x="24" y="30" width="72" height="12" rx="6" fill="#fff" stroke="#1d2b4f" stroke-width="2.5"/><circle cx="60" cy="10" r="8" fill="#fff" stroke="#1d2b4f" stroke-width="2.5"/></g>`;
const PARTY=i=>`<g transform="rotate(${i%2?12:-12} 60 20)"><path d="M46 28 60 -6 74 28Z" fill="${S[(i+2)%6].c}" stroke="#1d2b4f" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 14h16M49 21h22" stroke="#fff" stroke-width="3"/><circle cx="60" cy="-7" r="5" fill="#ffd23f" stroke="#1d2b4f" stroke-width="2"/></g>`;
const isBday=()=>{const b=st&&st.set&&st.set.bday;return !!b&&b.slice(5)===today().slice(5)};
/* Kopfschmuck auf der Bühne: Geburtstag > eigenes Kostüm > Wintermütze (Tiere mit Hut, Krone oder Kopfhörern behalten ihr Kostüm) */
const stageDress=i=>{const own=i<costN()&&[0,3,5].includes(i);if(isBday())return dress(i,ani(i,'happy'),PARTY(i));if(SEASON==='winter'&&!own&&i!==4)return dress(i,ani(i,'happy'),MUETZE(i));return dress(i,ani(i,'happy'))};
function bdayParty(){if(!isBday()||st.bdaySeen===today())return;st.bdaySeen=today();save();const n=(st.name||'').trim();
 setTimeout(()=>{if(scr!=='home')return;confetti();setTimeout(confetti,900);say(nE('Alles Gute zum Geburtstag')+' Die Band spielt dir ein Lied.',false);
  const x=SONGS.find(z=>z.id==='geb');if(!x)return;const seq=sNotes(x),beat=420;setTimeout(()=>{if(scr!=='home')return;const [tm]=playSeq(seq,beat,0);let t=0;seq.forEach((q,j)=>{const at=t;setTimeout(()=>{const d=$('parade')&&$('parade').querySelector(`[data-i="${j%6}"]`);if(d){d.classList.remove('hop');void d.offsetWidth;d.classList.add('hop')}},at);t+=nLen(q)*beat})},4200)},1400)}
/* ---------- Kleine Geschichten: jede Stufe beginnt mit einem Kapitel ---------- */
const STORY=[{t:'Die Band wacht auf',z:0,p:[
  {a:[[0,'low'],[1,'low'],[2,'low'],[3,'low'],[4,'low'],[5,'low']],x:'Im Saitenzoo ist es ganz still. Die sechs Tiere schlafen noch.'},
  {a:[[0,'high']],x:'Emil ruft: Morgen ist das große Konzert! Aber ohne Musik wacht niemand auf.'},
  {a:[[0,'happy'],[5,'calm']],x:'Hilf Emil, die Band zu wecken. Jeder Stein auf dem Weg ist ein Lied für einen Freund.'}]},
 {t:'Ausflug in den Dschungel',z:1,p:[
  {a:[[5,'happy'],[4,'happy']],x:'Die Band macht einen Ausflug in den Dschungel. Elli und Hops wollen hoch hinaus.'},
  {a:[[4,'high']],x:'Hops sagt: Die Bäume sind so hoch! Wie kommen wir da hinauf?'},
  {a:[[5,'happy'],[4,'happy'],[1,'happy']],x:'Mit deinem Finger auf den Feldern klettern die Töne nach oben. Hilf ihnen beim Klettern!'}]},
 {t:'Das Fest in der Savanne',z:2,p:[
  {a:[[3,'happy'],[2,'happy']],x:'In der Savanne gibt es ein großes Fest. Gina und Dodo haben die Band eingeladen.'},
  {a:[[3,'high']],x:'Gina sagt: Für das Fest brauchen wir Griffe. Viele Saiten klingen dann zusammen, wie ein Chor.'},
  {a:[[0,'happy'],[1,'happy'],[2,'happy'],[3,'happy'],[4,'happy'],[5,'happy']],x:'Lerne die Griffe, dann tanzt die ganze Savanne mit dir!'}]}];
function story(lv,after){const S0=STORY[lv];if(!S0)return after&&after();let i=0;const ov=$('story');hush();
 const draw=()=>{const pg=S0.p[i];$('stP').className='spanel zone z'+S0.z;$('stP').innerHTML=`<i class="zdeco zl"></i><i class="zdeco zr"></i><i class="zfl"></i><div class="sttl">${i===0?'Kapitel '+(lv+1)+': '+S0.t:''}</div><div class="sani n${pg.a.length}">${pg.a.map(([k,m],j)=>`<div style="--j:${j}">${dress(k,ani(k,m))}</div>`).join('')}</div>`;
  $('stT').textContent=pg.x;$('stD').innerHTML=S0.p.map((_,k)=>`<i class="${k<=i?'f':''}"></i>`).join('');$('stGo').textContent=i<S0.p.length-1?'Weiter':'Los geht’s!';cutNow=true;say(pg.x,false)};
 const close=()=>{ov.hidden=true;hush();st.story=st.story||{};st.story[lv]=1;save();after&&after()};
 $('stGo').onclick=()=>{A();if(i<S0.p.length-1){i++;draw()}else close()};$('stX').onclick=()=>{A();close()};ov.hidden=false;draw()}
/* ---------- Aufwärmen: 30 Sekunden Finger-Turnen vor der ersten Übung des Tages ---------- */
const HAND=`<svg viewBox="0 0 120 140" class="hsvg"><g class="hall"><rect x="26" y="62" width="68" height="66" rx="26" fill="#f6c9a0" stroke="#1d2b4f" stroke-width="3"/>
 <g class="th"><rect x="2" y="70" width="22" height="46" rx="11" transform="rotate(-38 24 108)" fill="#f6c9a0" stroke="#1d2b4f" stroke-width="3"/></g>
 ${[30,46,62,78].map((x,k)=>`<g class="fi f${k}"><rect x="${x}" y="${[18,8,12,24][k]}" width="14" height="${[56,64,60,48][k]}" rx="7" fill="#f6c9a0" stroke="#1d2b4f" stroke-width="3"/><rect x="${x+3}" y="${[20,10,14,26][k]}" width="8" height="7" rx="3" fill="#fff" opacity=".6"/></g>`).join('')}</g></svg>`;
const WARM=[['ex1','Hände ausschütteln!'],['ex2','Faust machen, Finger auf!'],['ex3','Jeder Finger tippt den Daumen.'],['ex4','Finger-Regen auf dem Tisch!']];
let warmX=null;
function warmUp(next){if(isBig()||st.warmDay===today())return next();const ov=$('warm');let i=0,tm=[];hush();
 /* beim Verlassen (Hauptmenü) darf die Lektion danach nicht mehr starten */
 warmX=()=>{tm.forEach(clearTimeout);tm=[];warmX=null};
 const done=()=>{if(warmX)warmX();ov.hidden=true;st.warmDay=today();save();hush();next()};
 const step=()=>{if(i>=WARM.length){$('wN').textContent='Fertig! Jetzt sind die Finger warm.';say('Super! Jetzt sind deine Finger warm. Los geht’s!',false);tm.push(setTimeout(done,2600));return}
  const [c,t]=WARM[i];$('wH').className='whand '+c;$('wN').textContent=t;$('wD').innerHTML=WARM.map((_,k)=>`<i class="${k<i?'f':k===i?'nx':''}"></i>`).join('');cutNow=true;say(t+(i===0?' Mach mit wie Anni.':''),false);
  const T=$('wT');T.style.transition='none';T.style.strokeDashoffset=100;void T.getBoundingClientRect();T.style.transition='stroke-dashoffset 7s linear';T.style.strokeDashoffset=0;
  tm.push(setTimeout(()=>{i++;if(i<=WARM.length)hitFx();step()},7000))};
 $('wA').innerHTML=dress(1,ani(1,'happy'));$('wH').innerHTML=HAND;$('wX').onclick=()=>{A();done()};ov.hidden=false;say('Erst die Finger aufwärmen. Mach mit!',false);tm.push(setTimeout(step,2600))}
/* ---------- Duett: Mama oder Papa spielt die Griffe, das Kind die Melodie, die App gibt den Takt ---------- */
/* Griffe von der tiefen E-Saite bis zur hohen e-Saite: x = nicht spielen, 0 = leer; dazu die Finger */
const CHORDS={C:['x32010','-32-1-'],G:['320003','21---3'],D:['xx0232','---132'],A:['x02220','--123-'],E:['022100','-231--'],F:['xx3210','--321-','F (leicht)'],H:['x21202','-213-4','H7'],Am:['x02210','--231-'],Em:['022000','-23---'],Dm:['xx0231','---231']};
function chordSvg(nm,cc){const c=cc||CHORDS[nm];if(!c)return `<div class="chn">${nm}</div>`;const [fr,fi]=c,X=k=>14+k*16,Y=f=>18+f*20;
 let g=`<rect x="12" y="16" width="84" height="5" rx="2" fill="#1d2b4f"/>`;for(let f=1;f<=4;f++)g+=`<line x1="14" x2="94" y1="${Y(f)}" y2="${Y(f)}" stroke="#b9a88c" stroke-width="2"/>`;
 for(let k=0;k<6;k++){g+=`<line x1="${X(k)}" x2="${X(k)}" y1="18" y2="98" stroke="${S[k].c}" stroke-width="${2+S[k].w/3}"/>`;const v=fr[k];
  if(v==='x')g+=`<path d="M${X(k)-4} 4l8 8M${X(k)+4} 4l-8 8" stroke="#9fb3cc" stroke-width="2.5" stroke-linecap="round"/>`;else if(v==='0')g+=`<circle cx="${X(k)}" cy="8" r="4.5" fill="none" stroke="#1d2b4f" stroke-width="2.2"/>`;
  else g+=`<circle cx="${X(k)}" cy="${Y(+v)-10}" r="7" fill="#1d2b4f"/><text x="${X(k)}" y="${Y(+v)-6}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="sans-serif">${fi[k]}</text>`}
 {const b=[...fr].map((v,k)=>fi[k]==='1'&&v!=='x'&&v!=='0'?k:-1).filter(k=>k>=0);if(b.length>=2&&b.every(k=>fr[k]===fr[b[0]])){const y=Y(+fr[b[0]])-10;g+=`<rect x="${X(b[0])-7}" y="${y-7}" width="${X(b[b.length-1])-X(b[0])+14}" height="14" rx="7" fill="#1d2b4f"/><text x="${(X(b[0])+X(b[b.length-1]))/2}" y="${y+4}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="sans-serif">1</text>`}}
 return `<svg viewBox="0 0 108 104" class="chs" role="img" aria-label="Griff ${c[2]||nm}">${g}</svg>`}
function duet(x){const seq=sNotes(x),H=harm(seq),big=isBig();show('duet','Duett: '+x.t);setBack(songs);let sp=st.set.speed||0,help=!big,tm=[],run=false;
 const nmOf=c=>{const n=CHN[c[0]];return ({Cis:'Cis',Es:'Es',Fis:'Fis',As:'As',B:'B'})[n]?n:n};
 const bars=H.bc.map(ci=>nmOf(H.CH3[ci]));
 const draw=()=>{$('duBox').innerHTML=`<div class="duo">
  <div class="dpart dpar"><div class="dwho"><svg viewBox="0 0 32 32" width="34"><circle cx="16" cy="11" r="7" fill="#f6c9a0" stroke="#1d2b4f" stroke-width="2"/><path d="M4 31a12 10 0 0 1 24 0" fill="#3a86ff" stroke="#1d2b4f" stroke-width="2"/></svg><b>Mama oder Papa</b><small>spielt die Griffe</small></div>
   <div class="dch"><div class="dnow" id="dNow">${chordSvg(bars[0])}<b id="dNowT">${(CHORDS[bars[0]]||[])[2]||bars[0]}</b></div><div class="dnext"><small>gleich</small><b id="dNext">${bars[1]||''}</b></div></div>
   <div class="dbars" id="dBars">${bars.map((b,k)=>`<span data-b="${k}">${b}</span>`).join('')}</div></div>
  <div class="dpart dkid"><div class="dwho"><span class="dav">${dress(st.avatar??0,ani(st.avatar??0,'happy'))}</span><b>${esc((st.name||'').trim()||'Du')}</b><small>spielst die Melodie</small></div>
   <div class="song" id="dSong">${seq.map((n,j)=>`<span class="nt ${nLen(n)>=2?'lg':nLen(n)<1?'sh':''}" data-j="${j}" style="--c:${S[n[0]].c}">${big?NN(n):n[1]||'○'}</span>`).join('')}</div></div>
  <div class="dbeat" id="dBeat"><i></i><i></i><i></i><i></i></div>
  <div class="row"><button class="big sun" id="dGo">${run?'Stopp':'Los!'}</button><button class="big" id="dSp">${['Schnecke','Hase','Gepard'][sp]}</button></div>
  <label class="rpsw"><input type="checkbox" id="dHelp" ${help?'checked':''}> Die App spielt die Melodie leise mit</label>
  <p class="tiny" style="text-align:center;margin:6px 0 0">Griffbilder von der dicken Saite (links) zur dünnen. Zahl = Finger, ○ = leer spielen, × = nicht spielen.</p></div>`;
  $('dGo').onclick=()=>{A();run?stop():start()};$('dSp').onclick=()=>{sp=(sp+1)%3;if(!run)draw()};$('dHelp').onchange=e=>{help=e.target.checked}};
 const stop=()=>{tm.forEach(clearTimeout);tm=[];run=false;draw()};
 cleanup=()=>{tm.forEach(clearTimeout);tm=[]};
 const start=()=>{run=true;draw();const B=60000/[50,65,80][sp],a=A(),at=[];let t=0;seq.forEach(n=>{at.push(t);t+=nLen(n)*B});const lead=4*B+200,beats=Math.ceil(t/B);
  const beatUI=b=>{const e=$('dBeat');if(!e)return;[...e.children].forEach((x,k)=>x.classList.toggle('on',k===((b%4)+4)%4))};
  for(let c=0;c<4;c++)tm.push(setTimeout(()=>{click(A().currentTime,c===0);beatUI(c);const g=$('dNowT');if(g&&c<3)g.dataset.c=4-c},200+c*B));
  for(let b=0;b<beats;b++)tm.push(setTimeout(()=>{click(A().currentTime,b%4===0);beatUI(b);if(b%4===0){const bi=b>>2,cur=bars[bi],nx=bars[bi+1];$('dNow').innerHTML=chordSvg(cur)+`<b id="dNowT">${(CHORDS[cur]||[])[2]||cur}</b>`;$('dNext').textContent=nx&&nx!==cur?nx:nx?'bleibt':'Ende';
    document.querySelectorAll('#dBars span').forEach(s2=>s2.classList.toggle('cur',+s2.dataset.b===bi));const dn=$('dNow');dn.classList.remove('chg');void dn.offsetWidth;dn.classList.add('chg')}},lead+b*B));
  seq.forEach((n,j)=>tm.push(setTimeout(()=>{document.querySelectorAll('#dSong .nt').forEach(e=>{const k=+e.dataset.j;e.classList.toggle('past',k<j);e.classList.toggle('cur',k===j)});if(help)playF(NF(n),0,.32);const av=document.querySelector('.dav');if(av){av.classList.remove('dance');void av.offsetWidth;av.classList.add('dance')}},lead+at[j])));
  tm.push(setTimeout(()=>{run=false;confetti();jingle();st.duet=st.duet||{};st.duet[x.id]=(st.duet[x.id]||0)+1;save();over({title:'Tolles Duett!',stars:3,stk:'',again:()=>duet(x),next:songs,nx:'Ihr seid eine richtige Band!'});sayAfter('Was für ein tolles Duett! Ihr seid eine richtige Band.',300)},lead+t+600))};
 draw();say(big?'Duett: Eine Person spielt die Griffe, die andere die Melodie. Die App zählt bis vier und gibt den Takt vor.':'Ein Duett! Mama oder Papa spielt die Griffe, du spielst die Melodie. Tipp auf Los, dann zählen wir bis vier.')}
/* ---------- Demo-Modus: die App spielt alle Stufen selbst durch (Simulation, ohne Mikrofon, ohne zu speichern) ---------- */
function demoBeats(t0,P,N,fn){if(!DEMO)return;const a=A();for(let b=0;b<N;b++){if(Math.random()<.1)continue;const ms=(t0+b*P-a.currentTime+.03)*1000;setTimeout(()=>{if(DEMO&&scr==='les')fn(A().currentTime)},Math.max(0,ms))}}
function demoStart(auto){const base=st,cnt=L.filter(l=>!l.soon).length;
 const p=mkP({onb:true,holdSeen:false,name:base.name,avatar:base.avatar??3,nameRec:base.nameRec,set:Object.assign({},base.set,{grp:'k2',age:6,unlock:true,perDay:0,voice:true,lefty:base.set.lefty,guitar:3})});
 DEMO={k:0,n:cnt,auto,qAt:performance.now(),rr:0,base};st=p;document.body.classList.add('demo');
 let bar=$('demoBar');if(!bar){bar=document.createElement('div');bar.id='demoBar';document.body.appendChild(bar)}
 bar.innerHTML=`<span class="dlive"></span><span id="demoTx">Demo</span><button id="demoX" type="button">Demo beenden</button>`;$('demoX').onclick=()=>demoStop();
 demoLabel();clearInterval(DEMO.iv);DEMO.iv=setInterval(demoTick,400);home();
 if(auto)setTimeout(()=>{if(DEMO)hold(()=>demoNext())},6000);else setTimeout(()=>{if(DEMO&&scr==='home')say('Die Demo läuft. Starte eine Lektion, die App spielt die Gitarre für dich.',false)},1200)}
function demoLabel(){const t=$('demoTx');if(!t||!DEMO)return;if(!DEMO.auto){t.textContent='Demo · Du startest, die App spielt';return}const k=DEMO.k,lv=LV.findIndex(v=>v.ks.includes(SEQ[k]));t.textContent=k>=DEMO.n?'Demo: fertig':`Demo · Stufe ${lv+1} · Lektion ${k+1} von ${DEMO.n}`}
function demoStop(){DEMO=null;location.reload()}
function demoNext(){if(!DEMO)return;demoLabel();if(DEMO.k>=DEMO.n){DEMO.fin=1;stickers();setTimeout(()=>{if(!DEMO)return;clearInterval(DEMO.iv);home();say('Das war die Demo. Alle Stufen sind gespielt!',false);const t=$('demoTx');if(t)t.textContent='Demo fertig: alle Stufen gespielt';$('demoX').textContent='Zurück zur App'},7000);return}
 const k=SEQ[DEMO.k],lvN=LV.findIndex(v=>v.a===k);if(lvN>=0&&!(st.story||{})[lvN]){map();setTimeout(()=>{if(DEMO&&$('story').hidden)story(lvN,()=>{if(DEMO)lesson(k)})},1500);return}lesson(k)}
/* Die Demo wartet, bis Grady ausgeredet hat, und lässt danach eine ruhige Pause */
function demoTick(){if(!DEMO)return;const now=performance.now(),D=DEMO,click=id=>{const e=$(id);if(e)e.click()};
 if(speakEnd>now||sayWait||(window.speechSynthesis&&speechSynthesis.speaking))D.qAt=now;const calm=ms=>now-D.qAt>ms;
 const wait=(key,ms,fn)=>{if(!D[key])D[key]=now;if(now-D[key]>ms&&calm(Math.min(ms,2200))){D[key]=0;fn()}};
 if(D.auto){
  if(!$('story').hidden){wait('stAt',4000,()=>click('stGo'));return}D.stAt=0;
  if(!$('warm').hidden)return;
  if(!$('intro').hidden){wait('inAt',5000,()=>click('iGo'));return}D.inAt=0;
  if(!$('done').hidden){wait('doneAt',6000,()=>{$('done').hidden=true;D.k++;demoNext()});return}D.doneAt=0;
  if(scr==='hold'){wait('hAt',12000,()=>click('holdGo'));return}D.hAt=0}
 if(scr!=='les'||!$('done').hidden||!$('intro').hidden||!$('warm').hidden||!$('story').hidden){D.pAt=0;return}
 const stg=$('lStage');
 if(D.auto){const opt=stg&&stg.querySelector('.speeds .big');if(opt){wait('oAt',2500,()=>opt.click());return}
  const tg=stg&&stg.querySelectorAll('[data-g]');if(tg&&tg.length){wait('pAt',1800,()=>tap([...tg].find(e=>e.querySelector('[fill="#ffe680"],[fill="#ffd23f"]'))||tg[0]));return}}
 const g=$('gtr');if(!g||g.hidden)return;
 /* gezupft wird erst, wenn die Ansage fertig ist, dann wie ein Kind in Ruhe */
 wait('pAt',1600,()=>{if(g.classList.contains('neck')){const dot=g.querySelector('.fdot'),btn=dot&&dot.closest('button')||g.querySelector('.fo.glow')||g.querySelector('.fcells button,.frow button');tap(btn||g);return}
  const gl=g.querySelector('.str.glow');if(gl){tap(gl);return}const ss=g.querySelectorAll('.str');if(ss.length)tap(ss[D.rr++%ss.length])})}
function tap(el){el&&el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))}
/* ---------- Hör-Ratespiel „Wer singt da?“: Saite hören, Tier antippen ---------- */
function quiz(){show('quiz',isBig()?'Gehörtraining':'Wer singt da?');const N=8,g=grpOf(),mx=g==='k1'?3:g==='k2'?4:6,ORDR=[0,5,3,1,4,2];let r=0,first=0,miss=0,t=-1,busy=false,opts=[];
 const dts=()=>{$('qDots').innerHTML=Array.from({length:N},(_,k)=>`<i class="${k<r?'f':k===r?'nx':''}"></i>`).join('')+`<span class="dl">${r<N?'Noch '+(N-r):'Geschafft!'}</span>`};
 const play=()=>{if(t>=0)playStr(t,0,.75)};
 const round=()=>{busy=false;miss=0;const m=Math.min(mx,2+Math.floor(r/(g==='k1'?4:2)));opts=ORDR.slice(0,m).sort((a,b)=>a-b);t=opts[Math.random()*opts.length|0];dts();
  $('qBox').innerHTML=`<div class="qgrid" style="--n:${opts.length}">${opts.map(i=>`<button class="qopt" data-i="${i}" aria-label="${S[i].name}">${TA(i,'calm')}<b>${isBig()?S[i].n+'-Saite':S[i].name}</b></button>`).join('')}</div><div class="qear"><span></span><span></span><span></span></div>`;
  $('qBox').querySelectorAll('.qopt').forEach(b=>b.onpointerdown=ev=>{ev.preventDefault();pick(+b.dataset.i,b)});
  const q=$('qBox').querySelector('.qear');setTimeout(()=>{if(scr==='quiz'&&q)q.classList.add('on');play();setTimeout(()=>q&&q.classList.remove('on'),1600)},r===0?3600:700)};
 const pick=(i,b)=>{if(busy||t<0)return;A();if(i===t){busy=true;if(!miss)first++;b.innerHTML=TA(i,'happy')+`<b>${isBig()?S[i].n+'-Saite':S[i].name}</b>`;b.classList.add('ok');playStr(i,0,.7);
   const rc=b.getBoundingClientRect();burst(rc.left+rc.width/2,rc.top+rc.height/3,8,[S[i].c,'#ffd23f']);buzz(35);r++;dts();say(isBig()?`Richtig! Das war die ${SN[i]}.`:`Richtig! Das war ${S[i].name}.`,false);
   if(r>=N){setTimeout(()=>{if(scr!=='quiz')return;const n=first>=N-1?3:first>=N-3?2:1;st.quiz=st.quiz||{};st.quiz.ohr=Math.max(st.quiz.ohr||0,n);save();confetti();jingle();over({title:'Super Ohren!',stars:n,stk:'',again:quiz,next:home,nx:''});sayAfter(VX[3-n],400)},1600)}else setTimeout(()=>{if(scr==='quiz')round()},1900)}
  else{miss++;b.classList.add('say');setTimeout(()=>b.classList.remove('say'),1800);playStr(i,0,.7);b.classList.remove('no');void b.offsetWidth;b.classList.add('no');
   if(miss>=2){busy=true;const c=$('qBox').querySelector(`[data-i="${t}"]`);if(c)c.classList.add('hint');say(isBig()?`Das war die ${SN[i]}. Gesucht ist die ${SN[t]}.`:`Das bin ich, ${S[i].name}. Gesungen hat ${S[t].name}. Hör mal.`,false);setTimeout(()=>{play()},1500);setTimeout(()=>{if(scr==='quiz'){r++;dts();if(r>=N){const n=first>=N-1?3:first>=N-3?2:1;st.quiz=st.quiz||{};st.quiz.ohr=Math.max(st.quiz.ohr||0,n);save();over({title:'Gut zugehört!',stars:n,stk:'',again:quiz,next:home,nx:''})}else round()}},3800)}
   else{say(isBig()?`Das war die ${SN[i]}. Hör nochmal.`:`Das bin ich, ${S[i].name}. Hör nochmal.`,false);setTimeout(()=>{if(scr==='quiz')play()},1700)}}};
 $('qAgain').onclick=()=>{A();play()};
 say(isBig()?'Gehörtraining. Hör den Ton und tipp auf die passende Saite.':'Wer singt da? Hör gut zu und tipp auf das Tier, das singt.');r=0;round()}
function over(o){if(ROUND&&!o.end){const nx=ROUND.steps[ROUND.i+1];o=Object.assign({},o,{next:roundNext,nx:nx?'Weiter mit: '+nx.t:''})}$('dAgain').hidden=!o.again;$('dNx').textContent=o.nx||'';$('dT').textContent=o.title;$('dStars').innerHTML=[1,2,3].map(n=>STAR(o.stars>=n)).join('');$('dStk').innerHTML=stkArt(o.stk);$('dStk').style.width=LV.some(v=>o.stk==='L'+v.b)?'min(280px,100%)':'';{const L0=lastLog;$('dRec').hidden=!L0;$('dRecT').textContent=o.rec?'Mein Konzert':isBig()?'Aufnahme ansehen':'Anhören und ansehen';$('dRec').onclick=()=>replay(L0)}$('done').hidden=false;$('dAgain').onclick=o.again;$('dNext').onclick=o.next}
/* ---------- liederbuch: gemeinfreie Lieder und eigene Lieder ---------- */
const NF=([s,fr])=>S[s].f*2**(fr/12);
const NN=([s,fr])=>['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H'][([40,45,50,55,59,64][s]+fr)%12];
const SONGS=[
 {id:'enten',t:'Alle meine Entchen',a:5,n:'30 32 40 41 43:2 43:2 50 50 50 50 43:4 50 50 50 50 43:4 41 41 41 41 40:2 40:2 43 43 43 43 30:4'},
 {id:'jakob',t:'Bruder Jakob',a:0,n:'30 32 40 30 30 32 40 30 40 41 43:2 40 41 43:2 43:.5 50:.5 43:.5 41:.5 40 30 43:.5 50:.5 43:.5 41:.5 40 30 30 20 30:2 30 20 30:2'},
 {id:'freude',t:'Freude, schöner Götterfunken',a:3,n:'50 50 51 53 53 51 50 43 41 41 43 50 50:1.5 43:.5 43:2 50 50 51 53 53 51 50 43 41 41 43 50 43:1.5 41:.5 41:2'},
 {id:'stern',t:'Morgen kommt der Weihnachtsmann',a:4,n:'30 30 43 43 50 50 43:2 41 41 40 40 32 32 30:2'},
 {id:'jingle',t:'Jingle Bells',a:2,n:'50 50 50:2 50 50 50:2 50 53 41:1.5 43:.5 50:4 51 51 51:1.5 51:.5 51 50 50 50:.5 50:.5 50 43 43 50 43:2 53:2'},
 {id:'geb',t:'Zum Geburtstag viel Glück',a:1,n:'30:.75 30:.25 32 30 41 40:2 30:.75 30:.25 32 30 43 41:2 30:.75 30:.25 53 50 41 40 32:2 51:.75 51:.25 50 41 43 41:2'},
 {id:'mac',t:'Old MacDonald hat ’ne Farm',a:0,n:'30 30 30 20 22 22 20:2 40 40 32 32 30:4'},
 {id:'mary',t:'Mary hat ein kleines Lamm',a:4,n:'50 43 41 43 50 50 50:2 43 43 43:2 50 53 53:2 50 43 41 43 50 50 50 50 43 43 50 43 41:4'},
 {id:'saints',t:'Oh When the Saints',a:1,n:'41 50 51 53:4 41 50 51 53:4 41 50 51 53:2 50:2 41:2 50:2 43:4'}];
/* ---------- Die Band spielt mit: Emil (Bass), Dodo (Trommel), Elli (Glockenspiel) ----------
   Die Begleitung wird aus der Melodie berechnet (Tonart, dann pro Takt Grundakkord, Unterdominante oder Dominante).
   Hört das Mikrofon zu, spielt nur das hohe Glockenspiel mit: es liegt weit über den Gitarrentönen und stört die Erkennung nicht. */
const NMIDI=n=>[40,45,50,55,59,64][n[0]]+n[1];
const CHN=['C','Cis','D','Es','E','F','Fis','G','As','A','B','H'];
function harm(seq){const sc=[0,2,4,5,7,9,11],pcs=seq.map(n=>NMIDI(n)%12),dur=seq.map(nLen);let best=0,bs=-1;
 for(let T=0;T<12;T++){let q=0;pcs.forEach((p,j)=>{if(sc.includes((p-T+12)%12))q+=dur[j]});q+=(pcs[pcs.length-1]===T?2:0)+(pcs[0]===T?1:0);if(q>bs){bs=q;best=T}}
 const T=best,CH3=[[0,4,7],[7,11,2],[5,9,0]].map(c=>c.map(x=>(x+T)%12)),bars=[],nb=[];let pos=0;
 seq.forEach((n,j)=>{const b=Math.floor(pos+1e-6)>>2;(bars[b]=bars[b]||[]).push(j);nb.push(b);pos+=dur[j]});
 const CHS=[[0,4,7],[7,11,2,5],[5,9,0]].map(c=>c.map(x=>(x+T)%12));const bc=bars.map((js,b)=>{if(!js)return 0;if(b===bars.length-1)return 0;let bi=0,bw=-1;CHS.forEach((c,ci)=>{let w=0;js.forEach((j,x)=>{if(c.includes(pcs[j]))w+=dur[j]+(x===0?.5:0)});if(w>bw+1e-6){bw=w;bi=ci}});return bi});
 for(let b=0;b<bc.length;b++)if(bc[b]==null)bc[b]=bc[b-1]||0;
 return {T,CH3,bc,nb,beats:pos,name:c=>CHN[CH3[c][0]],chordAt:beat=>CH3[bc[Math.min(bc.length-1,Math.floor(beat)>>2)]||0],chordOf:j=>CH3[bc[nb[j]]||0]}}
let nzBuf=null;const noise=()=>{if(nzBuf)return nzBuf;const a=A(),b=a.createBuffer(1,a.sampleRate*.5,a.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;return nzBuf=b};
function drum(kind,t,v=1){const a=A(),g=a.createGain();g.connect(a.destination);
 if(kind==='k'){const o=a.createOscillator();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);g.gain.setValueAtTime(.55*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);o.start(t);o.stop(t+.32);return}
 const src=a.createBufferSource(),f=a.createBiquadFilter();src.buffer=noise();f.type=kind==='sn'?'bandpass':'highpass';f.frequency.value=kind==='sn'?1900:7000;src.connect(f).connect(g);
 const d=kind==='sn'?.14:.05;g.gain.setValueAtTime((kind==='sn'?.22:.09)*v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);src.start(t);src.stop(t+d+.02)}
function glock(m,t,v=.09){const f=440*2**((m-69)/12);tone(f,t,1.1,'sine',v,.004);tone(f*2.76,t,.22,'sine',v*.22,.002)}
function bassN(m,t,v=.55){const a=A(),src=a.createBufferSource(),g=a.createGain();src.buffer=ksBuf(Math.round(440*2**((m-69)/12)*100)/100);g.gain.value=v;src.connect(g).connect(a.destination);src.start(t);src.stop(t+1.6)}
const bassM=pc=>40+((pc-4+12)%12),glM=pc=>84+pc;
function bandUI(on){let r=$('bandRow');if(!on){if(r)r.remove();return}if(!r){r=document.createElement('div');r.id='bandRow';r.className='bandrow';$('lStage').before(r)}
 const ins=[`<svg viewBox="0 0 40 60" class="bi"><path d="M20 4v30" stroke="#5a3517" stroke-width="4"/><ellipse cx="20" cy="44" rx="13" ry="14" fill="#c98a4b" stroke="#1d2b4f" stroke-width="2.5"/><circle cx="20" cy="44" r="4" fill="#5a3517"/></svg>`,
  `<svg viewBox="0 0 60 40" class="bi"><ellipse cx="30" cy="12" rx="24" ry="7" fill="#fff" stroke="#1d2b4f" stroke-width="2.5"/><path d="M6 12v16a24 7 0 0 0 48 0V12" fill="#3a86ff" stroke="#1d2b4f" stroke-width="2.5"/><path d="M14 4 26 10M46 4 34 10" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 60 36" class="bi">${['#ff9f1c','#ffd23f','#36b865','#3a86ff','#a35cff'].map((c,k)=>`<rect x="${4+k*11}" y="${4+k*2}" width="9" height="${28-k*4}" rx="2" fill="${c}" stroke="#1d2b4f" stroke-width="1.5"/>`).join('')}</svg>`];
 r.innerHTML=[0,2,5].map((i,k)=>`<div class="bm" id="bm${k}">${dress(i,ani(i,'happy'))}${ins[k]}</div>`).join('')+`<span class="bch" id="bCh"></span>`}
function bandHit(k){const e=$('bm'+k);if(!e)return;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
/* Ton: [Saite, Feld, Länge in Schlägen] */
const sNotes=s=>typeof s.n==='string'?s.n.split(' ').map(x=>{const [p,d]=x.split(':');return [+p[0],+p[1],d?+d:1]}):s.n;
const nLen=n=>n[2]||1;
/* Melodie im Rhythmus abspielen; gibt die Dauer in ms zurück */
function playSeq(seq,beat,t0,ok){let t=t0;const tm=[];seq.forEach(n=>{tm.push(setTimeout(()=>(!ok||ok())&&playF(NF(n),0,.6),t));t+=nLen(n)*beat});return [tm,t]}
function songs(){show('songs','Liederbuch');const my=st.mySongs||[],star=id=>{const n=(st.songs||{})[id]||0;return [1,2,3].map(k=>STAR(n>=k)).join('')};
 const bs=id=>{const n=(st.beat||{})[id]||0;return '★'.repeat(n)+'☆'.repeat(3-n)};
 const card=(x,i,own)=>`<div class="srow"><button class="big scard" data-${own?'m':'s'}="${i}"><span class="sa">${isBig()?'<span class="anum">♪</span>':ani(x.a??(i%6),'happy')}</span><span class="st2"><b>${esc(x.t)}</b><span class="sst">${star(x.id)}</span></span></button><div class="sacts"><button class="big sbeat" data-b${own?'m':'s'}="${i}" aria-label="${esc(x.t)} im Takt mitspielen"><b>Im Takt</b><span>${bs(x.id)}</span></button><button class="big sbeat sduo" data-d${own?'m':'s'}="${i}" aria-label="${esc(x.t)} als Duett mit Mama oder Papa"><svg viewBox="0 0 32 24"><circle cx="10" cy="8" r="5" fill="#f6c9a0" stroke="#1d2b4f" stroke-width="2"/><path d="M2 22a8 7 0 0 1 16 0" fill="#3a86ff" stroke="#1d2b4f" stroke-width="2"/><circle cx="23" cy="11" r="4" fill="#f6c9a0" stroke="#1d2b4f" stroke-width="2"/><path d="M17 22a6 6 0 0 1 12 0" fill="#ff9f1c" stroke="#1d2b4f" stroke-width="2"/></svg><b>Duett</b></button></div></div>`;
 $('songBox').innerHTML=`<div class="slist">${SONGS.map((x,i)=>card(x,i)).join('')}</div><h2 class="sh">Meine Lieder</h2><div class="slist">${my.map((x,i)=>card(x,i,1)+`<button class="skip" data-e="${i}" style="margin:0 auto 6px">„${esc(x.t)}“ bearbeiten</button>`).join('')}</div>${my.length<12?'<button class="big" id="sNew" style="width:100%;margin-top:10px;font-size:20px;min-height:64px">+ Eigenes Lied eingeben</button>':''}<p class="tiny" style="margin-top:10px">Hier kann jede Melodie eingetippt und dann mit der Gitarre nachgespielt werden, auch ein aktuelles Lieblingslied. „Im Takt“ gibt das Tempo vor (Tempo in den Einstellungen: 60, 80 oder 100 Schläge pro Minute).</p>`;
 const q=(sel,f)=>$('songBox').querySelectorAll(sel).forEach(b=>b.onclick=()=>{A();f(b)});
 q('[data-s]',b=>runLesson({song:SONGS[+b.dataset.s]}));q('[data-m]',b=>runLesson({song:my[+b.dataset.m]}));q('[data-e]',b=>songEdit(+b.dataset.e));q('[data-bs]',b=>runLesson({song:SONGS[+b.dataset.bs],beat:1}));q('[data-bm]',b=>runLesson({song:my[+b.dataset.bm],beat:1}));q('[data-ds]',b=>duet(SONGS[+b.dataset.ds]));q('[data-dm]',b=>duet(my[+b.dataset.dm]));if($('sNew'))$('sNew').onclick=()=>songEdit(-1);
 say('Das Liederbuch! Such dir ein Lied aus.')}
function finishSong(x,n,beat){const key=beat?'beat':'songs';st[key]=st[key]||{};st[key][x.id]=Math.max(st[key][x.id]||0,n);save();over({title:'Bravo!',stars:n,stk:'',again:()=>runLesson({song:x,beat}),next:()=>songs(),nx:x.t+(beat?' · im Takt':'')});
 sayAfter((isBig()?'':(n===3?nE('Das hast du toll gemacht'):nE('Gut gemacht'))+' ')+VX[3-n]+(n<3?' '+VX[4]:''),500)}
function songEdit(i){const my=st.mySongs=st.mySongs||[];const x=i>=0?JSON.parse(JSON.stringify(my[i])):{id:'my'+Date.now(),t:'',n:[]};show('sedit',i>=0?'Lied bearbeiten':'Eigenes Lied');setBack(songs);cutNow=true;hush();let pt=[];
 $('seName').value=x.t;$('seMsg').textContent='';const del=$('seDel');del.hidden=i<0;del.textContent='Lied löschen';delete del.dataset.c;
 let sel=-1,rec=false,raw=[],cur=null,recT=0;
 const draw=()=>{$('seNotes').innerHTML=x.n.length?x.n.map((n,j)=>`<button class="nt${j===sel?' sel':''}${nLen(n)>=2?' lg':nLen(n)<1?' sh':''}" title="Länge ${nLen(n)}" data-j="${j}" style="--c:${S[n[0]].c}" aria-label="Ton ${j+1}">${n[1]||'○'}</button>`).join(''):'<span class="tiny">Noch keine Töne.</span>';$('seCnt').textContent=x.n.length+' von 64 Tönen'+(sel>=0?' · Ton '+(sel+1)+' gewählt: jetzt den richtigen Ton auf dem Griffbrett antippen':'');
  $('seNotes').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;sel=sel===j?-1:j;if(sel>=0)playF(NF(x.n[j]));draw()})};
 $('seFb').innerHTML=`<div class="frow fh"><span class="fo"></span><div class="fcells"><span>1</span><span>2</span><span>3</span></div></div>`+S.map((q,k)=>`<div class="frow" style="--c:${q.c};--w:${q.w}px"><button class="fo" data-s="${k}" data-f="0" aria-label="Saite ${q.n} leer">${q.n}</button><div class="fcells">${[1,2,3].map(f=>`<button data-s="${k}" data-f="${f}" aria-label="Saite ${q.n}, Feld ${f}"></button>`).join('')}</div></div>`).join('');
 $('seFb').querySelectorAll('button').forEach(b=>b.onpointerdown=ev=>{ev.preventDefault();if(rec)return;const n=[+b.dataset.s,+b.dataset.f];playF(NF(n));if(sel>=0){x.n[sel]=[n[0],n[1],nLen(x.n[sel])];sel=-1;draw()}else if(x.n.length<64){x.n.push(n);draw()}});
 $('seUndo').onclick=()=>{if(sel>=0){x.n.splice(sel,1);sel=-1}else x.n.pop();draw()};$('sePlay').onclick=()=>{pt.forEach(clearTimeout);pt=playSeq(x.n,480,0)[0]};
 const lenBy=d=>{const j=sel>=0?sel:x.n.length-1;if(j<0)return;const L=[.5,1,1.5,2,3,4],n=x.n[j],k=Math.min(5,Math.max(0,L.indexOf(L.reduce((a,b)=>Math.abs(b-nLen(n))<Math.abs(a-nLen(n))?b:a))+d));x.n[j]=[n[0],n[1],L[k]];draw()};$('seShort').onclick=()=>lenBy(-1);$('seLong').onclick=()=>lenBy(1);
 /* Zuhören: gleichbleibende Tonhöhe = ein Ton. Danach wird die Melodie in eine Lage verschoben, die auf Feld 0 bis 3 spielbar ist. */
 const BASE=[40,45,50,55,59,64],PM={};BASE.forEach((m,k)=>{for(let f=0;f<4;f++)PM[m+f]=[k,f]});
 const close=()=>{if(cur&&cur.v.length>=8)raw.push([Math.round(med(cur.v)),cur.t0,performance.now()]);cur=null;$('seRecMsg').textContent='Ich höre zu … '+raw.length+' Töne erkannt. Tipp auf Stopp, wenn die Melodie zu Ende ist.'};
 const hear=e=>{if(e.type==='onset'){if(cur&&cur.v.length>=14)close();return}if(e.type!=='frame')return;if(!(e.f>0)){if(cur&&++cur.gap>6)close();return}const m=69+12*Math.log2(e.f/440);
  if(cur&&Math.abs(m-cur.m)<.7){cur.v.push(m);cur.gap=0;cur.m=med(cur.v)}else{if(cur&&cur.v.length>=8)close();cur={v:[m],m,gap:0,t0:performance.now()}}};
 const stopRec=()=>{if(!rec)return;rec=false;clearTimeout(recT);mic.subs.delete(hear);close();$('seRec').textContent='● Melodie vorsingen oder vorspielen';
  if(!raw.length){$('seRecMsg').textContent='Ich habe keinen klaren Ton gehört. Bitte näher ans Gerät und nur die Melodie, ohne Begleitung.';return}
  /* Tonlängen: Abstand bis zum nächsten Ton, gemessen am häufigsten Abstand */
  const io=raw.map((r,j)=>raw[j+1]?Math.min(raw[j+1][1]-r[1],(r[2]-r[1])*2.5):r[2]-r[1]),unit=med(io)||400,Q=[.5,1,1.5,2,3,4];
  addMidi(raw.map((r,j)=>[r[0],Q.reduce((a,b)=>Math.abs(b-io[j]/unit)<Math.abs(a-io[j]/unit)?b:a)]),'seRecMsg')};
 const addMidi=(list,msgId)=>{let bs=0,bq=-1;for(let sh=-30;sh<=30;sh++){let q=0;list.forEach(([m])=>{const t=m+sh;if(PM[t])q+=t>=55?1:.8});q-=Math.abs(sh)%12?.3:0;q-=Math.abs(sh)*.001;if(q>bq){bq=q;bs=sh}}
  const fit=m=>{let t=m+bs;while(t>67)t-=12;while(t<40)t+=12;return PM[t]||PM[t+1]||PM[t-1]};let bad=0;const add=list.slice(0,64-x.n.length).map(([m,d])=>{if(!PM[m+bs])bad++;const p=fit(m);return [p[0],p[1],d||1]});x.n.push(...add);sel=-1;draw();
  $(msgId).textContent=add.length+' Töne übernommen'+(list.length>add.length?' (mehr als 64 passen nicht in ein Lied)':'')+(bs%12?', in eine gut spielbare Tonart verschoben':'')+(bad?'. '+bad+' davon lagen außerhalb der ersten drei Felder und wurden angenähert':'')+'. Mit „Anhören“ prüfen. Falsche Töne antippen und auf dem Griffbrett korrigieren.'};
 /* ABC-Notation (freie Liedersammlungen im Netz): nur die Tonhöhen der Melodie werden gelesen */
 const abcMidi=txt=>{const out=[],SH='FCGDAEB',MAJ={C:0,G:1,D:2,A:3,E:4,B:5,'F#':6,'C#':7,F:-1,Bb:-2,Eb:-3,Ab:-4,Db:-5,Gb:-6},MODE={m:-3,min:-3,aeo:-3,dor:-2,mix:-1,lyd:1,phr:-4,loc:-5},PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};let ks={};
  const setKey=k=>{const m=/^\s*([A-G][#b]?)\s*([A-Za-z]*)/.exec(k);if(!m)return;let n=MAJ[m[1]];if(n==null)return;const md=m[2].toLowerCase().slice(0,3);n+=md==='maj'?0:(MODE[md]??MODE[md[0]==='m'&&md!=='mix'?'m':'']??0);ks={};for(let i=0;i<Math.abs(n)&&i<7;i++)ks[n>0?SH[i]:SH[6-i]]=n>0?1:-1};
  txt.split(/\r?\n/).forEach(line=>{const h=/^([A-Za-z]):(.*)$/.exec(line.trim());if(h){if(h[1]==='K')setKey(h[2]);return}if(/^%/.test(line))return;
   line=line.replace(/"[^"]*"/g,'').replace(/![^!]*!/g,'').replace(/\[([A-Za-z]):([^\]]*)\]/g,(q,f,v)=>{if(f==='K')setKey(v);return ''}).replace(/\{[^}]*\}/g,'');let acc={},tie=false;
   const re=/(\||-)|(\^\^|\^|__|_|=)?([A-Ga-g])([,']*)(\d*)(\/*)(\d*)/g;let m;while((m=re.exec(line))){if(m[1]==='|'){acc={};continue}if(m[1]==='-'){tie=true;continue}const L=m[3].toUpperCase(),key=m[3]+m[4];let a=m[2]?{'^':1,'^^':2,'_':-1,'__':-2,'=':0}[m[2]]:(key in acc?acc[key]:ks[L]||0);if(m[2])acc[key]=a;
    let v=60+PC[L]+a+(m[3]===L?0:12);for(const c of m[4])v+=c==="'"?12:-12;let d=(+m[5]||1);if(m[6])d/=(+m[7]||2**m[6].length);if(tie&&out.length&&out[out.length-1][0]===v){out[out.length-1][1]+=d;tie=false;continue}tie=false;out.push([v,d])}});
  /* häufigste Länge = ein Schlag */
  const cnt={};out.forEach(o=>cnt[o[1]]=(cnt[o[1]]||0)+1);const u=+Object.keys(cnt).sort((p,q)=>cnt[q]-cnt[p])[0]||1,Q=[.5,1,1.5,2,3,4];return out.map(([v,d])=>[v,Q.reduce((p,q)=>Math.abs(q-d/u)<Math.abs(p-d/u)?q:p)])};
 $('seAbc').value='';$('seAbcGo').onclick=()=>{const l=abcMidi($('seAbc').value);if(!l.length){$('seAbcMsg').textContent='Darin habe ich keine Noten in ABC-Notation gefunden.';return}if(!$('seName').value){const t=/^T:\s*(.+)$/m.exec($('seAbc').value);if(t)$('seName').value=t[1].trim().slice(0,30)}addMidi(l,'seAbcMsg')};$('seAbcMsg').textContent='';
 $('seRec').onclick=async()=>{A();if(rec)return stopRec();pt.forEach(clearTimeout);hush();if(!(await mic.start())){$('seRecMsg').textContent='Das Mikrofon ist nicht verfügbar. Bitte im Browser den Zugriff erlauben.';return}if(scr!=='sedit')return;
  raw=[];cur=null;rec=true;$('seRec').textContent='■ Stopp';$('seRecMsg').textContent='Ich höre zu … Jetzt die Melodie vorsingen oder vorspielen.';mic.subs.add(hear);recT=setTimeout(stopRec,45000)};
 $('seRec').textContent='● Melodie vorsingen oder vorspielen';cleanup=()=>{pt.forEach(clearTimeout);clearTimeout(recT);rec=false};
 $('seSave').onclick=()=>{if(x.n.length<3){$('seMsg').textContent='Bitte mindestens drei Töne eingeben.';return}x.t=$('seName').value.trim().slice(0,30)||('Mein Lied '+(i>=0?i+1:my.length+1));if(i>=0)my[i]=x;else my.push(x);save();songs()};
 del.onclick=()=>{if(!del.dataset.c){del.dataset.c=1;del.textContent='Wirklich löschen? Nochmal tippen';return}my.splice(i,1);if(st.songs)delete st.songs[x.id];save();songs()};draw()}
/* ---------- sticker ---------- */
const STK=[{k:'tune',t:'Die Band',a:-1},...SEQ.filter(k=>!L[k].soon).map(k=>({k:'L'+k,t:L[k].t,a:L[k].a}))];
function cert(lv=1){const d=(st.day[LV[lv-1].b]||(lv===2?st.day[14]:''));const ds=d?d.split('-').reverse().join('.'):'';const T=(y,t,sz,c)=>`<text x="150" y="${y}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${sz}" fill="${c}">${t}</text>`;
 return `<svg class="ani" viewBox="0 0 300 210" role="img" aria-label="Urkunde Stufe ${lv}"><rect x="6" y="6" width="288" height="198" rx="18" fill="#fffaf0" stroke="#e0a800" stroke-width="6"/>${T(46,'Urkunde',30,INK)}${T(72,`Stufe ${lv} geschafft!`,18,'#7a3bd1')}${S.map((x,k)=>ani(k,'happy').replace('<svg class="ani"',`<svg x="${22+k*44}" y="84" width="40" height="44"`)).join('')}${T(160,LV[lv-1].n.split(' · ')[1],16,INK)}${ds?T(186,ds,14,'#4f6189'):''}</svg>`}
function stkArt(key){{const c=LV.findIndex(v=>key==='L'+v.b);if(c>=0)return cert(c+1)}const s=STK.find(x=>x.k===key);if(!s)return'';
 if(s.a<0)return `<svg class="ani" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#ffd23f" stroke="#b38600" stroke-width="4"/>${S.map((x,i)=>{const an=i/6*Math.PI*2-Math.PI/2;return `<circle cx="${60+Math.cos(an)*32}" cy="${60+Math.sin(an)*32}" r="13" fill="${x.c}" stroke="${INK}" stroke-width="2.5"/>`}).join('')}<path d="M48 60l8 8 16-16" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 return `<div style="position:relative">${ani(s.a,'happy')}<svg viewBox="0 0 24 24" style="position:absolute;right:0;top:0;width:34%">${STARP} fill="#ffd23f" stroke="#b38600" stroke-width="1.6" stroke-linejoin="round"/></svg></div>`}
function stickers(){show('stick','Mein Stickerheft');const cn=costN(),ts=totStars();$('book').innerHTML=STK.map(s=>{const g=st.stk.includes(s.k);return `<div class="st ${g?'':'no'}">${stkArt(s.k)}<div>${g?s.t:'?'}</div></div>`}).join('')
  +`<h3 class="bh">Kostüme für die Band <span class="cnt">★ ${ts}</span></h3>`+COST.map((c,i)=>{const g=i<cn;return `<div class="st cos ${g?'':'no'}">${g?dress(i,ani(i,'happy')):ani(i,'calm')}<div>${g?c.n:`<span class="need">★ ${c.need}</span>`}</div></div>`}).join('');
 const n=st.stk.length;say(n?`Du hast schon ${n} Sticker gesammelt! `+nE('Toll'):nE('Dein Heft ist noch leer','.')+' Spiel und sammle Sticker!')}
/* ---------- eltern ---------- */
/* Übungszeit und Treffsicherheit pro Saite für den Wochenüberblick der Eltern */
let pracAcc=0;
setInterval(()=>{if(!st||PAUSED||document.visibilityState!=='visible'||!['les','tune','quiz','warm','duet','asong','arhy','acpm','achords','atheo'].includes(scr))return;pracAcc+=5;if(pracAcc>=30){const d=today();st.prac=st.prac||{};st.prac[d]=(st.prac[d]||0)+pracAcc;st.ptot=(st.ptot||0)+pracAcc;pracAcc=0;const ks=Object.keys(st.prac).sort();while(ks.length>60)delete st.prac[ks.shift()];save()}},5000);
function accRec(t,ok){const i=Array.isArray(t)?t[0]:t;if(typeof i!=='number'||i<0||i>5)return;const a=st.acc=st.acc||{};const v=a[i]=a[i]||[0,0];v[1]++;if(ok)v[0]++;if(v[1]>40){v[0]=Math.round(v[0]/2);v[1]=Math.round(v[1]/2)}}
function weekCard(){const box=$('pWeek');if(!box)return;const P=st.prac||{},days=[],WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
 for(let k=6;k>=0;k--){const d=new Date();d.setDate(d.getDate()-k);const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');days.push({wd:k?WD[d.getDay()]:'Heute',m:Math.round((P[key]||0)/60),d:d.getDate()+'.'+(d.getMonth()+1)+'.'})}
 const tot=days.reduce((a,b)=>a+b.m,0),act=days.filter(d=>d.m>0).length,mx=Math.max(10,...days.map(d=>d.m)),H=96,bw=26,gap=(320-7*bw)/8;
 const bars=days.map((d,k)=>{const h=d.m?Math.max(4,d.m/mx*(H-20)):0,x=gap+k*(bw+gap);return `<g><title>${d.wd} (${d.d}): ${d.m} Minuten</title><rect x="${x-gap/2}" y="0" width="${bw+gap}" height="${H+24}" fill="transparent"/>${h?`<path d="M${x} ${H}V${H-h+4}a4 4 0 0 1 4-4h${bw-8}a4 4 0 0 1 4 4V${H}Z" fill="var(--acc)"/>`:''}<text x="${x+bw/2}" y="${H+18}" text-anchor="middle" font-size="12" font-weight="${k===6?800:600}" fill="var(--soft)">${d.wd}</text>${d.m&&d.m===Math.max(...days.map(z=>z.m))?`<text x="${x+bw/2}" y="${H-h-6}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${d.m}</text>`:''}</g>`}).join('');
 const A=st.acc||{},ss=S.map((x,i)=>{const v=A[i]||[0,0],p=v[1]?Math.round(v[0]/v[1]*100):null;return {i,p,n:v[1]}});
 const weak=ss.filter(x=>x.n>=5&&x.p<70).map(x=>S[x.i].name+' ('+S[x.i].n+')');
 const nx=songGap()??SEQ.find(k=>!L[k].soon&&!st.stars[k]&&!skip(k)),nxt=nx!=null?L[nx].t:'Alle Lektionen gespielt';
 box.innerHTML=`<div class="wk"><div class="wkt"><div class="hero"><b>${tot}</b><span>Minuten in den letzten 7 Tagen</span></div><div class="hero"><b>${act}</b><span>Tage mit Übung</span></div></div>
  <svg class="wkc" viewBox="0 0 320 ${H+24}" role="img" aria-label="Übungsminuten pro Tag: ${days.map(d=>d.wd+' '+d.m).join(', ')}"><line x1="0" x2="320" y1="${H}" y2="${H}" stroke="var(--line)" stroke-width="2"/>${bars}</svg>
  <div class="wks">${ss.map(x=>`<div class="wkst" title="${S[x.i].name}: ${x.n?x.p+' % getroffen bei '+x.n+' Versuchen':'noch keine Versuche'}"><span class="nt" style="--c:${S[x.i].c}">${S[x.i].n}</span><span>${x.n?x.p+' %':'–'}</span><small>${!x.n?'noch offen':x.n<5?'wenig geübt':x.p>=85?'sicher':x.p>=70?'gut':'übt noch'}</small></div>`).join('')}</div>
  <p class="tiny" style="margin:8px 0 0">Treffer pro Saite, gezählt in den Lektionen. ${weak.length?`Noch wackelig: <b>${weak.join(', ')}</b>. Kurz gemeinsam üben hilft.`:'Keine Saite wackelt gerade.'}</p>
  <p style="margin:8px 0 0;font-weight:700">Als Nächstes: ${nxt}</p></div>`}
/* Sichern und Übertragen: dieselbe Karte im Elternbereich und beim ersten Start */
function xferBind(){
 const acShow=dt=>{const b=$('acBox'),m=$('acMsg');if(!b)return;const note=()=>{if(AU&&AU.note){const t=AU.note;delete AU.note;auSave();return t}return ''};
  if(!sbBase()){b.innerHTML=`<p class="tiny" style="margin:0 0 6px">Einmalige Einrichtung: Adresse und öffentlichen Schlüssel des Supabase-Projekts eintragen (siehe Anleitung).</p><label>Server-Adresse<input class="tin" style="font-size:16px;font-weight:400;flex:1 1 220px;width:auto" id="acUrl" type="url" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="https://….supabase.co"></label><label>Öffentlicher Schlüssel<input class="tin" style="font-size:16px;font-weight:400;flex:1 1 220px;width:auto" id="acKey" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="sb_publishable_…"></label><div class="row"><button class="big" id="acSet" style="font-size:16px;min-height:48px">Server übernehmen</button></div>`;
   $('acSet').onclick=()=>{const u=$('acUrl').value.trim().replace(/\/+$/,''),k=$('acKey').value.trim();if(!/^https:\/\/[\w.-]+$/.test(u)||!k){m.textContent="Bitte die Adresse (beginnt mit https://) und den Schlüssel eintragen.";return}if(/^sb_secret_/.test(k)||/service_role/.test(k)){m.textContent="Das ist der geheime Schlüssel. Hier gehört nur der öffentliche Schlüssel (publishable) hin.";return}SBX={url:u,key:k};try{localStorage.setItem('saitenzoo-server',JSON.stringify(SBX))}catch(e){}m.textContent='';acShow(dt)};return}
  if(sbRec&&AU&&AU.at){b.innerHTML=`<p style="font-size:16px;margin:0 0 10px">Bitte ein neues Passwort für <b>${esc(AU.email||'das Familienkonto')}</b> festlegen.</p><label>Neues Passwort<input class="tin" style="font-size:16px;font-weight:400;flex:1 1 220px;width:auto" id="acNew" type="password" autocomplete="new-password" minlength="8"></label><div class="row"><button class="big" id="acNewGo" style="font-size:16px;min-height:48px">Passwort speichern</button></div>`;
   $('acNewGo').onclick=async()=>{const p=$('acNew').value;if(p.length<8){m.textContent="Das Passwort braucht mindestens 8 Zeichen.";return}m.textContent="Wird gespeichert …";try{await sbAuth('user',{password:p},await sbTok(),'PUT');sbRec=false;AU.note="Das neue Passwort ist gespeichert.";auSave();acShow(dt);syNow()}catch(e){m.textContent=e&&e.code==='weak_password'?"Das Passwort ist zu schwach.":e&&e.code==='same_password'?"Bitte ein anderes Passwort als bisher wählen.":"Das hat nicht geklappt. Bitte den Link aus der E-Mail neu anfordern."}};return}
  if(AU&&AU.rt){b.innerHTML=`<p style="font-size:16px;margin:0 0 10px">Angemeldet als <b>${esc(AU.email||'')}</b>.</p><div class="row"><button class="big" id="acGo" style="font-size:16px;min-height:48px">Jetzt abgleichen</button><button class="big" id="acOut" style="font-size:16px;min-height:48px">Abmelden</button></div><div class="row" style="margin-top:8px"><button class="big" id="acDel" style="font-size:14px;min-height:40px">Daten auf dem Server löschen</button></div>`;
   const n=note();m.textContent=n||(syBusy?"Abgleich läuft …":AU.err!==undefined?acErr(AU.err):AU.last?"Zuletzt abgeglichen am "+dt(AU.last)+".":"");
   $('acGo').onclick=()=>{m.textContent="Abgleich läuft …";syNow()};
   $('acOut').onclick=async()=>{const t=AU.at;AU=null;auSave();clearTimeout(syT);syT=0;if(t)sbAuth('logout',null,t).catch(()=>{});acShow(dt);m.textContent="Abgemeldet. Die Profile bleiben auf diesem Gerät erhalten."};
   $('acDel').onclick=async e=>{const el=e.currentTarget;if(!el.dataset.c){el.dataset.c=1;el.textContent='Löscht alle Profile auf dem Server. Nochmal tippen';return}m.textContent="Wird gelöscht …";try{const r=await sbRest('?user_id=not.is.null',{method:'DELETE'});if(!r.ok)throw r.status;AU=null;auSave();acShow(dt);m.textContent="Die Daten auf dem Server sind gelöscht und dieses Gerät ist abgemeldet. Die Profile hier bleiben erhalten."}catch(x){m.textContent=acErr(x)}};return}
  b.innerHTML=`<label>E-Mail<input class="tin" style="font-size:16px;font-weight:400;flex:1 1 220px;width:auto" id="acMail" type="email" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(AU&&AU.email||'')}"></label><label>Passwort<input class="tin" style="font-size:16px;font-weight:400;flex:1 1 220px;width:auto" id="acPw" type="password" autocomplete="current-password"></label><div class="row"><button class="big" id="acIn" style="font-size:16px;min-height:48px">Anmelden</button><button class="big" id="acUp" style="font-size:16px;min-height:48px">Konto anlegen</button></div><div class="row" style="margin-top:8px"><button class="big" id="acFor" style="font-size:14px;min-height:40px">Passwort vergessen</button></div>`;
  m.textContent=note()||(AU&&AU.email&&!AU.rt?"Die Anmeldung ist abgelaufen. Bitte neu anmelden.":"");
  const val=pw=>{const e=$('acMail').value.trim(),p=$('acPw').value;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){m.textContent="Bitte eine gültige E-Mail-Adresse eintragen.";return null}if(pw&&p.length<8){m.textContent="Das Passwort braucht mindestens 8 Zeichen.";return null}return{email:e,password:p}};
  const why=e=>e.st===0?"Keine Verbindung zum Server.":e.code==='invalid_credentials'||e.st===400&&/invalid/i.test(e.msg)?"E-Mail oder Passwort stimmen nicht.":e.code==='email_not_confirmed'?"Die E-Mail-Adresse ist noch nicht bestätigt. Bitte den Link in der E-Mail öffnen.":e.code==='user_already_exists'?"Für diese E-Mail gibt es schon ein Konto. Bitte anmelden.":e.code==='weak_password'?"Das Passwort ist zu schwach. Bitte ein längeres wählen.":e.code==='signup_disabled'?"Neue Konten sind auf diesem Server abgeschaltet.":e.st===429||/rate/i.test(e.code)?"Zu viele Versuche. Bitte etwas später noch einmal.":"Das hat nicht geklappt"+(e.msg?" ("+e.msg+")":"")+".";
  $('acIn').onclick=async()=>{const v=val(true);if(!v)return;m.textContent="Anmeldung läuft …";try{sbSess(await sbAuth('token?grant_type=password',v));AU.email=v.email;auSave();acShow(dt);$('acMsg').textContent="Angemeldet. Abgleich läuft …";syNow()}catch(e){m.textContent=why(e)}};
  $('acUp').onclick=async()=>{const v=val(true);if(!v)return;m.textContent="Konto wird angelegt …";try{const j=await sbAuth('signup?redirect_to='+encodeURIComponent(sbHome()),v);if(sbSess(j)){AU.email=v.email;auSave();acShow(dt);$('acMsg').textContent="Konto angelegt und angemeldet. Abgleich läuft …";syNow()}else{AU=Object.assign({},AU||{},{email:v.email});auSave();m.textContent="Fast geschafft: Bitte den Bestätigungslink in der E-Mail an "+v.email+" auf diesem Gerät öffnen. Danach ist das Gerät angemeldet."}}catch(e){m.textContent=why(e)}};
  $('acFor').onclick=async()=>{const v=val(false);if(!v)return;m.textContent="E-Mail wird gesendet …";try{await sbAuth('recover?redirect_to='+encodeURIComponent(sbHome()),{email:v.email});m.textContent="Wenn es ein Konto gibt, kommt gleich eine E-Mail. Den Link darin auf diesem Gerät öffnen und ein neues Passwort festlegen."}catch(e){m.textContent=why(e)}}};
 syShow=()=>{const b=$('syBox');if(!b||!['par','xfer'].includes(scr))return;xfState();const dt=t=>{const d=new Date(t),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'.'+z(d.getMonth()+1)+'. um '+z(d.getHours())+':'+z(d.getMinutes())+' Uhr'};
  acShow(dt);
  if(ghOn()){b.innerHTML=`<p style="font-size:16px;margin:0 0 10px">Verbunden mit <b>${esc(SY.repo)}</b>.</p><div class="row"><button class="big" id="syGo" style="font-size:16px;min-height:48px">Jetzt abgleichen</button><button class="big" id="syOff" style="font-size:16px;min-height:48px">Verbindung trennen</button></div>`;
   $('syMsg').textContent=syMode()==='sb'?"Nicht aktiv, solange das Familienkonto angemeldet ist.":syBusy?"Abgleich läuft …":SY.err!==undefined?syErr(SY.err):SY.last?"Zuletzt abgeglichen am "+dt(SY.last)+".":"";
   $('syGo').onclick=()=>{$('syMsg').textContent="Abgleich läuft …";syNow()};
   $('syOff').onclick=e=>{const el=e.currentTarget;if(!el.dataset.c){el.dataset.c=1;el.textContent='Wirklich? Nochmal tippen';return}SY=null;sySave();syShow();$('syMsg').textContent="Getrennt. Der Zugangsschlüssel wurde von diesem Gerät gelöscht. Die Profile hier und im Repository bleiben erhalten."}}
  else{b.innerHTML=`<label>Repository <span class="tiny" style="flex-basis:100%">In der Form benutzername/repository</span><input class="tin" style="font-size:16px;font-weight:400;flex:1 1 220px;width:auto" id="syRepo" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="benutzername/saitenzoo-daten"></label><label>Zugangsschlüssel<input class="tin" style="font-size:16px;font-weight:400;flex:1 1 220px;width:auto" id="syTok" type="password" autocomplete="off" placeholder="github_pat_…"></label><div class="row"><button class="big" id="syCon" style="font-size:16px;min-height:48px">Verbinden</button></div>`;
   $('syCon').onclick=async()=>{const rp=$('syRepo').value.trim().replace(/^https?:\/\/github\.com\//,'').replace(/\.git$/,'').replace(/\/+$/,''),tk=$('syTok').value.trim(),msg=$('syMsg');if(!/^[\w.-]+\/[\w.-]+$/.test(rp)||!tk){msg.textContent="Bitte Repository in der Form benutzername/repository und den Zugangsschlüssel eintragen.";return}
    msg.textContent="Verbindung wird geprüft …";SY={repo:rp,tok:tk};let e=0;try{const r=await syApi('');if(!r.ok)e=r.status;else{const j=await r.json();if(j.private!==true)e='pub'}}catch(x){e=-1}
    if(e){SY=null;msg.textContent=e===-1?"Keine Verbindung zu GitHub.":syErr(e);return}sySave();syShow();$('syMsg').textContent="Abgleich läuft …";syNow()}}};syShow();
 $('pXMsg').textContent='';$('pExp').onclick=()=>{try{const d=new Date(),blob=new Blob([JSON.stringify({app:'saitenzoo',v:4,saved:d.toISOString(),data:root})],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='saitenzoo-profile-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);$('pXMsg').textContent='Die Datei „'+a.download+'“ wurde gespeichert ('+root.profiles.length+' Profile). Sie enthält die Namen der Kinder, bitte nur privat weitergeben.'}catch(e){$('pXMsg').textContent='Das Sichern hat nicht geklappt.'}};
 /* Datei laden: erst auswählen, dann übernehmen. Vorhandene Profile bleiben erhalten. */
 const box=$('pXPick'),impF=$('pImpF');box.innerHTML='';$('pImp').onclick=()=>{impF.value='';impF.click()};
 impF.onchange=()=>{const f=impF.files[0];if(!f)return;$('pXMsg').textContent='';box.innerHTML='';const fr=new FileReader();fr.onload=()=>{let ps=null,j=null;try{j=JSON.parse(fr.result);const d=j&&j.app==='saitenzoo'?j.data:null;if(!d||!Array.isArray(d.profiles)||!d.profiles.every(p=>p&&typeof p==='object'))throw 0;ps=d.profiles.map(p=>{const q=mkP(p);q.id=String(q.id);if(!(Number.isInteger(q.avatar)&&q.avatar>=0&&q.avatar<6))delete q.avatar;return q}).filter(p=>!isBlank(p));if(!ps.length)throw 0}catch(e){$('pXMsg').textContent='Das ist keine gültige Saitenzoo-Sicherung.';return}
   const has=p=>root.profiles.find(x=>x.id===p.id&&!isBlank(x)),free=MAXP-root.profiles.filter(p=>!isBlank(p)).length,nm1=(p,i)=>esc((p.name||'').trim()||({adult:'Erwachsen',teen:'Jugendlich'}[grpP(p)]||'Kind')+' '+(i+1)),when=/^\d{4}-\d\d-\d\d/.test(j.saved||'')?' (Sicherung vom '+j.saved.slice(0,10).split('-').reverse().join('.')+')':'';
   box.innerHTML=`<div class="pick"><h3>Welche Profile übernehmen?${when}</h3>${ps.map((p,i)=>`<div class="pkr"><label><input type="checkbox" data-k="${i}" checked><span class="pav">${face(p,i)}</span><span><b>${nm1(p,i)}</b><small>${(GRP.find(g=>g[0]===grpP(p))||GRP[0])[1]}${has(p)?' · schon auf diesem Gerät':''}</small></span></label>${has(p)?`<select data-m="${i}" aria-label="Umgang mit ${nm1(p,i)}"><option value="new">Neueren Stand behalten</option><option value="rep">Durch die Datei ersetzen</option></select>`:''}</div>`).join('')}<p class="tiny" id="pkMsg"></p><button class="big sun" id="pkGo" style="width:100%;font-size:18px;min-height:56px"></button></div>`;
   const sel=()=>ps.map((p,i)=>({p,m:(box.querySelector(`[data-m="${i}"]`)||{}).value||'new',on:box.querySelector(`[data-k="${i}"]`).checked})).filter(x=>x.on);
   const upd=()=>{const s=sel(),nw=s.filter(x=>!has(x.p)).length,over=nw>free;$('pkGo').textContent=s.length===1?'1 Profil übernehmen':s.length+' Profile übernehmen';$('pkGo').disabled=!s.length||over;$('pkMsg').textContent=over?`Es passen höchstens ${MAXP} Profile auf ein Gerät. Neu dazukommen ${free===1?'kann noch 1 Profil':`können noch ${free} Profile`}.`:'Andere Profile auf diesem Gerät bleiben unverändert.'};
   box.querySelectorAll('input').forEach(e=>e.onchange=upd);upd();
   $('pkGo').onclick=()=>{const s=sel();takeProfiles(s);const t=(s.length===1?'1 Profil übernommen':s.length+' Profile übernommen')+'.';if(scr==='xfer'){box.innerHTML='';xfState();$('xfDone').scrollIntoView({block:'center',behavior:'smooth'})}else parents();$('pXMsg').textContent=t}};fr.readAsText(f)}}
/* Profile aus einer Datei einfügen: neue kommen dazu, vorhandene werden zusammengeführt oder ersetzt */
function takeProfiles(list){const now=Date.now(),cur=st.id,ps=root.profiles.filter(p=>!isBlank(p));
 list.forEach(({p,m})=>{const q=mkP(JSON.parse(JSON.stringify(p)));if((root.del||[]).includes(q.id)){delete q.id;q.id=mkP().id}const i=ps.findIndex(x=>x.id===q.id);
  if(i<0){if(ps.length<MAXP){q.mod=q.mod||now;ps.push(q)}}
  else if(m==='rep'){q.mod=now;ps[i]=q}
  else{const l=ps[i],nq=(q.mod||0)>(l.mod||0),w=nq?q:l;if(mx(w,nq?l:q))w.mod=now;ps[i]=w}});
 root.profiles.forEach(p=>{if(!ps.some(x=>x.id===p.id))delete lastJ[p.id]});root.profiles=ps;ps.forEach(p=>lastJ[p.id]=pJ(p));syDirty();useProfile(Math.max(0,ps.findIndex(p=>p.id===cur)))}
function parents(){show('par',isBig()?'Einstellungen':'Eltern');setBack(parBack);$('pXf').appendChild($('xferCard'));const s=st.set;
 $('pGrp').innerHTML=GRP.map(g=>`<option value="${g[0]}">${g[1]}</option>`).join('');$('pGrp').value=grpOf();$('pGrp').onchange=()=>{setGrp($('pGrp').value);parents()};
 xferBind();
 const prof=()=>{$('pSetH').textContent='Einstellungen für '+pname(root.cur);const n=(st.name||'').trim(),known=!!nameKey(),many=root.profiles.length>1;
  const row=({p,i})=>`<div class="prow${i===root.cur?' cur':''}"><span class="pav">${face(p,i)}</span><input class="tin" data-n="${i}" maxlength="20" autocomplete="off" placeholder="Vorname" aria-label="Vorname ${esc(pname(i))}" value="${esc(p.name||'')}"><button class="big" data-u="${i}" ${i===root.cur?'disabled':''}>${i===root.cur?'Ausgewählt':'Einstellen'}</button>${many?`<button class="big" data-x="${i}">Löschen</button>`:''}</div>`,P=root.profiles.map((p,i)=>({p,i})),grp=(h,x)=>x.length?`<h3 class="pgh">${h}</h3>${x.map(row).join('')}`:'';
  $('pProf').innerHTML=grp('Kinder',P.filter(x=>!bigP(x.p)))+grp('Große (ab 11 Jahren)',P.filter(x=>bigP(x.p)))
   +`<p class="tiny" id="pNameMsg" style="margin:6px 0 10px">${!n?'Tragen Sie einen Vornamen ein, dann spricht die App Ihr Kind direkt an, vor allem beim Lob.':known?`Die Stimme spricht „${esc(n)}“ direkt an, zum Beispiel beim Lob.`:st.nameRec?`Ihre Aufnahme von „${esc(n)}“ wird vor dem Lob abgespielt.`:`Den Namen „${esc(n)}“ kann die eingebaute Stimme noch nicht sprechen. Sprechen Sie ihn einmal ein, dann wird Ihre Aufnahme vor dem Lob abgespielt.`}</p><div class="row">${n&&!known?`<button class="big" id="pNameRec">${st.nameRec?'Namen neu einsprechen':'Namen einsprechen'}</button>`:''}${n?'<button class="big" id="pNameTry">Ansprache probehören</button>':''}${root.profiles.length<MAXP&&!root.profiles.every(isBlank)?'<button class="big" id="pAdd">Kind hinzufügen</button><button class="big" id="pAddB">Jugendliche oder Erwachsene hinzufügen</button>':''}</div>`;
  if(known&&nLoad)nLoad.then(()=>{const m=$('pNameMsg');if(m&&scr==='par'&&nDone&&!NB)m.textContent=`Die Aufnahme für „${n}“ konnte in diesem Browser nicht geladen werden. Der Name wird deshalb nicht gesprochen.`});
  $('pProf').querySelectorAll('[data-n]').forEach(el=>el.onchange=()=>{const p=root.profiles[+el.dataset.n],v=fixName(el.value);if(v!==(p.name||'')){p.name=v;delete p.nameRec;if(p===st)loadNameRec()}save();prof()});
  $('pProf').querySelectorAll('[data-u]').forEach(el=>el.onclick=()=>{useProfile(+el.dataset.u);parents()});
  $('pProf').querySelectorAll('[data-x]').forEach(el=>el.onclick=()=>{const i=+el.dataset.x;if(!el.dataset.c){el.dataset.c=1;el.textContent='Wirklich? Nochmal tippen';return}{const x=root.profiles.splice(i,1)[0];if(x&&x.id){root.del=(root.del||[]).concat(x.id).slice(-40);delete lastJ[x.id]}}save();syDirty();useProfile(i<root.cur?root.cur-1:Math.min(root.cur,root.profiles.length-1));parents()});
  if($('pAdd')){$('pAdd').onclick=()=>newProfile('kid',parents);$('pAddB').onclick=()=>newProfile('big',parents)}
  if($('pNameTry'))$('pNameTry').onclick=()=>{const o=st.set.voice;st.set.voice=true;say(nE('Das hast du toll gemacht'),false);st.set.voice=o};
  if($('pNameRec'))$('pNameRec').onclick=async()=>{const b=$('pNameRec');if(!(await mic.start())||!window.MediaRecorder){$('pNameMsg').textContent='Das Mikrofon ist nicht verfügbar. Bitte im Browser den Zugriff auf das Mikrofon erlauben.';return}
   try{const ch=[],who=st,rec=new MediaRecorder(mic.stream);rec.ondataavailable=e=>ch.push(e.data);rec.onstop=()=>{const fr=new FileReader();fr.onload=()=>{who.nameRec=fr.result;save();if(who===st)loadNameRec();if(scr==='par')prof()};fr.readAsDataURL(new Blob(ch,{type:rec.mimeType||'audio/webm'}))};hush();b.textContent='Jetzt den Namen sprechen …';b.disabled=true;const use=()=>{};mic.subs.add(use);rec.start();setTimeout(()=>{try{rec.stop()}catch(e){}mic.subs.delete(use)},2000)}catch(e){$('pNameMsg').textContent='Die Aufnahme hat nicht geklappt.'}}};prof();
 $('mtBox').hidden=true;$('mtGo').hidden=false;$('mtSndMsg').textContent='';$('mtSnd').onclick=()=>{const a=A();jingle();const o=st.set.voice;st.set.voice=true;say('Hallo! Ich bin die Stimme vom Saitenzoo.',false);st.set.voice=o;setTimeout(()=>{$('mtSndMsg').textContent=a.state==='running'?('Die App spielt gerade eine Melodie und eine Ansage ab ('+(VB?'Grady-Stimme geladen':'Grady-Stimme nicht geladen, Gerätestimme')+'). Hören Sie nichts, liegt es an der Lautstärke, am Ausgabegerät oder an einem stummgeschalteten Tab.'):'Der Browser blockiert die Tonausgabe (Zustand: '+a.state+'). Bitte die Seite neu laden und einmal auf den Bildschirm tippen.'},700)};$('mtGo').onclick=async()=>{const ok=await mic.start();$('mtBox').hidden=false;$('mtGo').hidden=true;if(!ok){$('mtMsg').textContent='Das Mikrofon ist nicht verfügbar. Bitte im Browser den Zugriff auf das Mikrofon erlauben.';return}
  let t0=performance.now(),loud=0,pitched=0,mx=0;mic.subs.add(e=>{if(e.type!=='frame'||e.muted)return;const sc=x=>Math.min(100,Math.sqrt(x/.08)*100);$('mtLv').style.width=sc(e.rms)+'%';$('mtTh').style.left=sc(e.thr)+'%';
   if(e.rms>e.thr){loud++;mx=Math.max(mx,e.rms)}if(e.f>0){pitched++;const i=near(e.f);$('mtNote').textContent=(i>=0?`${S[i].name} (${S[i].n}) · `:'')+e.f.toFixed(1).replace('.',',')+' Hz'}
   const el=(performance.now()-t0)/1000;$('mtMsg').textContent=loud<8?(el>6?'Es kommt kaum etwas an. Gitarre näher ans Gerät halten oder die Empfindlichkeit auf „Hoch“ stellen. Bleibt der Balken links vom Strich, liegt es am Mikrofon des Geräts.':'Zupfen Sie jetzt eine Saite …'):pitched<loud*.4?'Es kommt Schall an, aber kein klarer Ton. Das Gerät filtert vermutlich: Mikrofonmodus auf „Standard“ stellen (siehe unten) und Nebengeräusche vermeiden.':'Alles gut: Die Töne kommen klar an. Wird trotzdem etwas nicht erkannt, liegt es an der App. Bitte melden, bei welcher Saite.'})};
 const bind=(id,key,num,chk)=>{const el=$(id);if(chk){el.checked=!!s[key];el.onchange=()=>{s[key]=el.checked;save();stand()}}else{el.value=s[key];el.onchange=()=>{s[key]=num?+el.value:el.value;save()}}};
 $('pOnb').onclick=()=>onboard(null,parents);bind('pWho','who');bind('pTol','tol',1);bind('pStart','start');bind('pSpeed','speed',1);bind('pSens','sens',1);bind('pPerDay','perDay',1);bind('pUnlock','unlock',0,1);bind('pLefty','lefty',0,1);$('pDemo').onclick=()=>{A();demoStart(false)};$('pDemoF').onclick=()=>{A();demoStart(true)};bind('pBday','bday');bind('pVoice','voice',0,1);
 const pv=$('pVox'),vs=deVoices();pv.innerHTML='<option value="thorsten">Grady (natürlich, eingebaut)</option>'+vs.map(v=>`<option>${v.name.replace(/[<&]/g,'')}</option>`).join('');pv.value=ownVoice()?'thorsten':(vox?vox.name:'thorsten');
 pv.onchange=()=>{st.set.voiceName=pv.value;save();pickVoice()};$('pVoxTry').onclick=()=>{const m=$('pVoxMsg');sayForce=performance.now()+15000;cutNow=true;let a=null;try{a=A();if(a.state==='closed')rebuildAudio(),a=A();unlock();tone(523,a.currentTime+.05,.25,'sine',.3);tone(784,a.currentTime+.3,.35,'sine',.3)}catch(e){}
  say('Hallo! Ich bin die Stimme vom Saitenzoo. Zupf mal die dicke Saite!',false);m.textContent='Prüfe die Tonausgabe …';const c0=a?a.currentTime:0;
  setTimeout(()=>{const b=ac,run=!!b&&b.state==='running'&&b.currentTime>c0+.5,th=ownVoice(),vx=th?(VB?'Stimme geladen':vDone?'Stimme konnte nicht geladen werden, Ersatzstimme des Geräts':'Stimme lädt noch'):'Gerätestimme';
   if(!run){rebuildAudio();unlock()}
   m.textContent=(run?'Tonausgabe läuft':'Tonausgabe war angehalten ('+(b?b.state:'fehlt')+') und wurde neu gestartet. Bitte noch einmal tippen')+' · '+vx+' · '+(window.speechSynthesis?'Sprachausgabe vorhanden':'keine Sprachausgabe')+' · Version '+VER+'. Wenn trotzdem nichts zu hören ist: Lautstärke und Ausgabegerät des Computers prüfen.'},1500)};
 wkBlick();offShow();mckLast();wlShow();$('mtChk').onclick=()=>{A();micCheck(()=>parents(),true)};weekCard();const stand=()=>{$('pStand').innerHTML=`<p style="margin:0 0 8px">Gestimmte Saiten: ${st.tuned.length} von 6 · Sticker: ${st.stk.length} von ${STK.length}</p>`+SEQ.filter(k=>!L[k].soon).map((k,n)=>`<div style="display:flex;justify-content:space-between;gap:10px;border-bottom:2px solid var(--line);padding:4px 0"><span>${n+1}. ${L[k].t}</span><span>${st.stars[k]?`${st.stars[k]} Sterne · ${st.day[k]}`:again(k)!=null?'erst „'+L[again(k)].t+'“ an einem zweiten Tag':{lock:'noch zu',sleep:'öffnet morgen',open:'offen'}[lstate(k)]}</span></div>`).join('')};stand();
 $('pRec').hidden=!lastLog;$('pRec').onclick=()=>replay(lastLog);
 const r=$('pReset');r.textContent='Fortschritt löschen';delete r.dataset.c;r.onclick=()=>{if(r.dataset.c){st.stars={};st.day={};st.d2={};st.stk=[];st.tuned=[];st.trb={};st.gut={};delete st.round;save();wkBlick();stand();r.textContent='Gelöscht';delete r.dataset.c}else{r.dataset.c=1;r.textContent='Wirklich löschen? Nochmal tippen'}};curSay=''}
/* ---------- start: die Band spielt ein kurzes Lied ---------- */
const SONG=[[82.41,0,0],[196,0,3],[246.94,.25,4],[293.66,.5,2],[392,.75,3],[110,1,1],[329.63,1,5],[293.66,1.25,2],[246.94,1.5,4],[220,1.75,1],[146.83,2,2],[369.99,2,5],[440,2.25,5],[392,2.5,3],[293.66,2.75,2],[82.41,3,0],[246.94,3,4],[392,3.25,3],
 [98,3.6,0],[123.47,3.66,1],[146.83,3.72,2],[196,3.78,3],[246.94,3.84,4],[392,3.9,5]];
function splash(done){const sp=$('splash'),band=$('spBand');band.innerHTML=S.map((x,i)=>`<div id="spA${i}" style="--i:${i}">${ani(i,'happy')}</div>`).join('');
 let ready=false;const t0=performance.now(),iv=setInterval(()=>{const el=(performance.now()-t0)/1000;$('spFill').style.width=Math.round(Math.max(vProg,Math.min(.12,el/10))*100)+'%';
  if(!ready&&el>1.8&&(vDone||el>12)){ready=true;clearInterval(iv);$('spFill').style.width='100%';$('spMsg').textContent=vDone?'Die Band ist bereit!':'Die Stimme lädt noch weiter …';$('spGo').hidden=false}},100);
 $('spGo').onclick=ev=>{ev.stopPropagation();const a=A(),g=a.createGain();g.connect(a.destination);$('spGo').hidden=true;$('spLoad').hidden=true;$('spSkip').hidden=false;const tm=[];let over=false;
  const fin=()=>{if(over)return;over=true;tm.forEach(clearTimeout);try{g.gain.setTargetAtTime(0,a.currentTime,.12)}catch(e){}sp.classList.add('out');setTimeout(()=>{sp.hidden=true},460);done()};
  for(let i=0;i<6;i++)$('spA'+i).classList.add('sway');
  const t=a.currentTime+.15;SONG.forEach(([f,w,i])=>{const src=a.createBufferSource();src.buffer=ksBuf(Math.round(f*100)/100);src.connect(g);src.start(t+w);
   tm.push(setTimeout(()=>{const e=$('spA'+i);e.classList.remove('sway','hop');void e.offsetWidth;e.classList.add('hop')},(w+.15)*1000))});g.gain.value=.6;
  tm.push(setTimeout(confetti,3750));tm.push(setTimeout(fin,5200));setTimeout(()=>{sp.onclick=fin},500)}}
/* ---------- beenden: Mikrofon und Ton schließen ---------- */
function quit(){show('bye','Bis bald!');$('bSay').style.visibility='hidden';$('byeBand').innerHTML=S.map((x,i)=>`<div class="sway" style="--i:${i}">${ani(i,'calm')}</div>`).join('');$('byeGo').hidden=true;$('byeMsg').textContent='Die App wird beendet …';
 mic.stop();cutNow=true;say(nE('Tschüss')+' Bis bald im Saitenzoo.',false);
 setTimeout(()=>{hush();try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}quitted=true;wlOff();try{ac&&ac.close()}catch(e){}ac=null;$('unmute').hidden=true;
  $('byeMsg').textContent='Mikrofon und Ton sind ausgeschaltet. Du kannst die App jetzt schließen.';$('byeGo').hidden=false;$('byeGo').onclick=()=>location.reload();try{window.close()}catch(e){}},4200)}
/* Offline: Service Worker hält App, Stimme und Bilder bereit (nur über HTTPS oder localhost) */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{/* beim ersten Besuch: schon geladene Stimme auch in den Offline-Speicher legen */try{performance.getEntriesByType('resource').filter(e=>/\.mp3(\?|$)/.test(e.name)).forEach(e=>fetch(e.name).catch(()=>{}))}catch(e){}},{once:true})}
/* ======================= Erwachsenen-Modus (ab 11 Jahren und Erwachsene) =======================
   Eigenes ruhiges Erscheinungsbild, Startseite mit Übungsplan, Wochenziel und Wunschlied,
   Songbuch mit Akkorden, Mitspiel-Band, Tempo-Treppe, Griff-Bibliothek, Rhythmus-Werkstatt,
   Akkordwechsel pro Minute, Theorie, Fingerpicking, Fortschritt mit Meilensteinen und Aufnahmen. */
/* Familien-Auswahl und erster Start gehören keinem Profil und sehen für alle gleich aus */
function applyLook(){document.documentElement.classList.toggle('adult',!!(st&&isBig())&&!['who','hello','xfer'].includes(scr))}
const aw=id=>$('s-'+id).querySelector('.a-wrap');
const IC={
 course:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M8.5 7.5h7"/>',
 book:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 chord:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M5 8.5h14M5 13.5h14M9.7 3v18M14.3 3v18"/><circle cx="9.7" cy="11" r="1.6" fill="currentColor"/><circle cx="14.3" cy="16" r="1.6" fill="currentColor"/>',
 rhy:'<path d="M7 4v14M3.5 14.5 7 18l3.5-3.5M17 20V6M13.5 9.5 17 6l3.5 3.5"/>',
 cpm:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.8 1.8M9.5 2.5h5"/>',
 theo:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.4c.8.8 1 1.6 1 2.6h6c0-1 .2-1.8 1-2.6A6 6 0 0 0 12 3z"/>',
 tune:'<path d="M9 3v7.5a3 3 0 0 0 6 0V3M12 13.5V21"/>',
 ear:'<path d="M6.5 9.5a5.5 5.5 0 1 1 11 0c0 3-1.8 3.8-2.8 4.9s-1 3-2.8 4.2-3.9.2-3.9-1.8"/><path d="M9.3 9.6a2.7 2.7 0 0 1 5.4 0"/>',
 prog:'<path d="M4 20V11M10 20V4M16 20v-7M21.5 20h-19"/>',
 fam:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17.2" cy="10" r="2.5"/><path d="M15.4 20a4.8 4.8 0 0 1 6.6-4.4"/>',
 tips:'<path d="M12 20.5s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.8-7.5 10.2-7.5 10.2z"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
 play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
 stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5" fill="currentColor" stroke="none"/>',
 star:'<path d="M12 3.2l2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.5l6-.7z"/>',
 rec:'<circle cx="12" cy="12" r="6" fill="currentColor" stroke="none"/>',
 share:'<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 pick:'<path d="M12 21c-3.5-3-7-7.5-7-11.5C5 6 8 3.5 12 3.5S19 6 19 9.5c0 4-3.5 8.5-7 11.5z"/>'};
const ic=(k,c='')=>`<svg viewBox="0 0 24 24" class="aic ${c}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const aMin=s=>s<60?'unter 1 Min.':Math.round(s/60)+' Min.';
const dKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dTxt=k=>{if(!k)return '';const [y,m,d]=k.split('-');return `${+d}.${+m}.${y}`};
function weekDays(){const n=new Date(),wd=(n.getDay()+6)%7,mo=new Date(n.getFullYear(),n.getMonth(),n.getDate()-wd);return [...Array(7)].map((_,i)=>dKey(new Date(mo.getFullYear(),mo.getMonth(),mo.getDate()+i)))}
/* Ein Übungstag zählt ab zwei Minuten */
function weekStat(){const P=st.prac||{},ds=weekDays(),sec=ds.map(d=>P[d]||0);return {ds,sec,act:sec.filter(s=>s>=120).length,goal:st.set.wgoal||4,min:Math.round(sec.reduce((a,b)=>a+b,0)/60)}}
const pDays=()=>Object.values(st.prac||{}).filter(s=>s>=120).length;
function ring(v,max,lab,sub){const r=34,c=2*Math.PI*r,p=Math.min(1,max?v/max:0);return `<svg viewBox="0 0 84 84" class="aring" role="img" aria-label="${lab} ${sub||''}"><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--a1)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c*p} ${c}" transform="rotate(-90 42 42)"/><text x="42" y="${sub?40:47}" text-anchor="middle" font-size="19" font-weight="800" fill="var(--ink)">${lab}</text>${sub?`<text x="42" y="57" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--soft)">${sub}</text>`:''}</svg>`}

/* ---------- Griff-Bibliothek: [Name, Bünde von tiefer E bis hoher e, Finger, Gruppe, Beschreibung] ---------- */
const ACH=[
 ['C','x32010','-32-1-',0,'C-Dur'],['G','320003','21---3',0,'G-Dur'],['D','xx0232','---132',0,'D-Dur'],['A','x02220','--123-',0,'A-Dur'],['E','022100','-231--',0,'E-Dur'],['Am','x02210','--231-',0,'A-Moll'],['Em','022000','-23---',0,'E-Moll'],['Dm','xx0231','---231',0,'D-Moll'],
 ['Fmaj7','xx3210','--321-',1,'Fmaj7: das leichte F ohne Barré'],['Cadd9','x32033','-21-34',1,'Cadd9: C mit Glanz'],['Em7','022033','-12-34',1,'E-Moll 7'],['Dsus2','xx0230','---13-',1,'Dsus2'],['Dsus4','xx0233','---134',1,'Dsus4'],['Asus2','x02200','--12--',1,'Asus2'],['Asus4','x02230','--123-',1,'Asus4'],['A7sus4','x02030','--1-3-',1,'A7sus4'],['Cmaj7','x32000','-32---',1,'Cmaj7'],['Hm7','x20202','-1-2-3',1,'H-Moll 7 ohne Barré'],
 ['A7','x02020','--1-2-',2,'A7'],['D7','xx0212','---213',2,'D7'],['E7','020100','-2-1--',2,'E7'],['G7','320001','32---1',2,'G7'],['H7','x21202','-213-4',2,'H7'],['Am7','x02010','--2-1-',2,'A-Moll 7'],
 ['F','xx3211','--3211',3,'Stufe 1: kleiner Barré über zwei Saiten'],['Hm','x24432','-13421',3,'Stufe 2: Barré über fünf Saiten ab dem 2. Bund'],['Fism','244222','134111',3,'Stufe 3: voller Barré im 2. Bund'],['F6','133211','134211',3,'Stufe 4: F mit vollem Barré im 1. Bund']];
const ACHM={};ACH.forEach(([n,f,fi,g,d])=>{ACHM[n]={n,f,fi,g,d,nt:[...f].map((v,s)=>v==='x'?null:[s,+v]).filter(Boolean)}});
ACHM['F6'].label='F (Barré)';
const chLabel=n=>(ACHM[n]&&ACHM[n].label)||n;
const ACG=['Grundgriffe','Leichte Varianten','Septakkorde','Barré in vier Stufen'];
const achSvg=n=>{const c=ACHM[n];return c?chordSvg(chLabel(n),[c.f,c.fi,c.d]):`<div class="chn">${esc(n)}</div>`};
/* gängige Schreibweisen auf die deutschen Namen der Bibliothek abbilden */
function chNorm(x){x=String(x).trim().replace(/♯/g,'#').replace(/♭/g,'b');if(ACHM[x])return x;let m=/^([A-Ha-h])([#b]?)(.*)$/.exec(x);if(!m)return x;let [,r,acc,q]=m;r=r.toUpperCase();if(r==='B'&&!acc)r='H';
 if(acc==='#')r+=r==='E'||r==='H'?'':'is';if(acc==='b')r=({H:'B',E:'Es',A:'As',D:'Des',G:'Ges'}[r]||r+'es');q=q.replace(/^min/,'m').replace(/^M7/,'maj7');if(q==='F'&&r==='F')q='';const y=r+q;return ACHM[y]?y:y}
const PCN={C:0,D:2,E:4,F:5,G:7,A:9,H:11,B:10};
function chRoot(n){const m=/^([A-H])(is|es|s)?/.exec(n);if(!m)return 0;let p=PCN[m[1]];if(m[2]==='is')p++;else if(m[2])p--;return (p+12)%12}
const chMinor=n=>/^[A-H](is|es|s)?m(?!aj)/.test(n);
function strumCh(n,when=0,vol=.42,up){const c=ACHM[n];if(!c)return;const nt=up?[...c.nt].reverse():c.nt;nt.forEach((x,j)=>playF(NF(x),when+j*.026,vol))}
const known=n=>!!(st.aknown||{})[n];

/* ---------- Songbuch: nur Titel und Akkorde, keine Liedtexte. Takte durch Leerzeichen, zwei Akkorde in einem Takt mit Bindestrich.
   bpm = Tempo der Aufnahme, gr = typischer Groove der Begleitung, cap = Kapodaster (die App klingt dann in der Tonart der Aufnahme).
   Melodien (mel) nur bei gemeinfreien Liedern: Ton:Dauer in Schlägen, r = Pause. ---------- */
const PS=[
 {id:'flowers',yt:'G7KNmW9a75Y',eg:'clean',t:'Flowers',by:'Miley Cyrus',g:'Pop aktuell',bpm:118,gr:'disco',pat:'folk',p:[['Strophe','Am Dm G C Am Dm G C',1],['Vor dem Refrain','Am Dm E E7',2],['Refrain','Am Dm G C',3],['Refrain','F E Am Am',1]]},
 {id:'asitwas',yt:'H5v3kku4y6Q',eg:'clean',t:'As It Was',by:'Harry Styles',g:'Pop aktuell',cap:2,bpm:174,gr:'drive',pat:'eighth',p:[['Intro','Am D G G',2],['Refrain','C Am D G',4]]},
 {id:'birds',yt:'V9PVRfjEBTI',t:'Birds of a Feather',by:'Billie Eilish',g:'Pop aktuell',cap:2,bpm:105,gr:'softpop',pat:'folk',p:[['Strophe','Cmaj7 Am Dm A7sus4',2],['Vor dem Refrain','C Am Dm G',1],['Refrain','C Am Dm G',2]]},
 {id:'loved',yt:'zABLecsR5UE',t:'Someone You Loved',by:'Lewis Capaldi',g:'Pop aktuell',cap:1,bpm:110,gr:'piano',pat:'quarter',p:[['Strophe','C G Am F',2],['Refrain','C G Am F',2]]},
 {id:'shape',yt:'JGwWNGJdvx8',t:'Shape of You',by:'Ed Sheeran',g:'Pop aktuell',cap:4,bpm:96,gr:'tropical',pat:'off',p:[['Durchgehend','Am Dm Fmaj7 G',4]]},
 {id:'perfect',yt:'2Vv-BfVoq4g',t:'Perfect',by:'Ed Sheeran',g:'Pop aktuell',cap:1,bpm:63,tri:1,gr:'arp68',pat:'quarter',p:[['Strophe','G Em C D',2],['Refrain','Em C G D',2]]},
 {id:'stars',yt:'hT_nvWreIhg',t:'Counting Stars',by:'OneRepublic',g:'Pop aktuell',cap:4,bpm:122,gr:'dance',pat:'folk',p:[['Durchgehend','Am C G Fmaj7',4]]},
 {id:'riptide',yt:'uJ_1HMAGb4k',t:'Riptide',by:'Vance Joy',g:'Pop aktuell',cap:1,bpm:102,gr:'folkdrive',pat:'folk',p:[['Strophe','Am G C C',4]]},
 {id:'yours',yt:'EkHTsc9PU2A',t:"I'm Yours",by:'Jason Mraz',g:'Pop aktuell',cap:4,bpm:151,gr:'island',pat:'off',p:[['Durchgehend','G D Em C',4]]},
 {id:'soul',yt:'kVpv8-5XWOI',t:'Hey, Soul Sister',by:'Train',g:'Pop aktuell',cap:4,bpm:97,gr:'uke',pat:'folk',p:[['Strophe','C G Am F',4]]},
 {id:'viva',yt:'dvgZkm1xWPE',t:'Viva la Vida',by:'Coldplay',g:'Pop aktuell',cap:1,bpm:138,gr:'anthem',pat:'quarter',p:[['Strophe','C D G Em',4]]},
 {id:'staywm',yt:'pB-5XG-DbAA',t:'Stay With Me',by:'Sam Smith',g:'Pop aktuell',bpm:84,gr:'gospel',pat:'quarter',p:[['Refrain','Am Fmaj7 C C',4]]},
 {id:'aufuns',yt:'k9EYjn5f_nE',eg:'clean',t:'Auf uns',by:'Andreas Bourani',g:'Deutsch',bpm:120,gr:'poprock',pat:'eighth',p:[['Strophe','D-Asus4 Hm7-Asus4',4],['Refrain','G Asus4-D D-G Asus4-D',2]]},
 {id:'liebling',yt:'3ryohiCVq3M',t:'Lieblingsmensch',by:'Namika',g:'Deutsch',bpm:92,gr:'softpop',pat:'folk',p:[['Strophe','Am F G Em',4]]},
 {id:'allein',t:'Allein Allein',by:'Polarkreis 18',g:'Deutsch',cap:3,bpm:120,gr:'dance',pat:'eighth',p:[['Refrain','Am C Em D',4]]},
 {id:'heaven',yt:'rm9coqlk8fY',t:"Knockin' on Heaven's Door",by:'Bob Dylan',g:'Klassiker',bpm:69,gr:'heaven',pat:'folk',p:[['Intro','G D Am7 Am7 G D C C',1],['Strophe','G D Am7 Am7 G D C C',2],['Refrain','G D Am7 Am7 G D C C',2]]},
 {id:'letitbe',yt:'QDYfEBY9NM4',t:'Let It Be',by:'The Beatles',g:'Klassiker',bpm:72,gr:'piano',pat:'quarter',p:[['Strophe','C G Am F C G F-C C',2],['Refrain','Am G F C C G F-C C',1]]},
 {id:'wonder',yt:'6hzrDeceEKc',t:'Wonderwall',by:'Oasis',g:'Klassiker',cap:2,bpm:87,gr:'wonder',pat:'eighth',p:[['Strophe','Em7 G Dsus4 A7sus4',4],['Refrain','Cadd9 Em7 G Em7',2]]},
 {id:'roads',yt:'1vrEljMfXYo',t:'Take Me Home, Country Roads',by:'John Denver',g:'Klassiker',cap:2,bpm:82,gr:'country',pat:'folk',p:[['Strophe','G Em D C G',2],['Refrain','G D Em C G D C G',1]]},
 {id:'standby',yt:'z5i9vT8wGY8',eg:'clean',t:'Stand By Me',by:'Ben E. King',g:'Klassiker',cap:2,bpm:118,gr:'motown',pat:'rock',p:[['Durchgehend','G G Em Em C D G G',2]]},
 {id:'zombie',yt:'6Ejga4kJUts',eg:'drive',t:'Zombie',by:'The Cranberries',g:'Klassiker',bpm:84,gr:'rock',pat:'rock',p:[['Durchgehend','Em C G D',4]]},
 {id:'halle',yt:'ttEMYvpoR-k',t:'Hallelujah',by:'Leonard Cohen',g:'Klassiker',bpm:56,tri:1,gr:'arp68',pat:'quarter',p:[['Strophe','C-Am C-Am F-G C-G',2],['Refrain','F Am F C-G C',1]]},
 {id:'imagine',yt:'YkgkThdzX-8',t:'Imagine',by:'John Lennon',g:'Klassiker',bpm:76,gr:'piano',pat:'quarter',p:[['Strophe','C Cmaj7 F F',4]]},
 {id:'wish',yt:'K6qj09OHvjw',t:'Wish You Were Here',by:'Pink Floyd',g:'Klassiker',bpm:60,gr:'pick',pat:'folk',p:[['Strophe','C D Am G D C Am G',2]]},
 {id:'jetplane',yt:'SneCkM0bJq0',t:'Leaving on a Jet Plane',by:'John Denver',g:'Klassiker',bpm:96,gr:'folk',pat:'folk',p:[['Strophe','G C G C G C D D',2]]},
 {id:'alabama',yt:'-35W_FWCT9Q',eg:'clean',t:'Sweet Home Alabama',by:'Lynyrd Skynyrd',g:'Klassiker',bpm:98,gr:'rock',pat:'rock',p:[['Durchgehend','D-C G D-C G',4]]},
 {id:'sunshine',yt:'YuKfiH0Scao',t:"Ain't No Sunshine",by:'Bill Withers',g:'Klassiker',bpm:79,gr:'soul',pat:'quarter',p:[['Strophe','Am Em-G Am Am',4]]},
 {id:'browneyed',yt:'UfmkgQRmmeE',eg:'clean',t:'Brown Eyed Girl',by:'Van Morrison',g:'Klassiker',bpm:150,gr:'twobeat',pat:'folk',p:[['Durchgehend','G C G D',4]]},
 {id:'badmoon',yt:'qrP5IClb6b8',eg:'clean',t:'Bad Moon Rising',by:'Creedence Clearwater Revival',g:'Klassiker',bpm:180,gr:'twobeat',pat:'rock',p:[['Durchgehend','D A-G D D',4]]},
 {id:'weller',yt:'qP-7GNoDJ5c',t:'Wellerman',by:'Seemannslied, Neuseeland',g:'Volkslied',bpm:100,gr:'shanty',pat:'quarter',p:[['Strophe','Am Am Dm Am Am Am E Am',2]]},
 {id:'jingle',t:'Jingle Bells',by:'James Lord Pierpont, 1857',g:'Volkslied',bpm:120,gr:'jingle',pat:'folk',p:[['Refrain','C C C C F C D7 G',1],['Refrain','C C C C F C G7 C',1]],
  mel:'E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4 | F4:1 F4:1 F4:1.5 F4:.5 | F4:1 E4:1 E4:1 E4:.5 E4:.5 | E4:1 D4:1 D4:1 E4:1 | D4:2 G4:2 | E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4 | F4:1 F4:1 F4:1.5 F4:.5 | F4:1 E4:1 E4:1 E4:.5 E4:.5 | G4:1 G4:1 F4:1 D4:1 | C4:4'},
 {id:'stille',t:'Stille Nacht',by:'Franz Xaver Gruber, 1818',g:'Volkslied',bpm:150,ts:6,gr:'six',pat:'six',p:[['Strophe','C C G C F C F C G C C-G C',1]],
  mel:'G4:1.5 A4:.5 G4:1 E4:3 | G4:1.5 A4:.5 G4:1 E4:3 | D5:2 D5:1 B4:3 | C5:2 C5:1 G4:3 | A4:2 A4:1 C5:1.5 B4:.5 A4:1 | G4:1.5 A4:.5 G4:1 E4:3 | A4:2 A4:1 C5:1.5 B4:.5 A4:1 | G4:1.5 A4:.5 G4:1 E4:3 | D5:2 D5:1 F5:1.5 D5:.5 B4:1 | C5:3 E5:3 | C5:1.5 G4:.5 E4:1 G4:1.5 F4:.5 D4:1 | C4:6'},
 {id:'susanna',t:'Oh! Susanna',by:'Stephen Foster, 1848',g:'Volkslied',bpm:116,gr:'march',pat:'folk',p:[['Strophe','C C C C G C C G C',1],['Refrain','F F C G C C G C',1]],
  mel:'r:3 C4:.5 D4:.5 | E4:1 G4:1 G4:1.5 A4:.5 | G4:1 E4:1 C4:1.5 D4:.5 | E4:1 E4:1 D4:1 C4:1 | D4:3 C4:.5 D4:.5 | E4:1 G4:1 G4:1.5 A4:.5 | G4:1 E4:1 C4:1.5 D4:.5 | E4:1 E4:1 D4:1 D4:1 | C4:4 | F4:2 F4:2 | A4:1 A4:2 A4:1 | G4:1 G4:1 E4:1 C4:1 | D4:3 C4:.5 D4:.5 | E4:1 G4:1 G4:1.5 A4:.5 | G4:1 E4:1 C4:1.5 D4:.5 | E4:1 E4:1 D4:1 D4:1 | C4:4'},
 {id:'sailor',t:'What Shall We Do with the Drunken Sailor',by:'Seemannslied',g:'Volkslied',bpm:112,gr:'shanty',pat:'quarter',p:[['Strophe','Dm Dm C C Dm Dm C-Am Dm',1],['Refrain','Dm Dm C C Dm Dm C-Am Dm',1]],
  mel:'A4:1 A4:.5 A4:.5 A4:1 A4:.5 A4:.5 | A4:1 D4:1 F4:1 A4:1 | G4:1 G4:.5 G4:.5 G4:1 G4:.5 G4:.5 | G4:1 C4:1 E4:1 G4:1 | A4:1 A4:.5 A4:.5 A4:1 A4:.5 A4:.5 | A4:1 B4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 D4:2 | A4:2 A4:2 | A4:1 D4:1 F4:1 A4:1 | G4:2 G4:2 | G4:1 C4:1 E4:1 G4:1 | A4:2 A4:2 | A4:1 B4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 D4:2'}];
const PSG=['Alle','Pop aktuell','Deutsch','Klassiker','Volkslied','Eigene','Mit meinen Griffen'];
const myPS=()=>st.myChords=st.myChords||[];
const psById=id=>PS.find(x=>x.id===id)||myPS().find(x=>x.id===id);
function songBars(x){const out=[];(x.p||[]).forEach(([nm,bars,rep=1])=>{const b=String(bars).trim().split(/\s+/).filter(Boolean);for(let r=0;r<rep;r++)b.forEach((c,j)=>out.push({c:c.split('-').map(chNorm),part:j===0?nm+(rep>1?` ${r+1}/${rep}`:''):''}))});return out.slice(0,64)}
const songChords=x=>[...new Set(songBars(x).flatMap(b=>b.c))];
const apl=id=>{st.apl=st.apl||{};return st.apl[id]=st.apl[id]||{best:0,plays:0}};

/* ---------- Anschlagmuster: ein Zeichen pro Achtel (D = ab, U = auf, - = Pause) ---------- */
const PAT={
 quarter:{t:'Viertel',s:'D-D-D-D-',x:'Ein Abschlag auf jeden Schlag. Damit beginnt jedes Lied.'},
 eighth:{t:'Achtel',s:'DUDUDUDU',x:'Ab auf dem Schlag, auf dazwischen. Die Hand pendelt gleichmäßig wie ein Metronom.'},
 folk:{t:'Pop und Folk',s:'D-DU-UDU',x:'Das häufigste Muster der Popmusik. Auf der Drei pendelt die Hand ohne Anschlag nach unten weiter.'},
 rock:{t:'Rock',s:'D-DUD-DU',x:'Betont Eins und Drei. Kräftig, aber locker aus dem Handgelenk.'},
 off:{t:'Offbeat',s:'-U-U-U-U',x:'Nur zwischen den Schlägen, kurz und abgedämpft. Typisch für Reggae, Ska und viele Popsongs.'},
 waltz:{t:'Walzer (3/4)',s:'D-D-D-',ts:3,x:'Drei Schläge pro Takt, die Eins etwas stärker.'},
 six:{t:'Ballade (6/8)',s:'D--DUD',ts:6,x:'Sechs Achtel pro Takt in zwei Gruppen: eins zwei drei, vier fünf sechs. Das Tempo zählt hier die Achtel.'}};
const patTs=k=>PAT[k].ts||4;
const patSlot=(k,B)=>PAT[k].ts===6?B:B/2;
const patCount=k=>PAT[k].ts===6?['1','2','3','4','5','6']:PAT[k].ts===3?['1','+','2','+','3','+']:['1','+','2','+','3','+','4','+'];
const arr=c=>c==='D'?'↓':c==='U'?'↑':'·';

/* ---------- Mitspiel-Band: eigene Lautstärke-Leitung, damit sie sich sofort stoppen lässt ---------- */
function bandOff(g){if(!g)return;try{g.gain.setTargetAtTime(0,A().currentTime,.04)}catch(e){}setTimeout(()=>{try{g.disconnect()}catch(e){}try{g.gt&&g.gt.disconnect()}catch(e){}g.ring=null},400)}
function bDrum(g,kind,t,v=1){const a=A(),o2=a.createGain();o2.connect(g);
 if(kind==='k'){const o=a.createOscillator();o.frequency.setValueAtTime(115,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);o2.gain.setValueAtTime(.5*v,t);o2.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(o2);o.start(t);o.stop(t+.32);return}
 if(kind==='c'){const o=a.createOscillator();o.type='sine';o.frequency.value=v>1?1500:1100;o2.gain.setValueAtTime(.22,t);o2.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(o2);o.start(t);o.stop(t+.06);return}
 const src=a.createBufferSource(),f=a.createBiquadFilter();src.buffer=noise();f.type=kind==='sn'?'bandpass':'highpass';f.frequency.value=kind==='sn'?1800:7200;src.connect(f).connect(o2);
 const d=kind==='sn'?.15:.045;o2.gain.setValueAtTime((kind==='sn'?.2:.075)*v,t);o2.gain.exponentialRampToValueAtTime(.001,t+d);src.start(t);src.stop(t+d+.02)}
function bBass(g,m,t,d,v=.5){const a=A(),src=a.createBufferSource(),gg=a.createGain();src.buffer=ksBuf(Math.round(440*2**((m-69)/12)*100)/100);gg.gain.setValueAtTime(v,t);gg.gain.setTargetAtTime(0,t+d*.92,.05);src.connect(gg).connect(g);src.start(t);src.stop(t+d+.3)}
function bStrum(g,n,t,v=.24,up){const c=ACHM[n];if(!c)return;const a=A(),nt=up?[...c.nt].reverse():c.nt;nt.forEach((x,j)=>{const src=a.createBufferSource(),gg=a.createGain();src.buffer=ksBuf(Math.round(NF(x)*100)/100);gg.gain.value=v*(up?.75:1);src.connect(gg).connect(g);const tt=t+j*(up?.018:.024);src.start(tt);src.stop(tt+2.2)})}
const STY={song:'Original',pop:'Pop',folk:'Folk',blues:'Blues',click:'Nur Klick',none:'Ohne'};
/* Band für einen Akkord-Abschnitt: Schläge b0 bis b0+n im Takt (ts Schläge pro Takt) */
function bandSeg(g,style,ch,t,b0,n,B,ts,mic){const r=chRoot(ch),bm=40+((r-4+12)%12),third=chMinor(ch)?3:4;
 for(let k=0;k<n;k++){const bi=b0+k,tt=t+k*B,six=ts===6,str=bi%(six?3:ts===3?3:2)===0;
  if(style==='click'){bDrum(g,'c',tt,bi===0?2:1);continue}if(style==='none')continue;
  if(six){if(bi===0)bDrum(g,'k',tt);if(bi===3)bDrum(g,'sn',tt,.5);bDrum(g,'h',tt,.8);if(!mic&&(bi===0||bi===3))bBass(g,bm+(bi===3?7:0),tt,B*2.8);continue}
  if(ts===3){if(bi===0)bDrum(g,'k',tt);else bDrum(g,'sn',tt,.35);bDrum(g,'h',tt,.7);if(!mic&&bi===0)bBass(g,bm,tt,B*2.8);continue}
  if(style==='pop'){if(bi%2===0)bDrum(g,'k',tt);else bDrum(g,'sn',tt);bDrum(g,'h',tt);bDrum(g,'h',tt+B/2,.6);if(!mic){if(bi%2===0)bBass(g,bm,tt,B*.9);if(bi===3)bBass(g,bm+7,tt,B*.9,.4)}}
  else if(style==='folk'){if(bi%2===0)bDrum(g,'k',tt,.7);else bDrum(g,'sn',tt,.45);bDrum(g,'h',tt,.6);if(!mic&&bi%2===0)bBass(g,bm+(bi===2?7:0),tt,B*1.8,.45)}
  else if(style==='blues'){const sw=B*2/3;if(bi%2===0)bDrum(g,'k',tt);else bDrum(g,'sn',tt,.8);bDrum(g,'h',tt);bDrum(g,'h',tt+sw,.55);if(!mic)bBass(g,bm+[0,third+(third===3?1:0),7,9][bi%4],tt,B*.9,.45)}
  void str}}

/* ===== Version 36: Klang der Mitspiel-Band. Liedtypische Grooves, Klavier, Bass, Schlagzeug, Raumhall.
   Ein Groove: Schritte pro Schlag (res) und je Instrument ein Muster (X = betont, x = leise, - = Pause).
   k Bassdrum, s Snare, c Klatschen, h Hi-Hat, o offene Hi-Hat, x Shaker, b Bass (R Grundton, 5 Quinte, O Oktave),
   g Gitarre (D ab, U auf, m abgedämpft, A Zupfen), p Klavier (K kurz, P gehalten) ===== */
const GRV={
 disco:{res:4,k:'X---X---X---X---',c:'----X-------X---',o:'--x---x---x---x-',h:'x-x-x-x-x-x-x-x-',b:'R--R--O-R--R--O-',g:'m-D-m-DUm-D-m-DU',p:'P---------------'},
 drive:{res:2,k:'X---X-x-',s:'--X---X-',h:'xxxxxxxx',b:'RRRRRRRR',g:'D-DUD-DU',p:'P-------'},
 softpop:{res:4,k:'X-------X-x-----',s:'----x-------x---',x:'x-x-x-x-x-x-x-x-',b:'R-------5-------',g:'A-A-A-A-A-A-A-A-',p:'P---------------'},
 piano:{res:2,k:'X-------',c:'----x---',b:'R-------',p:'K-K-K-K-'},
 tropical:{res:4,k:'X---X---X---X---',c:'----X-------X---',h:'--x---x---x---x-',b:'R--R--R-R--R--R-',g:'m--m--m-m--m--m-',p:'P---------------'},
 arp68:{res:3,k:'X-----x-----',s:'------x-----',b:'R-----5-----',g:'AAAAAAAAAAAA',p:'P-----------'},
 dance:{res:4,k:'X---X---X---X---',c:'----X-------X---',o:'--x---x---x---x-',b:'R-R-R-R-R-R-R-R-',g:'D-DUD-DUD-DUD-DU',p:'P---------------'},
 folkdrive:{res:4,k:'X-----X-X-------',s:'----X-------X---',x:'x-x-x-x-x-x-x-x-',b:'R-----R-5-------',g:'D---D-U---U-D-U-'},
 island:{res:2,k:'X---X---',s:'----X---',h:'-x-x-x-x',b:'R--R5---',g:'D-mU-UmU'},
 uke:{res:4,k:'X-------X-------',s:'----X-------X---',x:'x-x-x-x-x-x-x-x-',b:'R-------5-------',g:'D---D-U---U-D-U-'},
 anthem:{res:2,k:'X---X---',s:'--X---X-',b:'R-R-R-R-',g:'D-D-D-D-',p:'K-K-K-K-'},
 gospel:{res:2,k:'X---X---',c:'--X---X-',b:'R-------',p:'K-K-K-K-'},
 poprock:{res:4,k:'X-----X-X-------',s:'----X-------X---',h:'x-x-x-x-x-x-x-x-',b:'R-R-R-R-R-R-R-R-',g:'D-D-D-DUD-D-D-DU',p:'P---------------'},
 folk:{res:2,k:'X---X---',s:'--x---x-',b:'R---5---',g:'D-DU-UDU'},
 /* Knockin': langsamer Folk-Rock, Akustikgitarre, Orgel, Tamburin auf 2 und 4 */
 heaven:{res:4,k:'X-------X--x----',s:'----X-------X---',t:'----X-------X---',h:'--x---x---x---x-',b:'R-------R---5---',g:'D---D-DU--UDD-DU',p:'O---------------'},
 wonder:{res:4,k:'X-----X-X-------',s:'----X-------X---',h:'x-x-x-x-x-x-x-x-',b:'R-------R-------',g:'D-DUD-DU-UDUD-DU'},
 country:{res:2,k:'X---X---',s:'--X---X-',b:'R-5-R-5-',g:'-D-D-D-D'},
 motown:{res:2,k:'X---X---',s:'--X---X-',x:'xxxxxxxx',b:'R-RR5-O-',g:'--m---m-',p:'P-------'},
 rock:{res:4,k:'X-----X-X-----x-',s:'----X-------X---',h:'x-x-x-x-x-x-x-x-',b:'R-R-R-R-R-R-R-R-',g:'D-D-D-D-D-D-D-D-'},
 soul:{res:4,k:'X-------X-x-----',s:'----X-------X---',h:'x-x-x-x-x-x-x-x-',b:'R-----R-5-------',g:'A---A---A---A---',p:'P---------------'},
 twobeat:{res:2,k:'X---X---',s:'--X---X-',b:'R-5-R-5-',g:'D-DUD-DU'},
 pick:{res:2,b:'R-------',g:'AAAAAAAA'},
 shanty:{res:2,k:'X---X---',s:'--X---X-',b:'R---5---',g:'D-D-D-D-'},
 march:{res:2,k:'X---X---',s:'--X---X-',b:'R-5-R-5-',g:'-D-D-D-D'},
 jingle:{res:2,k:'X---X---',s:'--X---X-',x:'XxXxXxXx',b:'R-5-R-5-',g:'D-DUD-DU'},
 waltz:{res:2,k:'X-----',s:'--x-x-',b:'R-----',g:'D-D-D-'},
 six:{res:1,k:'X-----',s:'---x--',b:'R--5--',g:'AAAAAA',p:'P-----'}};
const grvOf=x=>x.gr&&GRV[x.gr]?x.gr:(x.ts===3?'waltz':x.ts===6?'six':x.tri?'arp68':({folk:'folk',rock:'rock',off:'island',eighth:'poprock',quarter:'piano'})[x.pat]||'folk');
/* Töne eines Akkords als Halbtöne über dem Grundton */
function chTones(n){const q=n.replace(/^[A-H](is|es|s)?/,'');let t=[0,chMinor(n)?3:4,7];
 if(/sus4/.test(q))t[1]=5;else if(/sus2/.test(q))t[1]=2;if(/dim/.test(q))t=[0,3,6];
 if(/maj7/.test(q))t.push(11);else if(/7/.test(q))t.push(10);if(/add9|(^|[^d])9/.test(q))t.push(14);if(/6/.test(q)&&!/maj/.test(q))t.push(9);return t}
const mHz=m=>440*2**((m-69)/12);
/* Hall: einmal erzeugte Raumantwort */
let irB=null;function irBuf(){if(irB)return irB;const a=A(),sr=a.sampleRate,n=Math.floor(sr*1.8),b=a.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)*(i<sr*.012?i/(sr*.012):1)}return irB=b}
function bandOut(){const a=A(),g=a.createGain();g.gain.value=.36;let out=a.destination;
 try{const cp=a.createDynamicsCompressor();cp.threshold.value=-16;cp.knee.value=10;cp.ratio.value=3.5;cp.attack.value=.006;cp.release.value=.22;const mg=a.createGain();mg.gain.value=.72;const lim=a.createDynamicsCompressor();lim.threshold.value=-4;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;lim.release.value=.08;const sc=a.createWaveShaper(),cv2=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/1023*2-1;cv2[i]=Math.tanh(1.6*x)/Math.tanh(1.6)*.97}sc.curve=cv2;const pre=a.createGain();pre.gain.value=.85;cp.connect(mg).connect(lim).connect(pre).connect(sc).connect(a.destination);out=cp;
  const cv=a.createConvolver();cv.buffer=irBuf();const rs=a.createGain();rs.gain.value=.2;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;g.connect(rs).connect(lp).connect(cv).connect(cp)}catch(e){}
 g.connect(out);return g}
/* Gitarrenklang: Akustik, E-Gitarre clean oder verzerrt. Eigene Leitung je Band, damit alle Saiten durch denselben Verstärker gehen */
const GTONE={ac:'Akustik',clean:'E-Gitarre clean',drive:'E-Gitarre verzerrt'};
let dsC=null;const driveCurve=()=>{if(dsC)return dsC;const n=2048,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.tanh(x*7)/Math.tanh(7)}return dsC=c};
function setGtone(g,mode){const a=A();try{if(g.gt)g.gt.disconnect()}catch(e){}const i=a.createGain();g.gt=i;g.gmode=mode;
 const bq=(type,f,gn,q)=>{const b=a.createBiquadFilter();b.type=type;b.frequency.value=f;if(gn!=null)b.gain.value=gn;if(q)b.Q.value=q;return b};
 if(mode==='drive'){const pre=a.createGain();pre.gain.value=5;const hp=bq('highpass',120),ws=a.createWaveShaper();ws.curve=driveCurve();ws.oversample='4x';const mid=bq('peaking',1100,4,.8),cab=bq('lowpass',3600,null,.9),cab2=bq('lowpass',5200),out=a.createGain();out.gain.value=.065;i.connect(hp).connect(pre).connect(ws).connect(mid).connect(cab).connect(cab2).connect(out).connect(g)}
 else if(mode==='clean'){const lo=bq('lowshelf',200,-5),mid=bq('peaking',2200,3,1),lp=bq('lowpass',5000),out=a.createGain();out.gain.value=1.1;const dl=a.createDelay(),dg=a.createGain();dl.delayTime.value=.018;dg.gain.value=.35;i.connect(lo).connect(mid).connect(lp).connect(out).connect(g);lp.connect(dl).connect(dg).connect(g)}
 else{const hs=bq('highshelf',4200,3),body=bq('peaking',220,2.5,1.2);i.connect(body).connect(hs).connect(g)}}
const pan=(a,node,p)=>{if(!a.createStereoPanner)return node;const s=a.createStereoPanner();s.pan.value=p;node.connect(s);return s};
/* Schlagzeug */
function dKick(g,t,v){const a=A(),o=a.createOscillator(),e=a.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(44,t+.11);e.gain.setValueAtTime(.95*v,t);e.gain.exponentialRampToValueAtTime(.001,t+.38);o.connect(e).connect(g);o.start(t);o.stop(t+.4);
 const n=a.createBufferSource(),f=a.createBiquadFilter(),e2=a.createGain();n.buffer=noise();f.type='highpass';f.frequency.value=1800;e2.gain.setValueAtTime(.12*v,t);e2.gain.exponentialRampToValueAtTime(.001,t+.012);n.connect(f).connect(e2).connect(g);n.start(t);n.stop(t+.02)}
function dNoise(g,t,v,type,fq,d,q=1,p=0){const a=A(),n=a.createBufferSource(),f=a.createBiquadFilter(),e=a.createGain();n.buffer=noise();f.type=type;f.frequency.value=fq;f.Q.value=q;e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f).connect(e);pan(a,e,p).connect(g);n.start(t,Math.random()*.3);n.stop(t+d+.02)}
function dSnare(g,t,v){const a=A(),o=a.createOscillator(),e=a.createGain();o.type='triangle';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(160,t+.05);e.gain.setValueAtTime(.32*v,t);e.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(e).connect(g);o.start(t);o.stop(t+.1);dNoise(g,t,.3*v,'highpass',1400,.17)}
function dClap(g,t,v){[0,.011,.022].forEach((d,i)=>dNoise(g,t+d,(i===2?.34:.22)*v,'bandpass',1250,i===2?.16:.02,1.4))}
function dHat(g,t,v,open){dNoise(g,t,(open?.08:.07)*v,'highpass',open?7000:8200,open?.28:.04,.7,.25)}
function dShaker(g,t,v){dNoise(g,t,.05*v,'bandpass',6400,.07,2,-.25)}
function dTamb(g,t,v){dNoise(g,t,.09*v,'bandpass',7600,.16,3,.3);dNoise(g,t+.012,.05*v,'highpass',9000,.1,1,.3)}
/* Orgel: Zugriegel-Klang aus Grundton, Oktave, Quinte darüber, mit leichtem Leslie-Zittern */
function iOrgan(g,ms,t,d,v=.5){const a=A(),e=a.createGain(),lf=a.createOscillator(),lg=a.createGain();lf.frequency.value=5.8;lg.gain.value=.0025*v;lf.connect(lg).connect(e.gain);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.016*v,t+.06);e.gain.setTargetAtTime(0,t+d,.08);pan(a,e,.2).connect(g);
 ms.forEach(m=>[[1,1],[2,.6],[3,.35],[4,.2]].forEach(([h,l])=>{const o=a.createOscillator(),og=a.createGain();o.frequency.value=mHz(m)*h;og.gain.value=l;o.connect(og).connect(e);o.start(t);o.stop(t+d+.5)}));lf.start(t);lf.stop(t+d+.5)}
/* Bass: zwei Oszillatoren hinter einem Tiefpass, klingt auch auf Handylautsprechern */
function iBass(g,m,t,d,v=.5){const a=A(),e=a.createGain(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(380,t+Math.min(d,.4));f.Q.value=2;
 const o1=a.createOscillator(),o2=a.createOscillator(),m2=a.createGain();o1.type='sawtooth';o2.type='sine';o1.frequency.value=mHz(m);o2.frequency.value=mHz(m-12);m2.gain.value=.9;o1.connect(f);o2.connect(m2).connect(f);
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.15*v,t+.008);e.gain.setTargetAtTime(.1*v,t+.05,.15);e.gain.setTargetAtTime(0,t+d*.9,.04);f.connect(e).connect(g);[o1,o2].forEach(o=>{o.start(t);o.stop(t+d+.3)})}
/* Klavier (weiches E-Piano) */
function iKeys(g,ms,t,d,v=.5,pad){const a=A(),e=a.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.16*v,t+(pad?.18:.006));if(pad)e.gain.setTargetAtTime(.08*v,t+.2,.4);else e.gain.setTargetAtTime(.04*v,t+.02,.5);e.gain.setTargetAtTime(0,t+d,pad?.25:.09);
 const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=pad?1600:3200;f.connect(e);pan(a,e,-.12).connect(g);
 ms.forEach((m,i)=>{const o=a.createOscillator(),o2=a.createOscillator(),og=a.createGain();o.type=pad?'sawtooth':'sine';o2.type='sine';o.frequency.value=mHz(m)*(pad?1.003:1);o2.frequency.value=mHz(m)*(pad?.997:2);og.gain.value=pad?.35:1;
  const g2=a.createGain();g2.gain.value=pad?.35:.18;o.connect(og).connect(f);o2.connect(g2).connect(f);[o,o2].forEach(x=>{x.start(t+i*.004);x.stop(t+d+1.2)})})}
/* Gitarre: gezupfte Saiten (Karplus-Strong), leicht im Stereobild verteilt */
function gNote(g,f,t,v,dur,p){const a=A(),src=a.createBufferSource(),e=a.createGain();src.buffer=ksBuf(Math.round(f*100)/100);e.gain.setValueAtTime(v,t);if(dur){e.gain.setTargetAtTime(0,t+dur,.03)}src.connect(e);pan(a,e,p).connect(g.gt||g);src.start(t);src.stop(t+(dur?dur+.25:2.4));return e}
function gStrum(g,n,t,v,kind,tr,B){const c=ACHM[n];let nt=c?c.nt.map(x=>NF(x)):null;if(!nt){const r=chRoot(n);nt=chTones(n).map(s=>mHz(52+((r-4+12)%12)+s))}
 const k=2**(tr/12),up=kind==='U',mute=kind==='m',pw=g.gmode==='drive';
 /* E-Gitarre mit Verzerrung: echter Powerchord (Grundton, Quinte, Oktave). Terzen klingen verzerrt schief. */
 let seq;if(pw){const f0=mHz(40+((chRoot(n)-4+12)%12));seq=[f0,f0*1.4983,f0*2];if(up)seq=seq.slice(1).reverse()}else seq=up?[...nt].reverse().slice(0,4):nt;const sp=pw?(up?.01:.012):up?.012:mute?.008:.018;
 /* neuer Anschlag dämpft die noch klingenden Saiten (wie auf der echten Gitarre), sonst verschwimmt E-Gitarre */
 if(g.gmode&&g.gmode!=='ac'&&g.ring)g.ring.forEach(e=>{try{e.gain.setTargetAtTime(0,t-.004,.012)}catch(_){}});g.ring=[];
 const dur=mute?.07:pw?Math.min(1.8,B*2.2):Math.min(2.2,B*3.5);
 seq.forEach((f,j)=>{const e=gNote(g,f*k,t+j*sp,v*(up?.7:1)*(mute?.9:1),dur,-.35+.7*j/Math.max(1,seq.length-1));if(e)g.ring.push(e)});if(mute)dNoise(g,t,.025*v/.2,'bandpass',2500,.03,1)}
function gArp(g,n,t,v,step,tr,B){const c=ACHM[n];let nt=c?c.nt.map(x=>NF(x)):null;if(!nt){const r=chRoot(n);nt=chTones(n).map(s=>mHz(52+((r-4+12)%12)+s))}
 const ord=[0,2,3,4,5,4,3,2,1,3,4,5],i=Math.min(nt.length-1,ord[step%ord.length]*(nt.length-1)/5|0);gNote(g,nt[i]*2**(tr/12),t,v*(step%ord.length===0?1.1:.85),Math.min(1.6,B*2.5),-.3+.6*i/Math.max(1,nt.length-1))}
/* Melodie: helle, flötenartige Stimme mit sanftem Vibrato */
function iLead(g,m,t,d,v=.5){const a=A(),o=a.createOscillator(),o2=a.createOscillator(),e=a.createGain(),lf=a.createOscillator(),lg=a.createGain();o.type='triangle';o2.type='sine';o.frequency.value=mHz(m);o2.frequency.value=mHz(m)*2;lf.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(mHz(m)*.006,t+.25);lf.connect(lg);lg.connect(o.frequency);
 const g2=a.createGain();g2.gain.value=.12;o2.connect(g2).connect(e);o.connect(e);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.38*v,t+.025);e.gain.setTargetAtTime(.29*v,t+.06,.2);e.gain.setTargetAtTime(0,t+Math.max(.06,d-.04),.035);pan(a,e,.08).connect(g);[o,o2,lf].forEach(x=>{x.start(t);x.stop(t+d+.3)})}
const NOTEN={C:0,D:2,E:4,F:5,G:7,A:9,B:11,H:11};
function melParse(s){const out=[];let pos=0;String(s||'').split(/\s+/).forEach(tk=>{if(!tk||tk==='|')return;const [n,d]=tk.split(':'),du=+d||1;if(n!=='r'){const m=/^([A-H])(#|b)?(\d)$/.exec(n);if(m)out.push({m:12*(+m[3]+1)+NOTEN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0),at:pos,d:du})}pos+=du});return out}
/* Einen Takt im Groove spielen. bar.c = Akkorde des Takts, ts Schläge, B Sekunden pro Schlag */
function grvBar(g,gk,bar,t,B,ts,o){const G=GRV[gk]||GRV.folk,res=G.res,n=Math.round(ts*res),sd=B/res,per=n/bar.c.length,tr=o.tr||0,lv=o.lv||1;
 const at=(pt,i)=>pt&&pt[i%pt.length]!=='-'?pt[i%pt.length]:null,vel=c=>c===c.toUpperCase()?1:.55,chAt=i=>bar.c[Math.min(bar.c.length-1,Math.floor(i/per))];
 for(let i=0;i<n;i++){const tt=t+i*sd,ch=chAt(i);let c;
  if(o.drums!==false){if((c=at(G.k,i)))dKick(g,tt,vel(c)*lv);if((c=at(G.s,i)))dSnare(g,tt,vel(c)*lv);if((c=at(G.c,i)))dClap(g,tt,vel(c)*lv);if((c=at(G.h,i)))dHat(g,tt,vel(c)*lv);if((c=at(G.o,i)))dHat(g,tt,vel(c)*lv,1);if((c=at(G.x,i)))dShaker(g,tt,vel(c)*lv);if((c=at(G.t,i)))dTamb(g,tt,vel(c)*lv);
   if(o.crash&&i===0)dHat(g,tt,1.6,1)}
  if(!o.mic&&(c=at(G.b,i))){let j=i+1;while(j<n&&!at(G.b,j)&&Math.floor(j/per)===Math.floor(i/per))j++;const r=chRoot(ch),bm=40+((r-4+12)%12)+tr,tn=chTones(ch);iBass(g,bm+(c==='5'?7:c==='O'?12:0)+(c==='5'&&tn[2]!==7?tn[2]-7:0),tt,(j-i)*sd,.95*lv)}
  if(o.keys!==false&&(c=at(G.p,i))){let j=i+1;while(j<n&&!at(G.p,j)&&Math.floor(j/per)===Math.floor(i/per))j++;const r=chRoot(ch),base=55+((r-7+12)%12)+tr;const ms=chTones(ch).map(s=>{let m=base+s;while(m>69)m-=12;return m});if(c==='O')iOrgan(g,ms,tt,(j-i)*sd,.9*lv);else iKeys(g,ms,tt,c==='K'?Math.min(sd*res*.9,(j-i)*sd):(j-i)*sd,.9*lv,c==='P')}
  if(o.gtr&&(c=at(G.g,i))){if(c==='A')gArp(g,ch,tt,.34*lv,i,tr,B);else gStrum(g,ch,tt,(c==='U'?.27:.34)*lv*(c==='m'?1.5:1),c,tr,B)}}}

/* ---------- Startseite ---------- */
function greet(){const h=new Date().getHours();return h<11?'Guten Morgen':h<18?'Guten Tag':'Guten Abend'}
/* Plattencover je Lied: zwei Farben aus dem Titel, Initialen in Serifenschrift */
function coverHue(x){let h=0;const k=String(x.id||x.t);for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return [h%360,(h>>9)%360]}
function cover(x,cls=''){const [h1,h2]=coverHue(x),ini=String(x.t||'?').replace(/[^A-Za-zÄÖÜäöü0-9 ]/g,'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
 return `<span class="a-cover ${cls}" style="--h1:${h1};--h2:${(h1+40+h2%80)%360}" aria-hidden="true"><i>${esc(ini)}</i></span>`}
function ytId(u){u=String(u||'').trim();let m=/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/.exec(u);if(m)return m[1];return /^[A-Za-z0-9_-]{11}$/.test(u)?u:null}
let ytP=null;function ytApi(){if(window.YT&&YT.Player)return Promise.resolve();if(ytP)return ytP;ytP=new Promise((res,rej)=>{const pr=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{if(pr)pr();res()};const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';sc.onerror=()=>{ytP=null;rej()};document.head.appendChild(sc);setTimeout(()=>{if(!(window.YT&&YT.Player)){ytP=null;rej()}},12000)});return ytP}
const deDate=()=>new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
/* ---------- Geführter Einstieg für Erwachsene: drei Fragen, dann Übungsplan und drei Liedvorschläge ---------- */
const ALEV=[['neu','Ganz neu','Noch nie oder kaum gespielt'],['etwas','Ein paar Griffe','C, G, D, Em und Am gehen schon'],['länger','Schon länger','Lagerfeuer-Lieder klappen, ich will weiter']];
function aSuggest(taste,lv){const kn=lv==='neu'?[]:lv==='etwas'?['C','G','D','Em','Am']:['C','G','D','Em','Am','E','A','Dm','Fmaj7','Em7','Cadd9'];
 const pool=PS.filter(x=>!taste.length||taste.includes(x.g)),score=x=>{const cs=songChords(x),miss=cs.filter(c=>!kn.includes(c)&&!known(c)).length;return miss*3+cs.length+(x.bpm>130?2:0)+(x.mel?-1:0)};
 return [...pool].sort((a,b)=>score(a)-score(b)).slice(0,3)}
function aonb(step=0,A0){show('ahome','Willkommen');applyLook();const w=aw('ahome');const a=A0||{lv:null,min:st.set.plan||10,taste:[]};
 const head=(n,t,sub)=>`<div class="a-pagehead"><div class="a-kick">Einstieg · Schritt ${n} von 3</div><h1 class="a-disp">${t}</h1><p class="a-sub">${sub}</p></div>`;
 if(step===0)w.innerHTML=head(1,'Wie viel spielst du schon?','Damit der Kurs dort anfängt, wo du stehst.')+`<div class="a-list a-pick">${ALEV.map(([k,t,d])=>`<button class="a-song" data-lv="${k}"><span class="a-tic">${ic(k==='neu'?'course':k==='etwas'?'chord':'star')}</span><span class="a-st"><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>`;
 if(step===1)w.innerHTML=head(2,'Wie viel Zeit hast du meist?','Kurze, regelmäßige Einheiten bringen mehr als seltene lange.')+`<div class="a-list a-pick">${[[5,'5 Minuten','Ein Lied, ein Griff, fertig'],[10,'10 Minuten','Der Klassiker für jeden Tag'],[20,'20 Minuten','Mit Rhythmus und mehr Liedern']].map(([m,t,d])=>`<button class="a-song" data-min="${m}"><span class="a-tic"><b style="font-size:15px">${m}′</b></span><span class="a-st"><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>`;
 if(step===2)w.innerHTML=head(3,'Welche Musik magst du?','Mehrere sind möglich. Daraus schlägt die App deine ersten Lieder vor.')+`<div class="a-card"><div class="a-filt a-wrapf">${['Pop aktuell','Deutsch','Klassiker','Volkslied'].map(g=>`<button data-g="${g}" class="${a.taste.includes(g)?'on':''}">${g}</button>`).join('')}</div><button class="a-btn big1" id="aoNext">Vorschläge zeigen</button></div>`;
 if(step===3){const sg=aSuggest(a.taste,a.lv);w.innerHTML=`<div class="a-pagehead"><div class="a-kick">Fertig eingerichtet</div><h1 class="a-disp">Deine ersten drei Lieder</h1><p class="a-sub">Ausgesucht nach deinem Geschmack und den Griffen, die du ${a.lv==='neu'?'als Erstes lernst':'schon kannst'}. Dein Übungsplan dauert ${a.min} Minuten.</p></div>
  <div class="a-list">${sg.map(x=>`<div class="a-song a-sg">${cover(x,'sm')}<span class="a-st"><b>${esc(x.t)}</b><small>${esc(x.by||'')} · ${songChords(x).map(chLabel).join(', ')}</small></span><button class="a-btn g sm2" data-w="${esc(x.id)}">${st.wish===x.id?'Wunschlied':'Als Wunschlied'}</button></div>`).join('')}</div>
  <button class="a-btn big1" id="aoGo">${ic('play')}Los geht's</button>`;
  w.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{st.wish=b.dataset.w;save();aonb(3,a)});$('aoGo').onclick=()=>{A();if(!st.wish&&sg[0]){st.wish=sg[0].id;save()}ahome()}}
 w.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{a.lv=b.dataset.lv;st.alevel=a.lv;if(a.lv!=='neu'){st.aknown=st.aknown||{};const add=a.lv==='etwas'?['C','G','D','Em','Am']:['C','G','D','Em','Am','E','A','Dm','Fmaj7','Em7','Cadd9'];add.forEach(c=>{if(!st.aknown[c])st.aknown[c]=today()})}save();aonb(1,a)});
 w.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{a.min=+b.dataset.min;st.set.plan=a.min;save();aonb(2,a)});
 w.querySelectorAll('.a-wrapf [data-g]').forEach(b=>b.onclick=()=>{const g=b.dataset.g;a.taste=a.taste.includes(g)?a.taste.filter(z=>z!==g):a.taste.concat(g);b.classList.toggle('on')});
 if($('aoNext'))$('aoNext').onclick=()=>{st.ataste=a.taste;st.aon=1;save();aonb(3,a)};
 setBack(step?()=>aonb(step-1,a):()=>{st.aon=1;save();ahome()})}
function ahome(){if(!st.aon&&!(st.apl&&Object.keys(st.apl).length)&&!DEMO)return aonb();show('ahome',(st.name||'').trim()||'Saitenzoo');applyLook();const n=(st.name||'').trim(),W=weekStat(),w=aw('ahome'),wid=st.wish&&psById(st.wish);
 const PLM=st.set.plan||10,steps=planSteps(PLM);
 const ws=wid?(()=>{const cs=songChords(wid),kn=cs.filter(known).length,p=apl(wid.id);return `<div class="a-card a-wish"><div class="a-wish-h">${cover(wid,'md')}<div><div class="a-k">Dein Wunschlied</div><h2 class="a-serif">${esc(wid.t)}</h2><p class="a-sub">${esc(wid.by||'')}</p></div></div><div class="a-chips">${cs.map(c=>`<span class="${known(c)?'ok':''}">${known(c)?ic('check','s'):''}${esc(chLabel(c))}</span>`).join('')}</div><div class="a-pbar"><i style="width:${Math.round((kn/cs.length*.7+Math.min(1,(p.best||0)/wid.bpm)*.3)*100)}%"></i></div><p class="a-sub">${kn} von ${cs.length} Griffen sicher${p.best?` · Tempo-Rekord ${p.best} BPM, Ziel ${wid.bpm}`:` · Ziel-Tempo ${wid.bpm} BPM`}</p><button class="a-btn" id="ahWish">${ic('play')}Wunschlied üben</button></div>`})()
  :`<div class="a-card a-wish"><div class="a-k">Dein Ziel</div><h2 class="a-serif">Wähle ein Wunschlied</h2><p class="a-sub">Such dir im Songbuch ein Lied aus, das du spielen möchtest. Die App zeigt dir, welche Griffe dafür fehlen, und misst dein Tempo.</p><button class="a-btn" id="ahWish">${ic('book')}Zum Songbuch</button></div>`;
 const T=(id,i,t,s)=>`<button class="a-tile" id="${id}"><span class="a-tic">${ic(i)}</span><span class="a-tt"><b>${t}</b><small>${s}</small></span></button>`;
 const asNext=AL.findIndex((a,i)=>!(st.astars||{})[i]);
 const G=(h,items)=>`<div class="a-sec"><h3 class="a-h3">${h}</h3><div class="a-grid">${items.join('')}</div></div>`;
 w.innerHTML=`<section class="a-hero"><div class="a-hero-top"><div><div class="a-kick">${esc(deDate())}</div><h1 class="a-disp">${greet()}${n?',<br>'+esc(n):''}</h1><p>${W.act>=W.goal?'Wochenziel erreicht. Alles Weitere ist Zugabe.':`Diese Woche ${W.act} von ${W.goal} Übungstagen. ${W.min} Minuten gespielt.`}</p></div>
  <button class="a-hring" id="ahWeek" aria-label="Wochenziel ansehen">${ring(W.act,W.goal,`${W.act}/${W.goal}`,'Tage')}<span class="a-wd">${W.ds.map((d,i)=>`<i class="${W.sec[i]>=120?'on':''}${d===today()?' td':''}" title="${aMin(W.sec[i])}">${'MDMDFSS'[i]}</i>`).join('')}</span></button></div>
  <div class="a-hero-plan"><div class="a-hero-ph"><span class="a-kick">Übungsplan für heute</span><div class="a-seg a-seg-d" role="group" aria-label="Übungsdauer">${[5,10,20].map(m=>`<button data-m="${m}" class="${m===PLM?'on':''}">${m} Min.</button>`).join('')}</div></div>
  <ol class="a-steps a-steps-d">${steps.map((s,i)=>`<li><span>${i+1}</span><b>${s.t}<small>${esc(s.d)}</small></b><em>${s.m}′</em></li>`).join('')}</ol>
  <button class="a-btn a-btn-w big1" id="ahPlan">${ic('play')}Übung starten<small class="a-bmin">${PLM} Min.</small></button></div></section>
 ${st.tipsSeen?'':`<div class="a-card a-note"><div>${ic('tips')}</div><div><b>Neu an der Gitarre?</b><p class="a-sub">Fingerkuppen tun am Anfang weh, und das ist normal. Fünf kurze Tipps zu Haltung, Druck und Durststrecken.</p><div class="a-row"><button class="a-btn g sm2" id="ahTips">Tipps lesen</button><button class="a-btn g sm2" id="ahTipsX">Ausblenden</button></div></div></div>`}
 ${ws}
 ${G('Lernen',[T('ahCourse','course','Kurs',asNext>=0?`Lektion ${asNext+1}: ${AL[asNext].t}`:'Grundkurs fertig · Fingerpicking'),T('ahBook','book','Songbuch',`${PS.length} Lieder zum Mitspielen`),T('ahChords','chord','Griffe',`${Object.keys(st.aknown||{}).length} von ${ACH.length} sicher`),T('ahRhy','rhy','Rhythmus','Anschlagmuster üben')])}
 ${G('Trainieren',[T('ahCpm','cpm','Wechsel-Test','Akkordwechsel pro Minute'),T('ahEar','ear','Gehörtraining','Saiten am Klang erkennen'),T('ahTheo','theo','Theorie','In 2-Minuten-Häppchen'),T('ahTune','tune','Stimmen','Stimmgerät')])}
 ${G('Dranbleiben',[T('ahProg','prog','Fortschritt','Meilensteine, Aufnahmen'),T('ahFam','fam','Familien-Jam','Mit dem Kind zusammen')])}
 <div class="a-foot"><button class="a-btn g sm2" id="ahSet">${ic('gear')}Einstellungen</button><button class="a-btn g sm2" id="ahOn">Einstieg wiederholen</button><button class="a-btn g sm2" id="ahQuit">Beenden</button><button class="offc" type="button"></button><span class="a-ver">Saitenzoo · Version ${VER}<br>© 2026 Robin Schwalfenberg · Alle Rechte vorbehalten</span></div>`;offShow();
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=()=>{A();f()}};
 w.querySelectorAll('.a-seg [data-m]').forEach(b=>b.onclick=()=>{st.set.plan=+b.dataset.m;save();ahome()});
 on('ahPlan',()=>planStart(st.set.plan||10));on('ahWish',()=>wid?asong(wid.id):abook());on('ahWeek',aprog);on('ahTips',atips);on('ahTipsX',()=>{st.tipsSeen=1;save();ahome()});
 on('ahCourse',map);on('ahBook',abook);on('ahChords',achords);on('ahRhy',()=>arhy());on('ahCpm',()=>acpm());on('ahTheo',atheo);on('ahTune',tune);on('ahEar',quiz);on('ahProg',aprog);on('ahFam',afam);on('ahSet',()=>openParents(home));on('ahOn',()=>aonb());on('ahQuit',quit);
 checkMiles();planBar();if(st.aday!==today()){st.aday=today();save();say(nm('Schön, dass du da bist.',1))}}

/* ---------- Übungsplan mit fertigem Ablauf ---------- */
function nextNew(){const i=AL.findIndex((a,k)=>!(st.astars||{})[k]);if(i>=0)return {d:'Kurs: '+AL[i].t,go:()=>alIntro(i)};
 const f=FP.findIndex((a,k)=>!(st.fstars||{})[k]);if(f>=0)return {d:'Fingerpicking: '+FP[f].t,go:()=>fpIntro(f)};
 const c=ACH.find(x=>!known(x[0]));if(c)return {d:'Neuer Griff: '+chLabel(c[0]),go:()=>achords(c[0])};
 const s=PS.find(x=>!(st.apl||{})[x.id]);return s?{d:'Neues Lied: '+s.t,go:()=>asong(s.id)}:{d:'Rhythmus-Werkstatt',go:()=>arhy()}}
function weakPair(){const C=st.cpm||{};let best=null,bv=1e9;CPAIRS.forEach(p=>{const h=C[p.join('|')];const v=h&&h.length?Math.max(...h.map(x=>x[1])):0;if(v<bv&&p.every(c=>known(c)||['Em','Am','C','G','D'].includes(c))){bv=v;best=p}});return best||CPAIRS[0]}
function planSteps(min){const wid=st.wish&&psById(st.wish),nn=nextNew(),wp=weakPair(),wk=trbWeak().length?revPick():null;
 const S0={warm:{t:'Aufwärmen',d:'Finger-Lauf 1-2-3',go:()=>fpIntro('w')},neu:{t:'Neues',d:nn.d,go:nn.go},rep:wk?{t:'Wiederholen',d:'Wackelte zuletzt: '+wk.map(x=>tName(x)).join(' und '),go:()=>runLesson({rev:wk,then:()=>acpm(wp)})}:{t:'Wiederholen',d:`Wechsel-Test ${chLabel(wp[0])} und ${chLabel(wp[1])}`,go:()=>acpm(wp)},rhy:{t:'Rhythmus',d:'Rhythmus-Werkstatt',go:()=>arhy()},
  song:{t:'Lied',d:wid?wid.t:'Ein Lied aus dem Songbuch',go:()=>wid?asong(wid.id):abook()}};
 return ({5:[['warm',1],['neu',2],['song',2]],10:[['warm',2],['neu',3],['rep',2],['song',3]],20:[['warm',3],['neu',6],['rep',3],['rhy',3],['song',5]]}[min]||[]).map(([k,m])=>Object.assign({k,m},S0[k]))}
let PLAN=null;
function planStart(min){PLAN={min,steps:planSteps(min),i:0,said:false};say('Dein Übungsplan beginnt.',false);planGo()}
function planGo(){const s=PLAN.steps[PLAN.i];PLAN.st=Date.now();PLAN.said=false;s.go();planBar()}
function planNext(){if(!PLAN)return;PLAN.i++;if(PLAN.i>=PLAN.steps.length){const m=PLAN.min;PLAN=null;planBar();st.plans=(st.plans||0)+1;save();ahome();setTimeout(()=>{cutNow=true;say('Übung geschafft. Gut gemacht!',false);toast(`${m}-Minuten-Plan geschafft`)},400);return}planGo()}
function planBar(){let b=$('planBar');if(!PLAN||!isBig()){if(b)b.remove();clearInterval(planBar.iv);return}
 if(!b){b=document.createElement('div');b.id='planBar';document.body.appendChild(b)}
 const s=PLAN.steps[PLAN.i];b.innerHTML=`<div class="pb-dots">${PLAN.steps.map((x,i)=>`<i class="${i<PLAN.i?'d':i===PLAN.i?'c':''}"></i>`).join('')}</div><div class="pb-t"><b>${s.t}</b><span id="pbTime"></span></div><button id="pbNext" type="button">${PLAN.i<PLAN.steps.length-1?'Weiter':'Fertig'}</button><button id="pbX" type="button" aria-label="Plan beenden">${ic('x')}</button>`;
 $('pbNext').onclick=()=>{A();planNext()};$('pbX').onclick=()=>{PLAN=null;planBar()};
 const tick=()=>{if(!PLAN)return;const s=PLAN.steps[PLAN.i],left=Math.round(s.m*60-(Date.now()-PLAN.st)/1000),e=$('pbTime');if(e)e.textContent=left>0?`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`:'Zeit um';const bb=$('planBar');if(bb)bb.classList.toggle('due',left<=0);
  if(left<=0&&!PLAN.said){PLAN.said=true;blip();setTimeout(blip,220);sayAfter('Zeit für den nächsten Schritt.',300)}};
 clearInterval(planBar.iv);planBar.iv=setInterval(tick,1000);tick()}
function toast(t){const d=document.createElement('div');d.className='a-toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.classList.add('out'),3200);setTimeout(()=>d.remove(),3800)}

/* ---------- Kurs: Grundkurs, Fingerpicking und Finger-Lauf ---------- */
const FPW={t:'Finger-Lauf 1-2-3',n:'01 02 03 11 12 13 21 22 23 31 32 33 41 42 43 51 52 53',rp:330,txt:'Zum Aufwärmen: Auf jeder Saite greifst du Feld eins, zwei und drei, mit Finger eins, zwei und drei. Langsam und sauber ist besser als schnell. Der Daumen bleibt locker hinter dem Hals.',say:['Finger-Lauf: Feld eins, zwei, drei auf jeder Saite.','Die Finger sind warm.']};
const FP=[
 {t:'Der Daumen spielt den Bass',n:'00 10 20 00 10 20 10 00',rp:420,txt:'Beim Zupfen spielt der Daumen (p) die drei dicken Saiten E, A und D. Zeige-, Mittel- und Ringfinger liegen locker über den dünnen Saiten. Spiel jede gezeigte Saite mit dem Daumen, ruhig und gleichmäßig.',say:['Der Daumen spielt die dicken Saiten. Spiel Ton für Ton.','Der Daumen sitzt.']},
 {t:'Finger i, m und a',n:'30 40 50 30 40 50 50 40 30 40 50 30',rp:380,txt:'Der Zeigefinger (i) zupft die G-Saite, der Mittelfinger (m) die H-Saite, der Ringfinger (a) die hohe e-Saite. Jeder Finger bleibt bei seiner Saite und zupft zur Handfläche hin, nicht nach oben weg.',say:['Jetzt die Finger: Zeigefinger, Mittelfinger, Ringfinger.','Jeder Finger kennt seine Saite.']},
 {t:'Muster p-i-m-a mit E-Moll',n:'00 30 40 50 12 30 40 50 00 30 40 50 12 30 40 50',rp:360,txt:'Greif E-Moll. Der Daumen spielt abwechselnd die tiefe E-Saite und die A-Saite, danach folgen Zeige-, Mittel- und Ringfinger. Das ist das wichtigste Zupfmuster überhaupt.',say:['Das Muster Daumen, Zeigefinger, Mittelfinger, Ringfinger.','Das Grundmuster sitzt.']},
 {t:'C-Dur und A-Moll gezupft',n:'13 30 41 50 22 30 41 50 10 30 41 50 22 30 41 50',rp:360,txt:'Dasselbe Muster mit C-Dur und A-Moll. Bei C-Dur spielt der Daumen den Ton C auf der A-Saite im dritten Feld, bei A-Moll die leere A-Saite. Die Finger i, m und a bleiben gleich.',say:['C-Dur und A-Moll mit dem Zupfmuster.','Zwei Akkorde gezupft.']},
 {t:'Arpeggio: G, Em, C, D',n:'03 30 40 53 00 30 40 50 13 30 41 50 20 32 43 52',rp:360,txt:'Ein Arpeggio spielt die Töne eines Akkords nacheinander. Hier die Folge G-Dur, E-Moll, C-Dur, D-Dur: Daumen auf dem Grundton, dann drei Finger. So klingen viele Balladen.',say:['Die vier Akkorde als Arpeggio.','Das klingt schon wie eine Ballade.']},
 {t:'Wechselbass',n:'13 41 22 50 13 41 22 50 03 40 20 53 03 40 20 53',rp:340,txt:'Beim Wechselbass springt der Daumen zwischen zwei Basssaiten hin und her, die Finger spielen dazwischen. Das ist die Grundlage des Folk-Pickings. Erst langsam, dann gleichmäßig schneller.',say:['Wechselbass: Der Daumen springt zwischen zwei Saiten.','Der Wechselbass läuft.']}];
function alIntro(i){const a=AL[i];cutNow=true;hush();$('iA').innerHTML=`<div class="nn" style="--c:var(--a1)">${i+1}</div>`;$('iT').textContent=a.t;$('iG').textContent=a.txt;$('iS').textContent='Drei Sterne gibt es, wenn fast alles beim ersten Versuch sitzt.';$('intro').hidden=false;$('iGo').onclick=()=>{$('intro').hidden=true;runLesson({al:i})}}
function fpIntro(i){const a=i==='w'?FPW:FP[i];cutNow=true;hush();$('iA').innerHTML=`<div class="nn" style="--c:var(--a2)">${i==='w'?'1·2·3':i+1}</div>`;$('iT').textContent=a.t;$('iG').textContent=a.txt;$('iS').textContent=i==='w'?'Spiel jeden Ton sauber. Tempo ist hier egal.':'Drei Sterne gibt es, wenn fast alles beim ersten Versuch sitzt.';$('intro').hidden=false;$('iGo').onclick=()=>{$('intro').hidden=true;runLesson({fp:i})}}
function finishFP(i,n){if(i!=='w'){const fs=st.fstars=st.fstars||{};fs[i]=Math.max(fs[i]||0,n)}save();over({title:'Geschafft!',stars:n,stk:'',again:()=>runLesson({fp:i}),next:()=>map(),nx:i==='w'?'Die Finger sind warm.':FP[i+1]?'Als Nächstes: '+FP[i+1].t:'Der Fingerpicking-Kurs ist abgeschlossen.'});sayAfter(VX[3-n],500)}

/* ---------- Songbuch ---------- */
let bookF='Alle',bookQ='';
function abook(){show('abook','Songbuch');applyLook();const w=aw('abook');
 const rows=()=>{const q=bookQ.trim().toLowerCase();let L0=bookF==='Eigene'?myPS():bookF==='Alle'?PS.concat(myPS()):bookF==='Mit meinen Griffen'?PS.concat(myPS()).filter(x=>songChords(x).every(known)):PS.filter(x=>x.g===bookF);
  if(q)L0=L0.filter(x=>(x.t+' '+(x.by||'')).toLowerCase().includes(q));
  return L0.length?L0.map(x=>{const cs=songChords(x),p=(st.apl||{})[x.id];return `<button class="a-song" data-id="${esc(x.id)}">${cover(x,'sm')}<span class="a-st"><b>${esc(x.t)}</b><small>${esc(x.by||'Eigene Akkordfolge')}${x.cap?` · Kapo ${x.cap}`:''}${x.mel?' · mit Melodie':''}</small></span><span class="a-chips sm">${cs.slice(0,6).map(c=>`<span class="${known(c)?'ok':''}">${esc(chLabel(c))}</span>`).join('')}</span>${st.wish===x.id?`<span class="a-wtag">${ic('star')}</span>`:p&&p.best?`<span class="a-rec">${p.best}</span>`:''}</button>`}).join(''):`<p class="a-sub" style="padding:8px 4px">${bookF==='Mit meinen Griffen'?'Noch kein Lied, für das du alle Griffe sicher kannst. In der Griff-Bibliothek markierst du, was sitzt.':bookF==='Eigene'?'Noch keine eigenen Akkordfolgen.':'Kein Treffer.'}</p>`};
 w.innerHTML=`<div class="a-pagehead"><div class="a-kick">${PS.length} Lieder · Akkorde ohne Liedtexte</div><h1 class="a-disp">Songbuch</h1><p class="a-sub">Tippe ein Lied an und hör es dir im Originaltempo an. Mit dem angegebenen Kapodaster klingen deine Griffe wie die Aufnahme.</p></div><div class="a-card a-searchc"><input class="a-in" id="abQ" type="search" placeholder="Titel oder Interpret suchen" value="${esc(bookQ)}" aria-label="Songbuch durchsuchen"><div class="a-filt">${PSG.map(g=>`<button data-g="${g}" class="${g===bookF?'on':''}">${g}</button>`).join('')}</div></div>
 <div class="a-list" id="abList">${rows()}</div><div class="a-row"><button class="a-btn" id="abNew">${ic('plus')}Eigene Akkordfolge</button><button class="a-btn g" id="abMel">${ic('book')}Melodien zum Nachspielen</button></div>`;
 const bind=()=>$('abList').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{A();asong(b.dataset.id)});bind();
 $('abQ').oninput=e=>{bookQ=e.target.value;$('abList').innerHTML=rows();bind()};
 w.querySelectorAll('.a-filt [data-g]').forEach(b=>b.onclick=()=>{bookF=b.dataset.g;abook()});$('abNew').onclick=()=>aedit(-1);$('abMel').onclick=()=>songs()}

/* ---------- Ein Lied: Akkordblatt, Mitspiel-Band, Tempo-Treppe ---------- */
function asong(id){const x=psById(id);if(!x)return abook();show('asong',x.t);applyLook();setBack(abook);const w=aw('asong'),bars=songBars(x),cs=songChords(x),ts=x.ts||4,p=apl(x.id);
 const o=st.aopt=Object.assign({style:'song',gtr:true,mic:false,stairs:true,mel:true},st.aopt||{});if(!o.v36){o.v36=1;o.style='song'}let bpm=DEMO?x.bpm:p.cur||Math.min(x.bpm,Math.max(56,(p.best||60)));let tone=p.tone||x.eg||'ac';/* ---- Mitspielen zum Original: YouTube-Video, Akkorde laufen im Takt mit (Takt per Antippen) ---- */
 let yp=null,yraf=0,yloop=false,yrate=1,ytap=[],yh=null,yhMsg='';const ytS=()=>p.yt||(x.yt?(p.yt={id:x.yt,t0:null,bpm:x.bpm,auto:1}):null);
 const ytStop=()=>{cancelAnimationFrame(yraf);yraf=0;if(yh){yhRel();yh.fr=[]}try{if(yp&&yp.destroy)yp.destroy()}catch(e){}yp=null};
 const ytSec=()=>{const y=ytS();const sec=[];bars.forEach((b,i)=>{if(b.part||i===0)sec.push(i)});return sec};
 const ytDraw=()=>{const c=$('asYtC');if(!c)return;ytStop();const y=ytS();
  if(!y||!y.id){c.innerHTML=`<h3 class="a-h3" style="margin:0 0 6px">Zum Original mitspielen</h3><p class="a-sub">Füge den Link zu einem YouTube-Video des Lieds ein. Dann laufen die Akkorde im Takt mit, auf Wunsch langsamer und in einer Schleife.</p><input class="a-in" id="ytIn" inputmode="url" placeholder="YouTube-Link einfügen" aria-label="YouTube-Link"><div class="a-row" style="margin-top:0"><button class="a-btn" id="ytOk">Video laden</button><a class="a-btn g" href="https://www.youtube.com/results?search_query=${encodeURIComponent(x.t+' '+(x.by||''))}" target="_blank" rel="noopener">Auf YouTube suchen</a></div>`;
   $('ytOk').onclick=()=>{const id=ytId($('ytIn').value);if(!id){toast('Das sieht nicht nach einem YouTube-Link aus.');return}p.yt={id,t0:null,bpm:x.bpm};save();ytDraw()};return}
  c.innerHTML=`<div class="a-yth"><h3 class="a-h3" style="margin:0">Zum Original mitspielen</h3><button class="a-btn g sm2" id="ytX">Anderes Video</button></div><div class="a-ytv"><div id="asYt"></div></div>
   <div class="a-ytsync" id="ytSync"></div>
   <div class="a-row"><div class="a-seg sm" role="group" aria-label="Abspieltempo">${[.5,.75,1].map(r=>`<button data-yr="${r}" class="${yrate===r?'on':''}">${String(r).replace('.',',')}×</button>`).join('')}</div><label class="a-tgl"><input type="checkbox" id="ytLoop" ${yloop?'checked':''}> Liedteil in Schleife</label></div>`;
  $('ytX').onclick=()=>{ytStop();p.yt={id:null};save();ytDraw()};
  w.querySelectorAll('[data-yr]').forEach(b=>b.onclick=()=>{yrate=+b.dataset.yr;try{yp.setPlaybackRate(yrate)}catch(e){}w.querySelectorAll('[data-yr]').forEach(e=>e.classList.toggle('on',e===b))});
  $('ytLoop').onchange=e=>{yloop=e.target.checked};
  ytSyncUI();ytApi().then(()=>{if(!$('asYt'))return;yp=new YT.Player('asYt',{videoId:y.id,playerVars:{playsinline:1,rel:0,modestbranding:1},events:{onStateChange:ev=>{if(ev.data===1){stop(true);if(!yraf)ytTick();if(o.ytMic===true)yhStart()}},onError:()=>{const v=w.querySelector('.a-ytv');if(v)v.outerHTML=`<p class="a-sub">Dieses Video lässt sich hier nicht abspielen. Wähle mit „Anderes Video“ einen anderen Link, zum Beispiel aus der <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(x.t+' '+(x.by||''))}" target="_blank" rel="noopener">YouTube-Suche</a>.</p>`}}})}).catch(()=>{const e=$('asYt');if(e)e.outerHTML='<p class="a-sub">YouTube lässt sich gerade nicht laden. Ohne Internet geht dieser Teil nicht.</p>'})};
 const ytSyncUI=()=>{const e=$('ytSync');if(!e)return;const y=ytS();const au=`<div class="a-ytau"><label class="a-tgl"><input type="checkbox" id="ytAu" ${o.ytMic===true?'checked':''}> Automatisch mithören</label><span class="a-sub" id="ytAuS">${yhMsg}</span></div>`;
  e.innerHTML=(y.t0==null?`<p class="a-sub"><b>Takt finden:</b> Starte einfach das Video. Mit „Automatisch mithören“ hört die App über das Mikrofon mit, erkennt die Akkorde im Video und stellt den Takt selbst ein, auch wenn du mitten im Lied startest. Mit Kopfhörern geht das nicht, dann tippe auf „Erster Akkord“, sobald er erklingt.</p>${au}<div class="a-row"><button class="a-btn g" id="yt1">Erster Akkord</button><button class="a-btn g" id="ytTap">Vier Mal im Takt tippen</button></div>`
  :`<p class="a-sub">Takt ${y.au?'erkannt':'gesetzt'}: ${Math.round(y.bpm*10)/10} BPM, erster Akkord bei ${y.t0.toFixed(1)} s.${o.ytMic===true?' Die App hört weiter mit und gleicht kleine Abweichungen selbst aus.':''}</p>${au}<div class="a-row"><button class="a-btn g sm2" data-nd="-.05">Akkorde früher</button><button class="a-btn g sm2" data-nd=".05">Akkorde später</button><button class="a-btn g sm2" data-nb="-1">Tempo −1</button><button class="a-btn g sm2" data-nb="1">Tempo +1</button><button class="a-btn g sm2" id="ytRe">Neu einstellen</button></div>`);
  $('ytAu').onchange=ev=>{o.ytMic=ev.target.checked;save();if(o.ytMic){let pl=false;try{pl=yp&&yp.getPlayerState()===1}catch(er){}if(pl)yhStart()}else yhStop()};
  if($('yt1'))$('yt1').onclick=()=>{let vt;try{vt=yp.getCurrentTime();if(yp.getPlayerState()!==1){toast('Starte zuerst das Video.');return}}catch(er){return}p.yt.t0=vt;p.yt.au=0;save();ytSyncUI();toast('Takt gesetzt')};
  if($('ytTap'))$('ytTap').onclick=()=>{let vt;try{vt=yp.getCurrentTime()}catch(er){return}if(!yp||yp.getPlayerState()!==1){toast('Starte zuerst das Video.');return}ytap.push(vt);if(ytap.length>1&&vt-ytap[ytap.length-2]>3)ytap=[vt];$('ytTap').textContent=`Im Takt tippen (${ytap.length}/4)`;
   if(ytap.length>=4){const d=[];for(let i=1;i<ytap.length;i++)d.push(ytap[i]-ytap[i-1]);const iv=d.sort((a,b)=>a-b)[d.length>>1];let bpm=60/iv;if(Math.abs(bpm-x.bpm)/x.bpm<.12)bpm=x.bpm;else if(Math.abs(bpm*2-x.bpm)/x.bpm<.12)bpm=x.bpm;
    p.yt.bpm=bpm;p.yt.t0=ytap[0];p.yt.au=0;ytap=[];save();ytSyncUI();toast('Takt gesetzt')}};
  w.querySelectorAll('[data-nd]').forEach(b=>b.onclick=()=>{p.yt.t0=Math.max(0,p.yt.t0+ +b.dataset.nd);save();ytSyncUI()});w.querySelectorAll('[data-nb]').forEach(b=>b.onclick=()=>{let vt=null;try{vt=yp.getCurrentTime()}catch(e){}const y=p.yt,ob=y.bpm,nb=ob+ +b.dataset.nb;if(vt!=null&&vt>y.t0){const beats=(vt-y.t0)*ob/60;y.t0=vt-beats*60/nb}y.bpm=nb;save();ytSyncUI()});if($('ytRe'))$('ytRe').onclick=()=>{p.yt.t0=null;if(yh)yh.fr=[];save();ytSyncUI()}};
 /* ---- Automatisch mithören: Das Mikrofon hört das Video, die App legt das Akkord-Raster darauf.
   Klangbild (12 Tonklassen) je 0,1 s, verglichen mit dem erwarteten Akkord; gesucht wird der Zeitpunkt des ersten Akkords, der am besten passt. ---- */
 const YLAT=.3;
 const ySay=t=>{yhMsg=t;const e=$('ytAuS');if(e)e.textContent=t};
 const yTplC={},yTpl=c=>{if(yTplC[c])return yTplC[c];const r=chRoot(c),v=new Float32Array(12);chTones(c).forEach((t,i)=>{v[(r+t)%12]+=i===0?1.3:i>2?.6:1});let m=0;for(const q of v)m+=q;m/=12;let n=0;for(let i=0;i<12;i++){v[i]-=m;n+=v[i]*v[i]}n=Math.sqrt(n)||1;for(let i=0;i<12;i++)v[i]/=n;return yTplC[c]=v};
 const yChAt=pos=>{const L=bars.length*ts;const pr=((pos%L)+L)%L,bi=Math.floor(pr/ts),bar=bars[bi];if(!bar)return null;const per=ts/bar.c.length;return bar.c[Math.min(bar.c.length-1,Math.floor((pr-bi*ts)/per))]};
 const yChroma=()=>{mic.snap();const v=new Float32Array(12);let e=0;for(let m=40;m<=84;m++){const q=mic.peak(mHz(m));v[m%12]+=Math.sqrt(q);e+=q}const so=[...v].sort((p,q)=>q-p),tot=so.reduce((p,q)=>p+q,0)||1,hm=(so[0]+so[1]+so[2])/tot;let mu=0;for(const q of v)mu+=q;mu/=12;let n=0;for(let i=0;i<12;i++){v[i]-=mu;n+=v[i]*v[i]}n=Math.sqrt(n)||1;for(let i=0;i<12;i++)v[i]/=n;return [v,e,hm]};
 /* Güte eines Startzeitpunkts t0: mittlere Übereinstimmung der gehörten Klangbilder mit den Akkorden, die dann gerade dran wären */
 const yScore=(fr,t0,bpm)=>{const k=bpm/60;let s=0,n=0;for(const f of fr){const pos=(f.t-t0)*k;if(pos<0){n++;continue}const c=yChAt(pos);if(!c)continue;const T=yTpl(c),v=f.c;let d=0;for(let i=0;i<12;i++)d+=v[i]*T[i];s+=d;n++}return n?s/n:0};
 const yBest=(fr,lo,hi,step,bpm,pref)=>{let best=-9,bt=lo;const sc=[];for(let t0=lo;t0<=hi;t0+=step){const q=yScore(fr,t0,bpm);sc.push([t0,q]);if(q>best){best=q;bt=t0}}
  /* Wiederholungen klingen gleich gut: dann den Zeitpunkt nehmen, der am nächsten am erwarteten liegt */
  if(pref!=null){let bd=1e9;sc.forEach(([t,q])=>{if(q>=best-.012&&Math.abs(t-pref)<bd){bd=Math.abs(t-pref);bt=t}})}return [bt,best]};
 /* Mikrofon wieder freigeben, wenn das Mithören es eingeschaltet hat und gerade nichts anderes zuhört */
 const yhUse=()=>{},yhRel=()=>{if(!yh)return;clearInterval(yh.iv);yh.on=false;mic.subs.delete(yhUse);let busy=false;try{busy=!!(run&&run.mic)}catch(e){}if(yh.own&&!busy){mic.stop();yh.own=false}};
 const yhStop=()=>{yhRel();ySay(o.ytMic!==true?'':'Bereit, sobald das Video läuft.')};
 const yhStart=async()=>{if(DEMO||o.ytMic!==true)return;if(yh&&(yh.on||yh.wait))return;yh=yh||{fr:[],last:0,quiet:0};const was=mic.on;yh.wait=true;const ok=await mic.start();yh.wait=false;
  /* während der Freigabe-Abfrage ausgeschaltet oder Seite verlassen: Mikrofon sofort wieder abgeben */
  if(!ok){ySay('Kein Mikrofon verfügbar. Tippe stattdessen auf „Erster Akkord“.');return}if(!was)yh.own=true;if(o.ytMic!==true||scr!=='asong'||!$('asYt')){yhRel();return}
  yh.on=true;mic.subs.add(yhUse);ySay(p.yt&&p.yt.t0!=null?'Ich höre mit und halte den Takt.':'Ich höre zu und suche den Takt …');let tick=0;
  yh.iv=setInterval(()=>{if(!$('asYt')||scr!=='asong'){yhRel();return}const y=ytS();let vt;try{if(yp.getPlayerState()!==1)return;vt=yp.getCurrentTime()}catch(er){return}
   const [c,e,hm]=yChroma(),rt=yrate||1,ft=vt-YLAT*rt;if(yh.lastVt!=null&&(vt<yh.lastVt-.5||vt>yh.lastVt+3))yh.fr=yh.fr.filter(f=>Math.abs(f.t-vt)<1);yh.lastVt=vt;
   const loud=e>.02&&hm>.33;if(loud){yh.fr.push({t:ft,c});yh.quiet=0}else yh.quiet++;while(yh.fr.length&&yh.fr[0].t<ft-24)yh.fr.shift();if(yh.fr.length>260)yh.fr.shift();
   if(yh.quiet===40)ySay('Ich höre das Video nicht. Lautsprecher etwas lauter stellen, mit Kopfhörern geht es nicht.');
   if(++tick%(y.t0==null?10:30))return;const fr=yh.fr;if(fr.length<40)return;const Bv=60/y.bpm,L=bars.length*ts*Bv,tA=fr[0].t,tB=fr[fr.length-1].t;
   if(y.t0==null){/* erster Fund: über eine ganze Liedlänge suchen, grob, dann fein */
    const [g1,q1]=yBest(fr,tA-L,tB-2*Bv,.1,y.bpm,tA);const [g2,q2]=yBest(fr,g1-.12,g1+.12,.02,y.bpm,null);
    let alt=-9;[2,ts,2*ts,4*ts].forEach(k=>{alt=Math.max(alt,yScore(fr,g2+k*Bv,y.bpm),yScore(fr,g2-k*Bv,y.bpm))});
    const same=yh.cand!=null&&Math.abs(((g2-yh.cand)%L+L+L/2)%L-L/2)<.15;yh.cand=g2;
    if(q2>.22&&(q2-alt>.05||same&&q2-alt>.02)){let t0=g2;while(t0-L>=0)t0-=L;/* klingt ein früherer Durchgang gleich, den frühesten nehmen (dann passt es auch beim Zurückspulen) */for(let k=1;t0-k*ts*Bv>=-.05;k++){const c=t0-k*ts*Bv;if(yScore(fr,c,y.bpm)>=q2-.01){t0=c;k=0}}y.t0=Math.max(0,+t0.toFixed(2));y.au=1;save();ytSyncUI();ySay('Takt erkannt. Ich höre weiter mit.');toast('Takt automatisch erkannt')}
    else ySay('Ich höre zu und suche den Takt …')}
   else{/* nachführen: nur die letzten Sekunden, kleine Schritte; liegt es ganz daneben (verpasst, gesprungen), neu suchen */
    const rec=fr.filter(f=>f.t>tB-10);if(rec.length<50)return;const cur=yScore(rec,y.t0,y.bpm);
    const [n1,q1]=yBest(rec,y.t0-Bv*.6,y.t0+Bv*.6,.02,y.bpm,y.t0),[g1,qg]=yBest(rec,y.t0-ts*Bv*2,y.t0+ts*Bv*2,.05,y.bpm,y.t0);
    if(qg>.25&&qg>q1+.05&&Math.abs(g1-y.t0)>Bv*.5){const [g2]=yBest(rec,g1-.06,g1+.06,.02,y.bpm,null);y.t0=Math.max(0,+g2.toFixed(3));save();ytSyncUI();ySay('Takt neu gefunden.')}
    else if(q1>cur+.015&&Math.abs(n1-y.t0)>.03){y.t0=+(y.t0+(n1-y.t0)*.7).toFixed(3);save();ytSyncUI()}}
  },100)};
 let ylast='';const ytTick=()=>{yraf=requestAnimationFrame(ytTick);const y=ytS();if(!yp||!y||y.t0==null||!yp.getCurrentTime)return;let vt;try{vt=yp.getCurrentTime();if(yp.getPlayerState()!==1)return}catch(e){return}
  const Bv=60/y.bpm,pos=(vt-y.t0)/Bv,L=bars.length*ts;if(pos<0)return;const rep=Math.floor(pos/L),pr=pos-rep*L,bi=Math.floor(pr/ts),bar=bars[bi];if(!bar)return;
  if(yloop){const sec=ytSec();let s0=0;sec.forEach(i=>{if(i<=bi)s0=i});const nx=sec.find(i=>i>s0),s1=nx==null?bars.length:nx;if(!y.lp||y.lp[0]!==s0){y.lp=[s0,s1,rep]}const end=y.t0+(y.lp[2]*L+y.lp[1]*ts)*Bv;if(vt>=end-.03){try{yp.seekTo(y.t0+(y.lp[2]*L+y.lp[0]*ts)*Bv,true)}catch(e){}}}else y.lp=null;
  const per=ts/bar.c.length,ci=Math.min(bar.c.length-1,Math.floor((pr-bi*ts)/per)),cur=bar.c[ci],key=bi+':'+ci,bt=Math.floor(pr-bi*ts);
  w.querySelectorAll('#asBeats i').forEach((e,j)=>e.classList.toggle('on',j===bt));
  if(key!==ylast){ylast=key;const nx=ci<bar.c.length-1?bar.c[ci+1]:(bars[bi+1]||bars[0]).c[0];$('asNow').innerHTML=achSvg(cur);$('asNowT').textContent=chLabel(cur);$('asNext').textContent=chLabel(nx);w.querySelectorAll('.a-bar').forEach(e=>e.classList.toggle('on',+e.dataset.b===bi))}};
 const strumCh2=()=>{if(run)return;const g=bandOut();setGtone(g,tone);const t=A().currentTime+.05;gStrum(g,bars[0].c[0],t,.34,'D',x.cap||0,.6);gStrum(g,bars[0].c[0],t+.45,.27,'U',x.cap||0,.6);setTimeout(()=>bandOff(g),2600)};const gk=grvOf(x),tr=x.cap||0,mel=x.mel?melParse(x.mel):null,meter=x.tri?'12/8':ts===6?'6/8':ts===3?'3/4':'4/4';let pat=x.pat&&patTs(x.pat)===ts?x.pat:ts===3?'waltz':'folk';
 let run=null;
 const own=myPS().some(y=>y.id===x.id);
 const [h1]=coverHue(x);const draw=()=>{w.innerHTML=`<section class="a-shero" style="--h1:${h1};--h2:${(h1+40+coverHue(x)[1]%80)%360}">${cover(x,'lg')}<div class="a-shero-t"><div class="a-kick">${esc(x.g||'Eigene Akkordfolge')}</div><h1 class="a-disp">${esc(x.t)}</h1><p>${esc(x.by||'Eigene Akkordfolge')}</p>
  <div class="a-pills">${x.cap?`<span>Kapo ${x.cap}</span>`:''}<span>${meter}</span><span>${x.bpm} BPM</span>${p.best?`<span>Rekord ${p.best}</span>`:''}</div>
  <div class="a-row"><button class="a-btn a-btn-w" id="asHear">${ic('play')}Anhören</button><button class="a-btn a-btn-gl ${st.wish===x.id?'on':''}" id="asWish">${ic('star')}${st.wish===x.id?'Mein Wunschlied':'Wunschlied'}</button>${own?`<button class="a-btn a-btn-gl" id="asEdit">Bearbeiten</button>`:''}</div></div></section>${x.by&&x.g!=='Volkslied'?`<p class="a-sub a-orig">Die App spielt Akkorde und Groove, aber nicht den geschützten Gesang. Zum Wiedererkennen: Original bei <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(x.t+' '+x.by)}" target="_blank" rel="noopener">YouTube</a> oder <a href="https://open.spotify.com/search/${encodeURIComponent(x.t+' '+x.by)}" target="_blank" rel="noopener">Spotify</a> anhören.</p>`:x.mel?`<p class="a-sub a-orig">Gemeinfreies Lied: Die App spielt auch die Melodie.</p>`:''}
  ${own?'':`<div class="a-card a-yt" id="asYtC"></div>`}
  <div class="a-card a-player a-stage"><div class="a-now"><div id="asNow" class="a-nowc">${achSvg(bars[0].c[0])}</div><div><div class="a-k">Jetzt</div><div class="a-nowt" id="asNowT">${esc(chLabel(bars[0].c[0]))}</div><div class="a-k" style="margin-top:6px">Danach</div><div class="a-nowx" id="asNext">${esc(chLabel((bars[1]||bars[0]).c[0]))}</div><div class="a-beats" id="asBeats">${[...Array(ts)].map((_,i)=>`<i>${i+1}</i>`).join('')}</div></div></div>
  <div class="a-sheet" style="--ts:${ts}">${bars.map((b,i)=>`${b.part?`<div class="a-part">${esc(b.part)}</div>`:''}<div class="a-bar" data-b="${i}">${b.c.map(c=>`<span>${esc(chLabel(c))}</span>`).join('')}</div>`).join('')}</div>
  </div><div class="a-card a-player a-ctlc"><h3 class="a-h3" style="margin:0">Mitspielen</h3><div class="a-ctl"><div><div class="a-k">Tempo</div><div class="a-tempo"><button data-dt="-5" aria-label="5 BPM langsamer">−5</button><button data-dt="-1" aria-label="1 BPM langsamer">−1</button><b id="asBpm">${bpm}</b><span>BPM</span><button data-dt="1" aria-label="1 BPM schneller">+1</button><button data-dt="5" aria-label="5 BPM schneller">+5</button></div></div><div><div class="a-k">Gitarrenklang</div><div class="a-seg sm">${Object.keys(GTONE).map(k=>`<button data-gt="${k}" class="${tone===k?'on':''}">${GTONE[k]}</button>`).join('')}</div></div>
   <div><div class="a-k">Band</div><div class="a-seg sm">${Object.keys(STY).map(k=>`<button data-st="${k}" class="${o.style===k?'on':''}">${STY[k]}</button>`).join('')}</div></div>
   <div><div class="a-k">Anschlag</div><div class="a-seg sm">${Object.keys(PAT).filter(k=>patTs(k)===ts).map(k=>`<button data-pt="${k}" class="${pat===k?'on':''}" title="${esc(PAT[k].x)}">${PAT[k].t}</button>`).join('')}</div><div class="a-pat">${[...PAT[pat].s].map((c,i)=>`<span><b>${arr(c)}</b><small>${patCount(pat)[i]}</small></span>`).join('')}</div></div>
   <div class="a-tg"><label><input type="checkbox" id="asG" ${o.gtr?'checked':''}> App-Gitarre spielt mit</label>${mel?`<label><input type="checkbox" id="asMel" ${o.mel?'checked':''}> Melodie spielt mit</label>`:''}<label><input type="checkbox" id="asMic" ${o.mic?'checked':''}> Mit Mikrofon prüfen</label><label><input type="checkbox" id="asStair" ${o.stairs?'checked':''}> Tempo-Treppe: nach jeder sauberen Runde 5 BPM schneller</label></div></div>
  <button class="a-btn big1" id="asGo">${ic('play')}Mitspielen</button><div id="asAfter"></div></div>
  <div class="a-card"><div class="a-k">Griffe in diesem Lied</div><div class="a-chs">${cs.map(c=>`<button class="a-ch" data-c="${esc(c)}">${achSvg(c)}<b>${esc(chLabel(c))}</b>${known(c)?`<small class="ok">${ic('check','s')}sicher</small>`:`<small>noch üben</small>`}</button>`).join('')}</div></div>
  <p class="a-sub" style="text-align:center">Akkorde vereinfacht zum Üben. Takte mit zwei Akkorden teilen sich die Schläge.</p>`;
  const q=(s,f)=>w.querySelectorAll(s).forEach(b=>b.onclick=()=>{A();f(b)});
  q('[data-c]',b=>strumCh(b.dataset.c));ytDraw();q('[data-st]',b=>{o.style=b.dataset.st;save();if(!run)draw()});q('[data-pt]',b=>{pat=b.dataset.pt;if(!run)draw()});
  w.querySelectorAll('[data-dt]').forEach(b=>b.onclick=()=>{bpm=Math.max(40,Math.min(220,bpm+ +b.dataset.dt));p.cur=bpm;save();$('asBpm').textContent=bpm});q('[data-gt]',b=>{tone=b.dataset.gt;p.tone=tone;save();if(run)setGtone(run.g,tone);w.querySelectorAll('[data-gt]').forEach(e=>e.classList.toggle('on',e===b));strumCh2()});
  $('asG').onchange=e=>{o.gtr=e.target.checked;save()};if($('asMel'))$('asMel').onchange=e=>{o.mel=e.target.checked;save()};$('asHear').onclick=()=>{A();if(run){const pv=run.pv;stop(true);if(pv)return}start(true)};$('asMic').onchange=e=>{o.mic=e.target.checked;save()};$('asStair').onchange=e=>{o.stairs=e.target.checked;save()};
  $('asWish').onclick=()=>{st.wish=st.wish===x.id?null:x.id;save();draw()};if($('asEdit'))$('asEdit').onclick=()=>aedit(myPS().findIndex(y=>y.id===x.id));
  $('asGo').onclick=()=>{A();run?stop(true):start()}};
 const stop=(manual)=>{if(!run)return;const r=run;run=null;cancelAnimationFrame(r.raf);r.tm.forEach(clearTimeout);clearInterval(r.iv);bandOff(r.g);if(r.sub)mic.subs.delete(r.sub);const b=$('asGo');if(b)b.innerHTML=ic('play')+'Mitspielen';const h=$('asHear');if(h)h.innerHTML=ic('play')+'Anhören';w.querySelectorAll('.a-bar.on').forEach(e=>e.classList.remove('on'));if(manual||r.pv)return;after(r)};
 const after=r=>{p.plays=(p.plays||0)+1;p.last=today();save();const clean=r.mic?r.ok.filter(Boolean).length:null,tot=bars.length,good=clean==null?null:clean/tot>=.75;
  const box=$('asAfter');box.innerHTML=`<div class="a-after"><b>Runde bei ${r.bpm} BPM geschafft.</b>${clean!=null?`<p class="a-sub">Das Mikrofon hat in ${clean} von ${tot} Takten den richtigen Griff gehört${good?'. Das war sauber.':'. Ab drei Vierteln zählt die Runde als sauber.'}</p>`:`<p class="a-sub">Hat jeder Akkord geklungen und kam der Wechsel rechtzeitig?</p>`}
   <div class="a-row">${o.stairs?`<button class="a-btn" id="aaUp">Sauber: ${Math.min(200,r.bpm+5)} BPM</button>`:''}<button class="a-btn g" id="aaAgain">Nochmal gleich</button><button class="a-btn g" id="aaDown">Langsamer</button></div></div>`;
  sayAfter('Runde geschafft.',200);
  const rec=()=>{if(r.bpm>(p.best||0)){const was=p.best||0;p.best=r.bpm;save();if(was)setTimeout(()=>sayAfter('Neuer Tempo-Rekord!',200),300)}checkMiles()};
  if($('aaUp'))$('aaUp').onclick=()=>{rec();bpm=Math.min(200,r.bpm+5);p.cur=bpm;save();box.innerHTML='';$('asBpm').textContent=bpm;start()};
  $('aaAgain').onclick=()=>{if(good)rec();box.innerHTML='';start()};$('aaDown').onclick=()=>{bpm=Math.max(40,r.bpm-5);p.cur=bpm;save();box.innerHTML='';$('asBpm').textContent=bpm};
  if(!o.stairs&&good)rec()};
 const start=async(pv)=>{if(run)return;hush();$('asAfter').innerHTML='';let useMic=false;if(o.mic&&!pv){useMic=await mic.start();if(!useMic)toast('Mikrofon nicht verfügbar, die Runde läuft ohne Prüfung.')}if(scr!=='asong')return;
  const tb=pv?x.bpm:bpm,a=A(),B=60/tb,g=bandOut();setGtone(g,tone);const t0=a.currentTime+.25,s0=t0+ts*B,r={g,bpm:tb,tm:[],raf:0,mic:useMic,ok:bars.map(()=>false),s0,B,pv};run=r;$(pv?'asHear':'asGo').innerHTML=ic('stop')+'Stopp';
  for(let b=0;b<ts;b++)bDrum(g,'c',t0+b*B,b===0?2:1);
  const slot=patSlot(pat,B),ps=PAT[pat].s;
  /* Takt für Takt kurz vorher einplanen (statt das ganze Lied auf einmal): Stopp ist sofort still, Neustart belastet das Gerät nicht doppelt */
  const songSty=pv||o.style==='song',melOn=mel&&(pv||o.mel);
  const schedBar=i=>{const bar=bars[i],tb=s0+i*ts*B;
   if(songSty){grvBar(g,gk,bar,tb,B,ts,{tr,mic:useMic,gtr:pv||(o.gtr&&!useMic),crash:i>0&&!!bar.part&&/^Refrain/.test(bar.part)});
    if(melOn)mel.forEach(n=>{if(n.at>=i*ts&&n.at<(i+1)*ts)iLead(g,n.m+tr,s0+n.at*B,n.d*B*.96,.9)})}
   else{const per=ts/bar.c.length;bar.c.forEach((c,j)=>{bandSeg(g,o.style,c,tb+j*per*B,j*per,per,B,ts,useMic)});
    if(o.gtr&&!useMic)[...ps].forEach((ch,k)=>{if(ch==='-')return;const tt=tb+k*slot;if(tt>=tb+ts*B-1e-3)return;const cc=bar.c[Math.min(bar.c.length-1,Math.floor((k*slot/B)/per))];bStrum(g,cc,tt,ch==='U'?.18:.24,ch==='U')})}};
  let nextBar=0;const pump=()=>{if(run!==r)return;const ahead=A().currentTime+Math.max(1.6,ts*B*.6);while(nextBar<bars.length&&s0+nextBar*ts*B<ahead)schedBar(nextBar++)};pump();r.iv=setInterval(pump,200);
  const endT=s0+bars.length*ts*B;
  if(useMic){const CSx={};cs.forEach(c=>{if(ACHM[c])CSx[c]={nt:ACHM[c].nt}});r.sub=e=>{if(e.type!=='onset'||!run)return;const bi=Math.floor((e.t-s0)/(ts*B));if(bi<0||bi>=bars.length)return;r.tm.push(setTimeout(()=>{if(!run)return;const h=chordHeard(CSx),mx=Math.max(...Object.values(h));const bar=bars[bi];if(bar.c.some(c=>h[c]!=null&&h[c]>=mx*.92))r.ok[bi]=true},150))};mic.subs.add(r.sub)}
  let lastB=-1,lastBt=-1;const loop=()=>{if(run!==r)return;r.raf=requestAnimationFrame(loop);const now=a.currentTime,pos=(now-s0)/B;if(now>=endT+.1){stop(false);return}
   const bi=Math.floor(pos/ts),bt=Math.floor(pos-bi*ts);if(pos<0){const k=Math.floor((now-t0)/B);if(k!==lastBt){lastBt=k;w.querySelectorAll('#asBeats i').forEach((e,j)=>e.classList.toggle('on',j===k));$('asNowT').textContent=`Einzählen ${k+1}`}return}
   if(bt!==lastBt){lastBt=bt;w.querySelectorAll('#asBeats i').forEach((e,j)=>e.classList.toggle('on',j===bt))}{const ps=w.querySelectorAll('.a-pat span'),k=Math.floor((pos-bi*ts)*B/patSlot(pat,B));if(k!==r.pk){r.pk=k;ps.forEach((e,j)=>e.classList.toggle('on',j===k))}}
   const bar=bars[bi];if(!bar)return;const per=ts/bar.c.length,ci=Math.min(bar.c.length-1,Math.floor((pos-bi*ts)/per)),cur=bar.c[ci],nx=ci<bar.c.length-1?bar.c[ci+1]:(bars[bi+1]||bar).c[0];
   const key=bi+':'+ci;if(key!==lastB){lastB=key;$('asNow').innerHTML=achSvg(cur);$('asNowT').textContent=chLabel(cur);$('asNext').textContent=bars[bi+1]||ci<bar.c.length-1?chLabel(nx):'Ende';w.querySelectorAll('.a-bar').forEach(e=>e.classList.toggle('on',+e.dataset.b===bi));const el=w.querySelector(`.a-bar[data-b="${bi}"]`);if(el&&el.getBoundingClientRect().bottom>innerHeight-90)el.scrollIntoView({block:'center',behavior:'smooth'})}};
  r.raf=requestAnimationFrame(loop)};
 cleanup=()=>{stop(true);ytStop()};draw();say('Spiel mit, wenn die Band einzählt.',false)}

/* ---------- Eigene Akkordfolge ---------- */
function aedit(i){const my=myPS(),x=i>=0?JSON.parse(JSON.stringify(my[i])):{id:'c'+Date.now(),t:'',by:'',bpm:80,ts:4,cap:0,p:[['Strophe','G D Em C',2],['Refrain','C G D G',1]]};show('aedit',i>=0?'Akkordfolge bearbeiten':'Eigene Akkordfolge');applyLook();setBack(i>=0?()=>asong(x.id):abook);const w=aw('aedit');
 const txt=x.p.map(([n,b,r])=>`${n}: ${b}${r>1?' x'+r:''}`).join('\n');
 w.innerHTML=`<div class="a-card"><label class="a-lab">Titel<input class="a-in" id="aeT" maxlength="40" value="${esc(x.t)}"></label><label class="a-lab">Interpret (optional)<input class="a-in" id="aeB" maxlength="40" value="${esc(x.by||'')}"></label>
  <div class="a-row"><label class="a-lab">Tempo (BPM)<input class="a-in" id="aeBpm" type="number" min="40" max="200" value="${x.bpm}"></label><label class="a-lab">Takt<select class="a-in" id="aeTs"><option value="4" ${x.ts!==3?'selected':''}>4/4</option><option value="3" ${x.ts===3?'selected':''}>3/4</option></select></label><label class="a-lab">Kapo<input class="a-in" id="aeCap" type="number" min="0" max="9" value="${x.cap||0}"></label></div>
  <label class="a-lab">Akkorde, eine Zeile pro Teil<textarea class="a-in" id="aeP" rows="6" spellcheck="false">${esc(txt)}</textarea></label>
  <p class="a-sub">Ein Akkord pro Takt, getrennt durch Leerzeichen. Zwei Akkorde in einem Takt mit Bindestrich, zum Beispiel <b>D-C</b>. „x2“ am Ende wiederholt den Teil. Englische Namen wie Bm oder F#m werden umgerechnet.</p><p class="a-sub" id="aeMsg"></p>
  <div class="a-row"><button class="a-btn" id="aeSave">Speichern</button>${i>=0?'<button class="a-btn g" id="aeDel">Löschen</button>':''}</div></div>`;
 const parse=()=>$('aeP').value.split('\n').map(l=>l.trim()).filter(Boolean).map((l,k)=>{let m=/^([^:]{1,24}):\s*(.*)$/.exec(l),nm=m?m[1].trim():'Teil '+(k+1),b=m?m[2]:l,rep=1;const rr=/\s+x\s*(\d)\s*$/i.exec(b);if(rr){rep=+rr[1];b=b.slice(0,rr.index)}b=b.replace(/\|/g,' ').split(/\s+/).filter(Boolean).map(t=>t.split('-').map(chNorm).join('-')).join(' ');return [nm,b,Math.min(8,Math.max(1,rep))]}).filter(p=>p[1]);
 const check=()=>{const ps=parse(),miss=[...new Set(ps.flatMap(p=>p[1].split(/[\s-]+/)))].filter(c=>!ACHM[c]);$('aeMsg').textContent=miss.length?`Für ${miss.join(', ')} gibt es noch kein Griffbild. Die Band spielt den Grundton trotzdem mit.`:'';return ps};$('aeP').oninput=check;check();
 $('aeSave').onclick=()=>{const ps=check();if(!ps.length){$('aeMsg').textContent='Bitte mindestens eine Zeile mit Akkorden eingeben.';return}x.t=$('aeT').value.trim()||'Meine Akkordfolge';x.by=$('aeB').value.trim();x.bpm=Math.min(200,Math.max(40,+$('aeBpm').value||80));x.ts=+$('aeTs').value;x.cap=Math.min(9,Math.max(0,+$('aeCap').value||0));x.p=ps;x.g='Eigene';if(i>=0)my[i]=x;else my.push(x);save();asong(x.id)};
 if($('aeDel'))$('aeDel').onclick=e=>{const b=e.target;if(!b.dataset.c){b.dataset.c=1;b.textContent='Wirklich löschen?';return}my.splice(i,1);if(st.wish===x.id)st.wish=null;save();abook()}}

/* ---------- Griff-Bibliothek ---------- */
function achords(focus){show('achords','Griffe');applyLook();const w=aw('achords'),kn=st.aknown=st.aknown||{};
 w.innerHTML=`<div class="a-card"><h2 style="margin:0 0 4px">Griff-Bibliothek</h2><p class="a-sub">Tipp auf einen Griff, dann hörst du ihn. Markiere „sitzt“, wenn alle Saiten klar klingen und du ihn ohne Hinschauen greifen kannst. Das Wunschlied und der Übungsplan richten sich danach.</p></div>
 ${ACG.map((gn,gi)=>`<div class="a-card"><div class="a-k">${gn}</div>${gi===3?'<p class="a-sub">Der Barré ist für viele die größte Hürde. Diese vier Stufen bauen ihn langsam auf: erst zwei Saiten, dann fünf, dann alle sechs. Bleib bei einer Stufe, bis sie klingt, auch wenn das Wochen dauert.</p>':gi===1?'<p class="a-sub">Leichtere Griffe, die in vielen Liedern den schweren ersetzen. Fmaj7 statt F ist der bekannteste Trick.</p>':''}<div class="a-chs">${ACH.filter(c=>c[3]===gi).map(([n,,,,d])=>`<div class="a-ch${focus===n?' focus':''}" id="ch_${n}"><button class="a-chp" data-c="${n}" aria-label="${esc(chLabel(n))} anhören">${achSvg(n)}</button><b>${esc(chLabel(n))}</b><small>${esc(d)}</small><button class="a-kn ${kn[n]?'on':''}" data-k="${n}">${kn[n]?ic('check','s')+'sitzt':'sitzt?'}</button></div>`).join('')}</div></div>`).join('')}`;
 w.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{A();strumCh(b.dataset.c)});
 w.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const n=b.dataset.k;if(kn[n])delete kn[n];else kn[n]=today();save();b.classList.toggle('on',!!kn[n]);b.innerHTML=kn[n]?ic('check','s')+'sitzt':'sitzt?';checkMiles()});
 if(focus){const e=$('ch_'+focus);if(e)setTimeout(()=>e.scrollIntoView({block:'center',behavior:'smooth'}),200)}say('Tipp auf einen Griff, dann hörst du ihn.',false)}

/* ---------- Rhythmus-Werkstatt ---------- */
function arhy(k0){show('arhy','Rhythmus');applyLook();const w=aw('arhy');let k=k0||st.arhyK||'folk',bpm=st.arhyB||70,ch=st.arhyC||'G',run=null;const best=st.arhy=st.arhy||{};
 const draw=()=>{const P=PAT[k],n=P.s.length;w.innerHTML=`<div class="a-card"><h2 style="margin:0 0 4px">Rhythmus-Werkstatt</h2><p class="a-sub">Die Schlaghand bestimmt, ob ein Lied nach Gitarre klingt. Wähle ein Muster, hör es dir an und spiel dann mit. Mit Mikrofon zählt die App, wie viele Anschläge im Takt sitzen.</p>
  <div class="a-filt">${Object.keys(PAT).map(x=>`<button data-p="${x}" class="${x===k?'on':''}">${PAT[x].t}${best[x]?` · ${best[x]} %`:''}</button>`).join('')}</div></div>
  <div class="a-card"><p style="margin:0 0 10px">${esc(P.x)}</p><div class="a-slots" style="--n:${n}">${[...P.s].map((c,i)=>`<div class="a-slot ${c==='-'?'rest':''}" data-i="${i}"><b>${arr(c)}</b><small>${patCount(k)[i]}</small></div>`).join('')}</div>
  <div class="a-ctl"><div><div class="a-k">Tempo${P.ts===6?' (Achtel)':''}</div><div class="a-tempo"><button id="arM">−</button><b id="arBpm">${bpm}</b><span>BPM</span><button id="arP">+</button></div></div><div><div class="a-k">Griff dazu</div><div class="a-seg sm">${['G','C','D','Em','Am'].map(c=>`<button data-ch="${c}" class="${c===ch?'on':''}">${c}</button>`).join('')}</div></div></div>
  <div class="a-row"><button class="a-btn g" id="arDemo">${ic('play')}Anhören</button><button class="a-btn" id="arGo">${ic('rhy')}Mitspielen und prüfen</button></div><div id="arRes"></div></div>
  <p class="a-sub" style="text-align:center">Ab- und Aufschläge klingen für das Mikrofon gleich. Es prüft das Timing, die Richtung achtest du selbst.</p>`;
  const q=(s,f)=>w.querySelectorAll(s).forEach(b=>b.onclick=()=>{A();f(b)});
  q('[data-p]',b=>{stop();k=st.arhyK=b.dataset.p;draw()});q('[data-ch]',b=>{ch=st.arhyC=b.dataset.ch;strumCh(ch);draw()});
  $('arM').onclick=()=>{bpm=Math.max(40,bpm-5);st.arhyB=bpm;$('arBpm').textContent=bpm};$('arP').onclick=()=>{bpm=Math.min(180,bpm+5);st.arhyB=bpm;$('arBpm').textContent=bpm};
  $('arDemo').onclick=()=>{A();run?stop():go(false)};$('arGo').onclick=()=>{A();run?stop():go(true)}};
 const stop=()=>{if(!run)return;const r=run;run=null;cancelAnimationFrame(r.raf);bandOff(r.g);if(r.sub)mic.subs.delete(r.sub);clearTimeout(r.tm);w.querySelectorAll('.a-slot').forEach(e=>e.classList.remove('cur'))};
 const go=async check=>{hush();const P=PAT[k],n=P.s.length,ts=patTs(k),B=60/bpm,slot=patSlot(k,B),barT=n*slot;let useMic=false;if(check){useMic=await mic.start();if(!useMic)toast('Ohne Mikrofon: einfach mitspielen, ohne Auswertung.')}if(scr!=='arhy')return;
  const a=A(),g=bandOut(),t0=a.currentTime+.25,NB=check?4:2,s0=t0+barT,cnt=ts===6?6:ts;for(let b=0;b<cnt;b++)bDrum(g,'c',t0+b*(barT/cnt),b===0?2:1);
  const r={g,raf:0,on:[],useMic};run=r;
  for(let b=0;b<NB;b++)[...P.s].forEach((c,i)=>{const t=s0+b*barT+i*slot;if(!check&&c!=='-')bStrum(g,ch,t,c==='U'?.18:.26,c==='U');if(check&&!useMic&&i%(ts===6?3:2)===0)bDrum(g,'c',t,1)});
  if(useMic){r.sub=e=>{if(e.type==='onset'&&run===r)r.on.push(e.t)};mic.subs.add(r.sub)}
  const endT=s0+NB*barT;let li=-1;const loop=()=>{if(run!==r)return;r.raf=requestAnimationFrame(loop);const now=a.currentTime;if(now>=endT+.15){finish();return}const pos=now-s0;if(pos<0)return;const i=Math.floor((pos%barT)/slot);if(i!==li){li=i;w.querySelectorAll('.a-slot').forEach(e=>e.classList.toggle('cur',+e.dataset.i===i))}};r.raf=requestAnimationFrame(loop);
  const finish=()=>{stop();if(!check||!useMic)return;const tol=Math.min(.09,slot*.4),exp=[];for(let b=0;b<NB;b++)[...P.s].forEach((c,i)=>{if(c!=='-')exp.push({t:s0+b*barT+i*slot,i,hit:false})});let extra=0;
   r.on.filter(t=>t>=s0-tol&&t<=endT).forEach(t=>{const e=exp.find(x=>!x.hit&&Math.abs(x.t-t)<=tol);if(e)e.hit=true;else extra++});
   const hits=exp.filter(e=>e.hit).length,pc=Math.max(0,Math.round(100*hits/(exp.length+extra*.5)));const per=[...P.s].map((c,i)=>{const es=exp.filter(e=>e.i===i);return es.length?es.filter(e=>e.hit).length/es.length:null});
   w.querySelectorAll('.a-slot').forEach((e,i)=>{e.classList.remove('hit','miss');if(per[i]!=null)e.classList.add(per[i]>=.75?'hit':'miss')});
   if(pc>(best[k]||0)){best[k]=pc;save()}checkMiles();
   $('arRes').innerHTML=`<div class="a-after"><b>${pc} % im Takt</b><p class="a-sub">${hits} von ${exp.length} Anschlägen saßen${extra?`, ${extra} kamen zwischendurch dazu`:''}. ${pc>=85?'Sehr sauber. Probier es 5 BPM schneller.':pc>=60?'Gut. Grüne Felder sitzen, rote noch einmal langsam üben.':'Langsamer stellen und die Hand gleichmäßig pendeln lassen, auch bei den Pausen.'}</p></div>`};
  r.tm=setTimeout(()=>{},0)};
 cleanup=stop;draw()}

/* ---------- Akkordwechsel pro Minute ---------- */
const CPAIRS=[['Em','Am'],['C','G'],['G','D'],['Am','C'],['D','A'],['C','Fmaj7'],['G','Em'],['Am','E'],['D','Em'],['C','F']];
function acpm(pair){show('acpm','Wechsel-Test');applyLook();const w=aw('acpm');let pr=pair||st.acpmP||CPAIRS[0],run=null;const H=st.cpm=st.cpm||{};
 const hist=()=>H[pr.join('|')]||[];
 const spark=()=>{const h=hist().slice(-10);if(h.length<2)return '';const mx=Math.max(...h.map(x=>x[1]),10),W=260,Hh=60;const pts=h.map((x,i)=>`${8+i*(W-16)/(h.length-1)},${Hh-6-(x[1]/mx)*(Hh-14)}`).join(' ');return `<svg viewBox="0 0 ${W} ${Hh}" class="a-spark" role="img" aria-label="Verlauf der letzten ${h.length} Tests"><polyline points="${pts}" fill="none" stroke="var(--a1)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${h.map((x,i)=>`<circle cx="${8+i*(W-16)/(h.length-1)}" cy="${Hh-6-(x[1]/mx)*(Hh-14)}" r="3.5" fill="var(--a1)"/>`).join('')}</svg>`};
 const draw=()=>{const h=hist(),b=h.length?Math.max(...h.map(x=>x[1])):0;w.innerHTML=`<div class="a-card"><h2 style="margin:0 0 4px">Akkordwechsel pro Minute</h2><p class="a-sub">Eine Minute lang so oft wie möglich zwischen zwei Griffen wechseln, jeweils einmal anschlagen. Die Zahl ist ein ehrlicher Maßstab für Fortschritt: Wer regelmäßig übt, sieht sie über Wochen steigen.</p>
  <div class="a-filt">${CPAIRS.map(p=>`<button data-p="${p.join('|')}" class="${p.join('|')===pr.join('|')?'on':''}">${chLabel(p[0])} ↔ ${chLabel(p[1])}</button>`).join('')}</div></div>
  <div class="a-card a-cpm"><div class="a-chs two">${pr.map(c=>`<div class="a-ch" data-c="${c}">${achSvg(c)}<b>${esc(chLabel(c))}</b></div>`).join('')}</div>
  <div class="a-cnt"><div class="a-num" id="cpN">${run?run.n:0}</div><div class="a-sub" id="cpT">${b?`Bestwert ${b} · ${h.length} Tests`:'Noch kein Test für dieses Paar'}</div></div>${spark()}
  <div class="a-row"><button class="a-btn big1" id="cpGo">${ic('play')}Minute starten</button><button class="a-btn g" id="cpTap" disabled>Wechsel +1</button></div><p class="a-sub">Mit Mikrofon zählt die App selbst. Ohne Mikrofon tippst du nach jedem Wechsel auf „Wechsel +1“.</p></div>`;
  w.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(run)return;pr=st.acpmP=b.dataset.p.split('|');draw()});w.querySelectorAll('.a-ch[data-c]').forEach(b=>b.onclick=()=>{if(!run){A();strumCh(b.dataset.c)}});
  $('cpGo').onclick=()=>{A();run?stop(true):start()};$('cpTap').onclick=()=>{if(run){run.n++;bump()}}};
 const bump=()=>{const e=$('cpN');if(e){e.textContent=run.n;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}};
 const stop=manual=>{if(!run)return;const r=run;run=null;clearInterval(r.iv);r.tm.forEach(clearTimeout);if(r.sub)mic.subs.delete(r.sub);if(manual){draw();return}
  const k=pr.join('|'),h=H[k]=H[k]||[],was=h.length?Math.max(...h.map(x=>x[1])):0;h.push([today(),r.n]);while(h.length>30)h.shift();save();checkMiles();draw();blip();
  sayAfter(r.n>was&&was?'Die Minute ist um. Neuer Rekord!':'Die Minute ist um.',200);$('cpT').textContent=`${r.n} Wechsel${r.n>was&&was?' · neuer Rekord':''}${was?` · bisher ${was}`:''}`};
 const start=async()=>{hush();const useMic=await mic.start();if(scr!=='acpm')return;const r={n:0,tm:[],last:null,busy:0,left:63};run=r;$('cpGo').innerHTML=ic('stop')+'Abbrechen';$('cpTap').disabled=false;
  const CSx={};pr.forEach(c=>{if(ACHM[c])CSx[c]={nt:ACHM[c].nt}});
  if(useMic){r.sub=e=>{if(e.type!=='onset'||run!==r||r.left>60)return;const n=performance.now();if(n<r.busy)return;r.busy=n+220;r.tm.push(setTimeout(()=>{if(run!==r)return;const h=chordHeard(CSx),[a1,b1]=pr,best=h[a1]>=h[b1]?a1:b1,other=best===a1?b1:a1;if(h[best]<h[other]*1.12)return;
    w.querySelectorAll('.a-ch[data-c]').forEach(e=>e.classList.toggle('on',e.dataset.c===best));if(r.last&&best!==r.last){r.n++;bump()}r.last=best},140))};mic.subs.add(r.sub)}
  const T=()=>{r.left--;const e=$('cpT');if(!e)return;if(r.left>60){e.textContent=`Gleich geht es los: ${r.left-60}`;if(r.left===61)say('Los!',false);else blip();return}e.textContent=`Noch ${r.left} Sekunden`;if(r.left<=0)stop(false)};r.iv=setInterval(T,1000);
  $('cpT').textContent='Gleich geht es los: 3';say('Wechsle so oft du kannst zwischen den beiden Griffen.',false)};
 cleanup=()=>stop(true);draw()}

/* ---------- Theorie in kleinen Häppchen ---------- */
const THEO=[
 {t:'Was ist ein Akkord?',x:['Ein Akkord sind mindestens drei Töne, die zusammen klingen. Auf der Gitarre greifst du sie mit mehreren Fingern und schlägst alle Saiten auf einmal an.','Dur-Akkorde klingen hell und offen, Moll-Akkorde weicher und dunkler. Der Unterschied liegt in einem einzigen Ton, der Terz. Hör dir C-Dur und A-Moll direkt nacheinander an.'],d:[['C-Dur, dann A-Moll',['C','Am']],['G-Dur, dann E-Moll',['G','Em']]]},
 {t:'Warum C, F und G zusammenpassen',x:['Jede Tonart hat eine Tonleiter mit sieben Tönen. In C-Dur sind das C, D, E, F, G, A, H. Baust du auf dem ersten, vierten und fünften Ton je einen Dur-Akkord, entstehen C, F und G.','Zusammen enthalten diese drei Akkorde jeden Ton der Tonleiter. Deshalb lässt sich fast jede Melodie in C-Dur mit ihnen begleiten. Musiker nennen sie Stufe eins, vier und fünf.'],d:[['C, F, G, C',['C','Fmaj7','G','C']]]},
 {t:'Die Vier-Akkorde-Folge',x:['Nimmt man zu den Stufen eins, vier und fünf noch die sechste Stufe dazu, in C-Dur ist das A-Moll, entsteht die berühmteste Folge der Popmusik: C, G, A-Moll, F.','Sehr viele Hits beruhen auf genau dieser Folge oder einer Drehung davon. Im Songbuch findest du sie zum Beispiel bei „Someone You Loved“ und „Hey, Soul Sister“. Wer sie flüssig wechseln kann, kann hunderte Lieder begleiten.'],d:[['C, G, Am, F',['C','G','Am','Fmaj7']],['Dasselbe in G: G, D, Em, C',['G','D','Em','C']]]},
 {t:'Tonarten und Transponieren',x:['Dieselbe Folge klingt in jeder Tonart gleich, nur höher oder tiefer. Stufe eins, fünf, sechs und vier heißen in G-Dur G, D, E-Moll und C.','Das ist praktisch: Passt ein Lied nicht zu deiner Stimme, spielst du dieselbe Folge in einer anderen Tonart. Die Griffe in G-Dur und C-Dur sind auf der Gitarre besonders bequem.'],d:[['In C: C, G, Am, F',['C','G','Am','Fmaj7']],['In G: G, D, Em, C',['G','D','Em','C']]]},
 {t:'Der Kapodaster',x:['Ein Kapodaster drückt alle Saiten in einem Bund herunter, wie ein Finger, der quer liegt. Alles klingt dann höher, die Griffe bleiben gleich.','Mit Kapo im 2. Bund klingt ein G-Griff wie A-Dur. So kannst du viele Lieder in der Originaltonart mit einfachen Griffen spielen. Im Songbuch steht deshalb oft „Kapo 2“ oder „Kapo 4“.'],d:[]},
 {t:'Takt und Anschlag',x:['Die meisten Popsongs stehen im 4/4-Takt: Man zählt 1 und 2 und 3 und 4 und. Die Schlaghand pendelt dabei ständig auf und ab, auch wenn sie nicht jedes Mal die Saiten trifft.','Das ist das Geheimnis eines gleichmäßigen Rhythmus: Abschläge auf den Zahlen, Aufschläge auf dem „und“. Walzer und viele Balladen haben dagegen drei Schläge oder sechs Achtel pro Takt.'],d:[]},
 {t:'Septakkorde und sus-Akkorde',x:['Ein Septakkord hat einen vierten Ton, die Septime. Er klingt nach Bewegung und will weiter. E7 führt zum Beispiel wie von selbst zu A-Moll.','Bei sus-Akkorden wird die Terz durch einen Nachbarton ersetzt. Sie klingen offen und schwebend und lösen sich gern in den normalen Akkord auf, etwa Dsus4 zu D.'],d:[['E7, dann A-Moll',['E7','Am']],['Dsus4, dann D',['Dsus4','D']]]},
 {t:'Barré verstehen',x:['Beim Barré liegt der Zeigefinger quer über mehreren Saiten und übernimmt die Aufgabe des Sattels. Die übrigen Finger greifen eine bekannte Form darüber.','F-Dur ist zum Beispiel die E-Dur-Form, einen Bund höher geschoben, mit dem Zeigefinger als Barré. Deshalb lässt sich ein Barré-Griff verschieben: Jeder Bund höher ist ein Halbton höher. In der Griff-Bibliothek baust du ihn in vier Stufen auf.'],d:[['E-Dur, dann F mit Barré',['E','F6']]]}];
function atheo(){show('atheo','Theorie');applyLook();const w=aw('atheo'),rd=st.theo=st.theo||{};
 w.innerHTML=`<div class="a-card"><h2 style="margin:0 0 4px">Theorie in Häppchen</h2><p class="a-sub">Acht kurze Karten, jede in etwa zwei Minuten gelesen. Verstehen hilft beim Merken und beim Spielen nach Gehör.</p></div>`+THEO.map((c,i)=>`<details class="a-card a-theo" data-i="${i}"><summary><span class="a-tn">${rd[i]?ic('check','s'):i+1}</span><b>${esc(c.t)}</b></summary>${c.x.map(p=>`<p>${esc(p)}</p>`).join('')}${c.d.length?`<div class="a-row">${c.d.map((d,j)=>`<button class="a-btn g" data-d="${i}:${j}">${ic('play')}${esc(d[0])}</button>`).join('')}</div>`:''}</details>`).join('');
 w.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(d.open){rd[d.dataset.i]=today();save();checkMiles()}});
 w.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{A();const [i,j]=b.dataset.d.split(':').map(Number);THEO[i].d[j][1].forEach((c,k)=>strumCh(c,k*1.15,.4))})}

/* ---------- Tipps für den Einstieg ---------- */
const TIPS=[
 ['Fingerkuppen tun weh, das ist normal','In den ersten Wochen drücken die Saiten auf ungewohnte Haut. Mit regelmäßigem Üben bildet sich Hornhaut, oft nach zwei bis drei Wochen. Lieber jeden Tag zehn Minuten als einmal pro Woche eine Stunde. Brennt es stark oder werden die Finger taub, mach Pause. Direkt nach dem Duschen oder Spülen ist die Haut weich, dann lieber später üben.'],
 ['Nicht zu fest drücken','Drück nur so fest, dass der Ton klar klingt. Greif dicht hinter dem Bundstäbchen, dann reicht wenig Kraft. Der Daumen liegt locker hinter dem Hals und klammert nicht.'],
 ['Haltung','Setz dich aufrecht hin, die Gitarre liegt auf dem Oberschenkel, der Hals zeigt leicht nach oben. Schultern locker, das Handgelenk der Greifhand nicht stark abknicken. Kurze Pausen zum Ausschütteln helfen.'],
 ['Realistisch planen','Akkordwechsel fühlen sich oft wochenlang zäh an, und der F-Griff braucht bei vielen Monate. Fortschritt kommt in Schüben. Weil man ihn selbst schlecht spürt, misst die App ihn: Wechsel pro Minute, Tempo-Rekorde und Aufnahmen zum Vergleichen.'],
 ['Die Gitarre selbst','Liegen die Saiten sehr hoch über dem Griffbrett, wird alles schwerer. Ein Gitarrengeschäft kann die Saitenlage meist günstig einstellen. Dünnere Saiten sind am Anfang angenehmer. Und: vor jedem Üben kurz stimmen.']];
function atips(){show('atips','Tipps für den Einstieg');applyLook();st.tipsSeen=1;save();aw('atips').innerHTML=`<div class="a-card"><p class="a-sub" style="margin:0">Erfahrungswerte aus dem Gitarrenunterricht, keine medizinische Beratung.</p></div>`+TIPS.map(([t,x],i)=>`<div class="a-card"><div class="a-k">Tipp ${i+1}</div><h2>${esc(t)}</h2><p>${esc(x)}</p></div>`).join('')+`<button class="a-btn" id="atGo">Zum Übungsplan</button>`;$('atGo').onclick=()=>ahome()}

/* ---------- Familien-Jam: Erwachsene begleiten, das Kind spielt die Melodie ---------- */
function afam(){show('afam','Familien-Jam');applyLook();aw('afam').innerHTML=`<div class="a-card"><h2 style="margin:0 0 4px">Familien-Jam</h2><p class="a-sub">Du spielst die Griffe, dein Kind die Melodie. Die App zählt ein, gibt den Takt vor und zeigt beiden, was dran ist. Tipp: Das Kind kann die Melodie vorher in seinem eigenen Profil im Liederbuch üben.</p></div><div class="a-list">${SONGS.map((x,i)=>{const H=harm(sNotes(x));return `<button class="a-song" data-i="${i}"><span class="a-st"><b>${esc(x.t)}</b><small>Kinderlied</small></span><span class="a-chips sm">${[...new Set(H.bc.map(c=>CHN[H.CH3[c][0]]))].map(c=>`<span>${c}</span>`).join('')}</span></button>`}).join('')}</div>`;
 aw('afam').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{A();duet(SONGS[+b.dataset.i]);setBack(afam)})}

/* ---------- Aufnahmen für Vorher und Nachher (bleiben nur auf diesem Gerät) ---------- */
const RDB={p:null,open(){return this.p||(this.p=new Promise((res,rej)=>{if(!window.indexedDB)return rej(0);const r=indexedDB.open('saitenzoo-rec',1);r.onupgradeneeded=()=>r.result.createObjectStore('rec',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
 async tx(mode,f){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('rec',mode),s=t.objectStore('rec'),q=f(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})},
 all(){return this.tx('readonly',s=>s.getAll()).then(l=>(l||[]).filter(r=>r.pid===(st.id||'p')).sort((a,b)=>a.t-b.t)).catch(()=>[])},put(o){return this.tx('readwrite',s=>s.put(o))},del(id){return this.tx('readwrite',s=>s.delete(id))}};
async function shareRec(r){const ext=/mp4|aac|m4a/.test(r.mime||'')?'m4a':/ogg/.test(r.mime||'')?'ogg':'webm',f=new File([r.blob],`gitarre-${dKey(new Date(r.t))}.${ext}`,{type:r.blob.type||r.mime});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Meine Gitarren-Aufnahme'});return}catch(e){if(e&&e.name==='AbortError')return}}
 const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
let recNow=null;
async function recStart(label){if(recNow)return;if(!(await mic.start())||!window.MediaRecorder){toast('Das Mikrofon ist nicht verfügbar.');return}hush();const ch=[],rc=new MediaRecorder(mic.stream);recNow={rc,t0:Date.now(),label};rc.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
 rc.onstop=async()=>{const blob=new Blob(ch,{type:rc.mimeType||'audio/webm'}),dur=(Date.now()-recNow.t0)/1000;recNow=null;if(dur>2){try{await RDB.put({id:'r'+Date.now(),pid:st.id||'p',t:Date.now(),label,dur,blob,mime:blob.type});st.recN=(st.recN||0)+1;save();toast('Aufnahme gespeichert')}catch(e){toast('Die Aufnahme konnte nicht gespeichert werden.')}}checkMiles();if(scr==='aprog')aprog()};
 rc.start();if(scr==='aprog')aprog();recNow.to=setTimeout(()=>recStop(),60000)}
function recStop(){if(recNow&&recNow.rc.state==='recording'){clearTimeout(recNow.to);recNow.rc.stop()}}

/* ---------- Meilensteine ---------- */
const MILES=[
 ['first','Erste Übung','Der Anfang ist gemacht.',()=>pDays()>=1],
 ['tune','Gitarre gestimmt','Alle sechs Saiten einmal gestimmt.',()=>(st.tuned||[]).length>=6],
 ['plan','Erster Übungsplan','Einen Plan von Anfang bis Ende durchgezogen.',()=>(st.plans||0)>=1],
 ['week','Wochenziel geschafft','In einer Woche so oft geübt wie geplant.',()=>{const W=weekStat();return W.act>=W.goal}],
 ['course','Grundkurs abgeschlossen','Alle acht Lektionen gespielt.',()=>AL.every((a,i)=>(st.astars||{})[i])],
 ['song','Erstes ganzes Lied','Ein Lied aus dem Songbuch bis zum Ende mitgespielt.',()=>Object.values(st.apl||{}).some(p=>p.plays>0)],
 ['ch4','Vier Griffe sitzen','Genug für hunderte Lieder.',()=>Object.keys(st.aknown||{}).length>=4],
 ['ch10','Zehn Griffe sitzen','Eine solide Grundlage.',()=>Object.keys(st.aknown||{}).length>=10],
 ['cpm20','20 Wechsel pro Minute','Akkordwechsel werden flüssig.',()=>Object.values(st.cpm||{}).some(h=>h.some(x=>x[1]>=20))],
 ['cpm40','40 Wechsel pro Minute','Wechsel fast ohne Nachdenken.',()=>Object.values(st.cpm||{}).some(h=>h.some(x=>x[1]>=40))],
 ['bpm100','Tempo 100','Ein Lied sauber mit 100 BPM gespielt.',()=>Object.values(st.apl||{}).some(p=>p.best>=100)],
 ['rhy85','Rhythmus sitzt','Ein Anschlagmuster zu 85 Prozent im Takt.',()=>Object.values(st.arhy||{}).some(v=>v>=85)],
 ['barre','Erster Barré','Ein Barré-Griff sitzt.',()=>['Hm','Fism','F6'].some(known)],
 ['fp','Fingerpicking-Kurs','Alle Lektionen gezupft.',()=>FP.every((a,i)=>(st.fstars||{})[i])],
 ['theo','Theorie durchgelesen','Alle acht Karten gelesen.',()=>Object.keys(st.theo||{}).length>=THEO.length],
 ['rec','Erste Aufnahme','Ein Klang-Foto für später.',()=>!!st.recN],
 ['d30','30 Übungstage','Dranbleiben zahlt sich aus.',()=>pDays()>=30]];
function checkMiles(){if(!st||!isBig())return;const M=st.mile=st.mile||{};let nw=null;MILES.forEach(([k,t,,f])=>{if(!M[k]){let ok=false;try{ok=f()}catch(e){}if(ok){M[k]=today();nw=t}}});if(nw){save();toast('Meilenstein: '+nw);sayAfter('Neuer Meilenstein!',600)}}

/* ---------- Fortschritt ---------- */
async function aprog(){show('aprog','Fortschritt');applyLook();const w=aw('aprog'),W=weekStat(),M=st.mile||{},recs=await RDB.all();if(scr!=='aprog')return;if(recs.length&&!st.recN){st.recN=recs.length;save()}
 const tot=st.ptot||Object.values(st.prac||{}).reduce((a,b)=>a+b,0),cpmB=Math.max(0,...Object.values(st.cpm||{}).flatMap(h=>h.map(x=>x[1]))),bpmB=Math.max(0,...Object.values(st.apl||{}).map(p=>p.best||0)),rhyB=Math.max(0,...Object.values(st.arhy||{}));
 const mx=Math.max(600,...W.sec),bar=(s,i)=>{const h=Math.round(s/mx*70);return `<g><rect x="${8+i*38}" y="${82-h}" width="26" height="${Math.max(2,h)}" rx="5" fill="${s>=120?'var(--a1)':'var(--line)'}"/><text x="${21+i*38}" y="98" text-anchor="middle" font-size="11" font-weight="600" fill="var(--soft)">${['Mo','Di','Mi','Do','Fr','Sa','So'][i]}</text>${s>=60?`<text x="${21+i*38}" y="${76-h}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">${Math.round(s/60)}</text>`:''}</g>`};
 const first=recs[0],last=recs.length>1?recs[recs.length-1]:null,days=first&&last?Math.round((last.t-first.t)/864e5):0;
 const recRow=r=>`<div class="a-recr"><button class="a-btn g sm" data-pl="${r.id}" aria-label="Abspielen">${ic('play')}</button><span class="a-st"><b>${esc(r.label||'Aufnahme')}</b><small>${new Date(r.t).toLocaleDateString('de-DE')} · ${Math.round(r.dur||0)} s</small></span><button class="a-btn g sm" data-sh="${r.id}" aria-label="Teilen oder speichern">${ic('share')}</button><button class="a-btn g sm" data-dl="${r.id}" aria-label="Löschen">${ic('x')}</button></div>`;
 w.innerHTML=`<div class="a-two"><div class="a-card"><div class="a-k">Diese Woche</div><svg viewBox="0 -14 270 118" class="a-wk" role="img" aria-label="Übungsminuten pro Tag">${W.sec.map(bar).join('')}</svg><p class="a-sub">${W.act} von ${W.goal} Übungstagen · ${W.min} Minuten. Ein Tag zählt ab zwei Minuten.</p>
  <label class="a-lab">Wochenziel<select class="a-in" id="apGoal">${[2,3,4,5,6,7].map(n=>`<option value="${n}" ${n===W.goal?'selected':''}>${n} Tage pro Woche</option>`).join('')}</select></label><p class="a-sub">Ein verpasster Tag macht nichts kaputt. Es zählt die Woche, nicht die Serie.</p></div>
  <div class="a-card"><div class="a-k">Kennzahlen</div><div class="a-kpi"><div><b>${Math.round(tot/60)}</b><small>Minuten geübt</small></div><div><b>${pDays()}</b><small>Übungstage</small></div><div><b>${cpmB||'–'}</b><small>Wechsel pro Minute</small></div><div><b>${bpmB||'–'}</b><small>Tempo-Rekord (BPM)</small></div><div><b>${rhyB?rhyB+' %':'–'}</b><small>Rhythmus</small></div><div><b>${Object.keys(st.aknown||{}).length}</b><small>Griffe sicher</small></div></div></div></div>
 <div class="a-card"><div class="a-k">Vorher und nachher</div><p class="a-sub">Nimm heute 30 bis 60 Sekunden auf, zum Beispiel dein Wunschlied, und in ein paar Wochen noch einmal. Den Unterschied hört man oft deutlicher, als man ihn spürt. Aufnahmen bleiben nur auf diesem Gerät, außer du teilst sie.</p>
  ${first&&last?`<div class="a-vs"><div><div class="a-k">Vorher</div>${recRow(first)}</div><div><div class="a-k">Nachher · ${days} Tage später</div>${recRow(last)}</div></div>`:''}
  <div class="a-row"><button class="a-btn" id="apRec">${recNow?ic('stop')+'Aufnahme beenden':ic('rec','red')+'Neue Aufnahme'}</button>${recNow?'<span class="a-sub a-live">Aufnahme läuft …</span>':''}</div>
  ${recs.length>2?`<details><summary class="a-sub">Alle ${recs.length} Aufnahmen</summary>${recs.slice().reverse().map(recRow).join('')}</details>`:recs.length===1?recRow(recs[0]):''}</div>
 <div class="a-card"><div class="a-k">Meilensteine · ${Object.keys(M).length} von ${MILES.length}</div><div class="a-miles">${MILES.map(([k,t,d])=>`<div class="a-mile ${M[k]?'on':''}"><span>${M[k]?ic('check','s'):ic('star','s')}</span><b>${t}</b><small>${M[k]?'Erreicht am '+dTxt(M[k]):d}</small></div>`).join('')}</div></div>`;
 $('apGoal').onchange=e=>{st.set.wgoal=+e.target.value;save();checkMiles();aprog()};
 $('apRec').onclick=()=>{A();if(recNow)recStop();else{const wid=st.wish&&psById(st.wish);recStart(wid?wid.t:'Aufnahme vom '+new Date().toLocaleDateString('de-DE'))}};
 let au=null;const byId=id=>recs.find(r=>r.id===id);
 w.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{const r=byId(b.dataset.pl);if(!r)return;if(au){au.pause();URL.revokeObjectURL(au.src)}au=new Audio(URL.createObjectURL(r.blob));hush();au.play().catch(()=>toast('Abspielen ist in diesem Browser nicht möglich.'))});
 w.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{const r=byId(b.dataset.sh);if(r)shareRec(r)});
 w.querySelectorAll('[data-dl]').forEach(b=>b.onclick=async()=>{if(!b.dataset.c){b.dataset.c=1;b.classList.add('warn');b.setAttribute('aria-label','Wirklich löschen? Nochmal tippen');setTimeout(()=>{delete b.dataset.c;b.classList.remove('warn')},3000);return}await RDB.del(b.dataset.dl);aprog()});
 w.insertAdjacentHTML('beforeend',`<div class="a-card a-note"><div>${ic('prog')}</div><div><b>Fortschritt sichern</b><p class="a-sub">Lernstand, Lieder, Takt-Einstellungen und Wunschlied liegen auf diesem Gerät. Mit einer Sicherungsdatei nimmst du alles auf ein anderes Gerät mit. Mit einem Familienkonto gleicht es sich von selbst ab.</p><div class="a-row"><button class="a-btn g sm2" id="apExp">Als Datei sichern</button><button class="a-btn g sm2" id="apSync">Familienkonto und Laden</button></div></div></div>`);
 $('apExp').onclick=()=>{const b=$('pExp');if(b)b.click()};$('apSync').onclick=()=>{openParents(aprog);setTimeout(()=>{const e=$('acBox');if(e)e.scrollIntoView({block:'center',behavior:'smooth'})},300)};
 cleanup=()=>{if(au)au.pause()};checkMiles()}

function amap(){show('map','Kurs');const as=st.astars=st.astars||{},fs=st.fstars=st.fstars||{},star=(o,i)=>[1,2,3].map(k=>STAR((o[i]||0)>=k)).join('');
 const li=(arr,o,key)=>`<div class="slist">${arr.map((a,i)=>`<button class="big scard" data-${key}="${i}"><span class="anum">${i+1}</span><span class="st2"><b>${esc(a.t)}</b><span class="sst">${star(o,i)}</span></span></button>`).join('')}</div>`;
 $('path').innerHTML=`<div class="a-wrap" style="padding:0 0 120px"><div class="a-card"><div class="a-k">Grundkurs</div><h2>Gitarre lernen: die Basis</h2><p class="a-sub">Acht Lektionen von den leeren Saiten bis zur Liedbegleitung mit vier Akkorden. Die Reihenfolge ist empfohlen, aber frei wählbar. Vorher bitte die Gitarre stimmen.</p></div>${li(AL,as,'al')}
 <div class="a-card"><div class="a-k">Zweiter Weg</div><h2>Fingerpicking</h2><p class="a-sub">Sechs Lektionen, in denen die Finger einzeln zupfen statt zu schlagen: vom Daumen auf den Basssaiten bis zum Wechselbass. Am besten nach dem Grundkurs, wenn die ersten Griffe sitzen. p steht für den Daumen, i, m und a für Zeige-, Mittel- und Ringfinger.</p></div>${li(FP,fs,'fp')}
 <div class="a-card"><div class="a-k">Aufwärmen</div><h2>${FPW.t}</h2><p class="a-sub">Zwei Minuten vor dem Üben: macht die Finger beweglich und trainiert den sauberen Druck hinter dem Bundstäbchen.</p><button class="a-btn" id="amW">${ic('play')}Finger-Lauf starten</button></div></div>`;
 $('path').querySelectorAll('[data-al]').forEach(b=>b.onclick=()=>{A();alIntro(+b.dataset.al)});$('path').querySelectorAll('[data-fp]').forEach(b=>b.onclick=()=>{A();fpIntro(+b.dataset.fp)});$('amW').onclick=()=>{A();fpIntro('w')}}

/* ---------- Rechenaufgabe vor Löschen und Konto ----------
   Halten allein findet ein Kind schnell heraus. Einmal gelöst, bleibt der Elternbereich offen, bis er verlassen wird.
   Ohne Kinderprofile und vor der ersten Einrichtung ist sie nicht nötig. */
const GATED='#pProf [data-x],#pReset,#acSet,#acIn,#acUp,#acFor,#acOut,#acDel,#syCon,#syOff';
const gateOn=()=>!GATE&&hasKids()&&root.profiles.some(p=>p.onb);
function gate(done){let a,b;const q=()=>{a=12+Math.floor(Math.random()*7);b=3+Math.floor(Math.random()*6);$('gaQ').textContent=`${a} × ${b} =`;$('gaIn').value=''};q();$('gaMsg').textContent='';$('gate').hidden=false;$('gaIn').focus({preventScroll:true});
 $('gaF').onsubmit=e=>{e.preventDefault();if(+$('gaIn').value===a*b){GATE=true;$('gate').hidden=true;done()}else{q();$('gaMsg').textContent='Das stimmt nicht ganz. Hier ist eine neue Aufgabe.';$('gaIn').focus({preventScroll:true})}};
 $('gaX').onclick=()=>{$('gate').hidden=true}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest(GATED+',#pkGo');if(!t||t.disabled||!gateOn())return;
 /* Datei laden: nur nötig, wenn vorhandene Profile ersetzt werden */
 if(t.id==='pkGo'&&![...$('pXPick').querySelectorAll('select')].some(s=>s.value==='rep'&&$('pXPick').querySelector(`[data-k="${s.dataset.m}"]`).checked))return;
 e.stopPropagation();e.preventDefault();gate(()=>t.click())},true);

/* ---------- Ansagen mit Ersatz ----------
   Neue Sätze spricht Grady, sobald sie in VIX stehen. Bis dahin nimmt die App den vorhandenen Ersatzsatz (oder schweigt),
   damit nie die Gerätestimme einspringt. */
const hasClip=t=>!ownVoice()||(vDone&&!VB)||t.split(/(?<=[^\d][.!?])\s+/).every(vOk);
const nv=(a,b)=>hasClip(a)?a:b;
const sayV=(a,b)=>{const t=nv(a,b);if(t)say(t,false)};

/* ---------- Mikrofon-Check vor dem Üben ----------
   Einmal am Tag je Gerät, vor dem ersten Lied oder der ersten Lektion: erst kurz Stille (Raumgeräusch), dann die dickste und
   die dünnste Saite. Kommt die Gitarre zu leise an, stellt die App die Empfindlichkeit selbst höher. Überspringen geht immer. */
let MCK={};try{MCK=JSON.parse(localStorage.getItem('saitenzoo-mic'))||{}}catch(e){}
let mckTok=0,mckSub=null;
const mckSave=o=>{MCK=Object.assign({day:today(),at:Date.now()},o);try{localStorage.setItem('saitenzoo-mic',JSON.stringify(MCK))}catch(e){}};
const micDue=()=>!DEMO&&!mic.fail&&st.set.guitar!==3&&MCK.day!==today()&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
function mckX(){mckTok++;if(mckSub){mic.subs.delete(mckSub);mckSub=null}$('mck').hidden=true}
const MCTXT={ok:'Alles gut, die Gitarre kommt klar an.',leise:'Die Gitarre kam zu leise an.',laut:'Im Raum war es zu laut.',blur:'Es kam Schall an, aber kein klarer Ton.',tune:'Die Gitarre klang verstimmt.',skip:'Übersprungen.'};
function mckLast(){const e=$('mckLast');if(!e)return;e.textContent=MCK.res?`Letzter Check am ${new Date(MCK.at).toLocaleDateString('de-DE',{day:'numeric',month:'numeric'})}: ${MCTXT[MCK.res]||''}${MCK.up?' Die Empfindlichkeit wurde dabei auf „Hoch“ gestellt.':''}`:'Auf diesem Gerät gab es noch keinen Check.'}
async function micCheck(next,manual){hush();const from=scr,my=++mckTok,big=isBig(),live=()=>my===mckTok;const ok=await mic.start();if(!live()||scr!==from)return;
 if(!ok){if(manual){$('mckLast').textContent='Das Mikrofon ist nicht verfügbar. Bitte im Browser den Zugriff auf das Mikrofon erlauben.';return}return next()}
 const ov=$('mck'),later=(f,ms)=>setTimeout(()=>{if(live())f()},ms),talking=()=>!!sayWait||speakEnd>performance.now();
 const head=(t,s)=>{$('mcT').textContent=t;$('mcS').textContent=s||''};
 const finish=()=>{mckX();hush();next()};
 let phase='',noise=[],t0=0,quietAt=0,mx=0,got=0,off=[],blur=0,wrong=0,up=false,wait=0,lvl=0,room=0;
 const thrNow=()=>Math.max([0,.008,.004,.002][st.set.sens],mic.floor*3);
 const raise=()=>{if(st.set.sens<3&&mic.floor*3<[0,.008,.004,.002][st.set.sens]){st.set.sens=3;up=true;save();return true}return false};
 const btns=(...b)=>{$('mcR').innerHTML=b.map(([t,,c],i)=>`<button class="big ${c||''}" data-i="${i}">${t}</button>`).join('');$('mcR').querySelectorAll('button').forEach((e,i)=>e.onclick=()=>{A();b[i][1]()})};
 const result=r=>{phase='end';clearTimeout(wait);mckSave({res:r,up});$('mcB').hidden=true;$('mcX').hidden=true;
  $('mcP').innerHTML=`<div class="mc-ani">${TA(r==='ok'?0:r==='laut'?1:r==='tune'?3:2,r==='ok'?'happy':'low')}</div>`;const go=['Trotzdem spielen',finish],again=['Nochmal',()=>begin(),'sun'];
  if(manual)go[0]='Fertig';
  if(r==='ok'){head(big?'Die Gitarre kommt gut an':'Ich höre dich gut!',up?'Die Empfindlichkeit ist jetzt höher eingestellt.':'');$('mcR').innerHTML='';blip();sayV('Jetzt höre ich dich gut!',big?'Gut.':'Super!');const w=()=>talking()?later(w,250):finish();later(w,1500);return}
  if(r==='leise'){head('Noch etwas zu leise','Das Gerät näher an die Gitarre stellen, etwa zwei Handbreit vor das Schallloch.');sayV('Ich höre dich noch zu leise. Stell das Gerät näher an die Gitarre.','Halt die Gitarre etwas näher.')}
  if(r==='blur'){head('Der Ton ist nicht klar','Bluetooth-Kopfhörer abnehmen und, falls vorhanden, die Stimmisolation des Mikrofons ausschalten. Dann eine Saite zupfen und klingen lassen.');sayV('','')}
  if(r==='laut'){head('Hier ist es gerade laut','Fernseher oder Musik leiser machen oder in ein ruhigeres Zimmer gehen.');sayV('Hier ist es gerade ziemlich laut. Such dir einen ruhigeren Platz.','')}
  if(r==='tune'){head('Die Gitarre klingt verstimmt','Erst kurz stimmen, dann erkennt die App die Töne besser.');sayV('Deine Gitarre klingt verstimmt. Erst kurz stimmen, dann spielen wir.','');return btns(['Stimmen',()=>{mckX();tune()},'sun'],go)}
  btns(again,go)};
 /* Saite 0 (dick) oder 5 (dünn): beide Enden der Gitarre müssen ankommen */
 const ask=()=>{const s=got?5:0;phase='str';mx=0;lvl=0;blur=0;wrong=0;$('mcP').innerHTML=gview(s);head(big?`${s?'Hohe e-Saite':'Tiefe E-Saite'} zupfen`:s?'Zupf die dünne Saite unten!':'Zupf die dicke Saite oben!','Einmal zupfen und klingen lassen.');
  say(big?`Zupf die ${SN[s]}.`:s?'Wo ist Elli, die kleine Ente? Sie wohnt auf der dünnen Saite unten.':'Zupf mit dem Daumen die dickste Saite oben.',false);waitFor(0)};
 const waitFor=n=>{clearTimeout(wait);if(talking()){wait=later(()=>waitFor(n),300);return}wait=later(()=>{if(phase!=='str')return;if(n===0){/* nur empfindlicher stellen, wenn leise etwas ankam, nicht bei Stille */if(lvl>Math.max(.0025,room*3))raise();$('mcS').textContent='Etwas kräftiger zupfen.';sayV('Noch ein bisschen lauter!','');return waitFor(1)}result('leise')},n?8000:9000)};
 const begin=()=>{phase='quiet';noise=[];got=0;off=[];t0=performance.now();quietAt=0;$('mcB').hidden=false;$('mcX').hidden=false;$('mcR').innerHTML='';$('mcP').innerHTML=`<div class="mc-ani mc-shh">${TA(2,'calm')}<span>Pssst</span></div>`;head('Kurz ganz leise sein','Die App hört, wie ruhig der Raum ist.');sayV('Psst! Sei kurz ganz leise, ich höre mich im Raum um.','');
  /* Sicherung: kommen keine Messwerte, geht es ohne Check weiter */
  later(()=>{if(phase==='quiet'&&noise.length<10){if(manual)result('blur');else finish()}},16000)};
 mckSub=e=>{if(!live())return;const now=performance.now();if(e.type==='frame'){if(e.muted||talking()){quietAt=0;return}
   $('mcL').style.width=Math.min(100,Math.sqrt(e.rms/.08)*100)+'%';
   if(phase==='quiet'){if(!quietAt)quietAt=now;if(now-quietAt<500)return;noise.push(e.rms);if(now-quietAt>2300&&noise.length>=20){const n=room=med(noise);mic.floor=Math.min(n,.004);if(n>.008)return result('laut');ask()}return}
   if(phase==='str')lvl=Math.max(lvl,e.rms);if(phase==='ring')mx=Math.max(mx,e.rms);return}
  if(e.type!=='pluck'||phase!=='str')return;const s=got?5:0;
  if(!(e.f>0)){if(++blur>=3)result('blur');return}
  let c=cents(e.f,S[s].f);for(const o of [1200,-1200])if(Math.abs(c+o)<=150)c+=o;
  if(Math.abs(c)>150){const i=e.i;if(i>=0&&i!==s&&wrong<3){wrong++;waitFor(0);say(big?`Das war die ${SN[i]}. Gesucht ist die ${SN[s]}.`:`Das war ${S[i].name}. Probier die leuchtende Saite!`,false);return}if(++wrong<3)return waitFor(0)}
  clearTimeout(wait);off.push(Math.abs(c));phase='ring';mx=Math.max(mx,e.peak||0);blip0();later(()=>{/* genug Abstand zur Hörschwelle? Sonst empfindlicher hören */
   if(mx<thrNow()*3&&!raise()&&mx<thrNow()*2)return result('leise');got++;if(got<2)return ask();result(Math.max(...off)>35?'tune':'ok')},700)};
 const blip0=()=>{const p=$('mcP');p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit');buzz(30)};
 mic.subs.add(mckSub);$('mcX').textContent=manual?'Abbrechen':'Überspringen';$('mcX').onclick=()=>{A();if(!manual)mckSave({res:'skip'});finish()};ov.hidden=false;begin()}

/* ---------- Gezielt wiederholen ----------
   st.trb merkt sich je Ton (n:Saite-Feld) und Griff (c:Tabelle:Name), wie sehr er wackelt: daneben +1, getroffen -0,7.
   Ab 2 kommt er vor der nächsten Übung kurz dran. Was wieder sitzt, steht in st.gut für den Wochenblick. */
const tKey=(e,cs)=>typeof e==='number'?`n:${e}-0`:Array.isArray(e)?`n:${e[0]}-${e[1]}`:`c:${cs||'CH'}:${e}`;
const tParse=k=>{const q=k.split(':');return q[0]==='n'?{n:q[1].split('-').map(Number)}:{cs:q[1],ch:q[2]}};
function trbRec(key,ok){if(DEMO)return;const T=st.trb=st.trb||{};let v=T[key];if(!v){if(ok)return;v=T[key]={w:0}}
 if(ok){v.w=Math.max(0,Math.round((v.w-.7)*10)/10);if(v.w<1&&v.weak){const G=st.gut=st.gut||{};G[key]=today();const ks=Object.keys(G).sort((a,b)=>G[a]<G[b]?-1:1);while(ks.length>12)delete G[ks.shift()];delete T[key];return}if(!v.w)delete T[key]}
 else{v.w=Math.min(5,v.w+1);if(v.w>=2){v.weak=1;if(st.gut)delete st.gut[key]}}}
const trbValid=k=>{const x=tParse(k);return x.ch?!!({CH,AC}[x.cs]||{})[x.ch]:x.n[0]>=0&&x.n[0]<6&&x.n[1]<=3};
const trbWeak=(p=st)=>Object.entries(p.trb||{}).filter(([k,v])=>v&&v.w>=2&&trbValid(k)).sort((a,b)=>b[1].w-a[1].w).map(x=>x[0]);
const kindOf=k=>{const x=tParse(k);return x.ch?x.cs:'n'};
const revPick=()=>{const w=trbWeak();return w.filter(k=>kindOf(k)===kindOf(w[0])).slice(0,2)};
const revDue=()=>!DEMO&&!ROUND&&Date.now()-(st.revAt||0)>8*6e4&&trbWeak().length>0;
function tName(k,p=st){const x=tParse(k);if(x.ch)return (x.cs==='CH'?'Griff ':'Akkord ')+({CH,AC}[x.cs][x.ch].t);const [s,f]=x.n;return bigP(p)?NN(x.n)+' ('+S[s].n+'-Saite)':`${S[s].name} (${S[s].n}-Saite)${f?', Feld '+f:''}`}

/* ---------- Tagesrunde für Kinder: ein Tipp, etwa fünf Minuten ----------
   Aufwärmen, was wackelt, etwas Neues, ein Lied. Unterbrochene Runden gehen am selben Tag an der offenen Stelle weiter. */
let ROUND=null;
const roundSt=()=>st.round&&st.round.d===today()?st.round:null,roundToday=()=>!!(roundSt()&&st.round.fin);
const RIC={warm:'<path d="M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v8c0 5-2 8-5.500 8S6 18 4.500 14.500c-.6-1.500 1.400-2.500 2.500-1z"/>',rev:'<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20 3.500v5h-5"/>',neu:'<path d="M12 3.200l2.600 5.600 6 .7-4.500 4.100 1.300 6-5.400-3.100-5.400 3.100 1.300-6L3.400 9.500l6-.7z"/>',lied:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'};
const ric=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${RIC[k]}</svg>`;
function roundHtml(id){const r=roundSt(),fin=r&&r.fin,mid=r&&!r.fin&&r.done.length;return `<button class="big rgo${fin?' fin':''}" id="${id}"><span class="rgi">${['warm','neu','lied'].map(k=>`<i class="${r&&(fin||r.done.includes(k))?'d':''}">${ric(k)}</i>`).join('')}</span><span class="rgt"><b>Tagesrunde</b><small>${fin?'Heute geschafft!':mid?'Weitermachen':'Etwa 5 Minuten'}</small></span></button>`}
function roundBtn(){const b=$('homeRound');if(!b)return;b.innerHTML=roundHtml('goRound');$('goRound').onclick=()=>{A();roundStart()}}
/* Neues: der nächste offene Stein, sonst einer mit den wenigsten Sternen */
function roundNew(){const nx=nextStone();if(nx>=0)return {k:nx,nw:!st.stars[nx]};const best=k=>st.stars[k]||0;
 return {k:SEQ.filter(k=>!L[k].soon&&best(k)&&lstate(k)==='open').reverse().sort((a,b)=>best(a)-best(b))[0]||0,nw:false}}
function roundSong(){if(st.stars[13]||st.stars[14]){const n=id=>(st.songs||{})[id]||0,xm=new Date().getMonth()===11?['stern','jingle']:[],c=SONGS.filter(x=>x.id!=='geb'||isBday());
  const o=[...c].sort((a,b)=>n(a.id)-n(b.id)||(xm.includes(b.id)-xm.includes(a.id))||sNotes(a).length-sNotes(b).length);const all3=n(o[0].id)>=3,x=all3?c[new Date().getDate()%c.length]:o[0];return ()=>runLesson({song:x})}
 const own=[8,...SONG1,25].filter(k=>st.stars[k]);return own.length?()=>runLesson(own[new Date().getDate()%own.length]):()=>runLesson({jam:roundNext})}
function roundSteps(){const nw=roundNew(),w=trbWeak().length?revPick():null,lv=LV.findIndex(v=>v.ks.includes(nw.k));
 const a=[{k:'warm',t:'Aufwärmen',go:()=>warmUp(roundNext)}];
 if(w)a.push({k:'rev',t:'Üben',go:()=>runLesson({rev:w,then:roundNext})});
 const kz=[4,9,19].includes(nw.k);a.push({k:'neu',t:kz?'Konzert':nw.nw?'Etwas Neues':'Noch einmal',say:nw.nw&&!kz,go:()=>{const f=()=>{if(ROUND)lesson(nw.k)};nw.nw&&lv>=0&&!(st.story||{})[lv]?story(lv,f):f()}});
 /* ein Konzert oder Lied als neue Lektion ist schon das Lied des Tages */
 if(!(nw.nw&&[4,8,9,14,19,25,...SONG1].includes(nw.k)))a.push({k:'lied',t:'Ein Lied',go:()=>{sayV('Zum Schluss spielen wir ein Lied.','');const s=roundSong();setTimeout(()=>{if(ROUND)s()},hasClip('Zum Schluss spielen wir ein Lied.')&&st.set.voice?2300:200)}});
 return a}
function roundStart(){if(ROUND)return;hush();const r=roundSt();if(!r||r.fin){st.round={d:today(),done:[]};save()}
 const all=roundSteps(),d=st.round.done,i=all.findIndex(s=>!d.includes(s.k));if(i<0)return roundFin();
 ROUND={steps:all,i};roundBar();say(nv('Deine Tagesrunde beginnt.','Los geht’s!'),false);const my=ROUND;setTimeout(()=>{if(ROUND===my)ROUND.steps[ROUND.i].go()},st.set.voice?2000:300)}
function roundNext(){if(!ROUND)return;$('done').hidden=true;const s=ROUND.steps[ROUND.i],r=roundSt()||(st.round={d:today(),done:[]});if(!r.done.includes(s.k))r.done.push(s.k);save();ROUND.i++;
 if(ROUND.i>=ROUND.steps.length)return roundFin();roundBar();const n=ROUND.steps[ROUND.i],my=ROUND;clearTimeout(afterT);let ms=250;if(n.say&&hasClip('Jetzt kommt etwas Neues.')&&st.set.voice){cutNow=true;say('Jetzt kommt etwas Neues.',false);ms=2100}setTimeout(()=>{if(ROUND===my)n.go()},ms)}
function roundFin(){ROUND=null;roundBar();const r=roundSt()||(st.round={d:today(),done:[]});r.fin=1;const R=st.rnds=st.rnds||{};R[today()]=1;const ks=Object.keys(R).sort();while(ks.length>30)delete R[ks.shift()];save();
 over({end:1,title:'Tagesrunde geschafft!',stars:3,stk:'',again:null,next:home,nx:'Bis morgen!'});jingle();confetti();sayAfter(nE('Das hast du toll gemacht')+' '+nv('Das war deine Tagesrunde!','Für heute bist du fertig.'),700)}
function roundX(){if(!ROUND)return;ROUND=null;roundBar();if(scr==='home')roundBtn()}
function roundBar(){const b=$('rBar');b.hidden=!ROUND;if(ROUND)b.innerHTML=ROUND.steps.map((s,i)=>`<span class="${i<ROUND.i?'d':i===ROUND.i?'c':''}">${ric(s.k)}<b>${s.t}</b></span>`).join('')}

/* ---------- Wochenblick für Eltern: jedes Kind auf einen Blick ---------- */
let wkId=null;
const TIP={open:'Die Saite gemeinsam zeigen und dreimal langsam zupfen.',fret:'Den Finger dicht neben das Metallstäbchen setzen und fest drücken.',ch:'Erst jede Saite einzeln zupfen, dann über alle streichen.'};
function wkBlick(){const box=$('wkPar');if(!box)return;const kids=root.profiles.map((p,i)=>({p,i})).filter(x=>!bigP(x.p)&&!isBlank(x.p));box.hidden=!kids.length;if(!kids.length)return;
 const cur=kids.find(x=>x.p.id===wkId)||kids.find(x=>x.p===st)||kids[0],p=cur.p,n=esc(pname(cur.i)),P=p.prac||{},day=k=>{const d=new Date();return dKey(new Date(d.getFullYear(),d.getMonth(),d.getDate()-k))};
 const w1=[6,5,4,3,2,1,0].map(day),w0=[13,12,11,10,9,8,7].map(day),on=ds=>ds.filter(d=>P[d]>0).length,min=ds=>Math.round(ds.reduce((a,d)=>a+(P[d]||0),0)/60),a1=on(w1),a0=on(w0),m1=min(w1),wk=d=>w1.includes(d),pl=(x,o,m)=>x+' '+(x===1?o:m);
 const good=[],help=[],acc=i=>{const v=(p.acc||{})[i];return v&&v[1]>=8?v[0]/v[1]:null};
 const l3=L.map((l,k)=>k).filter(k=>!L[k].soon&&p.stars[k]===3&&wk(p.day[k]));if(l3.length)good.push('Neu mit drei Sternen: '+l3.slice(-3).map(k=>L[k].t).join(', '));
 const gd=Object.entries(p.gut||{}).filter(([k,d])=>wk(d)&&trbValid(k)).map(x=>x[0]);if(gd.length)good.push('Wackelte und sitzt jetzt: '+gd.slice(-3).map(k=>tName(k,p)).join('; '));
 const sure=S.map((s,i)=>i).filter(i=>acc(i)>=.85);if(sure.length)good.push(sure.length===6?'Trifft alle sechs Saiten sicher':'Sicher auf '+pl(sure.length,'Saite','Saiten')+': '+sure.map(i=>`${S[i].name} (${S[i].n})`).join(', '));
 const rn=Object.keys(p.rnds||{}).filter(wk).length;if(rn)good.push(pl(rn,'Tagesrunde','Tagesrunden')+' geschafft');
 const wkL=trbWeak(p).slice(0,3);wkL.forEach(k=>{const x=tParse(k);help.push([tName(k,p),x.ch?TIP.ch:x.n[1]?TIP.fret:TIP.open])});
 S.forEach((s,i)=>{const v=acc(i);if(v!==null&&v<.7&&help.length<3&&!wkL.includes('n:'+i+'-0'))help.push([`${s.name} (${s.n}-Saite)`,TIP.open])});
 box.innerHTML=`<h2>Wochenblick</h2>${kids.length>1?`<div class="wkk" role="group" aria-label="Kind wählen">${kids.map(x=>`<button type="button" data-w="${esc(x.p.id)}" aria-pressed="${x===cur}">${face(x.p,x.i)}<b>${esc(pname(x.i))}</b></button>`).join('')}</div>`:''}
  <p class="wkh"><b>${a1?`${n} hat an ${a1===1?'einem Tag':a1+' von 7 Tagen'} geübt, zusammen ${m1<1?'unter einer Minute':pl(m1,'Minute','Minuten')}.`:`${n} hat in den letzten 7 Tagen noch nicht geübt.`}</b> ${a0||a1?`In den 7 Tagen davor ${a0?'waren es '+pl(a0,'Tag','Tage'):'gab es keine Übung'}.`:''}</p>
  <div class="wkd" role="img" aria-label="Geübt an ${pl(a1,'Tag','Tagen')}">${w1.map((d,i)=>`<span class="${P[d]>0?'on':''}"><i></i>${i===6?'Heute':['So','Mo','Di','Mi','Do','Fr','Sa'][new Date(d+'T12:00').getDay()]}</span>`).join('')}</div>
  <h3>Das klappt gut</h3>${good.length?`<ul>${good.map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p class="tiny">Hier steht etwas, sobald genug geübt wurde.</p>'}
  <h3>Hier tut Hilfe gut</h3>${help.length?`<ul>${help.map(([a,b])=>`<li><b>${a}:</b> ${b}</li>`).join('')}</ul><p class="tiny">Die App baut diese Stellen von selbst in die nächste Übung ein.</p>`:`<p class="tiny">${a1?'Zurzeit wackelt nichts.':'Eine Tagesrunde dauert etwa fünf Minuten und startet mit einem Tipp auf der Startseite.'}</p>`}`;
 box.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{wkId=b.dataset.w;wkBlick()})}

/* ---------- Offline-Anzeige: liegt alles auf diesem Gerät? ---------- */
const nUrl=()=>'names-grady.mp3?v='+Math.round(NDUR);
const needNames=()=>root.profiles.some(p=>{const n=(p.name||'').trim().toLowerCase();return n&&NAMEN.some(x=>x.toLowerCase()===n)});
const offCan=()=>!!window.caches&&'serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost');
let offT=0,offBusy=false,offMsg='';
async function offState(){if(!offCan())return null;const r={app:false,voice:false,names:true};try{const reg=await navigator.serviceWorker.getRegistration(),c=await caches.open('saitenzoo-'+VER),v=await caches.open('saitenzoo-stimme');
  r.app=!!(reg&&reg.active)&&(await Promise.all(['index.html','app.js','app.css'].map(x=>c.match(x)))).every(Boolean);r.voice=!!await v.match(vUrl());if(needNames())r.names=!!await v.match(nUrl())}catch(e){}r.all=r.app&&r.voice&&r.names;return r}
async function offLoad(){if(offBusy||!offCan())return;offBusy=true;offMsg='';offShow();try{await navigator.serviceWorker.register('sw.js');await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(r,10000))]);
  const v=await caches.open('saitenzoo-stimme');for(const u of [vUrl()].concat(needNames()?[nUrl()]:[]))if(!await v.match(u)){const q=await fetch(u);if(q.status!==200)throw 0;if(!await v.match(u))await v.put(u,q)}
  /* bittet den Browser, den Speicher nicht von selbst zu leeren */
  try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist()}catch(e){}}catch(e){offMsg='Das Laden hat nicht geklappt. Bitte die Internetverbindung prüfen.'}offBusy=false;offShow()}
const OIC={ok:'<path d="M7 18.500h10a4 4 0 0 0 .6-7.950A6 6 0 0 0 6.100 9.800 4.400 4.400 0 0 0 7 18.500z"/><path d="m9.200 13 2.100 2.100 3.700-3.900"/>',no:'<path d="M7 18.500h10a4 4 0 0 0 .6-7.950A6 6 0 0 0 6.100 9.800 4.400 4.400 0 0 0 7 18.500z"/><path d="M12 9.500v5.500M9.700 12.900 12 15.200l2.300-2.300"/>'};
async function offShow(){clearTimeout(offT);if(!['home','ahome','par'].includes(scr))return;const r=await offState(),on=navigator.onLine!==false;
 const ch=document.querySelectorAll('.offc');ch.forEach(e=>{e.hidden=!r;if(!r)return;e.className='offc'+(r.all?' ok':'');e.disabled=r.all||!on;
  e.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${OIC[r.all?'ok':'no']}</svg>${r.all?(on?'Auch ohne Internet bereit':'Kein Internet, alles ist da'):!on?'Kein Internet, es fehlt noch etwas':offBusy||!vDone?'Wird für unterwegs geladen …':'Für unterwegs laden'}`;e.onclick=()=>{A();offLoad()}});
 const b=$('offBox');if(b&&scr==='par'){if(!r)b.innerHTML='<p style="font-size:16px;margin:0">In diesem Browser lässt sich die App nicht für unterwegs speichern.</p>';
  else{const li=(ok,t)=>`<li class="${ok?'ok':''}"><i aria-hidden="true">${ok?'✓':'…'}</i><span>${t}</span><small>${ok?'geladen':'fehlt noch'}</small></li>`;
   b.innerHTML=`<p style="font-size:16px;margin:0 0 8px">${r.all?'Alles liegt auf diesem Gerät. Die App funktioniert auch im Auto oder im Urlaub ohne Netz.':'Noch ist nicht alles auf diesem Gerät. Beim Laden bitte online bleiben.'}</p><ul class="offl">${li(r.app,'App mit Lektionen und Liedern')}${li(r.voice,'Stimme Grady')}${needNames()?li(r.names,'Vornamen'):''}</ul>${r.all?'':`<button class="big sun" id="offGo" style="font-size:18px;min-height:52px;width:100%" ${offBusy||!on?'disabled':''}>${offBusy?'Wird geladen …':on?'Jetzt laden':'Kein Internet'}</button>`}<p class="tiny" style="margin:8px 0 0">${offMsg||'Internet brauchen nur Videos zum Mitspielen und der Abgleich zwischen Geräten.'}</p>`;if($('offGo'))$('offGo').onclick=()=>{A();offLoad()}}}
 if(r&&!r.all&&on){clearTimeout(offT);offT=setTimeout(offShow,4000)}}
addEventListener('online',()=>offShow());addEventListener('offline',()=>offShow());

/* ---------- bindings ---------- */
$('bBack').onclick=()=>back();$('iBack').onclick=()=>back();$('bQuit').onclick=()=>{A();quit()};
$('verTxt').textContent='Version '+VER;$('bReload').onclick=()=>{$('bReload').classList.add('spin');const go=()=>location.reload();try{fetch(location.href.split('#')[0],{cache:'reload'}).then(go,go)}catch(e){go()}};
$('bMe').onclick=menu;$('menu').onclick=e=>{if(e.target===$('menu'))menuX()};document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!$('menu').hidden)menuX();else if(pzOn)pzGo();else if(!$('gate').hidden)$('gate').hidden=true});$('bSay').onclick=()=>{A();cutNow=true;if(curSay)say(curSay)};
document.querySelectorAll('.pzb').forEach(b=>b.onclick=pzOpen);$('pzGo').onclick=pzGo;
[...OVS,'pz','gate'].forEach(k=>{const b=document.createElement('button');b.type='button';b.className='ib mnb';b.setAttribute('aria-label','Menü: Hauptmenü und App beenden');b.innerHTML=HOUSE;b.onclick=menu;$(k).querySelector('.card').prepend(b)});
$('goTune').onclick=()=>{A();tune()};$('goPlay').onclick=()=>{A();map()};$('goStick').onclick=()=>stickers();$('goQuiz').onclick=()=>{A();quiz()};$('goSongs').onclick=()=>{A();songs()};
holdBtn($('bGear'),()=>openParents(home));
document.body.classList.toggle('lefty',st.set.lefty);
loadVoice();loadNameRec();
sbHash().catch(()=>{}).then(syNow);splash(()=>{if(sbRec){parents();return}start()});
}
