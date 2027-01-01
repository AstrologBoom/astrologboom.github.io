// Тексты сайта на трёх языках. Новости — в массиве NEWS ниже (новые сверху).
window.I18N = {
  uk: {
    title: "AstrologBoom — астрологія простими словами",
    desc: "AstrologBoom: астрологія простими словами — натальна карта, транзити, прогнози та новини.",
    navAbout: "Астрологія", navChart: "Натальна карта", navMethods: "Методи", navNews: "Новини",
    heroKicker: "Астрологія простими словами",
    heroTitle: "Карта неба — як мова, яку можна навчитися читати",
    heroText: "Тут — спокійні та зрозумілі матеріали про астрологію: що таке натальна карта, як працюють прогнозні методи і чому небо цікаво спостерігати.",
    heroBtn: "Замовити роботу",
    aboutTitle: "Що таке астрологія",
    aboutText: "Астрологія — давня традиція, що зіставляє положення планет на небі з подіями та характером людини. Це не наука в сучасному розумінні, а система символів і спостережень, якою люди користуються тисячі років. Її можна сприймати як мову для розмови про час, вибір і власні риси.",
    aboutCards: [
      ["Планети", "Символізують різні сили та потреби: Сонце — суть і життєву силу, Місяць — емоції, Меркурій — мислення, Венера — цінності та стосунки, Марс — дію."],
      ["Знаки зодіаку", "Дванадцять знаків описують стиль, у якому планета проявляє себе: спокійно чи різко, повільно чи швидко, відкрито чи стримано."],
      ["Будинки", "Дванадцять сфер життя: ресурси, дім, стосунки, робота, подорожі. Будинок показує, де саме проявляється енергія планети."]
    ],
    chartTitle: "Натальна карта",
    chartText: "Натальна карта — це знімок неба на момент і в місці народження. З неї видно положення планет у знаках і будинках та кути між ними — аспекти.",
    chartSteps: [
      ["Дата, час і місце", "Для карти потрібні точні дані народження. Особливо важливий час: від нього залежать асцендент і межі будинків."],
      ["Асцендент", "Градус знака, що сходив на сході в момент народження. Це «обличчя» карти — манера входити у світ."],
      ["Аспекти", "Кути між планетами показують, як сили всередині карти співпрацюють або суперечать одна одній."]
    ],
    methodsTitle: "Прогнозні методи",
    methodsText: "Карта народження — це основа. Щоб подивитися на певний період, астрологи використовують кілька методів:",
    methods: [
      ["Транзити", "Поточні положення планет відносно натальної карти."],
      ["Дирекції", "Символічне просування карти вперед у часі за певним правилом."],
      ["Прогресії", "Поступовий розвиток карти за принципом «день за рік»."],
      ["Соляр", "Карта на момент щорічного повернення Сонця в градус народження."],
      ["Ректифікація", "Уточнення часу народження за подіями життя."]
    ],
    navOrder: "Замовити",
    orderTitle: "Замовити роботу",
    orderText: "Індивідуальні астрологічні роботи: натальна карта, прогноз на період, уточнення часу народження. Оберіть напрями, які вас цікавлять, — вартість залежить від їх кількості.",
    orderTypes: ["Робота й професія", "Фінанси", "Родина", "Стосунки", "Здоров'я", "Навчання й розвиток", "Переїзд і подорожі", "Характер і потенціал", "Загальний прогноз"],
    priceLabel: "Вартість",
    priceText: "1–2 напрями — 100 євро, кожен наступний напрям +20 євро. Остаточний обсяг і вартість підтверджуємо після заявки.",
    hoursLabel: "Години роботи",
    hoursText: "пн–пт, 10:00–18:00 за київським часом. Повідомлення поза цим часом отримують відповідь у робочий день.",
    orderBtn: "Замовити в Telegram",
    orderNote: "або заповніть форму нижче",
    osm: "Дані карт для перевірки місць: © учасники OpenStreetMap.",
    privTitle: "Конфіденційність",
    privLink: "Конфіденційність",
    privItems: [["Які дані ми збираємо", "Ім'я, дату, час і місце народження, контакт у Telegram, а також події життя, якщо ви їх надаєте для роботи."], ["Навіщо", "Лише для виконання вашого замовлення. Ми не використовуємо дані для реклами."], ["Де зберігаємо", "Заявка з форми чи бота спочатку тимчасово потрапляє на сервіс приймання (Cloudflare), де лежить, доки виконавець її не забере; після цього її видаляють із сервісу, а в будь-якому разі — автоматично через 30 днів. Далі дані зберігаються локально, на комп'ютері виконавця. Для бота дані також проходять через Telegram, який обробляє їх за своїми правилами; оплату обробляє Monobank за правилами банку. Рекламним чи іншим третім особам дані не передаються."], ["Перевірка місця народження", "Під час введення місця його назва (без імені й дати) надсилається через наш сервер до сервісу карт OpenStreetMap, щоб показати підказки. Для захисту від спаму ми коротко використовуємо технічний відбиток вашої IP-адреси, самої адреси не зберігаємо."], ["Ваші права", "Ви можете попросити видалити свої дані через бота. Надсилаючи дані, ви погоджуєтеся на їх обробку для виконання замовлення."], ["Характер інформації та відповідальність", "Звіти й матеріали мають ознайомлювальний характер. Астрологія — це мова символів і традиція спостережень, а не точна наука, тому вона не гарантує результату й не замінює консультацій лікаря, юриста чи фінансового радника. Як скористатися отриманою інформацією, кожен вирішує сам: вибір і всю відповідальність за рішення та їхні наслідки несе клієнт."]],
    privNote: "Чернетка тексту; перед запуском прийому замовлень буде перевірена.",
    archiveBtn: "Архів новин", archiveTitle: "Архів новин", backBtn: "Назад",
    newsTitle: "Новини",
    newsEmpty: "Записів поки немає.",
    newsTest: "тестовий запис",
    socialTitle: "Ми в мережі",
    social: ["Telegram-канал", "Facebook-сторінка"],
    soon: "незабаром",
    disclaimer: "Матеріали мають інформаційний та пізнавальний характер і не замінюють консультації лікаря, юриста чи фінансового радника.",
    langLabel: "Мова"
  },
  ru: {
    title: "AstrologBoom — астрология простыми словами",
    desc: "AstrologBoom: астрология простыми словами — натальная карта, транзиты, прогнозы и новости.",
    navAbout: "Астрология", navChart: "Натальная карта", navMethods: "Методы", navNews: "Новости",
    heroKicker: "Астрология простыми словами",
    heroTitle: "Карта неба — как язык, который можно научиться читать",
    heroText: "Здесь — спокойные и понятные материалы об астрологии: что такое натальная карта, как работают прогнозные методы и чем интересно наблюдать за небом.",
    heroBtn: "Заказать работу",
    aboutTitle: "Что такое астрология",
    aboutText: "Астрология — древняя традиция, которая сопоставляет положения планет на небе с событиями и характером человека. Это не наука в современном понимании, а система символов и наблюдений, которой люди пользуются тысячи лет. Её можно воспринимать как язык для разговора о времени, выборе и собственных чертах.",
    aboutCards: [
      ["Планеты", "Символизируют разные силы и потребности: Солнце — суть и жизненную силу, Луна — эмоции, Меркурий — мышление, Венера — ценности и отношения, Марс — действие."],
      ["Знаки зодиака", "Двенадцать знаков описывают стиль, в котором планета проявляет себя: спокойно или резко, медленно или быстро, открыто или сдержанно."],
      ["Дома", "Двенадцать сфер жизни: ресурсы, дом, отношения, работа, путешествия. Дом показывает, где именно проявляется энергия планеты."]
    ],
    chartTitle: "Натальная карта",
    chartText: "Натальная карта — это снимок неба на момент и в месте рождения. По ней видны положения планет в знаках и домах и углы между ними — аспекты.",
    chartSteps: [
      ["Дата, время и место", "Для карты нужны точные данные рождения. Особенно важно время: от него зависят асцендент и границы домов."],
      ["Асцендент", "Градус знака, восходившего на востоке в момент рождения. Это «лицо» карты — манера входить в мир."],
      ["Аспекты", "Углы между планетами показывают, как силы внутри карты сотрудничают или спорят друг с другом."]
    ],
    methodsTitle: "Прогнозные методы",
    methodsText: "Карта рождения — это основа. Чтобы посмотреть на определённый период, астрологи используют несколько методов:",
    methods: [
      ["Транзиты", "Текущие положения планет относительно натальной карты."],
      ["Дирекции", "Символическое продвижение карты вперёд во времени по определённому правилу."],
      ["Прогрессии", "Постепенное развитие карты по принципу «день за год»."],
      ["Соляр", "Карта на момент ежегодного возвращения Солнца в градус рождения."],
      ["Ректификация", "Уточнение времени рождения по событиям жизни."]
    ],
    navOrder: "Заказать",
    orderTitle: "Заказать работу",
    orderText: "Индивидуальные астрологические работы: натальная карта, прогноз на период, уточнение времени рождения. Выберите интересующие направления — стоимость зависит от их количества.",
    orderTypes: ["Работа и профессия", "Финансы", "Семья", "Отношения", "Здоровье", "Обучение и развитие", "Переезд и поездки", "Характер и потенциал", "Общий прогноз"],
    priceLabel: "Стоимость",
    priceText: "1–2 направления — 100 евро, каждое следующее направление +20 евро. Окончательный объём и стоимость подтверждаем после заявки.",
    hoursLabel: "Часы работы",
    hoursText: "пн–пт, 10:00–18:00 по киевскому времени. На сообщения вне этого времени отвечаем в рабочий день.",
    orderBtn: "Заказать в Telegram",
    orderNote: "или заполните форму ниже",
    osm: "Данные карт для проверки мест: © участники OpenStreetMap.",
    privTitle: "Конфиденциальность",
    privLink: "Конфиденциальность",
    privItems: [["Какие данные мы собираем", "Имя, дату, время и место рождения, контакт в Telegram, а также события жизни, если вы передаёте их для работы."], ["Зачем", "Только для выполнения вашего заказа. Мы не используем данные для рекламы."], ["Где храним", "Заявка из формы или бота сначала временно попадает на сервис приёма (Cloudflare) и лежит там, пока исполнитель её не заберёт; после этого её удаляют из сервиса, а в любом случае — автоматически через 30 дней. Дальше данные хранятся локально, на компьютере исполнителя. Для бота данные также проходят через Telegram, который обрабатывает их по своим правилам; оплату обрабатывает Monobank по правилам банка. Рекламным и иным третьим лицам данные не передаются."], ["Проверка места рождения", "При вводе места его название (без имени и даты) отправляется через наш сервер в сервис карт OpenStreetMap, чтобы показать подсказки. Для защиты от спама мы кратко используем технический отпечаток вашего IP-адреса, сам адрес не сохраняем."], ["Ваши права", "Вы можете попросить удалить ваши данные через бота. Отправляя данные, вы соглашаетесь на их обработку для выполнения заказа."], ["Характер информации и ответственность", "Отчёты и материалы носят ознакомительный характер. Астрология — это язык символов и традиция наблюдений, а не точная наука, поэтому она не гарантирует результата и не заменяет консультацию врача, юриста или финансового советника. Как воспользоваться полученной информацией, каждый решает сам: выбор и всю ответственность за решения и их последствия несёт клиент."]],
    privNote: "Черновик текста; перед запуском приёма заказов будет проверен.",
    archiveBtn: "Архив новостей", archiveTitle: "Архив новостей", backBtn: "Назад",
    newsTitle: "Новости",
    newsEmpty: "Записей пока нет.",
    newsTest: "тестовая запись",
    socialTitle: "Мы в сети",
    social: ["Telegram-канал", "Facebook-страница"],
    soon: "скоро",
    disclaimer: "Материалы носят информационный и познавательный характер и не заменяют консультацию врача, юриста или финансового советника.",
    langLabel: "Язык"
  },
  en: {
    title: "AstrologBoom — astrology in plain words",
    desc: "AstrologBoom: astrology in plain words — natal chart, transits, forecasts and news.",
    navAbout: "Astrology", navChart: "Natal chart", navMethods: "Methods", navNews: "News",
    heroKicker: "Astrology in plain words",
    heroTitle: "The sky map is a language you can learn to read",
    heroText: "Calm, clear material about astrology: what a natal chart is, how forecasting methods work, and why the sky is worth watching.",
    heroBtn: "Order a report",
    aboutTitle: "What is astrology",
    aboutText: "Astrology is an ancient tradition that links the positions of the planets with events and with a person's character. It is not science in the modern sense, but a system of symbols and observations that people have used for thousands of years. You can think of it as a language for talking about time, choices and your own traits.",
    aboutCards: [
      ["Planets", "They stand for different forces and needs: the Sun for essence and vitality, the Moon for emotions, Mercury for thinking, Venus for values and relationships, Mars for action."],
      ["Zodiac signs", "The twelve signs describe the style in which a planet acts: calmly or sharply, slowly or fast, openly or with restraint."],
      ["Houses", "Twelve areas of life: resources, home, relationships, work, travel. A house shows where a planet's energy is felt."]
    ],
    chartTitle: "The natal chart",
    chartText: "A natal chart is a snapshot of the sky at the time and place of birth. It shows the planets in signs and houses, and the angles between them, called aspects.",
    chartSteps: [
      ["Date, time and place", "A chart needs exact birth data. Time matters most: the ascendant and the house borders depend on it."],
      ["The ascendant", "The degree of the sign that was rising in the east at birth. It is the \u201cface\u201d of the chart, the way you enter the world."],
      ["Aspects", "Angles between planets show how the forces inside the chart cooperate or argue with each other."]
    ],
    methodsTitle: "Forecasting methods",
    methodsText: "The birth chart is the foundation. To look at a given period, astrologers use several methods:",
    methods: [
      ["Transits", "The current positions of the planets relative to the natal chart."],
      ["Directions", "A symbolic move of the chart forward in time by a fixed rule."],
      ["Progressions", "A gradual development of the chart on the \u201cday for a year\u201d principle."],
      ["Solar return", "A chart for the yearly moment when the Sun returns to its birth degree."],
      ["Rectification", "Finding the birth time from life events."]
    ],
    navOrder: "Order",
    orderTitle: "Order a report",
    orderText: "Individual astrology work: a natal chart, a forecast for a period, birth time rectification. Choose the areas you are interested in; the price depends on how many there are.",
    orderTypes: ["Work and career", "Finances", "Family", "Relationships", "Health", "Learning and growth", "Relocation and travel", "Character and potential", "General forecast"],
    priceLabel: "Price",
    priceText: "1\u20132 areas \u2014 100 euro, each further area +20 euro. We confirm the final scope and price after your request.",
    hoursLabel: "Working hours",
    hoursText: "Mon–Fri, 10:00–18:00 Kyiv time. Messages outside these hours are answered on the next working day.",
    orderBtn: "Order in Telegram",
    orderNote: "or fill in the form below",
    osm: "Map data for place checks: \u00a9 OpenStreetMap contributors.",
    privTitle: "Privacy",
    privLink: "Privacy",
    privItems: [["What data we collect", "Name, date, time and place of birth, your Telegram contact, and life events if you provide them for the work."], ["Why", "Only to carry out your order. We do not use the data for advertising."], ["Where we keep it", "A request from the form or the bot first lands temporarily on the intake service (Cloudflare) and stays there until the practitioner collects it; after that it is deleted from the service, and in any case automatically after 30 days. Then the data is kept locally, on the practitioner's computer. For the bot, data also passes through Telegram, which handles it under its own rules; Monobank handles payment under the bank's rules. Data is not passed to advertisers or other third parties."], ["Checking the birth place", "When you type a place, its name (without your name or date) is sent through our server to the OpenStreetMap map service to show suggestions. For spam protection we briefly use a technical fingerprint of your IP address; the address itself is not stored."], ["Your rights", "You can ask the bot to delete your data. By sending data you agree to its processing to carry out the order."], ["Nature of the information and responsibility", "Reports and materials are for information only. Astrology is a language of symbols and a tradition of observation, not an exact science, so it does not guarantee any result and does not replace advice from a doctor, lawyer or financial adviser. How to use the information is each person's own decision: the choice, and full responsibility for decisions and their consequences, rest with the client."]],
    privNote: "Draft text; it will be reviewed before orders open.",
    archiveBtn: "News archive", archiveTitle: "News archive", backBtn: "Back",
    newsTitle: "News",
    newsEmpty: "No posts yet.",
    newsTest: "test post",
    socialTitle: "Find us",
    social: ["Telegram channel", "Facebook page"],
    soon: "soon",
    disclaimer: "The material is for information and education only. It does not replace advice from a doctor, lawyer or financial adviser.",
    langLabel: "Language"
  }
};

// Новости: новые сверху. Абзацы в text разделяются пустой строкой (\n\n).
// kind: "sky" (небесное событие, расчёт) | "culture" (культура и исследования). test: true — тестовая запись.
window.NEWS = [
  {
    date: "2027-01-01",
    kind: "sky",
    title: {
      uk: "Меркурій входить в Водолія 13 січня: початок нового етапу для планети думки",
      ru: "Меркурий входит в Водолея 13 января: новый этап для планеты мысли",
      en: "Mercury enters Aquarius on 13 January, a new sign for the planet of thought"
    },
    text: {
      uk: "За розрахунками, 13 січня 2027 року о 08:05 за київським часом Меркурій перейде зі знака Козерога в знак Водолія. Меркурій — найшвидша з видимих планет, тому знаки він змінює досить часто.\n\nЗа три дні до цього, 10 січня, Марс зупиниться й перейде до ретроградного руху, а 7 січня відбудуться вхід Венери в Стрільця та новий місяць. Вхід Меркурія в Водолія завершує цей насичений небесними подіями відрізок початку січня.\n\nВ астрологічній традиції Меркурій пов'язують з мовленням, навчанням, обміном інформацією та способом мислення, а Водолія — з ідеями, спільнотами та відкритістю до нового. Це мова символів і культурна традиція, а не наукове твердження чи прогноз.",
      ru: "По расчётам, 13 января 2027 года в 08:05 по киевскому времени Меркурий перейдёт из знака Козерога в знак Водолея. Меркурий — самая быстрая из видимых планет, поэтому знаки он меняет довольно часто.\n\nЗа три дня до этого, 10 января, Марс остановится и перейдёт к ретроградному движению, а 7 января произойдут вход Венеры в Стрельца и новолуние. Вход Меркурия в Водолея завершает этот насыщенный небесными событиями отрезок начала января.\n\nВ астрологической традиции Меркурий связывают с речью, обучением, обменом информацией и способом мышления, а Водолея — с идеями, сообществами и открытостью новому. Это язык символов и культурная традиция, а не научное утверждение или прогноз.",
      en: "According to calculations, on 13 January 2027 at 08:05 Kyiv time Mercury moves from Capricorn into Aquarius. Mercury is the fastest of the visible planets, so it changes signs fairly often.\n\nThree days earlier, on 10 January, Mars stops and turns retrograde, and on 7 January Venus enters Sagittarius and a new moon occurs. Mercury's entry into Aquarius closes this busy stretch of early January in the sky.\n\nIn the astrological tradition Mercury is linked with speech, learning, the exchange of information and ways of thinking, and Aquarius with ideas, communities and openness to the new. This is a language of symbols and a cultural tradition, not a scientific claim or a forecast."
    }
  },
  {
    date: "2026-12-30",
    kind: "sky",
    title: {
      uk: "Венера входить у Стрільця 7 січня, а ввечері — новий місяць у Козерозі",
      ru: "Венера входит в Стрельца 7 января, а вечером — новолуние в Козероге",
      en: "Venus enters Sagittarius on 7 January, followed that evening by a new moon in Capricorn"
    },
    text: {
      uk: "За розрахунками, 7 січня 2027 року о 10:53 за київським часом Венера перейде в знак Стрільця. Того ж дня о 22:24 за київським часом настане новий місяць: Місяць і Сонце зійдуться приблизно на 17° Козерога.\n\nОтже, на одну добу припадають зміна знака однією з найшвидших планет і початок нового лунного циклу. Через три дні, 10 січня, Марс зупиниться й перейде до ретроградного руху, тож початок січня насичений небесними подіями.\n\nВ астрологічній традиції Венеру пов'язують з цінностями, смаком і стосунками, а Стрілець — з далекими обріями, ученням і подорожами. Новий місяць у Козерозі традиційно асоціюють з темами структури та довгих задумів. Це мова символів і культурна традиція, а не наукове твердження чи прогноз.",
      ru: "По расчётам, 7 января 2027 года в 10:53 по киевскому времени Венера перейдёт в знак Стрельца. В тот же день в 22:24 по киевскому времени наступит новолуние: Луна и Солнце сойдутся примерно на 17° Козерога.\n\nТаким образом, на одни сутки приходятся смена знака одной из самых быстрых планет и начало нового лунного цикла. Через три дня, 10 января, Марс остановится и перейдёт к ретроградному движению, так что начало января насыщено небесными событиями.\n\nВ астрологической традиции Венеру связывают с ценностями, вкусом и отношениями, а Стрельца — с дальними горизонтами, учением и путешествиями. Новолуние в Козероге традиционно ассоциируют с темами структуры и долгих замыслов. Это язык символов и культурная традиция, а не научное утверждение или прогноз.",
      en: "According to calculations, on 7 January 2027 at 10:53 Kyiv time Venus moves into the sign of Sagittarius. The same day at 22:24 Kyiv time the new moon occurs, with the Moon and Sun meeting at about 17° of Capricorn.\n\nSo one day brings both a sign change by one of the fastest planets and the start of a new lunar cycle. Three days later, on 10 January, Mars stops and turns retrograde, which makes the start of January busy in the sky.\n\nIn the astrological tradition Venus is linked with values, taste and relationships, and Sagittarius with distant horizons, learning and travel. A new moon in Capricorn is traditionally associated with themes of structure and long-term plans. This is a language of symbols and a cultural tradition, not a scientific claim or a forecast."
    }
  },
  {
    date: "2026-12-28",
    kind: "sky",
    title: {
      uk: "Марс стає ретроградним 10 січня 2027 року на 10° Діви",
      ru: "Марс становится ретроградным 10 января 2027 года на 10° Девы",
      en: "Mars turns retrograde on 10 January 2027 at about 10° Virgo"
    },
    text: {
      uk: "За розрахунками, 10 січня 2027 року о 14:59 за київським часом Марс зупиниться й перейде до ретроградного руху. Станція припадає приблизно на 10° Діви.\n\nУ цей день на небі видно уявний зворотний рух планети серед зірок: це оптичний ефект, що виникає через відносний рух Землі та Марса по орбітах. Раніше, 7 січня, на небі відбудуться ще дві події: о 10:53 Венера перейде в Стрілець, а о 22:24 настане новий місяць приблизно на 17° Козерога (час київський).\n\nВ астрологічній традиції Марс символізує дію, енергію та наполегливість, а його ретроградні періоди прийнято пов'язувати з переглядом планів і поверненням до відкладених справ. Це мова символів і культурна традиція, а не наукове твердження.",
      ru: "По расчётам, 10 января 2027 года в 14:59 по киевскому времени Марс остановится и перейдёт к ретроградному движению. Станция приходится примерно на 10° Девы.\n\nВ этот день на небе виден кажущийся обратный ход планеты среди звёзд: это оптический эффект, возникающий из-за относительного движения Земли и Марса по орбитам. Раньше, 7 января, небо ждут ещё два события: в 10:53 Венера перейдёт в Стрелец, а в 22:24 наступит новолуние примерно на 17° Козерога (время киевское).\n\nВ астрологической традиции Марс символизирует действие, энергию и настойчивость, а его ретроградные периоды принято связывать с пересмотром планов и возвращением к отложенным делам. Это язык символов и культурная традиция, а не научное утверждение.",
      en: "According to calculations, on 10 January 2027 at 14:59 Kyiv time Mars comes to a stop and turns to retrograde motion. The station falls at about 10° of Virgo.\n\nOn that day the planet begins an apparent backward drift against the stars: an optical effect caused by the relative motion of Earth and Mars along their orbits. Earlier, on 7 January, two other events are due: at 10:53 Venus enters Sagittarius, and at 22:24 a new moon falls at about 17° of Capricorn (Kyiv time).\n\nIn the astrological tradition Mars stands for action, energy and persistence, and its retrograde periods are customarily linked with revising plans and returning to unfinished matters. This is a language of symbols and a cultural tradition, not a scientific claim."
    }
  },
  {
    date: "2026-12-25",
    kind: "sky",
    title: {
      uk: "Меркурій входить у Козеріг 25 грудня: далі — Венера й новий місяць 7 січня",
      ru: "Меркурий входит в Козерог 25 декабря: далее — Венера и новолуние 7 января",
      en: "Mercury enters Capricorn on 25 December, with Venus and a new moon on 7 January ahead"
    },
    text: {
      uk: "За розрахунками, Меркурій перейде в знак Козерога 25 грудня о 20:22 за київським часом. Так планета, що в астрології символізує мислення, мовлення й обмін інформацією, опиниться в тому ж знаку, що й Сонце.\n\nНаступні події неба: 7 січня 2027 року о 10:53 за київським часом Венера перейде в Стрілець, а того ж дня о 22:24 настане новий місяць приблизно на 17° Козерога.\n\nВ астрологічній традиції Меркурій у Козерозі асоціюють зі стриманим, діловим і поміркованим стилем мислення: планування, структура, точність формулювань. Це мова символів і культурна традиція, а не наукове твердження; для спостерігачів же це просто ще один рух планети по ескліптиці, який можна простежити за календарем.",
      ru: "По расчётам, Меркурий перейдёт в знак Козерога 25 декабря в 20:22 по киевскому времени. Планета, которая в астрологии символизирует мышление, речь и обмен информацией, окажется в том же знаке, что и Солнце.\n\nСледующие события неба: 7 января 2027 года в 10:53 по киевскому времени Венера перейдёт в Стрелец, а в тот же день в 22:24 наступит новолуние примерно на 17° Козерога.\n\nВ астрологической традиции Меркурий в Козероге связывают со сдержанным, деловым и взвешенным стилем мышления: планирование, структура, точность формулировок. Это язык символов и культурная традиция, а не научное утверждение; для наблюдателей же это просто ещё одно движение планеты по эклиптике, которое можно проследить по календарю.",
      en: "According to calculations, Mercury moves into the sign of Capricorn on 25 December at 20:22 Kyiv time. The planet that astrology associates with thinking, speech and the exchange of information will then share a sign with the Sun.\n\nNext in the sky calendar: on 7 January 2027 at 10:53 Kyiv time Venus enters Sagittarius, and the same day at 22:24 a new moon falls at about 17° of Capricorn.\n\nIn the astrological tradition, Mercury in Capricorn is linked with a reserved, practical and measured style of thinking: planning, structure, precise wording. This is a language of symbols and a cultural tradition, not a scientific claim; for observers it is simply another planetary move along the ecliptic that can be followed in the calendar."
    }
  },
  {
    date: "2026-12-21",
    kind: "sky",
    title: {
      uk: "Повня 24 грудня: Місяць у Раку навпроти Сонця в Козерозі",
      ru: "Полнолуние 24 декабря: Луна в Раке напротив Солнца в Козероге",
      en: "Full moon on 24 December: the Moon in Cancer opposite the Sun in Capricorn"
    },
    text: {
      uk: "За розрахунками, повня настане 24 грудня о 03:28 за київським часом. Місяць у цей момент перебуватиме приблизно на 2° Раку, а Сонце, яке нещодавно перейшло в Козеріг, опиниться на протилежному боці неба.\n\nЦе перша повня після зимового сонцестояння. Невдовзі, 25 грудня о 20:22 за київським часом, Меркурій також перейде в Козеріг, тож наприкінці місяця небо описують насамперед через пару знаків Рак і Козеріг.\n\nВ астрологічній традиції повня вважається моментом кульмінації місячного циклу, а вісь Рак — Козеріг пов'язують із темами дому, родини, опори й відповідальності. Це мова символів і культурна традиція, а не наукове твердження; для спостерігача ж повня — просто нагода подивитися на яскравий Місяць у зимовому небі.",
      ru: "По расчётам, полнолуние наступит 24 декабря в 03:28 по киевскому времени. Луна в этот момент будет примерно на 2° Рака, а Солнце, недавно вошедшее в Козерог, окажется на противоположной стороне неба.\n\nЭто первое полнолуние после зимнего солнцестояния. Вскоре, 25 декабря в 20:22 по киевскому времени, Меркурий тоже перейдёт в Козерог, так что в конце месяца небо описывают прежде всего через пару знаков Рак и Козерог.\n\nВ астрологической традиции полнолуние считается моментом кульминации лунного цикла, а ось Рак — Козерог связывают с темами дома, семьи, опоры и ответственности. Это язык символов и культурная традиция, а не научное утверждение; для наблюдателя же полнолуние — просто повод взглянуть на яркую Луну в зимнем небе.",
      en: "According to calculations, the full moon arrives on 24 December at 03:28 Kyiv time. At that moment the Moon is at about 2° of Cancer, while the Sun, which recently entered Capricorn, sits on the opposite side of the sky.\n\nIt is the first full moon after the winter solstice. Shortly afterwards, on 25 December at 20:22 Kyiv time, Mercury also moves into Capricorn, so the sky at the end of the month is described mostly through the pair of signs Cancer and Capricorn.\n\nIn the astrological tradition the full moon is seen as the culmination of the lunar cycle, and the Cancer–Capricorn axis is linked with themes of home, family, support and responsibility. This is a language of symbols and a cultural tradition, not a scientific claim; for an observer, a full moon is simply a good occasion to look at a bright Moon in the winter sky."
    }
  },
  {
    date: "2026-12-19",
    kind: "culture",
    title: {
      uk: "У Берліні триває виставка про витоки зодіаку «Доля в зорях»",
      ru: "В Берлине идёт выставка о происхождении зодиака «Судьба в звёздах»",
      en: "Berlin exhibition on the origins of the zodiac, “Destiny in the Stars”, is on view"
    },
    text: {
      uk: "У Новому музеї (Neues Museum) на Музейному острові в Берліні з 21 березня 2026 року триває виставка «Доля в зорях. Витоки зодіаку». За повідомленням Державних музеїв Берліна, вона розповідає про історію й значення зодіаку від Вавилону до Єгипту та греко-римського світу, а серед експонатів — предмети з берлінських зібрань, деякі з яких раніше не показували.\n\nДату завершення різні організаторські сторінки наразі вказують по-різному: у повідомленні музеїв — 10 січня 2027 року, а на сторінці проєкту ZODIAC Вільного університету Берліна — квітень 2027 року. Тому перед візитом варто звірити дату на офіційному сайті музею.\n\nДля астрології ця тема важлива тим, що зодіак виріс із давніх спостережень неба та календарних систем. Виставка дає змогу побачити, як стародавні культури зв'язували небо, час і людські уявлення про долю — як історію ідей, а не доказ астрологічних тверджень.",
      ru: "В Новом музее (Neues Museum) на Музейном острове в Берлине с 21 марта 2026 года идёт выставка «Судьба в звёздах. Истоки зодиака». По сообщению Государственных музеев Берлина, она рассказывает об истории и значении зодиака от Вавилона до Египта и греко-римского мира, а среди экспонатов — предметы из берлинских собраний, часть которых раньше не показывали.\n\nДату окончания разные страницы организаторов пока указывают по-разному: в сообщении музеев — 10 января 2027 года, а на странице проекта ZODIAC Свободного университета Берлина — апрель 2027 года. Поэтому перед визитом стоит сверить дату на официальном сайте музея.\n\nДля астрологии эта тема важна тем, что зодиак вырос из древних наблюдений за небом и календарных систем. Выставка позволяет увидеть, как древние культуры связывали небо, время и представления о судьбе — как историю идей, а не доказательство астрологических утверждений.",
      en: "At the Neues Museum on Museum Island in Berlin, the exhibition “Destiny in the Stars: The Beginnings of the Zodiac” has been open since 21 March 2026. According to the Staatliche Museen zu Berlin, it follows the history and meaning of the zodiac from Babylonia to Egypt and the Greco-Roman world, with objects from Berlin collections, some of them never shown before.\n\nThe closing date is currently given differently by organiser pages: the museums' own announcement says 10 January 2027, while the ZODIAC project page of Freie Universität Berlin mentions April 2027. It is worth checking the museum's official website before planning a visit.\n\nFor astrology the subject matters because the zodiac grew out of ancient sky observation and calendar systems. The show lets visitors see how early cultures linked the heavens, time and ideas of fate: a history of ideas, not proof of astrological claims."
    }
  },
  {
    date: "2026-12-19",
    kind: "sky",
    title: {
      uk: "Сонце входить у Козеріг: зимове сонцестояння 21 грудня",
      ru: "Солнце входит в Козерог: зимнее солнцестояние 21 декабря",
      en: "The Sun enters Capricorn: winter solstice on 21 December"
    },
    text: {
      uk: "Згідно з розрахунками, Сонце перейде в знак Козерога 21 грудня о 22:50 за київським часом. Цей момент збігається із зимовим сонцестоянням: для північної півкулі це найкоротший день і найдовша ніч у році, після чого світловий день поступово зростає.\n\nДалі в календарі неба: повня настане 24 грудня о 03:28 за київським часом, приблизно на 2° Раку. А 25 грудня о 20:22 Меркурій також перейде в Козеріг.\n\nВ астрології вхід Сонця в Козеріг традиційно вважається початком зимового сезону та символічною точкою «повороту до світла». Козеріг у цій традиції пов'язують із темами структури, терпіння й довгих термінів. Це мова символів і культурна традиція, а не наукове твердження.",
      ru: "По расчётам, Солнце перейдёт в знак Козерога 21 декабря в 22:50 по киевскому времени. Этот момент совпадает с зимним солнцестоянием: для северного полушария это самый короткий день и самая длинная ночь в году, после чего световой день постепенно прибавляется.\n\nДальше в календаре неба: полнолуние наступит 24 декабря в 03:28 по киевскому времени, примерно на 2° Рака. А 25 декабря в 20:22 Меркурий тоже перейдёт в Козерог.\n\nВ астрологии вход Солнца в Козерог традиционно считается началом зимнего сезона и символической точкой «поворота к свету». Козерога в этой традиции связывают с темами структуры, терпения и долгих сроков. Это язык символов и культурная традиция, а не научное утверждение.",
      en: "According to calculations, the Sun moves into the sign of Capricorn on 21 December at 22:50 Kyiv time. The moment coincides with the winter solstice: in the Northern Hemisphere it is the shortest day and longest night of the year, after which daylight slowly grows.\n\nFurther along the sky calendar: the full moon arrives on 24 December at 03:28 Kyiv time, at about 2° of Cancer. On 25 December at 20:22, Mercury also enters Capricorn.\n\nIn astrology, the Sun's entry into Capricorn is traditionally seen as the start of the winter season and a symbolic turn toward the light. In this tradition Capricorn is linked with themes of structure, patience and long timescales. This is a language of symbols and a cultural tradition, not a scientific claim."
    }
  }
];
