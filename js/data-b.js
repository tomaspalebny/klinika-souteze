function darkChart(){
  const d=[['02/20',5,5],['08/20',25,22],['02/21',25,13],['08/21',71,59],['02/22',100,91],['08/22',90,70]];
  const W=300,H=150,bw=34; let g='';
  d.forEach((r,i)=>{ const p=r[2]/r[1], h=p*110, x=20+i*46; g+=`<rect x="${x}" y="${125-h}" width="${bw}" height="${h}" fill="${p<.6?'#9a6a12':'#a8322a'}" rx="3"/><text x="${x+bw/2}" y="${120-h}" text-anchor="middle" font-size="10" fill="#1c2633">${(p*100).toFixed(1).replace('.',',').replace(',0','')} %</text><text x="${x+bw/2}" y="140" text-anchor="middle" font-size="9" fill="#4a5566">${r[0]}</text><text x="${x+bw/2}" y="150" text-anchor="middle" font-size="8" fill="#7a8394">n=${r[1]}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H+12}" role="img" aria-label="Podíl vlastních výskytů v jiné formě podle období" style="width:100%;max-width:420px;display:block;margin:10px auto 0"><line x1="14" y1="125" x2="${W-6}" y2="125" stroke="#d8d0bd"/>${g}</svg><p class="small muted" style="text-align:center">Podíl vlastních výskytů v jiné formě. Pozor na malé n v roce 2020.</p>`;
}
/* ===== TÝDEN 6 ===== */
MISSIONS.push({
 id:'t06', order:6, week:'Týden 6', title:'Státní svátek: archiv judikatury', guest:'Asynchronní opakování', tags:['judikatura','kvíz'],
 noShop:true,
 briefing:`<p>Seminář odpadá, archiv je ale otevřený. Komise ve finále klade otázky na klíčovou judikaturu. Kdo si ji dnes utřídí, ušetří si v lednu nervy.</p>`,
 goals:['Spojit případy s jejich právní větou','Rozlišit dohodu, sladěné jednání a jednostranné jednání','Pamatovat si testy zneužití dominance'],
 source:'Judikatura citovaná v přednáškách Kupčíka, Kindla, Kvizdy a Skácelové.',
 common:[{title:'Kartotéka', reveal:`<p>Všechny případy najdeš i v Knihovně. Tady je jen připomenutí: jedna karta = jeden princip.</p>`}],
 expertises:[],
 tasks:[
  {id:'a', type:'cls', points:16, q:'Přiřaď případ k principu, kterým je známý.', cats:['Test excesivní ceny','Test predátorské ceny','Shoda vůlí je nutná (jinak jednostranné jednání)','Sladěné jednání vs. paralelní chování','Kumulativní účinek sítí smluv'],
   items:[{t:'United Brands',c:0},{t:'AKZO',c:1},{t:'Bayer (Adalat)',c:2},{t:'Wood Pulp',c:3},{t:'Delimitis',c:4}],
   explain:'United Brands – nepřiměřenost ceny vůči ekonomické hodnotě; AKZO – AVC/ATC; Bayer – bez shody vůlí není dohoda; Wood Pulp – paralelní chování lze vysvětlit oligopolní strukturou; Delimitis – posouzení sítí pivních smluv a uzavření trhu.'},
  {id:'b', type:'cls', points:12, q:'Dohoda, nebo jednostranné jednání?', cats:['Dohoda podle čl. 101 SFEU','Jednostranné jednání'],
   items:[{t:'AEG-Telefunken: přijetí do selektivní distribuce podmíněno dodržováním minimálních cen',c:0},{t:'Sandoz: na fakturách „vývoz zakázán“ při dlouhodobém obchodním vztahu',c:0},{t:'Bayer: omezení dodávek distributorům, kteří paralelně dováželi, bez jejich souhlasu',c:1},{t:'Consten & Grundig: výhradní distribuce s absolutní teritoriální ochranou',c:0}],
   explain:'Soud ve věci Bayer (T-41/96, potvrzeno C-2 a 3/01) nenašel shodu vůlí. AEG a Sandoz ukazují, že i zdánlivě jednostranné jednání může být dohodou, je-li zde konkludentní souhlas.'},
  {id:'c', type:'mc', points:10, q:'Proč je rozdíl mezi dohodou a jednostranným jednáním prakticky tak důležitý?', options:['Dohody se posuzují jen podle národního práva','Jednostranné jednání je postižitelné jen u dominantního podniku','Jednostranné jednání se trestá přísněji','Neexistuje žádný rozdíl'], correct:1, explain:'Kindl: jednostranné jednání je postižitelné jen u dominantů. Nedominantní výrobce tedy může jednostranně volit distributory, nesmí ale uzavírat RPM dohody.'},
  {id:'d', type:'mc', points:10, q:'SuperBock (C-211/22, 2023) řeší:', options:['Fúzi pivovarů','Zda je RPM automaticky omezením soutěže z hlediska cíle','Excesivní ceny piva','Leniency program'], correct:1, explain:'Soudní dvůr uvedl, že stanovení minimálních prodejních cen není samo o sobě automaticky „by object“; je třeba posoudit dostatečnou škodlivost v kontextu. Proto se v ČR vedou spory u Baby Direkt a Garland.'},
  {id:'e', type:'mc', points:8, q:'Leegin Creative (USA, 2007) je důležitý, protože…', options:['zavedl per se zákaz RPM','zrušil per se zákaz minimálního RPM v USA a zavedl rule of reason','se týkal fúze','definoval SSNIP'], correct:1, explain:'Nejvyšší soud USA překonal Dr. Miles (1911). V EU zůstává RPM tvrdým omezením, debata ale pokračuje.'}
 ],
 expost:`<p>Ve finále se komise ptá právě na rozdíl mezi formou a účinkem. Zapamatuj si: právní kvalifikace (cíl vs. účinek, dohoda vs. jednostranné jednání) určuje, kolik ekonomie budeš muset dokazovat.</p>`,
 commission:{who:'Ondřej Špetík', text:'Kdy podle tebe musí úřad u vertikální dohody provádět analýzu účinků?', options:[
  {t:'Nikdy, vertikální dohody jsou vždy zakázané.', ok:false, fb:'Většina vertikálních dohod je naopak neškodná nebo prospěšná.'},
  {t:'Když nejde o tvrdé omezení nebo když kontext ukazuje, že dohoda není dostatečně škodlivá (SuperBock); u podílů nad 30 % mimo blokovou výjimku individuálně.', ok:true, fb:'Ano. Viz i Fashion Arena, kde chybějící foreclosure analýza vedla ke zrušení závěru „by object“.'},
  {t:'Jen u fúzí.', ok:false, fb:'Analýza účinků se uplatní i u dohod a zneužití.'}]},
 takeaway:'Právní kvalifikace rozhoduje o tom, kolik ekonomie musíš dokázat.'
});

/* ===== TÝDEN 7 ===== */
MISSIONS.push({
 id:'t07', order:7, week:'Týden 7', title:'Reading week: průběžný spis', guest:'Příprava prezentace', tags:['metodika','prezentace'],
 noShop:true,
 briefing:`<p>Úkol z osnovy: připrav první pracovní verzi prezentace k vašemu soutěžnímu případu – nejvýš 6 slidů v bodech. Uveď, co máte, na čem jste se dohodli a co jste zpracovali. A hlavně: <b>naznač, v čem si nejste jistí</b>, co se nepodařilo a co je třeba dopracovat.</p>`,
 goals:['Dodržet strukturu prezentace požadovanou komisí','Poctivě pojmenovat limity analýzy','Rozlišit silné a slabé formulace závěrů'],
 source:'Osnova MPE_SOE2, týden 7.',
 common:[{title:'Pracovní poznámky týmu (Autobusové stanice)', reveal:`<ul><li>Máme ceník staničních služeb OrgTrans 2015–2024 a počty odjezdů.</li><li>Benchmark s osmi stanicemi v jiných krajích, regrese ceny na velikost stanice.</li><li>Nemáme data o investicích do rekonstrukce stanic.</li><li>Kraj kompenzuje dopravcům ve veřejné službě část poplatků.</li></ul>`}],
 expertises:[],
 tasks:[
  {id:'a', type:'cls', points:14, q:'Seřaď části prezentace podle požadované struktury (pozice 1–6).', cats:['1','2','3','4','5','6'],
   items:[{t:'Zadání – úkol',c:0},{t:'Data a zdroje dostupné pro řešení',c:1},{t:'Pracovní postup a použité metody',c:2},{t:'Provedená šetření, analýzy, výpočty',c:3},{t:'Hlavní zjištění, jejich diskuse a interpretace',c:4},{t:'Závěr',c:5}],
   explain:'Stejná struktura se pak použije u finální prezentace i u textu na 6–8 stran.'},
  {id:'b', type:'multi', points:12, q:'Které nejistoty by měl tým Autobusové stanice v průběžném spisu výslovně uvést? (vyber všechny vhodné)', options:['Chybějící data o vstupních investicích a umořování kapitálu','Že benchmark a regrese zatím nemají popsané proměnné a robustnost','Že vymezení čtyř lokálních trhů není otestováno proti širšímu regionálnímu trhu','Že se tým nemůže shodnout na barvě slidů','Vliv kompenzačního mechanismu kraje na ekonomiku stanic'], correct:[0,1,2,4],
   explain:'Přesně tyto čtyři body pak komise vytkla v hodnocení. Kdo je pojmenuje dřív, má čas je opravit.'},
  {id:'c', type:'mc', points:10, q:'Která formulace závěru obstojí před komisí nejlépe?', options:['„Data jednoznačně dokazují, že OrgTrans zneužívá dominanci.“','„Ceny staničních služeb rostly rychleji než náklady i než benchmark; bez dat o investicích ale nelze vyloučit, že část nárůstu odráží umořování kapitálu.“','„Ceny jsou vysoké, protože to tvrdí dopravci.“','„Je zřejmé, že úřad pochybil.“'], correct:1,
   explain:'Komise u týmu 4 vytkla kategorický jazyk. Dobrá formulace odděluje zjištění, interpretaci a limit.'},
  {id:'d', type:'mc', points:8, q:'Jaký je požadovaný rozsah strukturovaného textu k projektu?', options:['2–3 strany','6–8 stran (výpočty a data mohou být v příloze)','20 stran','Bez omezení'], correct:1, explain:'Podle sylabu: 6–8 stran do odevzdávárny do 31. 12., datové soubory a složitější postupy v samostatné příloze.'}
 ],
 expost:`<p>Na základě průběžné prezentace dostávají týmy první předběžné hodnocení postupu a doporučení. Tým, který slabiny pojmenoval brzy, je mohl do ledna opravit. Tým 1 je nepojmenoval – a komise je v lednu našla sama.</p>`,
 commission:{who:'Martin Kvizda', text:'Proč osnova výslovně chce, abyste v průběžné prezentaci uvedli, v čem si nejste jistí?', options:[
  {t:'Aby se snížila známka.', ok:false, fb:'Průběžná prezentace slouží ke zpětné vazbě, ne k trestání.'},
  {t:'Protože konzultanti z praxe mohou včas poradit data a metody – a protože přiznaný limit je v praxi znakem kvalitní expertizy.', ok:true, fb:'Ano. Komise ocenila tým 2 za poctivou reflexi limitů dotazníku.'},
  {t:'Kvůli formálním požadavkům IS MU.', ok:false, fb:'Ne, jde o obsah.'}]},
 takeaway:'Přiznaný limit je silnější než skrytý. Komise slabiny najde tak jako tak.'
});

/* ===== TÝDEN 8 ===== */
MISSIONS.push({
 id:'t08', calc:[], order:8, week:'Týden 8', title:'Oddělení hlavního ekonoma', guest:'Martin Machay · ÚOHS', tags:['sektorové šetření','ekonometrie','digitální trhy'],
 budget:10,
 briefing:`<p>Sektorové šetření začíná indiciemi a zájmem úřadu. Postup hlavního ekonoma: co je směňováno → jak vypadají poptávky → jak vypadají nabídky → složit „relevantní“ trhy → otestovat (a) předpoklady fungování trhu, (b) vlivy tržních selhání, (c) detailně nedokonalou tržní strukturu.</p>
 <p>Na stole máš výstupy z analýz úřadu. Úkol: přečíst je správně, nic víc, nic míň.</p>`,
 role:'Junior ekonom v oddělení hlavního ekonoma ÚOHS.',
 memo:'„Regresní tabulka není důkaz. Je to otázka, kterou si musíš správně položit.“',
 goals:['Interpretovat statistickou významnost koeficientů','Spočítat podíly z panelových dat','Rozlišit sebepreferenci od obecné změny algoritmu'],
 source:'Machay, M.: Oddělení hlavního ekonoma, Competition Clinic ESF MUNI 11. 11. 2025.',
 common:[{title:'Sektorová šetření ÚOHS', reveal:`<p>(1) Dobíjecí stanice: poloha (zelená plocha × dálnice), atraktivity v okolí, AC vs. DC vs. UFC. (2) Mobilní služby pro domácnosti: poptávkový triopol s konkurenčním lemem, machine-learning modelace cen pro různý sklon k cenovým změnám.</p>`}],
 expertises:[
  {id:'attr', name:'Atraktivitní model (fúze)', cost:3, desc:'OLS regrese atraktivity lokality na okolní vybavenost.', reveal:`<div class="tablewrap"><table><tr><th>Proměnná</th><th class="n">Coef</th><th class="n">P>|t|</th></tr>
   <tr><td>Intercept</td><td class="n">17,3210</td><td class="n">0,000</td></tr><tr><td>subway_station</td><td class="n">0,7784</td><td class="n">0,020</td></tr><tr><td>museum</td><td class="n">−0,4445</td><td class="n">0,163</td></tr><tr><td>shoe_store_dummy</td><td class="n">1,1156</td><td class="n">0,006</td></tr><tr><td>home_goods_store_dummy</td><td class="n">−5,0638</td><td class="n">0,000</td></tr><tr><td>bowling_alley_dummy</td><td class="n">1,6393</td><td class="n">0,002</td></tr><tr><td>bus_station_dummy</td><td class="n">0,8860</td><td class="n">0,011</td></tr><tr><td>electronics_store</td><td class="n">−0,1566</td><td class="n">0,003</td></tr><tr><td>cafe_dummy</td><td class="n">−1,5621</td><td class="n">0,004</td></tr><tr><td>convenience_store_dummy</td><td class="n">0,5034</td><td class="n">0,106</td></tr><tr><td>gym_dummy</td><td class="n">0,9494</td><td class="n">0,094</td></tr><tr><td>shopping_mall_dummy</td><td class="n">−0,4323</td><td class="n">0,190</td></tr></table></div>`},
  {id:'self', name:'Sebepreference à la Google', cost:3, desc:'Průměrné hodnocení soutěžitele a šesti konkurentů 2017–2022.', reveal:`<p>Průměr za sledované období: soutěžitel <b>5,73</b>; konkurenti 01–06: <b>5,13; 4,66; 5,50; 5,09; 5,61; 5,51</b>. Řady konkurentů mají řadu chybějících období (---).</p>`},
  {id:'dark', name:'Dark patterns', cost:2, desc:'Výskyty jiné formy a vlastní výskyty v jiné formě.', reveal:`<div class="tablewrap"><table><tr><th>Období</th><th class="n">Výskyty jiné formy</th><th class="n">Vlastní v jiné formě</th></tr>
   <tr><td>2020 únor</td><td class="n">5</td><td class="n">5</td></tr><tr><td>2020 srpen</td><td class="n">25</td><td class="n">22</td></tr><tr><td>2021 únor</td><td class="n">25</td><td class="n">13</td></tr><tr><td>2021 srpen</td><td class="n">71</td><td class="n">59</td></tr><tr><td>2022 únor</td><td class="n">100</td><td class="n">91</td></tr><tr><td>2022 srpen</td><td class="n">90</td><td class="n">70</td></tr></table></div>${darkChart()}`},
  {id:'steer', name:'Digitální steering', cost:3, desc:'Koeficienty před a po zlomu 2020/07.', reveal:`<div class="tablewrap"><table><tr><th>Proměnná</th><th class="n">Do 2020/06</th><th class="n">Od 2020/07</th></tr>
   <tr><td>l_vlastní01</td><td class="n">0,656***</td><td class="n">1,370***</td></tr><tr><td>l_konkurent01</td><td class="n">0,907***</td><td class="n">1,894***</td></tr><tr><td>l_vlastní02</td><td class="n">0,872*</td><td class="n">1,672***</td></tr><tr><td>l_konkurent02</td><td class="n">−0,267**</td><td class="n">−1,007**</td></tr><tr><td>l_vlastní07</td><td class="n">9,380***</td><td class="n">0,416</td></tr><tr><td>l_konkurent07</td><td class="n">0,424*</td><td class="n">2,105***</td></tr></table></div>`}
 ],
 tasks:[
  {id:'a', type:'multi', points:12, needs:'attr', q:'Které proměnné jsou statisticky významné na hladině 5 %? (vyber všechny)', options:['subway_station','museum','home_goods_store_dummy','gym_dummy','cafe_dummy','shopping_mall_dummy'], correct:[0,2,4],
   explain:'p < 0,05: subway_station (0,020), home_goods_store (0,000), cafe (0,004). Museum (0,163), gym (0,094) a mall (0,190) nikoli.'},
  {id:'b', type:'mc', points:8, needs:'attr', q:'Koeficient home_goods_store_dummy je −5,06. Správná interpretace?', options:['Obchody s domácími potřebami způsobují pokles atraktivity o 5 bodů','Lokality s obchodem s domácími potřebami mají při ostatních proměnných konstantních v průměru o 5,06 bodu nižší atraktivitu – korelace, nikoli nutně kauzalita','Koeficient je nevýznamný','Fúze se má zakázat'], correct:1, explain:'Interpretace ceteris paribus a bez kauzálního tvrzení. Obchody s domácími potřebami bývají spíš na periferii.'},
  {id:'c', type:'num', points:10, needs:'dark', q:'Jaký je celkový podíl vlastních výskytů v jiné formě za všechna sledovaná období (v %)?', answer:82.28, tol:0.05, unit:'%', dec:2, hint:'Sečti obě kolony: 260 / 316.', explain:'260 / 316 = 82,28 %. Pozor: průměr šesti podílů by dal jiné číslo, protože období mají různé počty výskytů.'},
  {id:'d', type:'num', points:10, needs:'self', q:'O kolik převyšuje průměrné hodnocení soutěžitele prostý průměr šesti konkurentů? (2 des. místa)', answer:0.48, tol:0.01, unit:'', dec:2, hint:'(5,13 + 4,66 + 5,50 + 5,09 + 5,61 + 5,51) / 6 = 5,25', explain:'5,73 − 5,25 = 0,48. Než z toho uděláš sebepreferenci, potřebuješ test významnosti a vyřešit chybějící období (konkurenti nejsou pozorováni ve všech obdobích).'},
  {id:'e', type:'mc', kind:'trap', points:12, needs:'steer', q:'Po zlomu 2020/07 vzrostl koeficient l_vlastní01 z 0,656 na 1,370. Je to důkaz steeringu ve prospěch vlastních služeb?', options:['Ano, koeficient se zdvojnásobil','Ne sám o sobě: koeficient l_konkurent01 vzrostl ještě víc (0,907 → 1,894) a l_vlastní07 naopak ztratil význam; je třeba porovnat rozdíl vlastní vs. konkurenční a otestovat ho','Ano, protože má tři hvězdičky','Ne, protože regrese je v logaritmech'], correct:1,
   explain:'Zlom mohl změnit algoritmus pro všechny. Steering se prokazuje na relativní změně vlastních vs. konkurenčních služeb (např. difference-in-differences nebo test rovnosti koeficientů).'}
 ],
 attack:{who:'Ekonom platformy', text:'„Naše vlastní služby mají v průměru lepší hodnocení, protože jsou lepší. Žádná sebepreference.“', options:[
  {t:'To nelze vyvrátit, hodnocení je subjektivní.', ok:false, fb:'Lze. Je třeba kontrolovat kvalitu (např. cenu, recenze, dostupnost) a sledovat zlomy v čase.'},
  {t:'Je třeba kontrolovat objektivní kvalitu a porovnat vývoj před a po změně algoritmu; pokud se vlastní služby zlepšily skokově jen po změně řazení, ukazuje to spíš na steering než na kvalitu.', ok:true, fb:'Ano. Kvalita se mění plynule, algoritmus skokově – to je identifikační strategie.'},
  {t:'Sebepreference je vždy zakázána, takže je jedno proč.', ok:false, fb:'Musí být prokázána a posouzena (u gatekeeperů ji dnes výslovně řeší i DMA).'}]},
 expost:`<p>Analýzy oddělení hlavního ekonoma jsou podkladem, ne rozhodnutím. Komise na zkoušce (s Martinem Machayem v čele ekonomických otázek) ocenila u týmu 4 metodickou čistotu – šest týdnů sledování s kontrolou personalizace (anonymní okno, cookies, časová konzistence) – a vytkla chybějící kvantifikaci reálného dopadu.</p>`,
 commission:{who:'Martin Machay', text:'Jak bys rozlišil systémovou chybu algoritmu od marginální chybovosti velké platformy?', options:[
  {t:'Stačí najít jeden případ porušení.', ok:false, fb:'U obří platformy najdeš jednotlivé chyby vždy.'},
  {t:'Porovnat míru výskytu s referenční chybovostí, ověřit opakovanost u stejných obchodníků a kvantifikovat dopad na poptávku (kliky, podíly).', ok:true, fb:'Ano. Opakovaný výskyt stejných subjektů je indicie systému, kvantifikace dopadu ukáže, zda na tom záleží.'},
  {t:'To nelze rozlišit.', ok:false, fb:'Lze, statisticky.'}]},
 takeaway:'Hvězdičky u koeficientu nejsou závěr. Ptej se, co by viděl kontrafaktuál.'
});

/* ===== TÝDEN 9 ===== */
MISSIONS.push({
 id:'t09', order:9, week:'Týden 9', title:'BABY DIREKT: zrušeno pro výrok', guest:'Romana Skácelová · ÚOHS', tags:['RPM','pokračující přestupek','důkazy'],
 budget:12,
 event:{title:'Krajský soud zrušil rozhodnutí kvůli výroku', text:'Rozhodnutí ÚOHS bylo zrušeno: úřad dostatečně nevymezil pokračující přestupek. Máš rozhodnutí znovu postavit tak, aby obstálo. Kvůli časovému tlaku máš o 2 body expertiz méně.', effect:{budget:-2}},
 briefing:`<p>BABY DIREKT s.r.o. (Modřice) v období 31. 8. 2011 – 2. 10. 2018 uzavírala hlavně ústně nebo e-mailem s odběrateli dohody o navýšení cen dětského zboží (kočárky, autosedačky, dětský nábytek, vozítka) na stanovené minimální maloobchodní ceny. Porušení § 3 odst. 1 ZOHS a čl. 101 SFEU, pokuta <b>40 793 000 Kč</b>.</p>
 <p>Krajský soud rozhodnutí zrušil. Právní věta: správní orgán musí ve výroku o přestupku popsat <b>všechny dílčí útoky</b> pokračujícího přestupku (§ 93 odst. 1 písm. a) a § 7 zákona č. 250/2016 Sb.).</p>`,
 role:'Úřední osoba ÚOHS, která připravuje nové rozhodnutí.',
 memo:'„Když dohoda funguje, nikdo si nepíše. Ale soud chce každý útok zvlášť. Hodně štěstí.“',
 goals:['Pochopit koncept pokračujícího přestupku vs. single and continuous infringement','Rozlišit důkazy shody vůlí od pouhého doporučení','Sestavit přezkoumatelný výrok'],
 source:'Skácelová, R.: Případ BABY DIREKT (ÚOHS).',
 common:[{title:'Judikatura k pokračujícímu přestupku', reveal:`<p><b>KS 31 Af 5/2021-844:</b> ke každému dílčímu útoku je nutné zjistit všechny skutečnosti umožňující jeho podřazení pod skutkovou podstatu; ty se musí odrazit ve skutkové větě výroku.</p><p><b>NSS 4 As 236/2022:</b> rozhodnutí musí obsahovat popis každého jednotlivého útoku, z něhož lze seznat, že došlo ke shodě vůlí mezi žalobkyní a jejími jednotlivými odběrateli.</p><p>§ 7 PřestZ: dílčí útoky vedené jednotným záměrem, stejný nebo podobný způsob provedení, blízká časová souvislost a souvislost v předmětu útoku.</p>`}],
 expertises:[
  {id:'mail', name:'E-mailová komunikace s odběrateli', cost:3, desc:'Zajištěné e-maily z místního šetření.', reveal:`<ul><li>E-mail obchodního zástupce odběrateli A (2014): „Prosím upravte cenu kočárku X na 12 990 Kč dle ceníku MOC.“ Odpověď A: „Upraveno, děkujeme za upozornění.“</li><li>E-mail odběrateli B: printscreen s heslem „srovnejte si ceny“. Odpověď nenalezena.</li><li>Odběratel C píše BABY DIREKT, že odběratel D „zase podstřeluje“ (hub-and-spoke signál).</li></ul>`},
  {id:'web', name:'Analýza cen na webu', cost:3, desc:'Monitoring cen u e-shopů odběratelů.', reveal:`<p>U 14 z 19 odběratelů byla cena vlajkových modelů po většinu období přesně na úrovni MOC. U 5 odběratelů se ceny opakovaně odchylovaly dolů a po intervenci se vracely na MOC.</p>`},
  {id:'cnb', name:'Šablona výroku ČNB a ERÚ', cost:2, desc:'Jak popisují dílčí útoky jiní regulátoři.', reveal:`<p><b>ČNB (CFIG SE):</b> výrok vyjmenovává 204 smluv, 141 osob, celkovou částku 416 700 000 Kč a 1 873 dnů – každý útok s datem a identifikací.</p><p><b>ERÚ (Lidová energie s.r.o.):</b> tři přesně specifikované dílčí útoky s datem, adresátem a způsobem provedení.</p>`},
  {id:'buyer', name:'Výslechy odběratelů', cost:4, desc:'Svědecké výpovědi vybraných odběratelů.', reveal:`<p>Odběratel A: „Ceny jsme drželi, jinak hrozilo omezení dodávek.“ Odběratel E: „Doporučené ceny jsme brali jako orientační, nikdo nás nenutil.“ Odběratel D: „Upozornění jsme dostali, cenu jsme nezměnili, dodávky pokračovaly.“</p>`}
 ],
 tasks:[
  {id:'a', type:'cls', points:14, needs:'mail', q:'Prokazuje důkaz shodu vůlí s konkrétním odběratelem?', cats:['Ano – výzva a přistoupení odběratele','Ne – jen jednostranná výzva','Nepřímá indicie (hub-and-spoke)'],
   items:[{t:'Výzva k úpravě na MOC a odpověď odběratele A „Upraveno“',c:0},{t:'Printscreen „srovnejte si ceny“ odběrateli B bez odpovědi',c:1},{t:'Stížnost odběratele C na podstřelování odběratelem D',c:2}],
   explain:'Shoda vůlí vyžaduje výzvu a výslovné nebo konkludentní přistoupení. Samotná výzva nestačí. Stížnost konkurenta je indicie fungujícího systému, sama ale neprokazuje dohodu s D.'},
  {id:'b', type:'multi', points:12, needs:'cnb', q:'Co musí výrok obsahovat ke každému dílčímu útoku? (vyber všechny)', options:['Identifikaci odběratele','Období nebo datum útoku','Dotčené zboží','Způsob uzavření (ústně, e-mailem)','Skutečnosti dokládající přistoupení odběratele','Odhad ztráty spotřebitelů v Kč'], correct:[0,1,2,3,4],
   explain:'Podle NSS musí být z výroku seznatelná shoda vůlí s každým odběratelem. Kvantifikace škody do výroku nepatří.'},
  {id:'c', type:'mc', kind:'trap', points:12, needs:'web', q:'14 z 19 odběratelů drží cenu přesně na MOC. Prokazuje to dohodu s těmito 14?', options:['Ano, cenová shoda je důkaz','Ne sama o sobě: dodržování doporučené ceny může být jednostranné rozhodnutí; je to podpůrný důkaz, k němuž je třeba doložit výzvu a přistoupení','Ano, pokud je jich víc než polovina','Ne, cenová data se nesmí použít'], correct:1,
   explain:'Přesně dilema ze slidu: „Pokud odběratelé dodržují doporučené ceny, neexistuje dohoda?“ Víme, kdo nedodržuje, ale kdo dodržuje pod nátlakem?'},
  {id:'d', type:'cls', points:12, needs:'buyer', q:'Jak se výpovědi promítnou do výroku?', cats:['Lze zahrnout jako dílčí útok','Nelze zahrnout'],
   items:[{t:'Odběratel A: drželi jsme ceny pod hrozbou omezení dodávek',c:0},{t:'Odběratel E: ceny orientační, nikdo nenutil',c:1},{t:'Odběratel D: upozornění dostal, cenu nezměnil',c:1}],
   explain:'U E chybí výzva i přistoupení, u D výzva byla, ale přistoupení ne. Zahrnout lze jen A (s doloženým e-mailem i výpovědí).'},
  {id:'v', type:'multi', stamp:true, points:14, needs:'mail', q:'Slož skutkovou větu nového výroku. Vyber jen důkazní karty, které obstojí jako popis dílčího útoku se shodou vůlí. Pak výrok podej k soudu.', options:['Odběratel A, 2014, kočárek X: výzva e-mailem k úpravě na 12 990 Kč a odpověď „Upraveno“','Odběratel C: stížnost, že odběratel D „zase podstřeluje“','Odběratel B: zaslaný printscreen „srovnejte si ceny“ bez reakce','Odběratel D: upozornění na podstřelování, cena nezměněna','Obecně: „účastník uzavíral dohody se svými odběrateli v letech 2011–2018“','Odběratel E: „doporučené ceny jsme brali jako orientační“'], correct:[0], retry:'Soud by výrok vrátil: aspoň jedna karta nepopisuje dílčí útok se shodou vůlí konkrétního odběratele (výzva + přistoupení, datum, zboží, způsob), nebo jsi vynechal(a) kartu, která ji popisuje. Zkontroluj e-maily v datové místnosti.',
   explain:'Obstojí jen útok vůči A: je doložena výzva i přistoupení, s datem, produktem a způsobem uzavření. Stížnost C je jen nepřímá indicie hub-and-spoke, nikoli útok vůči D. Obecná formulace je přesně to, co soud zrušil. U B, D a E chybí přistoupení odběratele. (Výpověď odběratele A z výslechů by útok dále posílila, pokud ji máš.)'},
  {id:'e', type:'mc', points:8, q:'Evropský koncept, kterému se § 7 PřestZ podobá, se jmenuje…', options:['hardcore restriction','single and continuous infringement','safe harbour','de minimis'], correct:1, explain:'Jediné a pokračující porušení. České soudy ale vyžadují konkrétnější popis útoků ve výroku.'}
 ],
 attack:{who:'Advokát BABY DIREKT', text:'„Úřad má e-maily jen s několika odběrateli. Přesto chce pokutu za celou síť a celé období 2011–2018.“', options:[
  {t:'Pokuta se počítá z celého obratu, na počtu útoků nezáleží.', ok:false, fb:'Záleží. Rozsah prokázaných útoků určuje rozsah přestupku i základ pokuty.'},
  {t:'Má pravdu v tom, že výrok i pokuta musí odpovídat prokázaným dílčím útokům. Úřad zúží výrok na odběratele a období s doloženou shodou vůlí a přepočítá pokutu.', ok:true, fb:'Ano. Přezkoumatelnost je důležitější než velkolepost.'},
  {t:'Advokát nemá právo námitky vznášet.', ok:false, fb:'Má. Právo na obhajobu je základ řízení.'}]},
 expost:`<p>NSS (6. 11. 2023, 4 As 236/2022-161) potvrdil, že výrok musí popisovat každý útok. Podobně v případu <b>Garland</b> (KS v Brně 3. 7. 2024, 31 Af 47/2022-968; NSS 12. 3. 2025, 4 As 146/2024-81) soudy znovu zdůraznily nutnost prokazovat shodu vůlí a odlišit RPM od jednostranného doporučení. RPM přitom tvoří přes třetinu probíhajících řízení ÚOHS.</p>`,
 commission:{who:'Romana Skácelová', text:'Jaký je praktický dopad této judikatury pro úřad?', options:[
  {t:'RPM už nelze trestat.', ok:false, fb:'Lze, jen s pečlivějším dokazováním.'},
  {t:'Úřad musí důkazy sbírat po odběratelích a stavět výrok jako výčet útoků; u velkých sítí to zvyšuje náklady šetření a vede k užšímu, ale obhajitelnému výroku.', ok:true, fb:'Ano. Problém velkého množství odběratelů je přesně ten, který přednáška zmiňuje.'},
  {t:'Stačí obecný popis jednání.', ok:false, fb:'Právě to soud odmítl.'}]},
 takeaway:'Dobrá ekonomie bez procesně obhajitelného výroku u soudu neobstojí.'
});

/* ===== TÝDEN 10 ===== */
MISSIONS.push({
 id:'t10', calc:[6], order:10, week:'Týden 10', title:'Monopson na Slovensku', guest:'Vladimír Peciar & Mário Kajan · PMÚ SR', tags:['trh práce','monopson','HHI','no-poach'],
 budget:12,
 event:{title:'25 % pozorování nemá kód místa výkonu práce', text:'Data Sociální pojišťovny (cca 2,5 mil. pozorování měsíčně v roce 2023) mají u čtvrtiny záznamů prázdný kód místa výkonu práce (KMVP). Imputace je v ceně expertizy „Čištění dat“.', effect:{}},
 briefing:`<p>Slovenský trh práce je velmi napjatý (rekordně nízká nezaměstnanost, rekordní poptávka po práci), podíl mezd na produktu ale zůstává nízký. Úsek hlavního ekonoma PMÚ SR zkoumá, zda za tím může být <b>monopsonní síla zaměstnavatelů</b>, koncentrace na lokálních trzích práce nebo kartely (no-poach, wage-fixing).</p>`,
 role:'Analytik úseku hlavního ekonoma PMÚ SR.',
 memo:'„Mzdy nejsou ceny rohlíků. Ale ekonomie je stejná. Jen trh je obrácený.“',
 goals:['Spočítat markdown práce a elasticitu nabídky práce','Vymezit lokální trh práce (ISCO 3 × FMR)','Spočítat HHI s váženými úvazky','Rozlišit indicii kartelu od důkazu'],
 source:'Peciar, V., Kajan, M.: Hospodárska súťaž na Slovenskom trhu práce, ÚHE PMÚ SR, listopad 2025.',
 common:[{title:'Model monopsonní síly', reveal:`<p>Markdown je rozdíl mezi mezním příjmovým produktem práce a mzdou, analogie cenové marže:</p><p class="formula">Markdown ≡ MRPL / w = 1 + 1/ε</p><p class="small">Značení: v PDF PMÚ je vzorec zapsán jako <span class="formula">e + 1</span>, kde <b>e je inverzní elasticita</b> (e = 1/ε). Ve hře i v kalkulačce používáme ε = elasticita nabídky práce firmě, tedy zápis 1 + 1/ε.</p>
  <p>Z produkční funkce (účetní závěrky 10 let, inspirace Yeh et al. 2022):</p><p class="formula">μm = θm · PQ / PM ; μl = θl · PQ / wL · 1/μm</p><p>θ jsou výstupové elasticity mezispotřeby a práce, PQ tržby, PM mezispotřeba, wL osobní náklady. Agregace váženým harmonickým průměrem podle tržeb.</p>`}],
 expertises:[
  {id:'pf', name:'Odhad produkční funkce', cost:4, desc:'Elasticity výrobních faktorů pro vybraný sektor. '+HD, reveal:`<p>${HD} Sektor stavebnictví: θl = <b>0,60</b>, θm = <b>0,50</b>. Typická firma: tržby PQ = <b>100</b>, mezispotřeba PM = <b>40</b>, osobní náklady wL = <b>30</b> (mil. EUR).</p>`},
  {id:'clean', name:'Čištění dat KMVP', cost:3, desc:'Kaskádová imputace místa výkonu práce.', reveal:`<p>Postup PMÚ: Bratislava a Košice přiřazeny přímo podle obce; jinde kaskáda – shoda okresu místa výkonu práce s okresem zaměstnavatele, pak fyzické osoby, jinak NA. Vyřazeny e-learning, dojíždění a práce v zahraničí. Výsledek: chybějících KMVP z <b>~25 %</b> na <b>~5 %</b>.</p>`},
  {id:'hhi', name:'Data o zaměstnanosti v FMR', cost:3, desc:'Zaměstnanci podle firem v jednom FMR × ISCO 3. '+HD, reveal:`<p>${HD} FMR Žilina, ISCO 3 „Svářeči“: Firma A 100 plných úvazků. Firma B 60 plných úvazků a 80 osob na dohody. Firma C 40 plných úvazků.</p><p>Váhy PMÚ: plný pracovní poměr = 1, dohody = 0,5 (× kalendářní dny / 365).</p>`},
  {id:'zpo', name:'Screening mobility v ZPO', cost:3, desc:'Přechody zaměstnanců mezi členy sdružení.', reveal:`<p>Mezi firmami, které jsou členy jednoho sdružení právnických osob (ZPO), je mobilita zaměstnanců jen <b>0,2 %</b>. Mzdové rozdělení ve firmách ZPO je výrazně užší a níže než u ostatních firem na stejném lokálním trhu práce.</p>`}
 ],
 tasks:[
  {id:'a', type:'num', points:10, needs:'pf', q:'Spočítej cenovou marži μm = θm · PQ / PM.', answer:1.25, tol:0.005, unit:'', dec:2, explain:'0,50 × 100 / 40 = 1,25.'},
  {id:'b', type:'num', points:12, needs:'pf', q:'Spočítej markdown práce μl = θl · PQ / wL · 1/μm.', answer:1.6, tol:0.01,mistakes:[{v:2,tol:0.01,msg:'Zapomněl(a) jsi vydělit cenovou marží μm = 1,25.'},{v:2.5,tol:0.01,msg:'Násobil(a) jsi μm místo dělení.'}], unit:'', dec:2, hint:'0,60 × 100 / 30 = 2; vyděl μm.', explain:'2 / 1,25 = 1,6. Mezní příjmový produkt práce je o 60 % vyšší než mzda.'},
  {id:'c', type:'num', points:10, needs:'pf', q:'Jaká elasticita nabídky práce firmě ε odpovídá markdownu 1,6? Ve standardním zápisu markdown = 1 + 1/ε (v PDF PMÚ zapsáno jako e + 1, kde e = 1/ε je inverzní elasticita).', answer:1.67, tol:0.02,mistakes:[{v:0.6,tol:0.02,msg:'0,6 je inverzní elasticita e (značení PMÚ). Otázka se ptá na ε = 1/e.'}], unit:'', dec:2, explain:'1/ε = 0,6, tedy ε ≈ 1,67. Čím nižší elasticita, tím větší monopsonní síla.'},
  {id:'d', type:'num', points:12, needs:'hhi', q:'Spočítej HHI pro trh svářečů v FMR Žilina s váhami PMÚ.', answer:3750, tol:10,mistakes:[{v:3980,tol:15,msg:'Počítal(a) jsi dohody jako plné úvazky. Podle PMÚ mají váhu 0,5.'}], unit:'', dec:0, hint:'Firma B má 60 + 80 × 0,5 = 100 ekvivalentů. Celkem 240.', explain:'Podíly 41,67 %, 41,67 %, 16,67 %: HHI = 1 736 + 1 736 + 278 = 3 750. Vysoce koncentrovaný lokální trh práce – málo outside options.'},
  {id:'e', type:'mc', points:10, needs:'clean', q:'Proč PMÚ vymezuje trh jako ISCO 3 × funkční městský region, a ne jen region?', options:['Kvůli dostupnosti dat','Konkurence o zaměstnance probíhá uvnitř profese a v dosahu dojížďky; samotný region by smíchal svářeče s účetními a HHI by vyšlo uměle nízké','Protože to vyžaduje EU','Protože FMR je totéž co kraj'], correct:1, explain:'Podle přednášky: „Iba na úrovni FMR nedáva zmysel.“ Rozhoduje, kdo si s kým konkuruje.'},
  {id:'f', type:'mc', kind:'trap', points:12, needs:'zpo', q:'Mobilita uvnitř ZPO je 0,2 %. Je to důkaz no-poach kartelu?', options:['Ano, nízká mobilita dokazuje dohodu','Je to silná indicie pro zahájení šetření, ale ne důkaz: nízkou mobilitu mohou vysvětlit i specifické dovednosti, vzdálenost nebo non-compete doložky; je třeba hledat komunikaci a výměnu informací','Ne, mobilita se v soutěžním právu nesleduje','Ano, pokud je HHI vysoké'], correct:1,
   explain:'Data screening ukáže, kde hledat. Navíc: non-compete doložky nejsou porušením soutěžního práva, i když mohou mít ekonomicky podobný účinek.'}
 ],
 attack:{who:'Zástupce zaměstnavatelů', text:'„Na Slovensku je rekordně nízká nezaměstnanost. Zaměstnavatelé přece nemohou mít tržní sílu.“', options:[
  {t:'Má pravdu, napjatý trh vylučuje monopson.', ok:false, fb:'Makro napětí neříká nic o lokálních trzích konkrétních profesí.'},
  {t:'Makroekonomické napětí neznamená absenci síly na lokálních trzích práce: podíl mezd na produktu zůstává nízký a markdowny jsou vyšší ve stavebnictví, síťových odvětvích a těžbě.', ok:true, fb:'Ano. Mikro pohled (profese × region) je jádrem analýzy.'},
  {t:'Nezaměstnanost se v analýze nepoužívá.', ok:false, fb:'Používá, jen jako kontext.'}]},
 expost:`<p>PMÚ SR vydal v září 2024 <b>usměrnění ke kartelům na trhu práce</b> (no-poach a wage-fixing jako tvrdá omezení). Studie ukázala, že tržní síla zaměstnavatelů mírně klesá, po krizi ale naznačuje obrat (zisky na úkor zaměstnanců a spotřebitelů?). Doporučení: infrastruktura a mobilita, aktivní politiky trhu práce – a v soutěžní politice usměrnění k vymezení trhů práce a zohlednění trhu práce v revizi EU Merger Guidelines.</p>`,
 commission:{who:'Vladimír Peciar (hlavní ekonom PMÚ SR)', text:'Jak by se analýza trhu práce měla promítnout do posuzování fúzí?', options:[
  {t:'Nijak, fúze se týkají jen trhů výrobků.', ok:false, fb:'Revize EU Merger Guidelines (2025) trh práce výslovně zvažuje.'},
  {t:'Posoudit dopad na lokální trhy práce: změnu HHI v relevantních FMR × ISCO, outside options zaměstnanců a riziko poklesu mezd či mobility.', ok:true, fb:'Ano. Stejné nástroje (HHI, diverze) se dají použít i na straně poptávky po práci.'},
  {t:'Zakázat všechny fúze velkých zaměstnavatelů.', ok:false, fb:'Nepřiměřené.'}]},
 takeaway:'Monopson je zrcadlo monopolu. Nástroje zůstávají stejné, trh se vymezuje přes profese a dojížďku.'
});
