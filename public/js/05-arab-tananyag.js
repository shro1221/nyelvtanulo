// ================= ARAB TANANYAG =================
// Szó: "arab írás|átírás|magyarul". Mondat: "szó|átírás" csempék szóközzel; több szóból álló csempénél _ köti össze a szavakat.
const AR_UNITS = [
  // ---------- ÁBÉCÉ ----------
  { track: 'abc', t: 'Betűk: ا ب ت ث', ic: 'ب', L: [['ا|alif|á (hosszú á); magánhangzó-hordozó', 'ب|bā\'|b', 'ت|tā\'|t', 'ث|thā\'|th (mint az angol think)']], S: [] },
  { track: 'abc', t: 'Betűk: ج ح خ د', ic: 'ح', L: [['ج|jīm|dzs', 'ح|ḥā\'|ḥ (erős, suttogó h)', 'خ|khā\'|kh (mint a német ach)', 'د|dāl|d']], S: [] },
  { track: 'abc', t: 'Betűk: ذ ر ز س', ic: 'س', L: [['ذ|dhāl|dh (mint az angol this)', 'ر|rā\'|r (pergetett)', 'ز|zāy|z', 'س|sīn|sz']], S: [] },
  { track: 'abc', t: 'Betűk: ش ص ض ط', ic: 'ص', L: [['ش|shīn|s (mint a magyar s)', 'ص|ṣād|ṣ (mély, „vastag” sz)', 'ض|ḍād|ḍ (mély, „vastag” d)', 'ط|ṭā\'|ṭ (mély, „vastag” t)']], S: [] },
  { track: 'abc', t: 'Betűk: ظ ع غ ف', ic: 'ع', L: [['ظ|ẓā\'|ẓ (mély dh)', 'ع|ʿayn|ʿ (torokszorító hang)', 'غ|ghayn|gh (raccsolt r-szerű)', 'ف|fā\'|f']], S: [] },
  { track: 'abc', t: 'Betűk: ق ك ل م', ic: 'ق', L: [['ق|qāf|q (mély k, torokból)', 'ك|kāf|k', 'ل|lām|l', 'م|mīm|m']], S: [] },
  { track: 'abc', t: 'Betűk: ن ه و ي', ic: 'ن', L: [['ن|nūn|n', 'ه|hā\'|h', 'و|wāw|w / hosszú ū', 'ي|yā\'|j / hosszú ī']], S: [] },
  { track: 'abc', t: 'Magánhangzójelek', ic: 'بَ', L: [['بَ|ba|a hang (fatha)', 'بِ|bi|i hang (kaszra)', 'بُ|bu|u hang (damma)', 'بْ|b|magánhangzó nélkül (szukún)'], ['بّ|bb|kettőzött mássalhangzó (sadda)', 'ة|-a / -at|tá marbúta (nőnemű végződés)', 'ى|-ā|alif makszúra (szóvégi á)', 'ء|\'|hamza (hangszünet)']], S: [] },
  { track: 'abc', t: 'Első szavak olvasása', ic: 'باب', L: [['باب|bāb|ajtó', 'بيت|bayt|ház', 'ولد|walad|fiú', 'بنت|bint|lány'], ['قلم|qalam|toll', 'كتاب|kitāb|könyv', 'ماء|mā\'|víz', 'شمس|shams|nap (égitest)']], S: [
    ['Ez egy ajtó.', 'هذا|hādhā باب|bāb'],
    ['Ez egy ház.', 'هذا|hādhā بيت|bayt'],
    ['Ez egy könyv.', 'هذا|hādhā كتاب|kitāb'],
    ['Ez egy lány.', 'هذه|hādhihi بنت|bint'],
    ['A toll új.', 'القلم|al-qalam جديد|jadīd'],
  ] },
  // ---------- ALAPOK ----------
  { track: 'a1', t: 'Köszönés', ic: 'سلام', L: [['مرحبا|marḥaban|szia, helló', 'السلام عليكم|as-salāmu ʿalaykum|béke veletek (köszönés)', 'وعليكم السلام|wa-ʿalaykum as-salām|és veletek a béke (válasz)', 'صباح الخير|ṣabāḥ al-khayr|jó reggelt'], ['مساء الخير|masā\' al-khayr|jó estét', 'كيف حالك|kayfa ḥālak|hogy vagy?', 'بخير|bi-khayr|jól (vagyok)', 'الحمد لله|al-ḥamdu lillāh|hála Istennek'], ['شكرا|shukran|köszönöm', 'عفوا|ʿafwan|szívesen; bocsánat', 'مع السلامة|maʿa s-salāma|viszontlátásra', 'أهلا وسهلا|ahlan wa-sahlan|Isten hozott!']], S: [
    ['Szia, hogy vagy?', 'مرحبا|marḥaban كيف_حالك|kayfa_ḥālak'],
    ['Jól vagyok, hála Istennek.', 'بخير|bi-khayr الحمد_لله|al-ḥamdu_lillāh'],
    ['Jó reggelt, hogy vagy?', 'صباح_الخير|ṣabāḥ_al-khayr كيف_حالك|kayfa_ḥālak'],
    ['Köszönöm szépen.', 'شكرا|shukran جزيلا|jazīlan'],
    ['Viszontlátásra, köszönöm!', 'مع_السلامة|maʿa_s-salāma شكرا|shukran'],
  ] },
  { track: 'a1', t: 'Bemutatkozás', ic: 'أنا', L: [['أنا|anā|én', 'أنت|anta|te (férfinak)', 'أنتِ|anti|te (nőnek)', 'اسمي|ismī|a nevem'], ['اسمك|ismak|a neved', 'من أين|min ayna|honnan?', 'المجر|al-majar|Magyarország', 'مجري|majarī|magyar (férfi)', 'تشرفنا|tasharrafnā|örvendek']], S: [
    ['Péter vagyok.', 'أنا|anā بيتر|bītar'],
    ['Mi a neved?', 'ما|mā اسمك|ismak'],
    ['A nevem Péter.', 'اسمي|ismī بيتر|bītar'],
    ['Honnan vagy?', 'من_أين|min_ayna أنت|anta'],
    ['Magyarországról jöttem.', 'أنا|anā من|min المجر|al-majar'],
    ['Magyar vagyok.', 'أنا|anā مجري|majarī'],
  ] },
  { track: 'a1', t: 'Számok és pénz', ic: '٣', L: [['واحد|wāḥid|egy (1)', 'اثنان|ithnān|kettő (2)', 'ثلاثة|thalātha|három (3)', 'أربعة|arbaʿa|négy (4)', 'خمسة|khamsa|öt (5)'], ['ستة|sitta|hat (6)', 'سبعة|sabʿa|hét (7)', 'ثمانية|thamāniya|nyolc (8)', 'تسعة|tisʿa|kilenc (9)', 'عشرة|ʿashara|tíz (10)'], ['كم|kam|hány? mennyi?', 'ريال|riyāl|riál (ománi pénz)', 'بيسة|bayza|baiza (a riál ezredrésze)', 'صفر|ṣifr|nulla']], S: [
    ['Mennyibe kerül ez?', 'بكم|bikam هذا|hādhā'],
    ['Három riál.', 'ثلاثة|thalātha ريالات|riyālāt'],
    ['Hány éves vagy?', 'كم|kam عمرك|ʿumrak'],
    ['Harminc éves vagyok.', 'عمري|ʿumrī ثلاثون|thalāthūn سنة|sana'],
    ['Öt perc.', 'خمس|khams دقائق|daqā\'iq'],
  ] },
  { track: 'a1', t: 'Család', ic: 'عائلة', L: [['أب|ab|apa', 'أم|umm|anya', 'ابن|ibn|fia (gyermek)', 'أخ|akh|fiútestvér', 'أخت|ukht|lánytestvér'], ['زوج|zawj|férj', 'زوجة|zawja|feleség', 'أطفال|aṭfāl|gyerekek', 'عائلة|ʿā\'ila|család', 'صديق|ṣadīq|barát'], ['عندي|ʿindī|nekem van', 'عندك|ʿindak|neked van', 'هو|huwa|ő (férfi)', 'هي|hiya|ő (nő)']], S: [
    ['Van egy fiam.', 'عندي|ʿindī ابن|ibn'],
    ['Ő a feleségem.', 'هذه|hādhihi زوجتي|zawjatī'],
    ['Hány gyereked van?', 'كم|kam طفل|ṭifl عندك|ʿindak'],
    ['Ő a barátom.', 'هو|huwa صديقي|ṣadīqī'],
    ['A családom Magyarországon van.', 'عائلتي|ʿā\'ilatī في|fī المجر|al-majar'],
  ] },
  { track: 'a1', t: 'Étel és ital', ic: 'شاي', L: [['ماء', 'شاي|shāy|tea', 'قهوة|qahwa|kávé', 'حليب|ḥalīb|tej', 'عصير|ʿaṣīr|gyümölcslé'], ['خبز|khubz|kenyér', 'أرز|aruzz|rizs', 'دجاج|dajāj|csirke', 'لحم|laḥm|hús', 'سمك|samak|hal'], ['أريد|urīd|szeretnék, akarok', 'آكل|ākul|eszem', 'أشرب|ashrab|iszom', 'لذيذ|ladhīdh|finom']], S: [
    ['Teát szeretnék.', 'أريد|urīd شاي|shāy'],
    ['Kávét iszom.', 'أشرب|ashrab قهوة|qahwa'],
    ['Ez nagyon finom.', 'هذا|hādhā لذيذ|ladhīdh جدا|jiddan'],
    ['Csirkét és rizst szeretnék.', 'أريد|urīd دجاج|dajāj و|wa أرز|aruzz'],
    ['Nem eszem húst.', 'لا|lā آكل|ākul اللحم|al-laḥm'],
  ] },
  { track: 'a1', t: 'Idő és napok', ic: 'ساعة', L: [['اليوم|al-yawm|ma', 'غدا|ghadan|holnap', 'أمس|ams|tegnap', 'الآن|al-ān|most'], ['ساعة|sāʿa|óra', 'دقيقة|daqīqa|perc', 'صباح|ṣabāḥ|reggel', 'مساء|masā\'|este'], ['الجمعة|al-jumʿa|péntek', 'السبت|as-sabt|szombat', 'الأحد|al-aḥad|vasárnap', 'أسبوع|usbūʿ|hét']], S: [
    ['Hány óra van?', 'كم|kam الساعة|as-sāʿa'],
    ['Három óra van.', 'الساعة|as-sāʿa الثالثة|ath-thālitha'],
    ['Holnap reggel.', 'غدا|ghadan صباحا|ṣabāḥan'],
    ['Most nem.', 'ليس|laysa الآن|al-ān'],
    ['Pénteken szünnap van.', 'الجمعة|al-jumʿa عطلة|ʿuṭla'],
  ] },
  { track: 'a1', t: 'Helyek', ic: 'عمان', L: [['أين|ayna|hol?', 'هنا|hunā|itt', 'هناك|hunāk|ott', 'في|fī|-ban/-ben', 'إلى|ilā|-ba/-be, felé'], ['فندق|funduq|szálloda', 'مطعم|maṭʿam|étterem', 'مستشفى|mustashfā|kórház', 'مطار|maṭār|repülőtér', 'سوق|sūq|piac'], ['عمان|ʿumān|Omán', 'مسقط|masqaṭ|Maszkat', 'شارع|shāriʿ|utca', 'مسجد|masjid|mecset']], S: [
    ['Hol van a szálloda?', 'أين|ayna الفندق|al-funduq'],
    ['Ománban dolgozom.', 'أعمل|aʿmal في|fī عمان|ʿumān'],
    ['A repülőtérre megyek.', 'أنا|anā ذاهب|dhāhib إلى|ilā المطار|al-maṭār'],
    ['A piac ott van.', 'السوق|as-sūq هناك|hunāk'],
    ['Maszkatban lakom.', 'أسكن|askun في|fī مسقط|masqaṭ'],
  ] },
  { track: 'a1', t: 'Kérdőszavak', ic: 'متى', L: [['ماذا|mādhā|mit? (igével)', 'من|man|ki?', 'متى|matā|mikor?', 'كيف|kayfa|hogyan?', 'لماذا|limādhā|miért?'], ['هل|hal|(eldöntendő kérdés)', 'نعم|naʿam|igen', 'لا|lā|nem', 'قليلا|qalīlan|egy kicsit']], S: [
    ['Mikor jössz?', 'متى|matā تأتي|ta\'tī'],
    ['Mit szeretnél?', 'ماذا|mādhā تريد|turīd'],
    ['Ki ez?', 'من|man هذا|hādhā'],
    ['Beszélsz angolul?', 'هل|hal تتكلم|tatakallam الإنجليزية|al-injilīziyya'],
    ['Igen, egy kicsit.', 'نعم|naʿam قليلا|qalīlan'],
  ] },
  { track: 'a1', t: 'Hasznos igék', ic: 'أفهم', L: [['أعمل|aʿmal|dolgozom', 'أسكن|askun|lakom', 'أذهب|adhhab|megyek', 'أفهم|afham|értem'], ['أتكلم|atakallam|beszélek', 'أعرف|aʿrif|tudom, ismerem', 'أحب|uḥibb|szeretem', 'أحتاج|aḥtāj|szükségem van']], S: [
    ['Nem értem.', 'لا|lā أفهم|afham'],
    ['Egy kicsit beszélek arabul.', 'أتكلم|atakallam العربية|al-ʿarabiyya قليلا|qalīlan'],
    ['Szeretem Ománt.', 'أحب|uḥibb عمان|ʿumān'],
    ['Nem tudom.', 'لا|lā أعرف|aʿrif'],
    ['Holnap megyek.', 'أذهب|adhhab غدا|ghadan'],
  ] },
  { track: 'a1', t: 'Melléknevek', ic: 'كبير', L: [['كبير|kabīr|nagy', 'صغير|ṣaghīr|kicsi', 'حار|ḥārr|meleg, forró; csípős', 'بارد|bārid|hideg', 'جديد|jadīd|új'], ['قديم|qadīm|régi', 'جيد|jayyid|jó', 'غالي|ghālī|drága', 'رخيص|rakhīṣ|olcsó', 'صعب|ṣaʿb|nehéz']], S: [
    ['Nagyon meleg van.', 'الجو|al-jaww حار|ḥārr جدا|jiddan'],
    ['Ez drága.', 'هذا|hādhā غالي|ghālī'],
    ['Az arab nehéz.', 'العربية|al-ʿarabiyya صعبة|ṣaʿba'],
    ['A szálloda új.', 'الفندق|al-funduq جديد|jadīd'],
    ['A víz hideg.', 'الماء|al-mā\' بارد|bārid'],
  ] },
  // ---------- HELYZETEK ----------
  { track: 'life', t: 'Taxiban', ic: 'تاكسي', L: [['تاكسي|tāksī|taxi', 'يمين|yamīn|jobbra', 'يسار|yasār|balra', 'على طول|ʿala ṭūl|egyenesen'], ['قف|qif|állj meg', 'الأجرة|al-ujra|a viteldíj', 'من فضلك|min faḍlak|kérem', 'لف|liff|fordulj (be)']], S: [
    ['A repülőtérre, kérem.', 'إلى|ilā المطار|al-maṭār من_فضلك|min_faḍlak'],
    ['Itt álljon meg.', 'قف|qif هنا|hunā'],
    ['Forduljon jobbra.', 'لف|liff يمين|yamīn'],
    ['Egyenesen, kérem.', 'على_طول|ʿala_ṭūl من_فضلك|min_faḍlak'],
    ['Mennyi a viteldíj?', 'كم|kam الأجرة|al-ujra'],
  ] },
  { track: 'life', t: 'Étteremben', ic: 'مطعم', L: [['قائمة|qā\'ima|étlap', 'الحساب|al-ḥisāb|a számla', 'بدون|bidūn|nélkül', 'سكر|sukkar|cukor'], ['ملح|milḥ|só', 'طاولة|ṭāwila|asztal', 'نباتي|nabātī|vegetáriánus', 'بالعافية|bil-ʿāfiya|egészségedre (étkezéskor)']], S: [
    ['Az étlapot, kérem.', 'القائمة|al-qā\'ima من_فضلك|min_faḍlak'],
    ['A számlát, kérem.', 'الحساب|al-ḥisāb من_فضلك|min_faḍlak'],
    ['Cukor nélkül.', 'بدون|bidūn سكر|sukkar'],
    ['Asztalt két főre.', 'طاولة|ṭāwila لشخصين|li-shakhṣayn'],
    ['Vegetáriánus vagyok.', 'أنا|anā نباتي|nabātī'],
  ] },
  { track: 'life', t: 'Boltban és alku', ic: 'سوق', L: [['بكم|bikam|mennyibe kerül?', 'خصم|khaṣm|kedvezmény', 'نقدا|naqdan|készpénzzel', 'بطاقة|biṭāqa|kártya'], ['كيس|kīs|zacskó', 'مقاس|maqās|méret', 'أكبر|akbar|nagyobb', 'ممكن|mumkin|lehet? lehetséges']], S: [
    ['Drága. Van kedvezmény?', 'غالي|ghālī في|fī خصم|khaṣm'],
    ['Fizethetek kártyával?', 'ممكن|mumkin بطاقة|biṭāqa'],
    ['Van nagyobb?', 'في|fī أكبر|akbar'],
    ['Készpénzzel fizetek.', 'أدفع|adfaʿ نقدا|naqdan'],
    ['Egy zacskót, kérem.', 'كيس|kīs من_فضلك|min_faḍlak'],
  ] },
  { track: 'life', t: 'Szállodában', ic: 'غرفة', L: [['غرفة|ghurfa|szoba', 'حجز|ḥajz|foglalás', 'مفتاح|miftāḥ|kulcs', 'مكيف|mukayyif|légkondi'], ['واي فاي|wāy fāy|wifi', 'كلمة السر|kalimat as-sirr|jelszó', 'فطور|fuṭūr|reggeli', 'مصعد|miṣʿad|lift']], S: [
    ['Van foglalásom.', 'عندي|ʿindī حجز|ḥajz'],
    ['Nem működik a légkondi.', 'المكيف|al-mukayyif لا|lā يعمل|yaʿmal'],
    ['Mi a wifi jelszava?', 'ما|mā كلمة_السر|kalimat_as-sirr'],
    ['Mikor van a reggeli?', 'متى|matā الفطور|al-fuṭūr'],
    ['Hol a lift?', 'أين|ayna المصعد|al-miṣʿad'],
  ] },
  { track: 'life', t: 'Orvosnál és bajban', ic: 'طبيب', L: [['طبيب|ṭabīb|orvos', 'مريض|marīḍ|beteg', 'ألم|alam|fájdalom', 'رأس|ra\'s|fej'], ['بطن|baṭn|has', 'دواء|dawā\'|gyógyszer', 'صيدلية|ṣaydaliyya|gyógyszertár', 'ساعدني|sāʿidnī|segíts!']], S: [
    ['Beteg vagyok.', 'أنا|anā مريض|marīḍ'],
    ['Fáj a fejem.', 'عندي|ʿindī ألم|alam في|fī الرأس|ar-ra\'s'],
    ['Hol a gyógyszertár?', 'أين|ayna الصيدلية|aṣ-ṣaydaliyya'],
    ['Orvosra van szükségem.', 'أحتاج|aḥtāj طبيب|ṭabīb'],
    ['Kérlek, segíts!', 'ساعدني|sāʿidnī من_فضلك|min_faḍlak'],
  ] },
  { track: 'life', t: 'Munkahelyen', ic: 'عمل', L: [['عمل|ʿamal|munka', 'مدير|mudīr|főnök, vezető', 'زميل|zamīl|kolléga', 'اجتماع|ijtimāʿ|értekezlet'], ['دوام|dawām|munkaidő', 'إجازة|ijāza|szabadság', 'آسف|āsif|bocsánat (férfi mondja)', 'تأخرت|ta\'akhkhart|elkéstem']], S: [
    ['Mikor kezdődik a munkaidő?', 'متى|matā يبدأ|yabda\' الدوام|ad-dawām'],
    ['A főnök értekezleten van.', 'المدير|al-mudīr في|fī اجتماع|ijtimāʿ'],
    ['Bocsánat, elkéstem.', 'آسف|āsif تأخرت|ta\'akhkhart'],
    ['Holnap szabadnapom van.', 'غدا|ghadan إجازة|ijāza'],
    ['Ő a kollégám.', 'هو|huwa زميلي|zamīlī'],
  ] },
  // ---------- MUNKA ÉS VILLAMOSSÁG ----------
  { track: 'el', t: 'Alapfogalmak', ic: 'كهرباء', L: [['كهرباء|kahrabā\'|elektromosság, áram', 'جهد|juhd|feszültség', 'تيار|tayyār|áramerősség', 'مقاومة|muqāwama|ellenállás'], ['قدرة|qudra|teljesítmény', 'فولت|fūlt|volt', 'أمبير|ambīr|amper', 'تأريض|ta\'rīḍ|földelés']], S: [
    ['Magas a feszültség.', 'الجهد|al-juhd عالي|ʿālī'],
    ['Nincs áram.', 'ما|mā في|fī كهرباء|kahrabā\''],
    ['Vigyázat, feszültség alatt van!', 'انتبه|intabih في|fī كهرباء|kahrabā\''],
    ['Mennyi az áram?', 'كم|kam التيار|at-tayyār'],
    ['Előbb a földelés!', 'التأريض|at-ta\'rīḍ أولا|awwalan'],
  ] },
  { track: 'el', t: 'Kábel és szerelés', ic: 'كابل', L: [['كابل|kābil|kábel', 'سلك|silk|vezeték', 'نحاس|nuḥās|réz', 'ألمنيوم|alminyūm|alumínium'], ['عزل|ʿazl|szigetelés', 'وصلة|waṣla|toldás (közdarab)', 'تركيب|tarkīb|szerelés', 'سليم|salīm|ép, rendben']], S: [
    ['Ma három toldást készítünk.', 'اليوم|al-yawm نعمل|naʿmal ثلاث|thalāth وصلات|waṣlāt'],
    ['Ez rézkábel.', 'هذا|hādhā كابل|kābil نحاس|nuḥās'],
    ['A szigetelés rendben van.', 'العزل|al-ʿazl سليم|salīm'],
    ['Hol a kábel?', 'أين|ayna الكابل|al-kābil'],
    ['A szerelés kész.', 'التركيب|at-tarkīb خلص|khalaṣ'],
  ] },
  { track: 'el', t: 'Berendezések és napelem', ic: 'شمس', L: [['محول|muḥawwil|transzformátor', 'قاطع|qāṭiʿ|megszakító', 'لوحة كهرباء|lawḥat kahrabā\'|elosztótábla', 'محطة|maḥaṭṭa|állomás, erőmű'], ['طاقة شمسية|ṭāqa shamsiyya|napenergia', 'ألواح شمسية|alwāḥ shamsiyya|napelempanelek', 'عاكس|ʿākis|inverter', 'عطل|ʿuṭl|hiba, üzemzavar']], S: [
    ['Az inverter hibás.', 'في|fī عطل|ʿuṭl في|fī العاكس|al-ʿākis'],
    ['Leoldott a megszakító.', 'القاطع|al-qāṭiʿ فصل|faṣal'],
    ['Hol a transzformátor?', 'أين|ayna المحول|al-muḥawwil'],
    ['Ez egy naperőmű.', 'هذه|hādhihi محطة|maḥaṭṭat طاقة_شمسية|ṭāqa_shamsiyya'],
    ['A panelek koszosak.', 'الألواح|al-alwāḥ وسخة|wasikha'],
  ] },
  { track: 'el', t: 'Biztonság és szerszámok', ic: 'خطر', L: [['خطر|khaṭar|veszély, veszélyes', 'سلامة|salāma|biztonság', 'انتبه|intabih|vigyázz!', 'خوذة|khūdha|védősisak'], ['قفازات|quffāzāt|kesztyű', 'أدوات|adawāt|szerszámok', 'مفك|mifakk|csavarhúzó', 'سلم|sullam|létra']], S: [
    ['Vigyázz, veszélyes!', 'انتبه|intabih خطر|khaṭar'],
    ['Vedd fel a sisakot!', 'البس|ilbas الخوذة|al-khūdha'],
    ['Hol vannak a szerszámok?', 'أين|ayna الأدوات|al-adawāt'],
    ['Add ide a csavarhúzót!', 'أعطني|aʿṭinī المفك|al-mifakk'],
    ['A biztonság az első.', 'السلامة|as-salāma أولا|awwalan'],
  ] },
  // ---------- ÖBÖL-MENTI BESZÉLT NYELV ----------
  { track: 'gulf', t: 'Hétköznapi fordulatok', ic: 'يلا', L: [['شلونك|shlōnak|hogy vagy? (öböl-menti)', 'زين|zēn|jó, rendben', 'يلا|yalla|gyerünk!', 'إن شاء الله|in shā\' allāh|ha Isten is úgy akarja'], ['ما شاء الله|mā shā\' allāh|nahát, de szép! (dicséret)', 'خلاص|khalāṣ|kész, elég', 'تمام|tamām|rendben, oké', 'ما في مشكلة|mā fī mushkila|nem probléma']], S: [
    ['Hogy vagy? Jól, hála Istennek.', 'شلونك|shlōnak زين|zēn الحمد_لله|al-ḥamdu_lillāh'],
    ['Gyerünk, menjünk!', 'يلا|yalla نروح|nrūḥ'],
    ['Holnap, ha Isten is úgy akarja.', 'باكر|bāchir إن_شاء_الله|in_shā\'_allāh'],
    ['Rendben, nem probléma.', 'تمام|tamām ما_في_مشكلة|mā_fī_mushkila'],
    ['Kész, elég!', 'خلاص|khalāṣ بس|bass'],
  ] },
  { track: 'gulf', t: 'Öböl-menti szavak', ic: 'وين', L: [['أبغى|abghā|akarok (öböl-menti)', 'وايد|wāyid|nagyon, sok', 'وين|wēn|hol? hová?', 'شو|shū|mi? (beszélt)'], ['باكر|bāchir|holnap (öböl-menti)', 'الحين|al-ḥīn|most (öböl-menti)', 'بس|bass|csak; elég', 'حبيبي|ḥabībī|drágám, haver (barátságos)']], S: [
    ['Kávét kérek.', 'أبغى|abghā قهوة|gahwa'],
    ['Hová mész?', 'وين|wēn رايح|rāyiḥ'],
    ['Nagyon meleg van.', 'الجو|al-jaww حار|ḥārr وايد|wāyid'],
    ['Most nem, holnap.', 'مو|mū الحين|al-ḥīn باكر|bāchir'],
    ['Mi ez, haver?', 'شو|shū هذا|hādha حبيبي|ḥabībī'],
  ] },
  { track: 'gulf', t: 'Udvariasság és jókívánságok', ic: 'تفضل', L: [['تفضل|tfaḍḍal|tessék, parancsolj', 'مشكور|mashkūr|köszönöm (beszélt)', 'العفو|al-ʿafu|szívesen', 'لو سمحت|law samaḥt|legyen szíves'], ['بالسلامة|bis-salāma|jó utat, minden jót', 'رمضان كريم|ramaḍān karīm|áldott ramadánt', 'عيد مبارك|ʿīd mubārak|boldog ünnepet', 'أخوي|akhūy|tesó, barátom (megszólítás)']], S: [
    ['Tessék, foglalj helyet.', 'تفضل|tfaḍḍal اجلس|ijlis'],
    ['Köszönöm, testvér.', 'مشكور|mashkūr أخوي|akhūy'],
    ['Legyen szíves, a számlát.', 'لو_سمحت|law_samaḥt الحساب|al-ḥisāb'],
    ['Bocsánat, nem értettem.', 'آسف|āsif ما|mā فهمت|fihimt'],
    ['Boldog ünnepet, barátom.', 'عيد_مبارك|ʿīd_mubārak يا|yā صديقي|ṣadīqī'],
  ] },
  // ---------- PÁRBESZÉDEK ----------
  { track: 'dlg', t: 'Első napok', ic: 'أهلا', L: [], S: [], D: [
    { t: 'Ismerkedés', ctx: 'Egy ománi kollégával ismerkedsz meg.', lines: [
      'A|السلام عليكم!|as-salāmu ʿalaykum!|Béke veletek!',
      'B|وعليكم السلام!|wa-ʿalaykum as-salām!|És veletek a béke!|مع السلامة!~maʿa s-salāma!|أنا مريض.~anā marīḍ.',
      'A|كيف حالك؟|kayfa ḥālak?|Hogy vagy?',
      'B|بخير، الحمد لله. وأنت؟|bi-khayr, al-ḥamdu lillāh. wa-anta?|Jól, hála Istennek. És te?|أنا من المجر.~anā min al-majar.|الحساب من فضلك.~al-ḥisāb min faḍlak.',
      'A|الحمد لله. ما اسمك؟|al-ḥamdu lillāh. mā ismak?|Hála Istennek. Mi a neved?',
      'B|اسمي بيتر.|ismī bītar.|Péter vagyok.|أنا نباتي.~anā nabātī.|كم الساعة؟~kam as-sāʿa?',
      'A|من أين أنت؟|min ayna anta?|Honnan jöttél?',
      'B|أنا من المجر.|anā min al-majar.|Magyarországról.|غدا صباحا.~ghadan ṣabāḥan.|أنا في الفندق.~anā fī al-funduq.',
      'A|أهلا وسهلا في عمان!|ahlan wa-sahlan fī ʿumān!|Isten hozott Ománban!',
    ] },
    { t: 'Az első munkanap', ctx: 'A munkaterületen beszélsz az ománi művezetővel.', lines: [
      'A|صباح الخير! جاهز؟|ṣabāḥ al-khayr! jāhiz?|Jó reggelt! Készen állsz?',
      'B|صباح النور! نعم، جاهز.|ṣabāḥ an-nūr! naʿam, jāhiz.|Jó reggelt! Igen, készen állok.|مساء الخير! أنا مريض.~masā\' al-khayr! anā marīḍ.|لا، شكرا.~lā, shukran.',
      'A|اليوم نعمل في المحطة.|al-yawm naʿmal fī al-maḥaṭṭa.|Ma az erőműben dolgozunk.',
      'B|هل الكهرباء مفصولة؟|hal al-kahrabā\' mafṣūla?|Le van kapcsolva az áram?|هل القهوة لذيذة؟~hal al-qahwa ladhīdha?|أين المطعم؟~ayna al-maṭʿam?',
      'A|نعم، مفصولة. البس الخوذة.|naʿam, mafṣūla. ilbas al-khūdha.|Igen, le van kapcsolva. Vedd fel a sisakot.',
      'B|تمام. أين الأدوات؟|tamām. ayna al-adawāt?|Rendben. Hol vannak a szerszámok?|تمام. أين السوق؟~tamām. ayna as-sūq?|لا أعرف اسمك.~lā aʿrif ismak.',
      'A|في السيارة.|fī as-sayyāra.|Az autóban.',
    ] },
  ] },
  { track: 'dlg', t: 'Étel és utazás', ic: 'مطعم', L: [], S: [], D: [
    { t: 'Rendelés', ctx: 'Beültél egy étterembe Maszkatban.', lines: [
      'A|أهلا وسهلا! تفضل.|ahlan wa-sahlan! tfaḍḍal.|Isten hozott! Parancsolj.',
      'B|القائمة من فضلك.|al-qā\'ima min faḍlak.|Az étlapot, kérem.|أنا من المجر.~anā min al-majar.|الحساب من فضلك.~al-ḥisāb min faḍlak.',
      'A|تفضل. ماذا تريد؟|tfaḍḍal. mādhā turīd?|Tessék. Mit kérsz?',
      'B|أريد دجاج وأرز.|urīd dajāj wa-aruzz.|Csirkét és rizst kérek.|أريد غرفة.~urīd ghurfa.|أريد طبيب.~urīd ṭabīb.',
      'A|وتشرب؟|wa-tashrab?|És mit iszol?',
      'B|شاي بدون سكر.|shāy bidūn sukkar.|Teát cukor nélkül.|كابل نحاس.~kābil nuḥās.|ثلاثة ريالات.~thalātha riyālāt.',
      'A|حاضر.|ḥāḍir.|Máris.',
    ] },
    { t: 'Fizetés', ctx: 'Végeztél az evéssel, fizetni szeretnél.', lines: [
      'B|الحساب لو سمحت.|al-ḥisāb law samaḥt.|A számlát, legyen szíves.|القائمة لو سمحت.~al-qā\'ima law samaḥt.|الجو حار وايد.~al-jaww ḥārr wāyid.',
      'A|خمسة ريالات.|khamsa riyālāt.|Öt riál.',
      'B|ممكن بطاقة؟|mumkin biṭāqa?|Lehet kártyával?|ممكن غرفة؟~mumkin ghurfa?|كم عمرك؟~kam ʿumrak?',
      'A|أكيد.|akīd.|Persze.',
      'B|شكرا، الأكل لذيذ جدا.|shukran, al-akl ladhīdh jiddan.|Köszönöm, nagyon finom volt.|شكرا، أنا مريض.~shukran, anā marīḍ.|آسف، تأخرت.~āsif, ta\'akhkhart.',
      'A|بالعافية!|bil-ʿāfiya!|Egészségedre!',
    ] },
    { t: 'Taxiban', ctx: 'Taxival mész a repülőtérre, és alkudni fogsz.', lines: [
      'A|وين تبغى؟|wēn tabghā?|Hová szeretnél menni?',
      'B|إلى المطار من فضلك.|ilā al-maṭār min faḍlak.|A repülőtérre, kérem.|إلى المطعم بدون سكر.~ilā al-maṭʿam bidūn sukkar.|أنا جاهز.~anā jāhiz.',
      'A|زين.|zēn.|Rendben.',
      'B|كم الأجرة؟|kam al-ujra?|Mennyi lesz a viteldíj?|كم الساعة؟~kam as-sāʿa?|أين الأدوات؟~ayna al-adawāt?',
      'A|عشرة ريالات.|ʿashara riyālāt.|Tíz riál.',
      'B|غالي وايد! ثمانية؟|ghālī wāyid! thamāniya?|Ez nagyon drága! Nyolc?|رخيص وايد!~rakhīṣ wāyid!|ما شاء الله!~mā shā\' allāh!',
      'A|خلاص، تسعة. يلا!|khalāṣ, tisʿa. yalla!|Jó, legyen kilenc. Gyerünk!',
    ] },
    { t: 'Hőség a munkaterületen', ctx: 'Délben nagy a hőség, a művezető szól hozzád.', lines: [
      'A|الجو حار وايد اليوم.|al-jaww ḥārr wāyid al-yawm.|Nagyon meleg van ma.',
      'B|نعم، أحتاج ماء.|naʿam, aḥtāj mā\'.|Igen, vízre van szükségem.|نعم، القاطع فصل.~naʿam, al-qāṭiʿ faṣal.|لا، أنا من مسقط.~lā, anā min masqaṭ.',
      'A|خذ استراحة.|khudh istirāḥa.|Tarts szünetet.',
      'B|شكرا. متى نرجع للعمل؟|shukran. matā narjaʿ lil-ʿamal?|Köszönöm. Mikor megyünk vissza dolgozni?|شكرا. أين الصيدلية؟~shukran. ayna aṣ-ṣaydaliyya?|شكرا. أنا نباتي.~shukran. anā nabātī.',
      'A|بعد نصف ساعة، إن شاء الله.|baʿd niṣf sāʿa, in shā\' allāh.|Fél óra múlva, ha Isten is úgy akarja.',
    ] },
  ] },
];
const AR_GRAM = {
  'Betűk: ا ب ت ث': [
    ['Jobbról balra', 'Az arabot jobbról balra írják és olvassák. A betűk egy szón belül összekapcsolódnak, ezért egy betűnek négy alakja lehet: önálló, szó eleji, szó közepi és szó végi.\nPéldául a ب: ب – بـ – ـبـ – ـب.'],
    ['Pöttyök', 'Sok betű csak a pöttyeiben különbözik: ب (1 pötty alul), ت (2 fent), ث (3 fent). Figyeld a pöttyöket!'],
  ],
  'Betűk: ج ح خ د': [
    ['Egy alak, három betű', 'ج ح خ ugyanaz a forma: ج pötty belül (dzs), ح pötty nélkül (erős h), خ pötty fent (kh, mint a német „ach”).'],
    ['Nem kapcsolódó betűk', 'A د (és a ذ ر ز و ا) a következő betűhöz nem kapcsolódik, utánuk új „darab” kezdődik a szóban.'],
  ],
  'Betűk: ذ ر ز س': [
    ['Párok', 'د / ذ és ر / ز csak egy pöttyben különbözik. A س három kis „fogból” áll: sz.'],
  ],
  'Betűk: ش ص ض ط': [
    ['„Vastag” (emfatikus) hangok', 'A ص ض ط ظ hangokat hátrébb, mélyebben ejtik, és a mellettük álló magánhangzót is „sötétebbé” teszik. Átírásban pötty jelöli őket: ṣ ḍ ṭ ẓ.'],
  ],
  'Betűk: ظ ع غ ف': [
    ['ع – a legnehezebb hang', 'Torokszorításos hang, a magyarban nincs megfelelője. Átírásban ʿ jelöli: عربي ʿarabī (arab). Kezdetben ejtsd egy rövid szünetként.'],
  ],
  'Betűk: ق ك ل م': [
    ['ق vagy ك?', 'ك = sima k. ق = mély k, a torok hátsó részéből. Az öböl-menti beszédben a ق gyakran g-nek hangzik: قهوة qahwa → gahwa.'],
    ['Az ال névelő', 'ال (al-) = a, az: كتاب kitāb (egy könyv) → الكتاب al-kitāb (a könyv).'],
  ],
  'Betűk: ن ه و ي': [
    ['و és ي – kettős szerep', 'و lehet w vagy hosszú ū, ي lehet j vagy hosszú ī. A ه szó végén gyakran a ة-hez hasonlóan ejtődik.'],
  ],
  'Magánhangzójelek': [
    ['A rövid magánhangzókat nem írják', 'A hétköznapi szövegekben csak a mássalhangzók és a hosszú magánhangzók látszanak. A rövid a, i, u jelek (ـَ ـِ ـُ) csak tankönyvben, Koránban, gyerekkönyvben vannak. Ezért kell tudni a szót ahhoz, hogy pontosan kiolvasd.'],
    ['ة – tá marbúta', 'Nőnemű végződés, -a-nak ejtik: زوجة zawja (feleség). Birtokos szerkezetben -at: زوجتي zawjatī (a feleségem).'],
  ],
  'Első szavak olvasása': [
    ['هذا / هذه', 'هذا hādhā = ez (hímnem), هذه hādhihi = ez (nőnem). A „van” igét nem mondják ki: هذا كتاب = Ez (egy) könyv.'],
  ],
  'Köszönés': [
    ['Köszönés és válasz párban', 'Az arab köszönésekre állandó válasz jár:\nالسلام عليكم → وعليكم السلام\nصباح الخير → صباح النور (fényes reggelt)\nمساء الخير → مساء النور'],
    ['A beszélt nyelv Ománban', 'Ezek a standard (irodalmi) arab formák, mindenhol megértik. Ománban az öböl-menti változatot beszélik: a „hogy vagy?” ott inkább شلونك shlōnak – ezt az Öböl-arab témában tanulod.'],
  ],
  'Bemutatkozás': [
    ['Nincs „vagyok”', 'Jelen időben a „van” igét nem mondják ki: أنا مجري anā majarī = Én magyar (vagyok).'],
    ['Birtokos végződés -ī / -ak', 'اسم ism (név) → اسمي ismī (a nevem), اسمك ismak (a neved, férfinak), اسمكِ ismik (nőnek).'],
  ],
  'Számok és pénz': [
    ['Kétféle számjegy', 'Ománban a nyugati (1, 2, 3) mellett a keleti-arab számjegyeket is használják: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. Árakon, rendszámokon mindkettő előfordul.'],
    ['Pénz', 'Az ománi riál (ريال) 1000 baizára (بيسة) oszlik. A riál nagy értékű pénz: 1 riál kb. 2,6 USD.'],
  ],
  'Család': [
    ['عند – birtoklás', 'Nincs „birtokolni” ige: عندي ʿindī = nálam van → nekem van. عندي ابن = Van egy fiam.'],
  ],
  'Étel és ital': [
    ['أريد – szeretnék', 'Udvarias rendelés: أريد شاي urīd shāy (teát szeretnék). Öböl-menti beszédben: أبغى abghā.'],
    ['Ománi kávé', 'A vendégnek kávét (قهوة) és datolyát kínálnak. A csészét jobb kézzel fogadd el, és ha nem kérsz többet, rázd meg finoman a csészét.'],
  ],
  'Idő és napok': [
    ['A hétvége péntek–szombat', 'Ománban a munkahét vasárnaptól csütörtökig tart, a péntek (الجمعة) a fő pihenőnap, a pénteki ima napja.'],
  ],
  'Helyek': [
    ['عُمان vagy عَمّان?', 'Írásban ugyanaz: عمان. Az egyik Omán (ʿUmān), a másik Jordánia fővárosa (ʿAmmān). A szövegkörnyezetből derül ki.'],
    ['في és إلى', 'في fī = -ban/-ben (hol?), إلى ilā = -ba/-be (hová?): أنا في الفندق – a szállodában vagyok; أذهب إلى الفندق – a szállodába megyek.'],
  ],
  'Kérdőszavak': [
    ['هل – eldöntendő kérdés', 'A mondat elejére kerül: هل تتكلم الإنجليزية؟ – Beszélsz angolul? Beszélt nyelvben gyakran elmarad, csak a hanglejtés jelzi.'],
    ['ما vagy ماذا?', 'ما mā – ige nélküli kérdés: ما اسمك؟ ماذا mādhā – igével: ماذا تريد؟'],
  ],
  'Hasznos igék': [
    ['Én-alak: أ-', 'Az „én” alakú igék jelen időben أ-val kezdődnek: أعمل aʿmal (dolgozom), أفهم afham (értem), أعرف aʿrif (tudom).\nTagadás: لا elé: لا أفهم – nem értem.'],
  ],
  'Melléknevek': [
    ['A melléknév a főnév UTÁN áll', 'بيت كبير bayt kabīr = nagy ház. Nőnemű főnév után a melléknév is nőnemű (-a): العربية صعبة – az arab (nyelv) nehéz.'],
  ],
  'Taxiban': [
    ['Taxi Ománban', 'Ománban gyakran indulás előtt egyezkednek az árban: كم الأجرة؟ – Mennyi lesz? Egyre több helyen van applikáció is.'],
  ],
  'Étteremben': [
    ['Étkezési szokások', 'Jobb kézzel egyél és adj át dolgokat. Étkezés után: بالعافية (egészségedre) – a válasz rá: الله يعافيك (Allah yʿāfīk).'],
  ],
  'Boltban és alku': [
    ['في – „van”', 'A beszélt nyelvben في fī = van, akad: في خصم؟ – Van kedvezmény? ما في – nincs.'],
    ['Alku', 'A szúkban (piac) szokás alkudni, az áruházakban nem.'],
  ],
  'Szállodában': [
    ['لا يعمل – nem működik', 'Bármire használható: المكيف لا يعمل – nem megy a légkondi. Ománban a légkondi létfontosságú!'],
  ],
  'Orvosnál és bajban': [
    ['Segélyhívó', 'Ománban a rendőrség, mentő és tűzoltóság egységes száma: 9999.'],
  ],
  'Munkahelyen': [
    ['Nemek a nyelvben', 'آسف āsif (férfi mondja) – آسفة āsifa (nő mondja). Az arabban az igék és melléknevek is igazodnak a nemhez.'],
  ],
  'Alapfogalmak': [
    ['Angol szakszavak', 'Ománban a munkaterületen sokszor angolul mondják a szakszavakat (cable, breaker, inverter). Az arab szavakat a feliratokon, papírokon és a helyi kollégáktól hallod.'],
    ['ما في كهرباء', 'Beszélt nyelvben: nincs áram. Irodalmi: لا توجد كهرباء.'],
  ],
  'Kábel és szerelés': [
    ['خلص – kész', 'Öböl-menti beszélt forma: التركيب خلص – kész a szerelés. Hasonló: خلاص – kész, elég.'],
  ],
  'Berendezések és napelem': [
    ['Birtokos szerkezet (idáfa)', 'Két főnév egymás után: محطة طاقة شمسية – napenergia-erőmű. Az első főnév nem kap névelőt.'],
  ],
  'Biztonság és szerszámok': [
    ['Felszólítás', 'انتبه! – Vigyázz! البس الخوذة – Vedd fel a sisakot! أعطني – Add ide! Ezek férfinak szóló alakok.'],
  ],
  'Hétköznapi fordulatok': [
    ['إن شاء الله', 'Minden jövőbeli tervhez hozzáteszik: „ha Isten is úgy akarja”. Jelenthet igent, talánt és udvarias nemet is – a hanglejtésből és a helyzetből derül ki.'],
    ['ما شاء الله', 'Dicséretkor mondják (gyerekre, új autóra, szép munkára), hogy ne legyen „szemmel verés”.'],
  ],
  'Öböl-menti szavak': [
    ['Irodalmi vs. beszélt', 'أريد → أبغى (akarok), أين → وين (hol), الآن → الحين (most), غدا → باكر (holnap), جدا → وايد (nagyon). A ق gyakran g: قهوة → gahwa.'],
  ],
  'Udvariasság és jókívánságok': [
    ['تفضل', 'Mindenre jó: tessék, gyere be, foglalj helyet, parancsolj. Nőnek: تفضلي tfaḍḍalī.'],
    ['Ramadán', 'Ramadán idején nappal nyilvánosan ne egyél, ne igyál és ne dohányozz. Köszöntés: رمضان كريم – válasz: الله أكرم (Allāhu akram).'],
  ],
};
const AR_TRACKS = {
  abc: { n: 'Ábécé', d: 'Az arab írás betűről betűre, jobbról balra – és az első szavak.' },
  a1: { n: 'Alapok', d: 'Köszönés, bemutatkozás, számok, család, étel, idő, helyek, kérdések – standard arabul.' },
  life: { n: 'Helyzetek', d: 'Kész mondatok Ománra: taxi, étterem, alku, szálloda, orvos, munkahely.' },
  el: { n: 'Munka', d: 'Villamos alapfogalmak, kábelszerelés, berendezések, napelem, biztonság.' },
  gulf: { n: 'Öböl-arab', d: 'Ahogy Ománban az utcán és a munkán beszélnek: yalla, inshallah, abghā, wāyid.' },
  dlg: { n: 'Párbeszéd', d: 'Valós beszélgetések: hallgasd meg, aztán te válaszolsz. Bármelyiket elkezdheted.' },
};

const UNITS = ZH ? ZH_UNITS : AR_UNITS;
