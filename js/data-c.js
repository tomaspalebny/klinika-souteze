/* ===== TÝDEN 11 ===== */
MISSIONS.push({
 id:'t11', calc:[3,2], order:11, week:'Týden 11', title:'Notifikace: fáze I, nebo fáze II?', guest:'Robert Neruda · Havel & Partners', tags:['fúze','HHI','GUPPI','závazky'],
 budget:10,
 event:{title:'Host je online', text:'Seminář proběhl online a slidy nejsou v osnově. Spis je proto postaven na nástrojích z týdnů 2, 3 a 13. Čísla jsou herní data.', effect:{}},
 briefing:`<p>Klient, regionální řetězec lékáren <b>MedPlus</b> (podíl 25 %), kupuje konkurenta <b>Zdravá lékárna</b> (15 %). Další hráči mají 30 %, 20 % a 10 %. ${HD}</p>
 <p>Jsi advokát kupujícího. Cíl: připravit notifikaci tak, aby ÚOHS fúzi schválil ve <b>fázi I</b>, případně se závazky, a nedopustit, aby se řízení protáhlo do fáze II.</p>`,
 role:'Advokát v týmu soutěžního práva.',
 memo:'„Klient chce closing do léta. Úřad chce důkazy. My chceme obojí. Začni předjednáním.“',
 goals:['Spočítat HHI před a po fúzi a deltu','Spočítat GUPPI','Navrhnout přiměřené závazky','Zvolit procesní strategii'],
 source:'Herní spis podle praxe fúzní advokacie; nástroje z přednášek Chiniho (DR, UPP), Málka a Schwarze (kritické oblasti).',
 common:[{title:'Tržní podíly (národní trh) '+HD, reveal:`<p>MedPlus 25 %, Zdravá lékárna 15 %, Lékárny Alfa 30 %, Beta 20 %, ostatní 10 %.</p>`}],
 expertises:[
  {id:'hhi', name:'Výpočet koncentrace', cost:2, desc:'HHI a delta pro národní trh.', reveal:`<p>Prahy z pokynů EK k horizontálním fúzím: obavy nepravděpodobné, je-li HHI po fúzi mezi 1 000 a 2 000 a delta pod 250, nebo HHI nad 2 000 a delta pod 150.</p>`},
  {id:'dr', name:'Šetření zákazníků (diverze)', cost:3, desc:'Kam by šli zákazníci Zdravé lékárny, kdyby zavřela. '+HD, reveal:`<p>${HD} Diversion ratio Zdravá lékárna → MedPlus: <b>30 %</b>. Marže MedPlus: <b>40 %</b>. Ceny obou řetězců srovnatelné (poměr cen 1).</p><p class="formula">GUPPI_Z = DR(Z→M) × marže M × P_M / P_Z</p>`},
  {id:'local', name:'Lokální analýza spádových oblastí', cost:4, desc:'Překryvy prodejen v 15minutových izochronách. '+HD, reveal:`<p>${HD} Ze 120 lokalit má překryv 38. Kritické oblasti (společný podíl nad 40 % a přírůstek nad 20 p. b.): <b>6 lokalit</b> se 14 lékárnami Zdravé lékárny.</p>`},
  {id:'eff', name:'Studie efektivit', cost:3, desc:'Úspory v nákupu a logistice. '+HD, reveal:`<p>${HD} Klient tvrdí úspory 2 % z nákupních cen. Polovina úspor je doložena smlouvami s distributory, druhá polovina je odhad managementu.</p>`}
 ],
 tasks:[
  {id:'a', type:'num', points:8, needs:'hhi', q:'HHI před fúzí?', answer:2250, tol:5, unit:'', dec:0, explain:'625 + 225 + 900 + 400 + 100 = 2 250.'},
  {id:'b', type:'num', points:10, needs:'hhi', q:'Delta HHI fúze?', answer:750, tol:5,mistakes:[{v:3000,tol:5,msg:'To je HHI po fúzi. Delta je rozdíl: 2 × 25 × 15.'},{v:375,tol:5,msg:'Delta je 2 × s1 × s2, nezapomeň na dvojku.'}], unit:'', dec:0, hint:'Δ = 2 × s1 × s2', explain:'2 × 25 × 15 = 750. HHI po fúzi = 3 000.'},
  {id:'c', type:'mc', points:10, needs:'hhi', q:'Co z koncentrace plyne pro řízení?', options:['Bezpečný přístav, fáze I bez problémů','HHI po fúzi nad 2 000 a delta 750 – úřad bude mít obavy; je třeba ekonomický argument nebo závazky','Fúze je automaticky zakázána','HHI se u fúzí nepoužívá'], correct:1, explain:'Prahy jsou jen první síto. Konečné posouzení stojí na účincích (diverze, lokální překryvy).'},
  {id:'d', type:'num', points:12, needs:'dr', q:'GUPPI pro Zdravou lékárnu (v %)?', answer:12, tol:0.2,mistakes:[{v:0.12,tol:0.005,msg:'Zadal(a) jsi desetinné číslo. Odpověď chceme v procentech: 0,12 = 12 %.'},{v:30,tol:0.2,msg:'To je jen diversion ratio. GUPPI ho násobí marží druhé strany.'}], unit:'%', dec:1, explain:'0,30 × 0,40 × 1 = 12 %. Obvyklý orientační práh je kolem 5–10 %, GUPPI 12 % signalizuje významný tlak na zvýšení cen.'},
  {id:'e', type:'mc', points:12, needs:'local', q:'Jaké závazky nabídneš?', options:['Behaviorální: neměnit ceny po dobu 2 let','Strukturální: odprodej 14 lékáren Zdravé lékárny v 6 kritických oblastech vhodnému kupci (up-front buyer)','Žádné, efektivity vše vyváží','Odprodej celé Zdravé lékárny'], correct:1,
   explain:'Strukturální závazek cílený na kritické oblasti, jako u EG/OMV (odprodej 48 čerpacích stanic). Cenové závazky se těžko monitorují.'},
  {id:'f', type:'mc', kind:'trap', points:10, needs:'eff', q:'Jak naložíš s tvrzenými efektivitami 2 %?', options:['Uvedu celé 2 % jako hlavní argument','Uplatním jen doloženou polovinu (1 %), ukážu, že je specifická pro fúzi a přenese se na spotřebitele; nebudu na ní stavět celou obhajobu','Efektivity se ve fúzích nikdy neuznávají','Uvedu 4 %, aby bylo z čeho slevit'], correct:1,
   explain:'Efektivity musí být ověřitelné, specifické pro fúzi a přínosné pro spotřebitele. Neověřený odhad managementu oslabí kredibilitu celé notifikace.'},
  {id:'g', type:'mc', points:10, q:'Jaká procesní strategie je nejrozumnější?', options:['Podat notifikaci bez předjednání a čekat','Předjednání (pre-notification) s úřadem, sdílení lokální analýzy a návrh závazků už ve fázi I','Fúzi realizovat a oznámit až potom','Rozdělit transakci na menší části pod prahy'], correct:1, explain:'Uskutečnění před povolením (gun-jumping) i umělé dělení transakce jsou porušení. Předjednání zkracuje řízení.'}
 ],
 attack:{who:'Konkurent Lékárny Alfa (třetí strana)', text:'„Po fúzi vznikne druhý největší hráč s 40 %. Úřad musí fúzi zakázat.“', options:[
  {t:'Podíl 40 % fúzi automaticky vylučuje.', ok:false, fb:'Neexistuje automatický práh zákazu.'},
  {t:'Celostátní podíl zakrývá, že problém je lokální; odprodej v kritických oblastech odstraňuje překryvy a zbývající trh zůstává konkurenční s Alfou jako lídrem.', ok:true, fb:'Ano. Námitky konkurentů se posuzují z hlediska spotřebitelů, ne konkurentů.'},
  {t:'Konkurent nemá právo se vyjadřovat.', ok:false, fb:'Třetí strany se k fúzím vyjadřovat mohou.'}]},
 expost:`<p>${HD} Úřad schválil fúzi ve fázi I se závazkem odprodeje 14 lékáren. Ex post (po 2 letech) ceny volně prodejných léků v kritických oblastech nevzrostly, kupec odprodaných lékáren si udržel tržby. Ve dvou oblastech mimo kritické ale ceny vzrostly o 3 % – práh pro kritickou oblast byl možná nastaven příliš měkce.</p>`,
 commission:{who:'Marián Minárik (Havel & Partners)', text:'Co je největší riziko pro advokáta v takové transakci?', options:[
  {t:'Že klient zaplatí vysoký poplatek.', ok:false, fb:'To je spíš riziko klienta.'},
  {t:'Ztráta kredibility u úřadu kvůli nadsazeným efektivitám nebo neúplným údajům – to prodlouží řízení a oslabí i dobré argumenty.', ok:true, fb:'Ano. Kredibilita je kapitál, který se v dalších transakcích s úřadem vrací.'},
  {t:'Že úřad bude chtít data.', ok:false, fb:'To je běžná součást řízení.'}]},
 takeaway:'Ve fúzích vyhrává ten, kdo ukáže problém dřív než úřad a nabídne cílené řešení.'
});

/* ===== TÝDEN 12 ===== */
MISSIONS.push({
 id:'t12', order:12, week:'Týden 12', title:'Dohoda, nebo jednostranné jednání?', guest:'Jiří Kindl · Skils', tags:['vertikální dohody','bloková výjimka','Delimitis'],
 budget:9,
 event:{title:'Předseda ÚOHS zrušil závěr „by object“', text:'V obdobném případu (Fashion Arena) chyběla analýza uzavření trhu. Úřad chce, abys tentokrát účinky posoudil – nebo přesvědčivě zdůvodnil, proč nejsou třeba.', effect:{}},
 briefing:`<p>Narušením soutěže se nerozumí jakékoli omezení volnosti podniků, ale negativní vliv na cenu, kvantitu, kvalitu a rozsah nabídky. Dohody s cílem narušit soutěž se liší od dohod s účinkem. U vertikálních dohod je přístup výrazně vstřícnější než u horizontálních – zejména díky <b>blokové výjimce</b>.</p>
 <p>Dostáváš sadu vertikálních ujednání od klientů. U každého rozhodni, zda je kryto, a zda je třeba analýza účinků.</p>`,
 role:'Advokát poskytující compliance posouzení.',
 memo:'„RPM tvoří přes třetinu řízení úřadu. Klienti se ptají, co smějí. Odpověz jim, než se zeptá úřad.“',
 goals:['Aplikovat blokovou výjimku (30% prahy, tvrdá omezení, vyloučená omezení)','Použít doktrínu Delimitis','Rozpoznat, kdy je nutná foreclosure analýza'],
 source:'Kindl, J.: Posuzování vertikálních dohod, 9. 12. 2025.',
 common:[{title:'Bloková výjimka – základ', reveal:`<ul><li>Podíl dodavatele i odběratele pod <b>30 %</b>.</li><li>Tvrdá omezení (ruší výjimku pro celou dohodu): stanovení minimální nebo pevné ceny (RPM), většina teritoriálních a zákaznických omezení, zákaz online prodeje jako celku.</li><li>Vyloučená omezení (nevztahuje se na ně výjimka, zbytek dohody zůstává): např. zákaz soutěže na dobu neurčitou nebo delší než <b>5 let</b>.</li><li>Maximální a doporučené ceny jsou kryty, pokud nepůsobí jako fixní.</li></ul>`}],
 expertises:[
  {id:'prazdroj', name:'Spis Plzeňský Prazdroj / Radegast', cost:3, desc:'Pivní smlouvy 2001–2006.', reveal:`<p>Desetileté exkluzivní pivní smlouvy s hospodami. Pokuta <b>2,3 mil. Kč</b> (2003). Podíl PP na trhu ~<b>45 %</b>, ale smlouvy vázaly <b>méně než 5 %</b> trhu a <b>více než 70 %</b> odbytových míst bylo volných.</p><p>Výsledek (individuální výjimka 2006): exkluzivita max. <b>70 %</b> historických odběrů, max. <b>5 let</b>, výpovědní lhůta <b>3 měsíce</b>.</p>`},
  {id:'fashion', name:'Spis Fashion Arena Prague Outlet', cost:3, desc:'Radius clauses v nájemních smlouvách 2017–2019.', reveal:`<p>Nájemci (značky) se zavázali neotevřít prodejnu v určitém okruhu od outletu. Prvoinstanční závěr: dohoda s cílem narušit soutěž. Předseda ÚOHS rozhodnutí zrušil – chyběla analýza uzavření trhu. Po provedené foreclosure analýze bylo řízení v prosinci 2019 <b>zastaveno</b>.</p>`},
  {id:'cases', name:'Sada klientských ujednání', cost:3, desc:'Šest dohod k posouzení.', reveal:`<div class="tablewrap"><table><tr><th>#</th><th>Klient a produkt</th><th class="n">Podíl dodavatele</th><th class="n">Podíl odběratele</th><th>Klíčové ujednání</th></tr>
 <tr><td>1</td><td>Kávovary – síť kaváren</td><td class="n">25 %</td><td class="n">12 %</td><td>Exkluzivní odběr kávy na 4 roky</td></tr>
 <tr><td>2</td><td>Kočárky – e-shopy</td><td class="n">20 %</td><td class="n">8 %</td><td>„Prodejní cena nesmí klesnout pod ceník MOC“</td></tr>
 <tr><td>3</td><td>Kosmetika – drogerie</td><td class="n">18 %</td><td class="n">22 %</td><td>Maximální prodejní cena, doporučené ceny bez sankcí</td></tr>
 <tr><td>4</td><td>Pivo – hospody</td><td class="n">22 %</td><td class="n">1 %</td><td>Zákaz čepovat jiné pivo po dobu 7 let</td></tr>
 <tr><td>5</td><td>Zemědělské stroje – dealer</td><td class="n">35 %</td><td class="n">15 %</td><td>Výhradní distribuce v kraji</td></tr>
 <tr><td>6</td><td>Hodinky – prodejci</td><td class="n">15 %</td><td class="n">5 %</td><td>Úplný zákaz prodeje přes internet</td></tr></table></div><p class="small muted">${HD}</p>`},
  {id:'rpm', name:'RPM: přínosy a náklady', cost:2, desc:'Ekonomická debata z přednášky.', reveal:`<p>Přínosy: řešení free-ridingu na službách (Telser), podpora vstupu nového produktu, odstranění <b>dvojí marže</b> (to ale řeší maximální RPM nebo závazek minimálního odběru). Náklady: usnadnění koluze mezi dodavateli nebo prodejci, ochrana neefektivních prodejců, vyšší ceny. Kindl: bylo by vhodné opustit koncept RPM jako tvrdého omezení pro účely pravidla de minimis.</p>`}
 ],
 tasks:[
  {id:'a', type:'cls', points:16, needs:'cases', q:'Posuď ujednání podle blokové výjimky.', cats:['Kryto blokovou výjimkou','Vyloučené omezení – jen tato klauzule nekryta','Tvrdé omezení – výjimka padá pro celou dohodu','Mimo výjimku (podíl nad 30 %) – individuální posouzení'],
   items:[{t:'Dodavatel 25 %, exkluzivní odběr na 4 roky',c:0},{t:'Dodavatel 20 %, minimální prodejní cena pro e-shopy',c:2},{t:'Dodavatel 18 %, maximální prodejní cena',c:0},{t:'Dodavatel 22 %, zákaz soutěže na 7 let',c:1},{t:'Dodavatel 35 %, výhradní distribuce v regionu',c:3},{t:'Dodavatel 15 %, úplný zákaz prodeje přes internet',c:2}],
   explain:'RPM a úplný zákaz online prodeje jsou tvrdá omezení. Zákaz soutěže nad 5 let je vyloučené omezení. Nad 30 % se dohoda nekryje, ale není automaticky zakázaná – posuzuje se individuálně.'},
  {id:'b', type:'mc', points:12, needs:'prazdroj', q:'Proč Prazdroj s 45% podílem nakonec získal individuální výjimku?', options:['Protože pivo je národní statek','Podle Delimitis rozhoduje kumulativní uzavření trhu: smlouvy vázaly méně než 5 % trhu, přes 70 % míst bylo volných, takže vstup nebyl zablokován','Protože pokuta byla zaplacena','Protože smlouvy byly ústní'], correct:1,
   explain:'Delimitis (C-234/89): posuzuje se, zda síť smluv významně přispívá k uzavření trhu, s ohledem na podíl vázaných míst a délku smluv.'},
  {id:'c', type:'mc', points:10, needs:'prazdroj', q:'Které podmínky výjimky omezují uzavření trhu nejvíc?', options:['Výše pokuty','Strop 70 % historických odběrů, maximálně 5 let a tříměsíční výpověď – hospoda může část odebírat od konkurence a smlouvu rychle opustit','Zákaz reklamy','Povinnost čepovat jen ležák'], correct:1, explain:'Všechny tři snižují bariéru vstupu pro konkurenční pivovary.'},
  {id:'d', type:'mc', kind:'trap', points:12, needs:'fashion', q:'Proč závěr „by object“ u radius clauses neobstál?', options:['Radius clauses jsou vždy legální','U ujednání, která nejsou zjevně škodlivá, nestačí formální kvalifikace; úřad musel posoudit, zda klauzule skutečně uzavírají trh (alternativní lokality, podíl vázaných značek)','Protože outlet je malý','Kvůli promlčení'], correct:1,
   explain:'Stejná logika jako SuperBock: kvalifikace „by object“ vyžaduje dostatečnou škodlivost v kontextu. Jinak je nutná analýza účinků.'},
  {id:'e', type:'mc', points:8, needs:'rpm', q:'Který problém lze řešit maximálním RPM místo minimálního?', options:['Free-riding na službách','Dvojí marže (double marginalization)','Koluzi mezi prodejci','Paralelní dovoz'], correct:1, explain:'Maximální cena brání prodejci přidat vlastní monopolní marži navíc k marži výrobce.'},
  {id:'f', type:'mc', points:8, q:'Kdy může být i zdánlivě jednostranné jednání dodavatele „dohodou“?', options:['Nikdy','Když distributor výslovně nebo konkludentně přistoupí na výzvu (např. podmínka dodržování cen pro přijetí do sítě)','Vždy, když jde o velkou firmu','Jen když je to napsáno ve smlouvě'], correct:1, explain:'AEG-Telefunken, Sandoz. Naopak Bayer: bez přistoupení distributorů dohoda není.'}
 ],
 attack:{who:'Obchodní ředitel klienta', text:'„Minimální ceny potřebujeme, jinak e-shopy zničí kamenné prodejny, které poskytují poradenství.“', options:[
  {t:'Pak minimální ceny klidně zaveďte, je to legitimní cíl.', ok:false, fb:'RPM zůstává v EU tvrdým omezením. Argument free-ridingu je možný jen v individuálním posouzení podle čl. 101 odst. 3 a velmi obtížně obhajitelný.'},
  {t:'Free-riding řešte nástroji mimo RPM: selektivní distribuce s kvalitativními kritérii, odměny za služby, doporučené ceny bez nátlaku, případně dvojí ceník podle nákladů kanálu, pokud splní podmínky.', ok:true, fb:'Ano. Cíl lze legitimně sledovat méně restriktivními prostředky.'},
  {t:'Domluvte se s e-shopy ústně, nebude to vidět.', ok:false, fb:'Přesně tak vznikl případ BABY DIREKT.'}]},
 expost:`<p>RPM řízení dál přibývají a soudy zpřísňují nároky na dokazování (Baby Direkt, Garland). Nová vertikální bloková výjimka EU (2022) zároveň uvolnila dvojí ceny pro online a offline kanál a zpřesnila pravidla pro online tržiště a srovnávače. Pro klienty to znamená více prostoru pro diferenciaci kanálů – ale ne pro minimální ceny.</p>`,
 commission:{who:'Jiří Kindl', text:'Kdy bys klientovi doporučil analýzu účinků i u dohody pod blokovou výjimkou?', options:[
  {t:'Nikdy, pod 30 % je vše bezpečné.', ok:false, fb:'Bezpečný přístav padá u tvrdých omezení a může být odňat při kumulativních sítích smluv.'},
  {t:'Když trh pokrývají paralelní sítě podobných smluv (kumulativní efekt), kdy může dojít k odnětí výjimky, nebo když jsou ve hře tvrdá omezení.', ok:true, fb:'Ano. Delimitis a pivní smlouvy jsou typická ukázka.'},
  {t:'Jen když o to požádá úřad.', ok:false, fb:'Compliance je preventivní.'}]},
 takeaway:'Forma dohody určuje, kolik ekonomie potřebuješ. Bloková výjimka je bezpečný přístav, ne slepá skvrna.'
});

/* ===== TÝDEN 13 ===== */
MISSIONS.push({
 id:'t13', calc:[3], order:13, week:'Týden 13', title:'Spádová oblast', guest:'Moritz Schwarz · BWB & Universität Wien', tags:['lokální trhy','catchment area','fúze'],
 budget:10,
 briefing:`<p>Mnoho trhů je lokálních: suroviny jako dřevo a cement, denní potřeby jako čerpací stanice, potraviny, bankomaty. Analýza „shora“ (národní podíly) je příliš nepřesná a hrozí falešně negativní závěry. Hlavním nástrojem je <b>spádová oblast</b> (catchment area): polygon kolem výchozího bodu, který zahrnuje všechna „relevantní“ místa.</p>
 <p>Řetězec čerpacích stanic <b>Alpa</b> kupuje stanice řetězce <b>Benz</b> v jednom regionu. Posuď lokální dopad. ${HD}</p>`,
 role:'Ekonom soutěžního úřadu (rakouský BWB v herní variantě).',
 memo:'„Spotřebitel nečte mapu jako ekonom. Čte ji jako navigaci.“',
 goals:['Zvolit způsob kreslení spádové oblasti a poloměr','Spočítat podíly v izochroně a najít kritické oblasti','Rozpoznat řetězec substituce a past „druhé strany dálnice“'],
 source:'Schwarz, M.: Competition and Market Definition in Local Markets, Masaryk University, 16. 12. 2025.',
 common:[{title:'Způsoby kreslení spádových oblastí', reveal:`<ul><li>Administrativní hranice (např. NUTS) – snadno dostupné, ekonomicky hrubé</li><li>Vzdušná čára (radius v km)</li><li>Silniční síť a izochrony (minuty jízdy)</li><li>Firm-centric (kolem prodejny) vs. customer-centric (kolem zákazníka)</li></ul><p>Data: souřadnice prodejen, silniční síť a rychlosti, charakteristiky prodejen, šetření zákazníků; software ArcGIS, GeoPandas, Stata, R.</p>`}],
 expertises:[
  {id:'loyal', name:'Data věrnostních karet', cost:3, desc:'Kam jezdí zákazníci tankovat (postup BKartA v EG/OMV).', reveal:`<p>Postup BKartA: PSČ zákazníků každé stanice, vzdálenost od stanice k těžišti PSČ, seřazení podle doby jízdy a kumulativní podíl tržeb. Průměr přes stanice → zvolené jednotné poloměry <b>20 a 30 minut jízdy</b>. ${HD} V regionu dosahuje 80 % tržeb do 18 minut.</p>`},
  {id:'iso', name:'Stanice v 20min izochroně', cost:3, desc:'Stanice dosažitelné do 20 minut od stanice Benz v Lindau. '+HD, reveal:`<div class="tablewrap"><table><tr><th>Stanice</th><th>Vlastník</th><th class="n">Min. jízdy</th><th class="n">Tržby (mil. €)</th></tr>
   <tr><td>Benz Lindau (cíl)</td><td>Benz</td><td class="n">0</td><td class="n">4</td></tr><tr><td>Alpa Nord</td><td>Alpa</td><td class="n">6</td><td class="n">5</td></tr><tr><td>Alpa Hafen</td><td>Alpa</td><td class="n">12</td><td class="n">3</td></tr><tr><td>Benz Ost</td><td>Benz</td><td class="n">15</td><td class="n">2</td></tr><tr><td>Shell Wangen</td><td>Shell</td><td class="n">14</td><td class="n">4</td></tr><tr><td>Jet Autobahn (protisměr)</td><td>Jet</td><td class="n">9</td><td class="n">2</td></tr></table></div><p class="small muted">Jet leží na odpočívadle v protisměru dálnice, z města dostupný jen přes 9 minut objížďky.</p><div data-widget="lindau"></div>`},
  {id:'survey', name:'Výstupní šetření zákazníků', cost:4, desc:'Diverze podle vzdálenosti (postup CMA v Sainsbury’s/Asda).', reveal:`<p>CMA vážila spádové oblasti podle diferenciace, velikosti a vzdálenosti a počítala GUPPI po prodejnách. ${HD} V Lindau: kdyby stanice Benz zavřela, 41 % zákazníků by šlo k Alpa Nord, 6 % k Jet Autobahn.</p>`},
  {id:'coord', name:'Cenová data stanic', cost:2, desc:'Hodinové ceny, pořadí a načasování změn.', reveal:`<p>${HD} Alpa mění ceny první, ostatní do 30 minut následují. Stejná trojice konkurentů se opakuje ve 9 z 11 oblastí regionu. Cenové cykly s týdenní periodou.</p>`}
 ],
 tasks:[
  {id:'a', type:'num', points:12, needs:'iso', q:'Společný podíl Alpa + Benz na tržbách v 20min izochroně (všechny stanice v tabulce, v %)?', answer:70, tol:0.3,mistakes:[{v:77.8,tol:0.3,msg:'Vyřadil(a) jsi stanici Jet. Tady se zatím ptáme na všechny stanice v tabulce, Jet řeší další úloha.'},{v:40,tol:0.3,msg:'To je jen podíl Alpa. Přičti stanice Benz.'}], unit:'%', dec:1, hint:'Alpa 5 + 3, Benz 4 + 2, celkem 20.', explain:'(8 + 6) / 20 = 70 %.'},
  {id:'b', type:'mc', points:10, needs:'iso', q:'Je oblast kritická podle pravidla „společný podíl nad 40 % a přírůstek nad 20 p. b.“?', options:['Ne, přírůstek je jen 10 p. b.','Ano: podíl 70 %, přírůstek (podíl Benz) 30 p. b.','Nelze určit','Ano, ale jen kvůli Shell'], correct:1, explain:'Benz přináší 6 z 20 = 30 p. b. Oblast je kritická.'},
  {id:'c', type:'mc', kind:'trap', points:12, needs:'iso', q:'Stanice Jet je 9 minut jízdy daleko, ale na odpočívadle v protisměru dálnice. Co s ní?', options:['Ponechat, je v izochroně','Zvážit vyloučení nebo nižší váhu: spotřebitel ji jako substitut nevnímá (nevýhodná dostupnost), zahrnutím by se podíl stran podhodnotil','Přičíst ji k Alpa','Zdvojnásobit její váhu'], correct:1,
   explain:'Schwarz: některé stanice jsou neintuitivně dostupné (druhá strana dálnice), spotřebitel je nevnímá jako substituty a jejich zahrnutí podhodnocuje podíl stran. Bez Jet je společný podíl 14/18 = 77,8 %.'},
  {id:'d', type:'mc', points:10, needs:'loyal', q:'Proč BKartA zvolila dva poloměry (20 a 30 min)?', options:['Kvůli zákonu','Jako test robustnosti: závěr o kritické oblasti by neměl záviset na jedné volbě poloměru','Protože data byla nekvalitní','Aby vyšlo méně kritických oblastí'], correct:1, explain:'Robustnost vůči volbě hranice trhu – stejná výtka, jakou komise dala týmu Autobusové stanice.'},
  {id:'e', type:'mc', points:10, q:'Co je „chain of substitution“?', options:['Řetězec čerpacích stanic','Nepřímý konkurenční tlak: A a C se nepřekrývají, ale obě konkurují B; tlak se šíří přes řetězec, i když je netranzitivní','Dodavatelský řetězec benzinu','Pořadí cen'], correct:1, explain:'Proto ani nepřekrývající se firmy nelze automaticky ignorovat – efekt je ale pro každou dvojici jiný.'},
  {id:'f', type:'multi', points:10, needs:'coord', q:'Které indicie ukazují na riziko koordinovaných účinků? (vyber všechny)', options:['Cenové vůdcovství Alpa s rychlým následováním','Opakování stejné trojice konkurentů v 9 z 11 oblastí','Pravidelné cenové cykly','Rozdílné otevírací doby stanic'], correct:[0,1,2], explain:'Schwarz uvádí price ranking, cenové cykly, načasování změn a opakování konkurentů napříč oblastmi (multimarket contact).'}
 ],
 attack:{who:'Ekonom Alpa', text:'„Na celostátním trhu budeme mít jen 18 %. Lokální analýza je zbytečná komplikace.“', options:[
  {t:'Celostátní podíl je rozhodující, souhlas.', ok:false, fb:'Lokální trhy se posuzují lokálně. Národní pohled vede k falešně negativním závěrům.'},
  {t:'Konkurence u čerpacích stanic je lokální; v kritických oblastech podíl 70 % a více. Závazek odprodeje stanic v těchto oblastech řeší problém, aniž by blokoval celou transakci.', ok:true, fb:'Ano. Přesně tak dopadla EG/OMV.'},
  {t:'Fúzi je třeba zakázat celou.', ok:false, fb:'Ne, pokud jsou dostupné cílené odprodeje. Zákaz přišel u Sainsbury’s/Asda, kde bylo 537 kritických prodejen.'}]},
 expost:`<p><b>EG/OMV</b> (BKartA, B8-77/21): lokální analýza našla několik kritických oblastí (např. Bodensee), fúze schválena se závazkem odprodeje <b>48 stanic</b>. <b>Sainsbury’s/Asda</b> (CMA): 2. a 3. největší britský potravinový řetězec (tržby £29,0 mld. a £22,8 mld.), <b>537 kritických prodejen</b> – jediným řešením byl zákaz.</p>`,
 commission:{who:'Moritz Schwarz', text:'Jaký předpoklad tvoje analýza dosud mlčky dělala?', options:[
  {t:'Že spotřebitelé tankují jen benzín.', ok:false, fb:'Spíše se týká diferenciace.'},
  {t:'Že kromě prostoru jsou produkty málo diferencované a dopravní náklady jsou pro všechny stejné; lepší analýzu umožní šetření zákazníků (váhy, GUPPI po prodejnách).', ok:true, fb:'Ano, to je výslovná poznámka přednášky.'},
  {t:'Že ceny jsou regulované.', ok:false, fb:'Nejsou.'}]},
 takeaway:'Trh je tak velký, jak daleko je zákazník ochoten dojet. Mapu kresli očima zákazníka.'
});

/* ===== FINÁLE ===== */
MISSIONS.push({
 id:'finale', order:14, week:'Finále · 15. 1. 2026', title:'Komise v sále ÚOHS', guest:'Kvizda · Machay · Peciar · Minárik · Chini · Špetík', tags:['obhajoba','průřez'],
 noShop:true,
 briefing:`<p>Přednáškový sál ÚOHS. Prezentace 15–20 minut, pak 15–20 minut diskuse. Komise: <b>Martin Kvizda</b> (předseda, ECON MUNI), <b>Martin Machay</b> (hlavní ekonom ÚOHS), <b>Vladimír Peciar</b> (hlavní ekonom PMÚ SR), <b>Marián Minárik</b> (Havel & Partners), <b>Jakub Chini</b> (Cornerstone Research), <b>Ondřej Špetík</b> (ECON MUNI).</p>
 <p>Otázky jdou napříč celým semestrem. Tvoje kredibilita z kampaně se promítne do certifikátu.</p>`,
 goals:['Obhájit metodu, data a limity','Propojit ekonomii s právní kvalifikací','Reagovat na kritiku bez kategorických tvrzení'],
 source:'Osnova MPE_SOE2: Vyhodnocení projektů – zkouška, komentáře komise k projektům 2025.',
 common:[{title:'Struktura finální prezentace', reveal:`<p>Zadání úkolu → vstupní data a informace → použité metody → výsledky → diskuse a zhodnocení výstupů → závěr a doporučení.</p>`}],
 expertises:[],
 tasks:[
  {id:'a', type:'mc', points:10, q:'Kvizda: „Váš SSNIP vyšel jednoznačně. Proč mu nevěříte úplně?“', options:['Protože vzorek byl malý','Protože výchozí ceny nemusí být konkurenční (celofánový nebo obrácený celofánový omyl) a chybí nákladová data pro marže','Protože SSNIP se v ČR nepoužívá','Věřím mu úplně'], correct:1, explain:'Selhání SSNIP v dopravě: zmonopolizovaná cena, cenová válka, regulace, síťové efekty.'},
  {id:'b', type:'mc', points:10, q:'Machay: „Ceny po rozhodnutí klesly o 21 %. Jak víte, že to způsobilo rozhodnutí?“', options:['Protože pokles nastal po rozhodnutí','Nevíme to jistě; proto srovnáváme s kontrolní skupinou (jiné značky nebo trhy bez zásahu) metodou difference-in-differences','Protože to tvrdí úřad','Protože inflace byla nulová'], correct:1, explain:'Výtka k týmu 2. Post hoc není propter hoc.'},
  {id:'c', type:'mc', points:10, q:'Peciar: „Kde byste hledal relevantní trh práce pro svářeče?“', options:['Celé Slovensko','Profese ISCO 3 v rámci funkčního městského regionu podle dojížďky','Celá EU','Jen jedna firma'], correct:1, explain:'ISCO 3 × FMR.'},
  {id:'d', type:'mc', points:10, q:'Minárik: „Navrhujete pokutu. A co dál?“', options:['Nic, pokuta stačí','Zvážit behaviorální nebo strukturální nápravná opatření, která míří na mechanismus újmy, a jejich monitorovatelnost','Zákaz činnosti firmy','Omluvný dopis'], correct:1, explain:'Výtka k týmu 1: chyběla diskuse alternativních nápravných opatření.'},
  {id:'e', type:'mc', points:10, q:'Chini: „Váš DR je ze šetření. Co když lidé říkají něco jiného, než dělají?“', options:['To se nestává','Ověřím deklarované preference revealed preferences: interní data o přechodech zákazníků, bidding data nebo přirozené experimenty','DR vyhodím','Zvýším vzorek na 52 respondentů'], correct:1, explain:'Kombinace stated a revealed preferences.'},
  {id:'f', type:'mc', points:10, q:'Špetík: „Implicitně předpokládáte, že Google je dominantní. Stačí to?“', options:['Ano, Google je dominantní všude','Ne: alespoň stručně je třeba vymezit relevantní trh služby (online reklamní nebo porovnávací služby) a doložit dominanci v právním smyslu','Dominance se u platforem nezkoumá','Stačí podíl na vyhledávání'], correct:1, explain:'Výtka k týmu 4.'},
  {id:'g', type:'mc', points:10, q:'Kvizda: „Výsledky jste napsali hodně kategoricky. Proč by to mělo vadit?“', options:['Nevadí to','Silný jazyk bez rozlišení systémové a marginální chyby snižuje kredibilitu a otevírá prostor protistraně; závěry mají odpovídat síle důkazů','Protože komise nemá ráda přídavná jména','Protože je to delší'], correct:1, explain:'Výtka k týmu 4: normativně silný jazyk.'},
  {id:'h', type:'cls', points:14, q:'Přiřaď každému projektu 2025 jeho hlavní silnou stránku podle komise.', cats:['Autobusové stanice','Electrolux','Praha–Ostrava','Google Merchant Center'],
   items:[{t:'Logická struktura relevantní trh → dominance → zneužití → sankce a propojení práva s daty',c:0},{t:'Kombinace cenových dat z Heureky, struktury maloobchodu a dotazníku; poctivá reflexe limitů',c:1},{t:'Systematická empirie s regresemi a kontrolními proměnnými, přesné vymezení trhu',c:2},{t:'Ex post evaluace nápravných opatření, šestitýdenní sběr s kontrolou personalizace, srovnání ČR a SR',c:3}],
   explain:'Každý projekt měl jinou silnou stránku. Výsledné hodnocení: B, C, A*, A.'}
 ],
 attack:{who:'Celá komise', text:'„Shrňte jednou větou, co by měl úřad z vaší ex post revize udělat jinak.“', options:[
  {t:'„Úřad postupoval špatně a měl by se omluvit.“', ok:false, fb:'Kategorické a bez opory. Komise chce doporučení, ne verdikt nad úřadem.'},
  {t:'„Postup úřadu obstál, doporučujeme ale doplnit sběr nákladových dat a ex post monitoring, aby příště bylo možné posoudit i účinky, nejen formu.“', ok:true, fb:'Vyvážené, konkrétní a obhajitelné.'},
  {t:'„Nevíme, data byla špatná.“', ok:false, fb:'Limity je třeba pojmenovat, ale doporučení musí zaznít.'}]},
 expost:`<p>Úspěšným řešitelům vydává ÚOHS certifikát o absolvování projektu a získané praxi. Nejlépe zpracovaný projekt úřad zveřejní na webu a sociálních sítích. Konečná známka každého člena je odvozena ze známky projektu a anketního hodnocení spolupráce v týmu.</p>`,
 commission:{who:'Předseda komise', text:'Poslední otázka: co je podle vás hlavní hodnota klinické praxe v ekonomii?', options:[
  {t:'Získat certifikát.', ok:false, fb:'Pěkný bonus, ne smysl.'},
  {t:'Naučit se aplikovat teorii na skutečný případ s nedokonalými daty, kriticky zhodnotit regulatorní zásah a obhájit závěr před praxí.', ok:true, fb:'Ano. Gratulujeme, revize uzavřena.'},
  {t:'Naučit se citovat judikaturu zpaměti.', ok:false, fb:'Užitečné, ale ne podstatné.'}]},
 takeaway:'Obhajoba není o tom mít vždy pravdu. Je o tom ukázat, proč tvé závěry odpovídají síle tvých důkazů.'
});

/* ===== KNIHOVNA ===== */
window.LIBRARY = [
 {cat:'Metody', name:'SSNIP a hypotetický monopolista', text:'Malé, ale významné a trvalé zvýšení ceny (5–10 %). Je-li pro hypotetického monopolistu na kandidátském trhu ziskové, je kandidátský trh relevantním trhem; jinak se rozšíří a test se opakuje.'},
 {cat:'Metody', name:'Kritická ztráta', text:'Podíl prodejů, který může monopolista ztratit, aby zdražení o X bylo právě neziskové. Rovnovážně CL = X / (X + m), pro maximalizaci zisku s lineární poptávkou CL = X / (2X + m). Porovnává se se skutečnou ztrátou.'},
 {cat:'Metody', name:'Celofánový a obrácený celofánový omyl', text:'Při monopolní výchozí ceně vyjde trh příliš široký (du Pont, celofán). Při cenách pod konkurenční úrovní (cenová válka) naopak příliš úzký – případ Praha–Ostrava.'},
 {cat:'Metody', name:'Diversion ratio', text:'Podíl prodejů ztracených produktem A, který přejde k produktu B. Ze šetření (stated) nebo interních dat a bidding dat (revealed).'},
 {cat:'Metody', name:'UPP a GUPPI', text:'UPP = DR × marže × cena konkurenta − efektivity. GUPPI = DR × marže druhé strany × poměr cen. Míra motivace zvýšit cenu po fúzi bez vymezení trhu.'},
 {cat:'Metody', name:'HHI a delta', text:'Součet čtverců tržních podílů. Delta fúze = 2 × s1 × s2. Pokyny EK: obavy nepravděpodobné při HHI 1 000–2 000 a deltě pod 250, nebo HHI nad 2 000 a deltě pod 150.'},
 {cat:'Metody', name:'Test AEC a margin squeeze', text:'Stejně efektivní konkurent: pokryje rozdíl mezi maloobchodní cenou dominantu a jeho velkoobchodní cenou vstupu náklady navazující úrovně?'},
 {cat:'Metody', name:'AVC, AAC, LRAIC', text:'Průměrné variabilní, průměrné vyhnutelné a dlouhodobé průměrné přírůstkové náklady – měřítka v testech predace.'},
 {cat:'Metody', name:'Difference-in-differences', text:'Srovnání změny u zasažené skupiny se změnou u kontrolní skupiny. Odstraňuje společné šoky (inflace, poptávka).'},
 {cat:'Metody', name:'Markdown práce', text:'MRPL / w. Z produkční funkce: μl = θl · PQ / wL · 1/μm. Odpovídá 1 + 1/ε, kde ε je elasticita nabídky práce firmě. Značení: PDF PMÚ zapisuje markdown jako e + 1, kde e = 1/ε je inverzní elasticita; ve hře i v kalkulačce používáme ε.'},
 {cat:'Metody', name:'Spádová oblast (catchment area)', text:'Polygon kolem prodejny nebo zákazníka (radius, izochrony, NUTS). Kritické oblasti podle prahů podílu a přírůstku.'},
 {cat:'Judikatura', name:'United Brands (27/76)', text:'Excesivní cena: nepřiměřená vůči ekonomické hodnotě; dvoustupňový test (cena vs. náklady, nepřiměřenost sama o sobě nebo vůči konkurenci).'},
 {cat:'Judikatura', name:'AKZO (C-62/86)', text:'Cena pod AVC je presumována jako zneužívající; mezi AVC a ATC, je-li součástí plánu vyloučit konkurenta.'},
 {cat:'Judikatura', name:'Port of Helsingborg (2004)', text:'Komise odmítla excesivitu přístavních poplatků; zdůraznila ekonomickou hodnotu služby.'},
 {cat:'Judikatura', name:'Consten & Grundig (56 a 58/64)', text:'Čl. 101 se vztahuje i na vertikální dohody; absolutní teritoriální ochrana.'},
 {cat:'Judikatura', name:'AEG-Telefunken (107/82)', text:'Podmínka dodržování minimálních cen pro přijetí do selektivní distribuce je dohodou.'},
 {cat:'Judikatura', name:'Sandoz (277/87)', text:'„Vývoz zakázán“ na fakturách v dlouhodobém vztahu = dohoda.'},
 {cat:'Judikatura', name:'Bayer / Adalat (T-41/96, C-2 a 3/01)', text:'Bez shody vůlí distributorů jde o jednostranné jednání mimo čl. 101.'},
 {cat:'Judikatura', name:'Wood Pulp (C-89/85)', text:'Paralelní chování nedokazuje sladěné jednání, pokud existuje alternativní vysvětlení (oligopolní struktura).'},
 {cat:'Judikatura', name:'Polypropylene / Hüls (C-199/92 P)', text:'Sladěné jednání: sladění, navazující jednání na trhu, příčinná souvislost.'},
 {cat:'Judikatura', name:'Delimitis (C-234/89)', text:'Pivní smlouvy: posouzení kumulativního účinku sítí smluv na uzavření trhu.'},
 {cat:'Judikatura', name:'SuperBock (C-211/22)', text:'RPM nelze automaticky kvalifikovat jako omezení z hlediska cíle bez posouzení dostatečné škodlivosti v kontextu.'},
 {cat:'Judikatura', name:'Leegin Creative (551 U.S. 877, 2007)', text:'USA: minimální RPM posuzováno podle rule of reason.'},
 {cat:'Judikatura', name:'Student Agency vs. Asiana (ÚOHS 2010, NSS 2013)', text:'Geografický trh = linka; individuální automobilová doprava (svépomoc) vyloučena z trhu.'},
 {cat:'Judikatura', name:'BABY DIREKT (NSS 4 As 236/2022)', text:'Výrok musí popsat každý dílčí útok pokračujícího přestupku a shodu vůlí s každým odběratelem.'},
 {cat:'Judikatura', name:'Garland (KS 31 Af 47/2022, NSS 4 As 146/2024)', text:'Nutnost prokazovat shodu vůlí u RPM a odlišit ji od jednostranného doporučení.'},
 {cat:'Případy', name:'Leo Express vs. České dráhy (21 Cm 14/2014)', text:'Relevantní trh Praha–Ostrava březen 2013: železniční spoje ČD SC, EC/Ex, R, RJ a LE; úzký oligopol, nikdo dominantní.'},
 {cat:'Případy', name:'Electrolux (ÚOHS)', text:'RPM u značek Electrolux, AEG, Zanussi; pokuta 125 404 000 Kč.'},
 {cat:'Případy', name:'Google Merchant Center (ÚOHS, TZ 4087)', text:'Soutěžní advokacie na online trhu investičního zlata a stříbra; Google přijal opatření.'},
 {cat:'Případy', name:'Plzeňský Prazdroj / Radegast', text:'Pivní smlouvy; pokuta 2,3 mil. Kč (2003); individuální výjimka 2006: 70 %, 5 let, 3měsíční výpověď.'},
 {cat:'Případy', name:'Fashion Arena Prague Outlet', text:'Radius clauses; závěr „by object“ zrušen, po foreclosure analýze řízení zastaveno (2019).'},
 {cat:'Případy', name:'EG/OMV (BKartA B8-77/21)', text:'Čerpací stanice; izochrony 20 a 30 min; schváleno s odprodejem 48 stanic.'},
 {cat:'Případy', name:'Sainsbury’s/Asda (CMA)', text:'537 kritických prodejen, výstupní šetření, GUPPI po prodejnách; fúze zakázána.'},
 {cat:'Případy', name:'ZipCar/Streetcar (Competition Commission 2010)', text:'Diversion ratios ze šetření, UPP; fúze povolena.'},
 {cat:'Literatura', name:'Kupčík a kol. (2024): Moderní soutěžní právo a ekonomie', text:'Základní literatura předmětu, C.H.Beck, 856 s.'},
 {cat:'Literatura', name:'Motta (2004): Competition Policy: Theory and Practice', text:'Doporučená literatura, Cambridge University Press.'},
 {cat:'Literatura', name:'Davis & Garcés (2010): Quantitative Techniques for Competition and Antitrust Analysis', text:'Doporučená literatura, Princeton University Press.'},
 {cat:'Literatura', name:'Nejezchleb, Hajná & Bejček (2014): Ekonomické metody v soutěžním právu', text:'Doporučená literatura, Masarykova univerzita.'},
 {cat:'Literatura', name:'OECD: Guide for assessing the impact of competition authorities’ activities', text:'Metodika ex post hodnocení.'},
 {cat:'Literatura', name:'Sdělení Komise o vymezení relevantního trhu (C/2024/1645)', text:'Revidované sdělení EK z roku 2024.'}
];

/* ===== KALKULAČKY ===== */
window.TOOLS = [
 {name:'Kritická ztráta', note:'Pro zdražení X a marži m. Porovnej se skutečnou ztrátou. Vzorce odpovídají tabulce z přednášky M. Kvizdy.', fields:[{k:'x',l:'Zdražení X (%)',v:'10'},{k:'m',l:'Marže m (%)',v:'40'},{k:'al',l:'Skutečná ztráta (%)',v:'4,54'}],
  calc:(v,f)=>{ const x=v.x/100, m=v.m/100; const r=x/(x+m)*100, l=x/(2*x+m)*100, iso=(1-Math.pow(1+x, -(1+x)/(x+m)))*100; const lo=Math.min(r,l,iso);
   return `Rovnovážná CL = X/(X+m): ${f(r)} %<br>Lineární poptávka X/(2X+m): ${f(l)} %<br>Isoelastická 1−(1+X)^−(1+X)/(X+m): ${f(iso)} %<br>${v.al<lo?'Skutečná ztráta je nižší než všechny CL → zdražení ziskové, trh nerozšiřovat':v.al>Math.max(r,l,iso)?'Skutečná ztráta je vyšší → rozšířit kandidátský trh':'Výsledek závisí na tvaru poptávky – diskutuj'}`; }},
 {name:'Diversion ratio ze šetření', note:'Přepočet odpovědí „nevím“.', fields:[{k:'sw',l:'Podíl přecházejících k jinému konkurentovi (%)',v:'26,4'},{k:'to',l:'Z nich k cílovému konkurentovi (%)',v:'51'},{k:'dk',l:'Nevím (%)',v:'39'}],
  calc:(v,f)=>{ const adj=v.to/(100-v.dk); return `Upravený podíl: ${f(adj*100,1)} %<br>DR: ${f(adj*v.sw,1)} %`; }},
 {name:'UPP / GUPPI', note:'UPP = DR × marže × cena − efektivity; GUPPI = DR × marže × poměr cen.', fields:[{k:'dr',l:'DR (%)',v:'23,2'},{k:'m',l:'Marže druhé strany (%)',v:'20'},{k:'p',l:'Cena druhé strany',v:'5,95'},{k:'p0',l:'Vlastní cena',v:'5,95'},{k:'e',l:'Efektivity (v peněžních jednotkách)',v:'0,15'}],
  calc:(v,f)=>{ const val=v.dr/100*v.m/100*v.p; return `Hodnota odkloněných prodejů: ${f(val,3)}<br>UPP: ${f(val-v.e,3)} ${val-v.e>0?'(tlak na zvýšení ceny)':'(bez tlaku)'}<br>GUPPI: ${f(v.dr*v.m/100*v.p/v.p0,1)} %`; }},
 {name:'HHI a delta fúze', note:'Zadej podíly oddělené středníkem; první dva jsou slučující se strany.', fields:[{k:'s',l:'Podíly (%)',v:'25; 15; 30; 20; 10',text:true}],
  calc:(v,f,raw)=>{ const arr=String(raw.s||'').split(';').map(x=>Number(String(x).trim().replace(',','.'))).filter(x=>!isNaN(x)&&String(x)!=='');
   if(arr.length<2) return 'Zadej alespoň dva podíly.';
   const pre=arr.reduce((a,x)=>a+x*x,0), d=2*arr[0]*arr[1], sum=arr.reduce((a,x)=>a+x,0);
   return `HHI před: ${f(pre,0)}<br>Delta: ${f(d,0)}<br>HHI po: ${f(pre+d,0)}${Math.abs(sum-100)>0.5?`<br><span class="small">Pozor: podíly dávají ${f(sum,1)} %</span>`:''}`; }},
 {name:'Margin squeeze (vlastní marže dominantu)', note:'Pokryje maloobchodní cena minus navazující náklady dominantu velkoobchodní cenu, kterou účtuje konkurentům? (příklad Chini: 833 − 800 vs. 200)', fields:[{k:'r',l:'Maloobchodní cena dominantu',v:'833'},{k:'c',l:'Navazující (maloobchodní) náklady dominantu',v:'800'},{k:'w',l:'Velkoobchodní cena přístupu',v:'200'}],
  calc:(v,f)=>{ const s=v.r-v.c; return `Maloobchodní marže: ${f(s)}<br>${s>=v.w?'Marže pokryje velkoobchodní cenu – squeeze neprokázán':'Marže nepokryje velkoobchodní cenu – indicie margin squeeze'} (rozdíl ${f(s-v.w)})`; }},
 {name:'Síťový poplatek za kWh', note:'Velkoobchod účtovaný za kW příkonu za hodinu.', fields:[{k:'t',l:'Tarif (Kč/kW/h)',v:'0,8'},{k:'u',l:'Vytížení (%)',v:'25'}],
  calc:(v,f)=>`Síť: ${f(v.t/(v.u/100))} Kč/kWh` },
 {name:'Markdown práce', note:'μm = θm·PQ/PM; μl = θl·PQ/wL/μm = 1 + 1/ε. (PMÚ zapisuje e + 1, kde e = 1/ε je inverzní elasticita.)', fields:[{k:'tl',l:'θl',v:'0,6'},{k:'tm',l:'θm',v:'0,5'},{k:'pq',l:'PQ',v:'100'},{k:'pm',l:'PM',v:'40'},{k:'wl',l:'wL',v:'30'}],
  calc:(v,f)=>{ const mm=v.tm*v.pq/v.pm, ml=v.tl*v.pq/v.wl/mm; return `μm = ${f(mm)}<br>μl (markdown) = ${f(ml)}<br>e (inverzní, značení PMÚ) = ${f(ml-1)}<br>ε (elasticita nabídky práce) ≈ ${ml>1?f(1/(ml-1)):'∞ (bez monopsonní síly)'}`; }},
 {name:'Overcharge', note:'Navýšení vůči kontrafaktuálu.', fields:[{k:'c',l:'Kartelová cena',v:'539'},{k:'k',l:'Kontrafaktuál',v:'339'}],
  calc:(v,f)=>`Overcharge: ${f((v.c-v.k)/v.k*100,1)} % kontrafaktuálu (${f((v.c-v.k)/v.c*100,1)} % kartelové ceny)` }
];

/* ===== INTERAKTIVNÍ WIDGETY ===== */
window.WIDGETS = {
 lindau(root){
  // Schematický (fiktivní) náčrt: vzdálenost od středu = minuty jízdy, úhel je jen ilustrativní.
  const st=[{n:'Benz Lindau (cíl)',o:'Benz',t:0,r:4,a:0,lx:-12,ly:18,an:'end'},{n:'Alpa Nord',o:'Alpa',t:6,r:5,a:-20,lx:14,ly:4,an:'start'},{n:'Alpa Hafen',o:'Alpa',t:12,r:3,a:150,lx:-12,ly:4,an:'end'},{n:'Benz Ost',o:'Benz',t:15,r:2,a:20,lx:10,ly:4,an:'start'},{n:'Shell Wangen',o:'Shell',t:14,r:4,a:110,lx:12,ly:4,an:'start'},{n:'Jet (protisměr)',o:'Jet',t:9,r:2,a:-110,hw:true,lx:10,ly:-6,an:'start'}];
  const col={Alpa:'#2b4f7a',Benz:'#a8322a',Shell:'#9a6a12',Jet:'#4a5566'};
  root.innerHTML=`<div class="widget"><div class="row" style="justify-content:space-between"><b>Interaktivní schéma spádové oblasti</b><span class="tag warn">schéma, ne mapa</span></div>
   <svg viewBox="-170 -170 340 340" role="img" aria-label="Schéma stanic podle doby jízdy" style="width:100%;max-width:360px;display:block;margin:8px auto"></svg>
   <label class="field"><span>Izochrona: <b class="mono" data-o="min">20</b> min jízdy</span><input type="range" min="5" max="30" step="1" value="20" data-i="min" aria-label="Izochrona v minutách"></label>
   <label class="row small" style="margin-top:6px"><input type="checkbox" data-i="jet" checked> Zahrnout stanici Jet v protisměru dálnice</label>
   <div class="out" data-o="res" style="margin-top:8px"></div>
   <p class="small muted" style="margin-top:6px">Všechny stanice kromě Jet (včetně Shell Wangen a Benz Ost) leží na městské straně dálnice, Jet je dostupný jen objížďkou. Vzdálenost od středu = minuty jízdy, směr je jen ilustrativní. Kritická oblast: společný podíl Alpa + Benz nad 40 % a přírůstek (podíl Benz) nad 20 p. b.</p></div>`;
  const svg=root.querySelector('svg'), K=5;
  const draw=()=>{
   const mn=+root.querySelector('[data-i=min]').value, jet=root.querySelector('[data-i=jet]').checked;
   root.querySelector('[data-o=min]').textContent=mn;
   let h=`<line x1="-170" y1="-28" x2="170" y2="-28" stroke="#c9bfa6" stroke-width="12"/><text x="-160" y="-38" font-size="10" fill="#7a8394">dálnice · protisměr ↑</text><text x="-160" y="-12" font-size="10" fill="#7a8394">městská strana ↓</text>
    <circle r="${mn*K}" fill="rgba(43,79,122,.08)" stroke="#2b4f7a" stroke-dasharray="4 4"/>`;
   const inc=st.filter(x=>x.t<=mn && (jet||!x.hw));
   st.forEach(x=>{ const rad=x.a*Math.PI/180, X=Math.cos(rad)*x.t*K, Y=Math.sin(rad)*x.t*K, on=inc.includes(x);
    h+=`<circle cx="${X}" cy="${Y}" r="${4+x.r*1.6}" fill="${col[x.o]}" opacity="${on?1:.25}"/><text x="${X+x.lx}" y="${Y+x.ly}" text-anchor="${x.an}" font-size="10" fill="#1c2633" opacity="${on?1:.45}">${x.n.replace(' (cíl)','')} · ${x.t}′</text>`; });
   svg.innerHTML=h;
   const tot=inc.reduce((a,x)=>a+x.r,0), al=inc.filter(x=>x.o==='Alpa').reduce((a,x)=>a+x.r,0), be=inc.filter(x=>x.o==='Benz').reduce((a,x)=>a+x.r,0);
   const sh=(al+be)/tot*100, inc2=be/tot*100, crit=sh>40&&inc2>20;
   root.querySelector('[data-o=res]').innerHTML=`Tržby v oblasti: ${tot} mil. € · Alpa ${(al/tot*100).toFixed(1).replace('.',',')} % · Benz ${inc2.toFixed(1).replace('.',',')} %<br>Společný podíl: <b>${sh.toFixed(1).replace('.',',')} %</b> → ${crit?'<span style="color:var(--stamp)">kritická oblast</span>':'není kritická'}`;
  };
  root.querySelectorAll('input').forEach(i=>i.addEventListener('input',draw)); draw();
 }
};
