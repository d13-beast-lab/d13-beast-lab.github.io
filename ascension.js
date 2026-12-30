window.D13_compare=(()=>{
const {catalog,thresholds}=window.D13_ASCENSION, labels=window.D13_ASCENSION_LABELS;
const existing=Object.fromEntries(window.D13_DATA.beasts.map(b=>[b.id,b]));
const languages=['de','en','nb']; let lang='de', target;
const L=(d,e,n)=>[d,e,n??e][languages.indexOf(lang)];
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let state={a:'cb',sa:13,b:'bu',sb:7,role:'L',mode:'rally'};
try{const x=JSON.parse(localStorage.getItem('d13ascension')||'null');if(x&&catalog[x.a]&&catalog[x.b])state={...state,...x}}catch{}
const number=x=>Number(x).toLocaleString(lang==='de'?'de-DE':lang==='nb'?'nb-NO':'en-US',{maximumFractionDigits:1});
const stage=n=>Number(n)===13?'MAX':String(n);
const beast=id=>({...existing[id],...catalog[id]});
const name=id=>beast(id).name[lang==='de'?0:1];
const rarity=id=>({legendary:L('Gold','Gold','Gull'),epic:L('Lila','Purple','Lilla'),event:'Event',blue:L('Blau','Blue','Blå'),green:L('Grün','Green','Grønn')})[beast(id).rarity];
const idx=(s,n)=>s.levels.findLastIndex(x=>x<=Number(n));
function value(id,n,i,key,role='L'){
 const s=catalog[id].skills[i], j=idx(s,n);if(j<0)return null;return s.rows.find(r=>r.key===key&&r.role===role)?.values[j]??null;
}
function numeric(v){return v!=null&&/^\d+(\.\d+)?$/.test(v)?Number(v):null}
const vnum=(...args)=>numeric(value(...args));
function direct(id,n,mode){
 const alternate=mode==='rally'?'baseRally':mode==='garrison'?'baseGarrison':null;
 const lead=(alternate?vnum(id,n,0,alternate):null)??vnum(id,n,0,'base');
 const active=vnum(id,n,1,'base');
 const cd=vnum(id,n,0,'cd')??6;
 // If no periodic direct leader component is documented (Mimic Jellyfish), do not turn corrosion into zero DPS.
 return {lead,active,cd,rate:lead==null||active==null?null:lead/cd+active/3,scale:mode==='field'?null:vnum(id,n,2,'scale')};
}
function options(obj,val){
 return Object.entries(obj).map(([v,n])=>'<option value="'+esc(v)+'"'+(String(v)===String(val)?' selected':'')+'>'+esc(n)+'</option>').join('');
}
function select(label,key,opts){return '<label class="ac-control">'+esc(label)+'<select data-asc="'+key+'">'+options(opts,state[key])+'</select></label>'}
const names=()=>Object.fromEntries(Object.keys(catalog).map(id=>[id,name(id)+' · '+rarity(id)+(beast(id).early?' · '+L('Übergang','Early game','Tidlig spill'):'')]));
const stages=()=>Object.fromEntries(Array.from({length:14},(_,n)=>[n,stage(n)]));
const modes=()=>({field:L('Feldkampf','Open field','Feltkamp'),rally:L('Rallye','Rally','Rally'),garrison:L('Garnison','Garrison','Garnison')});
const roles=()=>({L:L('Anführer','Leader','Leder'),S:L('Assistent','Support','Støtte')});
const label=k=>labels[k]?.[languages.indexOf(lang)]??k;
const format=(k,v)=>{
 if(v===null)return '—';
 if(v==='?')return L('Nicht lesbar','Not readable','Ikke lesbar');
 // Units apply to plain numbers only. Composite strings retain the tooltip notation.
 const u=labels[k]?.[3]??'';
 if(numeric(v)!==null)return number(v)+(u==='%'?' %':u==='s'?' s':u);
 return esc(v.trim())+(u==="%"&&!v.includes("%")&&!v.includes("?")?" %":"");
};
function profile(id,n,role){
 const b=beast(id), portrait=b.image?'<img class="ac-portrait" src="'+esc(b.image)+'" alt="">':'';
 return '<article class="ac-profile"><div class="ac-name">'+portrait+'<div><h2>'+esc(name(id))+'</h2><p>'+esc(rarity(id))+(b.mode?' · '+esc(modes()[b.mode]):'')+' · '+L('Aufstieg','Ascension','Oppstigning')+' '+stage(n)+'</p></div></div>'+
 (b.physical&&b.kind==='purple'&&role==='S'&&n<9?'<p class="ac-note">'+L('Der Anführer-ANG/VER-Bonus gilt auf dieser Aufstiegsstufe nur im passenden Spezialmodus.','The leader ATK/DEF bonus at this tier applies only in its matching specialist mode.','Lederens ANG/FOR-bonus på dette trinnet gjelder bare i tilhørende spesialistmodus.')+'</p>':'')+
 (b.early?'<p class="ac-note">'+L('Nur für den Einstieg. Keine langfristige Ausbauempfehlung.','Early-game bridge only. Not a long-term upgrade recommendation.','Kun for tidlig spill. Ikke en langsiktig oppgraderingsanbefaling.')+'</p>':'')+
 b.skills.map((s,i)=>{
 const j=idx(s,n), title=L(['Anführerfertigkeit','Aktive Fertigkeit','Passive Fertigkeit','Passive Fertigkeit'][i],['Leader skill','Active skill','Passive skill','Passive skill'][i],['Lederferdighet','Aktiv ferdighet','Passiv ferdighet','Passiv ferdighet'][i]);
 const rows=s.rows.filter(r=>r.role===role);
 const next=s.levels.find(x=>x>n);
 return '<section class="ac-skill"><div class="ac-skillhead"><h3>'+esc((i+1)+'. '+(lang==='de'?b.titles[i]:title))+'</h3><span>'+ (j<0?L('Gesperrt','Locked','Låst'):L('Stufe','Tier','Trinn')+' '+stage(s.levels[j]))+(next!=null?' · '+L('Nächste','Next','Neste')+' '+stage(next):'')+'</span></div>'+
 (j<0?'<p>'+L('Noch nicht freigeschaltet.','Not unlocked yet.','Ikke låst opp ennå.')+'</p>':rows.filter(r=>r.values[j]!=null).length?'<dl>'+rows.filter(r=>r.values[j]!=null).map(r=>'<div><dt>'+esc(label(r.key))+'</dt><dd>'+format(r.key,r.values[j])+'</dd></div>').join('')+'</dl>':'<p>'+L('Kein freigeschalteter Effekt für diese Rolle.','No unlocked effect for this role.','Ingen opplåst effekt for denne rollen.')+'</p>')+
 (rows.length?'<details><summary>'+L('Alle Aufstiegsstufen','All ascension tiers','Alle oppstigningstrinn')+'</summary><div class="ac-tier">'+s.levels.map((v,k)=>'<div><h4>'+L('Stufe','Tier','Trinn')+' '+stage(v)+'</h4><dl>'+rows.filter(r=>r.values[k]!=null).map(r=>'<div><dt>'+esc(label(r.key))+'</dt><dd>'+format(r.key,r.values[k])+'</dd></div>').join('')+'</dl></div>').join('')+'</div></details>':'')+'</section>';
 }).join('')+'</article>';
}
function compMetric(title,a,b,unit='%',desc=''){
 const val=x=>x==null?'—':number(x)+' '+unit;
 return '<div class="ac-metric"><h3>'+esc(title)+'</h3><div class="ac-metricvals"><span>'+val(a)+'</span><span>'+val(b)+'</span></div>'+
 (a!=null&&b!=null?'<div class="ac-bars"><i style="width:'+Math.max(1,a/Math.max(a,b,1)*100)+'%"></i><i style="width:'+Math.max(1,b/Math.max(a,b,1)*100)+'%"></i></div>':'')+(desc?'<small>'+esc(desc)+'</small>':'')+'</div>';
}
function supportRows(a,b,sa,sb){
 // Compare only like-for-like effects at the same skill index. No addition of unrelated units.
 const result=[];
 for(let i=1;i<4;i++){const A=catalog[a].skills[i],B=catalog[b].skills[i];for(const row of A.rows.filter(r=>r.role==='S')){
 const rb=B.rows.find(r=>r.role==='S'&&r.key===row.key);if(!rb)continue;
 const x=value(a,sa,i,row.key,'S'),y=value(b,sb,i,row.key,'S');if(x!=null&&y!=null)result.push({key:row.key,x,y,i});
 }}
 return result;
}
function result(){
 const {a,b,sa,sb,role,mode}=state, A=direct(a,sa,mode),B=direct(b,sb,mode);
 let html='<div class="ac-result"><h2>'+L('Vergleich im gewählten Einsatz','Comparison in selected mode','Sammenligning i valgt modus')+'</h2><div class="ac-resultnames"><strong>A · '+esc(name(a))+' ('+stage(sa)+')</strong><strong>B · '+esc(name(b))+' ('+stage(sb)+')</strong></div>';
 if(role==='L'){
 html+='<div class="ac-metrics">'+compMetric(L('Anführer: pro regulärem Einsatz','Leader: per regular cast','Leder: per vanlig kast'),A.lead,B.lead,'%',L('Intervall A: '+A.cd+' s · B: '+B.cd+' s','Interval A: '+A.cd+' s · B: '+B.cd+' s','Intervall A: '+A.cd+' s · B: '+B.cd+' s'))+compMetric(L('Aktiv: regulärer Einsatz alle 3 s','Active: regular cast every 3 s','Aktiv: vanlig kast hvert 3. s'),A.active,B.active)+compMetric(L('Nominaler Direkt-Multiplikator pro Sekunde','Nominal direct multiplier per second','Nominell direkte multiplikator per sekund'),A.rate,B.rate,'%/s',L('Nur Grundmultiplikatoren ÷ Intervall; kein realer DPS.','Base multipliers ÷ intervals only; not actual DPS.','Kun grunnmultiplikatorer ÷ intervall; ikke faktisk DPS.'))+(mode!=='field'?compMetric(label('scale'),A.scale,B.scale,'%'): '')+'</div>';
 if(A.rate!=null&&B.rate!=null){
 const higher=A.rate===B.rate?null:A.rate>B.rate?'A':'B';
 const diff=Math.abs(B.rate-A.rate)/Math.max(A.rate,B.rate,1)*100;
 html+='<p class="ac-verdict">'+(higher?L(higher+' hat den höheren nominalen Direkt-Multiplikator. Abstand zum höheren Wert: '+number(diff)+' %.',higher+' has the higher nominal direct multiplier. Gap from the higher value: '+number(diff)+'%.',higher+' har høyere nominell direkte multiplikator. Avstand fra høyeste verdi: '+number(diff)+' %.'):L('Die regulären Direkt-Multiplikatoren sind gleich.','Regular direct multipliers are equal.','Vanlige direkte multiplikatorer er like.'))+'</p>';
 const earliest=Array.from({length:14},(_,n)=>n).find(n=>{const x=direct(b,n,mode);return x.rate!=null&&x.rate>=A.rate&&(A.scale==null||(x.scale!=null&&x.scale>=A.scale))});
 html+='<p>'+ (earliest==null?L('B erreicht den Referenzwert von A in den vergleichbaren Grundwerten bis MAX nicht.','B does not reach A’s comparable baseline by MAX.','B når ikke As sammenlignbare grunnverdi innen MAX.'):L('Rechnerischer Orientierungswert: B erreicht den Direkt-Referenzwert von A'+(A.scale!=null?' und dessen ANG/VER-Obergrenze':'')+' ab Aufstieg '+stage(earliest)+'.','Calculated reference: B reaches A’s direct baseline'+(A.scale!=null?' and ATK/DEF cap':'')+' at ascension '+stage(earliest)+'.','Beregnet referanse: B når As direkte grunnverdi'+(A.scale!=null?' og ANG/FOR-tak':'')+' ved oppstigning '+stage(earliest)+'.'))+'</p>';
 }else html+='<p>'+L('Kein vollständiger Direktvergleich: mindestens eine Anführerfertigkeit ist Korrosion statt direkter Schaden. Siehe Einzelwerte.','No complete direct comparison: at least one leader skill is corrosion rather than direct damage. See individual effects.','Ingen komplett direkte sammenligning: minst én lederferdighet er korrosjon, ikke direkte skade. Se enkelteffekter.')+'</p>';
 }else{
 const rows=supportRows(a,b,sa,sb).filter(r=>r.key==="rallyDmg"?mode==="rally":r.key==="garrisonReduction"?mode==="garrison":r.key==="modeTriggerDmg"||r.key==="targetCritDmgDownMode"?(mode!=="field"&&catalog[a].mode===mode&&catalog[b].mode===mode):true);
 html+=rows.length?'<div class="ac-supportcompare">'+rows.map(r=>'<div><small>'+L('Fertigkeit','Skill','Ferdighet')+' '+(r.i+1)+'</small><h3>'+esc(label(r.key))+'</h3><div class="ac-metricvals"><span>'+format(r.key,r.x)+'</span><span>'+format(r.key,r.y)+'</span></div></div>').join('')+'</div>':'<p>'+L('Keine identischen freigeschalteten Assistenz-Effekte. Unterschiedliche Auslöser lassen sich nicht fair addieren.','No identical unlocked support effects. Different triggers cannot fairly be added.','Ingen identiske opplåste støtteeffekter. Ulike utløsere kan ikke summeres rettferdig.')+'</p>';
 const follow=rows.find(r=>['critFollow','comboFollow','counterFollow'].includes(r.key)&&numeric(r.x)!=null&&numeric(r.y)!=null);
 if(follow){const crossing=Array.from({length:14},(_,n)=>n).find(n=>{const x=vnum(b,n,follow.i,follow.key,'S');return x!=null&&x>=numeric(follow.x)});
 html+='<p class="ac-verdict">'+(crossing==null?L('B erreicht den vergleichbaren Folgeschaden von A nicht bis MAX.','B does not reach A’s matching follow-up multiplier by MAX.','B når ikke As tilsvarende oppfølgingsmultiplikator innen MAX.'):L('Für diesen Folgeschaden erreicht B den Wert von A ab Aufstieg '+stage(crossing)+'. Nur bei gleichem Auslöser vergleichbar.','For this follow-up, B reaches A at ascension '+stage(crossing)+'. Comparable only with the same trigger.','For denne oppfølgingen når B A ved oppstigning '+stage(crossing)+'. Bare sammenlignbart med samme utløser.'))+'</p>';}
 html+='<p>'+L('Nur identische Effekttypen sind oben gegenübergestellt. Prüfe unten, ob Anführer und Gegner die Auslöser tatsächlich liefern.','Only matching effect types are compared above. Check below whether the leader and enemy actually provide the triggers.','Kun like effekttyper sammenlignes ovenfor. Sjekk nedenfor om leder og fiende faktisk gir utløserne.')+'</p>';
 }
 const one=beast(a),two=beast(b);
 html+='<div class="ac-note">'+L('Wechselentscheidung: Das stärker ausgebaute lila Biest nicht allein wegen Gold ersetzen. Erst bei passenden Auslösern, sinnvoller Chip-Vererbung und mindestens vergleichbaren Kampfberichten wechseln.','Switch decision: do not replace a more upgraded purple beast solely because the alternative is gold. Switch after checking triggers, chip inheritance and comparable battle reports.','Byttevalg: Ikke erstatt et bedre oppgradert lilla beist bare fordi alternativet er gull. Bytt etter kontroll av utløsere, brikkearv og sammenlignbare kamprapporter.')+(one.early||two.early?' '+L('Hunde und Wildschweine bleiben reine Übergangslösungen.','Hounds and boars are early-game bridges only.','Hunder og villsvin er bare overgangsløsninger.'):'')+'</div></div>';
 return html+'<div class="ac-profiles">'+profile(a,sa,role)+profile(b,sb,role)+'</div>';
}
function render(root,language,id){
 target=root;lang=language;
 if(id&&catalog[id]&&id!==state.a){state.a=id}
 root.innerHTML='<section class="ac-wrap"><div class="head"><h1>'+L('Bestien-Aufstieg & Vergleich','Beast ascension & comparison','Beistoppstigning og sammenligning')+'</h1><p>'+L('31 Bestien · konkrete Werte aus der Aufstiegsvorschau · unabhängig von der Biest-Levelanzeige.','31 beasts · values from the ascension preview · separate from beast XP level.','31 beist · verdier fra oppstigningsforhåndsvisning · uavhengig av beistets XP-nivå.')+'</p></div><div class="ac-config"><div class="ac-side"><h2>A · '+L('Aktuelles Biest','Current beast','Nåværende beist')+'</h2>'+select(L('Bestie','Beast','Beist'),'a',names())+select(L('Aufstieg','Ascension','Oppstigning'),'sa',stages())+'</div><div class="ac-side"><h2>B · '+L('Alternative','Alternative','Alternativ')+'</h2>'+select(L('Bestie','Beast','Beist'),'b',names())+select(L('Aufstieg','Ascension','Oppstigning'),'sb',stages())+'</div><div class="ac-context">'+select(L('Rolle (beide)','Role (both)','Rolle (begge)'),'role',roles())+select(L('Einsatz','Combat mode','Kampmodus'),'mode',modes())+'<button type="button" class="btn" id="ac-swap">'+L('A ↔ B tauschen','Swap A ↔ B','Bytt A ↔ B')+'</button></div></div><div id="ac-result">'+result()+'</div><section class="ac-method"><h2>'+L('So sind die Werte zu lesen','How to read the values','Slik leses verdiene')+'</h2><p>'+L('Aufstieg 0–12 und MAX (Abzeichen). Jede Fertigkeit hat eigene Freischaltstufen; die zuletzt erreichte Stufe zählt. Ein Gedankenstrich ist kein Nullwert. ? = nicht eindeutige oder nicht lesbare Spielübersetzung. Werte ohne bekannte Einheit werden wie im Tooltip gezeigt.','Ascension 0–12 and MAX (emblem). Each skill has its own unlock tiers; the latest reached tier applies. A dash is not zero. ? = ambiguous or unreadable tooltip. Values without confirmed units retain tooltip notation.','Oppstigning 0–12 og MAX (merke). Hver ferdighet har egne trinn; siste nådde trinn gjelder. En strek er ikke null. ? = uklar eller uleselig tooltip. Verdier uten bekreftet enhet vises som i tooltip.')+'</p><p>'+L('Quelle: D13-Spiel-Screenshots (30.12.2026), verdichtete Fertigkeitsangaben. Kein Kampfsimulator: ANG/VER, Truppenanzahl, Gegner, Elemente, KRIT-/KOMBO-/KONTER-Wahrscheinlichkeit, Korrosion, Schilde, Chips und OC können das Ergebnis ändern. Direkte Fertigkeiten und indirekter Schaden sind getrennt; Status-Schaden kann normalerweise nicht kritisch treffen.','Source: D13 in-game screenshots (30 Dec 2026), condensed skill data. Not a combat simulator: ATK/DEF, troop count, enemy, elements, CRIT/COMBO/COUNTER rates, corrosion, shields, chips and OC may change results. Direct skills and indirect damage are separate; status damage usually cannot crit.','Kilde: D13-skjermbilder fra spillet (30.12.2026), komprimerte ferdighetsdata. Ingen kampsimulator: ANG/FOR, troppeantall, fiende, elementer, CRIT/KOMBO/KONTER-rater, korrosjon, skjold, brikker og OC kan endre resultatet. Direkte ferdigheter og indirekte skade er separate; statusskade kan vanligvis ikke gi CRIT.')+'</p><p>'+L('KOMBO und KONTER können zusätzliche aktive Fertigkeiten unabhängig vom regulären Intervall auslösen (nach Spielregel höchstens einmal pro Sekunde). Teste A/B mit gleichem Gegner, Helden, Truppen, Biest-Level, Chips und Kampfdauer, bevor du Fragmente investierst.','COMBO and COUNTER may trigger extra active skills independently of the regular interval (according to in-game rules, at most once per second). Test A/B with the same enemy, heroes, troops, beast XP level, chips and duration before investing fragments.','KOMBO og KONTER kan utløse ekstra aktive ferdigheter uavhengig av vanlig intervall (ifølge spillreglene høyst én gang per sekund). Test A/B med samme fiende, helter, tropper, beistets XP-nivå, brikker og kampvarighet før du investerer fragmenter.')+'</p></section></section>';
 const refresh=()=>{try{localStorage.setItem('d13ascension',JSON.stringify(state))}catch{}root.querySelector('#ac-result').innerHTML=result()};
 root.querySelectorAll('[data-asc]').forEach(s=>s.onchange=()=>{state[s.dataset.asc]=['sa','sb'].includes(s.dataset.asc)?Number(s.value):s.value;refresh()});
 root.querySelector('#ac-swap').onclick=()=>{[state.a,state.b]=[state.b,state.a];[state.sa,state.sb]=[state.sb,state.sa];render(root,lang);refresh()};
}
return {render,direct,value,supportRows};
})();
