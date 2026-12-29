// ================= NYELV =================
const LANG_KEY = 'tanulo-nyelv';
const LANG_SAVED = (() => { try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; } })() || (/^#?(zh|ar)$/.test(location.hash) ? location.hash.replace('#', '') : null);
const LANGC = LANG_SAVED === 'ar' ? 'ar' : 'zh';
const ZH = LANGC === 'zh';
const LCFG = ZH
  ? { name: 'Kínai', glyph: '中', speech: 'zh-CN', vre: /^(zh|cmn)/i, key: 'kinai-tanulo-v2', roman: 'Pinyin', script: 'Írásjegy(ek)', sample: '你好，欢迎学习汉语', adj: 'kínai' }
  : { name: 'Arab', glyph: 'ع', speech: 'ar-SA', vre: /^ar/i, key: 'arab-tanulo-v1', roman: 'Átírás', script: 'Arab írás', sample: 'مرحبا، أهلا وسهلا', adj: 'arab' };
document.body.classList.add(ZH ? 'lang-zh' : 'lang-ar');
const SPK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
// ================= SZÓKINCS =================
const ZH_RAW = `
#Alapok
你好|nǐ hǎo|szia, jó napot
谢谢|xiè xie|köszönöm
不客气|bú kè qi|szívesen
再见|zài jiàn|viszontlátásra
对不起|duì bu qǐ|bocsánat
没关系|méi guān xi|semmi baj
是|shì|lenni (van), igen
不|bù|nem
很|hěn|nagyon
好|hǎo|jó
名字|míng zi|név
#Névmások
我|wǒ|én
你|nǐ|te
他|tā|ő (férfi)
她|tā|ő (nő)
我们|wǒ men|mi
你们|nǐ men|ti
他们|tā men|ők
这|zhè|ez
那|nà|az
#Számok
一|yī|egy
二|èr|kettő
三|sān|három
四|sì|négy
五|wǔ|öt
六|liù|hat
七|qī|hét
八|bā|nyolc
九|jiǔ|kilenc
十|shí|tíz
零|líng|nulla
几|jǐ|hány?
多少|duō shao|mennyi?
个|gè|darab (mérőszó)
岁|suì|éves
#Emberek
爸爸|bà ba|apa
妈妈|mā ma|anya
儿子|ér zi|fiú (gyermek)
女儿|nǚ ér|lány (gyermek)
朋友|péng you|barát
老师|lǎo shī|tanár
学生|xué sheng|diák
医生|yī shēng|orvos
人|rén|ember
先生|xiān sheng|úr
小姐|xiǎo jiě|kisasszony
同学|tóng xué|osztálytárs
#Idő
今天|jīn tiān|ma
明天|míng tiān|holnap
昨天|zuó tiān|tegnap
现在|xiàn zài|most
年|nián|év
月|yuè|hónap
号|hào|nap (dátum)
星期|xīng qī|hét
点|diǎn|óra (időpont)
分钟|fēn zhōng|perc
上午|shàng wǔ|délelőtt
中午|zhōng wǔ|dél
下午|xià wǔ|délután
时候|shí hou|idő, amikor
#Étel
吃|chī|enni
喝|hē|inni
水|shuǐ|víz
茶|chá|tea
米饭|mǐ fàn|főtt rizs
菜|cài|étel, zöldség
水果|shuǐ guǒ|gyümölcs
苹果|píng guǒ|alma
杯子|bēi zi|pohár, csésze
饭店|fàn diàn|étterem
#Igék
去|qù|menni
来|lái|jönni
回|huí|visszamenni
看|kàn|nézni, olvasni
看见|kàn jiàn|meglátni
听|tīng|hallgatni
说|shuō|mondani, beszélni
读|dú|olvasni (hangosan)
写|xiě|írni
学习|xué xí|tanulni
工作|gōng zuò|dolgozni, munka
买|mǎi|venni, vásárolni
喜欢|xǐ huan|kedvelni, szeretni
爱|ài|szeretni
想|xiǎng|akarni, gondolni
会|huì|tudni (megtanult képesség)
能|néng|képes, lehet
叫|jiào|hívják (valahogy)
住|zhù|lakni
做|zuò|csinálni
坐|zuò|ülni
有|yǒu|van neki
在|zài|valahol van; -ban/-ben
认识|rèn shi|ismerni (valakit)
睡觉|shuì jiào|aludni
打电话|dǎ diàn huà|telefonálni
开|kāi|nyitni; vezetni
#Melléknevek
大|dà|nagy
小|xiǎo|kicsi
多|duō|sok
少|shǎo|kevés
热|rè|meleg, forró
冷|lěng|hideg
漂亮|piào liang|szép
高兴|gāo xìng|boldog, örül
#Helyek
中国|Zhōng guó|Kína
北京|Běi jīng|Peking
家|jiā|otthon, család
学校|xué xiào|iskola
医院|yī yuàn|kórház
商店|shāng diàn|bolt
火车站|huǒ chē zhàn|vasútállomás
上|shàng|fent, rajta
下|xià|lent, alatt
前面|qián miàn|elöl, előtt
后面|hòu miàn|hátul, mögött
里|lǐ|benne, belül
#Tárgyak
书|shū|könyv
电脑|diàn nǎo|számítógép
电视|diàn shì|televízió
电影|diàn yǐng|film
钱|qián|pénz
衣服|yī fu|ruha
飞机|fēi jī|repülőgép
出租车|chū zū chē|taxi
汉语|Hàn yǔ|kínai nyelv
字|zì|írásjegy
天气|tiān qì|időjárás
下雨|xià yǔ|esik az eső
#Kérdőszavak
什么|shén me|mi?
谁|shéi|ki?
哪|nǎ|melyik?
哪儿|nǎr|hol? hová?
怎么|zěn me|hogyan?
怎么样|zěn me yàng|milyen?
吗|ma|kérdő partikula (…?)
呢|ne|és…? (visszakérdezés)
`;
const RAW = ZH ? ZH_RAW : '';
const CATS = [], BASE = [];
(function () {
  let cat = '';
  RAW.trim().split('\n').forEach(l => {
    l = l.trim(); if (!l) return;
    if (l[0] === '#') { cat = l.slice(1); CATS.push(cat); return; }
    const [hz, py, hu] = l.split('|');
    BASE.push({ id: hz + '|' + py, hz, py, hu, cat, lvl: 1, track: 'h1' });
  });
})();
const MYCAT = 'Saját szavak';
const W = hz => { const w = BASE.find(x => x.hz === hz); if (!w) console.warn('missing', hz); return w; };
// ---- főképernyő-ikon (iPhone PNG-t kér, ezért itt rajzoljuk meg) ----
(function () {
  try {
    const c = document.createElement('canvas'); c.width = c.height = 180; const x = c.getContext('2d');
    x.fillStyle = '#E8EAE5'; x.fillRect(0, 0, 180, 180);
    x.strokeStyle = '#A8321F'; x.lineWidth = 5; x.strokeRect(22, 22, 136, 136);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#A8321F'; x.font = 'bold 64px "Noto Serif SC","Songti SC","PingFang SC",serif'; x.fillText('中', 63, 70);
    x.fillStyle = '#0B6B66'; x.font = 'bold 60px "Geeza Pro","Amiri",serif'; x.fillText('ع', 118, 110);
    const l = document.querySelector('link[rel="apple-touch-icon"]'); if (l) l.href = c.toDataURL('image/png');
  } catch (e) { /* marad az SVG ikon */ }
})();
