'use strict';

const $ = (query, root = document) => root.querySelector(query);
const SETTINGS_ONLY = window.OC_VARIANT === 'settings-only';
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons = {
  back:'<path d="m13 4-7 6 7 6"/>', next:'<path d="m7 4 7 6-7 6"/>',
  refresh:'<path d="M17 7a7 7 0 1 0 0 7"/><path d="M17 3v5h-5"/>',
  download:'<path d="M10 2v11m-4-4 4 4 4-4M3 13v5h14v-5"/>',
  share:'<path d="M10 13V2m-3 3 3-3 3 3M6 7H3v11h14V7h-3"/>',
  edit:'<path d="m13 2 5 5L7 18H2v-5L13 2ZM10 5l5 5M2 18l5-1"/>',
  check:'<path d="m4 10 4 4 8-8"/>',
  story:'<path d="M4 9c0-3 6-7 6-7s6 4 6 7v7H4V9Z"/><path d="M8 10h4v4H8Z"/>',
  dots:'<circle cx="4" cy="10" r="1.2" fill="currentColor"/><circle cx="10" cy="10" r="1.2" fill="currentColor"/><circle cx="16" cy="10" r="1.2" fill="currentColor"/>',
  circle:'<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="2.5" fill="currentColor"/>',
};
const icon = name => `<svg class="icon" viewBox="0 0 20 20" aria-hidden="true">${icons[name] || icons.next}</svg>`;
const DATA = {
  moods:['甜宠日常','暧昧拉扯','强强对抗','虐恋BE','爽感复仇','救赎治愈','宿命感','禁忌感'],
  moodArtwork:['mood-0.jpg','mood-1.jpg','mood-2.jpg','mood-3.jpg','mood-4.jpg','mood-5.jpg','mood-fate-abstract.jpg','preview.jpg'],
  relationships:[
    '年上 × 年下','高岭之花 × 直球','腹黑 × 天然','欢喜冤家','先婚后爱','青梅竹马',
    '宿敌变恋人','假戏真做','双向暗恋','强制同盟','身份反差','双向救赎',
    '年下忠犬','单向偏爱','破镜重圆','主仆','职场上下级','互相利用',
    '契约关系','宿命伴侣','双重身份','共同秘密','伪善 × 真诚','疯批 × 疯批',
    '小狗 × 狐狸','强势 × 嘴硬','克制 × 失控','冷淡 × 热烈','保护者 × 被保护者','主导者 × 反抗者',
  ],
  backgrounds:['现代都市','校园青春','豪门世家','奇幻异世','悬疑世界','末日科技','古代架空'],
  gender:['女','男','其他'],
  impressions:['高冷疏离','阳光开朗','温柔可靠','危险迷人','神秘莫测','病娇偏执','清爽干净','元气十足','优雅从容','慵懒随性','沉稳寡言','锋芒毕露'],
  impressionDetails:{
    '高冷疏离':'初次见面话不多，礼貌回应，却始终留着一点距离。',
    '阳光开朗':'笑起来很有感染力，主动打招呼，让人很快放松下来。',
    '温柔可靠':'会留意别人的不便，第一时间伸手帮忙，让人觉得安心。',
    '危险迷人':'目光里带着试探，说话留三分余地，让人忍不住好奇。',
    '神秘莫测':'很少解释自己的来历，偶尔一句话又像知道许多秘密。',
    '病娇偏执':'看似温顺，目光却会在在意的人身上停留很久。',
    '清爽干净':'言谈利落、举止自然，初见就给人坦率舒服的感觉。',
    '元气十足':'进场就带来热闹，情绪写在脸上，很容易带动身边的人。',
    '优雅从容':'说话不疾不徐，即使场面混乱，也仍旧保持体面。',
    '慵懒随性':'总像没睡醒似的漫不经心，真要行动时却很干脆。',
    '沉稳寡言':'通常先听后说，面对突发状况也能安静地稳住局面。',
    '锋芒毕露':'出场就敢表明态度，不回避目光，也不掩饰自己的野心。',
  },
  social:['轻浮系','重力系','清冷系','亲和系','危险系','疏离系','自毁型','疏离型','破碎感','营业型','高敏感','社恐型','情绪稳定','低存在感','清冷感','温柔感','少年感','成熟感','颓废感','贵气感','病弱感','慵懒感','疏离感','社交悍匪','礼貌疏离','沉默寡言','嘴甜会哄','毒舌型','社恐慢热','中央空调','高情商交际','天然直球','冷脸热心'],
  traits:['腹黑','自我中心','忠诚','控制欲','敏感细腻','理性克制','冲动热烈','嘴硬心软','自毁倾向','破碎感','疏离','责任感强','慕强','偏执'],
  desires:['被坚定选择','自由','权力','爱与归属','认可','真相','安全感'],
  fears:['重要的人','自我','掌控权','被抛弃','尊严','秘密','现有生活'],
  morality:['秩序优先','混乱偏好','利己主义','利益优先','情感优先'],
  boundaries:['不伤害无辜','不背叛重要的人','不接受被控制','为目的可以牺牲利益','没有固定底线'],
  abilities:['逻辑推理','观察力','社交操控','谈判能力','战斗能力','记忆力','艺术天赋','情绪洞察'],
  weaknesses:['过度思考','不擅长表达','容易心软','过度控制','逃避冲突','对某类人缺乏防备'],
  behaviors:['主动追求','先观察再选择','被动等待','暧昧试探','直接表达','默默付出','习惯掌控','容易吃醋'],
  relationTypes:['青梅竹马','宿敌','先婚后爱','上下级','合租','错发消息','临时同盟','旧识重逢','婚约生变','身份错认','意外救援','共同调查','命运重启'],
  relationTags:['年上','年下','双向暗恋','欢喜冤家','身份差','救赎','相爱相杀','破镜重圆','暧昧拉扯','命定羁绊','嘴上互怼','暗中偏爱','试探拉扯','保护欲爆棚','互相拆台','肢体距离暧昧','只有彼此懂','一个主动一个逃','并肩作战','争风吃醋','冷战后低头','危险共谋'],
  power:['主动追求','先观察再选择','被动等待','暧昧试探','势均力敌','单方面追随','轮流主导','暗中掌控'],
  powerDetails:{
    '主动追求':'一方先迈出第一步，直接表达心意并主动靠近。',
    '先观察再选择':'先确认彼此合拍，再决定要不要进一步靠近。',
    '被动等待':'心意藏在心里，等待对方先给出明确回应。',
    '暧昧试探':'彼此都有好感，却先用玩笑和暗示试探。',
    '势均力敌':'双方都有主见，遇到分歧也能平等交锋。',
    '单方面追随':'一方主动跟上另一方的步伐，关系需要慢慢找回平衡。',
    '轮流主导':'谁先迈步并不固定，两个人轮流推动关系。',
    '暗中掌控':'一方习惯悄悄安排走向，也要学会尊重对方的选择。',
  },
  juicy:['醉酒告白','吃醋误会','秘密曝光','意外同居','替身误会','雨夜重逢','假戏真做','失忆重逢','马甲掉落','未寄出的信','误认恩人','公开护短','合作翻车','约定到期','立场反转','双向隐瞒','关键证人','错过的约定'],
  modes:['甜蜜日常','暧昧拉扯','互怼互宠','强强对抗','慢热升温','互相试探','并肩破局','一追一躲','嘴硬护短','轮流救场'],
  modeDetails:{
    '甜蜜日常':'一起分享生活小事，在平凡时刻累积偏爱。',
    '暧昧拉扯':'靠近又退开，心意藏在每一次欲言又止里。',
    '互怼互宠':'嘴上不让步，行动里却总是偏向对方。',
    '强强对抗':'两个人都不轻易认输，在交锋里生出默契。',
    '慢热升温':'从熟悉到信任，感情随着相处慢慢明朗。',
    '互相试探':'各自留着一张底牌，在对话里慢慢确认对方是否可信。',
    '并肩破局':'各自拿出擅长的本事，一起找到难题的出口。',
    '一追一躲':'一方先靠近，另一方暂时退开；每次回头都让彼此更坦诚。',
    '嘴硬护短':'当面不肯夸对方，遇到外人的刁难却第一个站出来。',
    '轮流救场':'今天你替我解围，明天换我接住你的慌张。',
  },
};
const createCharacter = (female = false) => {
  const character={
    name:'',age:28,gender:female?'女':'男',height:female?165:183,
    impressions:[female?'温柔可靠':'高冷疏离'],social:[female?'高敏感':'疏离型'],
    traits:[female?'忠诚':'理性克制'],
    possession:50,expression:50,sensitivity:50,stability:50,crazy:50,
    emotionKeys:pickEmotionKeys(),emotionTouched:{},
    behavior:female?'默默付出':'先观察再选择',behaviorDetails:[],
    desire:'被坚定选择',fear:'重要的人',
    morality:'秩序优先',boundary:'不伤害无辜',
    ability:[],weakness:[],notes:'',
  };
  matchEmotion(character);
  character.behaviorDetails=deriveBehavior(character);
  return character;
};
const randomSeed = () => window.crypto?.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random()*4294967295);
function rng(seed) { return () => { let n = seed += 0x6D2B79F5; n = Math.imul(n ^ n >>> 15,n | 1); n ^= n + Math.imul(n ^ n >>> 7,n | 61); return ((n ^ n >>> 14) >>> 0)/4294967296; }; }
const pick = (array,random = Math.random) => array[Math.floor(random()*array.length)];
const clampEmotion = number => Math.max(0,Math.min(100,Math.round(number)));
const emotionLabels={possession:'占有欲',expression:'表达欲',sensitivity:'敏感度',stability:'情绪稳定度',crazy:'疯批值'};
function pickEmotionKeys() {
  const keys=Object.keys(emotionLabels);
  for(let i=keys.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[keys[i],keys[j]]=[keys[j],keys[i]];}
  return keys.slice(0,3);
}
function matchEmotion(c,{force=false,keys=Object.keys(emotionLabels)}={}) {
  const base={possession:48,expression:52,sensitivity:52,stability:55,crazy:40};
  const modifiers={
    '轻浮系':{expression:22},'重力系':{possession:15,expression:-12,stability:15},
    '清冷系':{expression:-18,stability:8},'亲和系':{expression:9,stability:8},
    '危险系':{possession:20,stability:-12},'疏离系':{expression:-15},
    '高冷疏离':{expression:-12},'阳光开朗':{expression:10},'温柔可靠':{stability:7},
    '危险迷人':{possession:10},'病娇偏执':{possession:14,sensitivity:10},
    '高敏感':{sensitivity:22},'情绪稳定':{stability:21},
    '自毁型':{stability:-16,crazy:13},'自毁倾向':{stability:-14,crazy:18},
    '控制欲':{possession:18},'偏执':{possession:14,crazy:21},
    '忠诚':{stability:8},'敏感细腻':{sensitivity:18},'嘴甜会哄':{expression:16},
    '冲动热烈':{expression:14,crazy:10},'理性克制':{stability:12,crazy:-9},
  };
  for(const key of keys) {
    if(!force&&c.emotionTouched?.[key]) continue;
    const adjustment=[...c.impressions,...c.social,...c.traits].reduce((sum,label)=>sum+(modifiers[label]?.[key]||0),0);
    c[key]=clampEmotion(base[key]+adjustment+Math.floor(Math.random()*17)-8);
  }
}
const behaviorExamples={
  '轻浮系':['嘴甜，会主动制造暧昧','喜欢用玩笑试探对方','看似对谁都热情，真正动心后却有明显的偏爱'],
  '重力系':['不轻易承诺，但承诺后会兑现','不擅长说情话，习惯用行动表达','确认关系后，会不动声色地保护对方'],
  '清冷系':['很少说出心事，却会默默记住对方的习惯','信任建立后，才愿意慢慢卸下防备'],
  '亲和系':['会先照顾对方的感受，让相处变得轻松','在细节里回应对方没有说出口的需求'],
  '危险系':['惯用试探确认对方的心意','在想要掌控时，也必须学会尊重对方的选择'],
  '疏离系':['保持恰到好处的距离，动心后才慢慢靠近','越在乎越怕暴露自己的软肋'],
};
const behaviorLines={
  '主动追求':'会主动靠近，认真安排下一次见面',
  '先观察再选择':'先观察彼此是否合拍，再决定是否靠近',
  '被动等待':'把心事藏起来，等对方先迈出一步',
  '暧昧试探':'用一句玩笑试探心意，也留下一点退路',
  '直接表达':'确认心意时，会清楚地说给对方听',
  '默默付出':'不急着说爱，先把在意放进日常行动',
  '习惯掌控':'会替对方预想很多事，也学着给对方空间',
  '容易吃醋':'在乎时会吃醋，最终仍需要坦诚沟通',
};
function deriveBehavior(c) {
  const impressionStyle={'高冷疏离':'清冷系','阳光开朗':'亲和系','温柔可靠':'重力系','危险迷人':'危险系','神秘莫测':'疏离系','病娇偏执':'危险系','清爽干净':'亲和系','元气十足':'亲和系','优雅从容':'清冷系','慵懒随性':'疏离系','沉稳寡言':'重力系','锋芒毕露':'危险系'};
  const lead=c.social.find(label=>behaviorExamples[label])||impressionStyle[c.impressions[0]]||'亲和系';
  const lines=behaviorExamples[lead];
  const nuance=c.crazy>75?'遇到失控的局面时，也会做出出人意料的选择':c.stability<40?'面对冲突时需要一点时间平复情绪':c.expression>70?'喜欢把喜欢说出口，让偏爱变得看得见':c.sensitivity>70?'能察觉对方细小的情绪变化':'在熟悉的相处里，逐渐表达真正的自己';
  const characterDetail=c.traits.includes('忠诚')?'认定关系之后，会反复兑现自己的承诺':c.traits.includes('嘴硬心软')?'嘴上不承认，行动却总比话先一步':c.traits.includes('控制欲')?'希望成为对方特别的存在，也要学会尊重边界':c.social.includes('高敏感')?'会留意对方一句话里藏着的情绪':c.traits.includes('自毁倾向')||c.social.includes('自毁型')?'越在意越容易退缩，但仍期待被坚定选择':null;
  return [behaviorLines[c.behavior]||behaviorLines['先观察再选择'],...lines.slice(0,2),characterDetail||nuance,nuance];
}
function refreshCharacterBehavior(c){ c.behaviorDetails=deriveBehavior(c); }
function coreValue(c,key){ return c[key]; }
let state = {
  step:0,visited:0,moods:[1],relationships:['年上 × 年下'],background:0,
  characters:[createCharacter(),createCharacter(true)],
  relation:{types:[0],tags:['双向暗恋'],power:'主动追求',juicy:['醉酒告白'],mode:'甜蜜日常'},
  seed:0,
};
let relationshipBatch = DATA.relationships.slice(0,6);
let relationshipDeck = DATA.relationships.slice(6);
let currentStory = null;
let loadingTimer = null;
let toastTimer = null;
function toast(message) {
  const node = $('#toast'); node.textContent = message; node.classList.add('visible');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('visible'),2300);
}
function toggleLimited(array,item,limit) {
  const position = array.indexOf(item);
  if(position >= 0) array.splice(position,1);
  else { if(array.length >= limit) array.shift(); array.push(item); }
}
function chip(value,selected,action,path,extra = '') {
  let label = escapeHTML(value);
  if(path==='relationships' && value.includes(' × ')) {
    const [left,right] = value.split(' × ');
    label = `<span class="pair-label"><span>${escapeHTML(left)} ×</span> <span>${escapeHTML(right)}</span></span>`;
  }
  return `<button type="button" class="chip ${selected?'selected':''}" data-action="${action}" data-path="${path}" data-value="${escapeHTML(value)}" aria-pressed="${selected}" ${extra}>${label}${selected?'<span class="checkmark" aria-hidden="true">✓</span>':''}</button>`;
}
function chipGroup(values,selection,action,path,classes = '') {
  return `<div class="chips ${classes}">${values.map(value => chip(value,Array.isArray(selection)?selection.includes(value):selection===value,action,path)).join('')}</div>`;
}
function title(text,hint = '',small = '') {
  return `<h2><span class="spark" aria-hidden="true">✦</span>${text}${small?`<small>${small}</small>`:''}</h2>${hint?`<p class="hint">${hint}</p>`:''}`;
}
function carousel(id,content,classes) {
  return `<div class="carousel-wrap"><button class="carousel-arrow prev" type="button" data-action="scroll" data-target="${id}" data-dir="-1" aria-label="向左滑动">${icon('back')}</button><div class="scroller" id="${id}"><div class="${classes}">${content}</div></div><button class="carousel-arrow next" type="button" data-action="scroll" data-target="${id}" data-dir="1" aria-label="向右滑动">${icon('next')}</button></div>`;
}
function selectedSummary(items,action,path) {
  if(!items.length) return '';
  return `<div class="selected-summary">${items.map((item,i) => `<span class="summary-pill">${i===0?'已选择：':''}${escapeHTML(item)}<button type="button" data-action="${action}" data-path="${path}" data-value="${escapeHTML(item)}" aria-label="取消${escapeHTML(item)}">×</button></span>`).join('')}</div>`;
}
function primary(label,action = 'next') {
  return `<div class="bottom-action"><button type="button" class="primary" data-action="${action}">${state.step>0?'<span aria-hidden="true">✦</span>':''}${label}<span class="trailing">${icon('next')}</span></button></div>`;
}
function header() {
  return `<nav class="top-nav"><button type="button" class="icon-button" data-action="back" aria-label="返回">${icon('back')}</button><div class="nav-capsule"><button type="button" data-action="menu" aria-label="更多选项">${icon('dots')}</button><span class="divider"></span><button type="button" data-action="about" aria-label="使用说明">${icon('circle')}</button></div></nav><div class="brand"><h1>OC Blind Box<sup>✦</sup></h1><p>${state.step===3?'为两位主角设定专属关系':'抽一对属于你的故事主角'}</p></div>${state.step<4?`<ol class="steps">${['故事偏好','主角一','主角二','关系设定'].map((name,i) => `<li class="step ${state.step===i?'active':i<state.step?'done':''}"><button type="button" data-action="goto" data-step="${i}" aria-label="第${i+1}步：${name}" ${state.step===i?'aria-current="step"':''}><span class="step-dot">${i<state.step?icon('check'):i+1}</span><span class="step-name">${name}</span></button></li>`).join('')}</ol>`:''}`;
}
function render(scroll = true) {
  if(SETTINGS_ONLY && state.step>3) state.step=3;
  const shell = $('#shell');
  shell.className = `page-shell ${state.step===4?'loading-page':state.step===5?'result-page':''}`;
  $('#header').innerHTML = header();
  $('#footer').hidden = state.step===4;
  $('#main').className = scroll ? 'page-enter' : '';
  $('#main').innerHTML = state.step===0?home():state.step===1||state.step===2?characterPage(state.step-1):state.step===3?relationPage():state.step===4?loadingPage():resultPage();
  if(scroll) window.scrollTo({top:0,behavior:'instant'});
}
function home() {
  const moodCards = DATA.moods.map((name,i) => `<button type="button" class="image-option ${state.moods.includes(i)?'selected':''}" style="grid-column:${i%4+1};grid-row:${Math.floor(i/4)+1}" data-action="mood" data-value="${i}" aria-pressed="${state.moods.includes(i)}"><img src="assets/${DATA.moodArtwork[i]}" alt="${name}" draggable="false"><span class="option-label">${name}</span>${state.moods.includes(i)?'<span class="checkmark" aria-hidden="true">✓</span>':''}</button>`).join('');
  const backgrounds = DATA.backgrounds.map((name,i) => `<button type="button" class="image-option ${state.background===i?'selected':''}" data-action="background" data-value="${i}" aria-pressed="${state.background===i}"><img src="assets/${i===5?'background-5-abstract.jpg':`background-${i}.jpg`}" alt="${name}" draggable="false"><span class="option-label">${name}</span>${state.background===i?'<span class="checkmark" aria-hidden="true">✓</span>':''}</button>`).join('');
  return `<div class="home-page"><section class="section">${title('故事氛围','选择你喜欢的故事风格（最多2个）')}${carousel('mood-carousel',moodCards,'mood-grid')}</section><section class="section"><div class="section-heading">${title('关系偏好')}<button type="button" class="shuffle-button" data-action="shuffle-relationships">${icon('refresh')}换一换</button></div><p class="hint">${SETTINGS_ONLY?'挑喜欢的角色组合与关系梗（最多3个）；之后再确定他们的故事开端。':'挑喜欢的角色组合与关系梗（最多3个），会写进故事；之后再确定他们的故事开端。'}</p>${chipGroup(relationshipBatch,state.relationships,'preference','relationships','equal-three')}${selectedSummary(state.relationships,'preference','relationships')}</section><section class="section">${title('故事背景','选择一个故事背景')}${carousel('background-carousel',backgrounds,'background-row')}</section>${primary('下一步：选择主角一')}</div>`;
}
function dropdown(path,values,selected,placeholder = '请选择',prefix = '') {
  return `<div class="select-wrap">${prefix?`<span class="select-prefix">${prefix}</span>`:''}<select data-field="${path}" aria-label="${escapeHTML(prefix||path.split('.').at(-1))}" class="${selected?'':'placeholder'}">${placeholder?`<option value="">${placeholder}</option>`:''}${values.map(value=>`<option value="${escapeHTML(value)}" ${selected===value?'selected':''}>${escapeHTML(value)}</option>`).join('')}</select></div>`;
}
function numberField(path,value,label,min,max,unit) {
  return `<div class="number-control"><input class="input" type="number" id="${path.split('.').at(-1)}-${path.split('.')[1]}" data-field="${path}" aria-label="${label}" inputmode="decimal" min="${min}" max="${max}" step="0.1" value="${value}" placeholder="${label}"><span class="number-unit">${unit}</span><div class="number-steps"><button type="button" data-action="adjust-number" data-path="${path}" data-delta="1" aria-label="${label}增加1">＋</button><button type="button" data-action="adjust-number" data-path="${path}" data-delta="-1" aria-label="${label}减少1">－</button></div></div>`;
}
function characterPage(index) {
  const c = state.characters[index]; const path = `characters.${index}`;
  const avatar = c.gender==='女'?'female':'male';
  const impressionDisplay=Array.from({length:Math.ceil(DATA.impressions.length/6)},(_,i)=>{
    const group=DATA.impressions.slice(i*6,i*6+6);
    return [group[0],group[3],group[1],group[4],group[2],group[5]].filter(Boolean);
  }).flat();
  return `<div class="character-page" data-character="${index}"><div class="character-basic">${title('基础信息')}<div class="avatar-card ${avatar}"><img src="assets/avatar-${avatar}.jpg" alt="${index===0?'主角一':'主角二'}${c.gender==='女'?'女生':'男生'}底头像"></div><section class="basic-fields"><div class="field"><label for="name-${index}">姓名</label><input class="input" id="name-${index}" data-field="${path}.name" maxlength="20" placeholder="请输入名字（可选）" value="${escapeHTML(c.name)}"></div><div class="field"><label for="age-${index}">年龄</label>${numberField(`${path}.age`,c.age,'年龄',1,120,'岁')}</div><div class="field"><label>性别</label><div class="mini-chips">${DATA.gender.map(v=>chip(v,c.gender===v,'character-single',`${path}.gender`)).join('')}</div></div><div class="field"><label for="height-${index}">身高</label>${numberField(`${path}.height`,c.height,'身高',50,260,'cm')}</div></section></div><section class="section impression">${title('第一印象','','最多选 1 项')}<div class="scroller impression-scroller" id="impression-carousel-${index}">${chipGroup(impressionDisplay,c.impressions,'character-impression',`${path}.impressions`,'impression-grid')}</div>${c.impressions.length?`<p class="impression-description">${escapeHTML(DATA.impressionDetails[c.impressions[0]])}</p>`:''}</section><div class="character-grid"><section class="subsection temperament-section">${characterOptionGrid(index,'social','情绪气质',2)}</section><section class="subsection trait-section">${characterOptionGrid(index,'traits','性格底色',3)}</section><section class="subsection emotion-section">${title('情绪属性','','0–100')}${c.emotionKeys.map(key=>`<div class="range-row"><label for="${key}-${index}">${emotionLabels[key]}</label><input id="${key}-${index}" type="range" min="0" max="100" value="${c[key]}" style="--value:${c[key]}%" data-field="${path}.${key}" aria-label="${emotionLabels[key]}"><output>${c[key]}</output></div>`).join('')}</section><section class="subsection character-features">${title('人物特性')}<div class="core-rows"><label class="core-row"><span>TA 最想得到什么</span>${dropdown(`${path}.desire`,DATA.desires,c.desire,'请选择')}</label><label class="core-row"><span>TA 最害怕失去什么</span>${dropdown(`${path}.fear`,DATA.fears,c.fear,'请选择')}</label></div><div class="compact-bottom"><section class="subsection moral-section">${title('道德立场')}${dropdown(`${path}.morality`,DATA.morality,c.morality,'请选择')}<details class="compact-extra" id="moral-extra-${index}"><summary>底线设定</summary><div class="extra-content">${dropdown(`${path}.boundary`,DATA.boundaries,c.boundary,'请选择底线')}<button type="button" class="gentle-button" data-action="random-morality" data-index="${index}">${icon('refresh')}随机匹配</button></div></details></section><section class="subsection skills-section">${title('能力与弱点')}<details class="compact-picker" id="skills-extra-${index}"><summary>${c.ability.length||c.weakness.length?escapeHTML([...c.ability,...c.weakness].join('、')):'请选择'}</summary><div class="extra-content"><div class="skill-group"><h3>能力 · 最多 2 项</h3>${chipGroup(DATA.abilities,c.ability,'character-multi',`${path}.ability`,'skill-grid')}</div><div class="skill-group"><h3>弱点 · 最多 2 项</h3>${chipGroup(DATA.weaknesses,c.weakness,'character-multi',`${path}.weakness`,'skill-grid')}</div><button type="button" class="gentle-button" data-action="random-skills" data-index="${index}">${icon('refresh')}随机匹配</button></div></details></section></div></section></div><section class="notes behavior-card">${title('关系中的表现','','可选')}${chipGroup(DATA.behaviors,c.behavior,'character-single',`${path}.behavior`,'behavior-grid')}<p class="behavior-preview">${escapeHTML(c.behaviorDetails[0]||'')}</p></section><section class="notes"><label for="notes-${index}">✦ 出身经历与自定义补充 <small>（可选）</small></label><p class="notes-prompt">还有什么特别的经历或设定，希望这个角色拥有？</p><textarea id="notes-${index}" data-field="${path}.notes" maxlength="200" placeholder="例如：曾经被重要的人背叛、拥有特殊身份……">${escapeHTML(c.notes)}</textarea><span class="counter">${c.notes.length} / 200</span></section>${primary(index===0?'下一步：选择主角二':'下一步：设定双人关系')}</div>`;
}
function characterOptionGrid(index,key,heading,limit){
  const path=`characters.${index}.${key}`;
  const selected=state.characters[index][key];
  const choices=[];
  for(let start=0;start<DATA[key].length;start+=10){
    const group=DATA[key].slice(start,start+10);
    const columns=Math.ceil(group.length/2);
    for(let column=0;column<columns;column++){
      choices.push(group[column]);
      if(group[column+columns]) choices.push(group[column+columns]);
    }
  }
  return `${title(heading,'',`最多选 ${limit} 项`)}<div class="scroller character-choice-scroller" id="${key}-carousel-${index}">${chipGroup(choices,selected,'character-multi',path,'character-batch')}</div>${selectedSummary(selected,'character-multi',path)}`;
}
function twoRowChoices(values,selected,action,path,classes){
  const arranged=[];
  for(let start=0;start<values.length;start+=10){
    const group=values.slice(start,start+10),columns=group.length>5?5:Math.ceil(group.length/2);
    for(let column=0;column<columns;column++){
      arranged.push(group[column]);
      arranged.push(group[column+columns]||null);
    }
  }
  const options=arranged.map(value=>value?chip(value,selected.includes(value),action,path):'<span class="choice-placeholder" aria-hidden="true"></span>').join('');
  return `<div class="scroller relation-choice-scroller" id="${path.replace('.','-')}-scroller"><div class="chips ${classes}">${options}</div></div>`;
}
function relationPage() {
  const r = state.relation;
  const relationCards = DATA.relationTypes.map((name,i)=>`<button type="button" class="relation-option ${i>=5?'text-option':''} ${r.types.includes(i)?'selected':''}" data-action="relation-type" data-path="relation.types" data-value="${i}" aria-pressed="${r.types.includes(i)}">${i<5?`<img src="assets/relation-${i}.jpg" alt="${name}">`:'<span class="text-option-art" aria-hidden="true">✦</span>'}<span class="label">${name}</span>${r.types.includes(i)?'<span class="checkmark" aria-hidden="true">✓</span>':''}</button>`).join('');
  const firstFemale = state.characters[0].gender==='女'; const secondFemale = state.characters[1].gender==='女';
  return `<div class="relation-page"><div class="portrait-pair"><img src="assets/portrait-${firstFemale?'female':'male'}.jpg" alt="主角一插画"><span class="pair-orbit" aria-hidden="true"></span><span class="pair-star" aria-hidden="true">✦</span><img src="assets/portrait-${secondFemale?'female':'male'}.jpg" alt="主角二插画"></div><section class="section">${title('故事开端','','最多选1个')}<p class="hint">确定两人如何相识或走近，决定故事的开篇。</p>${carousel('relation-carousel',relationCards,'relation-row')}<div class="selected-summary relation-type-summary" aria-live="polite">${r.types.length?`已选：${r.types.map(i=>DATA.relationTypes[i]).join('、')}`:''}</div></section><section class="section">${title('关系标签','','最多选3个')}${twoRowChoices(DATA.relationTags,r.tags,'relation-multi','relation.tags','relation-tags')}</section><section class="section">${title('关系中的权力与主动性')}${chipGroup(DATA.power,r.power,'relation-single','relation.power','power-grid')}<p class="relation-detail power-detail" aria-live="polite">${escapeHTML(DATA.powerDetails[r.power])}</p></section><section class="section">${title('Juicy 剧情梗','','可选，最多选2个')}${twoRowChoices(DATA.juicy,r.juicy,'relation-multi','relation.juicy','juicy-grid')}</section><section class="section">${title('双人互动模式')}${chipGroup(DATA.modes,r.mode,'relation-single','relation.mode','mode-grid')}<p class="relation-detail mode-detail" aria-live="polite">${escapeHTML(DATA.modeDetails[r.mode])}</p></section>${SETTINGS_ONLY?'':`<section class="section">${title('双人故事卡预览')}<button type="button" class="story-preview" data-action="generate" aria-label="查看双人故事卡"><img src="assets/preview.jpg" alt="两位主角的原始双人故事插画"><span class="preview-arrow">${icon('next')}</span></button></section>${primary('生成双人故事卡','generate')}`}</div>`;
}
function loadingPage() {
  return `<div class="loading-screen" role="status" aria-label="正在整理你的角色设定，开启专属故事卡"><div class="loading-top-cover"></div><button class="icon-button loading-back" data-action="back" type="button" aria-label="返回关系设定">${icon('back')}</button><div class="loading-stars" aria-hidden="true"><span>✦</span><span>✦</span><span>✧</span><span>✦</span></div><div class="loading-progress" aria-hidden="true"><span></span></div></div>`;
}
function resultPage() {
  if(!currentStory) currentStory = generateStory();
  return `<div class="result-header"><h1>✦ 你的 OC 故事卡 ✦</h1><p>这是属于你们的故事，<br>愿它成为你们相遇的开始。</p></div><article class="story-card" id="story-card"><div class="story-cover"><img src="assets/cover.jpg" alt="命定的相遇：保留的原始双人插画"></div><div class="story-copy"><h2>${icon('story')}故事简介</h2>${currentStory.paragraphs.map(p=>`<p>${escapeHTML(p)}</p>`).join('')}<div class="signature">${escapeHTML(currentStory.names.join(' × '))} ✧</div></div></article><div class="result-actions"><button type="button" class="result-button dark" data-action="save">${icon('download')}保存到相册 ✦</button><button type="button" class="result-button" data-action="share">${icon('share')}分享故事卡 ✦</button><button type="button" class="result-button stacked" data-action="regenerate">${icon('refresh')}<span class="button-text">再来一次<small>重新生成一张故事卡 ✦</small></span></button><button type="button" class="result-button stacked" data-action="edit">${icon('edit')}<span class="button-text">编辑设定<small>调整设定后重新生成 ✦</small></span></button></div>`;
}
function shuffleRelationships() {
  if(relationshipDeck.length<6) {
    relationshipDeck=DATA.relationships.filter(value=>!relationshipBatch.includes(value));
  }
  const random=rng(randomSeed());
  for(let i=relationshipDeck.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [relationshipDeck[i],relationshipDeck[j]]=[relationshipDeck[j],relationshipDeck[i]];
  }
  relationshipBatch=relationshipDeck.splice(0,6);
  rerenderSelection();
}
function getPath(path) { return path.split('.').reduce((object,key)=>object[key],state); }
function setPath(path,value) { const keys = path.split('.'); const last = keys.pop(); const parent = keys.reduce((object,key)=>object[key],state); parent[last]=value; }
function rerenderSelection() {
  const positions = Array.from(document.querySelectorAll('.scroller')).map(node=>[node.id,node.scrollLeft]);
  const opened = Array.from(document.querySelectorAll('details[open][id]')).map(node=>node.id);
  const scroll = window.scrollY; render(false);
  positions.forEach(([id,left])=>{ const el=document.getElementById(id); if(el) el.scrollLeft=left; });
  opened.forEach(id=>{ const el=document.getElementById(id); if(el)el.open=true; });
  window.scrollTo({top:scroll,behavior:'instant'});
}
function updateRelationSelection(path) {
  const selected=getPath(path);
  document.querySelectorAll(`[data-path="${path}"]`).forEach(button=>{
    const active=Array.isArray(selected)?selected.includes(path==='relation.types'?Number(button.dataset.value):button.dataset.value):selected===button.dataset.value;
    button.classList.toggle('selected',active);
    button.setAttribute('aria-pressed',String(active));
    const mark=button.querySelector('.checkmark');
    if(active&&!mark)button.insertAdjacentHTML('beforeend','<span class="checkmark" aria-hidden="true">✓</span>');
    if(!active&&mark)mark.remove();
  });
  if(path==='relation.types'){
    const summary=$('.relation-type-summary');
    summary.textContent=selected.length?`已选：${selected.map(i=>DATA.relationTypes[i]).join('、')}`:'';
  }
  if(path==='relation.power')$('.power-detail').textContent=DATA.powerDetails[selected];
  if(path==='relation.mode')$('.mode-detail').textContent=DATA.modeDetails[selected];
}
function go(step) { clearTimeout(loadingTimer); state.step=SETTINGS_ONLY?Math.min(3,Math.max(0,step)):step; if(step<4) state.visited=Math.max(state.visited,step); render(); }
function startGeneration() {
  if(SETTINGS_ONLY) return;
  $('#modal').close(); state.seed=randomSeed(); state.step=4; render();
  clearTimeout(loadingTimer);
  loadingTimer=setTimeout(()=>{ currentStory=generateStory(); go(5); },2350);
}

// Front-end blind-box combinations, not a network AI service.
function generateStory() {
  const random=rng(state.seed); const [a,b]=state.characters; const r=state.relation;
  const nameA=a.name.trim()||(a.gender==='女'?'林晚星':'陆时序');
  const nameB=b.name.trim()||(b.gender==='男'?'江予白':'沈知遥');
  const sceneSets=[
    ['城市的最后一班地铁停运时','一场突如其来的暴雨里','旧街区的书店即将打烊时','一封寄错地址的信送达后'],
    ['图书馆闭馆前的十分钟里','校园文化节的最后一夜','那年盛夏的社团招新日','毕业展布置到深夜时'],
    ['家族晚宴的灯光亮起时','一份意外的合作协议签下后','旧宅里那架钢琴再次响起时','一场看似平静的宴会结束后'],
    ['风起云涌的异世界里','月光照进浮空城的那一夜','通往旧王城的旅途中','被遗忘的魔法书翻开时'],
    ['迷雾笼罩的旧宅调查中','一封没有署名的邀请抵达后','钟楼停在午夜的那一刻','旧档案中的线索再次出现时'],
    ['末日后的科技废墟中','废弃空间站的通讯恢复时','失落城市的能源核心重启后','最后一座避难城收到求援信号时'],
    ['架空古都的一场灯会里','月光照进深宫长廊的那一夜','江南旧巷的茶馆即将打烊时','通往边城的旅途中'],
  ];
  const relationshipHooks={
    '青梅竹马':'从小并肩长大的两个人，忽然发现熟悉的目光里藏着另一种答案。',
    '宿敌':'曾经针锋相对的两个人，因为同一个秘密被迫站到了同一边。',
    '先婚后爱':'一份原本只约定未来的契约，让两个人开始学着走进彼此的日常。',
    '上下级':'工作之外的一次偶遇，让原本礼貌的距离悄悄发生了变化。',
    '合租':'一次意外的合租，让玄关多了一双鞋，也让生活多了一个等待的人。',
    '错发消息':'一条发错对象的消息，把两个人都不打算说出口的话送到了对方面前。',
    '临时同盟':'为了完成同一个目标，他们暂时结盟，却发现合作比想象中更难结束。',
    '旧识重逢':'多年未见的旧识再次相遇，最熟悉的称呼背后已经藏了新心事。',
    '婚约生变':'一份原本确定的婚约突然生变，他们第一次认真询问彼此想要什么。',
    '身份错认':'一场身份错认让他们以陌生人的方式相识，真相揭晓时又得重新认识彼此。',
    '意外救援':'一次意外救援让两人的命运交错，获救的人却先记住了对方的眼神。',
    '共同调查':'一条意外线索把他们带进同一场调查，各自知道的那一半恰好能拼成答案。',
    '命运重启':'一段本以为已经结束的经历忽然重启，这次他们决定一起改写那道遗憾。',
  };
  const selectedTypes=r.types.map(i=>DATA.relationTypes[i]);
  const opening=`在${pick(sceneSets[state.background],random)}，${nameA}与${nameB}的故事有了新的开始。`;
  const hook=selectedTypes.map(t=>relationshipHooks[t]).filter(Boolean).join('');
  const traitA=a.impressions[0]||'高冷疏离'; const traitB=b.impressions[0]||'温柔可靠';
  const intros=`初见时，${nameA}给人${traitA}的印象：${DATA.impressionDetails[traitA]}；${nameB}则像${traitB}：${DATA.impressionDetails[traitB]}。`;
  const persona=`${nameA}带着${a.social.join('、')||'沉静'}的气质，也有${a.traits.join('、')||'温柔'}的一面；${nameB}的${b.social.join('、')||'独特'}气质之下，藏着${b.traits.join('、')||'理性'}。`;
  const intimacy=`在亲密关系中，${nameA}${a.behaviorDetails[0]||behaviorLines[a.behavior]}；${nameB}${b.behaviorDetails[0]||behaviorLines[b.behavior]}。${nameA}${a.behaviorDetails[1]||''}，${nameB}${b.behaviorDetails[1]||''}。${nameA}${a.behaviorDetails[3]||''}；${nameB}${b.behaviorDetails[3]||''}。`;
  const powers={
    '主动追求':`${nameA}先向前走了一步，把每一次靠近都变成认真而温柔的邀请。`,
    '先观察再选择':'两个人都没有急着给关系命名，而是在一次次相处里，确认彼此的真心。',
    '被动等待':`${nameA}把心事藏得很深，直到${nameB}终于读懂那些没有说出口的话。`,
    '暧昧试探':'每一次看似无意的试探，都在等对方给出一点更勇敢的回应。',
    '势均力敌':'谁也不肯先认输，却又总在对方需要的时候，毫不犹豫地伸出手。',
    '单方面追随':`${nameB}始终认真追随${nameA}的脚步，也慢慢学会不丢失自己的方向。`,
    '轮流主导':'他们轮流迈出第一步，让靠近不再是任何一方独自完成的事。',
    '暗中掌控':'看似从容的安排背后，藏着小心翼翼的在意；坦诚，成了他们必须面对的一课。',
  };
  const minor=[a,b].some(c=>Number(c.age)<18);
  const eventHooks={
    '醉酒告白':minor?'一次夜色里的真心话，让沉默已久的心意终于有了回声。':'一次微醺后的告白，让藏了许久的心意终于有了回声。',
    '吃醋误会':'一个小小的吃醋误会，让他们第一次认真谈起彼此在意的事。',
    '秘密曝光':'当一个被保护很久的秘密意外曝光，信任成了两个人共同的选择。',
    '意外同居':'一次临时借住，让他们发现对方藏在日常里的另一面。',
    '替身误会':'一场关于旧日身影的误会，让他们终于学会看见眼前真实的彼此。',
    '雨夜重逢':'多年后的一场雨夜重逢，让那句迟到的问候重新有了答案。',
    '假戏真做':'原本说好的配合演出，却在不经意间变成了真实的心动。',
    '失忆重逢':'即使旧日记忆模糊，他们还是在新的相处里，再一次认出了彼此。',
    '马甲掉落':'无意间露出的一点线索，让藏了许久的另一重身份终于被对方认出。',
    '未寄出的信':'一封没有寄出的信被偶然发现，原来许多错过都不是因为不在意。',
    '误认恩人':'他们终于对照了当年的细节，才发现那份感谢一直送错了方向。',
    '公开护短':'众人面前的一次维护，让谁都没说出口的偏爱变得再也藏不住。',
    '合作翻车':'精心安排的合作突然出错，他们一边收拾局面，一边学会真正信任对方。',
    '约定到期':'约定到期的那天，先开口的人问的不是何时离开，而是能不能留下。',
    '立场反转':'一次意外选择让彼此交换了位置，他们才明白对方此前的为难。',
    '双向隐瞒':'两个人各自守着善意的秘密，直到一次坦白让他们终于站到同一边。',
    '关键证人':'关键证人说出另一半真相，原本笃定的判断也随之改变。',
    '错过的约定':'迟到许久的赴约，让他们终于说清当年为何没能出现。',
  };
  const emotional=a.crazy>78||b.crazy>78?'当局面被推向失控边缘，他们学着在冲动之前，再看一眼彼此。':a.stability<40||b.stability<40?'冲突来临时，他们先给彼此平复情绪的时间，再认真谈清楚误解。':a.possession>75||b.possession>75?'在意与独占之间，他们学着让偏爱不变成束缚。':a.expression<45||b.expression<45?'他们把心意藏在细小的动作里，直到一次坦诚让距离慢慢消失。':a.sensitivity>70||b.sensitivity>70?'他们学着读懂彼此的情绪，也学着把误解说清楚。':'他们开始愿意把心事说给对方听，让不确定变成可以共同面对的事。';
  const modeLines={
    '甜蜜日常':'一起吃饭、等一场日落，也把平凡的日子过成独一无二的纪念。',
    '暧昧拉扯':'靠近与退让之间，每一个停顿都像一场还未揭晓的告白。',
    '互怼互宠':'嘴上谁都不肯退让，行动里却总藏着偏爱。',
    '强强对抗':'在一次次交锋中，他们学会了把彼此当作真正的同伴。',
    '慢热升温':'故事没有急着开始，心动却在每一天悄悄累积。',
    '互相试探':'每一次试探都比上一次更坦诚，直到他们愿意把底牌交给彼此。',
    '并肩破局':'他们把各自掌握的线索放在一起，终于找到只有两个人能走通的路。',
    '一追一躲':'一个人认真靠近，一个人慢慢学会停下脚步，回头说出真正的顾虑。',
    '嘴硬护短':'当面互不相让，面对外人时却总是最先替对方说话。',
    '轮流救场':'这一次由你替我解围，下一次换我稳稳接住你；默契在轮流救场中长成。',
  };
  const moodLines=[
    '这是一个关于陪伴与偏爱的故事。原来最好的心动，是有人愿意与你共享每一个明天。',
    '这是一个关于试探与心动的故事。藏在目光里的答案，终会在靠近时被听见。',
    '这是一个关于选择与默契的故事。棋逢对手，也可以成为彼此最值得信赖的人。',
    '这是一个关于爱与告别的故事。即使结局未必圆满，那些认真相伴的时刻依然值得珍藏。',
    '这是一个关于复仇与逆转的故事。他们联手揭穿谎言，让曾经被夺走的真相与公道，重新回到自己手中。',
    '这是一个关于成长与守护的故事。不是谁拯救了谁，而是他们愿意一起走出漫长的雨季。',
    '这是一个关于宿命与重逢的故事。无论命运让他们错过多少次，他们仍会沿着同一束光，重新找到彼此。',
    '这是一个关于禁忌与选择的故事。身份与立场划下了一条界线，却没能让两个人忽视那些无法说出口的心意。',
  ];
  // 首页偏好补充关系线索；关系页的故事开端决定开篇事件，两者各司其职。
  const preferences=state.relationships.filter(label=>!selectedTypes.includes(label) && !(label==='职场上下级'&&selectedTypes.includes('上下级')) && !(label==='宿敌变恋人'&&selectedTypes.includes('宿敌')));
  const context=preferences.length?`这段关系还带着${preferences.map(label=>`「${label}」`).join('、')}的色彩。`:'';
  const motivations=`${nameA}想得到${coreValue(a,'desire')}，却害怕失去${coreValue(a,'fear')}；${nameB}渴望${coreValue(b,'desire')}，最怕失去${coreValue(b,'fear')}。`;
  const ethics=`${nameA}坚持${a.morality}，底线是${a.boundary}；${nameB}倾向${b.morality}，不愿越过${b.boundary}。`;
  const talent=[a,b].map((c,i)=>c.ability.length?`${i?nameB:nameA}擅长${c.ability.join('与')}`:'').filter(Boolean).join('；');
  const flaws=[a,b].map((c,i)=>c.weakness.length?`${i?nameB:nameA}也会${c.weakness.join('、')}`:'').filter(Boolean).join('；');
  const notes=[a,b].map((c,i)=>c.notes.trim()?`${i?nameB:nameA}：${c.notes.trim()}`:'').filter(Boolean).join('；');
  const paragraph2=intros+persona;
  const paragraph3=intimacy+powers[r.power]+(r.juicy.length?eventHooks[pick(r.juicy,random)]:'')+emotional;
  // No generated media: each card continues to use the supplied original cover.
  const paragraphs=[opening+hook+context,paragraph2,paragraph3,motivations+ethics+(talent?`${talent}。`:'')+(flaws?`${flaws}。`:''),modeLines[r.mode]+moodLines[pick(state.moods.length?state.moods:[1],random)]];
  if(notes) paragraphs.push(`专属设定：${notes}`);
  return {title:'命定的相遇',names:[nameA,nameB],paragraphs,seed:state.seed};
}

function modalTop(titleText) { return `<div class="modal-top"><h2>${titleText}</h2><button class="close" type="button" data-action="close-modal" aria-label="关闭">×</button></div>`; }
function openModal(content) { $('#modal-content').innerHTML=content; if(!$('#modal').open) $('#modal').showModal(); }
function about() {
  if(SETTINGS_ONLY){
    openModal(`${modalTop('设定你的两位主角')}<p>依次选择故事偏好、填写两位主角的资料，再设定他们的关系。这一版只展示四步设定，不生成或展示双人故事卡。</p><p>填写内容只保留在当前浏览器页面中；当前分享链接仅用于打开这个设定页面，不会附带你填写的内容。</p><button class="primary" type="button" data-action="close-modal">开始设定 ✦</button>`);
    return;
  }
  openModal(`${modalTop('一张属于你们的故事')}<p>选一种故事氛围，写下两位原创角色，再为他们设定一段关系。点击预览或「生成双人故事卡」，就可以开启你的盲盒。</p><p>喜欢这张卡，可以保存为图片，也可以分享专属链接。链接会带上这一张卡的设定，好友打开即可看见同一段故事。</p><p>本版以剧情素材组合开盒，不调用 AI。人物姓名与说明只在浏览器中处理；分享链接时，会一同分享你填入的设定。</p><button class="primary" type="button" data-action="close-modal">开始你的故事 ✦</button>`);
}
function menu() { openModal(`${modalTop('你的故事手册')}<button class="modal-choice" type="button" data-action="goto" data-step="0">✦ 故事偏好</button><button class="modal-choice" type="button" data-action="goto" data-step="1">✦ 主角一设定</button><button class="modal-choice" type="button" data-action="goto" data-step="2">✦ 主角二设定</button><button class="modal-choice" type="button" data-action="goto" data-step="3">✦ 双人关系</button><button class="modal-choice" type="button" data-action="about">✦ 使用说明</button>`); }

function buildShareURL() {
  const payload={v:4,m:state.moods,p:state.relationships,b:state.background,c:state.characters,r:state.relation,s:state.seed};
  const bytes=new TextEncoder().encode(JSON.stringify(payload));
  let binary=''; bytes.forEach(byte=>binary+=String.fromCharCode(byte));
  const encoded=btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const url=new URL(location.href); url.hash=`card=${encoded}`; return url.href;
}
function restoreSharedCard() {
  if(SETTINGS_ONLY || !location.hash.startsWith('#card=')||location.hash.length>15000) return;
  try {
    const encoded=location.hash.slice(6).replace(/-/g,'+').replace(/_/g,'/');
    const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    const payload=JSON.parse(new TextDecoder().decode(bytes));
    if(![1,2,3,4].includes(payload.v)||!Array.isArray(payload.c)||payload.c.length!==2||!Number.isInteger(payload.s)||!Number.isInteger(payload.b)||payload.b<0||payload.b>=DATA.backgrounds.length) return;
    const filter=(array,valid,max)=>Array.isArray(array)?[...new Set(array.filter(x=>valid.includes(x)))].slice(0,max):[];
    state.moods=filter(payload.m,DATA.moods.map((_,i)=>i),2); state.relationships=filter(payload.p,DATA.relationships,3); state.background=payload.b;
    state.characters=payload.c.map((source,index)=>{
      const c=createCharacter(index===1);
      if(DATA.gender.includes(source.gender))c.gender=source.gender;
      if(DATA.fears.includes(source.fear))c.fear=source.fear;
      if(DATA.desires.includes(source.desire))c.desire=source.desire;
      if(DATA.morality.includes(source.morality))c.morality=source.morality;
      if(DATA.boundaries.includes(source.boundary))c.boundary=source.boundary;
      if(DATA.behaviors.includes(source.behavior))c.behavior=source.behavior;
      for(const [key,min,max] of [['age',1,120],['height',50,260]]) {
        const numeric=Number(source[key]);
        if(typeof source[key]==='number'&&Number.isFinite(numeric)&&numeric>=min&&numeric<=max)c[key]=Math.round(numeric*10)/10;
      }
      const oldImpressions={'轻浮系':'阳光开朗','重力系':'温柔可靠','清冷系':'高冷疏离','亲和系':'温柔可靠','危险系':'危险迷人','疏离系':'高冷疏离'};
      const migrated=payload.v<3&&Array.isArray(source.impressions)?source.impressions.map(label=>oldImpressions[label]||label):source.impressions;
      const selectedImpression=filter(migrated,DATA.impressions,1);
      if(selectedImpression.length)c.impressions=selectedImpression;
      for(const key of ['social','traits']) {
        const legacyTraits={'傲娇':'嘴硬心软','温柔':'敏感细腻','理性':'理性克制','占有欲强':'控制欲','口是心非':'嘴硬心软','恶趣味':'腹黑'};
        const sourceLabels=key==='traits'&&payload.v<4&&Array.isArray(source[key])?source[key].map(label=>legacyTraits[label]||label):source[key];
        const selected=filter(sourceLabels,DATA[key],key==='traits'?3:2);
        if(selected.length)c[key]=selected;
      }
      if(payload.v<3&&Array.isArray(source.impressions)) {
        const oldStyle=source.impressions.find(label=>Object.hasOwn(oldImpressions,label));
        if(oldStyle&&!c.social.includes(oldStyle))c.social=[oldStyle,...c.social].slice(0,2);
      }
      if(Array.isArray(source.aura)&&source.aura.length&&!filter(source.social,DATA.social,2).length){
        c.social=filter(source.aura,DATA.social,2);
      }
      c.ability=filter(Array.isArray(source.ability)?source.ability:[source.ability],DATA.abilities,2);
      c.weakness=filter(Array.isArray(source.weakness)?source.weakness:[source.weakness],DATA.weaknesses,2);
      if(Array.isArray(source.emotionKeys)){
        const keys=source.emotionKeys.filter(key=>Object.hasOwn(emotionLabels,key));
        if(new Set(keys).size===3&&keys.length===3)c.emotionKeys=keys;
      }
      for(const key of Object.keys(emotionLabels)) if(Number.isFinite(source[key]))c[key]=clampEmotion(source[key]);
      if(source.emotionTouched&&typeof source.emotionTouched==='object') for(const key of Object.keys(emotionLabels)) if(source.emotionTouched[key]===true)c.emotionTouched[key]=true;
      for(const key of ['name','notes']) if(typeof source[key]==='string')c[key]=source[key].slice(0,key==='notes'?200:20);
      if(payload.v<4){
        const legacy=[source.desireCustom,source.fearCustom].filter(value=>typeof value==='string'&&value.trim());
        if(legacy.length)c.notes=[c.notes,`旧设定：${legacy.join('、')}`].filter(Boolean).join('；').slice(0,200);
        if(payload.v===1&&typeof source.weakness==='string'&&source.weakness.length&&!DATA.weaknesses.includes(source.weakness))c.notes=[c.notes,`弱点：${source.weakness}`].filter(Boolean).join('；').slice(0,200);
      }
      c.behaviorDetails=deriveBehavior(c);
      return c;
    });
    const r=payload.r||{}; state.relation.types=filter(r.types,DATA.relationTypes.map((_,i)=>i),DATA.relationTypes.length).slice(-1); state.relation.tags=filter(r.tags,DATA.relationTags,3); state.relation.juicy=filter(r.juicy,DATA.juicy,2);
    if(DATA.power.includes(r.power)) state.relation.power=r.power; if(DATA.modes.includes(r.mode)) state.relation.mode=r.mode;
    state.seed=payload.s;state.step=5;state.visited=3;currentStory=generateStory();
  } catch { /* Invalid links open the untouched creation flow. */ }
}
async function shareCard() {
  const url=buildShareURL();
  if(navigator.share) {
    try { await navigator.share({title:'你的 OC 故事卡 · 命定的相遇',text:`${currentStory.names.join(' × ')}，这一段故事属于我们。`,url}); return; }
    catch(error) { if(error.name==='AbortError') return; }
  }
  openModal(`${modalTop('分享这一场相遇')}<p>复制专属链接，好友打开即可看见这张故事卡。链接包含你填入的角色设定。</p><div class="share-text" id="share-url">${escapeHTML(url)}</div><button class="primary" type="button" data-action="copy-link">复制故事卡链接 ✦</button>`);
}
async function copyLink() {
  const url=buildShareURL();
  try { await navigator.clipboard.writeText(url); $('#modal').close();toast('故事链接复制好啦 ✦'); }
  catch { const node=$('#share-url');const range=document.createRange();range.selectNodeContents(node);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);toast('选中链接，分享你的故事 ✦'); }
}
function loadImage(src) { return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;}); }
function drawWrapped(ctx,text,x,y,width,lineHeight) {
  let line='';
  for(const character of text) { if(character==='\n'||ctx.measureText(line+character).width>width){ctx.fillText(line,x,y);y+=lineHeight;line=character==='\n'?'':character;}else line+=character; }
  if(line) {ctx.fillText(line,x,y);y+=lineHeight;} return y;
}
let exportedObjectURL=null;
async function exportCard() {
  const cover=await loadImage('assets/cover.jpg');const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');
  const width=1080;ctx.font='29px "Songti SC", "STSong", serif';
  const allText=currentStory.paragraphs.join('\n\n');
  let lines=0,line='';for(const c of allText){if(c==='\n'||ctx.measureText(line+c).width>876){lines++;line=c==='\n'?'':c;}else line+=c;}lines++;
  const imageH=Math.round(936*cover.height/cover.width);const height=260+imageH+lines*49+170;
  canvas.width=width;canvas.height=height;
  const gradient=ctx.createLinearGradient(0,0,width,height);gradient.addColorStop(0,'#ffffff');gradient.addColorStop(1,'#f5f2ff');ctx.fillStyle=gradient;ctx.fillRect(0,0,width,height);
  ctx.strokeStyle='#d8d0e9';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(350,180,880,250,-.55,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(540,height-140,780,170,-.15,0,Math.PI*2);ctx.stroke();
  ctx.textAlign='center';ctx.fillStyle='#3c344c';ctx.font='52px "Songti SC", "STSong", serif';ctx.fillText('✦ 你的 OC 故事卡 ✦',540,102);ctx.font='27px "Songti SC", "STSong", serif';ctx.fillStyle='#9485a9';ctx.fillText('愿它成为你们相遇的开始。',540,157);
  ctx.save();ctx.beginPath();ctx.roundRect(72,210,936,imageH+lines*49+103,30);ctx.clip();ctx.drawImage(cover,72,210,936,imageH);ctx.fillStyle='#fdfcff';ctx.fillRect(72,210+imageH,936,lines*49+108);ctx.restore();
  ctx.textAlign='left';ctx.fillStyle='#494052';ctx.font='34px "Songti SC", "STSong", serif';ctx.fillText('✧ 故事简介',103,210+imageH+52);ctx.font='29px "Songti SC", "STSong", serif';ctx.fillStyle='#887a96';const end=drawWrapped(ctx,allText,103,210+imageH+105,875,49);
  ctx.textAlign='center';ctx.font='26px "Songti SC", "STSong", serif';ctx.fillStyle='#9a8cae';ctx.fillText(`${currentStory.names.join(' × ')}  ·  你的专属 OC`,540,Math.min(height-35,end+48));
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw new Error('image export');return blob;
}
async function saveCard(button) {
  button?.classList.add('is-busy');
  try {
    const blob=await exportCard();
    const filename='OC-命定的相遇.png'; const file=new File([blob],filename,{type:'image/png'});
    if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&navigator.canShare?.({files:[file]})){
      try{await navigator.share({files:[file],title:'你的 OC 故事卡'});return;}catch(error){if(error.name==='AbortError')return;}
    }
    if(exportedObjectURL)URL.revokeObjectURL(exportedObjectURL); exportedObjectURL=URL.createObjectURL(blob);
    const link=document.createElement('a');link.href=exportedObjectURL;link.download=filename;link.click();
    openModal(`${modalTop('你的故事，收藏好啦')}<div class="download-preview"><img class="modal-image" src="${exportedObjectURL}" alt="可保存的完整OC故事卡"></div><p>手机端可长按图片保存到相册；电脑端将下载 PNG 图片。</p><a class="download-link" href="${exportedObjectURL}" download="${filename}">下载完整故事卡 ✦</a>`);
  }catch{openModal(`${modalTop('收藏这一场相遇')}<p>可以先截屏保存这一张卡，或复制专属链接，随时回来查看。</p><button class="primary" type="button" data-action="share">分享故事卡 ✦</button>`);}
  finally{button?.classList.remove('is-busy');}
}

document.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]');if(!button)return;
  const action=button.dataset.action;const path=button.dataset.path;const value=button.dataset.value;
  switch(action){
    case 'next':go(Math.min(3,state.step+1));break;
    case 'back': if(state.step>=4)go(3);else if(state.step>0)go(state.step-1);else menu();break;
    case 'goto':$('#modal').close();go(Number(button.dataset.step));break;
    case 'mood':toggleLimited(state.moods,Number(value),2);rerenderSelection();break;
    case 'background':state.background=Number(value);rerenderSelection();break;
    case 'preference':toggleLimited(getPath(path),value,3);rerenderSelection();break;
    case 'shuffle-relationships':shuffleRelationships();break;
    case 'character-impression': {
      const c=state.characters[Number(path.split('.')[1])];
      c.impressions[0]=value;
      matchEmotion(c);refreshCharacterBehavior(c);rerenderSelection();break;
    }
    case 'character-single': {
      setPath(path,value);
      const c=state.characters[Number(path.split('.')[1])];
      if(path.endsWith('.behavior'))refreshCharacterBehavior(c);
      rerenderSelection();break;
    }
    case 'character-multi': {
      toggleLimited(getPath(path),value,path.endsWith('.traits')?3:2);
      const c=state.characters[Number(path.split('.')[1])];
      if(/\.(impressions|social|traits)$/.test(path)){matchEmotion(c);refreshCharacterBehavior(c);}
      rerenderSelection();break;
    }
    case 'random-morality': {
      const c=state.characters[Number(button.dataset.index)];
      c.morality=pick(DATA.morality);c.boundary=pick(DATA.boundaries);rerenderSelection();break;
    }
    case 'random-skills': {
      const c=state.characters[Number(button.dataset.index)];
      c.ability=[pick(DATA.abilities)];c.weakness=[pick(DATA.weaknesses)];rerenderSelection();break;
    }
    case 'adjust-number': {
      const input=document.querySelector(`[data-field="${path}"]`);
      if(!input)break;
      const min=Number(input.min),max=Number(input.max);
      const value=Math.min(max,Math.max(min,Math.round((Number(input.value||getPath(path))+Number(button.dataset.delta))*10)/10));
      input.value=String(value);setPath(path,value);break;
    }
    case 'relation-type':toggleLimited(state.relation.types,Number(value),1);updateRelationSelection('relation.types');break;
    case 'relation-multi':toggleLimited(getPath(path),value,path.endsWith('.juicy')?2:3);updateRelationSelection(path);break;
    case 'relation-single':setPath(path,value);updateRelationSelection(path);break;
    case 'scroll': {const node=document.getElementById(button.dataset.target);node.scrollBy({left:node.clientWidth*.7*Number(button.dataset.dir),behavior:'smooth'});break;}
    case 'generate':case 'regenerate':startGeneration();break;
    case 'edit':go(3);break;
    case 'save':saveCard(button);break;
    case 'share':shareCard();break;
    case 'copy-link':copyLink();break;
    case 'about':about();break;
    case 'menu':menu();break;
    case 'close-modal':$('#modal').close();break;
  }
});
document.addEventListener('input',event=>{
  const node=event.target;const path=node.dataset.field;if(!path)return;
  const value=node.type==='range'?Number(node.value):node.type==='number'?(node.value===''?'':Number(node.value)):node.value;
  if(node.type==='number' && value!=='' && (value<Number(node.min)||value>Number(node.max)))return;
  setPath(path,value);
  if(node.type==='range'){
    const c=state.characters[Number(path.split('.')[1])];c.emotionTouched[path.split('.').at(-1)]=true;
    node.style.setProperty('--value',`${value}%`);node.parentElement.querySelector('output').textContent=value;
    refreshCharacterBehavior(c);
  }
  if(node.tagName==='TEXTAREA')node.parentElement.querySelector('.counter').textContent=`${value.length} / 200`;
  if(node.tagName==='SELECT')node.classList.toggle('placeholder',!value);
});
document.addEventListener('change',event=>{
  const node=event.target;
  if(node.type==='range'&&node.dataset.field?.startsWith('characters.')){rerenderSelection();return;}
  if(node.type!=='number'||!node.dataset.field)return;
  const min=Number(node.min),max=Number(node.max);
  const raw=Number(node.value);
  const fallback=node.dataset.field.endsWith('.age')?28:165;
  const value=node.value===''||!Number.isFinite(raw)?fallback:Math.min(max,Math.max(min,Math.round(raw*10)/10));
  node.value=String(value);setPath(node.dataset.field,value);
});
$('#modal').addEventListener('click',event=>{if(event.target!==$('#modal'))return;const rect=$('#modal').getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)$('#modal').close();});
window.addEventListener('hashchange',()=>{restoreSharedCard();render();});
restoreSharedCard();render();
