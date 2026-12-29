// ================= NYELVTANI MAGYARÁZATOK (egységenként) =================
// [cím, magyarázat] – a kínai részek automatikusan kínai betűtípust kapnak.
const ZH_GRAM = {
  'Gyakori kis szavak': [
    ['也 és 都 – az ige előtt', '也 = is, 都 = mind. Mindkettő az ige ELŐTT áll, sosem a mondat végén:\n我也是学生。 – Én is diák vagyok.\n我们都去。 – Mindannyian megyünk.'],
    ['和 – csak főnevek között', '和 két főnevet köt össze: 我和你 – én és te. Mondatokat nem köt össze (oda nem kell semmi, vagy 还/也).'],
    ['太…了', '太好了！ – Nagyszerű! 太贵了！ – Túl drága! A 了 a végére kerül.'],
  ],
  'Család és emberek': [
    ['Idősebb / fiatalabb testvér', 'Kínaiul külön szó van: 哥哥 báty, 姐姐 nővér, 弟弟 öcs, 妹妹 húg.\nKor összehasonlítása: 他比我大两岁。 – Két évvel idősebb nálam.'],
    ['男 / 女 jelzőként', '男孩子 – fiú, 女孩子 – lány, 男朋友 – barát (párkapcsolat), 女朋友 – barátnő.'],
  ],
  'Mozgás és irány': [
    ['从 … 来 / 去', 'Honnan: 我从匈牙利来。 – Magyarországról jöttem. A 从 + hely az ige ELŐTT áll.'],
    ['离 – távolság', 'A 离 B 很远/很近: 我家离公司很近。 – Az otthonom közel van a céghez.'],
    ['Hely + 旁边 / 外', 'A viszonyszó a főnév után jön: 学校旁边 – az iskola mellett, 门外 – az ajtón kívül.'],
  ],
  'Napi rutin': [
    ['再 – újra (a jövőben)', '请再说一次。 – Mondd el még egyszer. 再见 = „újra látni” = viszontlátásra.'],
    ['在 + ige', 'Folyamatban lévő cselekvés: 我在准备考试。 – Épp a vizsgára készülök.'],
  ],
  'Számok és mérőszavak': [
    ['Nagy számok', '一百 = 100, 一千 = 1000, 三千五百 = 3500. A kínai tízezresével számol: 一万 = 10 000.'],
    ['第 – sorszám', '第一 első, 第二 második. 第一次 – első alkalom.'],
    ['次 – hányszor', 'Ige után áll: 我去过两次。 – Kétszer voltam ott.'],
  ],
  'Kérdezz-felelek': [
    ['为什么 – miért?', 'Az ige elé kerül: 你为什么学汉语？ Válasz: 因为…'],
    ['您贵姓？', 'Udvarias kérdés a vezetéknévre („Mi a tisztelt vezetékneve?”). Válasz: 我姓王。 – Wang a vezetéknevem.'],
  ],
  'Udvariasság': [
    ['您 – Ön', 'Idősebbeknek, ügyfeleknek, főnöknek: 您好！ – Jó napot!'],
    ['着 – tartós állapot', 'Ige + 着: valami úgy van: 门开着。 – Nyitva van az ajtó. 他戴着眼镜。 – Szemüveget visel.'],
    ['就 – rögtön, már', 'Gyors egymásutánt jelez: 我说完就走。 – Ha befejeztem, rögtön megyek.'],
  ],
  'Időjárás és busz': [
    ['Időjárás', '晴天 – derült idő, 阴天 – borult idő, 下雪 – havazik. 雪很大 – nagyon esik a hó.'],
  ],
  'Test és megjelenés': [
    ['Leírás: alany + testrész + melléknév', '她头发很长。 – Hosszú a haja (szó szerint: ő haj hosszú). 他个子很高。 – Magas.'],
    ['有点儿 – kicsit (negatív)', 'Melléknév előtt, főleg kellemetlen dologra: 他有点儿胖。 – Kicsit kövér.'],
  ],
  'Ruházat': [
    ['Mérőszavak ruhákra', '一件衬衫 – egy ing, 一条裤子 / 裙子 – egy nadrág / szoknya, 一双鞋 – egy pár cipő.'],
    ['穿 vagy 戴?', '穿 – ruhát, cipőt vesz fel; 戴 – kiegészítőt: sapkát, szemüveget, órát, kesztyűt.'],
  ],
  'Ételek és ízek': [
    ['Állapotváltozás 了-val', '我饿了。 – Megéheztem. 我吃饱了。 – Jóllaktam. A 了 azt jelzi, hogy most már így van.'],
    ['来 – rendelésnél', '来两瓶啤酒！ – Két sört kérünk! Étteremben a 来 = „hozzon”.'],
  ],
  'Lakás és háztartás': [
    ['把 + ige + eredmény', '把灯关上。 – Kapcsold le a lámpát. 把房间打扫干净。 – Takarítsd ki a szobát.'],
    ['层 / 楼', '十二层 – 12. emelet (épület szintje). 楼 – épület, emelet; 楼梯 – lépcső.'],
  ],
  'Város': [
    ['请问 – elnézést, kérdezhetek?', 'Udvarias kérdés eleje: 请问，洗手间在哪儿？'],
    ['离 + hely + 远/近', '超市离这儿很近。 – A szupermarket közel van ide.'],
  ],
  'Közlekedés és utazás': [
    ['坐 / 骑 / 开', '坐 – utasként (busz, metró, repülő), 骑 – amin terpeszben ülsz (bicikli, motor, ló), 开 – vezetni (autó).'],
    ['带 – magával visz', '别忘了带护照。 – Ne felejtsd el vinni az útleveled.'],
  ],
  'Tanulás': [
    ['多 + ige', 'Többet csinálni valamit: 多练习 – gyakorolj többet, 多休息 – pihenj többet.'],
    ['Ige + 得 + értékelés', '他学得很认真。 – Nagyon alaposan tanul.'],
  ],
  'Egészség és vigyázat': [
    ['不太 – nem igazán', '我不太舒服。 – Nem igazán érzem jól magam. Lágyabb, mint a sima 不.'],
    ['小心 / 放心', '小心！ – Vigyázz! 放心吧。 – Nyugi, ne aggódj (szó szerint: „tedd le a szíved”).'],
  ],
  'Szabadidő és hobbi': [
    ['Ige + 了 + 吗', '你看比赛了吗？ – Megnézted a meccset? A kérdés a megtörténtre irányul.'],
  ],
  'Ünnepek és találkozás': [
    ['祝 – kívánni', '祝你生日快乐！ – Boldog születésnapot! 祝你好运！ – Sok sikert!'],
    ['一定要', 'Feltétlenül: 你一定要来！ – Feltétlenül gyere el!'],
  ],
  'Munka és iroda': [
    ['必须 / 需要 / 应该', '必须 – muszáj (kötelező), 需要 – szükség van rá, 应该 – kellene (tanács).'],
    ['以前 – előtt', 'Időpont után: 五点以前 – öt óra előtt.'],
  ],
  'Vélemény és gondolkodás': [
    ['认为 / 觉得', 'Mindkettő „szerintem”, a 认为 kicsit hivatalosabb, átgondoltabb vélemény.'],
    ['其实 – valójában', 'Ellentétes, meglepő információ előtt: 其实我不喜欢咖啡。'],
  ],
  'Mennyiség és mérték': [
    ['Idő: 刻 és 半', '三点一刻 – negyed négy, 三点半 – fél négy, 三点三刻 – háromnegyed négy.'],
    ['…极了', 'Melléknév + 极了 = rendkívül: 好吃极了！ – Isteni finom!'],
  ],
  'Természet és állatok': [
    ['Hely + 上 / 里', '树上 – a fán, 公园里 – a parkban. 树上有一只鸟。 – A fán van egy madár.'],
    ['只 – állatok mérőszava', '一只鸟, 一只猫, 一只狗.'],
  ],
  'Emberek körülöttünk': [
    ['Megszólítás rokoni szavakkal', 'Idegen idősebbeket is így szólítanak: 叔叔 (bácsi), 阿姨 (néni), 爷爷 / 奶奶 (nagyon idős embereknek).'],
  ],
  'Kötőszavak és határozók': [
    ['除了…都…', 'Kivéve: 除了他，大家都来了。 – Rajta kívül mindenki eljött.'],
    ['只有…才…', 'Csak ha… akkor: 只有多练习，才能说好汉语。'],
    ['又 vagy 再?', '又 – megint (már megtörtént): 他又迟到了。\n再 – újra (ezután fog): 明天再来。'],
  ],
  'Hasznos igék': [
    ['借 / 还', '借 – kölcsönkér vagy kölcsönad (a szövegből derül ki), 还 (huán) – visszaad. Figyelj: 还 hái = még!'],
    ['遇到 – véletlenül találkozik', '我在超市遇到了老师。 – A boltban összefutottam a tanárral.'],
  ],
  'Égtájak és helyek': [
    ['Égtájak', '东 kelet, 南 dél, 西 nyugat, 北 észak. Sorrendjük kínaiul: 东南西北.\n东边 – keleti oldal, 北方 – északi vidék.'],
    ['在 A 和 B 中间', 'Két dolog között: 学校在银行和超市中间。'],
  ],
  'Kiejtés és tónusok': [
    ['A négy tónus', 'A kínaiban ugyanaz a szótag más hangmagassággal egészen más szót jelent:\n1. magas, egyenletes: 妈 mā – anya\n2. emelkedő (mint a csodálkozó „Mi?”): 麻 má – kender\n3. mély, leesik majd kicsit felmegy: 马 mǎ – ló\n4. éles, eső (mint a határozott „Nem!”): 骂 mà – szidni\nVan semleges (5.) tónus is: rövid, hangsúlytalan, pl. 吗 ma.'],
    ['Nehéz hangok magyaroknak', 'zh, ch, sh – felkunkorított nyelvheggyel (kb. „dzs, cs, s”)\nj, q, x – lapos, lágy „dzsj, csj, szj”\nz = „dz”, c = „c”, s = „sz”\nr – az angol r és a magyar zs között\nü = magyar ü; j, q, x, y után a pöttyöket nem írják: ju = jü\nh – erős, torokból jövő „h”, mint a német „ch”.'],
    ['Színek az appban', 'Az app minden szótagot színez: piros = 1., narancs = 2., zöld = 3., kék = 4., szürke = semleges tónus. Figyeld a színeket, mert segítenek megjegyezni a tónust!'],
  ],
  'Üdvözlés': [
    ['吗 – eldöntendő kérdés', 'Tedd a kijelentés végére a 吗-t, és máris kérdés lesz belőle. A szórend nem változik!\n你好。 – Szia. → 你好吗？ – Hogy vagy?'],
    ['Tónusváltozás: 你好', 'Ha két 3. tónus jön egymás után, az első 2. tónusra változik. Írva nǐ hǎo, de kiejtve „ní hǎo”.'],
    ['很 a melléknév előtt', 'A melléknév elé szinte mindig kell egy 很 (nagyon), de ilyenkor gyenge, alig jelent valamit:\n我很好。 – Jól vagyok.'],
  ],
  'Bemutatkozás': [
    ['是 – „van”, „az”', 'A 是 két főnevet köt össze: A 是 B.\n我是学生。 – Diák vagyok.\nMelléknév elé NEM kell: 我很好 (nem 我是好).'],
    ['不 – tagadás', 'A 不 az ige elé kerül: 我不是老师。\n4. tónus előtt a 不 2. tónusra vált: bú shì.'],
    ['A kérdőszó a válasz helyén áll', '你叫什么名字？ – Hogy hívnak?\n我叫 Péter。 – Péternek hívnak.\nA 什么 pont ott van, ahol a válaszban a név.'],
  ],
  'Számok': [
    ['Számok 11–99', '十一 = 11, 十五 = 15, 二十 = 20, 二十五 = 25, 九十九 = 99.\nLogika: tízesek + 十 + egyesek.'],
    ['Mérőszó: 个', 'Szám és főnév közé mérőszó kell: 三个学生 – három diák.\nA 个 az általános mérőszó. Két darab: 两个 (nem 二个!).'],
    ['Életkor', 'Nem kell ige: 我二十岁。 – Húsz éves vagyok.\nKérdés: 你几岁？ (gyereknek) / 你多大？ (felnőttnek).'],
  ],
  'Család': [
    ['的 – birtokos', '我的书 – az én könyvem, 老师的电脑 – a tanár számítógépe.\nKözeli rokonnál elhagyható: 我妈妈 – az anyukám.'],
    ['有 – van valamije', '我有一个女儿。 – Van egy lányom.\nTagadása mindig 没有 (soha nem 不有!): 我没有儿子。'],
    ['这 / 那', '这 = ez, 那 = az. 这是我妈妈。 – Ez az anyukám.'],
  ],
  'Étel és ital': [
    ['Szórend: alany – ige – tárgy', 'Pont, mint angolul: 我喝茶。 – Teát iszom.\nAz ige sosem ragozódik: 我吃, 你吃, 他吃 – mindig 吃.'],
    ['想 vagy 喜欢?', '想 + ige = szeretnék (most): 我想喝茶。\n喜欢 + ige = szeretek (általában): 我喜欢吃苹果。'],
  ],
  'Idő': [
    ['Az idő mindig elöl áll', 'Az időhatározó az ige ELŐTT van, a mondat elején vagy az alany után:\n明天我去。 / 我明天去。 – Holnap megyek.\nSoha nem a mondat végén!'],
    ['Napok és órák', 'Hétfő–szombat: 星期一 … 星期六, vasárnap: 星期天.\n三点 = 3 óra, 三点半 = fél négy, 现在几点？ = Hány óra van?'],
  ],
  'Helyek': [
    ['在 – valahol van', '我在家。 – Otthon vagyok.\nCselekvés helye az ige ELŐTT: 我在北京工作。 – Pekingben dolgozom.'],
    ['去 + hely', 'Nincs rag, a hely egyszerűen a 去 után jön: 我去学校。 – Iskolába megyek.\nKérdés: 你去哪儿？ – Hová mész?'],
  ],
  'Kérdések': [
    ['Kérdőszavak', '什么 mi, 谁 ki, 哪儿 hol/hová, 哪 melyik, 怎么样 milyen.\nMind a válasz helyén állnak, és mellettük NEM kell 吗.'],
    ['呢 – És te?', 'Visszakérdezés: 我很好，你呢？ – Jól vagyok, és te?'],
  ],
  'Közlekedés': [
    ['坐 és 开', '坐 = utazni valamivel (ráülni): 坐出租车, 坐飞机.\n开 = vezetni: 开车.\nA jármű az ige ELŐTT áll: 我坐出租车去。 – Taxival megyek.'],
    ['什么时候 – mikor?', 'Az ige elé kerül: 你什么时候回来？ – Mikor jössz vissza?'],
  ],
  'Vásárlás': [
    ['Pénz', 'Hivatalosan 元 (yuán), beszédben 块 (kuài).\n多少钱？ – Mennyibe kerül? 十块钱。 – Tíz jüan.'],
    ['了 – megtörtént', 'Ige után a 了 azt jelzi, hogy a cselekvés megtörtént: 我买了一些东西。 – Vettem néhány dolgot.'],
  ],
  'Tevékenységek': [
    ['在 + ige – éppen csinál', '他在看书。 – Éppen olvas. 爸爸在打电话。 – Apa telefonál.'],
    ['会 – tud (megtanulta)', '我会说汉语。 – Tudok kínaiul. 你会写汉字吗？ – Tudsz kínai írásjegyeket írni?'],
  ],
  'Otthon': [
    ['Hol van? – 在 + hely + 上/下/里', 'A viszonyszó a főnév UTÁN áll, mint a magyar névutó:\n桌子上 – az asztalon, 椅子下 – a szék alatt, 包里 – a táskában.\n书在桌子上。 – A könyv az asztalon van.'],
  ],
  'Emberek és tulajdonságok': [
    ['Mérőszavak', '件 – ruhára (一件衣服), 本 – könyvre (一本书), 条 – hosszú dolgokra (一条鱼, 一条电缆), 张 – lapos dolgokra (一张票).'],
    ['认识你很高兴', 'Állandó udvariassági fordulat ismerkedéskor: „Örülök, hogy megismertelek.”'],
  ],
  'Már és még': [
    ['了 – befejezett / változás', 'Ige után: megtörtént: 我吃了。 – Ettem.\nMondat végén: változás: 下雨了。 – Elkezdett esni.'],
    ['过 – volt már ilyen', 'Tapasztalat: 你去过中国吗？ – Jártál már Kínában (valaha)?'],
    ['没 – múlt tagadása', 'A múltat 没-val tagadjuk, és a 了 elmarad: 我没去。 – Nem mentem el.\n还没 = még nem: 他还没来。'],
    ['正在 és 快要…了', '正在 = épp most: 我正在吃饭。\n快要…了 = hamarosan: 快要下雨了。 – Mindjárt esni fog.'],
  ],
  'Kötőszavak': [
    ['因为…所以…', 'Mert… ezért…: 因为下雨，所以我不去。 Az egyik el is maradhat.'],
    ['如果…就…', 'Ha… akkor…: 如果明天不下雨，我就去。'],
    ['还是 vagy 或者?', 'Kérdésben „vagy”: 还是 – 茶还是咖啡？\nÁllításban „vagy”: 或者 – 茶或者咖啡都可以。'],
    ['吧 – javaslat', 'Mondat végén javaslatot, kérést tesz lágyabbá: 我们走吧！ – Menjünk!'],
  ],
  'Összehasonlítás': [
    ['A 比 B + melléknév', '他比我高。 – Ő magasabb nálam.\nItt NEM kell 很! Tagadás: 他没有我高。 – Nem magasabb nálam.'],
    ['跟…一样 – ugyanolyan', '我跟你一样高。 – Ugyanolyan magas vagyok, mint te.'],
    ['最 – leg-', '最好 – a legjobb, 最贵 – a legdrágább.'],
  ],
  'Test és egészség': [
    ['一下 – egy kicsit', 'Ige után lágyítja a kérést: 你休息一下吧。 – Pihenj egy kicsit.'],
    ['Mi fáj?', 'Szó szerint „én fej fáj”: 我头疼。, 我肚子疼。'],
  ],
  'Ízek és étkezés': [
    ['好 + ige', '好吃 – finom (étel), 好喝 – finom (ital), 好看 – szép (látni), 好用 – jól használható.'],
    ['Mérőszavak ételekre', '一杯茶 – egy csésze tea, 一碗米饭 – egy tál rizs, 一条鱼 – egy hal.'],
  ],
  'Napszakok és dátum': [
    ['Dátum: nagytól a kicsiig', '2026年12月7号 – 2026. december 7.\n你的生日是几月几号？ – Mikor van a születésnapod?'],
    ['以后 / 以前', 'A kifejezés UTÁN állnak: 下班以后 – munka után, 吃饭以前 – evés előtt.'],
  ],
  'Utazás és irányok': [
    ['Irányok', '左边 – bal, 右边 – jobb, 前边 – elöl, 后边 – hátul.\n离 + hely + 远/近: 机场离这儿很远。 – A repülőtér messze van innen.'],
    ['两 vagy 二?', 'Mérőszó előtt mindig 两: 两张票, 两个人. Számolásnál 二: 一、二、三.'],
  ],
  'Vélemény és érzés': [
    ['觉得 – szerintem', '我觉得这个很好。 – Szerintem ez nagyon jó.'],
    ['可以 / 能 / 会', '可以 – szabad, lehet (engedély): 我可以进来吗？\n能 – képes, a körülmények engedik: 我今天不能去。\n会 – tud (megtanulta): 我会游泳。'],
  ],
  'Munka és iskola': [
    ['上 / 下', '上班 – munkába megy, 下班 – végez; 上课 – órára megy, 下课 – vége az órának.'],
    ['懂了', '我懂了。 – Megértettem. A 了 itt a változást jelzi: korábban nem értettem, most már igen.'],
  ],
  'Szabadidő': [
    ['Ige + tárgy összetételek', '唱歌 („dalt énekel”), 跳舞 („táncot táncol”), 游泳 – a tárgy beépül az igébe.\nTagadás: 我不会游泳。'],
    ['送 – ajándékoz', 'Kinek, mit: 我送你一本书。 – Adok neked egy könyvet.'],
  ],
  'Kérések': [
    ['请 – kérem', 'Udvarias kérés: 请坐。 – Foglaljon helyet. 请帮助我。 – Kérem, segítsen.'],
    ['别 – ne!', '别走！ – Ne menj el! 别担心。 – Ne aggódj.'],
    ['给 + személy', 'Kinek?: 给我一杯水。 – Adj egy pohár vizet. 给他打电话。 – Hívd fel.'],
  ],
  'Színek és leírás': [
    ['太…了 – túl…', '太贵了！ – Túl drága! 太好了！ – Nagyszerű!'],
    ['一点儿 – egy kicsit', 'Melléknév vagy ige után: 慢一点儿 – kicsit lassabban, 便宜一点儿 – kicsit olcsóbban.'],
  ],
  '把 és 被': [
    ['把 – mit csinálsz a tárggyal?', 'Alany + 把 + tárgy + ige + eredmény:\n我把作业写完了。 – Befejeztem a házit.\n把书放在桌子上。 – Tedd a könyvet az asztalra.\nAz ige nem állhat egyedül, kell utána valami (了, 完, 在…).'],
    ['被 – szenvedő szerkezet', 'Tárgy + 被 + cselekvő + ige: 他被老师批评了。 – A tanár megszidta.\nGyakran kellemetlen történésre használják.'],
  ],
  'Érzelmek': [
    ['别…了 – ne …-j már', '别生气了！ – Ne haragudj már! 别担心。 – Ne aggódj.'],
    ['Érzelem + tárgy', '我担心你。 – Aggódom érted. 我害怕狗。 – Félek a kutyáktól.'],
  ],
  'Gyakoriság és idő': [
    ['Határozószó az ige előtt', '经常, 一直, 马上, 终于, 最近 – mind az ige ELŐTT állnak:\n我经常去。 – Gyakran megyek. 我马上来。 – Azonnal jövök.'],
    ['刚才 vagy 刚?', '刚才 – az előbb (időpont, mondat elején is): 刚才下雨了。\n刚 – épp most (csak ige előtt): 他刚走。'],
  ],
  'Összetett mondatok': [
    ['虽然…但是…', 'Bár… mégis: 虽然很贵，但是我要买。'],
    ['不但…而且…', 'Nemcsak… hanem… is: 不但漂亮，而且便宜。'],
    ['越…越…', 'Minél… annál: 我越学越喜欢。 – Minél többet tanulom, annál jobban tetszik.'],
    ['一边…一边… / 先…然后…', 'Egyszerre két dolog: 一边听音乐一边写作业。\nSorrend: 先吃饭，然后去。 – Először eszem, aztán megyek.'],
  ],
  'Évszakok és környezet': [
    ['Időjárás igékkel', '下雨 – esik az eső, 下雪 – havazik, 刮风 – fúj a szél. Változás: 下雪了！'],
    ['这儿的…', 'Helyhez tartozó dolog: 这儿的环境很好。 – Itt jó a környezet.'],
  ],
  'Döntések': [
    ['决定 + ige', '我决定去中国。 – Elhatároztam, hogy Kínába megyek.'],
    ['要 = kell', '这个问题要解决。 – Ezt a problémát meg kell oldani.'],
  ],
  'Eredmény és mód': [
    ['得 – hogyan csinálja?', 'Ige + 得 + melléknév: 他说得很好。 – Jól beszél. 你写得很快。'],
    ['Eredmény az ige után', '写错 – elír, 找到 – megtalál, 听懂 – hallva megért, 看清楚 – tisztán lát, 做完 – befejez.'],
    ['Tudja / nem tudja: 得 / 不', '听得懂 – érti (amit hall), 听不懂 – nem érti.\n看不清楚 – nem látja tisztán.'],
  ],
  'Kultúra és világ': [
    ['对…感兴趣', 'Érdeklődik valami iránt: 我对中国历史感兴趣。'],
    ['Hosszú jelző 的-vel', 'Jelző + 的 + főnév: 很大的城市 – nagyon nagy város, 我买的书 – a könyv, amit vettem.'],
  ],
  'Étteremben': [
    ['Pincér és fizetés', 'A pincért így hívod: 服务员！ Fizetés: 买单！ vagy 结账。\nRendelés: 我要这个。 – Ezt kérem.'],
    ['不要 – nem kérem', '不要辣 – csípős nélkül, 不要冰 – jég nélkül. 打包 – elvitelre csomagolni.'],
  ],
  'Taxi és útbaigazítás': [
    ['师傅', 'Taxisofőrt, szerelőt, mesterembert így szólítasz meg tisztelettel: 师傅！'],
    ['Útbaigazítás', '一直往前走 – menj egyenesen, 左拐 / 右拐 – balra / jobbra, 在这儿停 – itt álljon meg.'],
  ],
  'Boltban és fizetés': [
    ['Alku', '能便宜点儿吗？ – Lehet olcsóbban? Piacon szokás alkudni, áruházban nem.'],
    ['Fizetés Kínában', 'Szinte mindenhol QR-kóddal fizetnek: 微信 (WeChat Pay) vagy 支付宝 (Alipay). 扫码 = beolvasni a kódot.'],
  ],
  'Szállodában': [
    ['Hasznos tudnivaló', '一楼 Kínában a földszint! 二楼 = magyar 1. emelet.\n退房 = kijelentkezés, 入住 = bejelentkezés.'],
  ],
  'Telefon és WeChat': [
    ['喂', 'Telefonban így szólsz bele: 喂？ (wéi, 2. tónus).'],
    ['WeChat', 'Kínában a WeChat mindenre jó: üzenet, fizetés, munka. 加微信 = felvenni ismerősnek.'],
  ],
  'Munkahelyen': [
    ['Munkahelyi kifejezések', '加班 – túlóra, 开会 – megbeszélés, 迟到 – késés, 安排 – beosztás.\n明天怎么安排？ – Mi a holnapi beosztás?'],
  ],
  'Orvosnál és bajban': [
    ['Fájdalom', 'Testrész + 疼: 头疼 – fejfájás, 肚子疼 – hasfájás.'],
    ['Vészhelyzet', '救命！ – Segítség! Kínában a rendőrség 110, a mentő 120, a tűzoltók 119.'],
  ],
  'Ismerkedés': [
    ['Kínai small talk', 'A kínaiak nyíltan kérdeznek korról, családról, házasságról, sőt fizetésről is. Ez náluk nem udvariatlanság.\n你是哪国人？ – Milyen nemzetiségű vagy?'],
  ],
  'Alapfogalmak': [
    ['Így épülnek a szakszavak', '电 (áram) + 压 (nyomás) = 电压 feszültség\n电 + 流 (folyás) = 电流 áram\n电 + 阻 (akadály) = 电阻 ellenállás'],
    ['Mértékegységek', '伏 = V, 千伏 = kV, 安 / 安培 = A, 瓦 = W, 千瓦 = kW, 欧 = Ω.'],
  ],
  'Kábelek és kábelszerelés': [
    ['条 – a kábel mérőszava', '一条电缆 – egy kábel, 三条电缆 – három kábel.'],
    ['Szóelemek', '接头 = toldás, csatlakozás; 终端 = végpont → 终端头 végelzáró.\n热 (meleg) + 缩 (zsugor) = 热缩, 冷 (hideg) + 缩 = 冷缩.'],
  ],
  'Berendezések': [
    ['器 / 柜 / 箱', '器 = készülék (变压器, 断路器), 柜 = szekrény (开关柜), 箱 = doboz (配电箱, 汇流箱).'],
    ['跳闸', 'Szó szerint „ugrik a kapcsoló” = leold. 断路器跳闸了。 – Leoldott a megszakító.'],
  ],
  'Napelempark': [
    ['Szóelemek', '光 (fény) + 伏 (volt) = 光伏 PV.\n直流 = „egyenes folyás” – DC, 交流 = „váltakozó folyás” – AC.\n逆变器 = „visszafordító készülék” – inverter.'],
  ],
  'Mérés és biztonság': [
    ['Biztonsági sorrend', '先停电，再验电，再接地。 – Először lekapcsolás, aztán feszültségmentesség-ellenőrzés, aztán földelés.\n送电 = visszakapcsolás.'],
  ],
  'Szerszámok': [
    ['把 – szerszám mérőszava', 'Fogós eszközökre: 一把螺丝刀 – egy csavarhúzó, 一把钳子 – egy fogó.'],
  ],
  'Márkanevek – villamos ipar': [
    ['Így születnek a kínai márkanevek', 'Hangalak szerint: 施耐德 Shī-nài-dé ≈ Schneider, 西门子 Xī-mén-zǐ ≈ Siemens.\n…的 = gyártmányú: 这个是施耐德的。 – Ez Schneider.\n牌子 = márka: 哪个牌子？ – Milyen márka?'],
  ],
  'Márkanevek – energia és PV': [
    ['Kínai cégek – jelentéssel', 'A kínai cégnév gyakran értelmes szó:\n华为 – „Kínáért cselekszik” (Huawei)\n阳光电源 – „napfény áramforrás” (Sungrow)\n宁德时代 – „Ningde-korszak” (CATL)'],
  ],
  'Reakciók': [
    ['666 és 牛', 'A 六 (liù) úgy hangzik, mint a 溜 („gördülékeny, profi”), ezért 666 = „ez nagyon ott van”.\n牛 (bika) = erős, király. 太牛了！\nCsak lazán, barátok közt használd!'],
  ],
  'Haverok és megszólítás': [
    ['Kit hogyan szólíts meg?', 'Fiatal eladót, pincért lazán: 帅哥 (férfi), 美女 (nő) – teljesen hétköznapi, nem flörtölés.\n亲 – webshopos „drága”. 哥们 / 老铁 – haver, tesó.'],
  ],
  'Laza beszéd': [
    ['Beszélt változatok', '啥 = 什么 (mi?), 咋 = 怎么 (hogy?) – főleg északon.\n好嘞 – vidám „okés”, 搞定 – „megvan, elintézve”.'],
  ],
  'Munka és élet': [
    ['Társadalmi szleng', '内卷 – túlhajtott verseny, „mókuskerék”.\n躺平 – a válasz rá: kiszállni, lazítani.\n摸鱼 – „halat tapogat” = lógni a munkahelyen.'],
  ],
  'Internet szleng': [
    ['Netes kifejezések', '吃瓜 – „dinnyét eszik” = kívülállóként nézi a drámát.\nYYDS = 永远的神 (yǒng yuǎn de shén) kezdőbetűi – „örök isten”, minden idők legjobbja.'],
  ],
};
const GRAM = ZH ? ZH_GRAM : AR_GRAM;
