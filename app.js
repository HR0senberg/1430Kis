// ============================================
// PROJECT 1430 - GAME APPLICATION
// Interactive narrative about G.V. Kisunko
// ============================================

// Sound Manager
const SoundManager = {
  enabled: true,
  volume: 0.5,
  currentTrack: null,
  
  // User can insert their music URLs here
  config: {
    menu: 'musik/menu.mp3', // URL for menu music
    quest: 'musik/quest.mp3', // URL for quest music
    defense: 'musik/defense.mp3'
  },
  
  play: function(trackName) {
    if (!this.enabled || !this.config[trackName]) return;
    
    if (this.currentTrack) {
      this.currentTrack.pause();
    }
    
    this.currentTrack = new Audio(this.config[trackName]);
    this.currentTrack.volume = this.volume;
    this.currentTrack.loop = true;
    this.currentTrack.play().catch(e => console.log('Audio play failed:', e));
  },
  
  stop: function() {
    if (this.currentTrack) {
      this.currentTrack.pause();
      this.currentTrack = null;
    }
  },
  
  setVolume: function(vol) {
    this.volume = vol / 100;
    if (this.currentTrack) {
      this.currentTrack.volume = this.volume;
    }
  }
};

// Typewriter Effect
function typeWriter(element, text, speed = 100, callback) {
  let i = 0;
  element.textContent = '';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  
  type();
}

// Initialize loading screen
window.addEventListener('DOMContentLoaded', () => {
  const title = document.getElementById('titleTypewriter');
  typeWriter(title, 'ПРОЕКТ 1430', 150);
  
  SoundManager.play('menu');
});

// Quest Data - 20 Scenes with Dialog Format
const questScenes = [
  {
    id: 1,
    title: 'СЦЕНА 1: ЗАПУСК АРХИВА',
    dialog: [
      { speaker: 'archive', text: 'Добро пожаловать в "Проект 1430". Ты — школьник, которому поручили узнать правду о человеке, который "попал в муху в космосе". Готов начать расследование?' },
      { speaker: 'student', text: 'Звучит круто! А кто этот человек?' },
      { speaker: 'archive', text: 'Григорий Васильевич Кисунько, советский учёный и генеральный конструктор противоракетной обороны.' }
    ],
    buttonText: 'Да, запускай архив.',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Г.В. Кисунько, портрет 1956 года',
    next: 2
  },
  {
    id: 2,
    title: 'СЦЕНА 2: РОЖДЕНИЕ И ПРОИСХОЖДЕНИЕ',
    dialog: [
      { speaker: 'archive', text: 'Запись первая. 20 июля 1918 года, село Бельманка, Запорожская область. В крестьянской семье рождается мальчик — Гриша.' },
      { speaker: 'archive', text: 'Семью раскулачивают. В 1938 году отца расстреливают как "врага народа".' },
      { speaker: 'student', text: 'Как он вообще мог учиться после такого?' },
      { speaker: 'archive', text: 'Учился. И как! Первый проявляет ум — дальше учёба.' }
    ],
    buttonText: 'Как он вообще смог?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Молодой Кисунько, Мариуполь 1932',
    next: 3
  },
  {
    id: 3,
    title: 'СЦЕНА 3: УЧЁБА В ЛУГАНСКОМ ПЕДИНСТИТУТЕ',
    dialog: [
      { speaker: 'archive', text: 'Луганский педагогический институт. Физико-математический факультет. Он окончил в 1938 году с отличием.' },
      { speaker: 'student', text: 'С таким бэкграундом семьи — это просто подвиг?' },
      { speaker: 'archive', text: 'Скорее — упорство. Физика, математика, отличие. А вокруг — подозрения и страх.' }
    ],
    buttonText: 'Далее в Ленинград?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Кисунько, Ленинград 1941, кандидат наук',
    next: 4
  },
  {
    id: 4,
    title: 'СЦЕНА 4: АСПИРАНТУРА И ЗАЩИТА',
    dialog: [
      { speaker: 'archive', text: 'Ленинград. ЛГПИ имени А.И. Герцена. Аспирантура по радиофизике.' },
      { speaker: 'archive', text: '17 июня 1941 года — защита кандидатской диссертации.' },
      { speaker: 'student', text: 'Защититься за пять дней до войны?!' },
      { speaker: 'archive', text: 'Да. Совпадение дат. Но его знания радиофизики вскоре очень пригодились.' }
    ],
    buttonText: 'И где он оказался?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Аспирант Кисунько, Ленинград 1941',
    next: 5
  },
  {
    id: 5,
    title: 'СЦЕНА 5: ДОБРОВОЛЕЦ ОПОЛЧЕНИЯ',
    dialog: [
      { speaker: 'archive', text: '4 июля 1941 года. Он не прячется в лаборатории.' },
      { speaker: 'archive', text: 'Записывается добровольцем в Ленинградскую Армию Народного ополчения.' },
      { speaker: 'student', text: 'Учёный и сразу на фронт?' },
      { speaker: 'archive', text: 'Тогда другого выхода и не было. Но его специальность была нужна.' }
    ],
    buttonText: 'Что дальше?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Рядовой ополчения, 1941',
    next: 6
  },
  {
    id: 6,
    title: 'СЦЕНА 6: ВОЕННОЕ УЧИЛИЩЕ ВНОС',
    dialog: [
      { speaker: 'archive', text: 'Военное училище ВНОС. Воздушного наблюдения, оповещения и связи.' },
      { speaker: 'archive', text: 'Февраль 1942 года. Там он учится ловить врагов радаром.' },
      { speaker: 'student', text: 'Радары в 1942? Это было?' },
      { speaker: 'archive', text: 'Да. Советские радиолокаторы, примитивные, но работали.' }
    ],
    buttonText: 'И стал офицером?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Курсант ВНОС, февраль 1942, Пушкин',
    next: 7
  },
  {
    id: 7,
    title: 'СЦЕНА 7: КОМАНДИР ВЗВОДА, 337-Й БАТАЛЬОН ПВО',
    dialog: [
      { speaker: 'archive', text: 'Февраль 1942. Лейтенант Кисунько командует взводом радиостанции.' },
      { speaker: 'archive', text: '337-й Отдельный радиобатальон ВНОС Особой Московской армии ПВО.' },
      { speaker: 'archive', text: 'Он отвечает за радары. Которые защищают Москву от авиации Люфтваффе.' },
      { speaker: 'student', text: 'Значит, его работа помогала защищать столицу?' },
      { speaker: 'archive', text: 'Каждый день. Каждую ночь налётов.' }
    ],
    buttonText: 'Он участвовал в боях?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Командир взвода, офицер 1944',
    next: 8
  },
  {
    id: 8,
    title: 'СЦЕНА 8: ПРЕПОДАВАТЕЛЬ ВОЕННОЙ АКАДЕМИИ',
    dialog: [
      { speaker: 'archive', text: 'Конец войны. Его переводят преподавателем в Военную академию связи им. Будённого.' },
      { speaker: 'archive', text: 'Декабрь 1944 года. Он учит офицеров теории радиолокации.' },
      { speaker: 'archive', text: 'Заместитель начальника кафедры. Его лекции — база для будущих радиотехников.' },
      { speaker: 'student', text: 'От фронта к кафедре?' },
      { speaker: 'archive', text: 'Его знания были нужнее в аудитории. Он готовил новое поколение.' }
    ],
    buttonText: 'Долго он там преподавал?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Заместитель начальника кафедры, 1950, Ленинград',
    next: 9
  },
  {
    id: 9,
    title: 'СЦЕНА 9: ПЕРЕХОД В КБ-1',
    dialog: [
      { speaker: 'archive', text: 'Октябрь 1950. КБ-1. Секретное конструкторское бюро под Москвой.' },
      { speaker: 'archive', text: 'Начальник сектора. Затем начальник отдела разработки радиотехнических систем.' },
      { speaker: 'student', text: 'То есть он переходит в оружейников?' },
      { speaker: 'archive', text: 'Не в оружейников. В создателей защиты. Ракеты против ракет.' }
    ],
    buttonText: 'Какие ракеты он создавал?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Главный конструктор КБ-1, 1956',
    next: 10
  },
  {
    id: 10,
    title: 'СЦЕНА 10: СИСТЕМЫ С-25 И С-75',
    dialog: [
      { speaker: 'archive', text: 'С-25 "Беркут" — первая советская зенитно-ракетная система.' },
      { speaker: 'archive', text: 'Вокруг Москвы создаётся кольцо их позиций. Защита столицы от американских бомбардировщиков.' },
      { speaker: 'archive', text: 'С-75 — ещё более совершенная система. Развёртывается по всему СССР.' },
      { speaker: 'student', text: 'Советский щит над столицей?' },
      { speaker: 'archive', text: 'Именно. Первый настоящий щит.' }
    ],
    buttonText: 'И его вклад?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/f3983fb7ab597e6a628325992eca7fcbf0df41d5.jpg',
    photoCaption: 'Фото: РЛС системы С-25/С-75',
    next: 11
  },
  {
    id: 11,
    title: 'СЦЕНА 11: ГЕРОЙ СОЦИАЛИСТИЧЕСКОГО ТРУДА',
    dialog: [
      { speaker: 'archive', text: '1956 год. За работу на системах С-25 и С-75.' },
      { speaker: 'archive', text: 'Ему присуждают звание Героя Социалистического Труда.' },
      { speaker: 'archive', text: 'Это высшая трудовая награда. По сути — советский Нобель.' },
      { speaker: 'student', text: 'Это уже вершина карьеры?' },
      { speaker: 'archive', text: 'Для многих — да. Но для него — только начало.' }
    ],
    buttonText: 'Что-то ещё более сложное?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Герой Социалистического Труда, 1956',
    next: 12
  },
  {
    id: 12,
    title: 'СЦЕНА 12: СИСТЕМА "А" - НОВОЕ ЗАДАНИЕ',
    dialog: [
      { speaker: 'archive', text: '3 февраля 1956 года. Постановление ЦК КПСС и Совета Министров.' },
      { speaker: 'archive', text: 'Создание экспериментальной противоракетной системы "А".' },
      { speaker: 'archive', text: 'Главный конструктор — Григорий Васильевич Кисунько.' },
      { speaker: 'student', text: 'Противоракетная? Ракета против ракеты?' },
      { speaker: 'archive', text: 'Да. Впервые в мире. Никто никогда этого не делал.' }
    ],
    buttonText: 'Где они начали испытания?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Генеральный конструктор системы "А", 1956',
    next: 13
  },
  {
    id: 13,
    title: 'СЦЕНА 13: ПОЛИГОН САРЫ-ШАГАН, ОЗЕРО БАЛХАШ',
    dialog: [
      { speaker: 'archive', text: 'Полигон Сары-Шаган. Озеро Балхаш. Казахская пустыня Бетпак-Дала.' },
      { speaker: 'archive', text: 'Туда Кисунько ездит со своей командой на многие месяцы.' },
      { speaker: 'archive', text: 'Они живут в условиях крайней секретности и жарой пустыни.' },
      { speaker: 'student', text: 'В пустыню? Почему именно туда?' },
      { speaker: 'archive', text: 'Безопасность. Секретность. Дальность для стельб. И пространство для экспериментов.' }
    ],
    buttonText: 'Что они там строили?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/f3983fb7ab597e6a628325992eca7fcbf0df41d5.jpg',
    photoCaption: 'Фото: Озеро Балхаш, полигон Сары-Шаган',
    next: 14
  },
  {
    id: 14,
    title: 'СЦЕНА 14: РЛС "ДУНАЙ-2" И ВЫЧИСЛИТЕЛЬНАЯ ТЕХНИКА',
    dialog: [
      { speaker: 'archive', text: 'РЛС "Дунай-2" — сверхмощная радиолокационная станция.' },
      { speaker: 'archive', text: 'Дальность действия — более 1000 км. Дальность, невиданная для тех времён.' },
      { speaker: 'archive', text: 'И цифровая ЭВМ с производительностью 40 тысяч операций в секунду.' },
      { speaker: 'student', text: 'Это компьютер того времени?' },
      { speaker: 'archive', text: 'Совершенно верно. И на её экранах светили координаты врага — баллистическая ракета.' }
    ],
    buttonText: 'И они это создали с нуля?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/f3983fb7ab597e6a628325992eca7fcbf0df41d5.jpg',
    photoCaption: 'Фото: РЛС "Дунай-2", антенны',
    next: 15
  },
  {
    id: 15,
    title: 'СЦЕНА 15: 4 МАРТА 1961 - ПЕРВЫЙ В МИРЕ ПЕРЕХВАТ',
    dialog: [
      { speaker: 'archive', text: '4 МАРТА 1961 ГОДА. День, который изменил историю.' },
      { speaker: 'archive', text: 'Система "А" впервые в мире обнаружила, сопроводила и УНИЧТОЖИЛА боевую часть баллистической ракеты.' },
      { speaker: 'archive', text: 'РАКЕТА ПРОТИВ РАКЕТЫ. И ЭТО СРАБОТАЛО.' },
      { speaker: 'student', text: 'Ураа! А весь мир узнал?' },
      { speaker: 'archive', text: 'Не сразу. Это была государственная тайна. Но в Кремле знали. И в Пентагоне тоже узнали.' }
    ],
    buttonText: 'И что сказал Хрущёв?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/f3983fb7ab597e6a628325992eca7fcbf0df41d5.jpg',
    photoCaption: 'Фото: Площадка запуска, момент старта ракеты, 1961',
    next: 16
  },
  {
    id: 16,
    title: 'СЦЕНА 16: ФРАЗА ХРУЩЁВА',
    dialog: [
      { speaker: 'archive', text: 'Хрущёв заявил на весь мир:' },
      { speaker: 'archive', text: '"У нас есть умельцы, которые могут попасть в муху в космосе".' },
      { speaker: 'archive', text: 'Он говорил про Кисунько и его команду.' },
      { speaker: 'student', text: 'Вот откуда эта легендарная фраза!' },
      { speaker: 'archive', text: 'Да. Это не просто слова. За ними стоял конкретный результат. Первый в мире перехват.' }
    ],
    buttonText: 'Это стало концом его работы?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Кисунько со стартовой командой, 1961',
    next: 17
  },
  {
    id: 17,
    title: 'СЦЕНА 17: СИСТЕМА А-35',
    dialog: [
      { speaker: 'archive', text: 'Но нет. Система "А" — это эксперимент.' },
      { speaker: 'archive', text: 'Нужна боевая система для реальной защиты Москвы.' },
      { speaker: 'archive', text: '8 апреля 1958 года. Постановление о начале работ. Генеральный конструктор А-35 — снова Кисунько.' },
      { speaker: 'student', text: 'Ему снова поручают щит столицы?' },
      { speaker: 'archive', text: 'Да. Потому что у него это получается лучше всех.' }
    ],
    buttonText: 'Где стояла А-35?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/4808477c7fe30f1b116538702a1b42bf232811aa.jpg',
    photoCaption: 'Фото: Система А-35, конструктор',
    next: 18
  },
  {
    id: 18,
    title: 'СЦЕНА 18: РЛС "ДУНАЙ-3" И "ДУНАЙ-3У" ВОКРУГ МОСКВЫ',
    dialog: [
      { speaker: 'archive', text: 'РЛС "Дунай-3" у Кубинки. "Дунай-3У" у Чехова.' },
      { speaker: 'archive', text: 'Два кольца позиций вокруг столицы. Радиус 65 км и 90 км.' },
      { speaker: 'archive', text: 'Это был невидимый купол над Москвой. Защита от американских МБР "Титан-2" и "Минитмен".' },
      { speaker: 'student', text: 'И это защищало от ядерных ракет?' },
      { speaker: 'archive', text: 'Да. Кисунько создал щит, на котором теоретически покоилась безопасность миллионов людей.' }
    ],
    buttonText: 'Когда её приняли?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/4808477c7fe30f1b116538702a1b42bf232811aa.jpg',
    photoCaption: 'Фото: РЛС "Дунай-3У" с антеннами',
    next: 19
  },
  {
    id: 19,
    title: 'СЦЕНА 19: ЛЕНИНСКАЯ ПРЕМИЯ И ГЕНЕРАЛ-ЛЕЙТЕНАНТ',
    dialog: [
      { speaker: 'archive', text: '1966 год — Ленинская премия за систему "А" и исследования.' },
      { speaker: 'archive', text: '1967 год — звание генерал-лейтенанта-инженера.' },
      { speaker: 'archive', text: 'Он совмещал учёного и генерала одновременно.' },
      { speaker: 'archive', text: '1972-1974 годы — система А-35 принята в эксплуатацию двумя очередями.' },
      { speaker: 'student', text: 'Это уже вершина вершин?' },
      { speaker: 'archive', text: 'Для обычного человека — да. Но Кисунько продолжал работать.' }
    ],
    buttonText: 'Что он делал дальше?',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Генерал-лейтенант Кисунько, 1967',
    next: 20
  },
  {
    id: 20,
    title: 'СЦЕНА 20: ПОЗДНЕЕ И НАСЛЕДИЕ',
    dialog: [
      { speaker: 'archive', text: 'Он продолжал заниматься противоракетной обороной, разработками по модернизации А-35М.' },
      { speaker: 'archive', text: 'В ЦНПО "Вымпел" и 45-м ЦНИИ МО. Затем — научный консультант.' },
      { speaker: 'archive', text: 'Написал мемуары "Секретная зона", где рассказал о создании советской ПРО.' },
      { speaker: 'archive', text: '27 декабря 1998 года Кисунько не стало.' },
      { speaker: 'archive', text: 'Но память остаётся. Школа № 1430 в Москве носит его имя. Есть марки, статьи, музейные экспонаты.' },
      { speaker: 'student', text: 'Его жизнь изменила историю?' },
      { speaker: 'archive', text: 'Его жизнь показала, что один человек может изменить ход истории через упорство, ум и верность долгу. Проект 1430 завершён. Ты узнал о нём. Теперь ты можешь рассказать другим.' }
    ],
    buttonText: 'ВЕРНУТЬСЯ В МЕНЮ',
    photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
    photoCaption: 'Фото: Г.В. Кисунько, поздние годы, 1990-е',
    next: 'final'
  }
];

const finalScreen = {
  title: 'ПРОЕКТ ЗАВЕРШЁН',
  content: `История Григория Васильевича Кисунько - от молодого радиофизика до генерального конструктора советской противоракетной обороны - полностью рассказана.<br><br>Его научные достижения, смелые решения и верность делу оставили неизгладимый след в истории отечественной техники и науки.<br><br>Система "А" - первый в мире перехват баллистической ракеты - остаётся величайшим научным триумфом. Система А-35 защищала миллионы людей в течение десятилетий.<br><br><strong style="color: var(--color-primary);">Спасибо за прохождение Проекта 1430!</strong>`,
  photo: 'https://pplx-res.cloudinary.com/image/upload/v1764093270/search_images/8afc62d5c434828d496a31ec84d669c87969e5be.jpg',
  photoCaption: 'Портрет Григория Васильевича Кисунько с наградами. Архив героев советской науки'
};

// Tower Defense Data
const towerTypes = [
  {
    name: 'РЛС "Дунай"',
    range: 250,
    damage: 15,
    firerate: 1.0,
    cost: 500,
    color: '#32B8C6',
    description: 'Дальний радар. Дальность >1000км реальной системы.',
    history: 'РЛС "Дунай-2" - сверхмощная станция с цифровой ЭВМ 40 тыс. операций/сек'
  },
  {
    name: 'Радар наведения',
    range: 150,
    damage: 25,
    firerate: 2.0,
    cost: 300,
    color: '#FFC185',
    description: 'Средний радиус, высокая скорострельность',
    history: 'Обеспечивал точное сопровождение целей для ПУ'
  },
  {
    name: 'ПУ ПРО',
    range: 100,
    damage: 50,
    firerate: 0.5,
    cost: 400,
    color: '#DB4545',
    description: 'Пусковая установка. Мощный урон, малый радиус',
    history: 'Противоракета В-1000 (П.Д. Грушин)'
  }
];

const historicalFacts = [
  {
    title: 'ФАКТ: ПЕРВЫЙ ПЕРЕХВАТ',
    content: '4 марта 1961 года система "А" впервые в мире уничтожила баллистическую ракету на дальности свыше 1000 км. Это был триумф советской науки.'
  },
  {
    title: 'ФАКТ: ПОЛИГОН САРЫ-ШАГАН',
    content: 'Расположен на озере Балхаш в пустыне Бетпак-Дала (Казахстан). Площадь полигона - тысячи квадратных километров. Секретный объект до 1990-х годов.'
  },
  {
    title: 'ФАКТ: СИСТЕМА А-35',
    content: 'Боевая система ПРО Москвы. Два кольца развёртывания радиусом 65 и 90 км. Принята на вооружение в 1972-1974 годах. Модернизирована в А-135.'
  },
  {
    title: 'ФАКТ: ЛЕНИНСКАЯ ПРЕМИЯ',
    content: '1966 год - Г.В. Кисунько присуждена Ленинская премия за создание системы "А" и фундаментальные исследования в области противоракетной обороны.'
  }
];

// Game State
let gameState = {
  mode: null,
  currentChapter: 0,
  health: 100,
  resources: 1000,
  wave: 1,
  towers: [],
  enemies: [],
  selectedTower: null,
  gameLoop: null,
  enemiesRemaining: 0
};

// UI Functions
function startQuest() {
  document.getElementById('loadingScreen').classList.add('hidden');
  document.getElementById('app').classList.add('active');
  document.getElementById('questMode').classList.remove('hidden');
  gameState.mode = 'quest';
  gameState.currentChapter = 0;
  
  SoundManager.stop();
  SoundManager.play('quest');
  
  showChapter(0);
}

function startDefense() {
  document.getElementById('loadingScreen').classList.add('hidden');
  document.getElementById('app').classList.add('active');
  document.getElementById('defenseMode').classList.remove('hidden');
  gameState.mode = 'defense';
  
  SoundManager.stop();
  SoundManager.play('defense');
  
  initDefenseGame();
}

function returnToMenu() {
  document.getElementById('app').classList.remove('active');
  document.getElementById('questMode').classList.add('hidden');
  document.getElementById('defenseMode').classList.add('hidden');
  document.getElementById('loadingScreen').classList.remove('hidden');
  
  if (gameState.gameLoop) {
    cancelAnimationFrame(gameState.gameLoop);
  }
  
  gameState = {
    mode: null,
    currentChapter: 0,
    health: 100,
    resources: 1000,
    wave: 1,
    towers: [],
    enemies: [],
    selectedTower: null,
    gameLoop: null,
    enemiesRemaining: 0
  };
  
  SoundManager.stop();
  SoundManager.play('menu');
}

function showChapter(index) {
  if (index === 0) {
    gameState.currentChapter = 0;
  }
  
  const scene = questScenes[gameState.currentChapter];
  const container = document.getElementById('questContainer');
  
  // Build dialog HTML
  let dialogHTML = '';
  scene.dialog.forEach(line => {
    const speakerName = line.speaker === 'archive' ? 'АРХИВ' : 'ШКОЛЬНИК';
    const speakerClass = line.speaker === 'archive' ? 'speaker-archive' : 'speaker-student';
    dialogHTML += `
      <div class="dialog-line">
        <div class="speaker ${speakerClass}">${speakerName}:</div>
        <div class="dialog-text">${line.text}</div>
      </div>
    `;
  });
  
  container.innerHTML = `
    <div class="chapter">
      <h1 class="chapter-title">${scene.title}</h1>
      <img src="${scene.photo}" alt="${scene.title}" class="chapter-photo" />
      <p class="photo-caption">${scene.photoCaption}</p>
      <div class="chapter-content">${dialogHTML}</div>
      <div class="choice-buttons">
        <button class="choice-btn" onclick="nextChapter()">${scene.buttonText}</button>
      </div>
    </div>
  `;
  
  container.scrollTop = 0;
}

function showFinalScreen() {
  const container = document.getElementById('questContainer');
  
  container.innerHTML = `
    <div class="final-screen">
      <h1 class="final-title">${finalScreen.title}</h1>
      <img src="${finalScreen.photo}" alt="Final" class="chapter-photo" />
      <p class="photo-caption">${finalScreen.photoCaption}</p>
      <div class="final-content">${finalScreen.content}</div>
      <button class="return-menu-btn" onclick="returnToMenu()">ВЕРНУТЬСЯ В МЕНЮ</button>
    </div>
  `;
  
  container.scrollTop = 0;
}

function nextChapter() {
  const currentScene = questScenes[gameState.currentChapter];
  
  if (currentScene.next === 'final') {
    showFinalScreen();
  } else {
    gameState.currentChapter++;
    showChapter();
  }
}

// Tower Defense Game
function initDefenseGame() {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  
  // Create tower selection panel
  const panel = document.getElementById('towerPanel');
  panel.innerHTML = '';
  
  towerTypes.forEach((tower, index) => {
    const card = document.createElement('div');
    card.className = 'tower-card';
    card.innerHTML = `
      <div class="tower-name">${tower.name}</div>
      <div class="tower-stats">
        Дальность: ${tower.range}<br>
        Урон: ${tower.damage}<br>
        Скорость: ${tower.firerate.toFixed(1)}
      </div>
      <div class="tower-cost">Цена: ${tower.cost}</div>
    `;
    card.onclick = () => selectTower(index);
    panel.appendChild(card);
  });
  
  // Canvas click handler
  canvas.addEventListener('click', (e) => {
    if (gameState.selectedTower === null) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    placeTower(x, y);
  });
  
  // Start first wave
  startWave();
  gameLoop(ctx, canvas);
}

function selectTower(index) {
  gameState.selectedTower = index;
  
  document.querySelectorAll('.tower-card').forEach((card, i) => {
    if (i === index) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
  });
}

function placeTower(x, y) {
  const towerType = towerTypes[gameState.selectedTower];
  
  if (gameState.resources < towerType.cost) {
    alert('Недостаточно ресурсов!');
    return;
  }
  
  // Check if too close to other towers
  const tooClose = gameState.towers.some(t => {
    const dist = Math.sqrt((t.x - x) ** 2 + (t.y - y) ** 2);
    return dist < 50;
  });
  
  if (tooClose) {
    alert('Слишком близко к другой башне!');
    return;
  }
  
  gameState.towers.push({
    x: x,
    y: y,
    type: gameState.selectedTower,
    lastFire: 0
  });
  
  gameState.resources -= towerType.cost;
  document.getElementById('resources').textContent = gameState.resources;
  
  gameState.selectedTower = null;
  document.querySelectorAll('.tower-card').forEach(card => {
    card.classList.remove('selected');
  });
}

function startWave() {
  const numEnemies = 5 + gameState.wave * 2;
  gameState.enemiesRemaining = numEnemies;
  
  for (let i = 0; i < numEnemies; i++) {
    setTimeout(() => {
      gameState.enemies.push({
        x: 0,
        y: 50 + Math.random() * 500,
        speed: 1 + gameState.wave * 0.2,
        health: 50 + gameState.wave * 10,
        maxHealth: 50 + gameState.wave * 10
      });
    }, i * 1000);
  }
}

function nextWave() {
  document.getElementById('historicalFact').classList.add('hidden');
  gameState.wave++;
  document.getElementById('wave').textContent = gameState.wave;
  startWave();
}

function gameLoop(ctx, canvas) {
  // Clear canvas
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw grid
  ctx.strokeStyle = 'rgba(50, 184, 198, 0.1)';
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
  
  // Draw towers
  gameState.towers.forEach(tower => {
    const towerType = towerTypes[tower.type];
    
    // Draw range circle
    ctx.strokeStyle = towerType.color + '33';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(tower.x, tower.y, towerType.range, 0, Math.PI * 2);
    ctx.stroke();
    
    // Draw tower
    ctx.fillStyle = towerType.color;
    ctx.beginPath();
    ctx.arc(tower.x, tower.y, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw tower symbol
    ctx.fillStyle = '#000';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tower.type === 0 ? 'Р' : tower.type === 1 ? 'Н' : 'П', tower.x, tower.y);
  });
  
  // Update and draw enemies
  gameState.enemies = gameState.enemies.filter(enemy => {
    enemy.x += enemy.speed;
    
    // Check if reached end
    if (enemy.x > canvas.width) {
      gameState.health -= 10;
      document.getElementById('health').textContent = gameState.health;
      gameState.enemiesRemaining--;
      
      if (gameState.health <= 0) {
        alert('Полигон захвачен! Игра окончена.');
        returnToMenu();
      }
      
      return false;
    }
    
    // Check if destroyed
    if (enemy.health <= 0) {
      gameState.resources += 50;
      document.getElementById('resources').textContent = gameState.resources;
      gameState.enemiesRemaining--;
      return false;
    }
    
    // Draw enemy
    ctx.fillStyle = '#DB4545';
    ctx.beginPath();
    ctx.moveTo(enemy.x, enemy.y - 10);
    ctx.lineTo(enemy.x + 20, enemy.y);
    ctx.lineTo(enemy.x, enemy.y + 10);
    ctx.closePath();
    ctx.fill();
    
    // Draw health bar
    const healthPercent = enemy.health / enemy.maxHealth;
    ctx.fillStyle = '#444';
    ctx.fillRect(enemy.x - 10, enemy.y - 20, 30, 4);
    ctx.fillStyle = '#32B8C6';
    ctx.fillRect(enemy.x - 10, enemy.y - 20, 30 * healthPercent, 4);
    
    return true;
  });
  
  // Tower shooting
  const currentTime = Date.now();
  gameState.towers.forEach(tower => {
    const towerType = towerTypes[tower.type];
    const fireDelay = 1000 / towerType.firerate;
    
    if (currentTime - tower.lastFire < fireDelay) return;
    
    // Find closest enemy in range
    let closestEnemy = null;
    let closestDist = Infinity;
    
    gameState.enemies.forEach(enemy => {
      const dist = Math.sqrt((enemy.x - tower.x) ** 2 + (enemy.y - tower.y) ** 2);
      if (dist <= towerType.range && dist < closestDist) {
        closestEnemy = enemy;
        closestDist = dist;
      }
    });
    
    if (closestEnemy) {
      // Draw shot
      ctx.strokeStyle = towerType.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tower.x, tower.y);
      ctx.lineTo(closestEnemy.x, closestEnemy.y);
      ctx.stroke();
      
      closestEnemy.health -= towerType.damage;
      tower.lastFire = currentTime;
    }
  });
  
  // Check wave completion
  if (gameState.enemiesRemaining === 0 && gameState.enemies.length === 0) {
    const factIndex = (gameState.wave - 1) % historicalFacts.length;
    const fact = historicalFacts[factIndex];
    
    document.getElementById('factTitle').textContent = fact.title;
    document.getElementById('factContent').textContent = fact.content;
    document.getElementById('historicalFact').classList.remove('hidden');
  }
  
  gameState.gameLoop = requestAnimationFrame(() => gameLoop(ctx, canvas));
}

// Sound Controls
function toggleSound() {
  SoundManager.enabled = !SoundManager.enabled;
  const btn = document.getElementById('soundBtn');
  
  if (SoundManager.enabled) {
    btn.textContent = '🔊 Звук: ВКЛ';
    if (gameState.mode) {
      SoundManager.play(gameState.mode === 'quest' ? 'quest' : 'defense');
    } else {
      SoundManager.play('menu');
    }
  } else {
    btn.textContent = '🔇 Звук: ВЫКЛ';
    SoundManager.stop();
  }
}

function changeVolume(value) {
  SoundManager.setVolume(value);
}

// Prevent context menu on canvas
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  if (canvas) {
    canvas.addEventListener('contextmenu', e => e.preventDefault());
  }
});