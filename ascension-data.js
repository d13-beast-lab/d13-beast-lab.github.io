/* D13: in-game ascension-preview screenshots, December 2026.
   Each skill has its own unlock thresholds. "M" is the final emblem, not a numbered level.
   Rows describe separate effects, never an additive damage prediction. */
window.D13_ASCENSION=(()=>{
const thresholds=[[0,7,13],[0,2,5,8,11],[0,3,6,9,12],[1,4,7,10,13]];
const catalog={};
const add=(id,titles,blocks,extra={})=>{
 catalog[id]={id,titles:titles.split('|'),skills:blocks.map((block,i)=>({levels:thresholds[i],rows:block.trim().split('\n').filter(Boolean).map(line=>{const [role,key,vals]=line.split('|');return {role,key,values:vals.split('/').map(v=>v==='-'?null:v)}})})),...extra};
};
add('rh','Extremer Einfluss|Flammender Hornstoß|Lavaexplosion|Vulkanische Energie',[
`L|base|306/422/476
L|cd|6/6/5
L|critHit|100/100/150
L|heroRageCrit|-/20 (100 max.)/20 (100 max.)
L|troopSkill|2/3/4`,
`L|base|90/120/186/228/282
L|critNextLeader|-/-/10/12/15
S|critFollow|78/104/164/200/248
S|critDefDown|-/-/10/12/15`,
`L|leaderCritResidual|50% × 54%/60% × 62%/70% × 74%/100% × 74%/100% × 92%
S|activeCritDmg|10/14/19/-/-
S|allCritDmg|-/-/-/27/34`,
`L|nextActiveGrass|12/16/20/28/28
L|grassReduction|-/-/-/-/4
S|shieldHitDmg|4.5/5.5/7/10/10
S|critDmg|-/-/-/-/7`]);
add('bl','Höllen-Doppelkill|Feuerschwaden|Siegverfolgung|Flammende Macht',[
`L|base|324/546/720
L|nextActiveBuff|50% × +20%/100% × +20%/100% × +20%
L|wildfireNext|-/-/2 × +25%
L|troopSkill|2/3/4`,
`L|base|90/120/166/204/256
L|wildfireBase|-/-/208/256/320
S|critFollow|76/104/160/196/236
S|nextCritChance|50% × +30/50% × +50/100% × +50/100% × +70/100% × +100`,
`L|wildfireAtk|5/6/8/12/15
L|wildfireCrit|30/50/60/90/110
L|wildfireCritDmg|-/-/-/15/19
S|leaderCritBuff|70/90/120/120/150
S|critDmgChance|-/-/-/50% × +22%/50% × +26%`,
`L|activeGrass|6.5/8.5/10.5/15/15
L|crit|-/-/-/-/40
S|shieldHitDmg|4.5/5.5/7/10/10
S|crit|-/-/-/-/50`]);
add('ash','Aschenüberfall|Verbrennungsklaue|Energieanstieg|Lodernde Kraft',[
`L|base|236/400/526
L|nextActiveBuff|-/50% × +15%/100% × +15%
L|troopSkill|1.5/2/2.5`,
`L|base|64/84/128/154/184
L|chanceBase|-/-/25% × 160%/35% × 192%/50% × 230%
S|critFollow|56/72/112/136/168
S|critCurrentChance|-/-/50% × +10%/50% × +12%/50% × +15%`,
`L|skillCritBuff|20/30/40/60/80
L|critDmg|-/-/-/11/13
S|leaderCritBuff|50/60/80/80/100
S|critDmgChance|-/-/-/50% × +14%/50% × +18%`,
`L|nextActiveGrass|8.5/11.5/14/20/20
L|crit|-/-/-/-/30
S|shieldedEnemyCrit|30/40/50/70/70
S|critDmg|-/-/-/-/5`]);
add('lava','Inferno-Tackle|Hornstoß|Lavakette|Lavakraft',[
`L|base|236/382/490
L|critHit|-/80/100
L|critDmg|-/-/20
L|troopSkill|1.5/2/2.5`,
`L|base|64/84/130/160/196
L|critChanceBase|-/-/50% × 156%/50% × 192%/50% × 236%
S|critFollow|54/72/116/142/176
S|critDefChance|-/-/50% × −6%/75% × −8%/100% × −10%`,
`L|leaderCritNext|50% × +43%/60% × +48%/70% × +57%/100% × +58%/100% × +72%
S|critDmgChance|50% × +7%/50% × +10%/50% × +13%/100% × +19%/100% × +24%`,
`L|leaderGrassCritDmg|9/12/15/21/21
L|crit|-/-/-/-/50
S|shieldHitDmg|3/4/5/7/7
S|crit|-/-/-/-/30`]);
add('ki','Blitzladung|Flammentanz|Staubexplosion|Meteor-Kraft',[
`L|base|322/424/554
L|crit|60/90/130
L|followNext|-/142/202
L|leaderCritFollow|-/-/304
L|troopSkill|3/4/?`,
`L|base|108/144/178/218/274
L|comboFollowNext|-/-/98/120/150
L|comboCrit|-/-/40/50/60
S|activeFollowChance|50% × 112%/50% × 150%/50% × 178%/50% × 202%/50% × 234%
S|critComboFollowChance|-/-/80% × 178%/90% × 202%/100% × 234%`,
`L|critDetonation|50% × 104%/60% × 116%/70% × 136%/100% × 136%/100% × 172%
L|leaderDetonationStacks|2/2/2/2/2
S|critDetAtkStack|3/4/5/5/6
S|critStack|-/-/-/30/40`,
`L|activeGrass|12/15.5/19.5/27/27
L|leaderDmg|-/-/-/-/11
S|shieldHitCombo|50/70/85/120/120
S|dmg|-/-/-/-/8.5`]);
add('ac','Brüllen des Schwarzen Drachen|Klauenschlag des Schwarzen Drachen|Magieverschlingender Drache|Drachentöter-Macht',[
`L|base|344/500/688
L|counterBuff|100?/100/150?
L|detonationStackDmg|-/10 (30 max.)/10 (30 max.)
L|noCounterFollow|-/-/264
L|troopSkill|2/3/4`,
`L|base|100/132/150/184/232
L|detonation|-/-/50% × 80%/50% × 100%/50% × 124%
L|counterDetonation|-/-/100% × 80%/100% × 100%/100% × 124%
S|counterDetonation|86/114/170/204/248
S|targetDmgTaken|-/-/10/12/15`,
`L|startAtk|7/9/11/14/18
L|startDef|4/5/6/8/10
L|counterDmg|5/6/9/13/16
L|leaderDmg|-/-/-/13/16
S|counterStack|20/25/30/35/40
S|counterLeaderDmg|-/-/-/24/30`,
`L|activeGrass|8.5/11/14/20/20
L|counter|-/-/-/-/70
S|enemyGrassAtk|10/13/16/22/22
S|counterDmg|-/-/-/-/17.5`]);
add('kong','Hohlschlag|Schmetternder Schlag|Energie Diffusion|Titanen Kraft',[
`L|base|336/534/658
L|comboHit|100/100/150
L|detonation|-/50% × 106%/50% × 132%
L|comboDetonationStack|-/-/1
L|troopSkill|2/3/4`,
`L|base|100/132/154/188/236
L|comboHit|-/-/45/50/65
L|comboActiveDmg|-/-/20/20/20
S|comboFollow|86/114/158/194/244
S|detonation|-/-/50% × 56%/50% × 68%/50% × 86%`,
`L|chargeDmgStack|10/14/19/26/34
L|chargeChance|60/80/100/100/100
L|detChargeChance|-/-/-/100/100
S|comboDmgStack|4/5/7/10/13
S|comboStack|-/-/-/10/10`,
`L|nextLeaderGrass|9.5/13/16/22/22
L|crit|-/-/-/-/70
S|enemyGrassAtk|9.5/12.5/15.5/21.5/21.5
S|reduction|-/-/-/-/5`]);
add('pl','Giftige Flut|Unsichtbare Peitsche|Stechecho|Abgründige Macht',[
`L|base|258/352/420
L|corrosion|60% × 246%/100% × 354%/100% × 504%
L|corrosionExtraStack|-/-/12 → +1 (2 max.)
L|troopBasic|6/8/10`,
`L|base|86/108/136/154/174
L|corrosion|40% × 54%/50% × 72%/50% × 120%/60% × 144%/70% × 180%
L|extraActive|-/-/6/6/6
S|corrosion|50% × 120%/50% × 156%/50% × 204%/50% × 228%/50% × 276%
S|comboCounterCorrosion|-/-/80% × 204%/90% × 228%/100% × 276%`,
`L|corrosionDmgStack|+1% (5 max.)/+1% (6 max.)/+2% (8 max.)/+2% (10 max.)/+2% (12 max.)
L|corrosionComboStack|10 (50 max.)/10 (60 max.)/20 (80 max.)/20 (100 max.)/20 (120 max.)
L|corrosionDmgChance|-/-/-/25% × +20%/25% × +37%
S|corrodedActiveDmg|10/14/19/-/-
S|corrodedDmg|-/-/-/27/33`,
`L|fireCorrosion|7.5/10/12.5/18/18
L|fireReduction|-/-/-/-/5
S|receiveCritCounter|25/35/45/60/60
S|enemyFireCounter|40/55/70/90/90
S|reduction|-/-/-/-/10`]);
add('ge','Tödlicher Griff|Zangenschlag|Strudel Domäne|Sturzflutartige Kraft',[
`L|base|134/294/350
L|corrosion|204/294/420
L|whirlpool|-/3s/3s
L|whirlpoolCorrosion|-/-/504
L|troopBasic|4/6/8`,
`L|base|70/86/130/152/180
L|corrosion|40% × 48%/50% × 60%/50% × 102%/60% × 120%/70% × 150%
L|whirlpoolChance|60/70/100/100/100
S|comboCorrosion|84/108/168/216/264
S|comboBuff|-/-/30/40/50`,
`L|whirlpoolAtk|5/6/8/12/15
L|whirlpoolCombo|30/50/60/90/110
L|whirlpoolCorrosionDmg|-/-/-/15/19
S|leaderComboBuff|70/90/120/120/150
S|extraComboChance|-/-/-/20/30`,
`L|fireCorrosion|6.5/8.5/10.5/15/15
L|combo|-/-/-/-/40
S|fireReductionAmbiguous|−3%/−4%/−5%/−7%/−14%?
S|fireReductionChance|50% × −2.5%/50% × −3.5%/50% × −4.5%/50% × −6%/-`]);
add('mi','Giftbad|Fließende Peitsche|Phantom nachahmen|Gezeitenkraft',[
`L|corrosion|240/372/444
L|nextActiveCombo|-/100/100
L|corrosionDmg|-/-/15
L|troopBasic|3/4/5`,
`L|base|50/64/88/98/108
L|corrosion|40% × 36%/50% × 42%/50% × 72%/60% × 84%/70% × 108%
L|targetCritDmgDown|-/-/3/4/5
S|corrosion|50% × 72%/50% × 96%/50% × 120%/50% × 132%/50% × 156%
S|comboCorrosion|-/-/80% × 120%/90% × 132%/100% × 156%`,
`L|corrosionDmg|5/7/9/9/12
L|corrosionCombo|-/-/-/40/50
S|corrodedComboDmg|7.5/10/13.5/13.5/17
S|critDmgAmbiguous|-/-/-/−6%?/−7.5%?`,
`L|fireCorrosion|4.5/6/7.5/11/11
L|fireReduction|-/-/-/-/3
S|enemyFireCombo|30/40/50/70/70
S|corrosionDmg|-/-/-/-/3`]);
add('gc','Spiralangriff|Klemmkrallen|Gezeitenrausch|Fließende Kraft',[
`L|base|164/206/236
L|corrosion|50% × 144%/100% × 210%/100% × 240%
L|corrosionDmg|-/-/7.5
L|troopBasic|3/4/5`,
`L|base|48/60/96/114/140
L|corrosion|40% × 36%/50% × 42%/50% × 72%/50% × 84%/50% × 108%
L|comboCorrosion|-/-/80% × 72%/90% × 84%/100% × 108%
S|comboCorrosion|60/72/120/144/180
S|targetCritDown|-/-/25/30/40`,
`L|comboNextLeaderCorrosion|9/12/16/16/20
L|comboNextLeaderCombo|-/-/-/70/90
S|leaderComboBuff|50/60/90/90/110
S|comboDmg|-/-/-/7/8`,
`L|fireCorrosion|4.5/6/7.5/11/11
L|combo|-/-/-/-/30
S|fireReduction|3/4/5/7/7
S|targetCritDown|-/-/-/-/20`]);
add('fr','Dämonischer Stampfer|Dämonenklaue|Volle Größe|Dämonische Kraft',[
`L|base|320/450/600
L|fullSizeBase|400/560/750
L|corrosionDmg|-/20/30
L|corrodedFollow|-/-/300
L|troopSkillReduction|2/3/4`,
`L|base|80/100/150/180/220
L|fullSizeBase|96/120/180/216/264
L|corrosion|50% × 60%/50% × 75%/50% × 90%/50% × 105%/50% × 120%
L|counterCorrosion|-/-/100% × 90%/100% × 105%/100% × 120%
S|counterCorrosion|90/120/120/150/180
S|leaderCounterCorrosion|-/-/240 (6s)/300 (6s)/360 (6s)`,
`L|fullSizeAtk|15/20/25/25/30
L|fullSizeDmg|-/-/-/5/8
S|counterDmgStack|4/5/6/8/10
S|corrodedReduction|-/-/-/10/15`,
`L|activeFire|8.5/11/14/20/20
L|corrosionDmg|-/-/-/-/10
S|fireReduction|5/7/9/12/15
S|leaderDmg|-/-/-/-/10`]);
add('ot','Säure-Burst|Schweifhieb|Energieaufladung|Kaiju-Technik',[
`L|base|222/356/416
L|corrosion|70% × 192%/70% × 288%/70% × 348%
L|acidChance|+10%? /+10%? /+10%?
L|acidStackDmg|-/5/5
L|acidCrit|-/-/3
L|troopSkill|2/3/4`,
`L|base|100/132/172/212/264
L|critHit|-/-/45/50/65
S|critCorrosion|84/114/174/210/258
S|leaderCritDmg|-/-/10/12/15`,
`L|acidStackChance|50/60/75/100/100
L|acidCorrosionDmg|34/38/42/46/58
S|critDmgStack|4/5/7/10/13
S|critStack|-/-/-/10/10`,
`L|leaderFire|9.5/13/16/22/22
L|crit|-/-/-/-/70
S|fireReduction|3.5/5/6/8/8
S|reductionChance|-/-/-/-/50% × 7%`]);
add('ga','Dornenkranz|Sporen Schüsse|Sprungschutz|Natürliche Kraft',[
`L|base|340/500/680
L|thornDamage|100/160/200
L|counterBuff|-/60/80
L|shieldStrength|-/-/15
L|troopCounter|6/8/10`,
`L|base|108/144/188/230/288
L|shieldCrit|-/-/40/50/70
S|activeFollowChance|50% × 64%/50% × 84%/50% × 132%/50% × 160%/50% × 196%
S|shieldedFollow|96/126/198/240/294
S|unshieldedShield|32/42/66/80/98
S|critCounterChance|-/-/75/85/100`,
`L|thornShield|130/172/238/346/432
L|thornExtraShield|-/-/-/10% (260% max.)/15% (325% max.)
S|shieldStrength|8/12/17/20/25
S|shieldDmg|6/8/11/12/15
S|shieldEndReduction|-/-/-/8/10`,
`L|activeWater|4.5/6/7.5/11/15
L|counterWater|3.5/4.5/5.5/8/11
L|counter|-/-/-/-/50
S|receiveCorrosionCrit|50/70/85/120/120
S|reduction|-/-/-/-/10`]);
add('hu','Hurrikan Hinterhalt|Tausend Stacheln|Windbarriere|Waldkraft',[
`L|base|220/360/420
L|shieldChance|50% × 140%/100% × 240%/100% × 260%
L|followNext|-/100/140
L|shieldStackFollow|-/-/60% (180% max.)
L|troopBasicReduction|4/6/8`,
`L|base|90/120/156/192/240
L|shieldCounter|-/-/40/50/60
S|counterFollow|88/116/188/232/288
S|targetComboDown|-/-/30/40/50`,
`L|counter|20/30/40/50/70
L|counterShieldChance|50% × 84%/50% × 112%/50% × 154%/50% × 224%/50% × 280%
L|shieldStrengthChance|-/-/-/50% × +20%/50% × +30%
S|leaderCounterBuff|70/90/120/-/-
S|leaderComboBuff|-/-/-/120?/150?
S|counterRefreshChance|-/-/-/20/30`,
`L|activeWater|6.5/8.5/10.5/15/15
L|counter|-/-/-/-/4%?
S|corrosionReduction|4.5/5.5/7/10/14
S|counterDmg|-/-/-/-/10`]);
add('gd','Zyklonansturm|Fliegender Stachel|Umhüllendes Holz|Einsame Kraft',[
`L|base|160/260/300
L|shieldChance|-/50% × 180%/100% × 180%
L|counterBuff|-/-/60
L|troopBasicReduction|3/4/5`,
`L|base|64/84/110/134/168
L|shieldedBase|-/-/166/202/252
S|counterFollow|60/80/100/124/152
S|counterDmgChance|-/-/50% × +4%/50% × +5%/50% × +6%`,
`L|counter|10/20/30/40/50
L|counterShieldChance|50% × 84%/50% × 112%/50% × 154%/50% × 224%/50% × 280%
S|leaderComboBuff|50?/60?/90?/-/-
S|leaderCounterBuff|-/-/-/90/110
S|counterDmg|-/-/-/3/4`,
`L|activeWater|4.5/6/7.5/11/-
L|nextLeaderWater|-/-/-/-/11
L|waterReduction|-/-/-/-/3
S|receiveCorrosionLeaderDmg|3/4/5/7/10
S|counter|-/-/-/-/40`]);
add('sp','Weinrebenwickel|Sporen Schüsse|Belebender Frühling|Blühende Kraft',[
`L|base|240/360/460
L|counterBuff|-/40/50
L|shieldDmg|-/-/20
L|troopCounter|3/4/5`,
`L|base|64/84/110/134/168
L|shieldCounterDmg|-/-/10/12/15
S|shieldChance|50% × 56%/50% × 72%/50% × 116%/50% × 144%/50% × 176%
S|counterShieldChance|-/-/75% × 116%/85% × 144%/100% × 176%`,
`L|everyThirdShield|302/404/554/564/706
L|counterBuff|-/-/-/80/100
S|shieldStrength|4/6/8/8/10
S|shieldDmg|-/-/-/3.5/4.5`,
`L|nextLeaderWater|4.5/6/7.5/11/11
L|counterBuff|-/-/-/-/30
S|receiveCorrosionCounter|30/40/50/70/70
S|reduction|-/-/-/-/3`]);
add('ti','Starker Aufprall|Unbalancierte Faust|Härten|Macht der Titanen',[
`L|base|344/552/668
L|comboHit|100/100/150
L|comboFollowChance|-/50% × 166%/100% × 200%
L|hardenFollowStack|-/-/10
L|troopSkillReduction|2/3/4`,
`L|base|100/132/150/184/232
L|comboDmg|-/-/12/14.5/18
S|comboShield|90/120/150/186/232
S|shieldActiveDmg|-/-/9.5/12/15`,
`L|hardenAtk|2/3/4/5/6
L|hardenDef|1/1.5/2/2.5/3
L|hardenAmbiguous|-/-/-/4%?/6%?
S|shieldDamageCap|80/100/140/200/240
S|leaderShield|-/-/-/160/200`,
`L|activeWater|8.5/11/14/20/20
L|combo|-/-/-/-/70
S|enemyWaterAtk|10/13/16/22/22
S|dmg|-/-/-/-/5`]);
add('kn','Klingenhammer|Wilde Krallen|Verrückter Chaos|Kaiju-Power',[
`L|base|336/550/750
L|critHit|100/100/150
L|leaderCritResidual|-/50% × 20%/100% × 20%
L|shieldedBase|-/-/900
L|troopSkill|2/3/4`,
`L|base|100/132/172/212/264
L|critHit|-/-/45/50/65
S|critFollow|68/92/112/138/172
S|critShieldChance|50% × 36%/50% × 48%/100% × 76%/100% × 92%/100% × 116%`,
`L|shieldCritDmg|14.5/19.5/27/27.5/34
L|critShield|32/44/60/60/76
S|shieldCrit|70/95/125/130/160
S|critDmg|-/-/-/7.5/9`,
`L|leaderWater|9.5/13/16/22/22
L|crit|-/-/-/-/70
S|enemyWaterDef|9.5/12.5/15.5/21.5/21.5
S|reduction|-/-/-/-/5`]);
const physical=(id,titles,mode,kind)=>{
 const rally=mode==='Rally', trigger=rally?'combo':'counter', opposite=rally?'counter':'combo', gold=kind==='gold', rare=kind==='rare';
 const cap=rare?'250/300/350/400/450':gold?'200/250/300/350/400':'120/150/180/210/250';
 const base=rare?'400/560/700':gold?'340/500/600':'240/360/420';
 const scenario=rare?'600/840/1050':gold?'510/750/900':'-/540/630';
 const pass=rare?'8/10/12/12/15':gold?'6/8/11/11/15':'4/6/8/8/10';
 const triggerUpper=trigger[0].toUpperCase()+trigger.slice(1), otherUpper=opposite[0].toUpperCase()+opposite.slice(1);
 const stat=rally?'atk':'def', troop=rally?'troopDmg':'troopReduction';
 const extra=rally?'rallyDmg':'garrisonReduction';
 const active=rare?'100/130/180/220/270':gold?'90/120/156/192/240':'64/84/122/150/186';
 let a,b,c,d;
 if(rare){
 a=`L|base|${base}
L|base${mode}|${scenario}
L|modeDmgStack|-/2 (20 max.)/2 (20 max.)
L|${trigger}CapFollow|-/-/200
L|${troop}|3/4/5`;
 b=`L|base|${active}
L|trigger${otherUpper}Down|30/40/40/50/60
L|critDmg|-/-/10/15/20
S|${trigger}Follow|80/110/150/180/220
S|target${otherUpper}DmgDown|6/8/10/12/15
S|followCritDmg|-/-/10/15/20`;
 c=`L|scale|${cap}
L|${trigger}ModeDmg|10/12/15/15/20
L|critDmgStack|-/-/-/2 (20 max.)/2 (30 max.)
S|${stat}|${pass}
S|crit|30/40/50/50/60
S|${extra}|-/-/-/6/8`;
 d=`L|elementChance|70/70/70/70/100
L|physical${triggerUpper}|80/120/160/200/200
L|elementEffect|✓/✓/✓/✓/✓
S|targetCritDmgDownMode|6/8/10/12/15
S|dmg|-/-/-/-/6`;
 }else{
 a=`L|base|${base}
L|base${mode}|${scenario}
L|${trigger}ModeBuff|-/${gold?'50/70':'-/50'}
L|${troop}|${gold?'2/3/4':'1/1.5/2'}`+(gold?'\nL|atkStack|-/-/2 (20 max.)':'');
 b=`L|base|${active}
L|${gold?'crit'+triggerUpper:'triggerBase'}|${gold?'-/-/40/50/60':'-/-/154/188/234'}
S|critFollow|${gold?'76/104/164/200/248':'56/72/116/140/172'}
S|target${otherUpper}${gold?'':'Dmg'}Down|${gold?'-/-/40/40/50':'-/-/4/5/6'}`;
 c=`L|scale|${cap}
L|${gold?trigger+'DmgStack':'triggerNextActive'}|${gold?'-/-/-/2 (20 max.)/2 (30 max.)':'-/-/-/10/15'}
S|${stat}|${pass}`+(gold?`\nS|${extra}|-/-/-/5/7`:'');
 d=`L|${rally&&!gold?'combo':'crit'}Mode|${gold?'50/70/85/120/120':'30/40/50/70/70'}
L|${rally&&!gold?'crit':trigger}ModeBuff|-/-/-/-/${gold?50:30}
S|modeTriggerDmg|${gold?'3/3.5/4.5/6/9':'2/2.5/3/4.5/6'}
S|targetCritDown|-/-/-/-/${gold?50:30}`;
 }
 add(id,titles,[a,b,c,d],{mode:mode.toLowerCase(),trigger,physical:true,kind});
};
physical('li','Blick des Lords|Felsspalterklaue|König der Welt|Omnivision','Rally','rare');
physical('di','Todesschrei|Himmelsspaltender Schweif|Himmel-Overlord|Requiem','Garrison','rare');
physical('bu','Umkreisender Ansturm|Eisenhufe|Herd Anführer|Zerstörerische Kraft','Rally','gold');
physical('pa','Hammer Konter|Sichelschnitt|Höhlenlord|Festungsmacht','Garrison','gold');
physical('cb','Umzingelnbefehl|Stierangriff|Herdentaktik|Vereinte Kraft','Rally','purple');
physical('cp','Kristallspitze|Seltsames Wischen|Verteidigungstaktiken|Felsbrocken-Kraft','Garrison','purple');
const early=(id,name,element,rarity,titles)=>{
 const pig=rarity==='blue', trigger=element==='F'?'crit':element==='W'?'combo':'counter', target=element==='F'?'Grass':element==='W'?'Fire':'Water', upper=trigger[0].toUpperCase()+trigger.slice(1);
 add(id,titles,[
 `L|base|${pig?'152/246/328':'84/144/200'}
L|hitDmgChance|${pig?'-/50% × +15%/100% × +15%':'-/25% × +10%/50% × +10%'}`+(pig?'\nL|troopAtk|1.5/2/2.5':''),
 `L|base|${pig?'40/54/86/104/130':'22/30/48/60/76'}
S|${trigger}FollowChance|${pig?'50% × 72%/60% × 80%/70% × 108%/80% × 120%/100% × 120%':'50% × 40%/50% × 52%/50% × 84%/50% × 104%/50% × 132%'}`+(pig?`\nL|${trigger}Dmg|-/-/3/4/5`:''),
 pig?`L|triggerAtk|4/5/6/6/8
L|${trigger}|-/-/-/3%?/4%?
S|${trigger}|20/25/30/30/40
S|${trigger}Dmg|-/-/-/2.5/3`:`L|triggerAtkChance|50% × +4%/50% × +5%/50% × +7%/50% × +10%/50% × +12%
S|${trigger}Dmg|1/1.5/2/2.5/3`,
 `L|leader${target}|${pig?'2/2.5/3.5/4.5/4.5':'1/1.5/2/2.5/3.5'}
S|elementReductionChance|${pig?'50% × 2%/50% × 2.5%/50% × 3.5%/50% × 4.5%/70% × 4.5%':'50% × 1.2%/50% × 1.5%/50% × 1.8%/50% × 2.1%/50% × 2.5%'}`+(pig?`\nL|${trigger}|-/-/-/-/3?`:'')
 ],{name,element,rarity,early:true,trigger});
};
early('fpig',['Ödland-Wildschwein','Wasteland Boar'], 'F','blue','Eberangriff|Bösartige Auswirkung|Überheblichkeit|Wüstenkraft');
early('fdog',['Knochensporn-Hund','Bonespur Hound'],'F','green','Wütender Biss|Bösartiger Ausfallschritt|Rudeljagd|Sandige Kraft');
early('wpig',['Gletscherwildschwein','Glacier Boar'],'W','blue','Eberangriff|Schneller Aufprall|Keine Ruhe|Gletscherkraft');
early('wdog',['Eisspitzen Hund','Ice Spike Hound'],'W','green','Wütender Biss|Schneller Ausfallschritt|Rudelansturm|Eiszapfenkraft');
early('gpig',['Regenwald Wildschwein','Rainforest Boar'],'S','blue','Eberangriff|Mutiger Einfluss|Zäher Wille|Ebenenkraft');
early('gdog',['Dornenhund','Thorn Hound'],'S','green','Wütender Biss|Mutiger Ausfallschritt|Rudel Aussicht|Grasige Kraft');
return {catalog,thresholds};
})();
