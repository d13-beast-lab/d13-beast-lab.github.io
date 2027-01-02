/* D13: role- and tier-aware companion to recorded pairing suggestions.
   No simulated damage ranking, chip optimizer or purchase recommendation. */
window.D13_ADAPTIVE=(()=>{
"use strict";
const {catalog}=window.D13_ASCENSION, labels=window.D13_ASCENSION_LABELS;
const data=window.D13_DATA, by=Object.fromEntries(data.beasts.map(b=>[b.id,b])), pairs=Object.fromEntries(data.pairs.map(q=>[q.a+":"+q.b+":"+q.mode,q]));
const STORAGE="d13-adaptive-v1", langs=["de","en","nb"];
let language="de", state={stages:{},equipment:{}};
try{const saved=JSON.parse(localStorage.getItem(STORAGE)||"null");if(saved&&typeof saved==="object"){if(saved.stages&&typeof saved.stages==="object")state.stages=saved.stages;if(saved.equipment&&typeof saved.equipment==="object")state.equipment=saved.equipment;}}catch{}
const L=(d,e,n)=>[d,e,n][langs.indexOf(language)]??e;
const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const name=id=>by[id]?.name[language==="de"?0:1]??id;
const keyOf=q=>q.a+":"+q.b+":"+q.mode;
const persist=()=>{try{localStorage.setItem(STORAGE,JSON.stringify(state));}catch{}};
const stageOf=id=>{const s=state.stages[id];return s!==null&&s!==undefined&&s!==""&&Number.isInteger(Number(s))&&Number(s)>=0&&Number(s)<=13?Number(s):null;};
const stageLabel=s=>s===null?L("Nicht angegeben","Not specified","Ikke oppgitt"):s===13?"MAX":"+"+s;
const qualities=["unknown","purple","gold","both","ocPurple","ocGold","ocOnly","none"];
const qualityLabel=k=>({
 unknown:L("Nicht angegeben","Not specified","Ikke oppgitt"),
 purple:L("Lila verfügbar","Purple available","Lilla tilgjengelig"),
 gold:L("Gold verfügbar","Gold available","Gull tilgjengelig"),
 both:L("Gold und Lila","Gold and purple","Gull og lilla"),
 ocPurple:L("OC und Lila","OC and purple","OC og lilla"),
 ocGold:L("OC und Gold","OC and gold","OC og gull"),
 ocOnly:L("Nur OC angegeben","Only OC specified","Kun OC oppgitt"),
 none:L("Kein vollständiges Set","No complete set","Intet komplett sett")
})[k]||"";
const equipOf=(q,r)=>{const v=state.equipment[keyOf(q)]?.[r];return qualities.includes(v)?v:"unknown";};
const stageOptions=()=>[["",L("Aufstieg auswählen","Select ascension","Velg oppstigning")],...Array.from({length:14},(_,i)=>[String(i),stageLabel(i)])];
const opts=(entries,val)=>entries.map(([v,t])=>'<option value="'+esc(v)+'"'+(String(v)===String(val??"")?' selected':'')+'>'+esc(t)+'</option>').join("");
const chipName=k=>({K:L("KRIT","CRIT","KRIT"),C:L("KOMBO","COMBO","KOMBO"),G:L("KONTER","COUNTER","KONTRING")})[k];
const seqLabel=seq=>[...new Set(seq)].map(k=>[...seq].filter(x=>x===k).length+" "+chipName(k)).join(" + ");
const modeLabel=m=>({garrison:L("Garnison","Garrison","Garnison"),rally:L("Rallye","Rally","Rally"),defense:L("Unter Beschuss","Under fire","Under beskytning"),field:L("Feldkampf","Open field","Feltkamp")})[m]||m;
const roleLabel=r=>r==="L"?L("Anführer","Leader","Leder"):L("Assistent","Support","Støtte");
/* Curated focus rows reference existing screenshot-transcribed keys. All remaining
   unlocked role effects are accessible in the ascension comparison. */
const F={
 rh:{L:"0:critHit 0:heroRageCrit 1:critNextLeader 2:leaderCritResidual 0:cd",S:"1:critFollow 1:critDefDown 2:activeCritDmg 2:allCritDmg"},
 bl:{L:"2:wildfireAtk 2:wildfireCrit 1:wildfireBase 0:wildfireNext",S:"2:leaderCritBuff 1:critFollow 1:nextCritChance 2:critDmgChance"},
 ash:{L:"2:skillCritBuff 1:chanceBase 0:nextActiveBuff",S:"2:leaderCritBuff 1:critFollow 1:critCurrentChance 2:critDmgChance"},
 lava:{L:"0:critHit 1:critChanceBase 2:leaderCritNext",S:"1:critFollow 1:critDefChance 2:critDmgChance"},
 ki:{L:"0:crit 1:comboFollowNext 1:comboCrit 2:critDetonation 2:leaderDetonationStacks",S:"1:activeFollowChance 1:critComboFollowChance 2:critDetAtkStack 2:critStack"},
 ac:{L:"0:counterBuff 1:detonation 1:counterDetonation 0:noCounterFollow",S:"1:counterDetonation 1:targetDmgTaken 2:counterStack 2:counterLeaderDmg"},
 kong:{L:"0:comboHit 1:comboActiveDmg 0:comboDetonationStack 2:detChargeChance",S:"1:comboFollow 1:detonation 2:comboDmgStack 2:comboStack"},
 pl:{L:"0:corrosion 1:extraActive 2:corrosionComboStack 0:corrosionExtraStack",S:"1:corrosion 1:comboCounterCorrosion 2:corrodedDmg 3:receiveCritCounter"},
 ge:{L:"0:whirlpoolCorrosion 1:whirlpoolChance 2:whirlpoolCombo",S:"1:comboCorrosion 2:leaderComboBuff 2:extraComboChance 1:comboBuff"},
 gc:{L:"1:comboCorrosion 2:comboNextLeaderCombo 2:comboNextLeaderCorrosion",S:"1:comboCorrosion 2:leaderComboBuff 1:targetCritDown 2:comboDmg"},
 mi:{L:"0:nextActiveCombo 2:corrosionCombo 0:corrosion",S:"1:corrosion 1:comboCorrosion 2:corrodedComboDmg"},
 fr:{L:"0:corrodedFollow 1:counterCorrosion 0:corrosionDmg 2:fullSizeAtk 2:fullSizeDmg",S:"1:counterCorrosion 1:leaderCounterCorrosion 2:counterDmgStack 2:corrodedReduction"},
 ot:{L:"1:critHit 2:acidStackChance 2:acidCorrosionDmg 0:acidCrit",S:"1:critCorrosion 1:leaderCritDmg 2:critDmgStack 2:critStack"},
 ga:{L:"0:counterBuff 1:shieldCrit 2:thornShield 2:thornExtraShield 0:base",S:"1:activeFollowChance 1:critCounterChance 2:shieldStrength 2:shieldDmg 2:shieldEndReduction"},
 hu:{L:"0:shieldChance 1:shieldCounter 2:counterShieldChance",S:"1:counterFollow 1:targetComboDown 2:leaderCounterBuff 2:leaderComboBuff 2:counterRefreshChance"},
 gd:{L:"0:shieldChance 2:counterShieldChance 1:shieldedBase",S:"1:counterFollow 2:leaderCounterBuff 2:leaderComboBuff 1:counterDmgChance"},
 sp:{L:"0:counterBuff 2:everyThirdShield 1:shieldCounterDmg",S:"1:shieldChance 1:counterShieldChance 2:shieldStrength 2:shieldDmg"},
 ti:{L:"0:comboHit 0:comboFollowChance 2:hardenAtk 2:hardenDef",S:"1:comboShield 1:shieldActiveDmg 2:leaderShield 2:shieldDamageCap"},
 kn:{L:"0:critHit 0:shieldedBase 2:shieldCritDmg 2:critShield",S:"1:critFollow 1:critShieldChance 2:shieldCrit 2:critDmg"},
 li:{L:"0:baseRally 0:modeDmgStack 0:comboCapFollow 2:critDmgStack",S:"1:comboFollow 1:followCritDmg 2:crit 2:rallyDmg"},
 bu:{L:"0:baseRally 1:critCombo 2:comboDmgStack 3:critMode",S:"1:critFollow 1:targetCounterDown 2:atk 2:rallyDmg"},
 di:{L:"0:baseGarrison 0:modeDmgStack 0:counterCapFollow 2:critDmgStack",S:"1:counterFollow 1:followCritDmg 2:crit 2:garrisonReduction"},
 pa:{L:"0:baseGarrison 1:critCounter 2:counterDmgStack 3:critMode",S:"1:critFollow 1:targetComboDown 2:def 2:garrisonReduction"},
 cp:{L:"0:baseGarrison 1:triggerBase 2:triggerNextActive 3:critMode",S:"1:critFollow 1:targetComboDmgDown 2:def 3:modeTriggerDmg"},
 cb:{L:"0:baseRally 1:triggerBase 2:triggerNextActive 3:comboMode",S:"1:critFollow 1:targetCounterDmgDown 2:atk 3:modeTriggerDmg"}
};
const trigger={
 rh:"K",bl:"K",ash:"K",lava:"K",ki:"KC",ac:"G",kong:"C",pl:"CG",ge:"C",gc:"C",mi:"C",fr:"G",ot:"K",ga:"KG",hu:"G",gd:"G",sp:"G",ti:"C",kn:"K",li:"C",bu:"K",di:"G",pa:"K",cp:"K",cb:"K"
};
const needs=id=>{
 const k=trigger[id]||"";
 if(id==="ki")return L("Aktive Treffer; KRIT oder KOMBO erhöhen ab +5 die Folgechance.","Active hits; CRIT or COMBO increase follow-up chance from +5.","Aktive treff; KRIT eller KOMBO øker oppfølgingssjanse fra +5.");
 if(id==="pl")return L("Aktive Treffer; KOMBO oder KONTER erhöhen ab +5 die Korrosionschance.","Active hits; COMBO or COUNTER increase Corrosion chance from +5.","Aktive treff; KOMBO eller KONTRING øker korrosjonssjanse fra +5.");
 if(id==="ga")return L("Aktive Treffer, KRIT/KONTER und Schildstatus; Buff nur solange Schild aktiv.","Active hits, CRIT/COUNTER and shield state; buff only while shielded.","Aktive treff, KRIT/KONTRING og skjoldstatus; buff kun under skjold.");
 if(id==="sp")return L("Aktive Treffer; KONTER-Verbesserung erst ab +5.","Active hits; COUNTER enhancement starts at +5.","Aktive treff; KONTRING-forbedring fra +5.");
 if(id==="fr")return L("Echte KONTER und das 3-s-Fenster nach Anführer-Skill für verlängerte Korrosion ab +5.","Actual COUNTER and the 3 s window after leader skill for extended Corrosion from +5.","Faktiske KONTRING og 3-sekundersvindu etter lederferdighet for lengre korrosjon fra +5.");
 if(id==="mi")return L("Aktive Treffer und korrodiertes Ziel; KOMBO verstärkt ab +5 die Korrosionschance.","Active hits and corroded target; COMBO enhances Corrosion chance from +5.","Aktive treff og korrodert mål; KOMBO øker korrosjonssjanse fra +5.");
 if(k==="K")return L("Kritische aktive Fertigkeitstreffer des Anführers.","Critical active skill hits by the leader.","Kritiske aktive ferdighetstreff fra lederen.");
 if(k==="C")return L("Tatsächlich ausgelöste KOMBO des Anführers.","Actual COMBO triggers from the leader.","Faktiske KOMBO-utløsere fra lederen.");
 if(k==="G")return L("Tatsächlich ausgelöste KONTER des Anführers; ausreichend eingehende Angriffe nötig.","Actual leader COUNTER triggers; requires enough incoming attacks.","Faktiske KONTRING-utløsere fra lederen; krever nok innkommende angrep.");
 return L("Auslöser im Kampfprotokoll prüfen.","Verify triggers in combat log.","Sjekk utløsere i kamploggen.");
};
const specializedMode=id=>["li","bu","cb"].includes(id)?"rally":["di","pa","cp"].includes(id)?"garrison":null;
function inMode(id,role,i,key,mode){
 if(key==="baseGarrison"||key==="garrisonReduction")return mode==="garrison";
 if(key==="baseRally"||key==="rallyDmg")return mode==="rally";
 if(["scale","comboModeDmg","counterModeDmg"].includes(key))return ["rally","garrison"].includes(mode);
 if(["modeDmgStack","comboCapFollow","counterCapFollow","critMode","comboMode","critModeBuff","comboModeBuff","counterModeBuff","modeTriggerDmg","targetCritDmgDownMode","elementChance","physicalCombo","physicalCounter"].includes(key))return specializedMode(id)===mode;
 return true;
}
function conflict(id,role,i,key,level){
 if(level===null)return false;
 return (id==="rh"&&((role==="L"&&key==="cd"&&level===13)||(role==="S"&&key==="critDefDown"&&level===11)))||
 (id==="bl"&&role==="S"&&((key==="nextCritChance"&&level===5)||(key==="critDmgChance"&&level===12)))||
 (id==="ga"&&role==="L"&&i===0&&key==="base"&&level===13)||
 (id==="ac"&&role==="S"&&key==="counterStack"&&level>=9)||
 (id==="fr"&&role==="L"&&["fullSizeAtk","fullSizeDmg"].includes(key))||
 (["hu","gd"].includes(id)&&role==="S"&&key==="leaderComboBuff")||
 (id==="ki"&&role==="L"&&key==="critDetonation"&&level===0);
}
function getRows(id,role,mode){
 const b=catalog[id];if(!b)return [];
 return (F[id]?.[role]||"").split(" ").filter(Boolean).map(ref=>{
   const [i0,key]=ref.split(":"), i=Number(i0), s=b.skills[i], row=s?.rows.find(r=>r.role===role&&r.key===key);
   return row&&inMode(id,role,i,key,mode)?{i,key,levels:s.levels,values:row.values}:null;
 }).filter(Boolean);
}
const rowLabel=key=>labels[key]?.[langs.indexOf(language)]||key;
function shownValue(id,role,row,index){
 if(index<0||row.values[index]==null)return null;
 const v=String(row.values[index]);
 if(conflict(id,role,row.i,row.key,row.levels[index])||v.includes("?")||/ambiguous/i.test(row.key))return L("Wert ungeklärt – siehe Audit","Value unresolved — see audit","Verdi uavklart – se revisjon");
 const unit=labels[row.key]?.[3]||"";
 return /^\d+(?:\.\d+)?$/.test(v)?Number(v).toLocaleString(language==="de"?"de-DE":language==="nb"?"nb-NO":"en-US",{maximumFractionDigits:2})+(unit==="s"?" s":unit==="%"?" %":unit):v;
}
function effectState(id,role,mode,stage){
 return getRows(id,role,mode).map(row=>{
   const j=stage===null?-1:row.levels.findLastIndex(n=>n<=stage);
   const v=j<0?null:row.values[j], value=shownValue(id,role,row,j);
   const next=stage===null?null:row.levels.findIndex((n,k)=>n>stage&&row.values[k]!=null&&String(row.values[k])!==String(v));
   return {...row,level:j<0?null:row.levels[j],value,raw:v,next:next===null||next<0?null:{level:row.levels[next],value:shownValue(id,role,row,next)}};
 });
}
const conflictText=()=>L("Wert ungeklärt – siehe Audit","Value unresolved — see audit","Verdi uavklart – se revisjon");
function roleState(id,role,q){
 const stage=stageOf(id), list=effectState(id,role,q.mode,stage);
 const heading='<div class="ad-role-name"><strong>'+esc(name(id))+'</strong><span>'+esc(roleLabel(role))+" · "+esc(stageLabel(stage))+'</span></div>';
 if(stage===null)return '<section class="ad-role">'+heading+'<p class="small">'+L("Wähle die tatsächliche Stufe. MAX-Werte werden nicht unterstellt.","Choose the actual tier. MAX is not assumed.","Velg faktisk nivå. MAX antas ikke.")+'</p></section>';
 const missing=r=>r.levels.some((t,k)=>t<=stage&&r.values[k]!=null)?L("Hier nicht separat ausgewiesen","Not separately listed at this tier","Ikke oppført separat på dette nivået"):r.next?L("Noch nicht freigeschaltet","Not unlocked yet","Ikke låst opp ennå"):L("Nicht ausgewiesen","Not listed","Ikke oppført");
 const actual=list.map(r=>'<li><span>'+esc(rowLabel(r.key))+'</span><strong class="'+(r.value===null?"ad-locked":r.value===conflictText()?"ad-unclear":"")+'">'+esc(r.value===null?missing(r):r.value)+'</strong></li>').join("");
 const next=list.filter(r=>r.next&&r.next.value!==conflictText()).sort((a,b)=>(a.raw==null?0:1)-(b.raw==null?0:1)||a.next.level-b.next.level);
 const first=next[0];
 const nextText=first?'<div class="ad-next"><strong>'+L("Nächster ausgewählter Meilenstein","Next selected milestone","Neste valgte milepæl")+' · '+esc(stageLabel(first.next.level))+'</strong><p>'+esc(rowLabel(first.key))+': '+esc(first.next.value)+(first.raw===null?' · '+L("Neue Wirkung","New effect","Ny effekt"):"")+'</p></div>':'<p class="small">'+L("Kein weiterer gesicherter Fokuswert in dieser Auswahl verzeichnet.","No further verified focus value recorded in this selection.","Ingen ytterligere bekreftet fokusverdi registrert i dette utvalget.")+'</p>';
 return '<section class="ad-role">'+heading+'<ul class="ad-effects">'+actual+'</ul>'+nextText+'</section>';
}
function elemental(q){
 if(!["li","di"].includes(q.a)||q.mode!==specializedMode(q.a))return "";
 const st=stageOf(q.a);if(st===null)return "";
 const s=catalog[q.a].skills[3], idx=s.levels.findLastIndex(x=>x<=st);
 if(idx<0)return '<p class="ad-condition">'+L("Elementabhängige passive Fertigkeit ist auf dieser Stufe noch gesperrt.","Element-dependent passive skill is still locked at this tier.","Elementavhengig passiv ferdighet er fortsatt låst på dette nivået.")+'</p>';
 const get=k=>s.rows.find(r=>r.role==="L"&&r.key===k)?.values[idx], chance=get("elementChance"), e=by[q.b].element, m=q.a==="li"?"physicalCombo":"physicalCounter", val=get(m);
 const result=e==="P"?("+"+(val??"—")+" "+chipName(q.a==="li"?"C":"G")):e==="F"?L("Detonation","Detonate","Detonate"):e==="W"?L("Korrosion","Corrosion","Korrosjon"):L("Schild","Shield","Skjold");
 return '<p class="ad-condition"><strong>'+esc(L("Element-Synergie","Element synergy","Elementsynergi"))+':</strong> '+esc(result)+' · '+esc((chance??"—")+" % "+L("Chance pro passendem Anführer-Skill laut Aufstiegsdatensatz","chance per eligible leader skill in ascension data","sjanse per kvalifiserende lederferdighet i nivådata"))+'.</p>';
}
const variants={
 "pa:bl:garrison":["GGGGKK","KKKKKK"],"bu:ki:rally":["CCCCKK","KKKKKK"],"li:ki:rally":["CCCCCC","KKKKKK"],"li:bu:rally":["CCCCCC","KKKKKK"],"di:ga:garrison":["GGGGGG","KKKKGG"]
};
const four=s=>["K","C","G"].filter(k=>[...s].filter(x=>x===k).length>=4);
function chipText(q,r,seq){
 const k=equipOf(q,r);
 if(k==="none"||k==="ocOnly")return '<span class="ad-unclear">'+L("Standardset fehlt; kein Kauf vorgeschrieben.","Standard set missing; no purchase required.","Standardsett mangler; intet kjøp påkrevd.")+'</span> · '+esc(seqLabel(seq))+" ("+L("Vergleichsvorschlag","comparison candidate","sammenligningsforslag")+")";
 const quality=k==="gold"||k==="ocGold"?L("Gold","Gold","Gull"):k==="purple"||k==="ocPurple"?L("Lila","Purple","Lilla"):k==="both"?L("Gold oder Lila","Gold or purple","Gull eller lilla"):L("Qualität offen","Rarity unspecified","Sjeldenhet uavklart");
 return esc(quality+" · "+seqLabel(seq));
}
function trial(q){
 const types=trigger[q.b]||"";
 const stageA=stageOf(q.a),stageB=stageOf(q.b);
 let v=q.trialVariant||variants[keyOf(q)];
 const has=four(q.x).concat(four(q.y));
 if(!v&&stageA!==null&&stageB!==null&&types.length===1&&!has.includes(types)){
   const primary=[...q.x].find(k=>k!==types)||"K";
   v=[types.repeat(4)+primary.repeat(2),q.y];
 }
 if(!v||stageA===null||stageB===null||v[0]===q.x&&v[1]===q.y)return "";
 // Do not propose a new trigger as unlocked when the selected stage is unknown.
 return '<div class="ad-variant"><strong>'+L("Vergleichsvariante – nicht als Sieger bestätigt","Comparison build — no proven winner","Sammenligningsoppsett – ingen bekreftet vinner")+'</strong><p>'+esc(name(q.a))+': '+chipText(q,"L",v[0])+'<br>'+esc(name(q.b))+': '+chipText(q,"S",v[1])+'</p><p class="small">'+L("Nur mit vorhandenen passenden Chips testen; gleiche Stufe, Qualität und Gegner. Mehr KRIT, KOMBO oder KONTER kann trotz sinkendem Grenznutzen einen Folgeangriff ermöglichen, aber nicht garantieren.","Test only with available matching chips; match tier, rarity and enemy. Additional CRIT, COMBO or COUNTER may enable follow-ups despite diminishing returns, but cannot guarantee them.","Test kun med tilgjengelige passende brikker; samme nivå, kvalitet og motstander. Mer KRIT, KOMBO eller KONTRING kan muliggjøre oppfølging tross avtakende nytte, men garanterer den ikke.")+'</p></div>';
}
function results(q){
 const dup=four(q.x).filter(k=>four(q.y).includes(k));
 const a=stageOf(q.a),b=stageOf(q.b);
 const oc=["L","S"].filter(r=>equipOf(q,r).startsWith("oc"));
 return '<div class="ad-note"><strong>'+L("Bedingung der Assistenz","Support condition","Støttebetingelse")+':</strong> '+esc(needs(q.b))+'</div>'+elemental(q)+
 (a!==null&&b!==null?'<p class="small">'+L("Freigeschaltete Werte laut Referenz, kein Nachweis einer tatsächlichen Auslösung. Bedingungen, Gegner, Modus und Gegenangriffe separat beobachten.","Unlocked values per reference, not proof of actual activation. Check conditions, enemy, mode and counters separately.","Opplåste verdier fra referanse, ikke bevis på faktisk utløsning. Sjekk vilkår, motstander, modus og kontringer separat.")+'</p>':"")+
 '<div class="ad-role-grid">'+roleState(q.a,"L",q)+roleState(q.b,"S",q)+'</div>'+
 '<div class="ad-build"><strong>'+L("Vorhandene Standardchips als Referenz","Available standard chips as benchmark","Tilgjengelige standardbrikker som referanse")+'</strong><p>'+esc(name(q.a))+': '+chipText(q,"L",q.x)+'<br>'+esc(name(q.b))+': '+chipText(q,"S",q.y)+'</p>'+
 '<p class="small">'+L("Seltenheit allein bestimmt keine Stärke. Sterne separat berücksichtigen; tatsächlich angezeigte Punkte und Vererbung im Auslöse-Rechner eingeben. Set-Typen und Besitz nicht aus der Seltenheit ableiten.","Rarity alone does not determine strength. Consider stars separately; enter actual ratings and inheritance in the trigger calculator. Rarity does not establish set types or ownership.","Sjeldenhet alene avgjør ikke styrke. Vurder stjerner separat; legg inn faktiske poeng og arv i utløserkalkulatoren. Sjeldenhet fastslår ikke sett eller eierskap.")+'</p>'+
 (dup.length?'<p class="ad-condition">'+L("Gleichartige 4er-Arrays:","Matching 4-piece arrays:","Like 4-dels arrays:")+' '+esc(dup.map(chipName).join(", "))+'. '+L("Wirkung nicht doppelt einrechnen.","Do not count the effect twice.","Ikke tell effekten dobbelt.")+'</p>':"")+
 (oc.length?'<p class="ad-condition">'+L("OC vorhanden: bei dieser Paarung nur als separaten Test gegen das Standardset vergleichen; kein bestätigter Vorteil oder belegtes Doppel-OC.","OC available: compare separately against the standard set in this pairing; no confirmed advantage or proven dual OC.","OC tilgjengelig: sammenlign separat mot standardsett i dette paret; ingen bekreftet fordel eller bevist dobbelt-OC.")+'</p>':'<p class="small">'+L("Kein OC für die Standardvariante erforderlich.","No OC required for the standard variant.","Ingen OC kreves for standardvarianten.")+'</p>')+
 trial(q)+'</div><p class="small"><a href="#lab/skill-reference-audit">'+L("Quellenkonflikte","Source conflicts","Kildekonflikter")+'</a> · <a href="#compare">'+L("Alle Aufstiegswerte vergleichen","Compare all ascension values","Sammenlign alle nivåverdier")+'</a> · '+L("Auslösermodell im nachfolgenden Rechner.","Trigger model in the calculator below.","Utløsermodell i kalkulatoren nedenfor.")+'</p>';
}
function field(q,r){
 const id=r==="L"?q.a:q.b, stage=stageOf(id), k=equipOf(q,r);
 return '<div class="ad-input"><strong>'+esc(name(id))+' · '+esc(roleLabel(r))+'</strong><label>'+L("Aufstieg","Ascension","Oppstigning")+'<select data-ad-stage="'+esc(id)+'" aria-label="'+esc(name(id)+" "+L("Aufstieg","Ascension","Oppstigning"))+'">'+opts(stageOptions(),stage)+'</select></label><label>'+L("Verfügbare Chip-Qualität","Available chip rarity","Tilgjengelig brikkesjeldenhet")+'<select data-ad-equip="'+r+'" aria-label="'+esc(name(id)+" "+L("Chip-Qualität","Chip rarity","Brikkesjeldenhet"))+'">'+opts(qualities.map(v=>[v,qualityLabel(v)]),k)+'</select></label></div>';
}
function summary(q){
 const a=stageOf(q.a),b=stageOf(q.b);
 return a===null&&b===null?L("Aufstieg & Chips prüfen","Check ascension & chips","Sjekk nivå og brikker"):L("Aufstieg & Chips","Ascension & chips","Nivå og brikker")+" · "+(a===null?"—":stageLabel(a))+" / "+(b===null?"—":stageLabel(b));
}
function render(q,lang){
 language=langs.includes(lang)?lang:"de";
 return '<details class="pair-details adaptive-pair" data-adaptive-pair="'+esc(keyOf(q))+'"><summary><span data-ad-summary>'+esc(summary(q))+'</span></summary><div data-ad-body></div></details>';
}
function fill(panel){
 const q=pairs[panel.dataset.adaptivePair];if(!q)return;
 const body=panel.querySelector("[data-ad-body]");
 if(!body)return;
 if(!body.querySelector("[data-ad-result]")){
 body.innerHTML='<p class="small">'+L("Stufen werden je Bestie auf diesem Gerät gespeichert; Chip-Qualität nur für diese Paarung. Unbekannte Stufe bleibt offen.","Tiers are saved per beast on this device; chip rarity for this pairing only. Unknown tier stays unset.","Nivå lagres per beist på denne enheten; brikkesjeldenhet kun for dette paret. Ukjent nivå forblir åpent.")+'</p><div class="ad-input-grid">'+field(q,"L")+field(q,"S")+'</div><div data-ad-result aria-live="polite"></div>';
 }
 body.querySelectorAll("[data-ad-stage]").forEach(el=>{el.value=String(stageOf(el.dataset.adStage)??"");});
 body.querySelectorAll("[data-ad-equip]").forEach(el=>{el.value=equipOf(q,el.dataset.adEquip);});
 body.querySelector("[data-ad-result]").innerHTML=results(q);
 panel.querySelector("[data-ad-summary]").textContent=summary(q);
}
function sync(root,active){
 root.querySelectorAll("[data-adaptive-pair]").forEach(panel=>{
   const q=pairs[panel.dataset.adaptivePair];if(!q)return;
   panel.querySelector("[data-ad-summary]").textContent=summary(q);
   if(panel.open&&panel!==active)fill(panel);
 });
}
function attach(root){
 if(root.dataset.adaptiveBound)return;root.dataset.adaptiveBound="1";
 root.addEventListener("toggle",e=>{const el=e.target;if(el.matches?.("[data-adaptive-pair]")&&el.open)fill(el);},true);
 root.addEventListener("change",e=>{
  const el=e.target, panel=el.closest?.("[data-adaptive-pair]");if(!panel)return;
  const q=pairs[panel.dataset.adaptivePair];if(!q)return;
  if(el.matches("[data-ad-stage]")){
   const id=el.dataset.adStage, v=el.value;
   if(v==="")delete state.stages[id];else if(stageOptions().some(x=>x[0]===v))state.stages[id]=Number(v);
  }else if(el.matches("[data-ad-equip]")){
   const r=el.dataset.adEquip,k=keyOf(q);
   if(["L","S"].includes(r)&&qualities.includes(el.value)){state.equipment[k]={...state.equipment[k],[r]:el.value};}
  }else return;
  persist();fill(panel);sync(root,panel);
 });
}
return {render,attach};
})();