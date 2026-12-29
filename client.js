/*
 * dsh-capybara-pet — generated from src/ by scripts/build.mjs.
 * A cozy, local-only capybara companion for the DeepSeek Harness Web GUI.
 */
window.__ModuleLoader__.load({
  id: 'dsh-capybara-pet',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
const CAPYBARA_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"240\" viewBox=\"0 0 240 240\">\n  <defs>\n    <linearGradient id=\"fur\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#cfa57d\"/>\n      <stop offset=\"1\" stop-color=\"#bc8e65\"/>\n    </linearGradient>\n    <linearGradient id=\"muzzle\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#a88467\"/>\n      <stop offset=\"1\" stop-color=\"#987354\"/>\n    </linearGradient>\n    <radialGradient id=\"yuzu\" cx=\"36%\" cy=\"30%\" r=\"82%\">\n      <stop offset=\"0\" stop-color=\"#ffdc6e\"/>\n      <stop offset=\"0.65\" stop-color=\"#f8b23f\"/>\n      <stop offset=\"1\" stop-color=\"#e89427\"/>\n    </radialGradient>\n  </defs>\n  <g stroke=\"#2b1b14\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <!-- small rounded ears following the curved upper corners -->\n    <ellipse cx=\"51\" cy=\"78\" rx=\"13.5\" ry=\"13.5\" fill=\"#a87e5d\"/>\n    <ellipse cx=\"189\" cy=\"78\" rx=\"13.5\" ry=\"13.5\" fill=\"#a87e5d\"/>\n    <ellipse cx=\"51\" cy=\"77\" rx=\"4\" ry=\"4.5\" fill=\"#5e402e\" stroke=\"none\"/>\n    <ellipse cx=\"189\" cy=\"77\" rx=\"4\" ry=\"4.5\" fill=\"#5e402e\" stroke=\"none\"/>\n    <!-- plump body with short feet -->\n    <path d=\"M62 148C50 166 46 192 52 210C72 218 96 218 120 218C144 218 168 218 188 210C194 192 190 166 178 148Z\" fill=\"url(#fur)\"/>\n    <path d=\"M70 208C66 216 70 222 80 222C90 222 94 216 92 210\" fill=\"#b3835e\"/>\n    <path d=\"M148 210C146 216 150 222 160 222C170 222 174 216 170 208\" fill=\"#b3835e\"/>\n    <!-- round, full capybara face with an elliptical dome crown and soft cheeks -->\n    <path d=\"M40 108C40 76.5 75.8 50 120 50C164.2 50 200 76.5 200 108C200 119 197 129 192 137C179 156 154 164 120 164C86 164 61 156 48 137C43 129 40 119 40 108Z\" fill=\"url(#fur)\"/>\n    <!-- wide-set short horizontal bean eyes, calm and expressionless -->\n    <ellipse cx=\"82\" cy=\"105\" rx=\"6.6\" ry=\"3.5\" fill=\"#2b1b14\" stroke=\"none\"/>\n    <ellipse cx=\"158\" cy=\"105\" rx=\"6.6\" ry=\"3.5\" fill=\"#2b1b14\" stroke=\"none\"/>\n    <!-- barely-there warm cheek dashes instead of round pink blush -->\n    <path d=\"M62 123L61 129M68 124L67 130\" fill=\"none\" stroke=\"#d99a80\" stroke-width=\"2.6\" opacity=\"0.5\"/>\n    <path d=\"M178 123L179 129M172 124L173 130\" fill=\"none\" stroke=\"#d99a80\" stroke-width=\"2.6\" opacity=\"0.5\"/>\n    <!-- signature tall rounded-rect muzzle patch, soft-edged and unoutlined -->\n    <path d=\"M111 95C105 95 102 98.5 102 105V135.5C102 142 105.5 145.5 112 145.5H128C134.5 145.5 138 142 138 135.5V105C138 98.5 135 95 129 95Z\" fill=\"url(#muzzle)\" stroke=\"none\"/>\n    <!-- thick T nose bar with a straight philtrum and small two-prong fork -->\n    <path d=\"M111 105.5H129\" fill=\"none\" stroke=\"#2b1b14\" stroke-width=\"6.2\"/>\n    <path d=\"M120 107V127.5M120 127.5C118 132 115.5 135 113 136.5M120 127.5C122 132 124.5 135 127 136.5\" fill=\"none\" stroke=\"#2b1b14\" stroke-width=\"4.4\"/>\n    <!-- signature little citrus on the crown -->\n    <circle cx=\"120\" cy=\"40.5\" r=\"16.5\" fill=\"url(#yuzu)\" stroke-width=\"3.6\"/>\n    <path d=\"M120 24.5C125 18.5 132 17.5 137 20.5\" fill=\"none\" stroke-width=\"3\"/>\n    <path d=\"M124 23.5C133 12.5 147 12.5 152 18.5C145 26.5 133 28.5 124 23.5Z\" fill=\"#6d9b55\" stroke-width=\"2.5\"/>\n    <path d=\"M111.5 33.5A11 11 0 0 1 120 28.5\" fill=\"none\" stroke=\"#ffe8a6\" stroke-width=\"2.2\"/>\n  </g>\n</svg>\n";
const CAPYBARA_ICON_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"36\" height=\"36\" viewBox=\"0 0 36 36\">\n  <g stroke=\"#2b1b14\" stroke-width=\"0.68\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <ellipse cx=\"7.65\" cy=\"11.7\" rx=\"2.025\" ry=\"2.025\" fill=\"#a87e5d\"/>\n    <ellipse cx=\"28.35\" cy=\"11.7\" rx=\"2.025\" ry=\"2.025\" fill=\"#a87e5d\"/>\n    <ellipse cx=\"7.65\" cy=\"11.55\" rx=\"0.6\" ry=\"0.675\" fill=\"#5e402e\" stroke=\"none\"/>\n    <ellipse cx=\"28.35\" cy=\"11.55\" rx=\"0.6\" ry=\"0.675\" fill=\"#5e402e\" stroke=\"none\"/>\n    <path d=\"M9.3 22.2C7.5 24.9 6.9 28.8 7.8 31.5C10.8 32.7 14.4 32.7 18 32.7C21.6 32.7 25.2 32.7 28.2 31.5C29.1 28.8 28.5 24.9 26.7 22.2Z\" fill=\"#bc8e65\"/>\n    <path d=\"M6 16.2C6 11.475 11.37 7.5 18 7.5C24.63 7.5 30 11.475 30 16.2C30 17.85 29.55 19.35 28.8 20.55C26.85 23.4 23.1 24.6 18 24.6C12.9 24.6 9.15 23.4 7.2 20.55C6.45 19.35 6 17.85 6 16.2Z\" fill=\"#c69b73\"/>\n    <ellipse cx=\"12.3\" cy=\"15.75\" rx=\"0.99\" ry=\"0.53\" fill=\"#2b1b14\" stroke=\"none\"/>\n    <ellipse cx=\"23.7\" cy=\"15.75\" rx=\"0.99\" ry=\"0.53\" fill=\"#2b1b14\" stroke=\"none\"/>\n    <path d=\"M16.65 14.25C15.75 14.25 15.3 14.775 15.3 15.75V20.325C15.3 21.3 15.825 21.825 16.8 21.825H19.2C20.175 21.825 20.7 21.3 20.7 20.325V15.75C20.7 14.775 20.25 14.25 19.35 14.25Z\" fill=\"#9d7a5c\" stroke=\"none\"/>\n    <path d=\"M16.65 15.825H19.35\" fill=\"none\" stroke-width=\"0.93\"/>\n    <path d=\"M18 16.05V19.125M18 19.125C17.7 19.8 17.325 20.25 16.95 20.475M18 19.125C18.3 19.8 18.675 20.25 19.05 20.475\" fill=\"none\" stroke-width=\"0.66\"/>\n    <circle cx=\"18\" cy=\"7.05\" r=\"2.55\" fill=\"#f8b23f\" stroke-width=\"0.55\"/>\n    <path d=\"M18 4.5C18.75 3.6 19.8 3.45 20.55 3.9\" fill=\"none\" stroke-width=\"0.45\"/>\n    <path d=\"M18.6 4.35C19.95 2.7 22.05 2.7 22.8 3.6C21.75 4.8 19.95 5.1 18.6 4.35Z\" fill=\"#6d9b55\" stroke-width=\"0.38\"/>\n  </g>\n</svg>\n";

/* Localized copy. The same namespace is registered with DSH's Client locale service. */
const NS = 'capybaraPet'

const DICTS = {
  zh: {
    'sidebar.label': '卡皮巴拉',
    'page.eyebrow': 'CAPYBARA ONSEN',
    'page.title': '卡皮巴拉的小汤屋',
    'page.subtitle': '慢慢来，水温刚刚好。今天也和小家伙一起，虚度一点点柔软的时光。',
    'pet.defaultName': '柚子',
    'pet.kicker': '汤屋常驻小客人',
    'level.0': '刚刚认识',
    'level.1': '渐渐熟络',
    'level.2': '好朋友',
    'level.3': '形影不离',
    'stage.tag': '今日晴 · 宜发呆',
    'status.idle': '悠闲营业中',
    'status.happy': '被摸得很开心',
    'status.eating': '正在享用柚子',
    'status.bath': '正在泡柚子浴',
    'status.nap': '正在做甜甜的梦',
    'status.dragging': '正在被举高高',
    'status.hungry': '肚子有点咕咕叫',
    'status.tired': '眼皮在打架',
    'status.dirty': '想泡个暖呼呼的澡',
    'status.idle.desc': '汤屋今日晴，它正悠闲地发着呆，偶尔偷偷看你一眼。',
    'status.happy.desc': '被你摸摸头，眼睛都笑成了一条缝，心里开出了小花。',
    'status.eating.desc': '啊呜啊呜，一口一口吃掉香喷喷的小柚子，满足得眯起眼。',
    'status.bath.desc': '暖呼呼的柚子浴，咕噜咕噜，疲惫都被泡化啦。',
    'status.nap.desc': '盖好小毛巾，做一个香喷喷、暖洋洋的甜梦。',
    'status.dragging.desc': '突然离开地面，它睁圆了眼睛：哇，要去哪里呀？',
    'status.hungry.desc': '肚子唱起了空城计，也许一颗酸甜的小柚子就能哄好它。',
    'status.tired.desc': '哈欠连天，眼皮越来越沉，是时候哄它打个盹了。',
    'status.dirty.desc': '身上沾了点灰尘，它正偷偷瞄着木桶，想泡个热水澡。',
    'stats.fullness': '饱腹',
    'stats.energy': '元气',
    'stats.clean': '清爽',
    'stats.bond': '亲密',
    'stats.aria': '{label}：{value} / 100',
    'action.pet': '摸摸头',
    'action.feed': '喂柚子',
    'action.bath': '泡温泉',
    'action.nap': '打个盹',
    'action.wake': '叫醒它',
    'action.wander': '去溜达',
    'action.hide': '隐藏桌宠',
    'action.reset': '回到初始位置',
    'recall.label': '桌宠已收起',
    'recall.message': '{name}在小屋里等你',
    'recall.restore': '请它出来',
    'toggle.label': '悬浮桌宠',
    'panel.hint': '小提示：拖动右下角的它，就能把小家伙带到页面的任何角落。',
    'panel.desktopHint': '桌宠正在桌面上的独立小窗里陪你，可以拖到任意应用上方，也会不定时自己溜达。',
    'journal.title': '陪伴手账',
    'journal.subtitle': '和{name}一起攒下的软乎乎小瞬间',
    'log.welcome': '搬进了小汤屋，故事从这里开始。',
    'log.pet': '被温柔地摸了摸头，开心地眯起了眼。',
    'log.feed': '吃掉一颗香喷喷的小柚子，满足！',
    'log.bath': '泡了一场暖呼呼的柚子浴，浑身清爽。',
    'log.nap': '盖好小毛巾，打了一个甜甜的盹。',
    'log.wake': '睡饱啦，元气满满地醒来。',
    'settings.title': '桌宠小屋',
    'settings.subtitle': '把它安置成你喜欢的样子',
    'settings.nameLabel': '它的名字',
    'settings.nameHint': '最多 12 个字，留空就使用默认名字「{defaultName}」。',
    'settings.save': '记住名字',
    'settings.locationTitle': '桌宠位置',
    'settings.locationDesc': '悬浮桌宠会记住你把它放下的位置；窗口大小改变时，会自动回到可见范围内。',
    'settings.visibleOn': '悬浮桌宠正在页面上陪着你。',
    'settings.visibleOff': '桌宠正躲在小屋里休息，打开右上角的开关就能请它出来。',
    'settings.motionTitle': '桌面漫游',
    'settings.motionHint': '拖动滑块调节它自己溜达的节奏，改完立即生效并记住。',
    'settings.motionReset': '恢复默认',
    'settings.sizeLabel': '宠物大小',
    'settings.size.small': '小',
    'settings.size.medium': '中',
    'settings.size.large': '大',
    'settings.size.xlarge': '加大',
    'settings.sizeValue': '{size} · {scale}×',
    'settings.sizeHint': '拖动滑块调整桌宠在桌面上的显示大小：小 0.5×、中 1×、大 1.5×、加大 2×，修改立即生效并记住。',
    'settings.speedLabel': '移动速度',
    'settings.speed.slow': '慢',
    'settings.speed.medium': '中',
    'settings.speed.fast': '快',
    'settings.intervalLabel': '移动间隔',
    'settings.intervalValue': '{value} 秒',
    'settings.intervalTick': '{value}秒',
    'settings.rangeLabel': '移动范围',
    'settings.rangeValue': '屏幕的 {value}%',
    'settings.rangeHint': '以它当前落脚点为家，在这一比例的屏幕范围内活动。',
    'footer.note': '所有心情与小秘密，都只保存在这台设备上。',
    'overlay.petLabel': '摸摸{name}',
    'overlay.hint': '点我摸摸，拖我到喜欢的地方',
    'overlay.dockLabel': '桌宠互动',
    'bubble.pet.0': '摸摸头，好舒服呀～',
    'bubble.pet.1': '嘿嘿，最喜欢你啦！',
    'bubble.pet.2': '再多摸一下也可以哦～',
    'bubble.feed.0': '啊呜啊呜…柚子真甜！',
    'bubble.feed.1': '谢谢投喂，元气加满！',
    'bubble.bath.0': '咕噜咕噜…水温刚刚好～',
    'bubble.bath.1': '泡个柚子浴，烦恼都飘走啦～',
    'bubble.nap.0': '呼…呼…晚安一小会儿…',
    'bubble.wake.0': '唔…睡饱啦，精神满满！',
    'bubble.wake.1': '伸个懒腰，又是元气满满的一天～',
    'bubble.drag.0': '哇，起飞啦～',
    'bubble.drag.1': '举高高！再高一点点～',
    'bubble.drop.0': '稳稳落地！这里风景不错～',
    'bubble.drop.1': '新位置 get！谢谢你带我来这里～',
    'bubble.rename.0': '记住啦，以后我就叫{name}～',
    'bubble.reset.0': '回到熟悉的小角落啦～',
    'bubble.show.0': '我回来啦！有没有想我呀～',
  },
  en: {
    'sidebar.label': 'Capybara',
    'page.eyebrow': 'CAPYBARA ONSEN',
    'page.title': 'Capybara’s Little Onsen',
    'page.subtitle': 'Take it slow—the water is just right. Spend a little quiet time with your small companion today.',
    'pet.defaultName': 'Yuzu',
    'pet.kicker': 'The onsen’s little resident',
    'level.0': 'Just met',
    'level.1': 'Warming up',
    'level.2': 'Good buddies',
    'level.3': 'Inseparable',
    'stage.tag': 'Sunny · perfect for daydreaming',
    'status.idle': 'Taking it easy',
    'status.happy': 'Feeling the love',
    'status.eating': 'Enjoying a yuzu',
    'status.bath': 'Soaking in the onsen',
    'status.nap': 'Having a sweet dream',
    'status.dragging': 'Up in the air',
    'status.hungry': 'Tummy is rumbling',
    'status.tired': 'Sleepy eyes',
    'status.dirty': 'Dreaming of a warm bath',
    'status.idle.desc': 'It is a sunny day at the onsen. Your capybara is daydreaming and sneaking the occasional peek at you.',
    'status.happy.desc': 'A gentle head pat turned its eyes into little crescent moons. Tiny flowers are blooming in its heart.',
    'status.eating.desc': 'Nom, nom, nom. One fragrant little yuzu after another—it is happily squinting with every bite.',
    'status.bath.desc': 'Bloop, bloop. A warm yuzu bath is melting every last bit of tiredness away.',
    'status.nap.desc': 'Tucked under a tiny towel, it is drifting into a warm, sweet dream.',
    'status.dragging.desc': 'Whoa, the floor is gone! Its eyes are wide open: where are we flying to?',
    'status.hungry.desc': 'Its tummy is singing the empty-song. A sweet, tangy little yuzu might cheer it right up.',
    'status.tired.desc': 'Yawn after yawn. Those eyelids are getting heavy—it may be time for a little nap.',
    'status.dirty.desc': 'A little dusty from the day, it keeps peeking at the wooden tub and dreaming of a warm soak.',
    'stats.fullness': 'Fullness',
    'stats.energy': 'Energy',
    'stats.clean': 'Clean',
    'stats.bond': 'Bond',
    'stats.aria': '{label}: {value} out of 100',
    'action.pet': 'Head pats',
    'action.feed': 'Feed yuzu',
    'action.bath': 'Bath time',
    'action.nap': 'Take a nap',
    'action.wake': 'Wake up',
    'action.wander': 'Go wandering',
    'action.hide': 'Hide pet',
    'action.reset': 'Reset position',
    'recall.label': 'Pet tucked away',
    'recall.message': '{name} is cozy in the nook',
    'recall.restore': 'Bring back',
    'toggle.label': 'Desktop pet',
    'panel.hint': 'Tip: drag the little one from the bottom-right corner to bring it anywhere on the page.',
    'panel.desktopHint': 'Your pet lives in its own always-on-top window above any app, and wanders around on its own.',
    'journal.title': 'Companion journal',
    'journal.subtitle': 'Soft little moments with {name}',
    'log.welcome': 'Moved into the little onsen. The story starts here.',
    'log.pet': 'Got a gentle head pat and smiled with squinty eyes.',
    'log.feed': 'Enjoyed a fragrant little yuzu. Delicious!',
    'log.bath': 'Soaked in a warm yuzu bath and feels fresh again.',
    'log.nap': 'Tucked in under a little towel for a sweet nap.',
    'log.wake': 'Woke up fully recharged.',
    'settings.title': 'Pet nook',
    'settings.subtitle': 'Make its little corner feel like home',
    'settings.nameLabel': 'Its name',
    'settings.nameHint': 'Up to 12 characters. Leave blank to use the default name, {defaultName}.',
    'settings.save': 'Save name',
    'settings.locationTitle': 'Pet position',
    'settings.locationDesc': 'The floating pet remembers where you left it. If the window resizes, it returns to a visible spot automatically.',
    'settings.visibleOn': 'Your floating pet is keeping you company on the page.',
    'settings.visibleOff': 'Your pet is resting in its nook. Turn on the switch above to bring it back.',
    'settings.motionTitle': 'Desktop roaming',
    'settings.motionHint': 'Drag the sliders to tune how it strolls on its own. Changes apply instantly and are remembered.',
    'settings.motionReset': 'Reset to defaults',
    'settings.sizeLabel': 'Pet size',
    'settings.size.small': 'Small',
    'settings.size.medium': 'Medium',
    'settings.size.large': 'Large',
    'settings.size.xlarge': 'Extra large',
    'settings.sizeValue': '{size} · {scale}×',
    'settings.sizeHint': 'Drag the slider to resize the desktop pet: Small 0.5×, Medium 1×, Large 1.5×, Extra large 2×. Changes apply instantly and are remembered.',
    'settings.speedLabel': 'Move speed',
    'settings.speed.slow': 'Slow',
    'settings.speed.medium': 'Medium',
    'settings.speed.fast': 'Fast',
    'settings.intervalLabel': 'Move interval',
    'settings.intervalValue': '{value} seconds',
    'settings.intervalTick': '{value}s',
    'settings.rangeLabel': 'Move range',
    'settings.rangeValue': '{value}% of screen',
    'settings.rangeHint': 'Its current landing spot is home; it roams within this share of the screen around it.',
    'footer.note': 'Every mood and little secret stays on this device.',
    'overlay.petLabel': 'Pet {name}',
    'overlay.hint': 'Click to pet, drag me anywhere',
    'overlay.dockLabel': 'Pet actions',
    'bubble.pet.0': 'Head pats feel so nice~',
    'bubble.pet.1': 'Hehe, you’re my favorite!',
    'bubble.pet.2': 'You can keep petting me~',
    'bubble.feed.0': 'Nom nom… this yuzu is so sweet!',
    'bubble.feed.1': 'Thanks for the snack. Fully recharged!',
    'bubble.bath.0': 'Bloop bloop… the water is just right~',
    'bubble.bath.1': 'A yuzu bath melts every worry away~',
    'bubble.nap.0': 'Zzz… just a tiny nap…',
    'bubble.wake.0': 'Mmm… fully recharged!',
    'bubble.wake.1': 'A big stretch—ready for the day~',
    'bubble.drag.0': 'Whoa, I’m flying~',
    'bubble.drag.1': 'Up we go! A little higher~',
    'bubble.drop.0': 'Safe landing! Nice view from here~',
    'bubble.drop.1': 'New spot unlocked! Thanks for bringing me here~',
    'bubble.rename.0': 'Got it! I’m {name} from now on~',
    'bubble.reset.0': 'Back in my favorite corner~',
    'bubble.show.0': 'I’m back! Did you miss me~',
  },
}

/*
 * Pet model: a tiny external store shared by the sidebar icon, the main page,
 * and the floating overlay. Everything here is local to the browser.
 */
const STORAGE_KEY = 'dsh-capybara-pet:v1'
const MAX_NAME_LENGTH = 12
const MAX_LOGS = 6
const MAX_OFFLINE_MS = 6 * 60 * 60 * 1000
const MAX_DATE_MS = 8640000000000000
const SAVE_EVERY_MS = 12000

const DECAY_PER_MINUTE = {
  fullness: 0.11,
  energy: 0.06,
  clean: 0.055,
}
const NAP_RECOVERY_PER_SECOND = 0.65
const MODE_DURATIONS = {
  happy: 2600,
  eating: 3600,
  bath: 7000,
  nap: 12000,
}
const BUBBLE_DURATIONS = {
  happy: 3400,
  eating: 3200,
  bath: 3600,
  nap: 3000,
  drag: 2200,
  drop: 3200,
  rename: 3200,
  reset: 3000,
  show: 3200,
}
const LOG_KINDS = new Set(['welcome', 'pet', 'feed', 'bath', 'nap', 'wake'])
const MOVE_SPEED_OPTIONS = ['slow', 'medium', 'fast']
const MOVE_INTERVAL_OPTIONS = [1, 3, 5, 15, 30, 60, 180, 300]
const MOVE_RANGE_OPTIONS = [30, 50, 100]
const DEFAULT_MOTION = { speed: 'slow', interval: 30, range: 30 }
const SIZE_OPTIONS = ['small', 'medium', 'large', 'xlarge']
const SIZE_SCALES = { small: 0.5, medium: 1.0, large: 1.5, xlarge: 2.0 }
const DEFAULT_SIZE = 'medium'

function clamp(value, min = 0, max = 100) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function roundStat(value) {
  return Math.round(clamp(value) * 1000) / 1000
}

function finiteNumber(value, fallback, min = -Infinity, max = Infinity) {
  return typeof value === 'number' && Number.isFinite(value) ? clamp(value, min, max) : fallback
}

function normalizeName(value) {
  if (typeof value !== 'string') return ''
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, '').trim()
  return Array.from(cleaned).slice(0, MAX_NAME_LENGTH).join('').trim()
}

function sanitizePosition(value) {
  if (value === null || typeof value !== 'object') return null
  if (!Number.isFinite(value.x) || !Number.isFinite(value.y)) return null
  return { x: Math.round(value.x * 10) / 10, y: Math.round(value.y * 10) / 10 }
}

/** Keep only valid discrete options; unknown fields fall back to the previous/default value. */
function sanitizeMotion(value, fallback = DEFAULT_MOTION) {
  const out = { ...fallback }
  if (value === null || typeof value !== 'object') return out
  if (MOVE_SPEED_OPTIONS.includes(value.speed)) out.speed = value.speed
  if (MOVE_INTERVAL_OPTIONS.includes(value.interval)) out.interval = value.interval
  if (MOVE_RANGE_OPTIONS.includes(value.range)) out.range = value.range
  return out
}

function sanitizeSize(value, fallback = DEFAULT_SIZE) {
  return SIZE_OPTIONS.includes(value) ? value : fallback
}

function sanitizeLogs(value, fallbackNow) {
  if (!Array.isArray(value)) return [{ kind: 'welcome', at: fallbackNow }]
  const logs = []
  for (const entry of value) {
    if (logs.length >= MAX_LOGS) break
    if (entry === null || typeof entry !== 'object') continue
    if (!LOG_KINDS.has(entry.kind) || !Number.isFinite(entry.at) || Math.abs(entry.at) > MAX_DATE_MS) continue
    logs.push({ kind: entry.kind, at: entry.at })
  }
  return logs.length > 0 ? logs : [{ kind: 'welcome', at: fallbackNow }]
}

function createDefaultState(now = Date.now()) {
  return {
    version: 1,
    name: '',
    enabled: true,
    fullness: 86,
    energy: 78,
    clean: 90,
    bond: 18,
    position: null,
    motion: { ...DEFAULT_MOTION },
    size: DEFAULT_SIZE,
    lastTick: now,
    logs: [{ kind: 'welcome', at: now }],
    // Transient, never persisted: the pet always wakes up refreshed after a reload.
    mode: 'idle',
    modeUntil: 0,
    messageKey: null,
    messageParams: null,
    messageUntil: 0,
  }
}

function sanitizeState(raw, now = Date.now()) {
  const base = createDefaultState(now)
  if (raw === null || typeof raw !== 'object') return base
  return {
    ...base,
    name: normalizeName(raw.name),
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : true,
    fullness: roundStat(finiteNumber(raw.fullness, base.fullness)),
    energy: roundStat(finiteNumber(raw.energy, base.energy)),
    clean: roundStat(finiteNumber(raw.clean, base.clean)),
    bond: roundStat(finiteNumber(raw.bond, base.bond)),
    position: sanitizePosition(raw.position),
    motion: sanitizeMotion(raw.motion, DEFAULT_MOTION),
    size: sanitizeSize(raw.size, DEFAULT_SIZE),
    lastTick: finiteNumber(raw.lastTick, now, 0, now),
    logs: sanitizeLogs(raw.logs, now),
  }
}

function durableSnapshot(state) {
  return {
    version: 1,
    name: state.name,
    enabled: state.enabled,
    fullness: roundStat(state.fullness),
    energy: roundStat(state.energy),
    clean: roundStat(state.clean),
    bond: roundStat(state.bond),
    position: state.position,
    motion: sanitizeMotion(state.motion, DEFAULT_MOTION),
    size: sanitizeSize(state.size, DEFAULT_SIZE),
    lastTick: state.lastTick,
    logs: state.logs,
  }
}

function deriveStatus(state) {
  if (state.mode !== 'idle') return state.mode
  if (state.fullness < 25) return 'hungry'
  if (state.energy < 25) return 'tired'
  if (state.clean < 25) return 'dirty'
  return 'idle'
}

function deriveLevel(bond) {
  if (bond >= 75) return 3
  if (bond >= 50) return 2
  if (bond >= 25) return 1
  return 0
}

class PetController {
  constructor(options = {}) {
    this.storage = options.storage ?? null
    this.now = options.now ?? (() => Date.now())
    this.random = options.random ?? Math.random
    this.onAction = options.onAction ?? (() => {})
    this.listeners = new Set()
    this.timer = null
    this.disposed = false
    this.dragOrigin = null
    this.subscribe = this.subscribe.bind(this)
    this.getSnapshot = this.getSnapshot.bind(this)
    this.onPageHide = this.onPageHide.bind(this)
    this.onVisibilityChange = this.onVisibilityChange.bind(this)
    const now = this.now()
    this.state = this.load(now)
    // Catch up gently after the page was closed; offline time is capped at six hours.
    this.state = this.advance(this.state, now)
    this.lastSavedAt = now
  }

  load(now) {
    if (this.storage === null) return createDefaultState(now)
    let text = null
    try {
      text = this.storage.getItem(STORAGE_KEY)
    } catch {
      return createDefaultState(now)
    }
    if (typeof text !== 'string' || text.length === 0) return createDefaultState(now)
    try {
      return sanitizeState(JSON.parse(text), now)
    } catch {
      return createDefaultState(now)
    }
  }

  subscribe(listener) {
    if (this.disposed || typeof listener !== 'function') return () => {}
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  getSnapshot() {
    return this.state
  }

  emit() {
    for (const listener of [...this.listeners]) {
      try {
        listener()
      } catch (error) {
        console.error('[dsh-capybara-pet] listener failed:', error)
      }
    }
  }

  start() {
    if (this.disposed || this.timer !== null) return
    this.timer = setInterval(() => this.tick(), 1000)
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pagehide', this.onPageHide)
    }
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', this.onVisibilityChange)
    }
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('pagehide', this.onPageHide)
    }
    if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange)
    }
    this.save()
    this.listeners.clear()
  }

  onPageHide() {
    this.save()
  }

  onVisibilityChange() {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') this.save()
  }

  save() {
    if (this.storage === null) return
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(durableSnapshot(this.state)))
    } catch {
      // Storage can be disabled or full; the pet keeps working for this session.
    }
    this.lastSavedAt = this.now()
  }

  pick(base, count) {
    const raw = Math.floor(clamp(this.random(), 0, 0.999999) * count)
    return `${base}.${Math.max(0, Math.min(count - 1, raw))}`
  }

  appendLog(logs, kind, at) {
    return [{ kind, at }, ...logs].slice(0, MAX_LOGS)
  }

  /**
   * Pure-ish progression step. Returns the same state object when nothing changed.
   * During a nap, only the portion that falls inside the nap window recovers energy.
   */
  advance(state, now) {
    let changed = false
    const next = { ...state }
    let elapsed = now - state.lastTick
    if (!Number.isFinite(elapsed) || elapsed < 0) {
      elapsed = 0
      next.lastTick = now
      changed = true
    }

    if (elapsed > 0) {
      const capped = Math.min(elapsed, MAX_OFFLINE_MS)
      const minutes = capped / 60000
      next.fullness = roundStat(next.fullness - minutes * DECAY_PER_MINUTE.fullness)
      next.clean = roundStat(next.clean - minutes * DECAY_PER_MINUTE.clean)
      if (state.mode === 'nap') {
        const napMs = Math.max(0, Math.min(capped, state.modeUntil - state.lastTick))
        const awakeMs = Math.max(0, capped - napMs)
        next.energy = roundStat(
          next.energy + (napMs / 1000) * NAP_RECOVERY_PER_SECOND - (awakeMs / 60000) * DECAY_PER_MINUTE.energy,
        )
      } else {
        next.energy = roundStat(next.energy - minutes * DECAY_PER_MINUTE.energy)
      }
      next.lastTick = now
      changed = true
    }

    if (state.mode !== 'idle' && state.mode !== 'dragging' && state.modeUntil > 0 && now >= state.modeUntil) {
      next.mode = 'idle'
      next.modeUntil = 0
      changed = true
      if (state.mode === 'nap') {
        next.energy = roundStat(next.energy + 0.4)
        next.bond = roundStat(next.bond + 0.6)
        next.logs = this.appendLog(next.logs, 'wake', now)
        next.messageKey = this.pick('bubble.wake', 2)
        next.messageParams = null
        next.messageUntil = now + 3400
      }
    }

    // A natural wake-up above installs a fresh bubble; only expire the old one when it was not replaced.
    if (next.messageKey === state.messageKey && state.messageKey !== null && state.messageUntil > 0 && now >= state.messageUntil) {
      next.messageKey = null
      next.messageParams = null
      next.messageUntil = 0
      changed = true
    }

    return changed ? next : state
  }

  tick() {
    if (this.disposed) return
    const now = this.now()
    const next = this.advance(this.state, now)
    if (next !== this.state) {
      this.state = next
      this.emit()
    }
    if (now - this.lastSavedAt >= SAVE_EVERY_MS) this.save()
  }

  commit(next, persist = true) {
    if (this.disposed) return
    if (next.mode !== 'dragging') this.dragOrigin = null
    this.state = next
    this.emit()
    if (persist) this.save()
  }

  /** Advance pending decay before an interaction so rewards apply on fresh values. */
  fresh(now) {
    return this.advance(this.state, now)
  }

  /** A gentle early wake-up: small energy and bond bonuses, plus a wake note. */
  wakeFrom(base, now) {
    return {
      ...base,
      mode: 'idle',
      modeUntil: 0,
      energy: roundStat(base.energy + 0.8),
      bond: roundStat(base.bond + 0.3),
      messageKey: this.pick('bubble.wake', 2),
      messageParams: null,
      messageUntil: now + 3400,
      logs: this.appendLog(base.logs, 'wake', now),
    }
  }

  pet() {
    const now = this.now()
    const base = this.fresh(now)
    // Petting a sleeping capybara wakes it gently instead of startling it.
    if (base.mode === 'nap') {
      this.commit(this.wakeFrom(base, now))
      return
    }
    const next = {
      ...base,
      mode: 'happy',
      modeUntil: now + MODE_DURATIONS.happy,
      bond: roundStat(base.bond + 2.2),
      messageKey: this.pick('bubble.pet', 3),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.happy,
      logs: this.appendLog(base.logs, 'pet', now),
    }
    this.commit(next)
    this.onAction('pet', {})
  }

  feed() {
    const now = this.now()
    const base = this.fresh(now)
    const next = {
      ...base,
      mode: 'eating',
      modeUntil: now + MODE_DURATIONS.eating,
      fullness: roundStat(base.fullness + 17),
      clean: roundStat(base.clean - 0.9),
      bond: roundStat(base.bond + 1.3),
      messageKey: this.pick('bubble.feed', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.eating,
      logs: this.appendLog(base.logs, 'feed', now),
    }
    this.commit(next)
    this.onAction('feed', {})
  }

  bath() {
    const now = this.now()
    const base = this.fresh(now)
    const next = {
      ...base,
      mode: 'bath',
      modeUntil: now + MODE_DURATIONS.bath,
      clean: roundStat(base.clean + 24),
      energy: roundStat(base.energy + 1.5),
      bond: roundStat(base.bond + 1.5),
      messageKey: this.pick('bubble.bath', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.bath,
      logs: this.appendLog(base.logs, 'bath', now),
    }
    this.commit(next)
    this.onAction('bath', {})
  }

  nap() {
    const now = this.now()
    const base = this.fresh(now)
    if (base.mode === 'nap') {
      this.commit(this.wakeFrom(base, now))
      this.onAction('wake', {})
      return
    }
    const next = {
      ...base,
      mode: 'nap',
      modeUntil: now + MODE_DURATIONS.nap,
      messageKey: this.pick('bubble.nap', 1),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.nap,
      logs: this.appendLog(base.logs, 'nap', now),
    }
    this.commit(next)
    this.onAction('nap', {})
  }

  startDrag() {
    if (this.disposed) return
    const now = this.now()
    const base = this.fresh(now)
    if (base.mode === 'dragging') return
    // Keep the pre-drag mood in memory so a cancelled gesture can restore it without writing anything.
    this.dragOrigin = {
      mode: base.mode,
      modeUntil: base.modeUntil,
      messageKey: base.messageKey,
      messageParams: base.messageParams,
      messageUntil: base.messageUntil,
    }
    const next = {
      ...base,
      mode: 'dragging',
      modeUntil: 0,
      messageKey: this.pick('bubble.drag', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.drag,
    }
    // Dragging is transient; persist only when the pet lands.
    this.commit(next, false)
  }

  endDrag(position) {
    const now = this.now()
    const base = this.fresh(now)
    const landed = sanitizePosition(position)
    const next = {
      ...base,
      position: landed ?? base.position,
      mode: 'happy',
      modeUntil: now + 1900,
      messageKey: this.pick('bubble.drop', 2),
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.drop,
    }
    this.commit(next)
  }

  /** Pointer capture was lost or the gesture was cancelled: put the pet back as it was, without saving a landing. */
  cancelDrag() {
    if (this.disposed) return
    const now = this.now()
    const origin = this.dragOrigin
    this.dragOrigin = null
    const base = this.fresh(now)
    let next = { ...base }
    if (origin !== null) {
      next.mode = origin.mode
      next.modeUntil = origin.modeUntil
      next.messageKey = origin.messageKey
      next.messageParams = origin.messageParams
      next.messageUntil = origin.messageUntil
    } else if (next.mode === 'dragging') {
      next.mode = 'idle'
      next.modeUntil = 0
      next.messageKey = null
      next.messageParams = null
      next.messageUntil = 0
    }
    // Let restored moods/bubbles settle immediately if their deadline passed during the gesture.
    next = this.advance(next, now)
    this.commit(next)
  }

  wander() {
    this.onAction('wander', {})
  }

  resetPosition() {
    const now = this.now()
    const base = this.fresh(now)
    const next = {
      ...base,
      position: null,
      mode: base.mode === 'dragging' ? 'idle' : base.mode,
      modeUntil: base.mode === 'dragging' ? 0 : base.modeUntil,
      messageKey: 'bubble.reset.0',
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.reset,
    }
    this.commit(next)
    this.onAction('reset', {})
  }

  setEnabled(enabled) {
    const now = this.now()
    const base = this.fresh(now)
    const nextEnabled = Boolean(enabled)
    if (nextEnabled === base.enabled) return
    if (!nextEnabled) {
      this.commit({
        ...base,
        enabled: false,
        mode: base.mode === 'dragging' ? 'idle' : base.mode,
        modeUntil: base.mode === 'dragging' ? 0 : base.modeUntil,
        messageKey: null,
        messageParams: null,
        messageUntil: 0,
      })
      this.onAction('visible', { value: false })
      return
    }
    this.commit({
      ...base,
      enabled: true,
      mode: 'happy',
      modeUntil: now + 1900,
      messageKey: 'bubble.show.0',
      messageParams: null,
      messageUntil: now + BUBBLE_DURATIONS.show,
    })
    this.onAction('visible', { value: true })
  }

  setName(rawName) {
    const now = this.now()
    const base = this.fresh(now)
    const name = normalizeName(rawName)
    const next = {
      ...base,
      name,
      messageKey: 'bubble.rename.0',
      // null means "use the localized default name at render time", so the bubble follows a live language switch.
      messageParams: { name: name || null },
      messageUntil: now + BUBBLE_DURATIONS.rename,
    }
    this.commit(next)
    this.onAction('state', {})
  }

  /** Update any subset of desktop roaming preferences, persist them, and push to the companion. */
  setMotion(patch) {
    if (patch === null || typeof patch !== 'object') return
    const base = this.fresh(this.now())
    const current = sanitizeMotion(base.motion, DEFAULT_MOTION)
    const nextMotion = sanitizeMotion({ ...current, ...patch }, current)
    if (nextMotion.speed === current.speed && nextMotion.interval === current.interval && nextMotion.range === current.range) return
    this.commit({ ...base, motion: nextMotion })
    this.onAction('config', { motion: nextMotion })
  }

  /** Change the pet's display size: small 0.5x / medium 1.0x / large 1.5x / xlarge 2.0x. */
  setSize(size) {
    const base = this.fresh(this.now())
    const current = sanitizeSize(base.size, DEFAULT_SIZE)
    const next = sanitizeSize(size, current)
    if (next === current) return
    this.commit({ ...base, size: next })
    this.onAction('config', { size: next })
  }
}

/* ----- Floating overlay geometry (shared by the component and its tests) ----- */
const OVERLAY_SIZE = 152
const OVERLAY_EDGE = 34
const OVERLAY_TOP_SAFE = 108

function clampOverlayPosition(position, viewport, size = OVERLAY_SIZE) {
  const width = Math.max(0, Number.isFinite(viewport?.width) ? viewport.width : 0)
  const height = Math.max(0, Number.isFinite(viewport?.height) ? viewport.height : 0)
  const overlaySize = Number.isFinite(size) && size > 0 ? size : OVERLAY_SIZE
  const minX = Math.min(OVERLAY_EDGE, Math.max(0, width - overlaySize))
  const maxX = Math.max(minX, width - overlaySize - OVERLAY_EDGE)
  const bottomGap = 18
  const top = Math.min(OVERLAY_TOP_SAFE, Math.max(10, height - overlaySize - bottomGap))
  const bottom = Math.max(top, height - overlaySize - bottomGap)
  return {
    x: Math.round(clamp(position?.x ?? minX, minX, maxX) * 10) / 10,
    y: Math.round(clamp(position?.y ?? top, top, bottom) * 10) / 10,
  }
}

function resolveOverlayPosition(stored, viewport, size = OVERLAY_SIZE) {
  const width = Math.max(0, Number.isFinite(viewport?.width) ? viewport.width : 1280)
  const height = Math.max(0, Number.isFinite(viewport?.height) ? viewport.height : 800)
  const safeViewport = { width, height }
  const overlaySize = Number.isFinite(size) && size > 0 ? size : OVERLAY_SIZE
  if (stored !== null && stored !== undefined) return clampOverlayPosition(stored, safeViewport, overlaySize)
  return clampOverlayPosition({
    x: width - overlaySize - OVERLAY_EDGE,
    y: height - overlaySize - OVERLAY_TOP_SAFE,
  }, safeViewport, overlaySize)
}

/* Small hand-drawn line icons. They inherit currentColor and never load external assets. */
function CapyIcon({ name, size = 18, strokeWidth = 1.8, className }) {
  const base = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
    className: className ? `capy-icon ${className}` : 'capy-icon',
  }

  switch (name) {
    case 'heart':
      return h('svg', base,
        h('path', { d: 'M20.8 4.7a5.4 5.4 0 0 0-7.7 0L12 5.8l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21.2l7.8-7.7 1.1-1.1a5.4 5.4 0 0 0-.1-7.7Z' }))
    case 'citrus':
      return h('svg', base,
        h('circle', { cx: 12, cy: 13.2, r: 7.1 }),
        h('path', { d: 'M12 6.1V3.4' }),
        h('path', { d: 'M12.3 5.3c2.3-2.7 5.5-2 6.9-.7-1 2.5-4 3.1-6.9.7Z', fill: 'currentColor', fillOpacity: 0.16 }),
        h('circle', { cx: 9.5, cy: 12, r: 0.65, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 13.8, cy: 10.8, r: 0.65, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 14.3, cy: 15.2, r: 0.65, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 9.9, cy: 16.1, r: 0.55, fill: 'currentColor', stroke: 'none' }))
    case 'droplet':
      return h('svg', base,
        h('path', { d: 'M12 3.2C9.3 6.8 6.2 10.4 6.2 14.3a5.8 5.8 0 0 0 11.6 0C17.8 10.4 14.7 6.8 12 3.2Z' }),
        h('path', { d: 'M9.2 14.1a2.9 2.9 0 0 0 2.1 2.8', strokeOpacity: 0.55 }))
    case 'moon':
      return h('svg', base,
        h('path', { d: 'M20.9 13.1A8.7 8.7 0 0 1 10.9 3.2 8.7 8.7 0 1 0 20.9 13.1Z' }))
    case 'sun':
      return h('svg', base,
        h('circle', { cx: 12, cy: 12, r: 4.1 }),
        h('path', { d: 'M12 2.2v2.2M12 19.6v2.2M4.8 4.8l1.6 1.6M17.6 17.6l1.6 1.6M2.2 12h2.2M19.6 12h2.2M4.8 19.2l1.6-1.6M17.6 6.4l1.6-1.6' }))
    case 'eye':
      return h('svg', base,
        h('path', { d: 'M2.4 12S6.1 5.6 12 5.6 21.6 12 21.6 12 17.9 18.4 12 18.4 2.4 12 2.4 12Z' }),
        h('circle', { cx: 12, cy: 12, r: 3 }))
    case 'eyeOff':
      return h('svg', base,
        h('path', { d: 'M10.6 5.8c.46-.1.93-.2 1.4-.2 5.9 0 9.6 6.4 9.6 6.4a17.5 17.5 0 0 1-2.5 3.3M6.5 6.7C4 8.4 2.4 12 2.4 12s3.7 6.4 9.6 6.4c1.6 0 3.1-.4 4.4-1.1' }),
        h('path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18' }))
    case 'bolt':
      return h('svg', base,
        h('path', { d: 'M13.1 2.3 4.8 13.2h6.1l-1 8.5 9.3-12.1h-6.3l.2-7.3Z' }))
    case 'target':
      return h('svg', base,
        h('circle', { cx: 12, cy: 12, r: 5 }),
        h('circle', { cx: 12, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none' }),
        h('path', { d: 'M12 2.6v3.2M12 18.2v3.2M2.6 12h3.2M18.2 12h3.2' }))
    case 'leaf':
      return h('svg', base,
        h('path', { d: 'M4.4 19.6C4.4 10.5 9.4 4.8 19.6 4.4c.8 9.9-4.4 15.2-13.4 15.2' }),
        h('path', { d: 'M4.8 19.2c2.9-5.2 6.5-8.4 11.4-11.1' }))
    case 'book':
      return h('svg', base,
        h('path', { d: 'M3 5.5c3.2-1.2 6.2-.7 9 1.5 2.8-2.2 5.8-2.7 9-1.5v12.3c-3.2-1.2-6.2-.7-9 1.5-2.8-2.2-5.8-2.7-9-1.5V5.5Z' }),
        h('path', { d: 'M12 7v13.3' }))
    case 'home':
      return h('svg', base,
        h('path', { d: 'M3.5 10.6 12 3.8l8.5 6.8V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-9.4Z' }),
        h('path', { d: 'M9.3 21v-6.3h5.4V21' }))
    case 'check':
      return h('svg', base, h('path', { d: 'm5 12.5 4.6 4.5L19 7.5' }))
    default:
      return h('svg', base, h('circle', { cx: 12, cy: 12, r: 8 }))
  }
}

/** A small original yuzu mark used in the page header; artwork keeps its own warm palette. */
function YuzuMark({ size = 30 }) {
  return h('svg', {
    width: size, height: size, viewBox: '0 0 36 36', 'aria-hidden': true, focusable: 'false',
    style: { display: 'block' },
  },
  h('circle', { cx: 17.5, cy: 20.2, r: 12.1, fill: '#f6b649' }),
  h('path', { d: 'M9.3 18.1a9.3 9.3 0 0 1 6.1-7.8', fill: 'none', stroke: '#ffe4a1', strokeWidth: 2.3, strokeLinecap: 'round', opacity: 0.88 }),
  h('circle', { cx: 21.8, cy: 24.1, r: 0.7, fill: '#d88c2e', opacity: 0.7 }),
  h('circle', { cx: 24.4, cy: 20.3, r: 0.6, fill: '#d88c2e', opacity: 0.6 }),
  h('circle', { cx: 19.2, cy: 27.3, r: 0.5, fill: '#d88c2e', opacity: 0.55 }),
  h('path', { d: 'M17.8 8.4c1.5-2.1 4.2-2.1 5.6-.9', fill: 'none', stroke: '#805a3a', strokeWidth: 1.8, strokeLinecap: 'round' }),
  h('path', { d: 'M20.1 8.3C23.7 3.2 31.1 2.6 34.2 5.5c-2.2 4.8-8.6 6.5-14.1 2.8Z', fill: '#6d9b5b' }),
  h('path', { d: 'M22.2 8.1c3.2-1.2 6.6-1.9 10.2-1.9', fill: 'none', stroke: '#b1d292', strokeWidth: 1.25, strokeLinecap: 'round' }))
}

/*
 * Original Q-version capybara artwork based on the reference images in 参考/ and 参考2/.
 * assets/capybara.svg is embedded into client.js at build time and shared by
 * the main onsen stage and the in-page fallback companion.
 */
function CapybaraArt({ mode = 'idle', idPrefix = 'capy' }) {
  return h('div', {
    className: 'capy-art capy-art-svg',
    'data-mode': mode,
    'data-art-id': idPrefix,
    'aria-hidden': true,
    dangerouslySetInnerHTML: { __html: CAPYBARA_SVG },
  })
}

/** Artwork plus the small decorative layers that are easier as HTML (floating Zzz). */
function PetVisual({ mode = 'idle', size, idPrefix = 'capy', className }) {
  const style = typeof size === 'number' ? { '--capy-size': `${size}px` } : undefined
  const classes = className ? `capy-visual ${className}` : 'capy-visual'
  return h('div', { className: classes, style, 'data-mode': mode, 'aria-hidden': true },
    h(CapybaraArt, { mode, idPrefix }),
    mode === 'nap'
      ? h('span', { className: 'capy-zzz' }, h('span', null, 'z'), h('span', null, 'Z'), h('span', null, 'Z'))
      : null)
}

/** Warm onsen-garden backdrop for the main panel. Fixed palette belongs to the illustration. */
function StageBackdrop() {
  const leaf = 'M0 0C10-12 28-10 34 0C22 11 8 10 0 0Z'
  return h('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 560 460',
    preserveAspectRatio: 'xMidYMid slice',
    className: 'capy-stage-backdrop',
    'aria-hidden': true,
    focusable: 'false',
  },
  h('circle', { cx: 418, cy: 96, r: 108, fill: '#fff0c8', opacity: 0.34 }),
  h('circle', { cx: 418, cy: 96, r: 76, fill: '#ffe2a1', opacity: 0.56 }),
  h('g', { fill: '#fffaf0', opacity: 0.58 },
    h('ellipse', { cx: 94, cy: 102, rx: 58, ry: 17 }),
    h('ellipse', { cx: 124, cy: 92, rx: 35, ry: 21 }),
    h('ellipse', { cx: 67, cy: 96, rx: 28, ry: 15 }),
    h('ellipse', { cx: 322, cy: 72, rx: 38, ry: 11, opacity: 0.72 }),
    h('ellipse', { cx: 344, cy: 66, rx: 23, ry: 13, opacity: 0.72 })),
  h('path', { d: 'M-30 338C80 282 176 304 268 328C362 306 458 264 590 314L590 480L-30 480Z', fill: '#cfdcb6', opacity: 0.72 }),
  h('path', { d: 'M-30 382C72 332 164 350 258 374C358 348 458 326 590 368L590 480L-30 480Z', fill: '#b4cda2', opacity: 0.76 }),
  h('path', { d: 'M-30 410C120 374 230 398 330 406C418 394 500 380 590 396L590 480L-30 480Z', fill: '#9dbb90', opacity: 0.62 }),
  h('ellipse', { cx: 280, cy: 423, rx: 228, ry: 35, fill: '#f6e2c2', opacity: 0.9 }),
  h('ellipse', { cx: 280, cy: 423, rx: 157, ry: 22, fill: '#efd4aa', opacity: 0.58 }),
  h('g', { fill: '#fff8e8', opacity: 0.88 },
    h('circle', { cx: 78, cy: 397, r: 3.3 }), h('circle', { cx: 113, cy: 414, r: 2.5 }),
    h('circle', { cx: 463, cy: 398, r: 3.1 }), h('circle', { cx: 493, cy: 413, r: 2.4 }),
    h('circle', { cx: 432, cy: 420, r: 2.2 }), h('circle', { cx: 143, cy: 402, r: 2.1 })),
  h('g', { fill: '#f4c561', opacity: 0.8 },
    h('circle', { cx: 78, cy: 397, r: 1.15 }), h('circle', { cx: 463, cy: 398, r: 1.1 }),
    h('circle', { cx: 113, cy: 414, r: 0.9 }), h('circle', { cx: 493, cy: 413, r: 0.9 })),
  h('g', { fill: '#86a871', opacity: 0.6 },
    h('path', { d: leaf, transform: 'translate(35 340) rotate(-24) scale(1.08)' }),
    h('path', { d: leaf, transform: 'translate(66 357) rotate(15) scale(.7)', opacity: 0.72 }),
    h('path', { d: leaf, transform: 'translate(497 326) rotate(148) scale(1.16)' }),
    h('path', { d: leaf, transform: 'translate(475 346) rotate(205) scale(.7)', opacity: 0.72 }),
    h('path', { d: leaf, transform: 'translate(46 404) rotate(-8) scale(.52)', opacity: 0.6 }),
    h('path', { d: leaf, transform: 'translate(507 391) rotate(171) scale(.52)', opacity: 0.6 })),
  h('g', { fill: '#fff5cf', opacity: 0.82 },
    h('circle', { cx: 90, cy: 184, r: 3 }),
    h('circle', { cx: 483, cy: 187, r: 2.5 }),
    h('circle', { cx: 505, cy: 214, r: 1.7 }),
    h('circle', { cx: 211, cy: 92, r: 1.8 }),
    h('circle', { cx: 392, cy: 222, r: 1.6 })))
}

/*
 * React views for the three DSH slots:
 *   sidebar.panellist -> a small capybara entry
 *   main              -> the yuzu onsen companion page
 *   shell.overlay     -> the draggable floating pet
 */
const TONE_VAR = {
  warn: 'var(--dsw-alias-state-warn-primary)',
  brand: 'var(--dsw-alias-brand-primary)',
  success: 'var(--dsw-alias-state-success-primary)',
  error: 'var(--dsw-alias-state-error-primary)',
  muted: 'var(--dsw-alias-label-secondary)',
}

const LOG_META = {
  welcome: { icon: 'leaf', tone: 'success' },
  pet: { icon: 'heart', tone: 'error' },
  feed: { icon: 'citrus', tone: 'warn' },
  bath: { icon: 'droplet', tone: 'success' },
  nap: { icon: 'moon', tone: 'brand' },
  wake: { icon: 'sun', tone: 'brand' },
}

function statusTone(status) {
  switch (status) {
    case 'bath':
    case 'nap':
    case 'tired':
      return 'brand'
    case 'eating':
    case 'hungry':
    case 'dirty':
    case 'dragging':
      return 'warn'
    default:
      return 'success'
  }
}

function formatLogTime(at, activeLocale) {
  try {
    const locale = typeof activeLocale === 'string' && activeLocale.length > 0
      ? (activeLocale === 'zh' ? 'zh-CN' : activeLocale)
      : 'en'
    return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(at))
  } catch {
    return ''
  }
}

/** Safe for persisted logs: never let an invalid or out-of-range timestamp break the panel render. */
function isoTime(at) {
  try {
    const date = new Date(at)
    return Number.isNaN(date.getTime()) ? '' : date.toISOString()
  } catch {
    return ''
  }
}

/**
 * A null name parameter means "use the default name in the currently active language".
 * Resolving it at render time keeps a rename bubble bilingual even if DSH switches language mid-bubble.
 */
function messageParams(params, defaultName) {
  if (params !== null && typeof params === 'object' && params.name === null) return { ...params, name: defaultName }
  return params || {}
}

function readViewport() {
  if (typeof window === 'undefined') return { width: 1280, height: 800 }
  return {
    width: Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1280,
    height: Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 800,
  }
}

function createComponents(controller, t, localeStore, desktopStore) {
  function useLocaleSnapshot() {
    return React.useSyncExternalStore(localeStore.subscribe, localeStore.getSnapshot, localeStore.getSnapshot)
  }

  function usePetState() {
    return React.useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot)
  }

  function useDesktopAvailable() {
    if (desktopStore === undefined) return false
    return React.useSyncExternalStore(desktopStore.subscribe, desktopStore.getSnapshot, desktopStore.getSnapshot)
  }

  function ActionButton({ label, icon, tone, onClick, primary = false, pressed, disabled = false }) {
    const props = {
      type: 'button',
      className: primary ? 'capy-action capy-action-primary' : 'capy-action',
      onClick,
      disabled,
    }
    if (typeof pressed === 'boolean') props['aria-pressed'] = pressed
    return h('button', props,
      h('span', { className: 'capy-action-icon', style: { color: TONE_VAR[tone] || TONE_VAR.brand }, 'aria-hidden': true },
        h(CapyIcon, { name: icon, size: 19 })),
      h('span', { className: 'capy-action-label' }, label))
  }

  function DockButton({ kind, icon, tone, label, onClick, pressed }) {
    const props = {
      type: 'button',
      className: 'capy-dock-btn',
      'data-kind': kind,
      'data-tone': tone,
      'aria-label': label,
      title: label,
      onClick,
    }
    if (typeof pressed === 'boolean') props['aria-pressed'] = pressed
    return h('button', props, h(CapyIcon, { name: icon, size: 17 }))
  }

  /** A discrete, snap-to-step range slider with clickable tick labels. */
  function MotionSlider({ id, label, value, max, valueText, ticks, onChange }) {
    const progress = max > 0 ? `${Math.max(0, Math.min(1, value / max)) * 100}%` : '0%'
    return h('div', { className: 'capy-slider-row' },
      h('div', { className: 'capy-slider-head' },
        h('label', { className: 'capy-slider-label', htmlFor: id }, label),
        h('span', { className: 'capy-slider-value', 'data-slider-value': id }, valueText)),
      h('input', {
        id,
        className: 'capy-slider',
        type: 'range',
        min: 0,
        max,
        step: 1,
        value,
        'aria-label': label,
        'aria-valuetext': valueText,
        style: { '--capy-slider-progress': progress },
        onChange: event => onChange(Number(event.target.value)),
      }),
      h('div', { className: 'capy-slider-ticks' },
        ...ticks.map((tick, index) => h('button', {
          key: `${id}-${index}`,
          type: 'button',
          tabIndex: -1,
          className: 'capy-slider-tick',
          'data-active': index === value ? 'true' : 'false',
          'aria-label': tick,
          onClick: () => onChange(index),
        }, tick))))
  }

  function MainPage() {
    const localeSnapshot = useLocaleSnapshot()
    const state = usePetState()
    const desktopAvailable = useDesktopAvailable()
    const [nameDraft, setNameDraft] = React.useState(state.name)
    React.useEffect(() => { setNameDraft(state.name) }, [state.name])

    const defaultName = t('pet.defaultName')
    const displayName = state.name || defaultName
    const status = deriveStatus(state)
    const statusText = t(`status.${status}`)
    const statusDesc = t(`status.${status}.desc`)
    const levelLabel = t(`level.${deriveLevel(state.bond)}`)
    const message = state.messageKey ? t(state.messageKey, messageParams(state.messageParams, defaultName)) : null
    const normalizedDraft = normalizeName(nameDraft)
    const nameChanged = normalizedDraft !== state.name
    const activeLocale = localeSnapshot?.active
    const motion = sanitizeMotion(state.motion, DEFAULT_MOTION)
    const speedIndex = Math.max(0, MOVE_SPEED_OPTIONS.indexOf(motion.speed))
    const intervalIndex = Math.max(0, MOVE_INTERVAL_OPTIONS.indexOf(motion.interval))
    const rangeIndex = Math.max(0, MOVE_RANGE_OPTIONS.indexOf(motion.range))
    const motionIsDefault = motion.speed === DEFAULT_MOTION.speed && motion.interval === DEFAULT_MOTION.interval && motion.range === DEFAULT_MOTION.range
    const size = sanitizeSize(state.size, DEFAULT_SIZE)
    const sizeIndex = Math.max(0, SIZE_OPTIONS.indexOf(size))
    const sizeTicks = SIZE_OPTIONS.map(key => t(`settings.size.${key}`))
    const sizeValueText = t('settings.sizeValue', { size: t(`settings.size.${size}`), scale: SIZE_SCALES[size] })
    const speedTicks = MOVE_SPEED_OPTIONS.map(key => t(`settings.speed.${key}`))
    const intervalTicks = MOVE_INTERVAL_OPTIONS.map(seconds => t('settings.intervalTick', { value: seconds }))
    const rangeTicks = MOVE_RANGE_OPTIONS.map(percent => `${percent}%`)

    const stats = [
      { id: 'fullness', icon: 'citrus', tone: TONE_VAR.warn, label: t('stats.fullness'), value: Math.round(clamp(state.fullness)) },
      { id: 'energy', icon: 'bolt', tone: TONE_VAR.brand, label: t('stats.energy'), value: Math.round(clamp(state.energy)) },
      { id: 'clean', icon: 'droplet', tone: TONE_VAR.success, label: t('stats.clean'), value: Math.round(clamp(state.clean)) },
      { id: 'bond', icon: 'heart', tone: TONE_VAR.error, label: t('stats.bond'), value: Math.round(clamp(state.bond)) },
    ]

    const onSubmitName = (event) => {
      event.preventDefault()
      if (!nameChanged) return
      controller.setName(nameDraft)
    }

    const onNameChange = (event) => {
      setNameDraft(Array.from(event.target.value).slice(0, 12).join(''))
    }

    return h('div', { className: 'capy-page', 'data-capybara-pet': 'panel' },
      h('div', { className: 'capy-container' },
        h('header', { className: 'capy-header' },
          h('div', { className: 'capy-brand' },
            h('div', { className: 'capy-brand-mark', 'aria-hidden': true }, h(YuzuMark, { size: 30 })),
            h('div', { className: 'capy-brand-copy' },
              h('span', { className: 'capy-eyebrow' }, t('page.eyebrow')),
              h('h1', { className: 'capy-title' }, t('page.title')),
              h('p', { className: 'capy-subtitle' }, t('page.subtitle')))),
          h('div', { className: 'capy-header-actions' },
            h('div', { className: 'capy-status', 'data-tone': statusTone(status), role: 'status', 'aria-live': 'polite', 'aria-atomic': true },
              h('span', { className: 'capy-status-dot', 'aria-hidden': true }),
              h('span', null, statusText)),
            h('button', {
              type: 'button',
              className: 'capy-toggle',
              role: 'switch',
              'aria-checked': state.enabled,
              'aria-label': t('toggle.label'),
              onClick: () => controller.setEnabled(!state.enabled),
            },
            h('span', { className: 'capy-toggle-icon', 'aria-hidden': true }, h(CapyIcon, { name: state.enabled ? 'eye' : 'eyeOff', size: 16 })),
            h('span', { className: 'capy-toggle-text' }, t('toggle.label')),
            h('span', { className: 'capy-switch', 'aria-hidden': true }, h('span', { className: 'capy-switch-thumb' }))))),
        h('section', { className: 'capy-hero' },
          h('div', { className: 'capy-stage', 'data-mode': state.mode },
            h(StageBackdrop),
            message
              ? h('div', { className: 'capy-stage-bubble', key: `${state.messageKey}-${state.messageUntil}` }, message)
              : h('div', { className: 'capy-stage-tag' },
                h(CapyIcon, { name: 'sun', size: 13, strokeWidth: 2 }),
                h('span', null, t('stage.tag'))),
            h(PetVisual, { mode: state.mode, idPrefix: 'hero', className: 'capy-hero-pet' })),
          h('aside', { className: 'capy-aside' },
            h('div', { className: 'capy-aside-kicker' },
              h(CapyIcon, { name: 'leaf', size: 13 }),
              h('span', null, t('pet.kicker'))),
            h('h2', { className: 'capy-pet-name' },
              h('span', null, displayName),
              h('span', { className: 'capy-level' }, levelLabel)),
            h('p', { className: 'capy-mood' }, statusDesc),
            h('div', { className: 'capy-actions' },
              h(ActionButton, { label: t('action.pet'), icon: 'heart', tone: 'error', primary: true, onClick: () => controller.pet() }),
              h(ActionButton, { label: t('action.feed'), icon: 'citrus', tone: 'warn', onClick: () => controller.feed() }),
              h(ActionButton, { label: t('action.bath'), icon: 'droplet', tone: 'success', onClick: () => controller.bath() }),
              h(ActionButton, {
                label: state.mode === 'nap' ? t('action.wake') : t('action.nap'),
                icon: state.mode === 'nap' ? 'sun' : 'moon',
                tone: 'brand',
                pressed: state.mode === 'nap',
                onClick: () => controller.nap(),
              }),
              ...(desktopAvailable
                ? [h(ActionButton, { label: t('action.wander'), icon: 'leaf', tone: 'success', onClick: () => controller.wander() })]
                : [])),
            h('div', { className: 'capy-stats' },
              ...stats.map(stat => h('div', { className: 'capy-stat', key: stat.id },
                h('div', { className: 'capy-stat-head' },
                  h('span', { className: 'capy-stat-icon', style: { color: stat.tone }, 'aria-hidden': true }, h(CapyIcon, { name: stat.icon, size: 14, strokeWidth: 2 })),
                  h('span', { className: 'capy-stat-label' }, stat.label),
                  h('span', { className: 'capy-stat-value' }, String(stat.value))),
                h('div', {
                  className: 'capy-stat-track',
                  role: 'progressbar',
                  'aria-label': stat.label,
                  'aria-valuemin': 0,
                  'aria-valuemax': 100,
                  'aria-valuenow': stat.value,
                  'aria-valuetext': t('stats.aria', { label: stat.label, value: stat.value }),
                }, h('div', { className: 'capy-stat-fill', style: { width: `${stat.value}%`, background: stat.tone } }))))),
            h('p', { className: 'capy-aside-hint' },
              h(CapyIcon, { name: 'leaf', size: 14 }),
              h('span', null, t(desktopAvailable ? 'panel.desktopHint' : 'panel.hint'))))),
        h('section', { className: 'capy-lower' },
          h('article', { className: 'capy-card capy-journal-card' },
            h('div', { className: 'capy-card-head' },
              h('span', { className: 'capy-card-icon', 'aria-hidden': true }, h(CapyIcon, { name: 'book', size: 18 })),
              h('div', null,
                h('h2', { className: 'capy-card-title' }, t('journal.title')),
                h('p', { className: 'capy-card-subtitle' }, t('journal.subtitle', { name: displayName })))),
            h('ul', { className: 'capy-journal' },
              ...state.logs.map((entry, index) => {
                const meta = LOG_META[entry.kind] || LOG_META.welcome
                return h('li', { className: 'capy-log', key: `${entry.kind}-${entry.at}-${index}` },
                  h('span', { className: 'capy-log-icon', style: { color: TONE_VAR[meta.tone] }, 'aria-hidden': true },
                    h(CapyIcon, { name: meta.icon, size: 15 })),
                  h('span', { className: 'capy-log-text' }, t(`log.${entry.kind}`)),
                  h('time', { className: 'capy-log-time', dateTime: isoTime(entry.at) }, formatLogTime(entry.at, activeLocale)))
              }))),
          h('article', { className: 'capy-card capy-settings-card' },
            h('div', { className: 'capy-card-head' },
              h('span', { className: 'capy-card-icon capy-card-icon-warm', 'aria-hidden': true }, h(CapyIcon, { name: 'home', size: 18 })),
              h('div', null,
                h('h2', { className: 'capy-card-title' }, t('settings.title')),
                h('p', { className: 'capy-card-subtitle' }, t('settings.subtitle')))),
            h('form', { className: 'capy-name-form', onSubmit: onSubmitName },
              h('label', { className: 'capy-label', htmlFor: 'capy-pet-name' }, t('settings.nameLabel')),
              h('div', { className: 'capy-name-row' },
                h('input', {
                  id: 'capy-pet-name',
                  className: 'capy-input',
                  type: 'text',
                  value: nameDraft,
                  placeholder: defaultName,
                  autoComplete: 'off',
                  spellCheck: false,
                  maxLength: 24,
                  'aria-describedby': 'capy-pet-name-hint',
                  onChange: onNameChange,
                }),
                h('button', { type: 'submit', className: 'capy-btn', disabled: !nameChanged },
                  h(CapyIcon, { name: 'check', size: 15 }),
                  h('span', null, t('settings.save')))),
              h('p', { id: 'capy-pet-name-hint', className: 'capy-hint' }, t('settings.nameHint', { defaultName }))),
            h('div', { className: 'capy-divider', 'aria-hidden': true }),
            h('div', { className: 'capy-location-row' },
              h('div', { className: 'capy-location-copy' },
                h('div', { className: 'capy-label' }, t('settings.locationTitle')),
                h('p', { className: 'capy-hint' }, t('settings.locationDesc'))),
              h('button', { type: 'button', className: 'capy-btn capy-btn-neutral', disabled: state.position === null, onClick: () => controller.resetPosition() },
                h(CapyIcon, { name: 'target', size: 15 }),
                h('span', null, t('action.reset')))),
            h('div', { className: 'capy-divider', 'aria-hidden': true }),
            h('div', { className: 'capy-size', 'data-capybara-pet': 'size-settings' },
              h(MotionSlider, {
                id: 'capy-pet-size',
                label: t('settings.sizeLabel'),
                value: sizeIndex,
                max: SIZE_OPTIONS.length - 1,
                valueText: sizeValueText,
                ticks: sizeTicks,
                onChange: index => controller.setSize(SIZE_OPTIONS[index]),
              }),
              h('p', { className: 'capy-hint' }, t('settings.sizeHint'))),
            h('div', { className: 'capy-divider', 'aria-hidden': true }),
            h('div', { className: 'capy-motion', 'data-capybara-pet': 'motion-settings' },
              h('div', { className: 'capy-motion-head' },
                h('div', { className: 'capy-motion-title' },
                  h('span', { className: 'capy-label' }, t('settings.motionTitle')),
                  h('p', { className: 'capy-hint' }, t('settings.motionHint'))),
                h('button', {
                  type: 'button',
                  className: 'capy-motion-reset',
                  disabled: motionIsDefault,
                  onClick: () => controller.setMotion({ ...DEFAULT_MOTION }),
                }, t('settings.motionReset'))),
              h(MotionSlider, {
                id: 'capy-move-speed',
                label: t('settings.speedLabel'),
                value: speedIndex,
                max: MOVE_SPEED_OPTIONS.length - 1,
                valueText: t(`settings.speed.${motion.speed}`),
                ticks: speedTicks,
                onChange: index => controller.setMotion({ speed: MOVE_SPEED_OPTIONS[index] }),
              }),
              h(MotionSlider, {
                id: 'capy-move-interval',
                label: t('settings.intervalLabel'),
                value: intervalIndex,
                max: MOVE_INTERVAL_OPTIONS.length - 1,
                valueText: t('settings.intervalValue', { value: motion.interval }),
                ticks: intervalTicks,
                onChange: index => controller.setMotion({ interval: MOVE_INTERVAL_OPTIONS[index] }),
              }),
              h(MotionSlider, {
                id: 'capy-move-range',
                label: t('settings.rangeLabel'),
                value: rangeIndex,
                max: MOVE_RANGE_OPTIONS.length - 1,
                valueText: t('settings.rangeValue', { value: motion.range }),
                ticks: rangeTicks,
                onChange: index => controller.setMotion({ range: MOVE_RANGE_OPTIONS[index] }),
              }),
              h('p', { className: 'capy-hint' }, t('settings.rangeHint'))),
            h('div', { className: 'capy-visibility-note', 'data-on': state.enabled },
              h('span', { className: 'capy-presence-dot', 'aria-hidden': true }),
              h('span', null, t(state.enabled ? 'settings.visibleOn' : 'settings.visibleOff'))))),
        h('footer', { className: 'capy-footer' },
          h(CapyIcon, { name: 'leaf', size: 13 }),
          h('span', null, t('footer.note')))))
  }

  function RecallChip({ name, buttonRef, onRestore }) {
    return h('div', {
      className: 'capy-recall',
      'data-capybara-pet': 'recall',
      role: 'group',
      'aria-label': t('recall.label'),
    },
    h('span', { className: 'capy-recall-mark', 'aria-hidden': true }, h(YuzuMark, { size: 22 })),
    h('span', { className: 'capy-recall-text' }, t('recall.message', { name })),
    h('button', {
      type: 'button',
      ref: buttonRef,
      className: 'capy-recall-btn',
      onClick: onRestore,
    },
    h(CapyIcon, { name: 'eye', size: 15 }),
    h('span', null, t('recall.restore'))))
  }

  function Overlay() {
    const desktopAvailable = useDesktopAvailable()
    useLocaleSnapshot()
    const state = usePetState()
    const [viewport, setViewport] = React.useState(readViewport)
    const [livePosition, setLivePosition] = React.useState(null)
    const [dragging, setDragging] = React.useState(false)
    const [recallVisible, setRecallVisible] = React.useState(false)
    const dragRef = React.useRef(null)
    const suppressClickRef = React.useRef(false)
    const petButtonRef = React.useRef(null)
    const recallButtonRef = React.useRef(null)
    const restoreFocusRef = React.useRef(false)

    React.useEffect(() => {
      const onResize = () => setViewport(readViewport())
      window.addEventListener('resize', onResize)
      onResize()
      return () => window.removeEventListener('resize', onResize)
    }, [])

    React.useEffect(() => {
      if (!state.enabled) {
        dragRef.current = null
        setDragging(false)
        setLivePosition(null)
      }
    }, [state.enabled])

    React.useEffect(() => {
      if (state.enabled && recallVisible) setRecallVisible(false)
    }, [state.enabled, recallVisible])

    // When the dock's hide button unmounts the pet, move focus to the recall chip instead of dropping it on <body>.
    React.useEffect(() => {
      if (!state.enabled && recallVisible) {
        if (recallButtonRef.current) recallButtonRef.current.focus({ preventScroll: true })
        return
      }
      if (state.enabled && restoreFocusRef.current) {
        restoreFocusRef.current = false
        if (petButtonRef.current) petButtonRef.current.focus({ preventScroll: true })
      }
    }, [state.enabled, recallVisible])

    const defaultName = t('pet.defaultName')
    const displayName = state.name || defaultName

    // On Windows Desktop the real cross-window companion is used; this slot is only a fallback.
    if (desktopAvailable) return null

    if (!state.enabled) {
      if (!recallVisible) return null
      return h(RecallChip, {
        name: displayName,
        buttonRef: recallButtonRef,
        onRestore: () => {
          // Only a restore from the recall chip should hand focus back to the floating pet.
          restoreFocusRef.current = true
          controller.setEnabled(true)
        },
      })
    }

    const size = sanitizeSize(state.size, DEFAULT_SIZE)
    const overlaySize = Math.round(OVERLAY_SIZE * SIZE_SCALES[size])
    const position = livePosition || resolveOverlayPosition(state.position, viewport, overlaySize)
    const message = state.messageKey ? t(state.messageKey, messageParams(state.messageParams, defaultName)) : null
    const isDragging = dragging || state.mode === 'dragging'

    const releaseCapture = (event) => {
      try {
        if (typeof event.currentTarget.hasPointerCapture === 'function' && event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      } catch {
        // The browser may already have released the capture.
      }
    }

    const onPointerDown = (event) => {
      if (dragRef.current !== null || event.isPrimary === false) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      const start = resolveOverlayPosition(state.position, viewport, overlaySize)
      dragRef.current = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        originX: start.x,
        originY: start.y,
        lastX: start.x,
        lastY: start.y,
        moved: false,
      }
      suppressClickRef.current = false
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Pointer capture is an enhancement; dragging still works inside the button.
      }
    }

    const onPointerMove = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      const dx = event.clientX - drag.startX
      const dy = event.clientY - drag.startY
      if (!drag.moved && Math.hypot(dx, dy) > 5) {
        drag.moved = true
        setDragging(true)
        controller.startDrag()
      }
      if (!drag.moved) return
      const next = clampOverlayPosition({ x: drag.originX + dx, y: drag.originY + dy }, viewport, overlaySize)
      drag.lastX = next.x
      drag.lastY = next.y
      setLivePosition(next)
    }

    const onPointerUp = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      dragRef.current = null
      releaseCapture(event)
      if (!drag.moved) return
      suppressClickRef.current = true
      setDragging(false)
      setLivePosition(null)
      controller.endDrag({ x: drag.lastX, y: drag.lastY })
    }

    const onPointerCancel = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      dragRef.current = null
      releaseCapture(event)
      setDragging(false)
      setLivePosition(null)
      suppressClickRef.current = false
      if (drag.moved) controller.cancelDrag()
    }

    const onLostPointerCapture = (event) => {
      const drag = dragRef.current
      if (drag === null || drag.id !== event.pointerId) return
      dragRef.current = null
      setDragging(false)
      setLivePosition(null)
      suppressClickRef.current = false
      if (drag.moved) controller.cancelDrag()
    }

    const onClickPet = (event) => {
      if (event.detail > 0 && suppressClickRef.current) {
        suppressClickRef.current = false
        return
      }
      controller.pet()
    }

    const hideFromDock = () => {
      setRecallVisible(true)
      controller.setEnabled(false)
    }

    return h('div', {
      className: 'capy-overlay',
      'data-capybara-pet': 'overlay',
      'data-mode': state.mode,
      'data-dragging': isDragging ? 'true' : undefined,
      style: { left: `${position.x}px`, top: `${position.y}px`, width: `${overlaySize}px`, height: `${overlaySize}px` },
    },
    message
      ? h('div', { className: 'capy-overlay-bubble', key: `${state.messageKey}-${state.messageUntil}`, role: 'status', 'aria-live': 'polite', 'aria-atomic': true }, message)
      : null,
    h('button', {
      type: 'button',
      ref: petButtonRef,
      className: 'capy-overlay-pet',
      'aria-label': t('overlay.petLabel', { name: displayName }),
      draggable: false,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onLostPointerCapture,
      onClick: onClickPet,
      onDragStart: event => event.preventDefault(),
    }, h(PetVisual, { mode: state.mode, size: overlaySize, idPrefix: 'overlay' })),
    // The dock follows the pet button in DOM order so keyboard focus reveals it and Tab moves straight into it.
    h('div', { className: 'capy-overlay-dock', role: 'group', 'aria-label': t('overlay.dockLabel') },
      h(DockButton, { kind: 'pet', icon: 'heart', tone: 'error', label: t('action.pet'), onClick: () => controller.pet() }),
      h(DockButton, { kind: 'feed', icon: 'citrus', tone: 'warn', label: t('action.feed'), onClick: () => controller.feed() }),
      h(DockButton, { kind: 'bath', icon: 'droplet', tone: 'success', label: t('action.bath'), onClick: () => controller.bath() }),
      h(DockButton, {
        kind: 'nap',
        icon: state.mode === 'nap' ? 'sun' : 'moon',
        tone: 'brand',
        label: state.mode === 'nap' ? t('action.wake') : t('action.nap'),
        pressed: state.mode === 'nap',
        onClick: () => controller.nap(),
      }),
      h('span', { className: 'capy-dock-sep', 'aria-hidden': true }),
      h(DockButton, { kind: 'hide', icon: 'eyeOff', tone: 'muted', label: t('action.hide'), onClick: hideFromDock })))
  }

  function PanelIcon({ size = 18 }) {
    return h('span', {
      className: 'capy-panel-icon',
      style: { width: size, height: size, display: 'inline-flex', flex: 'none' },
      'aria-hidden': true,
      dangerouslySetInnerHTML: { __html: CAPYBARA_ICON_SVG },
    })
  }

  return { MainPage, Overlay, PanelIcon, RecallChip }
}

/*
 * All styles are scoped under capy-* class names or plugin-owned keyframes.
 * UI surfaces use only the DSH alias tokens reported by Theme.listTokens.
 * Literal colours are reserved for the illustration canvas and the capybara art.
 */
const STYLES = `
.capy-page {
  height: 100%;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  container-type: inline-size;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  background:
    radial-gradient(760px 380px at 10% -6%, color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent), transparent 68%),
    radial-gradient(680px 340px at 94% 2%, color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, transparent), transparent 70%),
    var(--dsw-alias-bg-base);
  font-family: inherit;
  -webkit-font-smoothing: antialiased;
}
.capy-page *,
.capy-overlay * {
  box-sizing: border-box;
}
.capy-container {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: clamp(24px, 4vw, 42px) clamp(18px, 3.2vw, 38px) 52px;
}
.capy-icon { display: block; flex: none; }

/* ---------- Header ---------- */
.capy-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px 28px;
  margin-bottom: 24px;
}
.capy-brand {
  display: flex;
  align-items: center;
  gap: 15px;
  min-width: 0;
}
.capy-brand-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 18px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 24%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, var(--dsw-alias-bg-layer-1));
  box-shadow: 0 10px 24px -16px color-mix(in srgb, var(--dsw-alias-label-primary) 36%, transparent);
}
.capy-brand-copy { min-width: 0; }
.capy-eyebrow {
  display: block;
  margin-bottom: 3px;
  color: var(--dsw-alias-brand-primary);
  font-size: 10.5px;
  font-weight: 750;
  line-height: 1.4;
  letter-spacing: 0.16em;
}
.capy-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 720;
  line-height: 1.25;
  letter-spacing: -0.02em;
}
.capy-subtitle {
  max-width: 620px;
  margin: 6px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13.5px;
  line-height: 1.65;
}
.capy-header-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 7px;
}
.capy-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 12px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
}
.capy-status-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}
.capy-status[data-tone="brand"] .capy-status-dot { background: var(--dsw-alias-brand-primary); }
.capy-status[data-tone="warn"] .capy-status-dot { background: var(--dsw-alias-state-warn-primary); }
.capy-toggle {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  margin: 0;
  padding: 0 7px 0 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  font: inherit;
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}
.capy-toggle:hover {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l2);
}
.capy-toggle:focus-visible,
.capy-action:focus-visible,
.capy-btn:focus-visible,
.capy-input:focus-visible,
.capy-overlay-pet:focus-visible,
.capy-dock-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.capy-toggle-icon {
  display: inline-flex;
  color: var(--dsw-alias-label-secondary);
}
.capy-toggle-text { white-space: nowrap; }
.capy-switch {
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  /* Off state stays clearly visible in both themes: a mid-tone track with a contrasting base-coloured thumb. */
  background: var(--dsw-alias-label-secondary);
  transition: background-color 0.2s ease;
}
.capy-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-bg-base);
  box-shadow: 0 1px 3px color-mix(in srgb, var(--dsw-alias-label-primary) 26%, transparent);
  transition: transform 0.22s cubic-bezier(0.22, 0.8, 0.3, 1.1);
}
.capy-toggle[aria-checked="true"] .capy-switch { background: var(--dsw-alias-brand-primary); }
.capy-toggle[aria-checked="true"] .capy-switch-thumb { transform: translateX(14px); }

/* ---------- Hero card ---------- */
.capy-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(320px, 0.94fr);
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 28px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 22px 56px -36px color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent);
}
.capy-stage {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  min-width: 0;
  min-height: 448px;
  margin: 10px 0 10px 10px;
  padding: 34px 24px 26px;
  overflow: hidden;
  border-radius: 21px;
  background:
    radial-gradient(circle at 22% 18%, #fff9e8 0%, transparent 44%),
    radial-gradient(circle at 80% 24%, #ffe9c5 0%, transparent 44%),
    linear-gradient(155deg, #fbf0d8 0%, #f8e4c6 48%, #f0d9b6 100%);
}
.capy-stage-backdrop {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.capy-stage-tag,
.capy-stage-bubble {
  position: absolute;
  z-index: 3;
  max-width: calc(100% - 40px);
  pointer-events: none;
}
.capy-stage-tag {
  top: 20px;
  left: 20px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px 6px 9px;
  border: 1px solid rgba(155, 111, 71, 0.16);
  border-radius: 999px;
  color: #765238;
  background: rgba(255, 250, 236, 0.74);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.02em;
  white-space: nowrap;
  backdrop-filter: blur(6px);
}
.capy-stage-tag .capy-icon { color: #d9962f; }
.capy-stage-bubble {
  top: 20px;
  right: 20px;
  padding: 9px 14px;
  border: 1px solid rgba(157, 111, 71, 0.18);
  border-radius: 16px 16px 5px 16px;
  color: #684732;
  background: #fffaf0;
  box-shadow: 0 8px 20px rgba(106, 72, 45, 0.12);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.55;
  animation: capy-stage-bubble-in 0.3s cubic-bezier(0.2, 0.8, 0.3, 1.15);
}
.capy-hero-pet {
  --capy-size: clamp(220px, 55cqw, 312px);
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 14px 14px rgba(105, 68, 40, 0.1));
}
.capy-aside {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 34px 34px 32px 30px;
}
.capy-aside-kicker {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: 0.07em;
}
.capy-aside-kicker .capy-icon { color: var(--dsw-alias-state-success-primary); }
.capy-pet-name {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
  margin: 5px 0 0;
  color: var(--dsw-alias-label-primary);
  font-size: clamp(25px, 2.8vw, 31px);
  font-weight: 720;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.capy-level {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
  font-size: 11.5px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.capy-mood {
  margin: 9px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13.5px;
  line-height: 1.72;
}
.capy-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
}
.capy-stat {
  min-width: 0;
  padding: 11px 12px 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 76%, transparent);
  border-radius: 15px;
  background: var(--dsw-alias-bg-layer-2);
}
.capy-stat-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 9px;
  min-width: 0;
}
.capy-stat-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: color-mix(in srgb, currentColor 12%, transparent);
}
.capy-stat-label {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 550;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.capy-stat-value {
  flex: none;
  margin-left: auto;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.capy-stat-track {
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-secondary) 14%, transparent);
}
.capy-stat-fill {
  height: 100%;
  border-radius: inherit;
  transition: width 0.45s cubic-bezier(0.22, 0.8, 0.3, 1);
}
.capy-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
}
.capy-action {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  min-height: 48px;
  margin: 0;
  padding: 10px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 15px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  font: inherit;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  transition: transform 0.16s ease, background-color 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}
.capy-action:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-2));
  border-color: var(--dsw-alias-border-l2);
  transform: translateY(-1px);
  box-shadow: 0 8px 18px -12px color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent);
}
.capy-action:active { transform: translateY(0) scale(0.98); }
.capy-action:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: none; }
.capy-action-primary {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, var(--dsw-alias-border-l1));
}
.capy-action-primary:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 46%, var(--dsw-alias-border-l1));
}
.capy-action[aria-pressed="true"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 44%, var(--dsw-alias-border-l1));
}
.capy-action-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.capy-action-label { min-width: 0; overflow-wrap: anywhere; }
.capy-aside-hint {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 16px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1.65;
}
.capy-aside-hint .capy-icon { margin-top: 2px; opacity: 0.8; }

/* ---------- Journal & settings ---------- */
.capy-lower {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  align-items: stretch;
  gap: 18px;
  margin-top: 18px;
}
.capy-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 22px 24px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 22px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 18px 44px -36px color-mix(in srgb, var(--dsw-alias-label-primary) 30%, transparent);
}
.capy-card-head {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 14px;
}
.capy-card-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
}
.capy-card-icon-warm {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent);
}
.capy-card-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 15.5px;
  font-weight: 680;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.capy-card-subtitle {
  margin: 2px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}
.capy-journal {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
.capy-log {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
  padding: 10px 0;
  border-top: 1px solid var(--dsw-alias-border-l1);
  animation: capy-log-in 0.28s ease both;
}
.capy-log:first-child { padding-top: 3px; border-top: 0; }
.capy-log-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
}
.capy-log-text {
  flex: 1;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  line-height: 1.65;
}
.capy-log-time {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.capy-name-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.capy-label {
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}
.capy-name-row {
  display: flex;
  align-items: stretch;
  gap: 8px;
}
.capy-input {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 11px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  font: inherit;
  font-size: 13px;
  line-height: 1.4;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
.capy-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.68; }
.capy-input:hover { border-color: var(--dsw-alias-border-l2); }
.capy-input:focus {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
}
.capy-btn {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  margin: 0;
  padding: 0 13px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l1));
  border-radius: 11px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-1));
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease, opacity 0.16s ease;
}
.capy-btn:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, var(--dsw-alias-border-l1));
}
.capy-btn:active { transform: scale(0.98); }
.capy-btn:disabled { opacity: 0.45; cursor: default; transform: none; }
.capy-btn-neutral {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l1);
}
.capy-btn-neutral:hover {
  background: var(--dsw-alias-bg-layer-1);
  border-color: var(--dsw-alias-border-l2);
}
.capy-hint {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1.65;
}
.capy-divider {
  height: 1px;
  margin: 16px 0;
  background: var(--dsw-alias-border-l1);
}
.capy-location-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
}
.capy-location-copy { min-width: 0; }
.capy-location-copy .capy-hint { margin-top: 3px; }
.capy-visibility-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 15px;
  padding: 9px 11px;
  border-radius: 11px;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2);
  font-size: 11.5px;
  line-height: 1.6;
}
.capy-presence-dot {
  flex: none;
  width: 6px;
  height: 6px;
  margin-top: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}
.capy-visibility-note[data-on="true"] .capy-presence-dot { background: var(--dsw-alias-state-success-primary); }

/* ---------- Desktop pet sliders ---------- */
.capy-size {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.capy-motion {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.capy-motion-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.capy-motion-title {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.capy-motion-reset {
  appearance: none;
  flex: none;
  margin: 0;
  padding: 3px 7px;
  border: 0;
  border-radius: 7px;
  color: var(--dsw-alias-brand-primary);
  background: transparent;
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.capy-motion-reset:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
}
.capy-motion-reset:disabled {
  color: var(--dsw-alias-label-secondary);
  opacity: 0.55;
  cursor: default;
}
.capy-motion-reset:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.capy-slider-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.capy-slider-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.capy-slider-label {
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
}
.capy-slider-value {
  flex: none;
  color: var(--dsw-alias-brand-primary);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.capy-slider {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 24px;
  margin: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  accent-color: var(--dsw-alias-brand-primary);
}
.capy-slider::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--dsw-alias-brand-primary) 0 var(--capy-slider-progress, 0%),
    color-mix(in srgb, var(--dsw-alias-label-secondary) 24%, transparent) var(--capy-slider-progress, 0%) 100%
  );
}
.capy-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  margin-top: -6px;
  border-radius: 50%;
  border: 2px solid var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 2px 6px -1px color-mix(in srgb, var(--dsw-alias-label-primary) 30%, transparent);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.capy-slider:hover::-webkit-slider-thumb { transform: scale(1.08); }
.capy-slider:active::-webkit-slider-thumb { transform: scale(1.16); }
.capy-slider:focus-visible { outline: none; }
.capy-slider:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
}
.capy-slider::-moz-range-track {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-secondary) 24%, transparent);
}
.capy-slider::-moz-range-progress {
  height: 6px;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary);
}
.capy-slider::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-1);
}
.capy-slider-ticks {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  padding: 0 1px;
}
.capy-slider-tick {
  appearance: none;
  margin: 0;
  padding: 2px 4px;
  border: 0;
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  font: inherit;
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}
.capy-slider-tick:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.capy-slider-tick[data-active="true"] {
  color: var(--dsw-alias-brand-primary);
  font-weight: 700;
}
.capy-slider-tick:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.capy-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 20px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1.6;
  text-align: center;
}
.capy-footer .capy-icon { color: var(--dsw-alias-state-success-primary); opacity: 0.85; }

/* ---------- Floating pet overlay ---------- */
.capy-overlay {
  position: absolute;
  width: 152px;
  height: 152px;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  pointer-events: none;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  z-index: 2;
}
.capy-overlay-pet {
  appearance: none;
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 38%;
  color: inherit;
  background: transparent;
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  outline: none;
  filter: drop-shadow(0 12px 14px rgba(46, 30, 18, 0.16));
  transition: filter 0.2s ease;
}
.capy-overlay-pet:focus-visible { outline-offset: 3px; }
.capy-overlay[data-dragging="true"] .capy-overlay-pet {
  cursor: grabbing;
  filter: drop-shadow(0 22px 18px rgba(46, 30, 18, 0.18));
}
.capy-overlay-bubble {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 46px);
  transform: translateX(-50%);
  z-index: 4;
  width: max-content;
  max-width: 218px;
  padding: 8px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 15px 15px 15px 5px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 10px 24px -10px color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent);
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1.55;
  text-align: center;
  overflow-wrap: anywhere;
  pointer-events: none;
  animation: capy-overlay-bubble-in 0.28s cubic-bezier(0.2, 0.8, 0.3, 1.15);
}
.capy-overlay-dock {
  position: absolute;
  left: 50%;
  bottom: calc(100% - 2px);
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-overlay);
  box-shadow:
    0 10px 26px -8px color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent),
    0 2px 6px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translate(-50%, 6px) scale(0.96);
  transform-origin: 50% 100%;
  transition: opacity 0.16s ease, transform 0.18s cubic-bezier(0.2, 0.8, 0.3, 1.15), visibility 0s linear 0.16s;
}
.capy-overlay:hover .capy-overlay-dock,
.capy-overlay:has(:focus-visible) .capy-overlay-dock {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translate(-50%, 0) scale(1);
  transition-delay: 0s;
}
.capy-overlay[data-dragging="true"] .capy-overlay-dock {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
.capy-dock-btn {
  appearance: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  cursor: pointer;
  transition: background-color 0.14s ease, transform 0.14s ease;
}
.capy-dock-btn:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);
}
.capy-dock-btn[data-tone="error"]:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 18%, transparent); }
.capy-dock-btn[data-tone="warn"]:hover { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 20%, transparent); }
.capy-dock-btn[data-tone="success"]:hover { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent); }
.capy-dock-btn[data-tone="brand"]:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); }
.capy-dock-btn:active { transform: scale(0.92); }
.capy-dock-btn:focus-visible { outline-offset: -1px; }
.capy-dock-btn[aria-pressed="true"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
}
.capy-dock-sep {
  flex: none;
  width: 1px;
  height: 16px;
  margin: 0 2px;
  background: var(--dsw-alias-border-l1);
}
@media (hover: none) {
  .capy-overlay-dock {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translate(-50%, 0) scale(1);
  }
}

/* Compact restore chip shown after using the floating dock's hide button. */
.capy-recall {
  position: absolute;
  right: 28px;
  bottom: 112px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: calc(100vw - 32px);
  padding: 6px 7px 6px 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-overlay);
  box-shadow:
    0 12px 28px -10px color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent),
    0 2px 6px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.4;
  pointer-events: auto;
  animation: capy-stage-bubble-in 0.24s cubic-bezier(0.2, 0.8, 0.3, 1.15);
}
.capy-recall-mark {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, var(--dsw-alias-bg-layer-1));
}
.capy-recall-text {
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-weight: 550;
  overflow-wrap: anywhere;
}
.capy-recall-btn {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  margin: 0;
  padding: 0 11px 0 9px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, var(--dsw-alias-border-l2));
  border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, var(--dsw-alias-bg-layer-1));
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, transform 0.16s ease;
}
.capy-recall-btn:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 23%, var(--dsw-alias-bg-layer-1));
}
.capy-recall-btn:active { transform: scale(0.97); }
.capy-recall-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
@media (max-width: 520px) {
  .capy-recall { right: 16px; bottom: 92px; }
}

/* ---------- Capybara artwork animation ---------- */
.capy-visual {
  position: relative;
  flex: none;
  display: block;
  width: var(--capy-size, 180px);
  height: var(--capy-size, 180px);
  line-height: 0;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
.capy-art {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.capy-art-svg svg { display: block; width: 100%; height: 100%; }
.capy-panel-icon svg { display: block; width: 100%; height: 100%; }
.capy-visual {
  transform-origin: 50% 100%;
  will-change: transform;
}
.capy-visual[data-mode="idle"] { animation: capy-breathe 4.2s ease-in-out infinite; }
.capy-visual[data-mode="happy"] { animation: capy-hop 0.62s cubic-bezier(0.3, 0.7, 0.4, 1) infinite; }
.capy-visual[data-mode="eating"] { animation: capy-munch 0.82s ease-in-out infinite; }
.capy-visual[data-mode="bath"] { animation: capy-soak 3.8s ease-in-out infinite; }
.capy-visual[data-mode="nap"] { animation: capy-sleep 5s ease-in-out infinite; }
.capy-visual[data-mode="dragging"] { animation: capy-dangle 0.85s ease-in-out infinite alternate; }
.capy-zzz {
  position: absolute;
  top: -1%;
  right: 0;
  width: 36%;
  height: 36%;
  color: var(--dsw-alias-label-primary);
  font-family: ui-rounded, "Segoe UI", system-ui, sans-serif;
  font-size: calc(var(--capy-size, 180px) * 0.115);
  font-weight: 800;
  line-height: 1;
  pointer-events: none;
}
.capy-hero-pet .capy-zzz { color: #805940; text-shadow: 0 1px 0 rgba(255, 250, 238, 0.8); }
.capy-overlay .capy-zzz {
  text-shadow: 0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-base) 78%, transparent);
}
.capy-zzz span {
  position: absolute;
  display: block;
  opacity: 0;
  animation: capy-zzz-float 2.6s ease-in-out infinite;
}
.capy-zzz span:nth-child(1) { left: 0; bottom: 12%; font-size: 0.62em; animation-delay: -0.25s; }
.capy-zzz span:nth-child(2) { left: 24%; bottom: 38%; font-size: 0.9em; animation-delay: -0.95s; }
.capy-zzz span:nth-child(3) { left: 52%; bottom: 66%; font-size: 1.24em; animation-delay: -1.65s; }

@keyframes capy-breathe {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(-1.5px) scale(1.012, 0.992); }
}
@keyframes capy-hop {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  32% { transform: translateY(-8px) scale(0.985, 1.018); }
  62% { transform: translateY(0) scale(1.018, 0.98); }
  82% { transform: translateY(-2.5px) scale(1, 1); }
}
@keyframes capy-munch {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(-1.2px) scale(1.008, 0.996); }
}
@keyframes capy-soak {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-1.2px) rotate(-0.9deg); }
}
@keyframes capy-sleep {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(-0.6px) scale(1.018, 0.986); }
}
@keyframes capy-dangle {
  from { transform: translateY(-2px) rotate(-4deg); }
  to { transform: translateY(1px) rotate(4deg); }
}
@keyframes capy-sway {
  0%, 100% { transform: rotate(-2.4deg); }
  50% { transform: rotate(2.4deg); }
}
@keyframes capy-blink {
  0%, 41%, 45%, 100% { transform: scaleY(1); }
  43% { transform: scaleY(0.08); }
}
@keyframes capy-chew {
  from { transform: scaleY(0.78) translateY(0.4px); }
  to { transform: scaleY(1.04) translateY(-0.2px); }
}
@keyframes capy-muzzle-chew {
  from { transform: translateY(0.3px) scaleY(0.985); }
  to { transform: translateY(-0.3px) scaleY(1.015); }
}
@keyframes capy-heart-float {
  0% { opacity: 0; transform: translateY(7px) scale(0.45) rotate(-8deg); }
  22% { opacity: 1; transform: translateY(-1px) scale(1.05) rotate(0deg); }
  68% { opacity: 0.86; transform: translateY(-13px) scale(1) rotate(5deg); }
  100% { opacity: 0; transform: translateY(-29px) scale(0.84) rotate(10deg); }
}
@keyframes capy-steam-rise {
  0% { opacity: 0; transform: translateY(8px) scale(0.92); }
  30% { opacity: 0.72; }
  65% { opacity: 0.44; }
  100% { opacity: 0; transform: translateY(-16px) scale(1.08); }
}
@keyframes capy-bubble-rise {
  0% { opacity: 0; transform: translateY(4px) scale(0.72); }
  24% { opacity: 0.8; }
  100% { opacity: 0; transform: translateY(-25px) scale(1.12); }
}
@keyframes capy-zzz-float {
  0% { opacity: 0; transform: translate(0, 6px) rotate(-8deg) scale(0.72); }
  30% { opacity: 1; transform: translate(3px, 0) rotate(0deg) scale(1); }
  100% { opacity: 0; transform: translate(10px, -18px) rotate(9deg) scale(1.08); }
}
@keyframes capy-bubble-in {
  from { opacity: 0; transform: translateY(5px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes capy-stage-bubble-in {
  from { opacity: 0; transform: translateY(4px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes capy-overlay-bubble-in {
  from { opacity: 0; transform: translateX(-50%) translateY(5px) scale(0.94); }
  to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
}
@keyframes capy-log-in {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- Responsive layout driven by the main column's own width ---------- */
@container (max-width: 820px) {
  .capy-hero { grid-template-columns: minmax(0, 1fr); }
  .capy-stage { min-height: 344px; margin: 10px 10px 0; padding: 30px 24px 22px; }
  .capy-hero-pet { --capy-size: clamp(204px, 42cqw, 272px); }
  .capy-aside { padding: 24px 26px 28px; }
}
@container (max-width: 520px) {
  .capy-container { padding-left: 16px; padding-right: 16px; }
  .capy-header { gap: 16px; margin-bottom: 20px; }
  .capy-header-actions { padding-top: 0; }
  .capy-brand { gap: 12px; }
  .capy-brand-mark { width: 46px; height: 46px; border-radius: 15px; }
  .capy-subtitle { font-size: 13px; }
  .capy-stage { min-height: 316px; margin: 8px 8px 0; padding: 26px 14px 18px; border-radius: 18px; }
  .capy-hero-pet { --capy-size: clamp(190px, 48cqw, 238px); }
  .capy-stage-tag { top: 15px; left: 15px; font-size: 11px; }
  .capy-stage-bubble { top: 15px; right: 15px; max-width: calc(100% - 30px); font-size: 12.5px; }
  .capy-aside { padding: 22px 20px 24px; }
  .capy-stats, .capy-actions { gap: 8px; }
  .capy-action { padding: 10px 12px; font-size: 13px; gap: 7px; }
  .capy-card { padding: 20px 18px; }
  .capy-location-row { flex-direction: column; align-items: flex-start; }
  .capy-name-row { flex-wrap: wrap; }
  .capy-name-row .capy-btn { width: 100%; }
  .capy-hero { border-radius: 24px; }
  .capy-lower { gap: 14px; margin-top: 14px; }
}
@container (max-width: 360px) {
  .capy-actions { grid-template-columns: minmax(0, 1fr); }
  .capy-stats { grid-template-columns: minmax(0, 1fr); }
  .capy-toggle-text { max-width: 86px; overflow: hidden; text-overflow: ellipsis; }
}

@media (prefers-reduced-motion: reduce) {
  .capy-visual *,
  .capy-stage-bubble,
  .capy-overlay-bubble,
  .capy-recall,
  .capy-log {
    animation: none !important;
  }
  .capy-heart, .capy-steam path, .capy-bubble { opacity: 0.68; }
  .capy-zzz span { opacity: 1; }
  .capy-toggle, .capy-toggle-icon, .capy-switch, .capy-switch-thumb,
  .capy-stat-fill, .capy-action, .capy-btn, .capy-input,
  .capy-overlay-pet, .capy-overlay-dock, .capy-dock-btn, .capy-recall-btn,
  .capy-slider::-webkit-slider-thumb, .capy-slider-tick, .capy-motion-reset {
    transition: none !important;
  }
}
`

/** Mount the client half: dictionaries, styles, shared pet store, and three slot entries. */
const CONTROL_ROUTE = '/dsh-capybara-pet/control'
// DSH starts the native companion asynchronously. A page that loads first must
// keep probing until the window is listening, then push its saved preferences.
const DESKTOP_RETRY_DELAYS_MS = [100, 250, 500, 1000, 1500, 2000]
const DESKTOP_CONNECT_WINDOW_MS = 30000

function createDesktopBridge(onStateChange) {
  const supported = typeof document !== 'undefined' && document.documentElement.dataset.platform === 'win32'
  let available = supported
  const send = async (payload) => {
    try {
      const response = await fetch(CONTROL_ROUTE, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('control route unavailable')
      const data = await response.json()
      const next = Boolean(data?.ok)
      if (next !== available) {
        available = next
        onStateChange()
      }
      return data
    } catch {
      if (available) {
        available = false
        onStateChange()
      }
      return { ok: false }
    }
  }
  return {
    send,
    probe: () => send({ cmd: 'ping' }),
    getSnapshot: () => available,
    supported,
  }
}

function installStyles() {
  if (typeof document === 'undefined' || document.head === null) return () => {}
  for (const stale of document.querySelectorAll('style[data-dsh-capybara-pet="styles"]')) stale.remove()
  const style = document.createElement('style')
  style.setAttribute('data-dsh-capybara-pet', 'styles')
  style.textContent = STYLES
  document.head.appendChild(style)
  return () => { style.remove() }
}

function apply(ctx) {
  // Register both baseline dictionaries through the public DSH Client locale API.
  ctx.effect(() => ctx.locale.register(NS, DICTS), 'capybara-pet: dictionaries')
  const t = ctx.locale.bind(NS)

  let storage = null
  try {
    storage = window.localStorage
  } catch {
    // Private or locked-down contexts may deny localStorage; use an in-memory pet.
  }
  const desktopListeners = new Set()
  const desktopStore = {
    subscribe(listener) {
      desktopListeners.add(listener)
      return () => { desktopListeners.delete(listener) }
    },
    getSnapshot: () => desktop.getSnapshot(),
  }
  const notifyDesktop = () => {
    for (const listener of [...desktopListeners]) {
      try { listener() } catch {}
    }
  }
  const desktop = createDesktopBridge(notifyDesktop)
  const controller = new PetController({
    storage,
    onAction: (cmd, payload) => {
      const body = { cmd, ...payload }
      if (cmd === 'state') body.locale = ctx.locale.getSnapshot().active
      desktop.send(body)
    },
  })
  const localeStore = {
    subscribe: listener => ctx.locale.subscribe(listener),
    getSnapshot: () => ctx.locale.getSnapshot(),
  }
  const { MainPage, Overlay, PanelIcon } = createComponents(controller, t, localeStore, desktopStore)

  ctx.effect(() => {
    const removeStyles = installStyles()
    const disposers = []
    let disposed = false
    let retryTimer = null
    const connectStartedAt = Date.now()
    const connectDesktop = async (attempt = 0) => {
      if (disposed || !desktop.supported) return
      const result = await desktop.probe()
      if (disposed) return
      if (result?.ok) {
        // Push saved appearance and roaming preferences to the desktop companion as soon as it answers.
        const snapshot = controller.getSnapshot()
        const applied = await desktop.send({ cmd: 'config', motion: snapshot.motion, size: snapshot.size })
        if (disposed || applied?.ok) return
      }
      // The companion may still be starting (or the config may have hit a busy window): try again shortly.
      if (Date.now() - connectStartedAt >= DESKTOP_CONNECT_WINDOW_MS) return
      const delay = DESKTOP_RETRY_DELAYS_MS[Math.min(attempt, DESKTOP_RETRY_DELAYS_MS.length - 1)]
      retryTimer = setTimeout(() => {
        retryTimer = null
        connectDesktop(attempt + 1).catch(() => {})
      }, delay)
    }
    controller.start()
    connectDesktop().catch(() => {})
    const localeUnsubscribe = ctx.locale.subscribe(() => {
      desktop.send({ cmd: 'state', locale: ctx.locale.getSnapshot().active })
    })
    disposers.push(localeUnsubscribe)
    try {
      // The sidebar row and the main panel share one id; selecting the row opens the page.
      disposers.push(ctx.slots.inject('main', () => ctx.slots.register(
        { name: 'main', key: 'capybara-pet' },
        MainPage,
      )))
      disposers.push(ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
        { name: 'sidebar.panellist', id: 'capybara-pet', order: 30, label: () => t('sidebar.label') },
        PanelIcon,
      )))
      // shell.overlay is frame-wide, outside every column's scroll container.
      disposers.push(ctx.slots.inject('shell.overlay', () => ctx.slots.register(
        { name: 'shell.overlay', id: 'capybara-pet.overlay', order: 60 },
        Overlay,
      )))
    } catch (error) {
      disposed = true
      if (retryTimer !== null) clearTimeout(retryTimer)
      for (const dispose of disposers.reverse()) {
        try { dispose() } catch {}
      }
      controller.dispose()
      removeStyles()
      throw error
    }
    return () => {
      disposed = true
      if (retryTimer !== null) clearTimeout(retryTimer)
      for (const dispose of disposers.reverse()) {
        try { dispose() } catch {}
      }
      controller.dispose()
      removeStyles()
    }
  }, 'capybara-pet: mount')
}
    return {
      inject: ['slots', 'locale'],
      apply,
      __test: {
        STORAGE_KEY, NS, DICTS, PetController, createDefaultState, sanitizeState, sanitizeMotion,
        MOVE_SPEED_OPTIONS, MOVE_INTERVAL_OPTIONS, MOVE_RANGE_OPTIONS, DEFAULT_MOTION,
        SIZE_OPTIONS, SIZE_SCALES, DEFAULT_SIZE, sanitizeSize,
        deriveStatus, deriveLevel, normalizeName, clampOverlayPosition, resolveOverlayPosition,
        CapyIcon, CapybaraArt, PetVisual, StageBackdrop, createComponents, STYLES,
      },
    };
  },
});
