const caseCopy = {
  'zh-CN': {
    heroAudience: '它为儿童、青少年、老人和神经多样性人群而设计。',
    aboutAudience: 'MOND 是一只数字宠物。它为儿童、青少年、老人和神经多样性人群而设计。它想成为日常里一点温和的关怀，也带一点社会健康的心意。',
    fallTitle: '防摔关怀概念',
    fallSensor: 'MOND 芯片可以使用加速度传感器。它能感知动作的变化，例如突然的晃动。',
    fallSupport: '对老人来说，这有望成为一项防摔关怀功能。',
    fallLimits: '目前这还是一个概念。它不能诊断疾病，也不能保证避免每一次跌倒。',
    jump: '了解充电盒',
    title: '梦中栖居充电盒 · Dream Habitats',
    desk: '给 MOND 传感器一个小小的家。充电盒可以放在桌上，有个人款和共享款。',
    window: '合上盖子后，前窗里的屏幕可以显示根据脉搏估算的心率变异性（HRV）。HRV 指的是两次心跳之间的时间有多大变化。',
    words: '屏幕也可以用一句简短的话，提示身体可能处于什么状态。',
    caption: '兔子充电盒概念图 · 个人款和共享款',
    examples: '三种显示示例',
    sampleNote: '这些数字只是示例，并非实时测量。',
    unit: '毫秒',
    settled: '还好',
    tired: '有点累',
    tense: '有些紧',
    limitsTitle: '还在开发的部分',
    concept: '充电盒目前是一个设计概念。内部电子元件和装配方式还有待开发。',
    health: 'MOND 不能诊断疾病，也不能代替专业治疗或健康检查。',
    familyTitle: '查看九款动物小窝',
    habitats: '有些动物款没有前窗。这些款式保留无屏幕的设计。',
    animals: '狐狸、水獭、狮子、老虎、兔子、水豚、小猫、熊猫和考拉。',
    bunny: '两个合上盖子的兔子充电盒，前面有加宽的洞口形窗。图中还有三张屏幕示例的特写。',
    family: '九款动物充电盒的概念图，每款都有个人款和共享款。'
  },
  sv: {
    heroAudience: 'Det är gjort för barn, ungdomar, äldre och neurodivergenta personer.',
    aboutAudience: 'MOND är ett digitalt husdjur. Det är gjort för barn, ungdomar, äldre och neurodivergenta personer. Det ger lite omtanke i vardagen, i en anda av mänsklig omsorg och folkhälsa.',
    fallTitle: 'Ett koncept för att uppmärksamma fall',
    fallSensor: 'MOND-chippet kan använda en accelerometer. Det är en sensor som kan känna av förändringar i rörelse, till exempel ett plötsligt ryck.',
    fallSupport: 'För äldre skulle det kunna bli en funktion som uppmärksammar möjliga fall.',
    fallLimits: 'Det här är ett koncept. Det kan inte ställa diagnos. Det kan inte lova att förhindra varje fall.',
    jump: 'Se laddningsetuiet',
    title: 'Dream Habitats laddningsetui',
    desk: 'Ett litet hem för din MOND-sensor. Etuiet får plats på skrivbordet och finns i en personlig och en gemensam storlek.',
    window: 'Med locket stängt skulle en skärm i fönstret på framsidan kunna visa uppskattad HRV från din puls. HRV står för hjärtfrekvensvariabilitet. Det beskriver hur mycket tiden mellan hjärtslagen varierar.',
    words: 'Skärmen skulle också kunna visa några ord om hur kroppen kan ha det just nu.',
    caption: 'Koncept för kaninetuiet · Personlig och gemensam storlek',
    examples: 'Tre exempel på vad skärmen kan visa',
    sampleNote: 'Siffrorna är exempel. De visar inga mätningar i realtid.',
    unit: 'ms',
    settled: 'Känns okej',
    tired: 'Lite trött',
    tense: 'Lite spänd',
    limitsTitle: 'Det som återstår att utveckla',
    concept: 'Etuiet är ett koncept. Elektroniken och hur den ska passa in behöver utvecklas.',
    health: 'MOND kan inte ställa diagnos eller ersätta terapi eller en hälsoundersökning.',
    familyTitle: 'Se alla nio djurbon',
    habitats: 'Vissa djur har inget fönster på framsidan. De behåller sin design utan skärm.',
    animals: 'Räv, utter, lejon, tiger, kanin, kapybara, katt, panda och koala.',
    bunny: 'Två stängda kaninetuier med breda fönster formade som ingången till ett kaninbo. Bilden visar också tre närbilder av skärmens exempel.',
    family: 'Konceptbild med personliga och gemensamma etuier för nio djur.'
  }
};

// Keep the English HTML readable while scripts load and restore it on language changes.
const entries = [...document.querySelectorAll('[data-case-text], [data-case-alt]')].map(node => {
  const alt = node.hasAttribute('data-case-alt');
  return {node, alt, key: alt ? node.dataset.caseAlt : node.dataset.caseText, english: alt ? node.alt : node.textContent};
});

function localizeCase() {
  const copy = caseCopy[document.documentElement.lang];
  for (const {node, alt, key, english} of entries) {
    const text = copy?.[key] ?? english;
    if (alt) node.alt = text;
    else node.textContent = text;
  }
}

localizeCase();
window.addEventListener('mond-language-change', localizeCase);
