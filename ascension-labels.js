window.D13_ASCENSION_LABELS=(()=>{
const m={};
function put(k,d,e,n,u='%'){m[k]=[d,e,n,u]}
const raw=`base|Fertigkeits-Multiplikator|Skill multiplier|Ferdighetsmultiplikator|%
cd|Intervall|Interval|Intervall|s
baseRally|Multiplikator in Rallye|Multiplier in rally|Multiplikator i rally|%
baseGarrison|Multiplikator in Garnison|Multiplier in garrison|Multiplikator i garnison|%
chanceBase|Chance × erhöhter Multiplikator|Chance × boosted multiplier|Sjanse × økt multiplikator|
critChanceBase|Bei KRIT: Chance × erhöhter Multiplikator|On CRIT: chance × boosted multiplier|Ved CRIT: sjanse × økt multiplikator|
critHit|KRIT für aktuellen Angriff|CRIT for current hit|CRIT for gjeldende angrep|
comboHit|KOMBO für aktuellen Angriff|COMBO for current hit|COMBO for gjeldende angrep|
critNextLeader|Bei KRIT: nächster Anführer-SCH|On CRIT: next leader DMG|Ved CRIT: neste leder-SK|%
heroRageCrit|Je Helden-Wutfertigkeit: KRIT|Per hero rage skill: CRIT|Per helte-raseriferdighet: CRIT|
nextActiveBuff|Chance × nächster aktiver SCH|Chance × next active DMG|Sjanse × neste aktive SK|
wildfireNext|Mit Wildfeuer: nächste 2 aktive Angriffe|With Wildfire: next 2 active attacks|Med Wildfire: neste 2 aktive angrep|
wildfireBase|Multiplikator mit Wildfeuer|Multiplier with Wildfire|Multiplikator med Wildfire|%
nextCritChance|Chance auf KRIT-Bonus für nächste aktive Fertigkeit|Chance of CRIT bonus for next active skill|Sjanse for CRIT-bonus på neste aktive ferdighet|
wildfireAtk|Bei Fertigkeits-KRIT: Wildfeuer-ANG (3 s)|On skill CRIT: Wildfire ATK (3 s)|Ved ferdighets-CRIT: Wildfire ANG (3 s)|%
wildfireCrit|Bei Fertigkeits-KRIT: Wildfeuer-KRIT (3 s)|On skill CRIT: Wildfire CRIT (3 s)|Ved ferdighets-CRIT: Wildfire CRIT (3 s)|
wildfireCritDmg|KRIT mit Wildfeuer: KRIT-SCH|CRIT with Wildfire: CRIT DMG|CRIT med Wildfire: CRIT-SK|%
leaderCritBuff|Nach Anführerfertigkeit: KRIT (3 s)|After leader skill: CRIT (3 s)|Etter lederferdighet: CRIT (3 s)|
leaderComboBuff|Nach Anführerfertigkeit: KOMBO (3 s)|After leader skill: COMBO (3 s)|Etter lederferdighet: KOMBO (3 s)|
leaderCounterBuff|Nach Anführerfertigkeit: KONTER (3 s)|After leader skill: COUNTER (3 s)|Etter lederferdighet: KONTER (3 s)|
critDmgChance|Chance × KRIT-SCH-Bonus|Chance × CRIT DMG bonus|Sjanse × CRIT-SK-bonus|
critCurrentChance|Bei aktivem KRIT: Chance × aktueller SCH|On active CRIT: chance × current DMG|Ved aktiv CRIT: sjanse × gjeldende SK|
skillCritBuff|Bei Fertigkeits-KRIT: KRIT (3 s)|On skill CRIT: CRIT (3 s)|Ved ferdighets-CRIT: CRIT (3 s)|
critDefChance|Bei aktivem KRIT: Chance × Ziel-VER (3 s)|On active CRIT: chance × target DEF (3 s)|Ved aktiv CRIT: sjanse × målets FOR (3 s)|
critDefDown|Bei aktivem KRIT: Ziel-VER sinkt (3 s)|On active CRIT: target DEF decreases (3 s)|Ved aktiv CRIT: målets FOR reduseres (3 s)|%
leaderCritResidual|Anführer-KRIT: Chance × Anteil des verursachten SCH|Leader CRIT: chance × share of damage dealt|Leder-CRIT: sjanse × andel påført SK|
leaderCritNext|Anführer-KRIT: Chance × nächster Anführer-SCH|Leader CRIT: chance × next leader DMG|Leder-CRIT: sjanse × neste leder-SK|
leaderGrassCritDmg|Anführerangriff gegen Gras: KRIT-SCH|Leader attack vs grass: CRIT DMG|Lederangrep mot gress: CRIT-SK|%
shieldHitDmg|Angriff auf Schild: aktueller SCH|Hit shield: current DMG|Treff på skjold: gjeldende SK|%
shieldedEnemyCrit|Bei SCH durch geschütztes Ziel: KRIT (3 s)|When hit by shielded enemy: CRIT (3 s)|Ved treff fra skjermet fiende: CRIT (3 s)|
followNext|Folgeschaden nächste Sekunde|Follow-up next second|Oppfølgingsskade neste sekund|%
leaderCritFollow|Anführer-KRIT: garantierter kritischer Folgeschaden|Leader CRIT: guaranteed critical follow-up|Leder-CRIT: garantert kritisk oppfølging|%
comboFollowNext|KOMBO: Folgeschaden nächste Sekunde|COMBO: follow-up next second|KOMBO: oppfølging neste sekund|%
comboCrit|KOMBO: KRIT|COMBO: CRIT|KOMBO: CRIT|
activeFollowChance|Aktive Fertigkeit: Chance × Folgeschaden|Active skill: chance × follow-up|Aktiv ferdighet: sjanse × oppfølging|
critComboFollowChance|KRIT oder KOMBO: Chance × Folgeschaden|CRIT or COMBO: chance × follow-up|CRIT eller KOMBO: sjanse × oppfølging|
critDetonation|KRIT: Chance × Detonation (1 s)|CRIT: chance × detonation (1 s)|CRIT: sjanse × detonasjon (1 s)|
leaderDetonationStacks|Anführerfertigkeit: Detonationsstapel|Leader skill: detonation stacks|Lederferdighet: detonasjonsstabler|
critDetAtkStack|KRIT/Detonation: ANG je Stapel (3 s, max. 4)|CRIT/detonation: ATK per stack (3 s, max 4)|CRIT/detonasjon: ANG per stabel (3 s, maks 4)|%
critStack|KRIT je Stapel|CRIT per stack|CRIT per stabel|
shieldHitCombo|Anführer trifft Schild: KOMBO (3 s)|Leader hits shield: COMBO (3 s)|Leder treffer skjold: KOMBO (3 s)|
detonationStackDmg|Je Detonationsstapel: aktueller SCH|Per detonation stack: current DMG|Per detonasjonsstabel: gjeldende SK|%
noCounterFollow|Kein KONTER im Zeitraum: Folge|No COUNTER during interval: follow-up|Ingen KONTER i perioden: oppfølging|%
counterDetonation|KONTER: Detonation (1 s)|COUNTER: detonation (1 s)|KONTER: detonasjon (1 s)|%
targetDmgTaken|Ziel erleidet mehr SCH (3 s)|Target takes more DMG (3 s)|Målet tar mer SK (3 s)|%
startAtk|Kampfbeginn: ANG (3 s)|Battle start: ATK (3 s)|Kampstart: ANG (3 s)|%
startDef|Kampfbeginn: VER (3 s)|Battle start: DEF (3 s)|Kampstart: FOR (3 s)|%
counterStack|Bei erlittenem SCH: KONTER je Stapel (max. 5)|When damaged: COUNTER per stack (max 5)|Ved mottatt skade: KONTER per stabel (maks 5)|
counterLeaderDmg|KONTER: Anführer-SCH (6 s)|COUNTER: leader DMG (6 s)|KONTER: leder-SK (6 s)|%
comboDetonationStack|KOMBO: zusätzlicher Detonationsstapel|COMBO: extra detonation stack|KOMBO: ekstra detonasjonsstabel|
comboActiveDmg|KOMBO-ausgelöste aktive Fertigkeit: SCH|COMBO-triggered active skill: DMG|KOMBO-utløst aktiv ferdighet: SK|%
chargeDmgStack|Ladung: aktiver SCH pro Stapel (max. 3)|Charge: active DMG per stack (max 3)|Ladning: aktiv SK per stabel (maks 3)|%
chargeChance|Anführerfertigkeit: Chance auf Ladung|Leader skill: charge chance|Lederferdighet: ladesjanse|%
detChargeChance|Detonation: Chance auf Ladung|Detonation: charge chance|Detonasjon: ladesjanse|%
comboDmgStack|KOMBO-SCH je Stapel (max. 5 sofern nicht angegeben)|COMBO DMG per stack (max 5 unless specified)|KOMBO-SK per stabel (maks 5 hvis ikke angitt)|%
counterDmgStack|KONTER-SCH je Stapel (max. 5 sofern nicht angegeben)|COUNTER DMG per stack (max 5 unless specified)|KONTER-SK per stabel (maks 5 hvis ikke angitt)|%
comboStack|KOMBO je Stapel|COMBO per stack|KOMBO per stabel|
corrosionExtraStack|Aktive Einsätze → zusätzlicher Korrosionsstapel|Active casts → extra corrosion stack|Aktive kast → ekstra korrosjonsstabel|
extraActive|Je so viele aktive Fertigkeiten: zusätzlicher Einsatz|Every this many active casts: extra cast|Etter så mange aktive kast: ekstra kast|
comboCounterCorrosion|KOMBO/KONTER: Chance × Korrosion (3 s)|COMBO/COUNTER: chance × corrosion (3 s)|KOMBO/KONTER: sjanse × korrosjon (3 s)|
corrosionDmgStack|Je Korrosion: SCH-Stapel|Per corrosion: DMG stack|Per korrosjon: SK-stabel|
corrosionComboStack|Je Korrosion: KOMBO-Stapel|Per corrosion: COMBO stack|Per korrosjon: KOMBO-stabel|
corrosionDmgChance|Korrosion: Chance × Rundenschaden|Corrosion: chance × current corrosion round DMG|Korrosjon: sjanse × SK i gjeldende runde|
corrodedActiveDmg|Korrodierter Gegner: aktiver SCH|Corroded enemy: active DMG|Korrodert fiende: aktiv SK|%
corrodedDmg|Korrodierter Gegner: SCH|Corroded enemy: DMG|Korrodert fiende: SK|%
receiveCritCounter|Erlittener KRIT: KONTER|Receiving CRIT: COUNTER|Mottatt CRIT: KONTER|
enemyFireCounter|Gegen Feuer: zusätzlicher KONTER (3 s)|Vs fire: extra COUNTER (3 s)|Mot ild: ekstra KONTER (3 s)|
whirlpool|Strudel (Dauer)|Whirlpool (duration)|Virvel (varighet)|
whirlpoolCorrosion|Korrosion bei bestehendem Strudel|Corrosion with existing whirlpool|Korrosjon med eksisterende virvel|%
whirlpoolChance|Korrosionschance mit Strudel|Corrosion chance with whirlpool|Korrosjonssjanse med virvel|%
whirlpoolAtk|KOMBO/Strudel: ANG (3 s)|COMBO/whirlpool: ATK (3 s)|KOMBO/virvel: ANG (3 s)|%
whirlpoolCombo|KOMBO/Strudel: KOMBO (3 s)|COMBO/whirlpool: COMBO (3 s)|KOMBO/virvel: KOMBO (3 s)|
whirlpoolCorrosionDmg|KOMBO/Strudel: aktueller Korrosions-SCH|COMBO/whirlpool: current corrosion DMG|KOMBO/virvel: gjeldende korrosjons-SK|%
extraComboChance|KOMBO im Zeitfenster: Chance auf extra KOMBO|COMBO in window: chance of extra COMBO|KOMBO i perioden: sjanse for ekstra KOMBO|%
fireReductionAmbiguous|Feuer-Schadensmodifikator (Tooltip unklar)|Fire damage modifier (ambiguous tooltip)|Ildskademodifikator (uklar tooltip)|
fireReductionChance|Feuer: Chance × zusätzlicher Schadensmodifikator|Fire: chance × extra damage modifier|Ild: sjanse × ekstra skademodifikator|
nextActiveCombo|Nächste aktive Fertigkeit: KOMBO|Next active skill: COMBO|Neste aktive ferdighet: KOMBO|
corrosionCombo|Korrosion: KOMBO (3 s)|Corrosion: COMBO (3 s)|Korrosjon: KOMBO (3 s)|
corrodedComboDmg|Korrodierter Gegner: KOMBO-SCH|Corroded enemy: COMBO DMG|Korrodert fiende: KOMBO-SK|%
critDmgAmbiguous|KRIT-SCH-Modifikator (Ziel unklar)|CRIT DMG modifier (unclear target)|CRIT-SK-modifikator (uklart mål)|
enemyFireCombo|Erlittener KRIT gegen Feuer: KOMBO (3 s)|Receiving CRIT vs fire: COMBO (3 s)|Mottatt CRIT mot ild: KOMBO (3 s)|
comboNextLeaderCorrosion|KOMBO: nächste Anführer-Korrosion verstärkt|COMBO: next leader corrosion boost|KOMBO: neste lederkorrosjon styrkes|%
comboNextLeaderCombo|KOMBO: nächster Anführerangriff KOMBO|COMBO: next leader hit COMBO|KOMBO: neste lederangrep KOMBO|
fullSizeBase|Multiplikator bei voller Größe|Multiplier at full size|Multiplikator i full størrelse|%
corrodedFollow|Korrodierter Gegner: Folgeschaden|Corroded enemy: follow-up|Korrodert fiende: oppfølging|%
leaderCounterCorrosion|KONTER nach Anführerfertigkeit: Korrosion (6 s)|COUNTER after leader skill: corrosion (6 s)|KONTER etter lederferdighet: korrosjon (6 s)|
fullSizeAtk|Volle Größe: ANG (6 s)|Full size: ATK (6 s)|Full størrelse: ANG (6 s)|%
fullSizeDmg|Volle Größe: SCH (6 s)|Full size: DMG (6 s)|Full størrelse: SK (6 s)|%
corrodedReduction|Korrodierter Gegner: Schadensreduktion|Corroded enemy: damage reduction|Korrodert fiende: skadereduksjon|%
acidChance|Säure: Korrosionschance (Tooltip unklar)|Acid: corrosion chance (ambiguous)|Syre: korrosjonssjanse (uklar)|
acidStackDmg|Je verbrauchtem Säurestapel: SCH|Per acid stack consumed: DMG|Per brukt syrestabel: SK|%
acidCrit|Verbrauchte Stapel für kritische Korrosion|Consumed stacks for critical corrosion|Brukte stabler for kritisk korrosjon|
acidStackChance|KRIT/Korrosion: Chance auf Säurestapel|CRIT/corrosion: acid stack chance|CRIT/korrosjon: sjanse for syrestabel|%
acidCorrosionDmg|Je Säurestapel: nächster Korrosions-SCH (max. 3)|Per acid stack: next corrosion DMG (max 3)|Per syrestabel: neste korrosjons-SK (maks 3)|%
critDmgStack|KRIT-SCH je Stapel|CRIT DMG per stack|CRIT-SK per stabel|%
thornDamage|Dornen bei erlittenem Angriff (3 s)|Thorns when attacked (3 s)|Torner ved angrep (3 s)|%
counterBuff|KONTER-Bonus (3 s)|COUNTER bonus (3 s)|KONTER-bonus (3 s)|
shieldCrit|Mit Schild: KRIT|With shield: CRIT|Med skjold: CRIT|
shieldedFollow|Mit Schild: erhöhter Folgeschaden|With shield: increased follow-up|Med skjold: økt oppfølging|%
unshieldedShield|Ohne Schild: Schild (3 s)|Without shield: shield (3 s)|Uten skjold: skjold (3 s)|%
critCounterChance|Bei KRIT/KONTER: Auslösechance|On CRIT/COUNTER: trigger chance|Ved CRIT/KONTER: utløsersjanse|%
thornShield|Dornen enden: Schild (3 s)|Thorns expire: shield (3 s)|Torner utløper: skjold (3 s)|%
thornExtraShield|Zusatzschild aus erlittenem Dornenschaden|Extra shield from damage taken during thorns|Ekstra skjold fra mottatt skade under torner|
shieldStrength|Schildstärke|Shield strength|Skjoldstyrke|%
shieldDmg|Mit Schild: SCH|With shield: DMG|Med skjold: SK|%
shieldEndReduction|Schild endet: Schadensreduktion (3 s)|Shield expires: damage reduction (3 s)|Skjold utløper: skadereduksjon (3 s)|%
receiveCorrosionCrit|Erlittene Korrosion: KRIT (3 s)|Receiving corrosion: CRIT (3 s)|Mottatt korrosjon: CRIT (3 s)|
shieldChance|Chance × Schild (3 s)|Chance × shield (3 s)|Sjanse × skjold (3 s)|
shieldStackFollow|Je Schildstapel: Folgeschaden verstärkt|Per shield stack: increased follow-up|Per skjoldstabel: økt oppfølging|
shieldCounter|Mit Schild: KONTER (3 s)|With shield: COUNTER (3 s)|Med skjold: KONTER (3 s)|
counterShieldChance|KONTER: Chance × Schild (3 s)|COUNTER: chance × shield (3 s)|KONTER: sjanse × skjold (3 s)|
shieldStrengthChance|Chance × Schildstärke|Chance × shield strength|Sjanse × skjoldstyrke|
counterRefreshChance|KONTER: Chance auf Erneuerung|COUNTER: refresh chance|KONTER: sjanse for fornyelse|%
corrosionReduction|Korrosions-Schadensreduktion|Corrosion damage reduction|Korrosjonsskadereduksjon|%
shieldedBase|Multiplikator bei aktivem Schild|Multiplier with shield active|Multiplikator med aktivt skjold|%
shieldCounterDmg|KONTER-ausgelöst und Schild: KONTER-SCH|COUNTER-triggered with shield: COUNTER DMG|KONTER-utløst med skjold: KONTER-SK|%
everyThirdShield|Alle 3 Anführerfertigkeiten: Schild|Every third leader skill: shield|Hver tredje lederferdighet: skjold|%
receiveCorrosionCounter|Erlittene Korrosion: KONTER (3 s)|Receiving corrosion: COUNTER (3 s)|Mottatt korrosjon: KONTER (3 s)|
receiveCorrosionLeaderDmg|Erlittene Korrosion: Anführer-SCH (3 s)|Receiving corrosion: leader DMG (3 s)|Mottatt korrosjon: leder-SK (3 s)|%
hardenFollowStack|Je Härten-Stapel: Folgeschaden|Per Harden stack: follow-up DMG|Per Herding-stabel: oppfølgings-SK|%
comboShield|KOMBO: Schild (3 s)|COMBO: shield (3 s)|KOMBO: skjold (3 s)|%
shieldActiveDmg|Mit Schild: aktiver SCH|With shield: active DMG|Med skjold: aktiv SK|%
hardenAtk|Härten je aktiver Fertigkeit: ANG (max. 5)|Harden per active skill: ATK (max 5)|Herding per aktiv ferdighet: ANG (maks 5)|%
hardenDef|Härten je aktiver Fertigkeit: VER (max. 5)|Harden per active skill: DEF (max 5)|Herding per aktiv ferdighet: FOR (maks 5)|%
hardenAmbiguous|Ab 3 Härten-Stapeln: SCH-Modifikator (unklar)|At 3 Harden stacks: damage modifier (unclear)|Ved 3 Herding-stabler: skademodifikator (uklar)|
shieldDamageCap|Bei Schildgewinn: SCH aus Restschild (Obergrenze)|On shield gain: damage from remaining shield (cap)|Ved skjoldgevinst: skade fra gjenværende skjold (tak)|%
leaderShield|Anführerfertigkeit: Schild (3 s)|Leader skill: shield (3 s)|Lederferdighet: skjold (3 s)|%
critShieldChance|Aktiver KRIT: Chance × Schild (3 s)|Active CRIT: chance × shield (3 s)|Aktiv CRIT: sjanse × skjold (3 s)|
shieldCritDmg|Mit Schild bei KRIT: KRIT-SCH|With shield on CRIT: CRIT DMG|Med skjold ved CRIT: CRIT-SK|%
critShield|KRIT: Schild (3 s)|CRIT: shield (3 s)|CRIT: skjold (3 s)|%
scale|Rallye/Garnison: ANG/VER-Zuwachs bis % eigener Attribute|Rally/garrison: ATK/DEF increase capped at % of own attributes|Rally/garnison: ANG/FOR-økning begrenset til % av egne egenskaper|%
modeDmgStack|Im Spezialmodus: je Fertigkeit SCH (max. 10 Stapel)|In specialist mode: per skill DMG (max 10 stacks)|I spesialistmodus: SK per ferdighet (maks 10 stabler)|%
atkStack|Je Anführerfertigkeit: ANG (max. 10 Stapel)|Per leader skill: ATK (max 10 stacks)|Per lederferdighet: ANG (maks 10 stabler)|%
triggerBase|Multiplikator bei KOMBO/KONTER-Auslösung (je Biest)|Multiplier when COMBO/COUNTER triggers (per beast)|Multiplikator ved KOMBO/KONTER-utløsning (per beist)|%
triggerNextActive|KOMBO/KONTER: nächster aktiver SCH|COMBO/COUNTER: next active DMG|KOMBO/KONTER: neste aktive SK|%
elementChance|Im Spezialmodus: Auslösechance je Anführerfertigkeit|In specialist mode: trigger chance per leader skill|I spesialistmodus: utløsersjanse per lederferdighet|%
elementEffect|Partner-Element: Feuer Detonation, Wasser Korrosion, Gras Schild|Support element: fire detonation, water corrosion, grass shield|Støtteelement: ild detonasjon, vann korrosjon, gress skjold|
modeTriggerDmg|KOMBO gegen besetzt / KONTER gegen Rallye: aktueller SCH|COMBO vs occupied / COUNTER vs rally: current DMG|KOMBO mot okkupert / KONTER mot rally: gjeldende SK|%
targetCritDmgDownMode|Passender Spezialangriff: Ziel-KRIT-SCH sinkt (3 s)|Matching specialist attack: target CRIT DMG decreases (3 s)|Relevant spesialangrep: målets CRIT-SK reduseres (3 s)|%
rallyDmg|In Rallye: Anführer-SCH|In rally: leader DMG|I rally: leder-SK|%
garrisonReduction|In Garnison: Anführer-Schadensreduktion|In garrison: leader damage reduction|I garnison: lederens skadereduksjon|%
followCritDmg|Folgeschaden: KRIT-SCH|Follow-up: CRIT DMG|Oppfølging: CRIT-SK|%
hitDmgChance|Chance × aktueller SCH-Bonus|Chance × current DMG bonus|Sjanse × gjeldende SK-bonus|
triggerAtk|Bei passendem Auslöser: ANG (3 s)|On matching trigger: ATK (3 s)|Ved relevant utløser: ANG (3 s)|%
triggerAtkChance|Passender Auslöser: Chance × ANG (3 s)|Matching trigger: chance × ATK (3 s)|Relevant utløser: sjanse × ANG (3 s)|
elementReductionChance|Passender erhaltener Auslöser: Chance × Elementreduktion (3 s)|Matching received trigger: chance × elemental reduction (3 s)|Relevant mottatt utløser: sjanse × elementreduksjon (3 s)|
`;
raw.trim().split('\n').forEach(l=>{const [k,d,e,n,u]=l.split('|');put(k,d,e,n,u??'%')});
const stats={crit:['KRIT','CRIT','CRIT'],combo:['KOMBO','COMBO','KOMBO'],counter:['KONTER','COUNTER','KONTER'],atk:['ANG','ATK','ANG'],def:['VER','DEF','FOR'],dmg:['SCH','DMG','SK']};
for(const [k,v] of Object.entries(stats)){put(k,...v,k==='dmg'||k==='atk'||k==='def'?'%':'');if(['crit','combo','counter'].includes(k)){
 const C=k[0].toUpperCase()+k.slice(1);
 put(k+'Dmg',v[0]+'-SCH',v[1]+' DMG',v[2]+'-SK');
 put(k+'Follow',v[0]+': Folgeschaden',v[1]+': follow-up',v[2]+': oppfølging');
 put(k+'FollowChance',v[0]+': Chance × Folgeschaden',v[1]+': chance × follow-up',v[2]+': sjanse × oppfølging','');
 put(k+'Mode',v[0]+' im Spezialmodus',v[1]+' in specialist mode',v[2]+' i spesialistmodus','');
 put(k+'ModeBuff',v[0]+' im Spezialmodus / beim Angriff',v[1]+' in specialist mode / on hit',v[2]+' i spesialistmodus / ved treff','');
 put(k+'ModeDmg',v[0]+'-SCH in Rallye/Garnison',v[1]+' DMG in rally/garrison',v[2]+'-SK i rally/garnison');
 put(k+'CapFollow',v[0]+' bei max. Stapeln: Folgeschaden',v[1]+' at max stacks: follow-up',v[2]+' ved maks stabler: oppfølging');
 put('physical'+C,'Physischer Assistent: '+v[0]+' (3 s)','Physical support: '+v[1]+' (3 s)','Fysisk støtte: '+v[2]+' (3 s)','');
 put('target'+C+'Down','Ziel-'+v[0]+' sinkt','Target '+v[1]+' decreases','Målets '+v[2]+' reduseres','');
 put('target'+C+'DmgDown','Ziel-'+v[0]+'-SCH sinkt','Target '+v[1]+' DMG decreases','Målets '+v[2]+'-SK reduseres');
 put('trigger'+C+'Down','Bei Spezial-Auslöser: Ziel-'+v[0]+' sinkt (3 s)','On specialist trigger: target '+v[1]+' decreases (3 s)','Ved spesialutløser: målets '+v[2]+' reduseres (3 s)','');
 put('crit'+C,'Bei KRIT: '+v[0]+' (3 s)','On CRIT: '+v[1]+' (3 s)','Ved CRIT: '+v[2]+' (3 s)','');
 put(k+'Corrosion',v[0]+': Korrosion (3 s, außer angegeben)',v[1]+': corrosion (3 s unless specified)',v[2]+': korrosjon (3 s hvis ikke angitt)','%');
 }}
const more=`troopSkill|Entsendet: Truppen-Fertigkeits-SCH|Deployed: troop skill DMG|Utstasjonert: troppenes ferdighets-SK
troopDmg|Entsendet: Truppen-SCH|Deployed: troop DMG|Utstasjonert: troppenes SK
troopReduction|Entsendet: Truppen-SCH-Reduktion|Deployed: troop damage reduction|Utstasjonert: troppenes skadereduksjon
troopSkillReduction|Entsendet: Truppen-Fertigkeits-SCH-Reduktion|Deployed: troop skill damage reduction|Utstasjonert: troppenes ferdighetsskadereduksjon
troopBasic|Entsendet: Truppen-Normalangriff-SCH|Deployed: troop basic attack DMG|Utstasjonert: troppenes normalangreps-SK
troopBasicReduction|Entsendet: Truppen-Normalangriff-SCH-Reduktion|Deployed: troop basic attack reduction|Utstasjonert: troppenes normalangrepsreduksjon
troopCounter|Entsendet: Truppen-KONTER-SCH|Deployed: troop counter DMG|Utstasjonert: troppenes KONTER-SK
troopAtk|Entsendet: Truppen-ANG|Deployed: troop ATK|Utstasjonert: troppenes ANG
leaderDmg|Anführerfertigkeits-SCH|Leader skill DMG|Lederferdighets-SK
activeCritDmg|Aktiver KRIT: KRIT-SCH|Active CRIT: CRIT DMG|Aktiv CRIT: CRIT-SK
allCritDmg|Fertigkeits-KRIT: KRIT-SCH|Skill CRIT: CRIT DMG|Ferdighets-CRIT: CRIT-SK
leaderCritDmg|Anführer-KRIT-SCH|Leader CRIT DMG|Leder-CRIT-SK
corrosion|Korrosion (3 s; Multiplikator bzw. Chance × Multiplikator)|Corrosion (3 s; multiplier or chance × multiplier)|Korrosjon (3 s; multiplikator eller sjanse × multiplikator)
detonation|Detonation (1 s)|Detonation (1 s)|Detonasjon (1 s)
corrosionDmg|Korrosions-SCH|Corrosion DMG|Korrosjons-SK
reduction|Schadensreduktion|Damage reduction|Skadereduksjon
reductionChance|Chance × Schadensreduktion|Chance × damage reduction|Sjanse × skadereduksjon
comboBuff|KOMBO-Bonus (3 s)|COMBO bonus (3 s)|KOMBO-bonus (3 s)|
`;
more.trim().split('\n').forEach(l=>{const [k,d,e,n,u]=l.split('|');put(k,d,e,n,u??'%')});
for(const [el,vs] of Object.entries({Grass:['Gras','grass','gress'],Fire:['Feuer','fire','ild'],Water:['Wasser','water','vann']})){
 const e=el.toLowerCase();
 for(const [key,d,en,no] of [
 ['active','Aktiver SCH','Active DMG','Aktiv SK'],['leader','Anführerangriff: SCH','Leader hit: DMG','Lederangrep: SK'],['nextActive','Nächster aktiver SCH','Next active DMG','Neste aktiv SK'],['nextLeader','Nächster Anführer-SCH','Next leader DMG','Neste leder-SK'],['counter','KONTER-SCH','COUNTER DMG','KONTER-SK']])put(key+el,d+' gegen '+vs[0],en+' vs '+vs[1],no+' mot '+vs[2]);
 put(e+'Reduction','Schadensreduktion gegen '+vs[0],'Damage reduction vs '+vs[1],'Skadereduksjon mot '+vs[2]);
 put(e+'Corrosion','Korrosions-SCH gegen '+vs[0],'Corrosion DMG vs '+vs[1],'Korrosjons-SK mot '+vs[2]);
 put('enemy'+el+'Atk','Gegen '+vs[0]+': ANG bei erhaltenem Spezialangriff (3 s)','Vs '+vs[1]+': ATK on receiving specified hit (3 s)','Mot '+vs[2]+': ANG ved mottatt spesialangrep (3 s)');
 put('enemy'+el+'Def','Gegen '+vs[0]+': VER bei erhaltenem Spezialangriff (3 s)','Vs '+vs[1]+': DEF on receiving specified hit (3 s)','Mot '+vs[2]+': FOR ved mottatt spesialangrep (3 s)');
}
put('counterDmgChance','KONTER: Chance × KONTER-SCH','COUNTER: chance × COUNTER DMG','KONTER: sjanse × KONTER-SK','');
return m;
})();
