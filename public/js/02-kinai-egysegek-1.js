// ================= TANANYAG (egységek) =================
// Mondat formátum: "írásjegy|pinyin" csempék szóközzel; többszótagú pinyinben _ választ el.
const ZH_UNITS_A = [
  { t: 'Üdvözlés', ic: '你好', col: '#e0412f', L: [['你好', '你', '我', '好'], ['很', '吗', '谢谢', '再见']], S: [
    ['Jól vagyok.', '我|wǒ 很|hěn 好|hǎo'],
    ['Hogy vagy?', '你|nǐ 好|hǎo 吗|ma'],
    ['Köszönöm neked.', '谢谢|xiè_xie 你|nǐ'],
    ['Jól vagyok, köszönöm.', '我|wǒ 很|hěn 好|hǎo 谢谢|xiè_xie'],
  ] },
  { t: 'Bemutatkozás', ic: '名字', col: '#de8424', L: [['是', '不', '老师', '学生'], ['他', '她', '叫', '什么', '名字']], S: [
    ['Diák vagyok.', '我|wǒ 是|shì 学生|xué_sheng'],
    ['Ő tanár.', '他|tā 是|shì 老师|lǎo_shī'],
    ['Ő (nő) nem tanár.', '她|tā 不|bú 是|shì 老师|lǎo_shī'],
    ['Hogy hívnak?', '你|nǐ 叫|jiào 什么|shén_me 名字|míng_zi'],
    ['Te tanár vagy?', '你|nǐ 是|shì 老师|lǎo_shī 吗|ma'],
  ] },
  { t: 'Számok', ic: '一二三', col: '#2e9a5c', L: [['一', '二', '三', '四', '五'], ['六', '七', '八', '九', '十'], ['几', '岁', '个']], S: [
    ['Hány éves vagy?', '你|nǐ 几|jǐ 岁|suì'],
    ['Húsz éves vagyok.', '我|wǒ 二十|èr_shí 岁|suì'],
    ['Ő tíz éves.', '他|tā 十|shí 岁|suì'],
    ['Három diák.', '三|sān 个|gè 学生|xué_sheng'],
  ] },
  { t: 'Család', ic: '家', col: '#2f6fd0', L: [['爸爸', '妈妈', '儿子', '女儿', '朋友'], ['有', '家', '人', '这']], S: [
    ['Ez az anyukám.', '这|zhè 是|shì 我|wǒ 妈妈|mā_ma'],
    ['Van egy lányom.', '我|wǒ 有|yǒu 一|yí 个|gè 女儿|nǚ_ér'],
    ['Hárman vagyunk a családban.', '我|wǒ 家|jiā 有|yǒu 三|sān 个|gè 人|rén'],
    ['Ő a barátom.', '他|tā 是|shì 我|wǒ 朋友|péng_you'],
    ['Van fiad?', '你|nǐ 有|yǒu 儿子|ér_zi 吗|ma'],
  ] },
  { t: 'Étel és ital', ic: '茶', col: '#8e4ec6', L: [['吃', '喝', '水', '茶'], ['米饭', '苹果', '想', '喜欢']], S: [
    ['Teát szeretnék inni.', '我|wǒ 想|xiǎng 喝|hē 茶|chá'],
    ['Szeretek almát enni.', '我|wǒ 喜欢|xǐ_huan 吃|chī 苹果|píng_guǒ'],
    ['Iszol vizet?', '你|nǐ 喝|hē 水|shuǐ 吗|ma'],
    ['Ő nem eszik rizst.', '他|tā 不|bù 吃|chī 米饭|mǐ_fàn'],
    ['Rizst szeretnék enni.', '我|wǒ 想|xiǎng 吃|chī 米饭|mǐ_fàn'],
  ] },
  { t: 'Idő', ic: '今天', col: '#c2417a', L: [['今天', '明天', '昨天', '现在'], ['点', '星期', '上午', '下午']], S: [
    ['Hány óra van most?', '现在|xiàn_zài 几|jǐ 点|diǎn'],
    ['Most három óra van.', '现在|xiàn_zài 三|sān 点|diǎn'],
    ['Ma hétfő van.', '今天|jīn_tiān 星期|xīng_qī 一|yī'],
    ['Tegnap péntek volt.', '昨天|zuó_tiān 是|shì 星期|xīng_qī 五|wǔ'],
  ] },
  { t: 'Helyek', ic: '北京', col: '#0f8f8a', L: [['去', '在', '哪儿', '学校'], ['医院', '商店', '中国', '北京', '住']], S: [
    ['Hová mész?', '你|nǐ 去|qù 哪儿|nǎr'],
    ['Otthon vagyok.', '我|wǒ 在|zài 家|jiā'],
    ['Pekingben lakom.', '我|wǒ 住|zhù 在|zài 北京|Běi_jīng'],
    ['Ő kórházba megy.', '他|tā 去|qù 医院|yī_yuàn'],
    ['Holnap iskolába megyek.', '明天|míng_tiān 我|wǒ 去|qù 学校|xué_xiào'],
    ['Anya a boltban van.', '妈妈|mā_ma 在|zài 商店|shāng_diàn'],
  ] },
  { t: 'Kérdések', ic: '谁', col: '#6b5a4a', L: [['那', '谁', '呢', '哪'], ['天气', '怎么样', '热', '冷']], S: [
    ['Az ki?', '那|nà 是|shì 谁|shéi'],
    ['Ez mi?', '这|zhè 是|shì 什么|shén_me'],
    ['Jól vagyok, és te?', '我|wǒ 很|hěn 好|hǎo 你|nǐ 呢|ne'],
    ['Milyen ma az idő?', '今天|jīn_tiān 天气|tiān_qì 怎么样|zěn_me_yàng'],
    ['Ma hideg van.', '今天|jīn_tiān 很|hěn 冷|lěng'],
  ] },
  // ---------- HSK 1 – folytatás ----------
  { t: 'Közlekedés', ic: '车', L: [['坐', '开', '飞机', '出租车'], ['火车站', '来', '回', '车|chē|autó, jármű']], S: [
    ['Taxival megyek.', '我|wǒ 坐|zuò 出租车|chū_zū_chē 去|qù'],
    ['Ő repülővel jön.', '他|tā 坐|zuò 飞机|fēi_jī 来|lái'],
    ['Mikor jössz vissza?', '你|nǐ 什么|shén_me 时候|shí_hou 回|huí 来|lái'],
    ['Apa autót vezet.', '爸爸|bà_ba 开|kāi 车|chē'],
    ['A vasútállomásra megyek.', '我|wǒ 去|qù 火车站|huǒ_chē_zhàn'],
  ] },
  { t: 'Vásárlás', ic: '钱', L: [['买', '钱', '多少', '块|kuài|jüan (beszélt nyelvben)'], ['衣服', '杯子', '些|xiē|néhány', '东西|dōng xi|dolog, holmi']], S: [
    ['Mennyibe kerül ez?', '这|zhè 个|ge 多少|duō_shao 钱|qián'],
    ['Tíz jüan.', '十|shí 块|kuài 钱|qián'],
    ['Ruhát szeretnék venni.', '我|wǒ 想|xiǎng 买|mǎi 衣服|yī_fu'],
    ['Mit veszel?', '你|nǐ 买|mǎi 什么|shén_me'],
    ['Vettem néhány dolgot.', '我|wǒ 买|mǎi 了|le 一|yì 些|xiē 东西|dōng_xi'],
  ] },
  { t: 'Tevékenységek', ic: '做', L: [['看', '听', '说', '写', '会'], ['学习', '工作', '睡觉', '打电话', '做']], S: [
    ['Kínaiul tanulok.', '我|wǒ 学习|xué_xí 汉语|Hàn_yǔ'],
    ['Mit csinálsz?', '你|nǐ 做|zuò 什么|shén_me'],
    ['Apa éppen telefonál.', '爸爸|bà_ba 在|zài 打电话|dǎ_diàn_huà'],
    ['Ő könyvet olvas.', '他|tā 在|zài 看|kàn 书|shū'],
    ['Tudsz kínai írásjegyeket írni?', '你|nǐ 会|huì 写|xiě 汉字|Hàn_zì 吗|ma'],
  ] },
  { t: 'Otthon', ic: '书', L: [['书', '电脑', '电视', '电影'], ['桌子|zhuō zi|asztal', '椅子|yǐ zi|szék', '上', '下', '里']], S: [
    ['A könyv az asztalon van.', '书|shū 在|zài 桌子|zhuō_zi 上|shàng'],
    ['Filmet nézünk.', '我们|wǒ_men 看|kàn 电影|diàn_yǐng'],
    ['A macska a szék alatt van.', '猫|māo 在|zài 椅子|yǐ_zi 下|xià'],
    ['Mi van a táskában?', '包|bāo 里|lǐ 有|yǒu 什么|shén_me'],
    ['Van számítógéped?', '你|nǐ 有|yǒu 电脑|diàn_nǎo 吗|ma'],
  ] },
  { t: 'Emberek és tulajdonságok', ic: '人', L: [['医生', '同学', '先生', '小姐', '认识'], ['大', '小', '多', '少', '漂亮', '高兴']], S: [
    ['Örülök, hogy megismertelek.', '认识|rèn_shi 你|nǐ 很|hěn 高兴|gāo_xìng'],
    ['Ő (nő) orvos.', '她|tā 是|shì 医生|yī_shēng'],
    ['Ez a ruha nagyon szép.', '这|zhè 件|jiàn 衣服|yī_fu 很|hěn 漂亮|piào_liang'],
    ['Sok ember van.', '人|rén 很|hěn 多|duō'],
    ['Ismered őt?', '你|nǐ 认识|rèn_shi 他|tā 吗|ma'],
  ] },
];
