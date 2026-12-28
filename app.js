const wordSets = [
  ["lantern", "meadow", "pepper", "ribbon", "harbor"],
  ["velvet", "comet", "pocket", "willow", "copper"],
  ["thimble", "orchard", "marble", "candle", "sparrow"],
  ["lilac", "window", "acorn", "teacup", "island"],
  ["maple", "button", "cloud", "basket", "ginger"],
];

const symbols = ["○", "△", "□", "◇", "☆", "+", "≈", "⌁"];
const assameseWordPool = [
  "ঘৰ", "পানী", "ফুল", "মাছ", "গৰু", "চকী", "মেজ", "বহি",
  "কলম", "আকাশ", "নদী", "পাহাৰ", "চাউল", "তেল", "জুতা", "কাপোৰ",
  "চন্দ্ৰ", "তৰা", "গছ", "চৰাই", "মৌ", "আম", "হাত", "মুখ",
];
const hindiWordPool = [
  "घर", "पानी", "फूल", "मछली", "गाय", "कुर्सी", "मेज़", "किताब",
  "कलम", "आकाश", "नदी", "पहाड़", "चावल", "तेल", "जूता", "कपड़ा",
  "चाँद", "तारा", "पेड़", "चिड़िया", "शहद", "आम", "हाथ", "मुँह",
];
const mizoWordPool = [
  "in", "tui", "pangpar", "sangha", "bawng", "thutthleng", "dawhkan", "lehkhabu",
  "van", "lui", "tlang", "buh", "hriak", "pheikhawk", "puan", "thla",
  "arsi", "thing", "sava", "khawizu", "kut", "mit", "nausen", "naupang",
];
const manipuriWordPool = [
  "ꯌꯨꯝ", "ꯏꯁꯤꯡ", "ꯂꯩ", "ꯉꯥ", "ꯎ", "ꯎꯆꯦꯛ", "ꯊꯥ", "ꯅꯨꯃꯤꯠ",
  "ꯅꯣꯡ", "ꯃꯤ", "ꯃꯆꯥ", "ꯏꯃꯥ", "ꯏꯄꯥ", "ꯀꯩ", "ꯍꯨꯏ", "ꯁꯥ",
  "ꯑꯃ", "ꯑꯅꯤ", "ꯑꯍꯨꯝ", "ꯃꯔꯤ", "ꯃꯉꯥ", "ꯀꯥ", "ꯂꯝ", "ꯄꯥꯝ",
];
const banglaWordPool = [
  "ঘর", "পানি", "ফুল", "মাছ", "গাভী", "চেয়ার", "টেবিল", "বই",
  "কলম", "আকাশ", "নদী", "পাহাড়", "চাল", "তেল", "জুতা", "কাপড়",
  "চাঁদ", "তারা", "গাছ", "পাখি", "মধু", "আম", "হাত", "মুখ",
];
const LANG_ENGLISH = ["en-US"];
const LANG_HINDI = ["hi-IN"];
const LANG_ASSAMESE = ["as-IN", "bn-IN"];
const LANG_MIZO = ["lus-IN", "en-IN"];
const LANG_MANIPURI = ["mni-IN"];
const LANG_BANGLA = ["bn-IN", "bn-BD"];
const SPATIAL_GRID_SIZE = 16;
const WORD_MATCH_GAMES = {
  hindi: { pool: hindiWordPool, lang: LANG_HINDI, scriptClass: "hindi-text" },
};
const REGIONAL_LANGUAGES = {
  assamese: { name: "Assamese", pool: assameseWordPool, lang: LANG_ASSAMESE, scriptClass: "assamese-text" },
  mizo: { name: "Mizo", pool: mizoWordPool, lang: LANG_MIZO, scriptClass: "mizo-text" },
  manipuri: { name: "Manipuri", pool: manipuriWordPool, lang: LANG_MANIPURI, scriptClass: "manipuri-text" },
  bangla: { name: "Bangla", pool: banglaWordPool, lang: LANG_BANGLA, scriptClass: "bangla-text" },
};
const BADGE_LEVELS = [
  { tier: "starter", minimum: 0, next: 25, symbol: "◇", title: "Mind in Motion", caption: "Every remembered detail moves you forward." },
  { tier: "bronze", minimum: 25, next: 100, symbol: "B", title: "Calm Leader", caption: "You successfully guided your mind to a peaceful place." },
  { tier: "silver", minimum: 100, next: 500, symbol: "S", title: "I Can Do It", caption: "You proved to yourself that you are capable." },
  { tier: "gold", minimum: 500, next: null, symbol: "G", title: "Big Win", caption: "You did it! A major step forward." },
];
const everydayWords = [
  { letter: "A", word: "apple" },
  { letter: "B", word: "bread" },
  { letter: "C", word: "chair" },
  { letter: "D", word: "door" },
  { letter: "E", word: "egg" },
  { letter: "F", word: "fork" },
  { letter: "G", word: "glass" },
  { letter: "H", word: "house" },
  { letter: "I", word: "ice" },
  { letter: "J", word: "jacket" },
  { letter: "K", word: "key" },
  { letter: "L", word: "light" },
  { letter: "M", word: "milk" },
  { letter: "N", word: "newspaper" },
  { letter: "O", word: "orange" },
  { letter: "P", word: "phone" },
  { letter: "Q", word: "quilt" },
  { letter: "R", word: "rice" },
  { letter: "S", word: "soap" },
  { letter: "T", word: "table" },
  { letter: "U", word: "umbrella" },
  { letter: "V", word: "vegetable" },
  { letter: "W", word: "water" },
  { letter: "X", word: "x-ray" },
  { letter: "Y", word: "yogurt" },
  { letter: "Z", word: "zipper" },
];
const gameLabels = {
  words: "Word Fade",
  numbers: "Catch the Number",
  symbols: "Sequence Stream",
  listening: "Hear & Name",
  spatial: "Grid Recall",
  assamese: "Word Fade · Regional Languages",
  hindi: "Word Fade · Hindi",
  puzzle: "Photo Puzzle",
  some: "SOME",
  vyasya: "VYASYA",
};
const PUZZLE_COLS = 5;
const PUZZLE_ROWS = 2;
const PUZZLE_PIECE_COUNT = PUZZLE_COLS * PUZZLE_ROWS;
const SOME_TIERS = [
  {
    key: "words",
    label: "Words",
    kicker: "Word",
    items: [
      { id: "w-pani", text: "पानी", phonemes: ["प", "न"] },
      { id: "w-bal", text: "बल", phonemes: ["ब", "ल"] },
      { id: "w-kamal", text: "कमल", phonemes: ["म", "ल"] },
      { id: "w-palang", text: "पलंग", phonemes: ["प", "ल"] },
      { id: "w-makan", text: "मकान", phonemes: ["म", "न"] },
      { id: "w-phal", text: "फल", phonemes: ["फ", "ल"] },
      { id: "w-fasal", text: "फसल", phonemes: ["फ", "स"] },
      { id: "w-van", text: "वन", phonemes: ["व", "न"] },
      { id: "w-tamatar", text: "टमाटर", phonemes: ["ट"] },
      { id: "w-damru", text: "डमरू", phonemes: ["ड"] },
      { id: "w-matar", text: "मटर", phonemes: ["म", "त"] },
      { id: "w-talab", text: "तालाब", phonemes: ["त", "ल"] },
      { id: "w-dawa", text: "दवा", phonemes: ["द", "व"] },
      { id: "w-rasam", text: "रसम", phonemes: ["र", "स", "म"] },
      { id: "w-nal", text: "नल", phonemes: ["न", "ल"] },
      { id: "w-laddu", text: "लड्डू", phonemes: ["ल", "ड"] },
      { id: "w-roti", text: "रोटी", phonemes: ["र", "त"] },
      { id: "w-samay", text: "समय", phonemes: ["स"] },
      { id: "w-shahar", text: "शहर", phonemes: ["श"] },
      { id: "w-sham", text: "शाम", phonemes: ["श"] },
      { id: "w-pustak", text: "पुस्तक", phonemes: ["प", "स", "त"] },
      { id: "w-badal", text: "बादल", phonemes: ["ब", "द", "ल"] },
      { id: "w-mala", text: "माला", phonemes: ["म", "ल"] },
      { id: "w-phatak", text: "फाटक", phonemes: ["फ", "ट"] },
      { id: "w-vahan", text: "वाहन", phonemes: ["व", "न"] },
      { id: "w-tokri", text: "टोकरी", phonemes: ["ट", "र"] },
      { id: "w-dibba", text: "डिब्बा", phonemes: ["ड", "ब"] },
      { id: "w-darwaza", text: "दरवाज़ा", phonemes: ["द", "र", "व"] },
      { id: "w-namak", text: "नमक", phonemes: ["न", "म"] },
      { id: "w-rumal", text: "रुमाल", phonemes: ["र", "म", "ल"] },
      { id: "w-sabun", text: "साबुन", phonemes: ["स", "ब", "न"] },
      { id: "w-shal", text: "शॉल", phonemes: ["श", "ल"] },
      { id: "w-ghadi", text: "घड़ी", phonemes: ["घ", "ड"] },
      { id: "w-kitab", text: "किताब", phonemes: ["क", "त", "ब"] },
      { id: "w-chammach", text: "चम्मच", phonemes: ["च", "म"] },
      { id: "w-patang", text: "पतंग", phonemes: ["प", "त", "ग"] },
      { id: "w-suraj", text: "सूरज", phonemes: ["स", "र", "ज"] },
      { id: "w-nadi", text: "नदी", phonemes: ["न", "द"] },
      { id: "w-pahad", text: "पहाड़", phonemes: ["प", "ह", "ड"] },
      { id: "w-bageecha", text: "बगीचा", phonemes: ["ब", "ग", "च"] },
      { id: "w-jhanda", text: "झंडा", phonemes: ["झ", "ड"] },
      { id: "w-kursi", text: "कुर्सी", phonemes: ["क", "र", "स"] },
      { id: "w-khidki", text: "खिड़की", phonemes: ["ख", "ड", "क"] },
      { id: "w-tarbooz", text: "तरबूज", phonemes: ["त", "र", "ब", "ज"] },
      { id: "w-angoor", text: "अंगूर", phonemes: ["ग", "र"] },
      { id: "w-kela", text: "केला", phonemes: ["क", "ल"] },
      { id: "w-pyaz", text: "प्याज", phonemes: ["प", "य", "ज"] },
      { id: "w-dahi", text: "दही", phonemes: ["द", "ह"] },
      { id: "w-nimbu", text: "नींबू", phonemes: ["न", "ब"] },
      { id: "w-mirch", text: "मिर्च", phonemes: ["म", "र", "च"] },
      { id: "w-haldi", text: "हल्दी", phonemes: ["ह", "ल", "द"] },
      { id: "w-chand", text: "चाँद", phonemes: ["च", "द"] },
      { id: "w-tara", text: "तारा", phonemes: ["त", "र"] },
      { id: "w-jahaz", text: "जहाज", phonemes: ["ज", "ह"] },
      { id: "w-jharokha", text: "झरोखा", phonemes: ["झ", "र", "ख"] },
      { id: "w-thali", text: "थाली", phonemes: ["थ", "ल"] },
      { id: "w-dhobi", text: "धोबी", phonemes: ["ध", "ब"] },
      { id: "w-bhajan", text: "भजन", phonemes: ["भ", "ज", "न"] },
      { id: "w-yatra", text: "यात्रा", phonemes: ["य", "त", "र"] },
      { id: "w-sher", text: "शेर", phonemes: ["श", "र"] },
      { id: "w-hathi", text: "हाथी", phonemes: ["ह", "थ"] },
    ],
  },
  {
    key: "phrases",
    label: "Phrases",
    kicker: "Short phrase",
    items: [
      { id: "p-pani-pina", text: "पानी पीना", phonemes: ["प", "न"] },
      { id: "p-pani-lao", text: "पानी लाओ", phonemes: ["प", "न", "ल"] },
      { id: "p-bada-bal", text: "बड़ा बल", phonemes: ["ब", "ल", "ड"] },
      { id: "p-dawa-do", text: "दवा दो", phonemes: ["द", "व"] },
      { id: "p-mitha-phal", text: "मीठा फल", phonemes: ["म", "फ", "ल"] },
      { id: "p-fool-lao", text: "फूल लाओ", phonemes: ["फ", "ल"] },
      { id: "p-naya-ghar", text: "नया घर", phonemes: ["न"] },
      { id: "p-tez-raftar", text: "तेज़ रफ़्तार", phonemes: ["त", "र"] },
      { id: "p-saaf-pani", text: "साफ़ पानी", phonemes: ["स", "प", "न"] },
      { id: "p-nal-kholo", text: "नल खोलो", phonemes: ["न", "ल"] },
      { id: "p-halka-dabav", text: "हल्का दबाव", phonemes: ["द", "ब"] },
      { id: "p-garam-pani", text: "गरम पानी", phonemes: ["र", "म", "प", "न"] },
      { id: "p-neela-rumal", text: "नीला रुमाल", phonemes: ["न", "ल", "र", "म"] },
      { id: "p-bada-darwaza", text: "बड़ा दरवाज़ा", phonemes: ["ब", "ड", "द", "र", "व"] },
      { id: "p-lal-tamatar", text: "लाल टमाटर", phonemes: ["ल", "ट", "म", "र"] },
      { id: "p-saaf-kamra", text: "साफ़ कमरा", phonemes: ["स", "फ", "म", "र"] },
      { id: "p-dheere-bolo", text: "धीरे बोलो", phonemes: ["द", "र", "ब", "ल"] },
      { id: "p-paas-baitho", text: "पास बैठो", phonemes: ["प", "स", "ब"] },
      { id: "p-bahar-chalo", text: "बाहर चलो", phonemes: ["ब", "र", "ल"] },
      { id: "p-dayan-pair", text: "दायाँ पैर", phonemes: ["द", "प", "र"] },
      { id: "p-lambi-sadak", text: "लंबी सड़क", phonemes: ["ल", "ब", "स", "ड"] },
      { id: "p-samay-par-aao", text: "समय पर आओ", phonemes: ["स", "म", "प", "र"] },
      { id: "p-shant-raho", text: "शांत रहो", phonemes: ["श", "त", "र"] },
      { id: "p-naya-chammach", text: "नया चम्मच", phonemes: ["न", "च", "म"] },
      { id: "p-purani-kitab", text: "पुरानी किताब", phonemes: ["प", "र", "क", "त", "ब"] },
      { id: "p-meethi-dahi", text: "मीठी दही", phonemes: ["म", "थ", "द", "ह"] },
      { id: "p-hara-pyaz", text: "हरा प्याज", phonemes: ["ह", "र", "प", "य", "ज"] },
      { id: "p-chhoti-mirch", text: "छोटी मिर्च", phonemes: ["छ", "म", "र", "च"] },
      { id: "p-thandi-thali", text: "ठंडी थाली", phonemes: ["ठ", "थ", "ल"] },
      { id: "p-pakka-hathi", text: "पक्का हाथी", phonemes: ["प", "क", "ह", "थ"] },
      { id: "p-bhola-bhala", text: "भोला भाला", phonemes: ["भ", "ल"] },
      { id: "p-tez-jahaz", text: "तेज जहाज", phonemes: ["त", "ज", "ह"] },
      { id: "p-lambi-nadi", text: "लंबी नदी", phonemes: ["ल", "न", "द"] },
      { id: "p-oocha-pahad", text: "ऊँचा पहाड़", phonemes: ["प", "ह", "ड"] },
      { id: "p-subah-ghadi", text: "सुबह की घड़ी", phonemes: ["स", "ब", "घ", "ड"] },
      { id: "p-dhool-rasta", text: "धूल भरा रास्ता", phonemes: ["ध", "र", "स", "त"] },
      { id: "p-halki-barish", text: "हल्की बारिश", phonemes: ["ह", "ल", "क", "ब", "र"] },
      { id: "p-jhanda-lehrao", text: "झंडा लहराओ", phonemes: ["झ", "ड", "ल", "र"] },
      { id: "p-khidki-kholo", text: "खिड़की खोलो", phonemes: ["ख", "ड", "क", "ल"] },
      { id: "p-kursi-lao", text: "कुर्सी लाओ", phonemes: ["क", "र", "स", "ल"] },
      { id: "p-tarbooz-kato", text: "तरबूज काटो", phonemes: ["त", "र", "ब", "ज", "क"] },
      { id: "p-angoor-chuno", text: "अंगूर चुनो", phonemes: ["ग", "र", "च"] },
      { id: "p-nimbu-nichodo", text: "नींबू निचोड़ो", phonemes: ["न", "ब", "च", "ड"] },
      { id: "p-haldi-dalo", text: "हल्दी डालो", phonemes: ["ह", "ल", "द", "ड"] },
      { id: "p-bageecha-sawaro", text: "बगीचा सँवारो", phonemes: ["ब", "ग", "च", "व", "र"] },
      { id: "p-chand-dekho", text: "चाँद देखो", phonemes: ["च", "द", "ख"] },
      { id: "p-dhobi-bulao", text: "धोबी बुलाओ", phonemes: ["ध", "ब", "ल"] },
      { id: "p-bhajan-gao", text: "भजन गाओ", phonemes: ["भ", "ज", "न", "ग"] },
      { id: "p-yatra-shuru", text: "यात्रा शुरू", phonemes: ["य", "त", "र", "श"] },
    ],
  },
  {
    key: "sentences",
    label: "Sentences",
    kicker: "Simple sentence",
    items: [
      { id: "se-pani-chahiye", text: "मुझे पानी चाहिए।", phonemes: ["म", "प", "न"] },
      { id: "se-pani-pi-raha", text: "मैं पानी पी रहा हूँ।", phonemes: ["म", "प", "र"] },
      { id: "se-phool-sundar", text: "यह फूल सुंदर है।", phonemes: ["फ", "स"] },
      { id: "se-fasal-achchi", text: "फसल अच्छी है।", phonemes: ["फ", "स"] },
      { id: "se-dawa-leta", text: "मैं दवा लेता हूँ।", phonemes: ["द", "ल"] },
      { id: "se-dawa-time", text: "मैं दवा समय पर लेता हूँ।", phonemes: ["म", "द", "स", "प", "ल"] },
      { id: "se-bachcha-doodh", text: "बच्चा दूध पीता है।", phonemes: ["ब", "द", "प"] },
      { id: "se-bachcha-khelta", text: "बच्चा घर में खेलता है।", phonemes: ["ब"] },
      { id: "se-nal-band", text: "नल बंद करो।", phonemes: ["न", "ब"] },
      { id: "se-nal-khula", text: "नल खुला है।", phonemes: ["न", "ल"] },
      { id: "se-roti-garam", text: "रोटी गरम है।", phonemes: ["र", "त"] },
      { id: "se-sham-ghar", text: "शाम को घर लौटो।", phonemes: ["श", "र"] },
      { id: "se-darwaza-kholo", text: "दरवाज़ा धीरे खोलो।", phonemes: ["द", "र", "व", "ल"] },
      { id: "se-mez-saaf", text: "मेज़ साफ़ कर दो।", phonemes: ["म", "स", "फ", "द"] },
      { id: "se-tokri-bhari", text: "टोकरी फलों से भरी है।", phonemes: ["ट", "र", "फ", "ल", "स"] },
      { id: "se-badal-aa-rahe", text: "बादल आ रहे हैं।", phonemes: ["ब", "द", "ल", "र"] },
      { id: "se-rumal-neela", text: "मेरा रुमाल नीला है।", phonemes: ["म", "र", "ल", "न"] },
      { id: "se-sadak-lambi", text: "यह सड़क बहुत लंबी है।", phonemes: ["स", "ड", "ब", "ल"] },
      { id: "se-shant-baitho", text: "शांत होकर बैठो।", phonemes: ["श", "त", "ब"] },
      { id: "se-pair-seedha", text: "अपना पैर सीधा रखो।", phonemes: ["प", "न", "र", "स"] },
      { id: "se-phone-baj-raha", text: "फोन बज रहा है।", phonemes: ["फ", "न", "ब", "र"] },
      { id: "se-tala-band", text: "ताला ठीक से बंद है।", phonemes: ["त", "ल", "स", "ब", "द"] },
      { id: "se-vahan-ruka", text: "वाहन बाहर रुका है।", phonemes: ["व", "न", "ब", "र"] },
      { id: "se-namak-kam", text: "खाने में नमक कम है।", phonemes: ["न", "म"] },
      { id: "se-ghadi-dawa", text: "घड़ी देखकर दवा ले लो।", phonemes: ["घ", "ड", "द", "व", "ल"] },
      { id: "se-kitab-pado", text: "किताब को धीरे धीरे पढ़ो।", phonemes: ["क", "त", "ब", "ध", "प"] },
      { id: "se-chammach-dahi", text: "चम्मच भर दही खा लो।", phonemes: ["च", "म", "भ", "द", "ह", "ख", "ल"] },
      { id: "se-patang-udao", text: "मैदान में पतंग उड़ाओ।", phonemes: ["म", "द", "न", "प", "त", "ग", "ड"] },
      { id: "se-suraj-nikla", text: "सूरज निकला और दिन शुरू हुआ।", phonemes: ["स", "र", "ज", "न", "ल", "द", "श"] },
      { id: "se-nadi-kinare", text: "नदी किनारे बैठकर आराम करो।", phonemes: ["न", "द", "क", "र", "ब", "ठ", "आ", "म"] },
      { id: "se-bageecha-paani", text: "बगीचे के पौधों को पानी दो।", phonemes: ["ब", "ग", "च", "प", "न", "द"] },
      { id: "se-jhanda-phaerao", text: "छत पर झंडा फहरा रहा है।", phonemes: ["छ", "प", "झ", "ड", "फ", "ह", "र"] },
      { id: "se-khidki-hawa", text: "खिड़की से ठंडी हवा आ रही है।", phonemes: ["ख", "ड", "क", "स", "ठ", "ह", "व", "आ", "र"] },
      { id: "se-kursi-paas", text: "कुर्सी पास ले आओ, कृपया।", phonemes: ["क", "र", "स", "प", "ल", "आ"] },
      { id: "se-tarbooz-thaili", text: "तरबूज थैली में रखकर ले जाओ।", phonemes: ["त", "र", "ब", "ज", "थ", "ल", "ख", "ज"] },
      { id: "se-angoor-dho", text: "अंगूर को धोकर प्लेट में रखो।", phonemes: ["ग", "र", "ध", "प", "ल", "म", "ख"] },
      { id: "se-kela-chhilka", text: "केले का छिलका डस्टबिन में डालो।", phonemes: ["क", "ल", "छ", "ड", "ट", "ब", "न", "म", "द"] },
      { id: "se-pyaz-kato", text: "प्याज बारीक काटकर तवे पर डालो।", phonemes: ["प", "य", "ज", "ब", "र", "क", "त", "व", "ड", "ल"] },
      { id: "se-dahi-cheeni", text: "दही में थोड़ी चीनी मिला दो।", phonemes: ["द", "ह", "म", "थ", "ड", "च", "न", "ल"] },
      { id: "se-nimbu-namak", text: "नींबू पानी में नमक मिलाकर पियो।", phonemes: ["न", "ब", "प", "म", "क", "र", "ल", "य"] },
      { id: "se-mirch-kam", text: "मिर्च कम डालना, मुझे तीखा कम पसंद है।", phonemes: ["म", "र", "च", "क", "ड", "त", "ख", "प", "स"] },
      { id: "se-haldi-swad", text: "हल्दी डालने से सब्ज़ी का रंग अच्छा लगता है।", phonemes: ["ह", "ल", "द", "स", "ब", "ज", "र", "ग", "छ", "त"] },
      { id: "se-chand-raat", text: "चाँदनी रात में अकेले छत पर मत जाओ।", phonemes: ["च", "द", "न", "र", "छ", "प", "ज", "ठ", "ल"] },
      { id: "se-thali-saaf", text: "खाना खाकर थाली साफ कर दो।", phonemes: ["ख", "न", "र", "थ", "ल", "स", "फ", "द"] },
    ],
  },
  {
    key: "daily",
    label: "Daily life",
    kicker: "Daily-use sentence",
    items: [
      { id: "d-subah-pani", text: "मैं सुबह पानी पीता हूँ।", phonemes: ["स", "प", "न"] },
      { id: "d-samay-dawa", text: "मुझे समय पर दवा दो।", phonemes: ["स", "द"] },
      { id: "d-kirpa-pani", text: "कृपया पानी दीजिए।", phonemes: ["प", "न", "द"] },
      { id: "d-mausam", text: "आज मौसम बहुत अच्छा है।", phonemes: ["म"] },
      { id: "d-bazar", text: "वह रोज़ बाज़ार जाता है।", phonemes: ["व", "र", "ब"] },
      { id: "d-bistar", text: "कृपया बिस्तर ठीक करें।", phonemes: ["ब", "त"] },
      { id: "d-dost", text: "मेरा दोस्त रोज़ मिलने आता है।", phonemes: ["द", "र"] },
      { id: "d-vyayam", text: "थोड़ा व्यायाम ज़रूर करें।", phonemes: ["व", "र"] },
      { id: "d-sham-aram", text: "शाम को थोड़ा आराम करें।", phonemes: ["श", "र"] },
      { id: "d-sham-dawa", text: "शाम को दवा लेना है।", phonemes: ["श", "द", "व"] },
      { id: "d-khana-taiyar", text: "खाना मेज़ पर तैयार है।", phonemes: ["न", "म", "प", "त", "र"] },
      { id: "d-phone-lagana", text: "मुझे घर पर फोन लगाना है।", phonemes: ["म", "र", "प", "फ", "न", "ल"] },
      { id: "d-darwaza-band", text: "कृपया दरवाज़ा बंद कर दीजिए।", phonemes: ["द", "र", "व", "ब"] },
      { id: "d-bahar-chalna", text: "मुझे थोड़ी देर बाहर चलना है।", phonemes: ["म", "द", "र", "ब", "ल", "न"] },
      { id: "d-pankha-dheema", text: "पंखा थोड़ा धीमा कर दीजिए।", phonemes: ["प", "द", "म", "र"] },
      { id: "d-khidki-kholo", text: "कमरे की खिड़की खोल दीजिए।", phonemes: ["म", "र", "ल", "द"] },
      { id: "d-bhojan-garam", text: "मेरा भोजन थोड़ा गरम कर दीजिए।", phonemes: ["म", "र", "त", "द"] },
      { id: "d-pair-dard", text: "मेरे दाएँ पैर में दर्द है।", phonemes: ["म", "र", "द", "प"] },
      { id: "d-subah-tahelna", text: "मैं सुबह थोड़ी देर टहलता हूँ।", phonemes: ["म", "स", "द", "र", "ट", "ल"] },
      { id: "d-kapde-almari", text: "साफ़ कपड़े अलमारी में रखे हैं।", phonemes: ["स", "फ", "प", "ड", "ल", "म", "र"] },
      { id: "d-chai-kam", text: "मेरी चाय में चीनी कम रखिए।", phonemes: ["म", "र"] },
      { id: "d-shaul-lao", text: "ठंड लग रही है, मेरी शॉल लाइए।", phonemes: ["ड", "ल", "र", "म", "श"] },
      { id: "d-subah-park", text: "मैं रोज़ सुबह पार्क में टहलने जाता हूँ।", phonemes: ["र", "स", "ब", "प", "क", "म", "ट", "ह", "ज", "त"] },
      { id: "d-kitab-raat", text: "रात को थोड़ी देर किताब पढ़कर सो जाता हूँ।", phonemes: ["र", "त", "क", "थ", "ड", "ब", "प", "ढ", "स", "ज"] },
      { id: "d-bagh-paani", text: "हर तीसरे दिन बगीचे में पानी देना ज़रूरी है।", phonemes: ["ह", "र", "त", "स", "द", "न", "ब", "ग", "च", "प", "ज"] },
      { id: "d-dawai-patti", text: "दवाई की पट्टी अलमारी में सावधानी से रखी है।", phonemes: ["द", "व", "प", "ट", "ल", "म", "स", "व", "ध", "र", "ख"] },
      { id: "d-mandir-darshan", text: "रविवार को मंदिर में दर्शन करने जाते हैं।", phonemes: ["र", "व", "क", "म", "ड", "द", "श", "न", "ज", "त"] },
      { id: "d-baghbani-shauk", text: "मुझे बागवानी का शौक है, मैं फूल उगाता हूँ।", phonemes: ["म", "झ", "ब", "ग", "व", "न", "श", "फ", "ल", "ग", "त"] },
      { id: "d-subah-gunguna", text: "सुबह खाली पेट गुनगुना पानी पीना अच्छा है।", phonemes: ["स", "ब", "ख", "ल", "प", "ट", "ग", "न", "थ", "छ"] },
      { id: "d-baithak-safai", text: "दिवाली से पहले घर की बैठक साफ करवाइए।", phonemes: ["द", "व", "प", "ह", "घ", "क", "ब", "ठ", "स", "फ", "व", "इ"] },
      { id: "d-tail-malish", text: "पैरों में तेल की मालिश करने से आराम मिलता है।", phonemes: ["प", "म", "त", "ल", "ल", "श", "न", "स", "आ", "म", "त"] },
      { id: "d-bazaar-dahi", text: "बाज़ार से लौटते हुए दही और फल भी ले आइए।", phonemes: ["ब", "ज", "र", "ल", "ट", "ह", "ए", "द", "औ", "फ", "भ", "इ"] },
      { id: "d-padosi-madad", text: "सामान उठाने में पड़ोसी ने बहुत मदद की।", phonemes: ["स", "म", "न", "ठ", "प", "ड", "ब", "ह", "त", "म", "द", "क"] },
      { id: "d-mansoon-chhat", text: "मानसून आते ही छत ठीक करवानी पड़ती है।", phonemes: ["म", "न", "स", "आ", "ह", "छ", "त", "ठ", "क", "व", "प", "ड"] },
      { id: "d-vyayam-nahana", text: "हल्का व्यायाम करने के बाद नहा लो।", phonemes: ["ह", "ल", "क", "व", "य", "म", "र", "ब", "द", "न", "ल"] },
      { id: "d-kapde-dhool", text: "कपड़ों पर धूल जम गई है, धोकर सुखा दो।", phonemes: ["क", "प", "ड", "प", "ध", "ल", "ज", "म", "ग", "ध", "ख", "द"] },
      { id: "d-bachche-school", text: "बच्चे स्कूल से लौटकर पहले हाथ धोते हैं।", phonemes: ["ब", "च", "स", "क", "ल", "ट", "प", "ह", "थ", "ध", "त"] },
      { id: "d-chai-biscuit", text: "चाय के साथ दो बिस्कुट ले लीजिए।", phonemes: ["च", "क", "स", "थ", "द", "ब", "ट", "ल", "ज"] },
      { id: "d-pankha-rukam", text: "रात में पंखा तेज़ चलाने से ज़ुकाम हो जाता है।", phonemes: ["र", "त", "प", "ख", "ज", "च", "ल", "न", "क", "म"] },
      { id: "d-dawa-alarm", text: "दवा खाने का समय घड़ी में अलार्म लगा दो।", phonemes: ["द", "व", "ख", "न", "स", "म", "य", "घ", "ड", "ल", "ग"] },
      { id: "d-sar-dard", text: "सर दर्द होने पर आराम करके पानी पियो।", phonemes: ["स", "र", "द", "ह", "न", "प", "आ", "म", "क", "प", "य"] },
      { id: "d-mehmaan-kamra", text: "मेहमान शाम को आ रहे हैं, कमरा तैयार रखो।", phonemes: ["म", "ह", "न", "श", "क", "आ", "र", "त", "य", "ख"] },
    ],
  },
];
const state = {
  dayScore: 0,
  cumulativeScore: 0,
  scoreHistory: [],
  scoreSync: Promise.resolve(),
  regionalLanguage: "assamese",
  dda: { profile: {}, sync: Promise.resolve() },
  rounds: { words: 1, numbers: 1, symbols: 1, listening: 1, spatial: 1, assamese: 1, hindi: 1, puzzle: 1, some: 1 },
  wordSet: [],
  recalledWords: [],
  number: "",
  symbolSequence: [],
  symbolAnswer: [],
  listeningIndex: 0,
  listeningStart: 0,
  listeningEnd: everydayWords.length,
  listeningActive: false,
  medicationTasks: [],
  timers: [],
  voiceReplyEnabled: false,
  spatialTargets: [],
  spatialPicked: [],
  puzzle: {
    imageUrl: null,
    placements: {},
    active: false,
    pieceW: 0,
    pieceH: 0,
    boardW: 0,
    boardH: 0,
  },
  wordMatch: {
    assamese: { targets: [], picked: [] },
    hindi: { targets: [], picked: [] },
  },
  some: {
    tier: 0,
    contentTier: 0,
    nextContentTier: 0,
    currentItem: null,
    recording: false,
    recognition: null,
    startedAt: 0,
    wordTimestamps: [],
    revisionCount: 0,
    lastWordCount: 0,
    lastWordSeen: "",
    liveTranscript: "",
    phonemeStats: {},
    focusPhonemes: [],
    totalSessions: 0,
    language: "hi-IN",
    audio: null,
    audioCache: {},
    mediaRecorder: null,
    recorderStream: null,
    recorderChunks: [],
    preferWebkit: false,
    syncPromise: null,
    loadingNext: false,
    gatewayQueue: [],
    gatewayBusy: false,
    recentTexts: [],
  },
};

const byId = (id) => document.getElementById(id);

// ---------- Dynamic Difficulty Adjustment (DDA) engine ---------------------
// Watches each round's outcome, keeps a smoothed (EMA) performance signal per
// game, and nudges a 1–5 challenge level up or down. Every adaptive game reads
// its current parameters from ddaParams(), so difficulty changes take effect
// on the very next round. Levels persist per visitor through /api/difficulty.

const DDA_LEVEL_MIN = 1;
const DDA_LEVEL_MAX = 5;
const DDA_RAISE_THRESHOLD = 0.82; // smoothed success needed to step up
const DDA_LOWER_THRESHOLD = 0.45; // smoothed success that triggers a step down
const DDA_EMA_ALPHA = 0.35; // weight of the newest round in the running signal
const DDA_MIN_ROUNDS = 2; // rounds before the engine is allowed to adapt
const DDA_GAMES = ["words", "numbers", "symbols", "listening", "spatial", "assamese", "hindi"];
const DDA_LEVEL_NAMES = ["Settling", "Gentle", "Steady", "Brisk", "Peak"];

// Challenge ladders per game. Index 0 = level 1 (easiest), index 4 = level 5.
const DDA_LADDERS = {
  words: {
    wordCount: [3, 4, 5, 6, 7],
    exposureMs: [6500, 5500, 5000, 4200, 3500],
    pointsPerWord: [2, 2, 2, 3, 3],
  },
  numbers: {
    digitCount: [4, 5, 6, 7, 8],
    exposureMs: [5000, 4500, 4000, 3400, 2800],
    points: [6, 8, 10, 12, 14],
  },
  symbols: {
    sequenceLength: [3, 4, 4, 5, 6],
    litMs: [900, 750, 700, 600, 500],
    gapMs: [220, 180, 150, 120, 100],
    points: [6, 8, 10, 12, 15],
  },
  listening: {
    speechRate: [0.78, 0.85, 0.92, 1.0, 1.06],
    windowSize: [13, 18, 26, 26, 26],
    points: [2, 2, 2, 3, 3],
  },
  spatial: {
    targetCount: [3, 4, 4, 5, 6],
    exposureMs: [4200, 3600, 3200, 2700, 2300],
    pointsPerTile: [2, 3, 3, 3, 4],
  },
  assamese: {
    targetCount: [3, 4, 4, 5, 6],
    distractorCount: [6, 11, 11, 14, 14],
    exposureMs: [6500, 5500, 5000, 4200, 3600],
    pointsPerWord: [2, 3, 3, 3, 4],
  },
  hindi: {
    targetCount: [3, 4, 4, 5, 6],
    distractorCount: [6, 11, 11, 14, 14],
    exposureMs: [6500, 5500, 5000, 4200, 3600],
    pointsPerWord: [2, 3, 3, 3, 4],
  },
};

function ddaCreateProfile() {
  return Object.fromEntries(
    DDA_GAMES.map((game) => [game, { level: 1, ema: null, rounds: 0 }]),
  );
}

function ddaLevel(game) {
  return state.dda.profile[game]?.level ?? 1;
}

function ddaParams(game) {
  const ladder = DDA_LADDERS[game];
  const levelIndex = Math.max(DDA_LEVEL_MIN, Math.min(DDA_LEVEL_MAX, ddaLevel(game))) - 1;
  return Object.fromEntries(
    Object.entries(ladder).map(([key, values]) => [key, values[levelIndex]]),
  );
}

function ddaRenderLevel(game) {
  const badge = document.querySelector(`[data-difficulty="${game}"]`);
  if (badge) badge.textContent = `Level ${ddaLevel(game)} · ${DDA_LEVEL_NAMES[ddaLevel(game) - 1]}`;
}

function ddaRenderAllLevels() {
  DDA_GAMES.forEach(ddaRenderLevel);
}

function ddaApplyProfile(profile) {
  const fresh = ddaCreateProfile();
  DDA_GAMES.forEach((game) => {
    const saved = profile?.[game];
    if (!saved) return;
    const level = Number(saved.level);
    fresh[game] = {
      level: Number.isInteger(level) ? Math.max(DDA_LEVEL_MIN, Math.min(DDA_LEVEL_MAX, level)) : 1,
      ema: typeof saved.ema === "number" && Number.isFinite(saved.ema) ? saved.ema : null,
      rounds: Number.isInteger(saved.rounds) && saved.rounds >= 0 ? saved.rounds : 0,
    };
  });
  state.dda.profile = fresh;
  ddaRenderAllLevels();
}

function ddaScheduleSync() {
  state.dda.sync = state.dda.sync
    .then(() => fetch("/api/difficulty", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile: state.dda.profile }),
    }))
    .catch(() => {
      // Level persistence is best-effort; the game always works in-session.
    });
}

async function ddaLoadProfile() {
  try {
    const response = await fetch("/api/difficulty");
    if (!response.ok) throw new Error("unavailable");
    const data = await response.json();
    ddaApplyProfile(data.profile);
  } catch (error) {
    ddaRenderAllLevels();
  }
}

// Feed one round's outcome (successRatio in [0,1]) into the engine. The engine
// smooths it, then steps the level when the signal crosses a threshold.
function ddaRecordOutcome(game, successRatio) {
  const entry = state.dda.profile[game];
  if (!entry) return;

  const ratio = Math.max(0, Math.min(1, successRatio));
  entry.ema = entry.ema === null ? ratio : DDA_EMA_ALPHA * ratio + (1 - DDA_EMA_ALPHA) * entry.ema;
  entry.rounds += 1;

  if (entry.rounds >= DDA_MIN_ROUNDS) {
    if (entry.ema >= DDA_RAISE_THRESHOLD && entry.level < DDA_LEVEL_MAX) {
      entry.level += 1;
      entry.ema = null; // re-prove skill at the new level
    } else if (entry.ema <= DDA_LOWER_THRESHOLD && entry.level > DDA_LEVEL_MIN) {
      entry.level -= 1;
      entry.ema = null; // rebuild confidence at the gentler level
    }
  }

  ddaRenderLevel(game);
  ddaScheduleSync();
}

const wait = (milliseconds) => new Promise((resolve) => {
  const timer = window.setTimeout(resolve, milliseconds);
  state.timers.push(timer);
});

const ambientTone = {
  context: null,
  oscillators: [],
  modulationOscillator: null,
  outputGain: null,
  enabled: false,
};
const ambientVolume = 0.4;
const ambientCarrierFrequency = 432;
const alphaBeatFrequency = 9;

function updateAmbientToggle() {
  const toggle = byId("ambient-toggle");
  toggle.classList.toggle("is-on", ambientTone.enabled);
  toggle.setAttribute("aria-pressed", String(ambientTone.enabled));
  toggle.setAttribute(
    "aria-label",
    `${ambientTone.enabled ? "Turn off" : "Turn on"} 432 Hz alpha ambience`,
  );
}

function fadeAmbientTone(volume, duration = 0.8) {
  if (!ambientTone.outputGain) return;

  const now = ambientTone.context.currentTime;
  const gain = ambientTone.outputGain.gain;
  gain.cancelScheduledValues(now);
  gain.setValueAtTime(gain.value, now);
  gain.linearRampToValueAtTime(volume, now + duration);
}

function createAmbientTone() {
  if (ambientTone.context) return true;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) {
    const toggle = byId("ambient-toggle");
    toggle.disabled = true;
    toggle.setAttribute("aria-label", "432 Hz alpha ambience is not supported in this browser");
    return false;
  }

  ambientTone.context = new AudioContext();
  ambientTone.outputGain = ambientTone.context.createGain();
  ambientTone.outputGain.gain.setValueAtTime(0, ambientTone.context.currentTime);

  const modulationGain = ambientTone.context.createGain();
  modulationGain.gain.setValueAtTime(0.72, ambientTone.context.currentTime);
  modulationGain.connect(ambientTone.outputGain);
  ambientTone.outputGain.connect(ambientTone.context.destination);

  [
    { frequency: ambientCarrierFrequency - (alphaBeatFrequency / 2), pan: -0.85 },
    { frequency: ambientCarrierFrequency + (alphaBeatFrequency / 2), pan: 0.85 },
  ].forEach(({ frequency, pan }) => {
    const oscillator = ambientTone.context.createOscillator();
    const voiceGain = ambientTone.context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, ambientTone.context.currentTime);
    voiceGain.gain.setValueAtTime(0.5, ambientTone.context.currentTime);
    oscillator.connect(voiceGain);

    if (ambientTone.context.createStereoPanner) {
      const panner = ambientTone.context.createStereoPanner();
      panner.pan.setValueAtTime(pan, ambientTone.context.currentTime);
      voiceGain.connect(panner);
      panner.connect(modulationGain);
    } else {
      voiceGain.connect(modulationGain);
    }

    oscillator.start();
    ambientTone.oscillators.push(oscillator);
  });

  const modulationDepth = ambientTone.context.createGain();
  modulationDepth.gain.setValueAtTime(0.08, ambientTone.context.currentTime);
  ambientTone.modulationOscillator = ambientTone.context.createOscillator();
  ambientTone.modulationOscillator.type = "sine";
  ambientTone.modulationOscillator.frequency.setValueAtTime(0.08, ambientTone.context.currentTime);
  ambientTone.modulationOscillator.connect(modulationDepth);
  modulationDepth.connect(modulationGain.gain);
  ambientTone.modulationOscillator.start();
  return true;
}

async function startAmbientTone() {
  if (!ambientTone.enabled || !createAmbientTone()) return;

  if (ambientTone.context.state === "suspended") {
    await ambientTone.context.resume().catch(() => {});
  }
  fadeAmbientTone(ambientVolume);
}

async function toggleAmbientTone() {
  ambientTone.enabled = !ambientTone.enabled;
  updateAmbientToggle();

  if (ambientTone.enabled) {
    await startAmbientTone();
  } else if (ambientTone.context) {
    fadeAmbientTone(0, 0.45);
  }
}

function resumeAmbientToneWhenVisible() {
  if (!document.hidden && ambientTone.enabled) startAmbientTone();
}

function clearTimers() {
  state.timers.forEach(window.clearTimeout);
  state.timers = [];
  state.listeningActive = false;
  window.speechSynthesis?.cancel();
}

function localDateKey(date = new Date()) {
  const localTime = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localTime.toISOString().slice(0, 10);
}

function renderScoreHistory() {
  const history = byId("score-history");
  if (!state.scoreHistory.length) {
    history.innerHTML = '<p class="score-history-empty">Your daily scores appear here after you play.</p>';
    return;
  }

  history.innerHTML = state.scoreHistory.map((entry) => {
    const label = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" })
      .format(new Date(`${entry.date}T12:00:00`));
    return `<div class="score-history-row"><span>${label}</span><strong>${entry.score} pts</strong></div>`;
  }).join("");
}

function renderBadge() {
  const score = state.cumulativeScore;
  const badge = [...BADGE_LEVELS].reverse().find((level) => score >= level.minimum) ?? BADGE_LEVELS[0];
  const progress = badge.next ? Math.min(100, ((score - badge.minimum) / (badge.next - badge.minimum)) * 100) : 100;
  const tierLabel = badge.tier === "starter" ? "Starter" : `${badge.tier[0].toUpperCase()}${badge.tier.slice(1)} badge`;

  byId("badge-card").dataset.tier = badge.tier;
  byId("badge-emblem").textContent = badge.symbol;
  byId("badge-tier").textContent = tierLabel;
  byId("badge-title").textContent = badge.title;
  byId("badge-caption").textContent = badge.caption;
  byId("level-progress").style.width = `${progress}%`;
  byId("level-next").textContent = badge.next
    ? `${badge.next - score} points to ${BADGE_LEVELS.find((level) => level.minimum === badge.next).tier.replace(/^./, (letter) => letter.toUpperCase())}`
    : "Highest badge unlocked";
}

function renderScores() {
  byId("session-score").textContent = state.dayScore;
  byId("cumulative-score").textContent = state.cumulativeScore;
  renderBadge();
  renderScoreHistory();
}

function applyScoreSummary(summary) {
  state.dayScore = Number(summary.dayScore) || 0;
  state.cumulativeScore = Number(summary.cumulativeScore) || 0;
  state.scoreHistory = Array.isArray(summary.history) ? summary.history : [];
  renderScores();
  byId("score-sync-status").textContent = "Saved";
}

async function scoreRequest(method, body) {
  const response = await fetch(`/api/scores?date=${encodeURIComponent(localDateKey())}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Scores could not be saved.");
  return data;
}

async function loadScores() {
  try {
    applyScoreSummary(await scoreRequest("GET"));
  } catch (error) {
    byId("score-sync-status").textContent = "Unavailable";
  }
}

function updateScore(points) {
  if (points <= 0) return;

  const today = localDateKey();
  state.dayScore += points;
  state.cumulativeScore += points;
  const todayEntry = state.scoreHistory.find((entry) => entry.date === today);
  if (todayEntry) todayEntry.score += points;
  else state.scoreHistory.unshift({ date: today, score: points });
  renderScores();
  byId("score-sync-status").textContent = "Saving…";

  state.scoreSync = state.scoreSync
    .then(() => scoreRequest("POST", { points, date: today }))
    .then(applyScoreSummary)
    .catch(() => {
      byId("score-sync-status").textContent = "Not saved";
    });
}

function updateRound(game) {
  const counter = document.querySelector(`[data-round="${game}"]`);
  if (counter) counter.textContent = state.rounds[game];
}

function setResult(game, message, isMiss = false) {
  const result = byId(`${game}-result`);
  result.textContent = message;
  result.classList.toggle("is-miss", isMiss);
}

function clearResult(game) {
  setResult(game, "");
}

function shuffled(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function getWordMatchConfig(key) {
  return key === "assamese" ? REGIONAL_LANGUAGES[state.regionalLanguage] : WORD_MATCH_GAMES[key];
}

function updateRegionalLanguageUI() {
  const config = REGIONAL_LANGUAGES[state.regionalLanguage];
  byId("regional-language-title").textContent = config.name;
  [byId("assamese-cloud"), byId("assamese-grid")].forEach((element) => {
    element.classList.remove("assamese-text", "mizo-text", "manipuri-text", "bangla-text");
    element.classList.add(config.scriptClass);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === state.regionalLanguage));
  });
  if (window.location.hash === "#/game/assamese") {
    byId("game-window-label").textContent = `Word Fade · ${config.name}`;
  }
}

function setRegionalLanguage(language) {
  if (!REGIONAL_LANGUAGES[language] || language === state.regionalLanguage) return;
  state.regionalLanguage = language;
  updateRegionalLanguageUI();
  resetGameView("assamese");
}

function showRoute() {
  clearTimers();
  const route = window.location.hash.replace(/^#\/?/, "");
  const [, game] = route.match(/^game\/(words|numbers|symbols|listening|spatial|assamese|hindi|puzzle|some|vyasya)$/) || [];
  const isGameRoute = Boolean(game);

  byId("home-view").hidden = isGameRoute;
  byId("game-view").hidden = !isGameRoute;

  document.querySelectorAll(".game-panel").forEach((panel) => {
    const isActive = isGameRoute && panel.dataset.panel === game;
    panel.hidden = !isActive;
    panel.classList.toggle("is-active", isActive);
  });

  if (isGameRoute) {
    byId("game-window-label").textContent = gameLabels[game];
    resetGameView(game);
    if (game === "some") someEnterView();
    document.title = `${gameLabels[game]} — Drift Lab`;
  } else {
    Object.keys(gameLabels).forEach(resetGameView);
    document.title = "Drift Lab — Memory Arcade";
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

function resetGameView(game) {
  if (game === "words") {
    byId("word-cloud").innerHTML = '<span class="word-placeholder">ready when you are</span>';
    byId("word-cloud").hidden = false;
    byId("word-recall").hidden = true;
    byId("check-words").hidden = true;
    byId("start-words").hidden = false;
    byId("start-words").disabled = false;
    byId("start-words").textContent = "Start word fade";
    byId("words-instruction").textContent = "Press start, then memorize every word.";
    state.recalledWords = [];
    byId("word-answers").innerHTML = "";
    byId("word-input").value = "";
  }

  if (game === "numbers") {
    byId("number-display").hidden = false;
    byId("number-display").classList.remove("is-hiding");
    byId("number-display").textContent = "— — — — — —";
    byId("number-entry").hidden = true;
    byId("number-input").value = "";
    byId("check-number").hidden = true;
    byId("start-numbers").hidden = false;
    byId("start-numbers").disabled = false;
    byId("start-numbers").textContent = "Show me a number";
    byId("numbers-instruction").textContent = "A number appears briefly. Catch it.";
  }

  if (game === "symbols") {
    byId("symbol-stream").hidden = false;
    byId("symbol-stream").innerHTML = "<span>?</span><span>?</span><span>?</span><span>?</span>";
    byId("symbol-recall").hidden = true;
    byId("clear-symbols").hidden = true;
    byId("start-symbols").hidden = false;
    byId("start-symbols").disabled = false;
    byId("start-symbols").textContent = "Start the stream";
    byId("symbols-instruction").textContent = "Watch the stream of symbols, in order.";
    state.symbolAnswer = [];
    renderSymbolAnswer();
  }

  if (game === "listening") {
    state.listeningActive = false;
    const params = ddaParams("listening");
    if (state.listeningIndex >= state.listeningEnd || state.listeningEnd - state.listeningStart !== params.windowSize) {
      state.listeningStart = Math.floor(Math.random() * (everydayWords.length - params.windowSize + 1));
      state.listeningEnd = state.listeningStart + params.windowSize;
      state.listeningIndex = state.listeningStart;
    }
    byId("listening-progress").textContent = `${everydayWords[state.listeningStart].letter} of ${everydayWords[state.listeningEnd - 1].letter}`;
    byId("listening-status").textContent = listeningPassLabel();
    byId("listening-entry").hidden = true;
    byId("listening-input").value = "";
    byId("listening-input").disabled = false;
    byId("play-word").disabled = true;
    byId("play-word-slow").disabled = true;
    byId("check-listening").hidden = true;
    byId("start-listening").hidden = false;
    byId("start-listening").disabled = false;
    byId("start-listening").textContent = "Start listening practice";
    byId("listening-instruction").textContent = "Listen to an everyday word, then type exactly what you hear.";
  }

  if (game === "spatial") {
    byId("spatial-grid").innerHTML = buildGridCellsMarkup();
    byId("spatial-grid").classList.remove("is-recall");
    byId("check-spatial").hidden = true;
    byId("start-spatial").hidden = false;
    byId("start-spatial").disabled = false;
    byId("start-spatial").textContent = "Show me a pattern";
    byId("spatial-instruction").textContent = "A few tiles will light up. Remember where.";
    state.spatialTargets = [];
    state.spatialPicked = [];
  }

  if (game === "assamese" || game === "hindi") {
    if (game === "assamese") updateRegionalLanguageUI();
    byId(`${game}-cloud`).innerHTML = '<span class="word-placeholder">ready when you are</span>';
    byId(`${game}-cloud`).hidden = false;
    byId(`${game}-recall`).hidden = true;
    byId(`check-${game}`).hidden = true;
    byId(`hear-${game}`).hidden = true;
    byId(`start-${game}`).hidden = false;
    byId(`start-${game}`).disabled = false;
    byId(`start-${game}`).textContent = "Start word fade";
    byId(`${game}-instruction`).textContent = "Press start, then memorize the words.";
    state.wordMatch[game] = { targets: [], picked: [] };
    byId(`${game}-grid`).innerHTML = "";
    if (game === "assamese") {
      document.querySelectorAll("[data-language]").forEach((button) => { button.disabled = false; });
    }
  }

  if (game === "puzzle") {
    resetPuzzleView();
  }

  if (game === "some") {
    byId("some-analysis").hidden = true;
    byId("some-repeat").hidden = true;
    byId("some-record-status").textContent = "";
    state.some.recording = false;
    if (state.some.recognition) {
      try {
        state.some.recognition.abort();
      } catch (error) {
        state.some.recognition = null;
      }
    }
    if (state.some.recorderStream) {
      if (state.some.mediaRecorder && state.some.mediaRecorder.state !== "inactive") {
        try {
          state.some.mediaRecorder.stop();
        } catch (error) {
          state.some.mediaRecorder = null;
        }
      }
      state.some.recorderStream.getTracks().forEach((track) => track.stop());
      state.some.recorderStream = null;
    }
    updateSomeRecordUI();
  }

  clearResult(game);
}

function resetPuzzleView() {
  byId("puzzle-upload-zone").hidden = false;
  byId("puzzle-board-wrap").hidden = true;
  byId("check-puzzle").hidden = true;
  byId("new-puzzle").hidden = true;
  byId("puzzle-board").innerHTML = "";
  byId("puzzle-tray").innerHTML = "";
  byId("puzzle-instruction").textContent = "Upload a jpeg, jpg, or png photo of your own — a face, a place, a moment worth keeping.";
  if (state.puzzle.imageUrl) {
    URL.revokeObjectURL(state.puzzle.imageUrl);
  }
  state.puzzle = { imageUrl: null, placements: {}, active: false, pieceW: 0, pieceH: 0, boardW: 0, boardH: 0 };
}

async function startWordGame() {
  clearTimers();
  clearResult("words");
  const params = ddaParams("words");
  state.wordSet = shuffled(wordSets[Math.floor(Math.random() * wordSets.length)]).slice(0, params.wordCount);
  state.recalledWords = [];

  const startButton = byId("start-words");
  startButton.disabled = true;
  startButton.textContent = "Hold these words…";
  byId("words-instruction").textContent = `${params.wordCount} words. A few seconds. Read each one.`;
  byId("word-answers").innerHTML = "";
  byId("word-recall").hidden = true;
  byId("word-cloud").hidden = false;

  byId("word-cloud").innerHTML = state.wordSet
    .map((word, index) => `<span class="memory-word" style="animation-delay:${index * 90}ms">${word}</span>`)
    .join("");

  await wait(params.exposureMs);
  document.querySelectorAll(".memory-word").forEach((word, index) => {
    word.style.animationDelay = `${index * 65}ms`;
    word.classList.add("is-fading");
  });
  await wait(850);

  byId("word-cloud").hidden = true;
  byId("word-recall").hidden = false;
  byId("check-words").hidden = false;
  startButton.hidden = true;
  byId("words-instruction").textContent = "Add every word you can recover, in any order.";
  byId("word-input").focus();
}

function addRecalledWord() {
  const input = byId("word-input");
  const word = input.value.trim().toLowerCase().replace(/[^a-z'-]/g, "");
  if (!word || state.recalledWords.includes(word)) {
    input.value = "";
    return;
  }

  state.recalledWords.push(word);
  const chip = document.createElement("span");
  chip.className = "answer-chip";
  chip.textContent = word;
  byId("word-answers").append(chip);
  input.value = "";
  input.focus();
}

function checkWords() {
  addRecalledWord();
  const params = ddaParams("words");
  const total = state.wordSet.length;
  const correct = state.recalledWords.filter((word) => state.wordSet.includes(word));
  const missed = state.wordSet.filter((word) => !correct.includes(word));
  const points = correct.length * params.pointsPerWord;
  updateScore(points);
  ddaRecordOutcome("words", total ? correct.length / total : 0);

  if (missed.length === 0) {
    setResult("words", `Perfect recall — all ${total} words returned. +${points} points.`);
  } else {
    setResult(
      "words",
      `${correct.length} of ${total} remembered. The drifting words were: ${missed.join(", ")}. +${points} points.`,
      true,
    );
  }

  state.rounds.words += 1;
  updateRound("words");
  byId("check-words").hidden = true;
  byId("start-words").hidden = false;
  byId("start-words").disabled = false;
  byId("start-words").textContent = "Play another set";
}

async function startNumberGame() {
  clearTimers();
  clearResult("numbers");
  const params = ddaParams("numbers");
  state.number = Array.from({ length: params.digitCount }, () => Math.floor(Math.random() * 10)).join("");

  const startButton = byId("start-numbers");
  startButton.disabled = true;
  startButton.textContent = "Catch it…";
  byId("numbers-instruction").textContent = `Keep all ${params.digitCount} digits together.`;
  byId("number-entry").hidden = true;
  byId("number-display").hidden = false;
  byId("number-display").classList.remove("is-hiding");
  byId("number-display").textContent = state.number;

  await wait(params.exposureMs);
  byId("number-display").classList.add("is-hiding");
  await wait(350);

  byId("number-display").hidden = true;
  byId("number-entry").hidden = false;
  byId("check-number").hidden = false;
  startButton.hidden = true;
  byId("numbers-instruction").textContent = "Now type the number exactly as it appeared.";
  byId("number-input").focus();
}

function checkNumber() {
  const params = ddaParams("numbers");
  const guess = byId("number-input").value;
  const digitPattern = new RegExp(`^\\d{${state.number.length}}$`);
  if (!digitPattern.test(guess)) {
    setResult("numbers", `Enter exactly ${state.number.length} digits before checking.`, true);
    return;
  }

  const isCorrect = guess === state.number;
  updateScore(isCorrect ? params.points : 0);
  ddaRecordOutcome("numbers", isCorrect ? 1 : 0);
  setResult(
    "numbers",
    isCorrect
      ? `Caught cleanly — every digit is right. +${params.points} points.`
      : `That one slipped away. The number was ${state.number}.`,
    !isCorrect,
  );

  state.rounds.numbers += 1;
  updateRound("numbers");
  byId("number-entry").hidden = true;
  byId("check-number").hidden = true;
  byId("start-numbers").hidden = false;
  byId("start-numbers").disabled = false;
  byId("start-numbers").textContent = "Catch another number";
}

function listeningPassLabel() {
  const total = state.listeningEnd - state.listeningStart;
  return `${total} useful words, ${everydayWords[state.listeningStart].letter} to ${everydayWords[state.listeningEnd - 1].letter}.`;
}

function speakCurrentWord(rate = ddaParams("listening").speechRate) {
  if (!("speechSynthesis" in window)) {
    setResult("listening", "Audio speech is not available in this browser. Try a current version of Chrome, Edge, or Safari.", true);
    return;
  }

  const current = everydayWords[state.listeningIndex];
  if (!current || !state.listeningActive) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(current.word.replace("-", " "));
  utterance.rate = rate;
  utterance.pitch = 1;
  utterance.lang = "en-US";
  window.speechSynthesis.speak(utterance);
}

function beginListeningWord() {
  clearResult("listening");
  const current = everydayWords[state.listeningIndex];
  if (!current) return;

  state.listeningActive = true;
  byId("listening-progress").textContent = `${current.letter} of Z`;
  byId("listening-status").textContent = `Word ${state.listeningIndex - state.listeningStart + 1} of ${state.listeningEnd - state.listeningStart}. Press Listen whenever you need a repeat.`;
  byId("listening-entry").hidden = false;
  byId("listening-input").value = "";
  byId("listening-input").disabled = false;
  byId("play-word").disabled = false;
  byId("play-word-slow").disabled = false;
  byId("check-listening").hidden = false;
  byId("start-listening").hidden = true;
  byId("listening-instruction").textContent = `Everyday word beginning with ${current.letter}. Listen, then type it.`;
  byId("listening-input").focus();
  window.setTimeout(() => speakCurrentWord(), 180);
}

function startListeningGame() {
  if (!("speechSynthesis" in window)) {
    setResult("listening", "Audio speech is not available in this browser. Try a current version of Chrome, Edge, or Safari.", true);
    return;
  }

  if (!state.listeningActive && state.listeningIndex >= state.listeningEnd) {
    const params = ddaParams("listening");
    state.listeningStart = Math.floor(Math.random() * (everydayWords.length - params.windowSize + 1));
    state.listeningEnd = state.listeningStart + params.windowSize;
    state.listeningIndex = state.listeningStart;
  }
  beginListeningWord();
}

function checkListeningWord() {
  if (!state.listeningActive) return;

  const input = byId("listening-input");
  const guess = input.value.trim().toLowerCase();
  const current = everydayWords[state.listeningIndex];

  if (!guess) {
    setResult("listening", "Type the word you heard before checking.", true);
    input.focus();
    return;
  }

  const params = ddaParams("listening");
  const isCorrect = guess === current.word;
  if (isCorrect) {
    updateScore(params.points);
    setResult("listening", `Yes — “${current.word}” is exactly right. +${params.points} points.`);
  } else {
    setResult("listening", `Good try. The word was “${current.word}”. Say it once, then continue when ready.`, true);
  }
  ddaRecordOutcome("listening", isCorrect ? 1 : 0);

  state.listeningActive = false;
  state.listeningIndex += 1;
  input.disabled = true;
  byId("play-word").disabled = true;
  byId("play-word-slow").disabled = true;
  byId("check-listening").hidden = true;
  byId("start-listening").hidden = false;

  if (state.listeningIndex >= state.listeningEnd) {
    const first = everydayWords[state.listeningStart];
    const last = everydayWords[state.listeningEnd - 1];
    byId("start-listening").textContent = "Practice again";
    byId("listening-instruction").textContent = "This pass is complete. Take a pause or begin again.";
    byId("listening-status").textContent = `${last.letter} done — words ${first.letter} to ${last.letter} completed.`;
  } else {
    const next = everydayWords[state.listeningIndex];
    byId("start-listening").textContent = `Next word: ${next.letter}`;
    byId("listening-instruction").textContent = `Ready for the everyday word beginning with ${next.letter}?`;
  }
}

function buildSymbolKeypad() {
  byId("symbol-keypad").innerHTML = symbols
    .map((symbol) => `<button class="symbol-key" type="button" data-symbol="${symbol}" aria-label="Add ${symbol}">${symbol}</button>`)
    .join("");
}

async function startSymbolGame() {
  clearTimers();
  clearResult("symbols");
  const params = ddaParams("symbols");
  state.symbolSequence = Array.from({ length: params.sequenceLength }, () => symbols[Math.floor(Math.random() * symbols.length)]);
  state.symbolAnswer = [];
  renderSymbolAnswer();

  const startButton = byId("start-symbols");
  startButton.disabled = true;
  startButton.textContent = "Watch closely…";
  byId("symbols-instruction").textContent = `${params.sequenceLength} symbols are moving through the stream.`;
  byId("symbol-recall").hidden = true;
  byId("symbol-stream").hidden = false;
  byId("symbol-stream").innerHTML = state.symbolSequence.map((symbol) => `<span>${symbol}</span>`).join("");

  const streamItems = [...byId("symbol-stream").children];
  for (const item of streamItems) {
    item.classList.add("is-lit");
    await wait(params.litMs);
    item.classList.remove("is-lit");
    await wait(params.gapMs);
  }

  await wait(300);
  byId("symbol-stream").hidden = true;
  byId("symbol-recall").hidden = false;
  byId("clear-symbols").hidden = false;
  startButton.hidden = true;
  byId("symbols-instruction").textContent = `Tap the same ${params.sequenceLength} symbols in the same order.`;
  byId("symbol-keypad").querySelector("button").focus();
}

function addSymbol(symbol) {
  if (state.symbolAnswer.length >= state.symbolSequence.length) return;
  state.symbolAnswer.push(symbol);
  renderSymbolAnswer();

  if (state.symbolAnswer.length === state.symbolSequence.length) {
    checkSymbols();
  }
}

function renderSymbolAnswer() {
  const answerBox = byId("symbol-answer");
  const slotCount = state.symbolSequence.length || ddaParams("symbols").sequenceLength;
  if (answerBox.children.length !== slotCount) {
    answerBox.innerHTML = Array.from({ length: slotCount }, () => "<span></span>").join("");
  }
  [...answerBox.children].forEach((slot, index) => {
    slot.textContent = state.symbolAnswer[index] || "";
  });
}

function checkSymbols() {
  const params = ddaParams("symbols");
  const isCorrect = state.symbolAnswer.every((symbol, index) => symbol === state.symbolSequence[index]);
  updateScore(isCorrect ? params.points : 0);
  ddaRecordOutcome("symbols", isCorrect ? 1 : 0);
  setResult(
    "symbols",
    isCorrect
      ? `Sequence restored — all ${state.symbolSequence.length} symbols landed in order. +${params.points} points.`
      : `The stream was ${state.symbolSequence.join("  ")}. Try another pass.`,
    !isCorrect,
  );

  state.rounds.symbols += 1;
  updateRound("symbols");
  byId("clear-symbols").hidden = true;
  byId("start-symbols").hidden = false;
  byId("start-symbols").disabled = false;
  byId("start-symbols").textContent = "Run another stream";
}

function buildGridCellsMarkup() {
  return Array.from(
    { length: SPATIAL_GRID_SIZE },
    (_, index) => `<button class="spatial-cell" type="button" data-index="${index}" aria-label="Tile ${index + 1}"></button>`,
  ).join("");
}

async function startSpatialGame() {
  clearTimers();
  clearResult("spatial");
  const params = ddaParams("spatial");
  state.spatialTargets = shuffled(Array.from({ length: SPATIAL_GRID_SIZE }, (_, index) => index)).slice(0, params.targetCount);
  state.spatialPicked = [];

  const startButton = byId("start-spatial");
  startButton.disabled = true;
  startButton.textContent = "Watch closely…";
  byId("spatial-instruction").textContent = "Remember every highlighted tile.";
  byId("check-spatial").hidden = true;

  const grid = byId("spatial-grid");
  grid.innerHTML = buildGridCellsMarkup();
  grid.classList.remove("is-recall");

  state.spatialTargets.forEach((index) => {
    grid.children[index].classList.add("is-lit");
  });

  await wait(params.exposureMs);
  [...grid.children].forEach((cell) => cell.classList.remove("is-lit"));
  await wait(350);

  grid.classList.add("is-recall");
  byId("check-spatial").hidden = false;
  startButton.hidden = true;
  byId("spatial-instruction").textContent = "Tap the tiles that lit up, then check.";
  grid.querySelector("button").focus();
}

function toggleSpatialCell(index, cellElement) {
  if (!byId("spatial-grid").classList.contains("is-recall")) return;

  const position = state.spatialPicked.indexOf(index);
  if (position === -1) {
    state.spatialPicked.push(index);
    cellElement.classList.add("is-picked");
  } else {
    state.spatialPicked.splice(position, 1);
    cellElement.classList.remove("is-picked");
  }
}

function checkSpatial() {
  const grid = byId("spatial-grid");
  const params = ddaParams("spatial");
  const targetCount = state.spatialTargets.length;
  const correct = state.spatialPicked.filter((index) => state.spatialTargets.includes(index));
  const missed = state.spatialTargets.filter((index) => !state.spatialPicked.includes(index));
  const wrongPicks = state.spatialPicked.filter((index) => !state.spatialTargets.includes(index));
  const points = Math.max(0, correct.length * params.pointsPerTile - wrongPicks.length);
  updateScore(points);
  ddaRecordOutcome("spatial", targetCount ? correct.length / targetCount : 0);

  state.spatialTargets.forEach((index) => grid.children[index].classList.add("is-target"));
  wrongPicks.forEach((index) => grid.children[index].classList.add("is-wrong"));

  if (missed.length === 0 && wrongPicks.length === 0) {
    setResult("spatial", `Perfect map — all ${targetCount} tiles found. +${points} points.`);
  } else {
    setResult(
      "spatial",
      `${correct.length} of ${targetCount} tiles found${wrongPicks.length ? `, ${wrongPicks.length} off the mark` : ""}. +${points} points.`,
      true,
    );
  }

  grid.classList.remove("is-recall");
  state.rounds.spatial += 1;
  updateRound("spatial");
  byId("check-spatial").hidden = true;
  byId("start-spatial").hidden = false;
  byId("start-spatial").disabled = false;
  byId("start-spatial").textContent = "Run another pattern";
}

async function startWordMatchGame(key) {
  const config = getWordMatchConfig(key);
  const params = ddaParams(key);
  clearTimers();
  clearResult(key);
  state.wordMatch[key].targets = shuffled(config.pool).slice(0, params.targetCount);
  state.wordMatch[key].picked = [];

  const startButton = byId(`start-${key}`);
  startButton.disabled = true;
  startButton.textContent = "Hold these words…";
  if (key === "assamese") {
    document.querySelectorAll("[data-language]").forEach((button) => { button.disabled = true; });
  }
  byId(`${key}-instruction`).textContent = `${params.targetCount} words. A few seconds. Read each one.`;
  byId(`${key}-recall`).hidden = true;
  byId(`${key}-cloud`).hidden = false;
  byId(`check-${key}`).hidden = true;
  byId(`hear-${key}`).hidden = true;

  byId(`${key}-cloud`).innerHTML = state.wordMatch[key].targets
    .map((word, index) => `<span class="memory-word ${config.scriptClass}" style="animation-delay:${index * 90}ms">${word}</span>`)
    .join("");

  speakWordList(state.wordMatch[key].targets, config.lang);

  await wait(params.exposureMs);
  document.querySelectorAll(`#${key}-cloud .memory-word`).forEach((word, index) => {
    word.style.animationDelay = `${index * 65}ms`;
    word.classList.add("is-fading");
  });
  await wait(850);

  byId(`${key}-cloud`).hidden = true;
  byId(`${key}-recall`).hidden = false;
  byId(`check-${key}`).hidden = false;
  byId(`hear-${key}`).hidden = false;
  startButton.hidden = true;
  byId(`${key}-instruction`).textContent = `Pick the ${params.targetCount} words you just saw.`;

  const distractorPool = config.pool.filter((word) => !state.wordMatch[key].targets.includes(word));
  const distractors = shuffled(distractorPool).slice(0, Math.min(params.distractorCount, distractorPool.length));
  const gridWords = shuffled([...state.wordMatch[key].targets, ...distractors]);

  byId(`${key}-grid`).innerHTML = gridWords
    .map((word) => `<button class="word-key ${config.scriptClass}" type="button" data-word="${word}">${word}</button>`)
    .join("");
}

function toggleWordMatchWord(key, word, buttonElement) {
  if (byId(`check-${key}`).hidden) return;

  const picked = state.wordMatch[key].picked;
  const position = picked.indexOf(word);
  if (position === -1) {
    picked.push(word);
    buttonElement.classList.add("is-picked");
  } else {
    picked.splice(position, 1);
    buttonElement.classList.remove("is-picked");
  }
}

function checkWordMatch(key) {
  const { targets, picked } = state.wordMatch[key];
  const params = ddaParams(key);
  const correct = picked.filter((word) => targets.includes(word));
  const missed = targets.filter((word) => !picked.includes(word));
  const wrongPicks = picked.filter((word) => !targets.includes(word));
  const points = Math.max(0, correct.length * params.pointsPerWord - wrongPicks.length);
  updateScore(points);
  ddaRecordOutcome(key, targets.length ? correct.length / targets.length : 0);

  [...byId(`${key}-grid`).children].forEach((button) => {
    if (targets.includes(button.dataset.word)) button.classList.add("is-target");
    if (wrongPicks.includes(button.dataset.word)) button.classList.add("is-wrong");
  });

  if (missed.length === 0 && wrongPicks.length === 0) {
    setResult(key, `Perfect recognition — all ${targets.length} words spotted. +${points} points.`);
  } else {
    setResult(
      key,
      `${correct.length} of ${targets.length} words found${wrongPicks.length ? `, ${wrongPicks.length} off the mark` : ""}. +${points} points.`,
      true,
    );
  }

  state.rounds[key] += 1;
  updateRound(key);
  byId(`check-${key}`).hidden = true;
  byId(`hear-${key}`).hidden = true;
  byId(`start-${key}`).hidden = false;
  byId(`start-${key}`).disabled = false;
  byId(`start-${key}`).textContent = "Play another set";
  if (key === "assamese") {
    document.querySelectorAll("[data-language]").forEach((button) => { button.disabled = false; });
  }
}

function hearWordMatchWords(key) {
  const config = getWordMatchConfig(key);
  speakWordList(state.wordMatch[key].targets, config.lang);
}

// --- Photo puzzle (game 08) ---------------------------------------------
// Jigsaw silhouettes come from a polygon clip-path. Each cell edge carries a
// signed id: shared borders store the same id at both sides. Because the
// boundary walk of two neighbouring cells traverses their common edge in
// opposite directions, a consistent "positive id bumps left of travel" rule
// yields complementary knobs/holes — pieces genuinely interlock. 0 = the
// flat outer frame of the photo.

const PUZZLE_EDGES = [
  // [topId, rightId, bottomId, leftId] for the 10 cells, row by row
  [0, -1, 2, 0],
  [0, 3, -4, 1],
  [0, -5, 6, -3],
  [0, 7, -8, 5],
  [0, 0, 9, -7],
  [-2, 10, 0, 0],
  [4, -12, 0, -10],
  [-6, 13, 0, 12],
  [8, -14, 0, -13],
  [-9, 0, 0, 14],
];
const PUZZLE_TABS = PUZZLE_EDGES;

const puzzleDrag = { id: null };

function pieceClipPath(edgeIds) {
  const corners = [
    [0, 0],
    [100, 0],
    [100, 100],
    [0, 100],
  ];
  const points = [];

  for (let edgeIndex = 0; edgeIndex < 4; edgeIndex += 1) {
    const id = edgeIds[edgeIndex];
    const start = corners[edgeIndex];
    const end = corners[(edgeIndex + 1) % 4];
    const tx = end[0] - start[0];
    const ty = end[1] - start[1];
    const length = Math.hypot(tx, ty);
    const ux = tx / length;
    const uy = ty / length;

    if (id === 0) {
      points.push(`${end[0]}% ${end[1]}%`);
      continue;
    }

    // Left of travel = counter-clockwise normal.
    const nx = -uy;
    const ny = ux;
    const sign = id > 0 ? 1 : -1;
    const magnitude = Math.abs(id);
    const depth = (14 + (magnitude % 4) * 3) * sign;

    const pointAt = (fraction, offset) =>
      `${(start[0] + ux * length * fraction + nx * offset).toFixed(2)}% ${(start[1] + uy * length * fraction + ny * offset).toFixed(2)}%`;

    points.push(
      pointAt(0.32, 0.01),
      pointAt(0.32, depth),
      pointAt(0.68, depth),
      pointAt(0.68, 0.01),
      `${end[0]}% ${end[1]}%`,
    );
  }

  return `polygon(${points.join(", ")})`;
}

function puzzleEdgesFor(index) {
  return PUZZLE_TABS[index];
}

function buildPuzzlePiece(index, imageUrl, boardW, boardH) {
  const pieceW = state.puzzle.pieceW;
  const pieceH = state.puzzle.pieceH;
  const col = index % PUZZLE_COLS;
  const row = Math.floor(index / PUZZLE_COLS);
  const piece = document.createElement("div");
  piece.className = "puzzle-piece";
  piece.dataset.pieceId = String(index);
  piece.draggable = true;
  piece.style.width = `${pieceW}px`;
  piece.style.height = `${pieceH}px`;
  piece.style.clipPath = pieceClipPath(puzzleEdgesFor(index));
  const image = document.createElement("div");
  image.className = "puzzle-piece-image";
  image.style.backgroundImage = `url("${imageUrl}")`;
  image.style.backgroundSize = `${boardW}px ${boardH}px`;
  image.style.backgroundPosition = `-${col * pieceW}px -${row * pieceH}px`;
  piece.append(image);
  piece.addEventListener("dragstart", (event) => {
    puzzleDrag.id = piece.dataset.pieceId;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", piece.dataset.pieceId);
  });
  return piece;
}

function dropPieceIntoSlot(slot, piece) {
  const previousPlacement = state.puzzle.placements[piece.dataset.pieceId];
  if (previousPlacement !== undefined) {
    delete state.puzzle.placements[piece.dataset.pieceId];
  }
  [...slot.querySelectorAll(".puzzle-piece")].forEach((orphan) => {
    delete state.puzzle.placements[orphan.dataset.pieceId];
    orphan.remove();
  });
  slot.appendChild(piece);
  state.puzzle.placements[piece.dataset.pieceId] = Number(slot.dataset.slot);
  if (Object.keys(state.puzzle.placements).length === PUZZLE_PIECE_COUNT) {
    byId("check-puzzle").hidden = false;
  }
}

function returnPieceToTray(piece) {
  const previousPlacement = state.puzzle.placements[piece.dataset.pieceId];
  if (previousPlacement !== undefined) {
    delete state.puzzle.placements[piece.dataset.pieceId];
  }
  byId("puzzle-tray").appendChild(piece);
  byId("check-puzzle").hidden = true;
}

function handlePuzzleDrop(event) {
  event.preventDefault();
  const pieceId = event.dataTransfer.getData("text/plain") || puzzleDrag.id;
  if (!pieceId) return;
  const piece = document.querySelector(`[data-piece-id="${CSS.escape(pieceId)}"]`);
  if (!piece) return;
  const slot = event.target.closest(".puzzle-slot");
  if (slot) {
    dropPieceIntoSlot(slot, piece);
  } else if (event.target.closest("#puzzle-tray")) {
    returnPieceToTray(piece);
  }
  puzzleDrag.id = null;
}

function startPuzzleBoard(imageUrl, image) {
  const wrap = byId("puzzle-board-wrap");
  const board = byId("puzzle-board");
  const tray = byId("puzzle-tray");

  const maxBoardWidth = Math.min(wrap.clientWidth - 8 || 560, 560);
  const scale = Math.min(maxBoardWidth / image.naturalWidth, 1);
  const boardW = Math.max(250, Math.floor(image.naturalWidth * scale));
  const boardH = Math.max(100, Math.floor(image.naturalHeight * scale));
  const pieceW = Math.floor(boardW / PUZZLE_COLS);
  const pieceH = Math.floor(boardH / PUZZLE_ROWS);

  state.puzzle.pieceW = pieceW;
  state.puzzle.pieceH = pieceH;
  state.puzzle.boardW = pieceW * PUZZLE_COLS;
  state.puzzle.boardH = pieceH * PUZZLE_ROWS;
  state.puzzle.placements = {};
  state.puzzle.active = true;

  const slotsMarkup = Array.from(
    { length: PUZZLE_PIECE_COUNT },
    (_, index) => `<div class="puzzle-slot" data-slot="${index}" aria-label="Puzzle slot ${index + 1}"></div>`,
  ).join("");

  board.style.width = `${state.puzzle.boardW}px`;
  board.style.height = `${state.puzzle.boardH}px`;
  board.innerHTML = slotsMarkup;
  board.addEventListener("dragover", (event) => event.preventDefault());
  board.addEventListener("drop", handlePuzzleDrop);

  const pieces = Array.from({ length: PUZZLE_PIECE_COUNT }, (_, index) => buildPuzzlePiece(index, imageUrl, state.puzzle.boardW, state.puzzle.boardH));
  tray.innerHTML = "";
  shuffled(pieces).forEach((piece) => tray.append(piece));
  tray.addEventListener("dragover", (event) => event.preventDefault());
  tray.addEventListener("drop", handlePuzzleDrop);

  byId("puzzle-upload-zone").hidden = true;
  wrap.hidden = false;
  byId("check-puzzle").hidden = true;
  byId("new-puzzle").hidden = false;
  byId("puzzle-instruction").textContent = "Drag each of the 10 pieces into its true place, rebuilding your photo.";
}

function handlePuzzleFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!/^image\/(jpeg|jpg|png)$/i.test(file.type) && !/\.(jpe?g|png)$/i.test(file.name)) {
    setResult("puzzle", "That file is not a jpeg, jpg, or png photo. Try another.", true);
    event.target.value = "";
    return;
  }

  clearResult("puzzle");
  if (state.puzzle.imageUrl) URL.revokeObjectURL(state.puzzle.imageUrl);
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    state.puzzle.imageUrl = url;
    startPuzzleBoard(url, image);
    event.target.value = "";
  };
  image.onerror = () => {
    URL.revokeObjectURL(url);
    setResult("puzzle", "That photo could not be opened. Try a different file.", true);
  };
  image.src = url;
}

function resetPuzzleForNewPhoto() {
  resetPuzzleView();
  clearResult("puzzle");
  byId("puzzle-file").focus();
}

function checkPuzzle() {
  if (!state.puzzle.active || Object.keys(state.puzzle.placements).length !== PUZZLE_PIECE_COUNT) return;

  const board = byId("puzzle-board");
  const allCorrect = Object.entries(state.puzzle.placements).every(
    ([pieceId, slotIndex]) => Number(pieceId) === slotIndex,
  );
  const points = allCorrect ? 12 : 0;
  updateScore(points);

  [...board.querySelectorAll(".puzzle-piece")].forEach((piece) => {
    const slotIndex = Number(piece.parentElement.dataset.slot);
    piece.classList.toggle("is-correct", Number(piece.dataset.pieceId) === slotIndex);
    piece.classList.toggle("is-wrong", Number(piece.dataset.pieceId) !== slotIndex);
    piece.draggable = false;
  });

  if (allCorrect) {
    setResult("puzzle", "Every piece snapped back into place — the photo is whole again. +12 points.");
    byId("puzzle-instruction").textContent = "A perfect rebuild. Well done keeping the picture together.";
  } else {
    setResult(
      "puzzle",
      "Some pieces are still out of place — the lit borders mark the mismatches. +0 points.",
      true,
    );
    byId("puzzle-instruction").textContent = "Not quite. The photo wants a little more attention.";
  }

  state.puzzle.active = false;
  byId("check-puzzle").hidden = true;
  byId("new-puzzle").hidden = false;
  state.rounds.puzzle += 1;
  updateRound("puzzle");
}

const SOME_ALLOWED_PHONEMES = [
  "प", "ब", "म", "फ", "व", "ट", "ड", "त", "द", "न", "ल", "र", "स", "श",
  "क", "ख", "ग", "घ", "च", "छ", "ज", "झ", "ठ", "ढ", "ण", "थ", "ध", "भ", "य", "ह",
];

function someSpeechRecognitionCtor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

const someSpeechSupported = Boolean(someSpeechRecognitionCtor());

function checkSomeSupport() {
  if (someSarvamRecordingSupported() || someSpeechSupported) return;
  const button = byId("some-record");
  button.setAttribute("aria-label", "Speech recording is not supported in this browser");
  byId("some-record-status").textContent =
    "Speech recording needs a current version of Chrome or Edge on this device. You can still listen and self-practice.";
}

function pickSomeItem(tierIndex) {
  const tierConfig = SOME_TIERS[tierIndex];
  const lastId = state.some.currentItem?.id;
  const lastText = state.some.currentItem?.text;
  const focus = state.some.focusPhonemes || [];
  const recent = new Set((state.some.recentTexts || []).map((text) => normalizeSomeWord(text)));
  if (lastText) recent.delete(normalizeSomeWord(lastText));
  const fresh = (pool) => pool.filter((item) => !recent.has(normalizeSomeWord(item.text)));
  const withoutLast = tierConfig.items.filter(
    (item) => item.id !== lastId && normalizeSomeWord(item.text) !== normalizeSomeWord(lastText || ""),
  );
  const nonRepeating = fresh(withoutLast);
  const pool = nonRepeating.length ? nonRepeating : withoutLast.length ? withoutLast : tierConfig.items;
  const prioritized = focus.length ? pool.filter((item) => item.phonemes.some((phoneme) => focus.includes(phoneme))) : [];
  const candidates = prioritized.length ? prioritized : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function updateSomeLevelTrack() {
  document.querySelectorAll("#some-level-track li").forEach((item) => {
    const tierIndex = Number(item.dataset.tier);
    item.classList.toggle("is-current", tierIndex === state.some.contentTier);
    item.classList.remove("is-done");
  });
}

function renderSomeFocusTags() {
  const container = byId("some-focus-tags");
  const focus = state.some.focusPhonemes || [];
  if (!focus.length) {
    container.innerHTML = '<span class="some-empty">Practice a little to see your focus sounds.</span>';
    return;
  }
  container.innerHTML = focus
    .map((phoneme) => `<span class="some-chip is-focus hindi-text">${phoneme}</span>`)
    .join("");
}

function someSarvamRecordingSupported() {
  return Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== "undefined";
}

function updateSomeRecordUI() {
  const button = byId("some-record");
  const label = byId("some-record-label");
  button.classList.toggle("is-recording", state.some.recording);
  label.textContent = state.some.recording ? "Stop" : "Record";
  button.setAttribute("aria-pressed", String(state.some.recording));
  button.disabled = !(someSarvamRecordingSupported() || someSpeechSupported);
}

function renderSomeItem(item, tierIndex = state.some.contentTier) {
  const tierConfig = SOME_TIERS[tierIndex];
  state.some.contentTier = tierIndex;
  state.some.currentItem = item;
  someRememberText(item.text);
  state.some.wordTimestamps = [];
  state.some.revisionCount = 0;
  state.some.lastWordCount = 0;
  state.some.lastWordSeen = "";
  state.some.liveTranscript = "";

  byId("some-target-kicker").textContent = item.kicker || tierConfig.kicker;
  byId("some-target-text").textContent = item.text;
  const focusSounds = item.phonemes.length ? `Focus sounds: ${item.phonemes.join(", ")}` : "";
  byId("some-target-focus").textContent = item.focus || focusSounds;
  byId("some-instruction").textContent = "Press play, listen carefully, then record yourself saying it back.";
  byId("some-record-status").textContent = "";
  byId("some-analysis").hidden = true;
  byId("some-repeat").hidden = true;
  byId("some-adaptive-note").hidden = true;
  clearResult("some");
  updateSomeRecordUI();
  updateSomeLevelTrack();
}

function someRememberText(text) {
  if (!text) return;
  state.some.recentTexts = [text, ...state.some.recentTexts.filter((seen) => seen !== text)].slice(0, 16);
}

function someAcceptGatewaySet(data, tierIndex) {
  const tierConfig = SOME_TIERS[tierIndex];
  if (!Array.isArray(data?.items)) return [];
  return data.items
    .filter((item) => item?.text)
    .map((item) => ({
      id: item.id || `g-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: item.text,
      phonemes: Array.isArray(item.phonemes) ? item.phonemes : [],
      kicker: item.kicker || tierConfig.kicker,
      focus: item.focus || "",
      language: item.language || state.some.language,
      source: item.source || "gateway",
      tier: tierIndex,
    }));
}

function someFetchGatewaySet(tierIndex) {
  state.some.gatewayBusy = true;
  return fetch("/api/some/set", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language: state.some.language, tier: tierIndex, recent: state.some.recentTexts }),
  })
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error("set"))))
    .then((data) => {
      state.some.gatewayQueue.push(...someAcceptGatewaySet(data, tierIndex));
    })
    .catch(() => {})
    .finally(() => {
      state.some.gatewayBusy = false;
    });
}

function someTakeQueuedItem(tierIndex) {
  const recent = new Set(state.some.recentTexts.map((text) => normalizeSomeWord(text)));
  state.some.gatewayQueue = state.some.gatewayQueue.filter(
    (item) => item.tier !== tierIndex || !recent.has(normalizeSomeWord(item.text)),
  );
  const index = state.some.gatewayQueue.findIndex((item) => item.tier === tierIndex);
  if (index === -1) return null;
  const [item] = state.some.gatewayQueue.splice(index, 1);
  return item;
}

function someShowCoachNote(item) {
  if (!item.focus) return;
  const note = byId("some-adaptive-note");
  if (item.source === "gateway") {
    note.textContent = `Fresh combination from the AI coach: ${item.focus}`;
  } else if (item.source === "sarvam") {
    note.textContent = `Adapted by Sarvam based on your last attempt: ${item.focus}`;
  } else {
    return;
  }
  note.hidden = false;
}

function someLoadNextItem() {
  const tierIndex = state.some.nextContentTier;
  state.some.nextContentTier = (tierIndex + 1) % SOME_TIERS.length;
  const tierConfig = SOME_TIERS[tierIndex];

  if (state.some.loadingNext) return;
  state.some.loadingNext = true;
  byId("some-instruction").textContent = "Your AI coach is picking a fresh set of exercises…";
  byId("some-record-status").textContent = "";

  const useTierFallback = () => {
    if (state.some.language !== "hi-IN") {
      byId("some-instruction").textContent =
        "The coach could not prepare a new exercise just now. Please try again in a moment.";
      state.some.loadingNext = false;
      return;
    }
    state.some.loadingNext = false;
    renderSomeItem(pickSomeItem(tierIndex), tierIndex);
  };

  const useCoachFallback = () => {
    const recent = new Set(state.some.recentTexts.map((text) => normalizeSomeWord(text)));
    return Promise.resolve(state.some.syncPromise)
      .catch(() => {})
      .then(() =>
        fetch("/api/some/coach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: state.some.language, tier: tierIndex }),
        }),
      )
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("coach"))))
      .then((data) => {
        const item = data?.item;
        state.some.loadingNext = false;
        if (item?.text && !recent.has(normalizeSomeWord(item.text))) {
          renderSomeItem(
            {
              id: item.id,
              text: item.text,
              phonemes: Array.isArray(item.phonemes) ? item.phonemes : [],
              kicker: item.kicker || tierConfig.kicker,
              focus: item.focus || "",
              language: item.language || state.some.language,
              source: item.source,
            },
            tierIndex,
          );
          if (item.source === "sarvam" && item.focus) {
            const note = byId("some-adaptive-note");
            note.textContent = `Adapted by Sarvam based on your last attempt: ${item.focus}`;
            note.hidden = false;
          }
        } else {
          useTierFallback();
        }
      })
      .catch(useTierFallback);
  };

  const queued = someTakeQueuedItem(tierIndex);
  if (queued) {
    state.some.loadingNext = false;
    renderSomeItem(queued, tierIndex);
    someShowCoachNote(queued);
    return;
  }

  Promise.resolve(state.some.syncPromise)
    .catch(() => {})
    .then(() => someFetchGatewaySet(tierIndex))
    .then(() => {
      const item = someTakeQueuedItem(tierIndex);
      state.some.loadingNext = false;
      if (item) {
        renderSomeItem(item, tierIndex);
        someShowCoachNote(item);
      } else {
        return useCoachFallback();
      }
    })
    .catch(useCoachFallback);
}

async function someFetchSpeech(item, slow) {
  const language = item.language || state.some.language;
  const cacheKey = `${item.id}|${language}|${slow ? "slow" : "normal"}`;
  let source = state.some.audioCache[cacheKey];

  if (!source) {
    const response = await fetch("/api/some/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: item.text, language, slow }),
    });
    if (!response.ok) throw new Error("tts");
    const data = await response.json();
    if (!data?.audio) throw new Error("tts");
    source = `data:${data.mime || "audio/wav"};base64,${data.audio}`;
    state.some.audioCache[cacheKey] = source;
  }

  if (!state.some.audio) {
    state.some.audio = new Audio();
  }
  state.some.audio.src = source;
  await state.some.audio.play();
}

async function somePlayTarget(rate = 0.9) {
  if (!state.some.currentItem) return;
  try {
    await someFetchSpeech(state.some.currentItem, rate < 1);
  } catch (error) {
    speakText(state.some.currentItem.text, [state.some.currentItem.language || state.some.language], rate);
  }
}

async function someProgressRequest(method, body) {
  const response = await fetch("/api/some", {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Speech practice progress could not be saved.");
  return data;
}

function applySomeProgress(progress, applyLanguage = true) {
  const tier = Number.isInteger(progress.tier) ? progress.tier : 0;
  state.some.tier = Math.max(0, Math.min(SOME_TIERS.length - 1, tier));
  state.some.phonemeStats = progress.phonemeStats || {};
  state.some.focusPhonemes = Array.isArray(progress.focusPhonemes) ? progress.focusPhonemes : [];
  state.some.totalSessions = Number.isInteger(progress.totalSessions) ? progress.totalSessions : 0;
  if (applyLanguage && typeof progress.language === "string" && progress.language) {
    state.some.language = progress.language;
    byId("some-language").value = progress.language;
  }
  updateSomeLevelTrack();
  renderSomeFocusTags();
}

async function someLoadProgress() {
  try {
    applySomeProgress(await someProgressRequest("GET"));
  } catch (error) {
    renderSomeFocusTags();
  }
}

async function someSyncAttempt(metrics) {
  const request = someProgressRequest("POST", {
    itemId: metrics.itemId,
    tier: metrics.tier,
    language: metrics.language || state.some.language,
    text: metrics.text || state.some.currentItem?.text || "",
    phonemes: metrics.phonemes,
    accuracy: metrics.accuracy,
    wpm: metrics.wpm,
    avgGapSec: metrics.avgGapSec,
    fluencyScore: metrics.fluencyScore,
    fumbleCount: metrics.fumbleCount,
    missed: metrics.missed,
    substituted: metrics.substituted,
  });
  state.some.syncPromise = request;
  try {
    applySomeProgress(await request, false);
  } catch (error) {
    byId("some-result").textContent += " (Progress will sync again on your next visit.)";
  }
}

function someEnterView() {
  someLoadProgress().then(() => {
    state.some.nextContentTier = state.some.totalSessions % SOME_TIERS.length;
    someLoadNextItem();
  });
}

function normalizeSomeWord(word) {
  return word.replace(/[।,.!?…"'“”:;()]/g, "").replace(/\u093C/g, "").trim();
}

function someRecognitionDifference(transcript) {
  const targetWords = state.some.currentItem.text.split(/\s+/).map(normalizeSomeWord).filter(Boolean);
  const saidWords = transcript.split(/\s+/).map(normalizeSomeWord).filter(Boolean);
  const alignment = someAlignWords(targetWords, saidWords);
  return alignment.missed.length + alignment.substituted.length + alignment.extra.length;
}

function someApplyRecognitionFallback(transcript) {
  const targetWords = state.some.currentItem.text.split(/\s+/).map(normalizeSomeWord);

  let result = transcript;

  if (targetWords.includes("पानी")) {
    result = result
      .split(/(\s+)/)
      .map((token) => (normalizeSomeWord(token) === "अपनी" ? token.replace("अपनी", "पानी") : token))
      .join("");
  }

  if (targetWords.includes("बल")) {
    result = result
      .split(/(\s+)/)
      .map((token) => (normalizeSomeWord(token) === "बाल" ? token.replace("बाल", "बल") : token))
      .join("");
  }

  return result;
}

function someAlignWords(targetWords, saidWords) {
  const targetCount = targetWords.length;
  const saidCount = saidWords.length;
  const distances = Array.from({ length: targetCount + 1 }, () => new Array(saidCount + 1).fill(0));
  for (let i = 0; i <= targetCount; i += 1) distances[i][0] = i;
  for (let j = 0; j <= saidCount; j += 1) distances[0][j] = j;

  for (let i = 1; i <= targetCount; i += 1) {
    for (let j = 1; j <= saidCount; j += 1) {
      distances[i][j] =
        targetWords[i - 1] === saidWords[j - 1]
          ? distances[i - 1][j - 1]
          : 1 + Math.min(distances[i - 1][j], distances[i][j - 1], distances[i - 1][j - 1]);
    }
  }

  const matches = [];
  const missed = [];
  const substituted = [];
  const extra = [];
  let i = targetCount;
  let j = saidCount;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && targetWords[i - 1] === saidWords[j - 1]) {
      matches.push(targetWords[i - 1]);
      i -= 1;
      j -= 1;
    } else if (i > 0 && j > 0 && distances[i][j] === distances[i - 1][j - 1] + 1) {
      substituted.push({ expected: targetWords[i - 1], said: saidWords[j - 1] });
      i -= 1;
      j -= 1;
    } else if (i > 0 && distances[i][j] === distances[i - 1][j] + 1) {
      missed.push(targetWords[i - 1]);
      i -= 1;
    } else {
      extra.push(saidWords[j - 1]);
      j -= 1;
    }
  }

  return { matches: matches.reverse(), missed: missed.reverse(), substituted: substituted.reverse(), extra: extra.reverse() };
}

function someRateScore(wpm) {
  if (!Number.isFinite(wpm) || wpm <= 0) return 0;
  const idealLow = 50;
  const idealHigh = 130;
  if (wpm >= idealLow && wpm <= idealHigh) return 100;
  const distance = wpm < idealLow ? idealLow - wpm : wpm - idealHigh;
  return Math.max(0, 100 - distance * 2);
}

function someGapScore(avgGapSec) {
  if (avgGapSec == null) return 70;
  if (avgGapSec <= 0.9) return 100;
  return Math.max(0, 100 - (avgGapSec - 0.9) * 40);
}

function someFluencyScore({ accuracy, wpm, avgGapSec, fumbleCount }) {
  const rate = someRateScore(wpm);
  const gap = someGapScore(avgGapSec);
  const fumblePenalty = Math.min(40, fumbleCount * 10);
  const raw = accuracy * 0.5 + rate * 0.3 + gap * 0.2 - fumblePenalty;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

function someFluencyLabel(score) {
  if (score >= 80) return "Smooth";
  if (score >= 60) return "Good, minor pauses";
  if (score >= 40) return "Choppy";
  return "Needs support";
}

const SOME_LONG_PAUSE_SEC = 1.2;

function someAnalyzeAttempt(saidText, durationSec, gaps = []) {
  const item = state.some.currentItem;
  const targetWords = item.text.split(/\s+/).map(normalizeSomeWord).filter(Boolean);
  const saidWords = saidText.split(/\s+/).map(normalizeSomeWord).filter(Boolean);
  const alignment = someAlignWords(targetWords, saidWords);
  const accuracy = targetWords.length ? Math.round((alignment.matches.length / targetWords.length) * 100) : 0;
  const wpm = Math.round((saidWords.length / durationSec) * 60);

  const avgGapSec = gaps.length ? gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length : null;
  const pauseFumbles = gaps.filter((gap) => gap > SOME_LONG_PAUSE_SEC).length;
  const fumbleCount = alignment.extra.length + state.some.revisionCount + pauseFumbles;
  const fluencyScore = someFluencyScore({ accuracy, wpm, avgGapSec, fumbleCount });

  return {
    itemId: item.id,
    tier: state.some.tier,
    text: item.text,
    language: item.language || state.some.language,
    phonemes: item.phonemes.filter((phoneme) => SOME_ALLOWED_PHONEMES.includes(phoneme)),
    accuracy,
    wpm,
    durationSec,
    transcript: saidText,
    avgGapSec,
    fumbleCount,
    fluencyScore,
    fluencyLabel: someFluencyLabel(fluencyScore),
    missed: alignment.missed,
    substituted: alignment.substituted,
  };
}

function someRenderAnalysis(metrics) {
  state.rounds.some += 1;
  updateRound("some");

  byId("some-analysis").hidden = false;
  byId("some-repeat").hidden = false;
  byId("some-metric-accuracy").textContent = `${metrics.accuracy}%`;
  byId("some-metric-rate").textContent = Number.isFinite(metrics.wpm) ? `${metrics.wpm} wpm` : "—";
  byId("some-metric-gap").textContent = metrics.avgGapSec != null ? `${metrics.avgGapSec.toFixed(1)}s` : "—";
  byId("some-metric-fumble").textContent = String(metrics.fumbleCount);
  byId("some-metric-fluency").textContent = metrics.fluencyLabel;
  byId("some-metric-duration").textContent =
    Number.isFinite(metrics.durationSec) && metrics.durationSec > 0 ? `${metrics.durationSec.toFixed(1)}s` : "—";
  byId("some-metric-transcript").textContent = metrics.transcript || "—";
  byId("some-adaptive-note").hidden = true;

  const chips = [];
  metrics.missed.forEach((word) => chips.push(`<span class="some-chip is-missed hindi-text">missed · ${word}</span>`));
  metrics.substituted.forEach((pair) =>
    chips.push(`<span class="some-chip is-substituted hindi-text">${pair.expected} → ${pair.said}</span>`),
  );
  byId("some-word-review").innerHTML = chips.length
    ? chips.join("")
    : '<span class="some-chip is-good hindi-text">Every word matched. Well said.</span>';

  setResult(
    "some",
    metrics.accuracy >= 80
      ? "Clear and accurate. Ready for the next one."
      : metrics.accuracy >= 50
        ? "Good attempt. Listen again and try once more if you like."
        : "Let's slow down and try that again together.",
    metrics.accuracy < 50,
  );

  someSyncAttempt(metrics);
}

function someHandleRecognitionError(event) {
  const messages = {
    "no-speech": "No speech was heard. Try again a little closer to the microphone.",
    "audio-capture": "No microphone was found on this device.",
    "not-allowed": "Microphone access was blocked. Allow microphone access in your browser settings.",
  };
  byId("some-record-status").textContent = messages[event.error] || "Recording could not continue. Please try again.";
}

function someHandleRecognitionResult(event) {
  let transcript = "";
  for (let index = 0; index < event.results.length; index += 1) {
    const alternatives = Array.from(event.results[index]);
    const bestMatch = alternatives.reduce((best, candidate) =>
      someRecognitionDifference(candidate.transcript) < someRecognitionDifference(best.transcript) ? candidate : best,
    );
    transcript += bestMatch.transcript;
  }
  transcript = someApplyRecognitionFallback(transcript);
  const words = transcript.trim().split(/\s+/).filter(Boolean);
  const previousCount = state.some.lastWordCount;

  if (words.length > previousCount) {
    for (let index = previousCount; index < words.length; index += 1) {
      state.some.wordTimestamps.push(performance.now());
    }
  } else if (words.length < previousCount) {
    state.some.revisionCount += 1;
  } else if (words.length > 0 && words[words.length - 1] !== state.some.lastWordSeen) {
    state.some.revisionCount += 1;
  }

  state.some.lastWordCount = words.length;
  state.some.lastWordSeen = words[words.length - 1] || "";
  state.some.liveTranscript = transcript;
  byId("some-record-status").textContent = transcript ? `Hearing: "${transcript}"` : "Listening…";
}

function someFinishRecording() {
  state.some.recording = false;
  updateSomeRecordUI();

  const durationSec = Math.max(0.3, (performance.now() - state.some.startedAt) / 1000);
  const said = (state.some.liveTranscript || "").trim();

  if (!said) {
    byId("some-record-status").textContent = "No speech detected. Press Record and try again.";
    return;
  }

  const gaps = [];
  for (let index = 1; index < state.some.wordTimestamps.length; index += 1) {
    gaps.push((state.some.wordTimestamps[index] - state.some.wordTimestamps[index - 1]) / 1000);
  }

  byId("some-record-status").textContent = "Analyzing…";
  someRenderAnalysis(someAnalyzeAttempt(said, durationSec, gaps));
}

async function someFinishSarvamRecording(blob) {
  state.some.recording = false;
  updateSomeRecordUI();
  const durationSec = Math.max(0.3, (performance.now() - state.some.startedAt) / 1000);
  byId("some-record-status").textContent = "Analyzing…";

  const form = new FormData();
  form.set("audio", blob, "speech.webm");
  form.set("language", state.some.currentItem?.language || state.some.language);

  try {
    const response = await fetch("/api/some/stt", { method: "POST", body: form });
    if (!response.ok) throw new Error("stt");
    const data = await response.json();
    const said = (data.transcript || "").trim();

    if (!said) {
      byId("some-record-status").textContent = "No speech detected. Press Record and try again.";
      return;
    }

    const words = Array.isArray(data.words) ? data.words : [];
    const gaps = [];
    let previousEnd = null;
    for (const word of words) {
      if (word.start != null && previousEnd != null && word.start >= previousEnd) {
        gaps.push(word.start - previousEnd);
      }
      if (word.end != null) previousEnd = word.end;
    }

    byId("some-record-status").textContent = `Hearing: "${said}"`;
    someRenderAnalysis(someAnalyzeAttempt(said, durationSec, gaps));
  } catch (error) {
    if (someSpeechSupported) {
      state.some.preferWebkit = true;
      byId("some-record-status").textContent =
        "Could not analyze the recording. Press Record to try again with your browser's listener.";
    } else {
      byId("some-record-status").textContent =
        "The recording could not be understood. Please check your connection and try again.";
    }
  }
}

function someStartSarvamRecording() {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") return false;

  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((stream) => {
      const recorder = new MediaRecorder(stream);
      state.some.recorderStream = stream;
      state.some.recorderChunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) state.some.recorderChunks.push(event.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        state.some.recorderStream = null;
        state.some.mediaRecorder = null;
        const blob = new Blob(state.some.recorderChunks, { type: recorder.mimeType || "audio/webm" });
        state.some.recorderChunks = [];
        if (blob.size > 0) someFinishSarvamRecording(blob);
      };
      state.some.mediaRecorder = recorder;
      recorder.start();
    })
    .catch(() => {
      state.some.recording = false;
      updateSomeRecordUI();
      byId("some-record-status").textContent = "Could not start the microphone. Please try again.";
    });
  return true;
}

function someStartRecording() {
  if (!state.some.currentItem || state.some.recording) return;
  clearResult("some");
  byId("some-analysis").hidden = true;

  state.some.recording = true;
  state.some.startedAt = performance.now();
  state.some.wordTimestamps = [];
  state.some.revisionCount = 0;
  state.some.lastWordCount = 0;
  state.some.lastWordSeen = "";
  state.some.liveTranscript = "";
  updateSomeRecordUI();
  byId("some-record-status").textContent = "Listening… speak now.";

  if (!state.some.preferWebkit && someStartSarvamRecording()) return;

  const Recognition = someSpeechRecognitionCtor();
  if (!Recognition) {
    state.some.recording = false;
    updateSomeRecordUI();
    byId("some-record-status").textContent =
      "Listening needs either a network connection or a current version of Chrome or Edge on this device.";
    return;
  }

  const recognition = new Recognition();
  recognition.lang = state.some.currentItem.language || state.some.language || "hi-IN";
  recognition.interimResults = true;
  recognition.maxAlternatives = 5;
  recognition.continuous = false;
  recognition.onresult = someHandleRecognitionResult;
  recognition.onerror = someHandleRecognitionError;
  recognition.onend = someFinishRecording;
  state.some.recognition = recognition;

  try {
    recognition.start();
  } catch (error) {
    state.some.recording = false;
    updateSomeRecordUI();
    byId("some-record-status").textContent = "Could not start the microphone. Please try again.";
  }
}

function someStopRecording() {
  if (!state.some.recording) return;
  if (state.some.mediaRecorder && state.some.mediaRecorder.state !== "inactive") {
    state.some.mediaRecorder.stop();
  } else if (state.some.recognition) {
    state.some.recognition.stop();
  }
}

function resetSession() {
  clearTimers();
  state.rounds = { words: 1, numbers: 1, symbols: 1, listening: 1, spatial: 1, assamese: 1, hindi: 1, puzzle: 1, some: 1 };
  state.dda.profile = ddaCreateProfile();
  ddaRenderAllLevels();
  ddaScheduleSync();
  Object.keys(state.rounds).forEach((game) => {
    updateRound(game);
    resetGameView(game);
  });
}

async function askHelper(event) {
  event.preventDefault();
  const questionInput = byId("helper-question");
  const answerBox = byId("helper-answer");
  const submitButton = byId("ask-helper");
  const question = questionInput.value.trim();

  if (!question) {
    answerBox.hidden = false;
    answerBox.classList.add("is-error");
    answerBox.textContent = "Please write a question first.";
    questionInput.focus();
    return;
  }

  window.speechSynthesis?.cancel();
  submitButton.disabled = true;
  submitButton.textContent = "Thinking briefly…";
  answerBox.hidden = false;
  answerBox.classList.remove("is-error");
  answerBox.textContent = "Finding the clearest short answer…";

  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "The helper could not answer right now.");
    }

    answerBox.textContent = data.answer;
    if (state.voiceReplyEnabled) speakAnswer(data.answer);
  } catch (error) {
    answerBox.classList.add("is-error");
    answerBox.textContent = error instanceof Error
      ? error.message
      : "The helper could not answer right now. Please try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Ask clearly";
  }
}

function updateVoiceToggle() {
  const toggle = byId("voice-toggle");
  toggle.classList.toggle("is-on", state.voiceReplyEnabled);
  toggle.setAttribute("aria-pressed", String(state.voiceReplyEnabled));
  toggle.setAttribute(
    "aria-label",
    state.voiceReplyEnabled ? "Turn off read-aloud for answers" : "Turn on read-aloud for answers",
  );
}

function detectSpeechLang(text) {
  if (/[ঀ-৿]/.test(text)) return LANG_ASSAMESE;
  if (/[ऀ-ॿ]/.test(text)) return LANG_HINDI;
  return LANG_ENGLISH;
}

// Almost no browser/OS ships a dedicated Assamese ("as-IN") voice, so LANG_ASSAMESE
// alone frequently resolves to no voice at all. Widen the search to nearby Indian-
// language voices so the text is still read aloud instead of silently failing.
const SPEECH_FALLBACK_LANGS = ["hi-IN", "en-IN", "en-US"];

function pickVoiceForLang(langCandidates) {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  for (const lang of [...langCandidates, ...SPEECH_FALLBACK_LANGS]) {
    const exact = voices.find((voice) => voice.lang?.toLowerCase() === lang.toLowerCase());
    if (exact) return exact;
    const prefixed = voices.find((voice) => voice.lang?.toLowerCase().startsWith(lang.split("-")[0].toLowerCase()));
    if (prefixed) return prefixed;
  }

  return voices.find((voice) => voice.default) || voices[0];
}

function speakText(text, langCandidates, rate = 0.95) {
  if (!("speechSynthesis" in window) || !text) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = 1;

  const voice = pickVoiceForLang(langCandidates);
  if (voice) {
    // Match utterance.lang to the voice we actually found. Setting it to an
    // unsupported code (e.g. "as-IN") with no matching voice makes most
    // speech engines fail silently instead of falling back audibly.
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = langCandidates[0];
  }

  window.speechSynthesis.speak(utterance);
}

function speakWordList(words, langCandidates) {
  if (!words.length) return;
  speakText(words.join(", "), langCandidates, 0.8);
}

function speakAnswer(text) {
  if (!text) return;
  speakText(text, detectSpeechLang(text));
}

function toggleVoiceReply() {
  state.voiceReplyEnabled = !state.voiceReplyEnabled;
  updateVoiceToggle();

  if (!state.voiceReplyEnabled) {
    window.speechSynthesis?.cancel();
    return;
  }

  const answerBox = byId("helper-answer");
  if (!answerBox.hidden && !answerBox.classList.contains("is-error")) {
    speakAnswer(answerBox.textContent);
  }
}

function checkVoiceSupport() {
  if (!("speechSynthesis" in window)) {
    const toggle = byId("voice-toggle");
    toggle.disabled = true;
    toggle.setAttribute("aria-label", "Read-aloud is not supported in this browser");
  }
}

function setMedicationStatus(message) {
  byId("medication-status").textContent = message;
}

function formatMedicationTime(value) {
  const [hours, minutes] = value.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit" }).format(date);
}

function renderMedicationTasks() {
  const list = byId("medication-list");
  list.innerHTML = "";

  if (state.medicationTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "task-empty";
    empty.textContent = "No tasks.";
    list.append(empty);
    return;
  }

  state.medicationTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;

    const toggle = document.createElement("button");
    toggle.className = "task-toggle";
    toggle.type = "button";
    toggle.dataset.taskAction = "toggle";
    toggle.dataset.taskId = task.id;
    toggle.setAttribute("aria-pressed", String(task.completed));
    toggle.setAttribute("aria-label", task.completed ? `Mark ${task.name} as not taken` : `Mark ${task.name} as taken`);
    toggle.textContent = task.completed ? "✓" : "";

    const name = document.createElement("span");
    name.className = "task-name";
    name.textContent = task.name;

    const time = document.createElement("time");
    time.className = "task-time";
    time.dateTime = task.medicationTime;
    time.textContent = formatMedicationTime(task.medicationTime);

    const remove = document.createElement("button");
    remove.className = "task-delete";
    remove.type = "button";
    remove.dataset.taskAction = "delete";
    remove.dataset.taskId = task.id;
    remove.setAttribute("aria-label", `Delete ${task.name}`);
    remove.textContent = "×";

    item.append(toggle, name, time, remove);
    list.append(item);
  });
}

async function medicationRequest(method, body) {
  const response = await fetch("/api/medications", {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Tasks are unavailable right now.");
  return data;
}

async function loadMedicationTasks() {
  setMedicationStatus("Loading…");
  try {
    const data = await medicationRequest("GET");
    state.medicationTasks = data.tasks;
    renderMedicationTasks();
    setMedicationStatus("");
  } catch (error) {
    setMedicationStatus(error instanceof Error ? error.message : "Tasks are unavailable right now.");
  }
}

async function addMedicationTask(event) {
  event.preventDefault();
  const nameInput = byId("medication-name");
  const timeInput = byId("medication-time");
  const submitButton = byId("add-medication");
  submitButton.disabled = true;
  setMedicationStatus("");

  try {
    const data = await medicationRequest("POST", {
      name: nameInput.value.trim(),
      medicationTime: timeInput.value,
    });
    state.medicationTasks.push(data.task);
    state.medicationTasks.sort((first, second) => first.medicationTime.localeCompare(second.medicationTime));
    renderMedicationTasks();
    nameInput.value = "";
    timeInput.value = "";
    nameInput.focus();
  } catch (error) {
    setMedicationStatus(error instanceof Error ? error.message : "Task could not be added.");
  } finally {
    submitButton.disabled = false;
  }
}

async function handleMedicationAction(event) {
  const button = event.target.closest("[data-task-action]");
  if (!button) return;
  const task = state.medicationTasks.find((item) => item.id === button.dataset.taskId);
  if (!task) return;

  button.disabled = true;
  setMedicationStatus("");
  try {
    if (button.dataset.taskAction === "toggle") {
      const data = await medicationRequest("PATCH", { id: task.id, completed: !task.completed });
      state.medicationTasks = state.medicationTasks.map((item) => item.id === task.id ? data.task : item);
    } else {
      await medicationRequest("DELETE", { id: task.id });
      state.medicationTasks = state.medicationTasks.filter((item) => item.id !== task.id);
    }
    renderMedicationTasks();
  } catch (error) {
    setMedicationStatus(error instanceof Error ? error.message : "Task could not be updated.");
    button.disabled = false;
  }
}

// ---------- Diet Planner ----------

const DIET_QUESTIONS = [
  {
    key: "condition",
    title: "Which cognitive condition are you or your loved one facing?",
    options: [
      { value: "alzheimers", label: "Alzheimer's disease" },
      { value: "dementia", label: "Dementia (other types)" },
      { value: "parkinsons", label: "Parkinson's disease" },
      { value: "stroke", label: "Stroke recovery" },
      { value: "mci", label: "Mild cognitive impairment / memory loss" },
      { value: "none", label: "No diagnosis — general brain health" },
    ],
  },
  {
    key: "history",
    title: "Do you have any past or ongoing medical conditions?",
    options: [
      { value: "diabetes", label: "Diabetes / high blood sugar" },
      { value: "hypertension", label: "High blood pressure / heart condition" },
      { value: "kidney", label: "Kidney-related condition" },
      { value: "thyroid", label: "Thyroid disorder" },
      { value: "none", label: "None of these" },
    ],
  },
  {
    key: "water",
    title: "How much water do you drink on an average day?",
    options: [
      { value: "low", label: "Less than 4 glasses (under 1 litre)" },
      { value: "moderate", label: "4 to 7 glasses (1–2 litres)" },
      { value: "good", label: "8 or more glasses (2+ litres)" },
    ],
  },
  {
    key: "swallowing",
    title: "How is your swallowing ability?",
    options: [
      { value: "normal", label: "Normal — I can eat most foods" },
      { value: "soft", label: "Soft foods are easier and safer for me" },
      { value: "difficulty", label: "I have difficulty — I need mashed or liquid food" },
    ],
  },
  {
    key: "medication",
    title: "Do you take any of these medicines regularly?",
    options: [
      { value: "bloodThinners", label: "Blood thinners (warfarin, aspirin, etc.)" },
      { value: "diabetesMeds", label: "Diabetes medicines" },
      { value: "bpMeds", label: "Blood pressure medicines" },
      { value: "parkinsonsMeds", label: "Parkinson's medicines (e.g. levodopa)" },
      { value: "none", label: "None of these" },
    ],
  },
  {
    key: "appetite",
    title: "How is your appetite these days?",
    options: [
      { value: "low", label: "Low — I often skip meals" },
      { value: "normal", label: "Normal — I eat regularly" },
      { value: "high", label: "Good — I feel hungry often" },
    ],
  },
  {
    key: "chewing",
    title: "How is your chewing ability?",
    options: [
      { value: "normal", label: "Normal — I chew comfortably" },
      { value: "slow", label: "Slow — I need well-cooked, tender food" },
      { value: "poor", label: "Poor — I mostly manage mashed or minced food" },
    ],
  },
];

const DIET_CONDITION_GUIDANCE = {
  alzheimers: {
    focus: "Antioxidant-rich meals with omega-3 fish, colourful local vegetables and steady hydration to support memory.",
    notes: [
      "Serve fish (local river fish like rohu or puthi) 2–3 times a week for omega-3.",
      "Add a small pinch of turmeric with black pepper to dals and curries daily.",
      "Offer berries, amla or seasonal local fruit as snacks to fight oxidative stress.",
    ],
  },
  dementia: {
    focus: "Simple, familiar, easy-to-recognise meals served at fixed times to reduce confusion and support brain health.",
    notes: [
      "Keep meal times consistent every day — routine reduces anxiety.",
      "Serve one-pot meals like khichdi and dal-rice that are easy to identify.",
      "Include walnuts (soaked overnight) and seasonal fruit as finger snacks.",
    ],
  },
  parkinsons: {
    focus: "Fibre-rich meals with plenty of fluids to ease constipation, and protein spread across the day.",
    notes: [
      "Take Parkinson's medicine 30–45 minutes before meals if advised, as protein can affect absorption.",
      "Include fibre from local vegetables, oats and whole-grain rice to prevent constipation.",
      "Drink warm water or light herbal tea through the day.",
    ],
  },
  stroke: {
    focus: "Heart-friendly, low-salt meals rich in potassium and lean protein to support recovery.",
    notes: [
      "Cook with very little salt; flavour with ginger, garlic, lemon and local herbs instead.",
      "Include bananas, potatoes and local greens for potassium.",
      "Choose steamed, boiled or lightly stir-fried food over deep-fried snacks.",
    ],
  },
  mci: {
    focus: "A MIND-style plate — leafy local greens, whole grains, fish and nuts — to slow memory decline.",
    notes: [
      "Eat leafy greens (lai xaak, paleng, mustard greens) at least once a day.",
      "Snack on a small handful of local nuts or seeds instead of fried items.",
      "Limit refined sugar; use a little jaggery when sweetness is needed.",
    ],
  },
  none: {
    focus: "A balanced, varied plate of North East staples to keep the brain and body well nourished.",
    notes: [
      "Fill half the plate with vegetables, a quarter with rice or grains, a quarter with protein.",
      "Rotate local greens, fish, eggs and dals through the week.",
      "Fermented foods like a little curd support gut and brain health.",
    ],
  },
};

const DIET_NE_FOODS = {
  breakfasts: [
    "Chira (flattened rice) with curd, banana and a little jaggery",
    "Soft moong dal chilla with grated local vegetables",
    "Vegetable dalia (broken wheat porridge) with carrots and beans",
    "Steamed rice flour pancakes (pitha) with light vegetable curry",
    "Oats porridge with milk, chopped banana and soaked walnuts",
    "Besan (gram flour) chilla with onion, tomato and coriander",
    "Boiled eggs with lightly toasted whole wheat bread and warm milk",
  ],
  lunches: [
    "Rice, masoor dal, lai xaak (local greens) bhaji and mashed potato (aloo pitika)",
    "Rice, moong dal, steamed seasonal vegetables and a small piece of fish",
    "Vegetable khichdi with curd and a squeeze of lemon",
    "Rice, chicken stew with potatoes and carrots, and cucumber salad",
    "Rice, dal with a pinch of turmeric, paleng (spinach) stir-fry and papaya",
    "Soft rice, egg curry (light gravy) and steamed pumpkin",
    "Rice, dal, fish steamed in banana leaf (patot diya maas) and bottle gourd",
  ],
  dinners: [
    "Light vegetable khichdi with a bowl of warm dal",
    "Rice, moong dal and lau (bottle gourd) curry",
    "Soft chapati with mixed vegetable curry and a small bowl of curd",
    "Rice, thin chicken or egg curry and steamed beans",
    "Vegetable dalia khichdi with mashed pumpkin",
    "Rice, dal, steamed fish (light) and softly cooked greens",
    "Moong dal soup with soft rice and a spoon of ghee",
  ],
  snacks: [
    "Soaked walnuts and a seasonal fruit",
    "A glass of warm milk with a pinch of turmeric",
    "Steamed sweet potato with a sprinkle of black salt",
    "A bowl of curd with mashed banana",
    "Roasted chana (gram) and warm water",
    "Seasonal local fruit — papaya, banana or orange",
  ],
};

const DIET_SWALLOW_MODIFICATIONS = {
  soft: [
    "Cook rice and dals a little softer; mash vegetables lightly before serving.",
    "Choose soft fruits like banana, papaya and stewed apple over hard, raw fruits.",
    "Serve food warm and moist — add a spoon of dal or gravy to soften each bite.",
  ],
  difficulty: [
    "Serve mashed, pureed or well-blended meals — khichdi, dal soup, mashed potato and banana work well.",
    "Thicken thin liquids slightly with a little rice flour if coughing occurs while drinking.",
    "Offer 5–6 small meals instead of 3 large ones, and sit fully upright while eating.",
    "Avoid dry, crumbly or hard foods like dry toast, nuts in whole form and raw salads.",
  ],
};

const DIET_MEDICATION_GUIDANCE = {
  bloodThinners: [
    "Keep your intake of leafy greens (lai xaak, paleng) steady from week to week — sudden changes can affect warfarin.",
    "Avoid large amounts of ginger or garlic supplements; normal cooking amounts are fine.",
  ],
  diabetesMeds: [
    "Do not skip meals — eat at regular times to keep blood sugar steady.",
    "Prefer whole grains and smaller portions of rice; pair with dal and vegetables.",
    "Use fruit as a snack in small portions rather than large servings of juice.",
  ],
  bpMeds: [
    "Limit added salt; avoid pickles, papads and very salty fermented items in large amounts.",
    "Include potassium-rich foods like banana, potato and local greens unless your doctor says otherwise.",
  ],
  parkinsonsMeds: [
    "If you take levodopa, take it 30–45 minutes before meals for best absorption.",
    "Spread protein (dal, fish, egg, milk) across the day rather than in one heavy meal.",
  ],
  none: [],
};

const DIET_HYDRATION_TIPS = {
  low: "You drink less water than your brain needs. Keep a filled 1-litre bottle within sight and aim to finish it by evening — small sips every hour work better than large glasses at once.",
  moderate: "Your water intake is fair. Add one more glass with each meal and one between meals to comfortably reach 8 glasses a day.",
  good: "Your hydration is good. Keep it steady, and include water-rich foods like cucumber, curd and light dal soups.",
};

const dietPlannerState = {
  answers: {},
  questionIndex: 0,
  lastPlan: null,
  listening: false,
  lastFocusedElement: null,
  lang: "en",
  quizSpeaking: false,
};

const DIET_UI = {
  en: {
    eyebrow: "Nutrition companion",
    title: "Diet Planner",
    intro: "Answer 7 quick questions and we will build a weekly North East Indian diet chart around your needs. Everything suggested uses food easily found in the region.",
    questionOf: (n, total) => `Question ${n} of ${total}`,
    hearQuestion: "Hear question",
    stopHearing: "Stop",
    download: "Download chart (PDF)",
    listen: "Listen · Indian voice",
    stopListen: "Stop listening",
    restart: "Start over",
    speechUnsupported: "Speech not supported",
    focusLabel: "Your focus:",
    chartTitle: "Your weekly North East diet chart",
    day: "Day",
    breakfast: "Breakfast",
    lunch: "Lunch",
    snack: "Snack",
    dinner: "Dinner",
    hydration: "Hydration",
    notes: "Your personalised notes",
    footer: "All dishes use ingredients commonly available across North East India — Assam, Meghalaya, Mizoram, Manipur, Nagaland, Tripura, Arunachal Pradesh and Sikkim. Adjust salt, sugar and oil to your doctor's advice.",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  as: {
    eyebrow: "পুষ্টি সহযোগী",
    title: "খাদ্য পৰিকল্পনা",
    intro: "৭টা চমু প্ৰশ্নৰ উত্তৰ দিয়ক আৰু আমি আপোনাৰ প্ৰয়োজন অনুসৰি উত্তৰ-পূব ভাৰতৰ সাপ্তাহিক খাদ্য তালিকা বনাম। সকলো পৰামৰ্শ স্থানীয়ভাৱে পোৱা খাদ্যৰ ওপৰত ভিত্তি কৰি।",
    questionOf: (n, total) => `প্ৰশ্ন ${n} / ${total}`,
    hearQuestion: "প্ৰশ্ন শুনক",
    stopHearing: "বন্ধ কৰক",
    download: "তালিকা ডাউনলোড (PDF)",
    listen: "শুনক · অসমীয়া",
    stopListen: "শুনি থকা বন্ধ",
    restart: "আকৌ আৰম্ভ কৰক",
    speechUnsupported: "কণ্ঠ সমৰ্থিত নহয়",
    focusLabel: "আপোনাৰ গুৰুত্ব:",
    chartTitle: "আপোনাৰ সাপ্তাহিক উত্তৰ-পূব খাদ্য তালিকা",
    day: "দিন",
    breakfast: "নাস্তা",
    lunch: "দুপৰীয়াৰ আহাৰ",
    snack: "জলপান",
    dinner: "ৰাতিৰ আহাৰ",
    hydration: "পানী",
    notes: "আপোনাৰ ব্যক্তিগত পৰামৰ্শ",
    footer: "সকলো খাদ্য উত্তৰ-পূব ভাৰতত সহজে পোৱা সামগ্ৰীৰে — অসম, মেঘালয়, মিজোৰাম, মণিপুৰ, নাগালেণ্ড, ত্ৰিপুৰা, অৰুণাচল প্ৰদেশ আৰু সিক্কিম। নিমখ, চেনি আৰু তেল চিকিৎসকৰ পৰামৰ্শ অনুসৰি খাপ খোৱাই লওক।",
    days: ["সোমবাৰ", "মঙ্গলবাৰ", "বুধবাৰ", "বৃহস্পতিবাৰ", "শুক্ৰবাৰ", "শনিবাৰ", "দেওবাৰ"],
  },
};

const DIET_QUESTIONS_AS = [
  {
    title: "আপুনি বা আপোনাৰ প্ৰিয়জনৰ কোনটো স্মৃতি বা মস্তিষ্কৰ অৱস্থা আছে?",
    options: {
      alzheimers: "আলঝাইমাৰৰ ৰোগ",
      dementia: "ডিমেনচিয়া (অন্য প্ৰকাৰ)",
      parkinsons: "পাৰ্কিনছনৰ ৰোগ",
      stroke: "ষ্ট্ৰোকৰ পৰা সুস্থ হোৱা",
      mci: "মৃদু স্মৃতিহানি / মেমৰি সমস্যা",
      none: "নিদান নাই — সাধাৰণ মস্তিষ্কৰ স্বাস্থ্য",
    },
  },
  {
    title: "আপোনাৰ আগৰ বা চলি থকা কোনো চিকিৎসাজনিত অৱস্থা আছেনে?",
    options: {
      diabetes: "মধুমেহ / উচ্চ ৰক্তশৰ্কৰা",
      hypertension: "উচ্চ ৰক্তচাপ / হৃদৰোগ",
      kidney: "বৃক্ক সম্পৰ্কীয় অৱস্থা",
      thyroid: "থাইৰইডৰ সমস্যা",
      none: "এইবোৰৰ কোনোটো নহয়",
    },
  },
  {
    title: "এটা সাধাৰণ দিনত আপুনি কিমান পানী খায়?",
    options: {
      low: "৪ গিলাচতকৈ কম (১ লিটাৰৰ তলত)",
      moderate: "৪ৰ পৰা ৭ গিলাচ (১–২ লিটাৰ)",
      good: "৮ বা তাতোধিক গিলাচ (২+ লিটাৰ)",
    },
  },
  {
    title: "আপোনাৰ গিলিব পৰা ক্ষমতা কেনে?",
    options: {
      normal: "স্বাভাৱিক — বেছিভাগ খাদ্য খাব পাৰোঁ",
      soft: "কোমল খাদ্য মোৰ বাবে সহজ আৰু সুৰক্ষিত",
      difficulty: "কষ্ট হয় — মিশ্ৰিত বা তৰল খাদ্য লাগে",
    },
  },
  {
    title: "আপুনি নিয়মিতভাৱে এইবোৰৰ কোনো ঔষধ খায়নে?",
    options: {
      bloodThinners: "ৰক্ত পাতল কৰা ঔষধ (ৱাৰফেৰিন, এস্পীৰিন আদি)",
      diabetesMeds: "মধুমেহৰ ঔষধ",
      bpMeds: "ৰক্তচাপৰ ঔষধ",
      parkinsonsMeds: "পাৰ্কিনছনৰ ঔষধ (যেনে লেভোডোপা)",
      none: "এইবোৰৰ কোনোটো নহয়",
    },
  },
  {
    title: "এতিয়া আপোনাৰ ভোক কেনে?",
    options: {
      low: "কম — সঘনাই আহাৰ এৰি দিওঁ",
      normal: "স্বাভাৱিক — নিয়মিত খাওঁ",
      high: "ভাল — সঘনাই ভোক লাগে",
    },
  },
  {
    title: "আপোনাৰ চোবাব পৰা ক্ষমতা কেনে?",
    options: {
      normal: "স্বাভাৱিক — আৰামেৰে চোবাওঁ",
      slow: "লেহেম — ভালকৈ সিজোৱা কোমল খাদ্য লাগে",
      poor: "দুৰ্বল — বেছিভাগে মিশ্ৰিত বা কিমা খাদ্য খাওঁ",
    },
  },
];

const DIET_AS_FOODS = {
  breakfasts: [
    "চিৰা দৈ, কল আৰু অলপ গুৰৰ সৈতে",
    "কোমল মুগ দাইলৰ চিল্লা স্থানীয় শাক-পাচলিৰে",
    "গাজৰ আৰু বিনৰ সৈতে শাক-পাচলিৰ ডালিয়া",
    "ভাপত দিয়া পিঠা লঘু শাকৰ আঞ্জাৰ সৈতে",
    "গাখীৰ, কল আৰু তিয়াই থোৱা আখৰোটৰ সৈতে ওটছ",
    "পিঁয়াজ, বিলাহী আৰু ধনিয়াৰে বেচন চিল্লা",
    "সিজোৱা কণী, গোধূমৰ পাউৰুটি আৰু গৰম গাখীৰ",
  ],
  lunches: [
    "ভাত, মচুৰ দাইল, লাই শাক ভাজি আৰু আলু পিটিকা",
    "ভাত, মুগ দাইল, ভাপত দিয়া শাক-পাচলি আৰু সৰু মাছৰ টুকুৰা",
    "শাক-পাচলিৰ খিচিৰি দৈ আৰু নেমুৰ সৈতে",
    "ভাত, আলু-গাজৰৰ কুকুৰা ষ্টু আৰু শসা চালাদ",
    "ভাত, হালধি মিহলোৱা দাইল, পালেং ভাজি আৰু পেঁপা",
    "কোমল ভাত, পাতল কণীৰ আঞ্জা আৰু ভাপত দিয়া কোমোৰা",
    "ভাত, দাইল, পাতত দিয়া মাছ আৰু লাউ",
  ],
  dinners: [
    "লঘু শাকৰ খিচিৰি গৰম দাইলৰ সৈতে",
    "ভাত, মুগ দাইল আৰু লাউৰ আঞ্জা",
    "কোমল চাপাটি মিশ্ৰ শাকৰ আঞ্জা আৰু দৈ",
    "ভাত, পাতল কুকুৰা বা কণীৰ আঞ্জা আৰু ভাপত দিয়া বিন",
    "শাকৰ ডালিয়া খিচিৰি কোমোৰা পিটিকাৰ সৈতে",
    "ভাত, দাইল, লঘু ভাপত দিয়া মাছ আৰু কোমল শাক",
    "মুগ দাইলৰ চুপ কোমল ভাত আৰু অলপ ঘিঁউৰ সৈতে",
  ],
  snacks: [
    "তিয়াই থোৱা আখৰোট আৰু ঋতু অনুসৰি ফল",
    "অলপ হালধি মিহলোৱা গৰম গাখীৰ",
    "ভাপত দিয়া মিঠা আলু ক’লা নিমখৰ সৈতে",
    "কল পিটি লোৱা দৈৰ বাটি",
    "ভজা চনা আৰু গৰম পানী",
    "ঋতুৰ ফল — পেঁপা, কল বা কমলা",
  ],
};

const DIET_AS_CONDITION = {
  alzheimers: {
    focus: "স্মৃতিৰ বাবে অমেগা-৩ মাছ, ৰঙীন স্থানীয় শাক-পাচলি আৰু নিয়মিত পানীৰ সৈতে প্ৰতিৰোধক সমৃদ্ধ আহাৰ।",
    notes: [
      "সপ্তাহত ২–৩ বাৰ স্থানীয় নদীৰ মাছ (ৰৌ বা পুঠি) খুৱাওক।",
      "প্ৰতিদিনে দাইল আৰু আঞ্জাত অলপ হালধি আৰু ক’লা জালুক দিয়ক।",
      "অক্সিডেটিভ চাপ কমাবলৈ আমলখি বা ঋতুৰ ফল জলপান হিচাপে দিয়ক।",
    ],
  },
  dementia: {
    focus: "বিভ্ৰান্তি কমাবলৈ নিৰ্দিষ্ট সময়ত সহজ, পৰিচিত আৰু চিনি পোৱা আহাৰ।",
    notes: [
      "প্ৰতিদিনে একে সময়তে আহাৰ দিয়ক — নিয়মে উদ্বেগ কমায়।",
      "খিচিৰি আৰু দাইল-ভাতৰ দৰে সহজে চিনি পোৱা এটা পাত্ৰৰ আহাৰ দিয়ক।",
      "তিয়াই থোৱা আখৰোট আৰু ঋতুৰ ফল আঙুলিৰে খাব পৰা জলপান হিচাপে দিয়ক।",
    ],
  },
  parkinsons: {
    focus: "কোষ্ঠকাঠিন্য কমাবলৈ আঁহযুক্ত আহাৰ আৰু প্ৰচুৰ তৰল, প্ৰ’টিন দিনটোত ভাগ কৰি।",
    notes: [
      "যদি পৰামৰ্শ দিয়া হয়, পাৰ্কিনছনৰ ঔষধ আহাৰৰ ৩০–৪৫ মিনিট আগতে লওক।",
      "কোষ্ঠকাঠিন্য ৰোধ কৰিবলৈ স্থানীয় শাক, ওটছ আৰু গোটেই শস্যৰ ভাত খুৱাওক।",
      "দিনটোত গৰম পানী বা লঘু হৰ্বেল চাহ দিয়ক।",
    ],
  },
  stroke: {
    focus: "সুস্থ হোৱাৰ বাবে কম নিমখ, পটাছিয়াম আৰু পাতল প্ৰ’টিনযুক্ত হৃদয়-বন্ধুত্বপূৰ্ণ আহাৰ।",
    notes: [
      "অতি কম নিমখত ৰান্ধক; আদা, নহৰু, নেমু আৰু স্থানীয় মছলা ব্যৱহাৰ কৰক।",
      "পটাছিয়ামৰ বাবে কল, আলু আৰু স্থানীয় শাক খুৱাওক।",
      "তলত ভাজাৰ সলনি ভাপ, সিজা বা লঘু ভাজি বাছনি কৰক।",
    ],
  },
  mci: {
    focus: "স্মৃতিৰ ক্ষয় লেহেম কৰিবলৈ সেউজীয়া পাত, গোটেই শস্য, মাছ আৰু বাদামৰ প্লেট।",
    notes: [
      "দিনত কমেও এবাৰ লাই শাক, পালেং বা সৰিয়হৰ শাক খুৱাওক।",
      "ভাজাৰ সলনি সৰু মুঠি স্থানীয় বাদাম বা গুটি জলপান কৰক।",
      "পৰিশোধিত চেনি কমাওক; মিঠাৰ প্ৰয়োজন হ’লে অলপ গুৰ ব্যৱহাৰ কৰক।",
    ],
  },
  none: {
    focus: "মস্তিষ্ক আৰু শৰীৰ ভালকৈ পুষ্ট কৰিবলৈ উত্তৰ-পূবৰ স্থানীয় খাদ্যৰ ভাৰসাম্যপূৰ্ণ প্লেট।",
    notes: [
      "প্লেটৰ আধা শাক-পাচলি, এচতুৰ্থাংশ ভাত বা শস্য, এচতুৰ্থাংশ প্ৰ’টিন।",
      "সপ্তাহজুৰি স্থানীয় শাক, মাছ, কণী আৰু দাইল সলনি কৰক।",
      "অলপ দৈৰ দৰে ফাৰ্মেণ্টেড খাদ্য পেট আৰু মস্তিষ্কৰ স্বাস্থ্যক সহায় কৰে।",
    ],
  },
};

const DIET_AS_SWALLOW = {
  soft: [
    "ভাত আৰু দাইল অলপ কোমলকৈ সিজাওক; শাক-পাচলি পিটি লৈ দিয়ক।",
    "কঠিন কেঁচা ফলৰ সলনি কল, পেঁপা আৰু সিজোৱা আপেল বাছনি কৰক।",
    "খাদ্য গৰম আৰু তিতা কৰি দিয়ক — প্ৰতিটো কামুৰত অলপ দাইল বা আঞ্জা মিলাওক।",
  ],
  difficulty: [
    "পিটি লোৱা, পিউৰি বা ভালকৈ মিহলোৱা আহাৰ দিয়ক — খিচিৰি, দাইল চুপ, আলু পিটিকা আৰু কল ভাল।",
    "পানী খোৱাত কাহ হ’লে অলপ চাউলৰ গুড়িৰে তৰল অলপ ডাঠ কৰক।",
    "৩ ডাঙৰ আহাৰৰ সলনি ৫–৬ সৰু আহাৰ দিয়ক, আৰু খাওঁতে সম্পূৰ্ণকৈ পোন হৈ বহক।",
    "শুকান পাউৰুটি, গোটেই বাদাম আৰু কেঁচা চালাদ এৰক।",
  ],
};

const DIET_AS_MEDS = {
  bloodThinners: [
    "লাই শাক আৰু পালেঙৰ পৰিমাণ সপ্তাহে সপ্তাহে স্থিৰ ৰাখক — হঠাতে সলনি হ’লে ৱাৰফেৰিনত প্ৰভাৱ পৰিব পাৰে।",
    "আদা বা নহৰুৰ ডাঙৰ পৰিপূৰক এৰক; সাধাৰণ ৰন্ধনৰ পৰিমাণ ঠিকে আছে।",
  ],
  diabetesMeds: [
    "আহাৰ নেৰিব — ৰক্তশৰ্কৰা স্থিৰ ৰাখিবলৈ নিয়মিত সময়ত খাওক।",
    "গোটেই শস্য আৰু সৰু পৰিমাণৰ ভাত বাছনি কৰক; দাইল আৰু শাকৰ সৈতে মিলাওক।",
    "ৰসৰ ডাঙৰ পৰিমাণৰ সলনি সৰু পৰিমাণৰ ফল জলপান কৰক।",
  ],
  bpMeds: [
    "অতিৰিক্ত নিমখ কমাওক; আচাৰ, পাপড় আৰু অতি নিমখীয়া ফাৰ্মেণ্টেড খাদ্য বেছি পৰিমাণে এৰক।",
    "চিকিৎসকে নিষেধ নকৰিলে কল, আলু আৰু স্থানীয় শাকৰ দৰে পটাছিয়ামযুক্ত খাদ্য দিয়ক।",
  ],
  parkinsonsMeds: [
    "লেভোডোপা ল’লে শোষণৰ বাবে আহাৰৰ ৩০–৪৫ মিনিট আগতে লওক।",
    "দাইল, মাছ, কণী, গাখীৰৰ প্ৰ’টিন এটা গধুৰ আহাৰত নহয়, দিনটোত ভাগ কৰি দিয়ক।",
  ],
  none: [],
};

const DIET_AS_HYDRATION = {
  low: "আপুনি মস্তিষ্কৰ প্ৰয়োজনতকৈ কম পানী খায়। দৃষ্টিৰ ভিতৰত ১ লিটাৰৰ বটল ৰাখক আৰু সন্ধিয়ালৈ শেষ কৰিবলৈ চেষ্টা কৰক — একেবাৰে ডাঙৰ গিলাচতকৈ প্ৰতি ঘণ্টাত সৰু চুমুক ভাল।",
  moderate: "আপোনাৰ পানীৰ পৰিমাণ মোটামুটি ভাল। প্ৰতিটো আহাৰৰ সৈতে আৰু আহাৰৰ মাজত এটা গিলাচ যোগ কৰি দিনটোত ৮ গিলাচলৈ যাওক।",
  good: "আপোনাৰ পানীৰ অভ্যাস ভাল। ইয়াক স্থিৰ ৰাখক, আৰু শসা, দৈ আৰু লঘু দাইল চুপৰ দৰে পানীযুক্ত খাদ্যও দিয়ক।",
};

const DIET_AS_HISTORY_NOTES = {
  diabetes: [
    "ভাতৰ পৰিমাণ মজলীয়া ৰাখক আৰু প্ৰতিটো আহাৰ দাইল বা শাকৰ সৈতে মিলাই চেনিৰ মুক্তি লেহেম কৰক।",
    "মাজে সময়ে অতি সৰু পৰিমাণৰ বাহিৰে গুৰ আৰু মিঠাই এৰক।",
  ],
  hypertension: ["অতি কম নিমখত ৰান্ধক; সোৱাদৰ বাবে নেমু, আদা, নহৰু আৰু স্থানীয় মছলা ব্যৱহাৰ কৰক।"],
  kidney: ["প্ৰ’টিনৰ পৰিমাণ মজলীয়া ৰাখক আৰু তৰল আৰু নিমখৰ বাবে চিকিৎসকৰ পৰামৰ্শ মানি চলক।"],
  thyroid: ["থাইৰইডৰ ঔষধ খালী পেটত লওক আৰু নাস্তাৰ আগতে ৩০–৬০ মিনিট অপেক্ষা কৰক।"],
};

function dietLang() {
  return dietPlannerState.lang === "as" ? "as" : "en";
}

function dietCopy() {
  return DIET_UI[dietLang()];
}

function dietDisplayPlan(plan) {
  if (dietLang() !== "as" || !plan) return plan;

  const condition = plan.condition || "none";
  const swallowing = dietAnswer("swallowing") || "normal";
  const medication = dietAnswer("medication") || "none";
  const appetite = dietAnswer("appetite") || "normal";
  const water = dietAnswer("water") || "moderate";
  const history = dietAnswer("history") || "none";
  const soft = dietIsSoftTexture();
  const guidance = DIET_AS_CONDITION[condition] || DIET_AS_CONDITION.none;
  const days = DIET_UI.as.days;
  const week = plan.week.map((entry, index) => ({
    day: days[index] || entry.day,
    breakfast: DIET_AS_FOODS.breakfasts[index % DIET_AS_FOODS.breakfasts.length],
    lunch: DIET_AS_FOODS.lunches[index % DIET_AS_FOODS.lunches.length],
    snack: DIET_AS_FOODS.snacks[index % DIET_AS_FOODS.snacks.length],
    dinner: DIET_AS_FOODS.dinners[index % DIET_AS_FOODS.dinners.length],
  }));

  const notes = [...guidance.notes];
  if (soft) notes.push(...(DIET_AS_SWALLOW[swallowing === "difficulty" ? "difficulty" : "soft"]));
  if (DIET_AS_HISTORY_NOTES[history]) notes.push(...DIET_AS_HISTORY_NOTES[history]);
  notes.push(...(DIET_AS_MEDS[medication] || []));
  if (appetite === "low") notes.push("সৰু সৰু আহাৰ বেছিবাৰ দিয়ক — দিনটোত ৫ৰ পৰা ৬খন লঘু প্লেট, ৩খন ডাঙৰৰ সলনি।");
  else if (appetite === "high") notes.push("ভোক ফল, দৈ আৰু ভজা চনালৈ লৈ যাওক, ভাজা জলপানলৈ নহয়।");
  if (soft) notes.push("বাদাম তিয়াই পিটি পেষ্ট কৰক বা গুড়ি ব্যৱহাৰ কৰক, গোটেই বাদাম নহয়।");

  return {
    condition,
    focus: guidance.focus,
    hydration: DIET_AS_HYDRATION[water],
    notes,
    week,
  };
}

function dietAnswer(key) {
  return dietPlannerState.answers[key];
}

function dietIsSoftTexture() {
  return ["soft", "difficulty"].includes(dietAnswer("swallowing")) || dietAnswer("chewing") === "poor";
}

function dietBuildPlan() {
  const condition = dietAnswer("condition") || "none";
  const history = dietAnswer("history") || "none";
  const swallowing = dietAnswer("swallowing") || "normal";
  const medication = dietAnswer("medication") || "none";
  const appetite = dietAnswer("appetite") || "normal";
  const water = dietAnswer("water") || "moderate";
  const soft = dietIsSoftTexture();

  const guidance = DIET_CONDITION_GUIDANCE[condition];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const week = days.map((day, index) => ({
    day,
    breakfast: DIET_NE_FOODS.breakfasts[index % DIET_NE_FOODS.breakfasts.length],
    lunch: DIET_NE_FOODS.lunches[index % DIET_NE_FOODS.lunches.length],
    snack: DIET_NE_FOODS.snacks[index % DIET_NE_FOODS.snacks.length],
    dinner: DIET_NE_FOODS.dinners[index % DIET_NE_FOODS.dinners.length],
  }));

  const notes = [...guidance.notes];

  if (soft) {
    notes.push(...(DIET_SWALLOW_MODIFICATIONS[swallowing === "difficulty" ? "difficulty" : "soft"]));
  }
  if (history === "diabetes") {
    notes.push("Keep rice portions moderate and pair every meal with dal or vegetables to slow sugar release.");
    notes.push("Avoid jaggery and sweets except a very small amount occasionally.");
  } else if (history === "hypertension") {
    notes.push("Cook with minimal salt; use lemon, ginger, garlic and local herbs for flavour instead.");
  } else if (history === "kidney") {
    notes.push("Keep protein portions moderate and follow your doctor's guidance on fluids and salt.");
  } else if (history === "thyroid") {
    notes.push("Take thyroid medicine on an empty stomach and wait 30–60 minutes before breakfast.");
  }

  notes.push(...(DIET_MEDICATION_GUIDANCE[medication] || []));

  if (appetite === "low") {
    notes.push("Offer smaller, more frequent meals — 5 to 6 light plates across the day instead of 3 large ones.");
  } else if (appetite === "high") {
    notes.push("Channel hunger toward fruit, curd and roasted chana rather than fried snacks.");
  }

  if (soft) {
    notes.push("Soak and grind nuts into pastes or choose nut powders instead of whole nuts.");
  }

  return {
    condition,
    focus: guidance.focus,
    hydration: DIET_HYDRATION_TIPS[water],
    notes,
    week,
  };
}

function dietEscapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function dietQuestionView(question, index) {
  if (dietLang() !== "as") {
    return {
      title: question.title,
      options: question.options.map((option) => ({ value: option.value, label: option.label })),
    };
  }
  const as = DIET_QUESTIONS_AS[index];
  return {
    title: as.title,
    options: question.options.map((option) => ({
      value: option.value,
      label: as.options[option.value] || option.label,
    })),
  };
}

function dietRenderQuestion() {
  const box = byId("diet-question-box");
  const fill = byId("diet-progress-fill");
  const label = byId("diet-progress-label");
  const question = DIET_QUESTIONS[dietPlannerState.questionIndex];
  const total = DIET_QUESTIONS.length;
  const view = dietQuestionView(question, dietPlannerState.questionIndex);
  const copy = dietCopy();

  fill.style.width = `${(dietPlannerState.questionIndex / total) * 100}%`;
  label.textContent = copy.questionOf(dietPlannerState.questionIndex + 1, total);

  box.innerHTML = "";
  const heading = document.createElement("h3");
  heading.textContent = view.title;
  const options = document.createElement("div");
  options.className = "diet-options";

  view.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "diet-option";
    button.dataset.value = option.value;

    const letter = document.createElement("span");
    letter.className = "diet-option-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.textContent = option.label;

    button.append(letter, text);
    button.addEventListener("click", () => dietHandleAnswer(question.key, option.value));
    options.append(button);
  });

  box.append(heading, options);
  dietUpdateQuizSpeakButton();
}

function dietHandleAnswer(key, value) {
  dietPlannerState.answers[key] = value;
  dietPlannerState.questionIndex += 1;

  if (dietPlannerState.questionIndex < DIET_QUESTIONS.length) {
    dietRenderQuestion();
    return;
  }

  byId("diet-progress-fill").style.width = "100%";
  dietPlannerState.lastPlan = dietBuildPlan();
  dietShowPlan();
}

function dietRenderPlan(plan) {
  const output = byId("diet-plan-output");
  const view = dietDisplayPlan(plan);
  const copy = dietCopy();
  const rows = view.week.map((entry) => `
    <tr>
      <th scope="row">${dietEscapeHtml(entry.day)}</th>
      <td>${dietEscapeHtml(entry.breakfast)}</td>
      <td>${dietEscapeHtml(entry.lunch)}</td>
      <td>${dietEscapeHtml(entry.snack)}</td>
      <td>${dietEscapeHtml(entry.dinner)}</td>
    </tr>
  `).join("");

  const notes = view.notes.map((note) => `<li>${dietEscapeHtml(note)}</li>`).join("");

  output.innerHTML = `
    <p class="diet-plan-summary"><strong>${dietEscapeHtml(copy.focusLabel)}</strong> ${dietEscapeHtml(view.focus)}</p>
    <h3>${dietEscapeHtml(copy.chartTitle)}</h3>
    <div class="diet-table-wrap">
      <table class="diet-table">
        <thead>
          <tr><th scope="col">${dietEscapeHtml(copy.day)}</th><th scope="col">${dietEscapeHtml(copy.breakfast)}</th><th scope="col">${dietEscapeHtml(copy.lunch)}</th><th scope="col">${dietEscapeHtml(copy.snack)}</th><th scope="col">${dietEscapeHtml(copy.dinner)}</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <h4>${dietEscapeHtml(copy.hydration)}</h4>
    <p class="diet-note">${dietEscapeHtml(view.hydration)}</p>
    <h4>${dietEscapeHtml(copy.notes)}</h4>
    <ul>${notes}</ul>
    <p class="diet-note">${dietEscapeHtml(copy.footer)}</p>
  `;
}

function dietShowPlan() {
  byId("diet-quiz").hidden = true;
  byId("diet-plan").hidden = false;
  dietRenderPlan(dietPlannerState.lastPlan);
  byId("diet-plan-output").scrollTop = 0;
  byId("diet-download").focus();
}

function dietBuildPlanText(plan) {
  const lines = [
    "PERSONALISED DIET CHART — NORTH EAST INDIA",
    "Prepared by the SARVAM Diet Planner",
    "",
    `Focus: ${plan.focus}`,
    "",
    "WEEKLY CHART",
  ];

  plan.week.forEach((entry) => {
    lines.push("", entry.day.toUpperCase());
    lines.push(`  Breakfast : ${entry.breakfast}`);
    lines.push(`  Lunch     : ${entry.lunch}`);
    lines.push(`  Snack     : ${entry.snack}`);
    lines.push(`  Dinner    : ${entry.dinner}`);
  });

  lines.push("", "HYDRATION", `  ${plan.hydration}`, "", "PERSONAL NOTES");
  plan.notes.forEach((note) => lines.push(`  • ${note}`));
  lines.push(
    "",
    "All dishes use ingredients commonly available across North East India.",
    "Adjust salt, sugar and oil to your doctor's advice.",
  );
  return lines.join("\n");
}

// Large-print, high-contrast PDF layout designed for neuro patients and
// caregivers: one clear heading, a structured day-by-day table with generous
// row spacing, then hydration and personal notes in plain language.
const DIET_PDF_COLORS = {
  ink: [36, 48, 43],
  moss: [66, 102, 83],
  coral: [198, 103, 79],
  paper: [248, 245, 237],
  sun: [227, 184, 94],
  line: [210, 203, 188],
  white: [255, 255, 255],
};

function dietPdfMealRows(plan) {
  const rows = [];
  plan.week.forEach((entry) => {
    rows.push({ meal: "Breakfast", day: entry.day, food: entry.breakfast });
    rows.push({ meal: "Lunch", day: entry.day, food: entry.lunch });
    rows.push({ meal: "Snack", day: entry.day, food: entry.snack });
    rows.push({ meal: "Dinner", day: entry.day, food: entry.dinner });
  });
  return rows;
}

function dietPdfEstimateHeight(doc, text, width, lineHeight) {
  return doc.splitTextToSize(text, width).length * lineHeight;
}

function dietDownloadChartPdf(plan) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  const footer = () => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...DIET_PDF_COLORS.ink);
    doc.text(
      "SARVAM Diet Planner · Food easily found across North East India · Adjust salt, sugar and oil to your doctor's advice.",
      margin,
      pageHeight - 10,
      { maxWidth: contentWidth },
    );
  };

  const ensureSpace = (needed) => {
    if (y + needed > pageHeight - 24) {
      footer();
      doc.addPage();
      y = margin + 6;
    }
  };

  // Header band
  doc.setFillColor(...DIET_PDF_COLORS.moss);
  doc.rect(0, 0, pageWidth, 34, "F");
  doc.setTextColor(...DIET_PDF_COLORS.white);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("My Weekly Diet Chart", margin, 15);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("North East India · Prepared by the SARVAM Diet Planner", margin, 24);
  y = 44;

  // Focus box
  doc.setFontSize(12);
  const focusLines = doc.splitTextToSize(`Your focus: ${plan.focus}`, contentWidth - 12);
  const focusHeight = focusLines.length * 6 + 10;
  doc.setFillColor(...DIET_PDF_COLORS.paper);
  doc.setDrawColor(...DIET_PDF_COLORS.sun);
  doc.setLineWidth(1.2);
  doc.roundedRect(margin, y, contentWidth, focusHeight, 2, 2, "FD");
  doc.setTextColor(...DIET_PDF_COLORS.ink);
  doc.text(focusLines, margin + 6, y + 8);
  y += focusHeight + 10;

  // Weekly table: one clear row per meal, day labels in colour
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...DIET_PDF_COLORS.ink);
  doc.text("Your week at a glance", margin, y);
  y += 6;

  const dayColWidth = 30;
  const mealColWidth = 28;
  const foodColWidth = contentWidth - dayColWidth - mealColWidth;
  const lineHeight = 6.4;
  const mealRows = dietPdfMealRows(plan);

  mealRows.forEach((row, index) => {
    const isDayStart = index % 4 === 0;
    const foodLines = doc.splitTextToSize(row.food, foodColWidth - 8);
    const rowHeight = Math.max(foodLines.length * lineHeight + 6, 12);
    ensureSpace(rowHeight + 2);

    if (isDayStart) {
      doc.setFillColor(...DIET_PDF_COLORS.paper);
      doc.rect(margin, y - 1, contentWidth, rowHeight * 4 + 4, "F");
    }

    doc.setDrawColor(...DIET_PDF_COLORS.line);
    doc.setLineWidth(0.3);
    doc.line(margin, y + rowHeight, margin + contentWidth, y + rowHeight);

    if (isDayStart) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(...DIET_PDF_COLORS.coral);
      doc.text(row.day, margin + 2, y + 8);
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...DIET_PDF_COLORS.moss);
    doc.text(row.meal, margin + dayColWidth + 2, y + 8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11.5);
    doc.setTextColor(...DIET_PDF_COLORS.ink);
    doc.text(foodLines, margin + dayColWidth + mealColWidth + 4, y + 7.5);

    y += rowHeight;
  });

  y += 12;

  // Hydration
  ensureSpace(34);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...DIET_PDF_COLORS.ink);
  doc.text("Water through the day", margin, y);
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11.5);
  doc.setTextColor(...DIET_PDF_COLORS.ink);
  doc.text(doc.splitTextToSize(plan.hydration, contentWidth), margin, y, { lineHeightFactor: 1.5 });
  y += dietPdfEstimateHeight(doc, plan.hydration, contentWidth, 6.5) + 12;

  // Personal notes — one clear bullet per line
  ensureSpace(30);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...DIET_PDF_COLORS.ink);
  doc.text("Notes just for you", margin, y);
  y += 8;

  plan.notes.forEach((note, noteIndex) => {
    const noteLines = doc.splitTextToSize(note, contentWidth - 10);
    const noteHeight = noteLines.length * 6.4 + 2;
    ensureSpace(noteHeight + 4);

    doc.setFillColor(...DIET_PDF_COLORS.sun);
    doc.circle(margin + 2.4, y - 1.4, 1.6, "F");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11.5);
    doc.setTextColor(...DIET_PDF_COLORS.ink);
    doc.text(noteLines, margin + 9, y, { lineHeightFactor: 1.4 });
    y += noteHeight + 3;

    if (noteIndex < plan.notes.length - 1) y += 1;
  });

  footer();
  doc.save("north-east-diet-chart.pdf");
}

function dietDownloadChartText(plan) {
  const blob = new Blob([dietBuildPlanText(plan)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "north-east-diet-chart.txt";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function dietDownloadChart() {
  if (!dietPlannerState.lastPlan) return;
  const button = byId("diet-download");
  button.disabled = true;
  try {
    if (window.jspdf?.jsPDF) {
      dietDownloadChartPdf(dietPlannerState.lastPlan);
    } else {
      dietDownloadChartText(dietPlannerState.lastPlan);
    }
  } catch (error) {
    console.error("Diet chart PDF failed, falling back to text", error);
    dietDownloadChartText(dietPlannerState.lastPlan);
  } finally {
    button.disabled = false;
  }
}

function dietBuildSpeechText(plan) {
  const view = dietDisplayPlan(plan);
  if (dietLang() === "as") {
    const parts = [
      "ইয়াত আপোনাৰ ব্যক্তিগত সাপ্তাহিক খাদ্য তালিকা, উত্তৰ-পূব ভাৰতত সহজে পোৱা খাদ্যৰে।",
      `আপোনাৰ গুৰুত্ব: ${view.focus}`,
    ];
    view.week.forEach((entry) => {
      parts.push(`${entry.day}ত, নাস্তাত ${entry.breakfast}। দুপৰীয়া ${entry.lunch}। জলপানত ${entry.snack}। ৰাতি ${entry.dinner}।`);
    });
    parts.push(`পানীৰ বিষয়ে। ${view.hydration}`);
    parts.push("আপোনাৰ বাবে কেইটামান গুৰুত্বপূৰ্ণ কথা।");
    view.notes.forEach((note) => parts.push(note));
    parts.push("ভালকৈ খাওক, যত্ন লওক।");
    return parts.join(" ");
  }

  const parts = [
    "Here is your personalised diet chart for the week, made with food easily found in North East India.",
    `Your focus is: ${view.focus}`,
  ];

  view.week.forEach((entry) => {
    parts.push(`On ${entry.day}, for breakfast have ${entry.breakfast}. For lunch, ${entry.lunch}. As a snack, ${entry.snack}. And for dinner, ${entry.dinner}.`);
  });

  parts.push(`About water. ${view.hydration}`);
  parts.push("A few important notes for you.");
  view.notes.forEach((note) => parts.push(note));
  parts.push("Eat well, and take care.");
  return parts.join(" ");
}

const DIET_VOICE_LANGS = ["hi-IN", "en-IN"];
const DIET_VOICE_LANGS_AS = ["as-IN", "bn-IN", "hi-IN", "en-IN"];

function dietSpeechChunks(text) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const chunks = [];
  let current = "";

  sentences.forEach((sentence) => {
    const trimmed = sentence.trim();
    if (!trimmed) return;
    if ((current + " " + trimmed).trim().length > 220 && current) {
      chunks.push(current.trim());
      current = trimmed;
    } else {
      current = current ? `${current} ${trimmed}` : trimmed;
    }
  });

  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function dietUpdateListenButton() {
  const button = byId("diet-listen");
  const label = byId("diet-listen-label");
  const copy = dietCopy();
  button.classList.toggle("is-on", dietPlannerState.listening);
  button.setAttribute("aria-pressed", String(dietPlannerState.listening));
  label.textContent = dietPlannerState.listening ? copy.stopListen : copy.listen;
}

function dietStopListening() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  dietPlannerState.listening = false;
  dietPlannerState.quizSpeaking = false;
  dietUpdateListenButton();
  dietUpdateQuizSpeakButton();
}

function dietToggleListen() {
  if (!("speechSynthesis" in window)) {
    byId("diet-listen").disabled = true;
    byId("diet-listen-label").textContent = dietCopy().speechUnsupported;
    return;
  }

  if (dietPlannerState.listening) {
    dietStopListening();
    return;
  }

  const plan = dietPlannerState.lastPlan;
  if (!plan) return;

  window.speechSynthesis.cancel();
  const voice = pickVoiceForLang(dietLang() === "as" ? DIET_VOICE_LANGS_AS : DIET_VOICE_LANGS);
  const chunks = dietSpeechChunks(dietBuildSpeechText(plan));

  dietPlannerState.listening = true;
  dietUpdateListenButton();

  chunks.forEach((chunk, index) => {
    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.rate = 0.92;
    utterance.pitch = 1;
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "en-IN";
    }
    if (index === chunks.length - 1) {
      utterance.onend = () => dietStopListening();
      utterance.onerror = () => dietStopListening();
    }
    window.speechSynthesis.speak(utterance);
  });
}

function dietStopQuizSpeak() {
  dietPlannerState.quizSpeaking = false;
  dietUpdateQuizSpeakButton();
  if (!dietPlannerState.listening) window.speechSynthesis?.cancel();
}

function dietUpdateQuizSpeakButton() {
  const button = byId("diet-quiz-speak");
  const label = byId("diet-quiz-speak-label");
  if (!button || !label) return;
  const copy = dietCopy();
  button.classList.toggle("is-on", dietPlannerState.quizSpeaking);
  button.setAttribute("aria-pressed", String(dietPlannerState.quizSpeaking));
  label.textContent = dietPlannerState.quizSpeaking ? copy.stopHearing : copy.hearQuestion;
}

function dietQuizSpeakText() {
  const question = DIET_QUESTIONS[dietPlannerState.questionIndex];
  if (!question) return "";
  const view = dietQuestionView(question, dietPlannerState.questionIndex);
  const letters = view.options.map((option, index) => `${String.fromCharCode(65 + index)}. ${option.label}`);
  return `${view.title}. ${letters.join(". ")}`;
}

function dietToggleQuizSpeak() {
  if (!("speechSynthesis" in window)) {
    byId("diet-quiz-speak").disabled = true;
    byId("diet-quiz-speak-label").textContent = dietCopy().speechUnsupported;
    return;
  }

  if (dietPlannerState.quizSpeaking) {
    dietStopQuizSpeak();
    return;
  }

  const text = dietQuizSpeakText();
  if (!text) return;

  window.speechSynthesis.cancel();
  dietPlannerState.listening = false;
  dietUpdateListenButton();
  dietPlannerState.quizSpeaking = true;
  dietUpdateQuizSpeakButton();

  const voice = pickVoiceForLang(dietLang() === "as" ? DIET_VOICE_LANGS_AS : DIET_VOICE_LANGS);
  const chunks = dietSpeechChunks(text);
  chunks.forEach((chunk, index) => {
    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.rate = 0.92;
    utterance.pitch = 1;
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = dietLang() === "as" ? "bn-IN" : "en-IN";
    }
    if (index === chunks.length - 1) {
      utterance.onend = () => dietStopQuizSpeak();
      utterance.onerror = () => dietStopQuizSpeak();
    }
    window.speechSynthesis.speak(utterance);
  });
}

function dietApplyLangUI() {
  const copy = dietCopy();
  const asOn = dietLang() === "as";
  byId("diet-eyebrow").textContent = copy.eyebrow;
  byId("diet-modal-title").textContent = copy.title;
  byId("diet-quiz-intro").textContent = copy.intro;
  byId("diet-download").textContent = copy.download;
  byId("diet-restart").textContent = copy.restart;
  byId("diet-lang-en").classList.toggle("is-on", !asOn);
  byId("diet-lang-as").classList.toggle("is-on", asOn);
  byId("diet-lang-en").setAttribute("aria-pressed", String(!asOn));
  byId("diet-lang-as").setAttribute("aria-pressed", String(asOn));
  dietUpdateListenButton();
  dietUpdateQuizSpeakButton();

  if (!byId("diet-quiz").hidden) dietRenderQuestion();
  if (!byId("diet-plan").hidden && dietPlannerState.lastPlan) dietRenderPlan(dietPlannerState.lastPlan);
}

function dietSetLang(lang) {
  if (dietPlannerState.lang === lang) return;
  dietStopListening();
  dietStopQuizSpeak();
  dietPlannerState.lang = lang === "as" ? "as" : "en";
  dietApplyLangUI();
}

function dietResetQuiz() {
  dietStopListening();
  dietStopQuizSpeak();
  dietPlannerState.answers = {};
  dietPlannerState.questionIndex = 0;
  dietPlannerState.lastPlan = null;
  byId("diet-plan").hidden = true;
  byId("diet-quiz").hidden = false;
  dietApplyLangUI();
  dietRenderQuestion();
}

function dietOpenModal() {
  const modal = byId("diet-modal");
  dietPlannerState.lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  dietResetQuiz();
  byId("diet-close").focus();
}

function dietCloseModal() {
  dietStopListening();
  byId("diet-modal").hidden = true;
  document.body.style.overflow = "";
  if (dietPlannerState.lastFocusedElement) {
    dietPlannerState.lastFocusedElement.focus();
  }
}

function dietHandleKeydown(event) {
  if (event.key === "Escape" && !byId("diet-modal").hidden) {
    dietCloseModal();
  }
}

byId("open-diet-planner").addEventListener("click", dietOpenModal);
byId("diet-close").addEventListener("click", dietCloseModal);
byId("diet-modal-backdrop").addEventListener("click", dietCloseModal);
byId("diet-download").addEventListener("click", dietDownloadChart);
byId("diet-listen").addEventListener("click", dietToggleListen);
byId("diet-quiz-speak").addEventListener("click", dietToggleQuizSpeak);
byId("diet-lang-en").addEventListener("click", () => dietSetLang("en"));
byId("diet-lang-as").addEventListener("click", () => dietSetLang("as"));
byId("diet-restart").addEventListener("click", dietResetQuiz);
document.addEventListener("keydown", dietHandleKeydown);

byId("start-words").addEventListener("click", startWordGame);
byId("add-word").addEventListener("click", addRecalledWord);
byId("check-words").addEventListener("click", checkWords);
byId("word-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") addRecalledWord();
});

byId("start-numbers").addEventListener("click", startNumberGame);
byId("check-number").addEventListener("click", checkNumber);
byId("number-input").addEventListener("input", (event) => {
  event.target.value = event.target.value.replace(/\D/g, "").slice(0, 8);
});
byId("number-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkNumber();
});

byId("start-symbols").addEventListener("click", startSymbolGame);
byId("clear-symbols").addEventListener("click", () => {
  state.symbolAnswer = [];
  renderSymbolAnswer();
});
byId("symbol-keypad").addEventListener("click", (event) => {
  const button = event.target.closest("[data-symbol]");
  if (button) addSymbol(button.dataset.symbol);
});

byId("start-listening").addEventListener("click", startListeningGame);
byId("play-word").addEventListener("click", () => speakCurrentWord());
byId("play-word-slow").addEventListener("click", () => speakCurrentWord(0.68));
byId("check-listening").addEventListener("click", checkListeningWord);
byId("listening-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkListeningWord();
});

byId("start-spatial").addEventListener("click", startSpatialGame);
byId("check-spatial").addEventListener("click", checkSpatial);
byId("spatial-grid").addEventListener("click", (event) => {
  const cell = event.target.closest(".spatial-cell");
  if (cell) toggleSpatialCell(Number(cell.dataset.index), cell);
});

["assamese", "hindi"].forEach((key) => {
  byId(`start-${key}`).addEventListener("click", () => startWordMatchGame(key));
  byId(`check-${key}`).addEventListener("click", () => checkWordMatch(key));
  byId(`hear-${key}`).addEventListener("click", () => hearWordMatchWords(key));
  byId(`${key}-grid`).addEventListener("click", (event) => {
    const button = event.target.closest(".word-key");
    if (button) toggleWordMatchWord(key, button.dataset.word, button);
  });
});

byId("regional-language-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-language]");
  if (button && !button.disabled) setRegionalLanguage(button.dataset.language);
});

byId("puzzle-file").addEventListener("change", handlePuzzleFile);
byId("check-puzzle").addEventListener("click", checkPuzzle);
byId("new-puzzle").addEventListener("click", resetPuzzleForNewPhoto);

byId("some-play").addEventListener("click", () => somePlayTarget());
byId("some-play-slow").addEventListener("click", () => somePlayTarget(0.68));
byId("some-language").addEventListener("change", (event) => {
  state.some.language = event.target.value;
  state.some.audioCache = {};
  state.some.gatewayQueue = [];
  byId("some-instruction").textContent = "Loading a fresh exercise in your chosen language…";
  someLoadNextItem();
});
byId("some-record").addEventListener("click", () => {
  if (state.some.recording) {
    someStopRecording();
  } else {
    someStartRecording();
  }
});
byId("some-next").addEventListener("click", someLoadNextItem);
byId("some-repeat").addEventListener("click", () => renderSomeItem(state.some.currentItem));

byId("reset-session").addEventListener("click", resetSession);
byId("ambient-toggle").addEventListener("click", toggleAmbientTone);
byId("voice-toggle").addEventListener("click", toggleVoiceReply);
byId("helper-form").addEventListener("submit", askHelper);
byId("helper-question").addEventListener("input", (event) => {
  byId("question-count").textContent = event.target.value.length;
});
byId("medication-form").addEventListener("submit", addMedicationTask);
byId("medication-list").addEventListener("click", handleMedicationAction);
window.addEventListener("hashchange", showRoute);
document.addEventListener("visibilitychange", resumeAmbientToneWhenVisible);

buildSymbolKeypad();
showRoute();
loadMedicationTasks();
loadScores();
ddaApplyProfile(null);
ddaLoadProfile();
updateRegionalLanguageUI();
updateAmbientToggle();
checkVoiceSupport();
updateVoiceToggle();
checkSomeSupport();
