window.MISSIONS = window.MISSIONS || [];
var HD = '<span class="tag warn">herní data</span>';

/* ===== TÝDEN 1 ===== */
MISSIONS.push({
 id:'t01', order:1, week:'Týden 1', title:'Kartotéka Competition Clinic', guest:'Úvodní seminář · M. Kvizda, O. Špetík', tags:['tutoriál','ex post'],
 budget:6,
 briefing:`<p>Vítej v Competition Clinic. Předmět je postavený na klinické praxi, kterou znáš z práva nebo medicíny: týmy zpětně hodnotí případy, které už rozhodl ÚOHS, PMÚ SR nebo Evropská komise. Výsledkem je zhodnocení dopadů, ověření postupu a případně alternativní řešení.</p>
 <p>Na stole leží čtyři spisy, které v roce 2025 řešily skutečné týmy. Než si vybereš, musíš je správně zařadit a pochopit, co znamená <b>ex post hodnocení</b>.</p>`,
 role:'Nový člen revizního týmu.',
 memo:'„Čtyři spisy, jedna Competition Clinic, nula výmluv. A to OECD čtení není jen do šuplíku.“',
 goals:['Rozlišit typy soutěžních deliktů ve spisech roku 2025','Pochopit rozdíl mezi ex ante a ex post hodnocením','Naučit se pracovat s omezeným rozpočtem expertiz'],
 source:'Interaktivní osnova MPE_SOE2, týden 1: zadání skupinových projektů a OECD Guide for assessing the impact of competition authorities’ activities.',
 common:[{title:'Seznam spisů 2025', reveal:`<div class="tablewrap"><table><tr><th>Tým</th><th>Spis</th></tr>
 <tr><td>1</td><td>Autobusové stanice – podnět na nepřiměřeně vysoké ceny staničních služeb pro dopravce</td></tr>
 <tr><td>2</td><td>Electrolux – dohoda o přímém určení cen pro další prodej (Electrolux, AEG, Zanussi), pokuta 125 404 000 Kč</td></tr>
 <tr><td>3</td><td>Dálková železniční doprava Praha–Ostrava – podezření na nepřiměřeně nízké ceny ČD, zneužití neprokázáno</td></tr>
 <tr><td>4</td><td>Google Merchant Center – soutěžní advokacie, Google přijal opatření, úřad věc uzavřel</td></tr></table></div>`}],
 expertises:[
  {id:'zad', name:'Zadání projektů 2025', cost:2, desc:'Podrobné zadání čtyř spisů s klíčovými otázkami. Obsah se po objednání zobrazí přímo ve hře.', reveal:`<ul>
   <li><b>Autobusové stanice:</b> lokální monopol? Substituce služeb autobusové stanice, komplexní ekonomická a právní argumentace.</li>
   <li><b>Electrolux:</b> Ovlivnilo vydané rozhodnutí maloobchodní ceny elektrospotřebičů?</li>
   <li><b>Praha–Ostrava:</b> Relativně dlouhý proces ukončený až v roce 2023. Ovlivňuje osvobození cenovou strategii na trati?</li>
   <li><b>Google Merchant Center:</b> Jsou podmínky Googlu v ČR nebo jinde dodržovány?</li></ul>`},
  {id:'oecd', name:'OECD Guide – ex post', cost:2, desc:'Metodika hodnocení dopadů činnosti soutěžních úřadů.', reveal:`<p><a href="https://www.oecd.org/en/publications/guide-for-assessing-the-impact-of-competition-authorities-activities_c92c2cd0-en.html" target="_blank" rel="noopener">OECD Guide for assessing the impact of competition authorities’ activities</a></p><p>OECD rozlišuje <b>ex ante odhad</b> přínosů zásahu (např. předpokládané navýšení ceny × zasažený obrat × předpokládaná doba trvání) a <b>ex post hodnocení</b> konkrétního rozhodnutí, které porovnává skutečný vývoj trhu s kontrafaktuálem.</p>
   <p>Typické ex post metody: srovnání před a po, <b>difference-in-differences</b> s kontrolní skupinou, simulace, případové studie. Klíčová past: vývoj po zásahu může být způsoben i jinými faktory (inflace, poptávkové šoky, vstup konkurence).</p>`},
  {id:'res', name:'Rešerše sbírky rozhodnutí ÚOHS', cost:3, desc:'Spisové značky, průběh řízení a výsledky přezkumu.', reveal:`<p>Rozhodnutí Electrolux: <a href="https://uohs.gov.cz/cs/hospodarska-soutez/sbirky-rozhodnuti/detail-21435.html" target="_blank" rel="noopener">sbírka ÚOHS, detail 21435</a>. Praha–Ostrava: <a href="https://uohs.gov.cz/cs/hospodarska-soutez/sbirky-rozhodnuti/detail-18760.html" target="_blank" rel="noopener">sbírka ÚOHS, detail 18760</a>. Google: <a href="https://uohs.gov.cz/cs/informacni-centrum/tiskove-zpravy/hospodarska-soutez/4087-google-provedl-v-reakci-na-setreni-uohs-zmeny-v-jedne-ze-svych-sluzeb.html" target="_blank" rel="noopener">tisková zpráva ÚOHS č. 4087</a> „Google provedl v reakci na šetření ÚOHS změny v jedné ze svých služeb“.</p><p>Poznámka: u Google nejde o rozhodnutí o deliktu, ale o <b>soutěžní advokacii</b> – úřad vyhodnotil dobrovolná opatření jako dostatečná a věc uzavřel.</p>`}
 ],
 tasks:[
  {id:'a', type:'cls', points:12, q:'Zařaď každý spis k právnímu rámci, kterého se primárně týká.', cats:['Zneužití dominance (§ 11 ZOHS / čl. 102 SFEU)','Vertikální dohoda (§ 3 ZOHS / čl. 101 SFEU)'],
   items:[{t:'Autobusové stanice – nepřiměřeně vysoké ceny',c:0},{t:'Electrolux – přímé určení cen pro další prodej',c:1},{t:'Praha–Ostrava – nepřiměřeně nízké ceny ČD',c:0},{t:'Google Merchant Center – podmínky dominantní platformy',c:0}],
   explain:'Excesivní i predátorské ceny i podmínky dominantní platformy jsou typy zneužití dominance. RPM u Electroluxu je vertikální dohoda mezi výrobcem a prodejci.'},
  {id:'b', type:'mc', points:8, needs:'zad', q:'Která otázka je ukázkově ex post?', options:['Je Electrolux dominantní na trhu praček?','Ovlivnilo rozhodnutí ÚOHS maloobchodní ceny elektrospotřebičů?','Má ÚOHS v případu RPM pravomoc podle čl. 101 SFEU?','Jaká je přiměřená výše pokuty?'], correct:1,
   explain:'Ex post hodnocení se ptá, co rozhodnutí skutečně způsobilo na trhu. Ostatní otázky patří k samotnému řízení.'},
  {id:'c', type:'mc', points:10, needs:'oecd', q:'Po zrušení RPM ceny klesly. Co je nejsilnější námitka proti závěru „pokles způsobilo rozhodnutí ÚOHS“?', options:['Pokuta byla příliš nízká','Chybí kontrafaktuál: ceny mohly klesat i z jiných důvodů (inflace, konkurence, životní cyklus modelů)','Ceny se mají měřit v eurech','RPM nikdy nemá vliv na ceny'], correct:1,
   explain:'Bez kontrolní skupiny nebo jiné identifikace nelze oddělit vliv zásahu od ostatních faktorů. To byla i výtka komise k projektu Electrolux.'},
  {id:'d', type:'mc', points:8, needs:'res', q:'Čím se spis Google Merchant Center procesně liší od ostatních tří?', options:['Rozhodovala ho Evropská komise','Jde o soutěžní advokacii: Google přijal opatření a úřad věc uzavřel bez rozhodnutí o deliktu','Šlo o fúzi','Rozhodl ho Krajský soud v Brně'], correct:1,
   explain:'Ex post se tu hodnotí účinnost dobrovolných opatření, ne správnost pokuty. Tým 4 proto ručně sledoval výstupy Merchant Center šest týdnů.'}
 ],
 attack:{who:'Kolega z jiného týmu', text:'„Ex post hodnocení je zbytečné. Když soud rozhodnutí potvrdil, bylo správné, a hotovo.“', options:[
  {t:'Souhlasím, soudní přezkum je konečný.', ok:false, fb:'Soud přezkoumává zákonnost, ne ekonomické dopady. Competition Clinic se ptá, jestli zásah skutečně pomohl trhu.'},
  {t:'Soud posuzuje zákonnost a procesní správnost. Ex post hodnocení se ptá, zda zásah zlepšil soutěž a blahobyt, a poskytuje zpětnou vazbu úřadu pro další případy.', ok:true, fb:'Přesně tak. Právě to je smysl spolupráce Competition Clinic s ÚOHS a PMÚ.'},
  {t:'Ex post hodnocení slouží hlavně k navýšení pokut.', ok:false, fb:'Ne. Jde o učení se z rozhodnutí, nikoli o dodatečné sankce.'}]},
 expost:`<p>Čtyři skutečné studentské týmy řešily tyto spisy jako semestrální projekt. V lednu 2026 je obhajovaly před komisí (vyučující z MUNI, ekonomové ÚOHS a PMÚ SR, advokát a poradce) v přednáškovém sále ÚOHS.</p>
 <p>Komise je hodnotila známkami stupnice ECTS, kterou používá MUNI: <b>A</b> = výborně (nejlepší), <b>B</b> = velmi dobře, <b>C</b> = dobře, <b>D</b> = uspokojivě, <b>E</b> = dostatečně, <b>F</b> = nevyhověl. Hvězdička u A* znamená nejlepší projekt ročníku.</p>
 <div class="tablewrap"><table><tr><th>Projekt</th><th>Známka</th></tr><tr><td>Autobusové stanice</td><td>B</td></tr><tr><td>Electrolux</td><td>C</td></tr><tr><td>Praha–Ostrava</td><td>A* (nejlepší)</td></tr><tr><td>Google Merchant Center</td><td>A</td></tr></table></div>
 <p>Rozdíl mezi A a C nebyl v pracovitosti, ale v <b>kauzální identifikaci</b> (dokázat, že změnu na trhu způsobilo právě rozhodnutí) a v tom, jak týmy pojmenovaly limity svých dat.</p>`,
 commission:{who:'Předseda komise', text:'Tým Electrolux zkoumal, jestli zákaz RPM (ÚOHS výrobci zakázal určovat prodejcům minimální ceny) snížil ceny spotřebičů. Zjistil, že po rozhodnutí ceny klesly zhruba o 10 % krátkodobě a o 21 % dlouhodobě. Výsledek dává smysl, a přesto tým dostal jen C (dobře). Proč myslíš, že komise nebyla spokojená?', options:[
  {t:'Protože zjištěný pokles byl příliš malý.', ok:false, fb:'Velikost efektu nebyla problém. Byl ekonomicky smysluplný.'},
  {t:'Protože zůstal u jednoduchého srovnání před a po bez kontrolní skupiny a opřel se o malý, zkreslený dotazník.', ok:true, fb:'Ano. Komise doporučila difference-in-differences s jinými značkami a upozornila, že 52 respondentů, z toho 73 % do 25 let, nereprezentuje kupce Electroluxu.'},
  {t:'Protože RPM není soutěžní problém.', ok:false, fb:'RPM je podle praxe ÚOHS i čl. 101 SFEU tvrdé omezení.'}]},
 takeaway:'Ex post hodnocení stojí a padá s kontrafaktuálem. Co by se stalo bez zásahu?'
});

/* ===== TÝDEN 2 ===== */
MISSIONS.push({
 id:'t02', calc:[2,1,7,4], order:2, week:'Týden 2', title:'Konzultantův kufřík', guest:'Jakub Chini · Cornerstone Research', tags:['relevantní trh','diversion ratio','UPP','margin squeeze'],
 budget:12,
 briefing:`<p>Ekonomická analýza vstupuje do všech čtyř pilířů soutěžní politiky: relevantní trh, spojování, dohody a dominance. Jakub Chini zdůrazňuje dvě věci: analýzy se liší podle odvětví a <b>data nikdy nebudou dokonalá</b>.</p>
 <p>Dostáváš kufřík nástrojů z praxe poradenské firmy. Každý nástroj se ověří na reálném příkladu z přednášky.</p>`,
 role:'Analytik ekonomické poradenské firmy.',
 memo:'„Klient chce tabulku do pátku. Já chci, aby ta tabulka byla pravdivá.“',
 goals:['Spočítat diversion ratio ze šetření i z interních dat','Provést UPP test s efektivitami','Odhalit omezení cenové korelace','Spočítat kartelové navýšení a margin squeeze'],
 source:'Chini, J.: Role ekonomické analýzy v soutěžním právu, 30. 9. 2025.',
 common:[{title:'Metody vymezení trhu (přehled)', reveal:`<p><b>Kvalitativní metody</b> a kvantitativní: diversion ratios a bidding data (přímý důkaz poptávkové substituce), hypotetický monopolista – SSNIP a kritická ztráta (incentiva monopolisty), experiment, cenová korelace a stacionarita (důkaz konkurenčního tlaku).</p><p>Poptávková substituce: funkční substituty nemusí mít podobné vlastnosti (sirky vs. zapalovač).</p>`}],
 expertises:[
  {id:'survey', name:'Dotazníkové šetření ZipCar–Streetcar', cost:3, desc:'Šetření britské Competition Commission u členů obou car-clubů.', reveal:`<ul><li>Q24: <b>26,4 %</b> členů Streetcar a <b>26,9 %</b> členů ZipCar by přešlo k jinému klubu.</li>
   <li>Q25: <b>51 %</b> členů Streetcar by se nejpravděpodobněji připojilo k ZipCar, <b>39 %</b> nevědělo. Obdobně <b>70 %</b> členů ZipCar by přešlo ke Streetcar, <b>19 %</b> nevědělo.</li></ul>`},
  {id:'internal', name:'Interní data poskytovatele internetu (2024)', cost:3, desc:'Matice přechodů zákazníků mezi technologiemi.', reveal:`<div class="tablewrap"><table><tr><th>Začátek roku</th><th class="n">Počet</th><th class="n">→ Měď</th><th class="n">→ Koax</th><th class="n">→ Optika</th><th class="n">→ Odchozí</th></tr>
   <tr><td>Měď</td><td class="n">5 950</td><td class="n">4 850</td><td class="n">300</td><td class="n">400</td><td class="n">400</td></tr>
   <tr><td>Koaxiální kabel</td><td class="n">7 350</td><td class="n">150</td><td class="n">6 000</td><td class="n">1 000</td><td class="n">200</td></tr>
   <tr><td>Optika</td><td class="n">9 350</td><td class="n">0</td><td class="n">100</td><td class="n">9 200</td><td class="n">50</td></tr></table></div>`},
  {id:'upp', name:'UPP podklady (marže, ceny, efektivity)', cost:3, desc:'Data pro test upward pricing pressure.', reveal:`<p>Marže Streetcar: <b>20 %</b>, cena Streetcar: <b>£5,95/h</b>. DR ZipCar → Streetcar = <b>23,2 %</b> (pro kontrolu ze šetření). Tvrzené efektivity: <b>5 %</b> z mezních nákladů ZipCar <b>£3</b>.</p>
   <p class="formula">UPP = DR × marže × cena konkurenta − efektivity</p>`},
  {id:'corr', name:'Cenové řady dvou produktů', cost:2, desc:'Korelace cen 0,95 a 0,35 pro dvě dvojice produktů.', reveal:`<p>Dvojice A: korelace cen <b>0,95</b>. Dvojice B: korelace <b>0,35</b>. Obě řady mají výrazný společný trend (růst cen vstupů).</p>`},
  {id:'cartel', name:'Kartelová data a MSQ data', cost:3, desc:'Cena v období kartelu vs. kontrafaktuál a ceny fixního internetu.', reveal:`<p><b>Overcharge:</b> průměrná cena v období kartelu <b>539</b>, odhadnutý kontrafaktuál <b>339</b>.</p>
   <p><b>Margin squeeze (fixní internet):</b> dominant je vertikálně integrovaný. Před změnou: maloobchodní cena 1 000, vlastní maloobchodní (navazující) náklady dominantu <b>800</b> na jednotku (8 mil. / 10 000), jednotková velkoobchodní cena přístupu účtovaná konkurentům <b>167</b> (1 mil. / 6 000). Po změně: maloobchodní cena 833, maloobchodní náklady 800 (9,6 mil. / 12 000), velkoobchodní cena <b>200</b> (1,1 mil. / 5 500).</p><p class="formula">Test: maloobchodní cena − navazující náklady dominantu ≥ velkoobchodní cena?</p>`}
 ],
 tasks:[
  {id:'a', type:'num', points:10, needs:'survey', q:'Kolik procent členů Streetcar, kteří by přešli k jinému klubu, by šlo k ZipCar, když odpovědi „nevím“ přepočteš? (51 % ze všech, 39 % neví)', answer:83.6, tol:0.3,mistakes:[{v:51,tol:0.5,msg:'To je podíl ze všech odpovědí včetně „nevím“. Ty je třeba vyřadit ze jmenovatele.'}], unit:'%', dec:1,
   hint:'Odpovědi „nevím“ vyřaď ze jmenovatele: 51 / (100 − 39).', explain:'51 / 61 = 83,6 %.'},
  {id:'b', type:'num', points:10, needs:'survey', q:'Diversion ratio Streetcar → ZipCar (v %)?', answer:22.1, tol:0.3,mistakes:[{v:13.5,tol:0.3,msg:'Použil(a) jsi neupravených 51 %. Nejdřív přepočti podíl bez odpovědí „nevím“ (51 / 61).'},{v:83.6,tol:0.3,msg:'To je jen upravený podíl přecházejících k ZipCar. DR je ještě třeba vynásobit podílem všech, kdo by přešli k jinému klubu (26,4 %).'}], unit:'%', dec:1,
   hint:'DR = podíl přecházejících k jinému klubu × podíl z nich, kteří jdou k ZipCar.', explain:'0,836 × 26,4 % = 22,1 %.'},
  {id:'c', type:'num', points:10, needs:'internal', q:'Diversion ratio z mědi na optiku podle interních dat (v %)?', answer:36.4, tol:0.3,mistakes:[{v:6.7,tol:0.3,msg:'Dělil(a) jsi počtem všech zákazníků mědi (5 950). DR se počítá z těch, kdo odešli (1 100).'},{v:27.3,tol:0.3,msg:'To je diverze na koaxiální kabel. Otázka se ptá na optiku.'}], unit:'%', dec:1,
   hint:'Ze zákazníků mědi odešlo 300 + 400 + 400 = 1 100. Kolik z nich na optiku?', explain:'400 / 1 100 = 36,4 %. Na koax jde 27,3 %, k jinému operátorovi 36,4 %. Optika je pro měď stejně blízký substitut jako konkurence.'},
  {id:'d', type:'num', points:12, needs:'upp', q:'Spočítej UPP pro ZipCar po fúzi (v £, na 2 desetinná místa).', answer:0.13, tol:0.015, mistakes:[{v:0.28,tol:0.01,msg:'To je hodnota odkloněných prodejů. UPP z ní ještě odečítá efektivity 0,05 × 3 = 0,15.'},{v:-0.02,tol:0.02,msg:'Odečetl(a) jsi celé mezní náklady nebo špatnou částku. Efektivity jsou 5 % ze 3 £, tedy 0,15.'}], unit:'£', dec:2,
   hint:'0,20 × 5,95 × 0,232 je hodnota odkloněných prodejů. Odečti 0,05 × 3.', explain:'0,20 × 5,95 × 0,232 = 0,276 ≈ 0,28; efektivity 0,15; UPP ≈ +0,13 > 0, tlak na zvýšení ceny přetrvává i po zohlednění efektivit.'},
  {id:'e', type:'mc', kind:'trap', points:10, needs:'corr', q:'Dvojice A má korelaci 0,95. Plyne z toho, že produkty jsou na jednom trhu?', options:['Ano, korelace nad 0,9 je důkazem jednoho trhu','Ne nutně: společný trend nákladů může vytvořit vysokou korelaci i u nesubstitutů; je třeba testovat stacionaritu (např. poměru cen) a ideálně pracovat s diferencemi','Ne, korelace musí být přesně 1','Ano, pokud je korelace kladná'], correct:1,
   explain:'Spurious correlation: dvě nestacionární řady se společným trendem korelují vysoko. Proto Chini zdůrazňuje stacionaritu a Kvizda uvádí, že korelace selhává na trzích s jednostrannou substitucí.'},
  {id:'f', type:'num', points:8, needs:'cartel', q:'O kolik procent převyšovala kartelová cena kontrafaktuál?', answer:59, tol:0.6,mistakes:[{v:37,tol:0.6,msg:'Vypočítal(a) jsi podíl z kartelové ceny (200 / 539). Overcharge se ale vztahuje ke kontrafaktuálu: 200 / 339.'},{v:200,tol:0.5,msg:'To je absolutní rozdíl. Otázka chce procenta vůči kontrafaktuálu.'}], unit:'%', dec:0, explain:'(539 − 339) / 339 = 59 %. Pozor: overcharge se vztahuje ke kontrafaktuální ceně, ne ke kartelové (tam by vyšlo 37 %).'},
  {id:'g', type:'mc', points:10, needs:'cartel', q:'Po změně: maloobchodní cena 833 − navazující náklady dominantu 800 = marže 33, zatímco velkoobchodní cena přístupu je 200. Co z toho plyne?', options:['Jde o predaci, protože cena klesla','Stejně efektivní konkurent nepokryje své maloobchodní náklady – indicie margin squeeze','Nic, rozhoduje jen velkoobchodní cena','Jde o excesivní cenu'], correct:1,
   explain:'Test vlastní maloobchodní marže dominantu (stejně efektivní konkurent): marže 33 nestačí ani na zaplacení velkoobchodní ceny 200, rozdíl −167. Konkurent se stejnými navazujícími náklady by byl vytlačen. Před změnou byla marže 1 000 − 800 = 200 vyšší než velkoobchod 167 (+33), konkurent byl životaschopný.'}
 ],
 attack:{who:'Právník klienta', text:'„Šetření ukazuje DR jen 22 %. To je málo, takže fúze ZipCar–Streetcar nemůže vadit.“', options:[
  {t:'Má pravdu, DR pod 50 % je vždy bezpečné.', ok:false, fb:'Žádný takový práh neexistuje. Rozhoduje kombinace DR a marží.'},
  {t:'DR samo nestačí. UPP ukazuje kladný tlak na cenu i po efektivitách; navíc ZipCar a Streetcar jsou si navzájem nejbližšími substituty (51 a 70 % přecházejících).', ok:true, fb:'Ano. Komise posuzuje DR spolu s maržemi (UPP/GUPPI) a vzájemnou blízkost konkurentů.'},
  {t:'DR se v praxi nepoužívá.', ok:false, fb:'Naopak, je to standardní nástroj při fúzích.'}]},
 expost:`<p>Britská Competition Commission fúzi ZipCar–Streetcar (2010) nakonec <b>povolila</b>: ukázalo se, že vstup dalších car-clubů a půjčoven aut vytváří dostatečný tlak. Poučení: vysoký vzájemný DR mezi stranami je silný signál, ale analýzu je třeba doplnit o <b>vstup a expanzi</b>.</p>`,
 commission:{who:'Jakub Chini (Cornerstone Research)', text:'Co je při práci s daty z dotazníku nejčastější chyba, na kterou komise naráží?', options:[
  {t:'Příliš mnoho otázek v dotazníku', ok:false, fb:'Rozsah nebývá hlavní problém.'},
  {t:'Deklarované preference a nereprezentativní vzorek: respondenti říkají něco jiného, než pak dělají, a vzorek neodpovídá zákazníkům', ok:true, fb:'Ano. Proto se kombinují stated a revealed preferences (interní data přechodů).'},
  {t:'Použití procent místo absolutních čísel', ok:false, fb:'To je formální drobnost.'}]},
 takeaway:'Žádná metoda nestojí sama. DR potřebuje marže, korelace potřebuje stacionaritu a dotazník potřebuje ověření v chování.'
});

/* ===== TÝDEN 3 ===== */
MISSIONS.push({
 id:'t03', order:3, week:'Týden 3', title:'Pipeline', guest:'Jan Málek · Cornerstone Research & KU Leuven', tags:['fúze','inovace','farmacie','GenAI'],
 budget:8,
 briefing:`<p>Fúze mohou omezit soutěž v cenách, ale také v <b>inovacích</b>. Ekonomická teorie se přitom neshodne: Schumpeter tvrdí, že tržní síla dává prostředky inovovat, Arrow, že vede k pohodlnému statu quo.</p>
 <p>Kontext: podle Draghiho zprávy EU zaostává v 7 z 8 klíčových technologických odvětví, investiční potřeba je 750–800 mld. EUR ročně (4,4–4,7 % HDP EU) a za posledních 50 let v EU nevznikla firma s kapitalizací přes 100 mld. EUR.</p>`,
 role:'Ekonom úřadu posuzující akvizice ve farmacii a digitálu.',
 memo:'„Ministerstvo chce evropské šampiony, Brusel chce soutěž, já chci klid. Přines mi teorii újmy, která obstojí.“',
 goals:['Rozlišit teorie újmy u inovačních fúzí','Interpretovat empirii o akvizicích ve farmacii','Vyhnout se zkratce „každá akvizice startupu je killer acquisition“'],
 source:'Málek, J.: Fúze a inovace pohledem ekonoma, 7. 10. 2025.',
 common:[{title:'Teorie újmy (přehled)', reveal:`<ul><li><b>Odstranění potenciální konkurence</b> mezi inovátory (Bayer/Monsanto, Dow/DuPont)</li>
  <li><b>Killer acquisition</b> – nabyvatel koupí a ukončí konkurenční projekt</li>
  <li><b>Reverse killer acquisition</b> – nabyvatel ukončí vlastní projekt nebo zruší produkt cíle</li>
  <li><b>Vertikální vytěsnění</b> – upření důležitého vstupu současným či budoucím soutěžitelům</li></ul>`}],
 expertises:[
  {id:'pharma', name:'Studie: 186 akvizic v antidiabetikách', cost:4, desc:'Málek, Newham, Seldeslachts & Veugelers (2024), 1997–2017.', reveal:`<ul><li>Lídři trhu a zavedené firmy kupují <b>mnohem méně často</b> než malé výzkumné firmy.</li><li>Lídři preferují interní výzkum; výsledky <b>neukazují jen</b> na záměr vytlačit konkurenci.</li><li>Firmy bez vlastního antidiabetika často využívají akvizice ke vstupu na trh.</li></ul>`},
  {id:'effects', name:'Studie: Spurring or stifling innovation?', cost:3, desc:'Málek, Seldeslachts & Veugelers (2025).', reveal:`<ul><li>Celkově <b>negativní</b> vliv fúzí na inovace – daný ale typem nejběžnějších transakcí.</li><li>Nejhorší dopady, když nabyvatel <b>není přítomen ve výzkumu a nezná technologii</b>.</li><li>Asi <b>5 %</b> transakcí má výrazně pozitivní vliv (synergie): nabyvatel má znalosti, technologickou blízkost a kapacitu.</li></ul>`},
  {id:'tech', name:'Big tech a GenAI value chain', cost:3, desc:'Carugati (2022), Gautier & Lamesch (2021), Affeldt & Kesler (2021), Málek & Glowicka (2024).', reveal:`<ul><li>Carugati: 1 149 akvizic platforem 1987–2022, často vertikálních či konglomerátních (nástroje, AI, data).</li><li>Gautier & Lamesch: po koupi GAFAM se produkt cíle často přestane prodávat pod původní značkou, hlavně u nejmladších firem.</li><li>Affeldt & Kesler: konkurenční aplikace po akvizici méně inovují, vývojáři se přesouvají jinam.</li><li>Booking/eTraveli: Komise zakázala na základě <b>konglomerátní</b> teorie újmy (ekosystém).</li><li>GenAI: vysoké fixní náklady, úspory z rozsahu, síťové efekty, kapacitní omezení hardwaru; konsolidace do několika integrovaných ekosystémů. Zatím žádné zákazy, spíš dohled (studie v UK, EU, FR, PT, JP, KR …).</li></ul>`}
 ],
 tasks:[
  {id:'a', type:'cls', points:12, q:'Přiřaď případy k teorii újmy, kterou Málek u každého uvádí.', cats:['Odstranění potenciální konkurence mezi inovátory','Zabijácká akvizice','Obrácená zabijácká akvizice','Konglomerátní / ekosystémová teorie'],
   items:[{t:'Bayer / Monsanto',c:0},{t:'Illumina / Grail',c:1},{t:'J&J / Tachosil',c:2},{t:'Booking / eTraveli',c:3}],
   explain:'Podle přednášky: Bayer/Monsanto a Dow/DuPont – inovační teorie újmy; Illumina/Grail a Takeda/Shire – zabijácké akvizice; J&J/Tachosil a digitální trhy – obrácené; Booking/eTraveli – ekosystém. Pozor na zjednodušení: Evropská komise posuzovala Illumina/Grail primárně jako vertikální fúzi s rizikem upření vstupu (sekvenátorů) konkurentům Grailu, tedy jako vertikální vytěsnění.'},
  {id:'b', type:'mc', points:10, needs:'pharma', q:'Kdo podle studie 186 akvizic kupuje v antidiabetikách nejčastěji?', options:['Lídři trhu, aby eliminovali konkurenci','Malé výzkumné firmy a firmy, které na trh teprve vstupují','Státní instituce','Generické firmy'], correct:1,
   explain:'Lídři preferují vlastní výzkum. To oslabuje narativ, že akvizice jsou hlavně zbraní dominantů.'},
  {id:'c', type:'num', points:8, needs:'effects', q:'Jaký podíl transakcí má podle studie výrazně pozitivní (synergický) vliv na inovace?', answer:5, tol:0.5, unit:'%', dec:0, explain:'Zhruba 5 %. Případ od případu je ale třeba hledat právě tyto transakce: znalý nabyvatel s technologickou blízkostí.'},
  {id:'d', type:'mc', points:10, needs:'effects', q:'Která akvizice je podle empirie nejrizikovější pro inovace?', options:['Nabyvatel s vlastním výzkumem a technologickým překryvem','Nabyvatel bez výzkumu a bez znalosti technologie cíle','Akvizice mezi dvěma malými startupy','Akvizice firmy bez pipeline'], correct:1,
   explain:'Nejhorší dopady nastávají, když nabyvatel technologii nezná a projekty nedokáže rozvíjet.'},
  {id:'e', type:'mc', points:10, needs:'tech', q:'Generativní AI: proč Málek uvažuje, že několik velkých vertikálně integrovaných hráčů nemusí být špatně?', options:['Protože AI není trh','Vysoké fixní náklady, úspory z rozsahu a kapacitní omezení hardwaru: jen velcí hráči mají zdroje, aby si mezi sebou účinně konkurovali','Protože integrace vždy snižuje ceny','Protože ÚOHS nemá pravomoc'], correct:1,
   explain:'Otázka zní, zda je lepší soutěž mezi několika ekosystémy, nebo „mix and match“ na každé vrstvě. Úřady zatím volí dohled, ne zákazy.'},
  {id:'f', type:'mc', points:8, q:'Schumpeter vs. Arrow: co tvrdí Arrow?', options:['Velká tržní síla dává prostředky a schopnost inovovat','Velká tržní síla vede k pohodlnému statu quo a snižuje motivaci inovovat','Inovace nezávisí na tržní struktuře','Inovace jsou čistě veřejný statek'], correct:1, explain:'Arrowův efekt nahrazení: monopolista by inovací kanibalizoval vlastní rentu. Schumpeter zdůrazňuje zdroje velkých firem.'}
 ],
 attack:{who:'Advokát nabyvatele', text:'„Cílová firma má podíl na trhu 0 %. Fúze proto nemůže omezit soutěž.“', options:[
  {t:'Souhlas, bez podílu není újma.', ok:false, fb:'Pokyny výslovně uznávají, že i firma s malým podílem může být významnou konkurenční silou díky pipeline.'},
  {t:'Podíl na současném trhu nevypovídá o inovační konkurenci. Rozhoduje překryv pipeline (early/late), technologická blízkost a pravděpodobnost úspěchu.', ok:true, fb:'Ano. Proto se vymezují vývojové trhy a inovační prostory.'},
  {t:'Fúze je zakázaná vždy, když cíl je startup.', ok:false, fb:'Empirie ukazuje velmi rozdílné efekty. Paušální zákaz by zničil i 5 % prospěšných transakcí.'}]},
 expost:`<p>Illumina/Grail: Komise transakci v roce 2023 zakázala a nařídila odprodej. Soudní dvůr EU v roce 2024 ale rozhodl, že Komise <b>neměla pravomoc</b> převzít případ pod podlimitní hranicí čl. 22 nařízení o fúzích. Illumina mezitím Grail odprodala. Poučení: u inovačních fúzí rozhoduje nejen ekonomie, ale i <b>jurisdikce a prahy</b>.</p>`,
 commission:{who:'Jan Málek', text:'Co je podle tebe „good policy making“ u inovačních fúzí?', options:[
  {t:'Plošný zákaz akvizic startupů velkými firmami.', ok:false, fb:'To by zakázalo i prospěšné transakce.'},
  {t:'Analýza případ od případu: identita nabyvatele a cíle, pozice na produktovém a technologickém trhu, technologická blízkost a nejistota.', ok:true, fb:'Ano. Žádná jasná obecná odpověď neexistuje, musí se zkoumat v kontextu.'},
  {t:'Inovace v soutěžní politice ignorovat a zaměřit se jen na ceny.', ok:false, fb:'Inovace jsou výslovně jedním z parametrů soutěže podle pokynů k fúzím.'}]},
 takeaway:'U inovačních fúzí neexistuje jednoduché pravidlo. Teorie újmy musí sedět na konkrétní pipeline a nabyvatele.'
});

/* ===== TÝDEN 4 ===== */
MISSIONS.push({
 id:'t04', calc:[5,4], order:4, week:'Týden 4', title:'Dobíječky ČESko', guest:'Jan Kupčík · Schönherr', tags:['dominance','excesivní ceny','predace','margin squeeze'],
 budget:10,
 briefing:`<p class="small muted">Poznámka: v osnově IS MU se týden jmenuje „Soutěžní právo a trh práce“, nahraná prezentace J. Kupčíka se ale věnuje excesivním cenám, predaci a margin squeeze. Trhu práce se věnuje týden 10.</p><p>Případová studie z přednášky: <b>ČESko a.s.</b> provozuje celou českou energetickou distribuční síť a zároveň asi <b>350 z 1 300</b> instalovaných dobíjecích stanic v ČR, s výrazným většinovým zastoupením v Praze a dalších velkých městech.</p>
 <p>Nezávislý provozovatel stanic podal podnět: ceny ČESko prý znemožňují vstup na trh. Rozhodni, který test použít a co z něj plyne.</p>`,
 role:'Ekonom advokátní kanceláře, který připravuje podnět, nebo ho naopak rozebírá.',
 memo:'„Excesivní, predátorské, nebo stlačení marží? Vyber si jedno a obhaj to. Tři naráz soud nebere.“',
 goals:['Rozlišit excesivní ceny, predaci a margin squeeze','Aplikovat testy AVC/AAC/LRAIC a AEC','Přepočítat velkoobchodní cenu za kW příkonu na cenu za kWh při daném vytížení'],
 source:'Kupčík, J.: Zneužití dominantního postavení – excesivní ceny a další cenové praktiky, 14. 10. 2025.',
 common:[{title:'Ceník ČESko a.s. od 1. 1. 2025', reveal:`<ul><li>Velkoobchod (využití distribuční sítě): <b>0,8 Kč za kW příkonu za hodinu</b></li><li>Maloobchod: 22 kW <b>8 Kč/kWh</b>, 50 kW <b>13 Kč/kWh</b>, 150 kW <b>18 Kč/kWh</b></li><li>Poplatek za minutu nabíjení od 181. minuty: 1 Kč/min</li></ul>`}],
 expertises:[
  {id:'cost', name:'Nákladový model konkurenta', cost:4, desc:'Náklady stejně efektivního provozovatele stanice. '+HD, reveal:`<p>${HD} Konkurent provozuje stanici 50 kW s vytížením <b>25 %</b> (průměrný odběr jako podíl příkonu). Nákup elektřiny <b>6 Kč/kWh</b>. Stanice 22 kW mívá vytížení <b>15 %</b>. Roční fixní náklady stanice 50 kW (odpisy, servis) <b>120 000 Kč</b>.</p><p class="formula">kWh za rok = příkon × vytížení × 8 760 h</p>`},
  {id:'law', name:'Rešerše judikatury k cenám', cost:2, desc:'United Brands, Port of Helsingborg, AKZO, Areeda–Turner.', reveal:`<ul><li><b>United Brands</b> (1978): cena je excesivní, pokud je nepřiměřená ve vztahu k ekonomické hodnotě – dvoustupňový test: (1) nadměrný rozdíl mezi cenou a náklady, (2) cena nepřiměřená sama o sobě nebo ve srovnání s konkurenčními produkty.</li><li><b>Port of Helsingborg</b> (2004): Komise odmítla, že by poplatky byly excesivní – i ekonomická hodnota služby a poptávková strana se musí zohlednit.</li><li><b>AKZO</b> (1991): cena pod AVC je presumována jako zneužívající; mezi AVC a ATC je zneužívající, je-li součástí plánu vyloučit konkurenta.</li><li>Moderní varianty: AAC (průměrné vyhnutelné náklady) a LRAIC.</li></ul>`},
  {id:'market', name:'Mapa trhu dobíjení', cost:3, desc:'Rozložení stanic, příkony, poptávka. '+HD, reveal:`<p>${HD} ČESko vlastní 27 % stanic v ČR, ale v Praze 61 % stanic DC 50 kW a více. Nezávislí provozovatelé nemají k distribuční síti alternativu – přístup je <b>nezbytný vstup</b> (síť je přirozený monopol).</p>`},
  {id:'bench', name:'Mezinárodní cenový benchmark', cost:3, desc:'Ceny DC nabíjení v sousedních zemích. '+HD, reveal:`<p>${HD} Průměrná cena DC 50 kW: DE 13,9 Kč/kWh, AT 12,8, SK 11,5, PL 12,2. ČESko: 13,0 Kč/kWh.</p>`}
 ],
 tasks:[
  {id:'a', type:'mc', points:10, q:'Firma ovládá nezbytný vstup (síť) i navazující trh (dobíjení). Nezávislí stěžovatelé tvrdí, že rozdíl mezi velkoobchodní a maloobchodní cenou jim nestačí. Jaký typ praktiky to je?', options:['Excesivní cena','Predace','Margin squeeze (stlačení marží)','Vázaný prodej'], correct:2,
   explain:'Margin squeeze vyžaduje dva trhy, vertikální integraci a dominanci alespoň na vstupu. Otázka z přednášky: je to predátorská nebo excesivní cena? Ani jedno samo – je to jejich kombinace přes spread.'},
  {id:'b', type:'num', points:10, needs:'cost', q:'Kolik Kč za dodanou kWh činí velkoobchodní poplatek za síť pro stanici 50 kW při vytížení 25 %?', answer:3.2, tol:0.05,mistakes:[{v:0.8,tol:0.05,msg:'0,8 Kč je poplatek za kW příkonu za hodinu při 100% vytížení. Při vytížení 25 % se rozpočítá na čtvrtinu energie.'},{v:40,tol:0.5,msg:'40 Kč je poplatek za hodinu. Vyděl ho dodanými 12,5 kWh.'}], unit:'Kč/kWh', dec:2,
   hint:'Za hodinu platí 0,8 × 50 = 40 Kč. Za tu hodinu ale dodá jen 50 × 0,25 kWh.', explain:'40 Kč / 12,5 kWh = 3,2 Kč/kWh. Obecně 0,8 / vytížení.'},
  {id:'c', type:'num', points:12, needs:'cost', q:'Celkové náklady stejně efektivního konkurenta na kWh u stanice 50 kW (elektřina + síť + fixní náklady)?', answer:10.3, tol:0.15, mistakes:[{v:9.2,tol:0.1,msg:'Vynechal(a) jsi fixní náklady stanice: 120 000 / 109 500 ≈ 1,10 Kč/kWh.'},{v:7.1,tol:0.1,msg:'Chybí síťový poplatek 3,2 Kč/kWh.'}], unit:'Kč/kWh', dec:1,
   hint:'kWh za rok = 50 × 0,25 × 8 760 = 109 500. Fixní na kWh = 120 000 / 109 500.', explain:'6 + 3,2 + 1,10 = 10,3 Kč/kWh < 13 Kč/kWh. U 50 kW stanic test AEC margin squeeze neprokazuje.'},
  {id:'d', type:'mc', kind:'trap', points:12, needs:'cost', q:'A u stanic 22 kW s vytížením 15 % a maloobchodní cenou ČESko 8 Kč/kWh?', options:['Stejné jako u 50 kW, žádný problém','Síť sama vychází na 0,8/0,15 ≈ 5,3 Kč/kWh, s elektřinou 6 Kč je to ≈ 11,3 Kč > 8 Kč: indicie margin squeeze u AC segmentu','Nelze spočítat bez znalosti ceny elektřiny ČESko','Jde o excesivní cenu'], correct:1,
   explain:'Kvůli poplatku za příkon (ne za energii) je síť pro málo vytížené stanice extrémně drahá. Spread u AC segmentu nepokryje ani variabilní náklady konkurenta. Pozor ale: ČESko by mohlo namítat, že jeho vlastní AC stanice jsou také ztrátové – i to je k testu potřeba ověřit.'},
  {id:'r', type:'cls', points:10, q:'Rozšiřující krok pro tým: přiřaď ke každé situaci nejvhodnější typ nápravy.', cats:['Pokuta (odstrašení, bez další úpravy trhu)','Behaviorální opatření','Strukturální opatření'],
   items:[{t:'Jednorázový kartel, který už skončil a trh se sám obnovil',c:0},{t:'Margin squeeze: dominant musí dál prodávat přístup k síti, problém je v tarifu',c:1},{t:'Opakované zneužití přes vertikální integraci, behaviorální závazky selhaly a nedají se monitorovat',c:2},{t:'Excesivní ceny staničních služeb s kompenzací kraje: úprava ceníku a jeho transparentnost',c:1}],
   explain:'Pokuta trestá minulé jednání. Behaviorální opatření upravují chování na trhu (tarify, přístup, nediskriminace) a potřebují monitoring. Strukturální (oddělení, odprodej) jsou krajní, ale samovynutitelná. Komise u projektu Autobusové stanice vytkla, že úvaha o alternativách k pokutě chyběla.'},
  {id:'e', type:'mc', points:8, needs:'law', q:'Podle AKZO je cena mezi AVC a ATC zneužívající…', options:['vždy','nikdy','pokud je součástí plánu vyloučit konkurenta','jen u fúzí'], correct:2, explain:'Pod AVC presumpce, mezi AVC a ATC je třeba prokázat vylučovací úmysl.'},
  {id:'f', type:'mc', kind:'trap', points:10, needs:'bench', q:'Benchmark ukazuje, že 13 Kč/kWh je v rozpětí sousedních zemí. Co to říká o excesivní ceně?', options:['Prokazuje, že cena není excesivní','Je to podpůrný argument (druhá větev United Brands), ale benchmark je citlivý na srovnatelnost – zahraniční trhy mohou být také nesoutěžní','Prokazuje, že cena je excesivní','Benchmark se v soutěžním právu nepoužívá'], correct:1,
   explain:'Benchmarking je legitimní, ale komise u projektu Autobusové stanice vytkla, že benchmarking a regrese nebyly metodicky popsány. Srovnatelnost je klíčová.'}
 ],
 attack:{who:'Poradce ČESko a.s.', text:'„Naše cena 13 Kč/kWh odpovídá konkurenci. Navíc jsme jen zareagovali na ceny v Německu (meeting competition defence).“', options:[
  {t:'Meeting competition je vždy úplná obrana.', ok:false, fb:'U dominantu je obrana „přizpůsobení se konkurenci“ omezená a nesmí sloužit k vyloučení.'},
  {t:'Problém není úroveň maloobchodní ceny u 50 kW, ale spread vůči velkoobchodnímu poplatku za příkon, který vytlačuje konkurenty u málo vytížených stanic. Meeting competition defence dominantovi nepomůže, pokud jde o vylučovací praktiku.', ok:true, fb:'Ano. Rozlišení segmentů je jádro případu.'},
  {t:'Ceny v Německu jsou irelevantní, protože jde o jiný stát.', ok:false, fb:'Benchmark může být relevantní, jen nerozhoduje o margin squeeze.'}]},
 expost:`<p>Případ je stylizovaný pro výuku, ale odpovídá skutečné debatě o tarifech za rezervovaný příkon u dobíjecích stanic. Velkoobchodní cena účtovaná <b>za kapacitu</b>, nikoli za odebranou energii, je neutrální vůči velkým vytíženým stanicím, ale extrémně zatěžuje nové stanice s nízkým vytížením. Regulátor (ERÚ) i soutěžní úřad pak řeší, zda jde o otázku regulace sítě, nebo zneužití dominance.</p>`,
 commission:{who:'Jan Kupčík', text:'Navrhni nápravné opatření, které komise přijme jako přiměřené.', options:[
  {t:'Pokuta a nic dalšího.', ok:false, fb:'Komise u projektu Autobusové stanice výslovně vytkla, že chybí úvaha o behaviorálních či strukturálních opatřeních.'},
  {t:'Behaviorální opatření: nediskriminační velkoobchodní tarif zohledňující vytížení (část za energii), ověřitelný testem AEC; strukturální oddělení jako krajní varianta.', ok:true, fb:'Ano. Opatření míří přímo na mechanismus újmy a je přezkoumatelné.'},
  {t:'Zakázat ČESko provozovat dobíjecí stanice okamžitě.', ok:false, fb:'Nepřiměřené bez prokázání, že méně invazivní opatření nestačí.'}]},
 takeaway:'Než zvolíš test, ujasni si teorii újmy. Margin squeeze se posuzuje na spreadu, ne na úrovni jedné ceny.'
});

/* ===== TÝDEN 5 ===== */
MISSIONS.push({
 id:'t05', calc:[0,3], order:5, week:'Týden 5', title:'Praha–Ostrava, březen 2013', guest:'Martin Kvizda · ECON MUNI', tags:['vlajková mise','SSNIP','kritická ztráta','tržní podíly'],
 budget:12,
 event:{title:'RegioJet neodpověděl na dotaz znalce', text:'Dotaz znalce z 18. 4. 2019: RegioJet neposkytl žádnou odpověď. Interní data RegioJetu nejsou k dispozici, rozpočet se nemění.', effect:{disable:['rjdata']}},
 briefing:`<p>Open access na trati od září 2011. Na trať vstoupily RegioJet (2012) a Leo Express (2013). Intenzivní konkurence bez dotací, vyšší nabídka a kvalita, vyšší poptávka – a všichni dopravci ve ztrátě (ČD 2013: −1 795 mil. Kč na celé síti, RegioJet −93, Leo Express −159).</p>
 <p>RJ i LE v roce 2014 žalovaly ČD pro zneužití dominantního postavení. <b>Městský soud v Praze</b> (č. j. 21 Cm 14/2014-778, 17. 1. 2019) zadal znalecký posudek: vymezit relevantní trh pro březen 2013, určit, na jakém trhu působily LE a ČD a jaké bylo jejich postavení.</p>`,
 role:'Soudní znalec z dopravní ekonomie.',
 memo:'„Soud má osm otázek. Odpovědi chce dopravně-ekonomické, ne politické. A RegioJet zase mlčí.“',
 goals:['Postupovat podle good practice: data → kandidátský trh → SSNIP → alternativní důkazy → verifikace','Spočítat kritickou ztrátu a porovnat se skutečnou','Odhalit reverse cellophane fallacy','Spočítat tržní podíly a HHI'],
 source:'Kvizda, M.: Případ linky Praha–Ostrava: posouzení soutěžního případu Leo Express vs. České dráhy v březnu 2013 (Competition Clinic, podzim 2025).',
 common:[{title:'Otázky soudu (výběr)', reveal:`<ol><li>Byly jiné způsoby dopravy vzájemně zastupitelné s železnicí?</li><li>Jsou podstatné kategorie vlaků žalovaného?</li><li>Existují rozdíly v chování zákaznických skupin?</li><li>Je významný počet zastávek, lze trasu považovat za jeden geografický celek?</li><li>Jsou spoje během dne a týdne navzájem zastupitelné?</li><li>Jaké jsou tržní podíly?</li><li>Mohl se některý soutěžitel chovat nezávisle?</li></ol>`}],
 expertises:[
  {id:'survey', name:'Spotřebitelská šetření ve vlacích', cost:3, desc:'ČD 12/2012, LE 12/2014, RJ 4/2015; celkem 6 253 respondentů.', reveal:`<p>Reakce na zvýšení ceny o 10 % na kandidátském trhu (ČD SC Pendolino + ČD EC/Ex + RJ + LE):</p><div class="tablewrap"><table><tr><th>Služba</th><th class="n">Zaznamená zvýšení %</th><th class="n">Jiný mód</th><th class="n">Zrušení cesty</th><th class="n">Nespec. odchod</th><th class="n">Celkem odejde</th><th class="n">Podíl</th></tr>
   <tr><td>ČD SC Pendolino</td><td class="n">63,48</td><td class="n">0,99</td><td class="n">0</td><td class="n">1,14</td><td class="n">2,13</td><td class="n">20,45</td></tr>
   <tr><td>ČD EC/Ex</td><td class="n">72,72</td><td class="n">0,79</td><td class="n">1,32</td><td class="n">4,09</td><td class="n">6,20</td><td class="n">34,78</td></tr>
   <tr><td>RegioJet</td><td class="n">59,48</td><td class="n">0,46</td><td class="n">0,10</td><td class="n">2,60</td><td class="n">3,16</td><td class="n">29,88</td></tr>
   <tr><td>Leo Express</td><td class="n">58,14</td><td class="n">0,26</td><td class="n">0,05</td><td class="n">6,41</td><td class="n">6,72</td><td class="n">14,89</td></tr>
   <tr><td><b>Vážený průměr</b></td><td class="n">64,70</td><td class="n">0,65</td><td class="n">0,50</td><td class="n">3,39</td><td class="n"><b>4,54</b></td><td class="n">100</td></tr></table></div>
   <p class="small muted">Problém: cestující reagovali jen na zdražení aktuální služby, kandidátský trh jim nebyl znám. Zkreslení intermodálního přesunu je nevýznamné.</p>`},
  {id:'cl', name:'Tabulka kritické ztráty', cost:2, desc:'Kritická ztráta pro zdražení o 10 % při různých maržích.', reveal:`<div class="tablewrap"><table><tr><th class="n">Marže %</th><th class="n">Rovnovážný přístup</th><th class="n">Lineární poptávka</th><th class="n">Isoelastická</th></tr>
   <tr><td class="n">0</td><td class="n">100,00</td><td class="n">50,00</td><td class="n">64,95</td></tr><tr><td class="n">20</td><td class="n">33,33</td><td class="n">25,00</td><td class="n">29,49</td></tr><tr><td class="n">40</td><td class="n">20,00</td><td class="n">16,67</td><td class="n">18,92</td></tr><tr><td class="n">60</td><td class="n">14,29</td><td class="n">12,50</td><td class="n">13,91</td></tr><tr><td class="n">80</td><td class="n">11,11</td><td class="n">10,00</td><td class="n">11,00</td></tr><tr><td class="n">100</td><td class="n">9,09</td><td class="n">8,33</td><td class="n">9,09</td></tr></table></div>
   <p class="formula">CL (rovnovážně) = X / (X + m)</p>`},
  {id:'modes', name:'Intermodální analýza', cost:2, desc:'Autobusy, letadla, auto a taxi na trase.', reveal:`<p>Autobusové spoje za den: 2006–2008 9 spojů (Student Agency 5 h 20 min), 2011 5 spojů, <b>2013 jediný spoj ČSAD (7 h 45 min)</b>. Letecká doprava: nízká frekvence, vysoká cena. Taxi a individuální auto: cena, svépomoc – judikatura Student Agency vs. Asiana (ÚOHS 2010, NSS 2013) je z trhu vylučuje.</p>`},
  {id:'prices', name:'Cenová a výnosová data dopravců', cost:3, desc:'Jízdné, efektivní ceny, výnos na oskm.', reveal:`<p>Výnos na osobokilometr (2013): ČD EC/Ex <b>0,97 Kč</b>, ČD SC Pendolino <b>0,90</b>, Leo Express <b>0,70</b>, RegioJet <b>0,58</b>. U evropských open-access linek výrazně pod celosíťovým průměrem.</p><p>Efektivní cena (tržby/cestující): ČD 273 Kč (dospělí bez slevy 307 Kč), LE 244 Kč (284 Kč).</p><p class="small muted">Náklady na provoz dopravci neposkytli ve vhodné struktuře.</p>`},
  {id:'shares', name:'Kapacity, výkony a kompenzace', cost:2, desc:'Tržní podíly třemi způsoby.', reveal:`<div class="tablewrap"><table><tr><th>Dopravce</th><th class="n">Tržby 2013</th><th class="n">Oskm 2013</th><th class="n">Oskm III/2013</th><th class="n">Kompenzace za studenty III/2013</th></tr>
   <tr><td>ČD SC Pendolino</td><td class="n">20,45</td><td class="n">17,27</td><td class="n">15,80</td><td class="n" rowspan="2">52,32 (ČD celkem)</td></tr>
   <tr><td>ČD EC/Ex</td><td class="n">34,78</td><td class="n">27,26</td><td class="n">31,45</td></tr>
   <tr><td>RegioJet</td><td class="n">29,88</td><td class="n">39,44</td><td class="n">37,63</td><td class="n">32,57</td></tr>
   <tr><td>Leo Express</td><td class="n">14,89</td><td class="n">16,03</td><td class="n">15,12</td><td class="n">15,11</td></tr></table></div>`},
  {id:'rjdata', name:'Interní data RegioJetu', cost:2, desc:'Obsazenost a tržby RegioJetu po spojích.', reveal:'<p>Nedostupné.</p>'},
  {id:'occ', name:'Obsazenost spojů a jízdní řád', cost:2, desc:'Obsazenost ČD po spojích a čase odjezdu, počty vlaků podle dní.', reveal:`<p>Průměrná obsazenost ČD 2013 (oskm/místokm): EC/Ex <b>40 %</b>, SC Pendolino 31–43 % podle období. Rozložení odjezdů rovnoměrné po celý den, počty vlaků se mezi dny v týdnu liší jen o 1–2 spoje (např. pondělí ČD EC/Ex 10, SC 8, RJ 9, LE 8).</p>`}
 ],
 tasks:[
  {id:'a', type:'cls', points:12, needs:'modes', q:'Zařaď druhy dopravy podle závěru znalce pro relevantní trh březen 2013.', cats:['Součást relevantního trhu','Vyloučeno z trhu'],
   items:[{t:'ČD SC Pendolino',c:0},{t:'ČD EC/Ex a denní R',c:0},{t:'RegioJet a Leo Express',c:0},{t:'Autobusová doprava',c:1},{t:'Individuální automobilová doprava a taxi',c:1},{t:'Noční spoje ČD R/EN',c:1}],
   explain:'Věcně: ČD SC Pendolino, EC/Ex, denní R, RegioJet a Leo Express. Vyloučeny noční spoje, auto a taxi, letecká a autobusová doprava.'},
  {id:'b', type:'num', points:10, needs:'cl', q:'Rovnovážná kritická ztráta pro zdražení o 10 % při marži 40 % (v %)?', answer:20, tol:0.2,mistakes:[{v:16.67,tol:0.2,msg:'To je kritická ztráta pro lineární poptávku, X / (2X + m). Otázka se ptá na rovnovážný přístup X / (X + m).'},{v:25,tol:0.2,msg:'Pozor na vzorec: rovnovážná CL = X / (X + m) = 0,1 / 0,5.'}], unit:'%', dec:1, hint:'CL = X / (X + m) = 0,10 / (0,10 + 0,40).', explain:'0,1 / 0,5 = 20 %.'},
  {id:'c', type:'mc', points:12, needs:'survey', q:'Skutečná ztráta je 4,54 %. Co z porovnání s tabulkou kritické ztráty plyne?', options:['Zdražení není ziskové, trh je třeba rozšířit o autobusy','Pro jakoukoli marži 0–100 % je skutečná ztráta nižší než kritická; zdražení je ziskové a kandidátský trh netřeba rozšiřovat','Výsledek závisí na marži, takže nelze nic říct','Skutečná ztráta musí být nulová'], correct:1,
   explain:'Nejnižší kritická ztráta v tabulce je 8,33 % (marže 100 %, lineární poptávka). 4,54 % je pod ní vždy.'},
  {id:'d', type:'mc', kind:'trap', points:14, needs:'prices', q:'Proč přesto znalec píše o „selhání SSNIP testu“?', options:['Protože vzorek měl jen 6 253 respondentů','Reverse cellophane fallacy: výchozí ceny jsou extrémně nízké (výnos 0,58–0,97 Kč/oskm, dopravci ve ztrátě), takže test vychází z nerovnovážných cen; chybí i nákladová data pro marže','Protože ČD je státní firma','Protože SSNIP se nesmí používat v dopravě'], correct:1,
   explain:'Celofánový omyl nastává u monopolní ceny (trh vyjde příliš široký), obrácený u cen pod konkurenční úrovní (trh vyjde příliš úzký). Proto znalec doplnil kvalitativní kritéria, standard služeb, jízdní doby a judikaturu.'},
  {id:'e', type:'num', points:10, needs:'shares', q:'Tržní podíl ČD celkem podle tržeb 2013 (v %, 2 desetinná místa)?', answer:55.23, tol:0.05,mistakes:[{v:44.53,tol:0.1,msg:'To je podíl podle osobokilometrů. Otázka se ptá na tržby.'},{v:34.78,tol:0.05,msg:'To je jen ČD EC/Ex. Sečti i SC Pendolino.'}], unit:'%', dec:2, explain:'20,45 + 34,78 = 55,23 %. Podle oskm 2013 je to 44,53 %, znalec uvádí 55 % podle tržeb a 45 % podle oskm.'},
  {id:'f', type:'num', points:10, needs:'shares', q:'HHI podle tržeb (ČD jako jeden soutěžitel, RJ, LE)?', answer:4165, tol:15, mistakes:[{v:2742,tol:15,msg:'Počítal(a) jsi ČD SC a ČD EC/Ex jako dva soutěžitele. Pro tržní sílu se podíly jednoho podniku sčítají (55,23 %).'}], unit:'', dec:0, hint:'55,23² + 29,88² + 14,89²', explain:'3 050 + 893 + 222 ≈ 4 165. Vysoká koncentrace – ale samotné HHI neříká, zda se ČD mohly chovat nezávisle.'},
  {id:'g', type:'mc', points:10, needs:'occ', q:'Je třeba vymezit trh i z časového hlediska (ranní vs. odpolední spoje)?', options:['Ano, každý spoj je samostatný trh','Ne: odjezdy jsou rozložené po celý den, obsazenost i počty vlaků mezi dny jsou podobné; časové hledisko není třeba brát v úvahu','Ano, víkend je samostatný trh','Nelze určit'], correct:1, explain:'Závěr posudku: časové hledisko relevantního trhu není třeba brát do úvahy.'},
  {id:'h', type:'mc', points:12, q:'Odpověď na otázku 7 soudu: mohl se některý dopravce chovat nezávisle?', options:['Ano, ČD s 55 % jsou dominantní','Ne: úzký oligopol tří dopravců s intenzivní vzájemnou konkurencí; žádný se nemohl chovat výrazně nezávisle','Ano, RegioJet jako lídr podle oskm','Nelze odpovědět bez nákladů'], correct:1,
   explain:'Podíl kolem 50 % je indicie, nikoli důkaz dominance. Rozhoduje schopnost chovat se nezávisle – a ta při cenové válce se ztrátovými konkurenty chyběla.'}
 ],
 attack:{who:'Zástupce Leo Express', text:'„ČD prodávaly jízdenky za ceny, které nemohly pokrýt náklady. To je predace, a znalec to musí potvrdit.“', options:[
  {t:'Souhlas, všichni byli ve ztrátě, takže ČD predovaly.', ok:false, fb:'Ztráta všech dopravců ukazuje cenovou válku, ne vylučovací strategii jednoho z nich.'},
  {t:'Bez nákladových dat nelze test AVC/AAC provést. Dostupná data ukazují, že ČD měly vyšší efektivní cenu (273 Kč) i výnos na oskm (0,90–0,97 Kč) než LE (244 Kč, 0,70) i RJ (0,58). Znaky predace tedy nejsou zřejmé, posudek ale musí limit přiznat.', ok:true, fb:'Přesně. Tým 3 z roku 2025 dospěl ke stejnému závěru a komise ocenila, že nepůsobí účelově.'},
  {t:'Predace na železnici neexistuje.', ok:false, fb:'Existovat může. Jen ji je třeba prokázat.'}]},
 expost:`<p>Spor se táhl řadu let, ÚOHS řízení o predaci ČD ukončil až v roce <b>2023</b> bez prokázání zneužití. Tým 3 v roce 2025 ručně sesbíral data o cenách po rozhodnutí a regresí s kontrolními proměnnými zjistil, že ČD mají na trati spíše <b>vyšší</b> než nízké ceny. Vyloučení Pendolina z datasetu zlepšilo interpretovatelnost.</p><p>Hodnocení: <b>A*</b>, nejvyšší v ročníku.</p>`,
 commission:{who:'Martin Machay (hlavní ekonom ÚOHS)', text:'Komise týmu 3 přesto něco vytkla. Co?', options:[
  {t:'Že vyloučil autobusy z trhu.', ok:false, fb:'Vyloučení bylo pečlivě zdůvodněné.'},
  {t:'Tržní podíly založené na nabízené kapacitě místo skutečné obsazenosti; chyběla diskuse rozdílu mezi kapacitou a poptávkou.', ok:true, fb:'Ano. Proxy je obhajitelná, ale je třeba diskutovat, co měří.'},
  {t:'Že použil regresi.', ok:false, fb:'Regrese s kontrolními proměnnými byla naopak oceněna.'}]},
 takeaway:'SSNIP je jen začátek. Když selhává, nahraď ho kvalitativními důkazy a vlastním šetřením a své limity přiznej.'
});
