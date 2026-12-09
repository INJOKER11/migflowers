import type { Faq } from '@/types';
import type { Locale } from './i18n';

/**
 * Every interface string the site renders, in both languages.
 *
 * These are not translations of one another. Each side is written the way its
 * own audience searches and speaks — «купити квіти Одеса» and «купить цветы
 * Одесса» are separate queries, not one phrase in two spellings.
 *
 * Catalogue content comes from the API, which answers `?lang=`: names and
 * slugs are localized there, but some descriptions are still Ukrainian on the
 * Russian side until the backend's copy is translated.
 *
 * Strings that need a number, a name or a price carry a `{placeholder}` and
 * are filled at the call site with `fill()` from `./format`.
 */
export interface Meta {
  title: string;
  description: string;
}

export interface Dictionary {
  nav: {
    home: string;
    shop: string;
    about: string;
    delivery: string;
    blog: string;
    contact: string;
  };
  chrome: {
    menu: string;
    wishlist: string;
    cart: string;
    promoDaily: string;
    promoFreeFrom: string;
    switchLabel: string;
  };
  footer: {
    blurb: string;
    shop: string;
    help: string;
    where: string;
    allFlowers: string;
    corporate: string;
    delivery: string;
    faq: string;
    reviews: string;
    contact: string;
    tairove: string;
    privacy: string;
    terms: string;
    returns: string;
    rights: string;
  };
  /** `/tairove` — the shop's own neighbourhood. `{hours}` is the opening
      hours from `shopLocation`, `{phone}` the shop's number, `{price}` the
      Kyivskyi district fee from the API, `{free}` the free-delivery
      threshold. A question or sentence quoting `{price}` is dropped when the
      API has no price for the district. */
  tairove: {
    crumb: string;
    h1: string;
    intro: string;
    pickupTitle: string;
    pickup: string;
    deliveryTitle: string;
    delivery: string;
    popularTitle: string;
    faq: Faq[];
  };
  home: {
    kicker: string;
    h1a: string;
    h1b: string;
    lead: string;
    cta: string;
    statValue: string;
    statLabel: string;
    heroAlt: string;
    quickBuyTitle: string;
    quickBuyAll: string;
    quickBuyNote: string;
    occasionTitle: string;
    occasionNote: string;
    galleryTitle: string;
    galleryAlt: string;
    reviewPrev: string;
    reviewPrevLabel: string;
    reviewNext: string;
    reviewNextLabel: string;
    reviewsAll: string;
    newsTitle: string;
    newsBody: string;
    newsEmailLabel: string;
    newsCta: string;
    newsSending: string;
    /** `{code}` — the promo code. */
    newsSent: string;
    newsNote: string;
    newsFailed: string;
  };
  shop: {
    h1: string;
    intro: string;
    sortLabel: string;
    sortPopular: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    categoryLabel: string;
    /** `{price}` — the slider's current cap. */
    upTo: string;
    reset: string;
  };
  product: {
    zoomHint: string;
    addToCart: string;
    save: string;
    saved: string;
    /** `{name}` — the product. */
    saveAria: string;
    /** `{name}` — the product. */
    unsaveAria: string;
    tabDescription: string;
    tabCare: string;
    sizeLabel: string;
    colorLabel: string;
    resetColor: string;
    relatedTitle: string;
    moveToCart: string;
    removeSaved: string;
    /** The product page's own skeleton, in `loading.tsx`. */
    loading: string;
    /** Metadata: `<name> — <titleSuffix> | MIG Flowers`. */
    titleSuffix: string;
    /** Added to the name of a product called the same as its category — the
        single stems: «Троянди поштучно» beside the «Троянди» category. */
    singleSuffix: string;
    /** Meta description price when sizes or colours move it. `{price}` — the
        lowest. */
    metaFrom: string;
    /** Closes every product's meta description. */
    metaDelivery: string;
  };
  category: {
    /** Metadata: `<name> — <titleSuffix> | MIG Flowers`. */
    titleSuffix: string;
    /** The page's h1: `<name> <h1Suffix>` — «Троянди з доставкою по Одесі». */
    h1Suffix: string;
    /** `{name}`, `{count}` (with its noun), `{range}` (`rangeMany`/`rangeOne`),
        `{free}` — the free-delivery threshold. */
    metaDescription: string;
    /** `{min}`, `{max}` — the category's cheapest and dearest product. */
    rangeMany: string;
    /** `{price}` — when every product in the category costs the same. */
    rangeOne: string;
    /** The paragraph under the grid; same placeholders as `metaDescription`. */
    intro: string;
    deliveryLink: string;
    /** Heading over the category's questions (`lib/category-copy`). */
    faqTitle: string;
  };
  cart: {
    drawerTitle: string;
    close: string;
    closeCart: string;
    emptyA: string;
    emptyB: string;
    /** Flowers are seasonal; one may be swapped for an equal one. Shown in
        the drawer and at checkout — matches the substitution rule in the terms. */
    seasonNote: string;
    sum: string;
    checkout: string;
    perUnit: string;
    unit: string;
    less: string;
    more: string;
    remove: string;
    /** `{action}` — remove/less/more; `{name}` — the product. */
    stepperAria: string;
    /** `{name}` — the product. */
    removeAria: string;
    summaryTitle: string;
    delivery: string;
    free: string;
    promoRow: string;
    toPay: string;
    promoPlaceholder: string;
    apply: string;
    /** `{code}` — the promo code. */
    promoNone: string;
    /** `{code}` — the promo code. */
    promoApplied: string;
    promoRejected: string;
    goCheckout: string;
    /** Opens the order line the confirmation and the checkout rail show. */
    pickup: string;
  };
  checkout: {
    metaTitle: string;
    crumb: string;
    h1: string;
    noteGuest: string;
    noteContact: string;
    /** `{phone}` — the shop's number. */
    noteLarge: string;
    methodLabel: string;
    whenLabel: string;
    whereLabel: string;
    paymentLabel: string;
    /** `{address}` — the workshop address. */
    pickupAt: string;
    dateLabel: string;
    dateMissing: string;
    quote: string;
    name: string;
    phone: string;
    email: string;
    address: string;
    /** Above the customer's own name, phone and email. */
    contactsLabel: string;
    /** Under it: this is the number the shop calls about the order. */
    contactsNote: string;
    /** Delivery only: the explicit for-me / for-someone-else choice. */
    recipientLabel: string;
    forSelf: string;
    forOther: string;
    recipientName: string;
    recipientPhone: string;
    /** Under the recipient's fields: who calls them, and why. */
    recipientNote: string;
    /** Client-side check before submit. */
    recipientMissing: string;
    /** `{fee}` — the card-message fee. */
    addCard: string;
    cardText: string;
    commentLabel: string;
    promoLabel: string;
    summaryTitle: string;
    delivery: string;
    free: string;
    cardRow: string;
    toPay: string;
    empty: string;
    submitting: string;
    pay: string;
    confirm: string;
    /** Under the submit button: `{terms}` and `{returns}` become links. */
    agree: string;
    agreeTerms: string;
    agreeReturns: string;
    failed: string;
    /** Collection-method chips. */
    methodDelivery: string;
    methodTakeaway: string;
    /** Delivery slots. */
    slotToday: string;
    slotTomorrow: string;
    slotPick: string;
    /** Payment methods. */
    payCard: string;
    payOnline: string;
    payOnSite: string;
  };
  /** The error boundary under the layout — header and footer stay. */
  error: {
    title: string;
    body: string;
    retry: string;
    shop: string;
  };
  confirmed: {
    metaTitle: string;
    h1: string;
    /** Follows the order line. The bouquet leaves the workshop only when it's
        being delivered — on takeaway it waits there, so the two cases get
        their own sentence rather than one vague one. */
    tail: string;
    tailPickup: string;
    cta: string;
  };
  orderStatus: {
    metaTitle: string;
    crumb: string;
    numberLabel: string;
    /** Heading over the purchased-lines list. Only shown when the API sent
        at least one item. */
    itemsTitle: string;
    loading: string;
    /** The lookup itself failed — a wrong order number, or the API is down.
        `{phone}` — the shop's number. */
    errorTitle: string;
    errorBody: string;
    retry: string;
    /** `paid`. */
    paidTitle: string;
    paidBody: string;
    /** `pending`, with no `payment_method` to tell the two cases apart. */
    pendingTitle: string;
    /** `{phone}`. */
    pendingBody: string;
    /** `pending` on an online payment: the gateway has not confirmed yet. */
    pendingOnlineTitle: string;
    /** `{phone}`. */
    pendingOnlineBody: string;
    checking: string;
    refresh: string;
    /** `pending` on a method that was never going to settle online. */
    pendingOfflineTitle: string;
    pendingOfflineBody: string;
    /** `payment_failed`. `{phone}`. */
    failedTitle: string;
    failedBody: string;
    backToCheckout: string;
    toShop: string;
  };
  wishlist: {
    metaTitle: string;
    crumb: string;
    h1: string;
    empty: string;
    toShop: string;
    loading: string;
    failed: string;
  };
  about: {
    crumb: string;
    h1: string;
    p1: string;
    p2: string;
    imageAlt: string;
  };
  delivery: {
    crumb: string;
    h1: string;
    intro: string;
    colDistrict: string;
    colPrice: string;
    colTime: string;
    quote: string;
    /** `{amount}` — the free-delivery threshold. */
    freeNote: string;
    helpBefore: string;
    helpFaq: string;
    helpOr: string;
    helpContact: string;
  };
  contact: {
    crumb: string;
    h1: string;
    intro: string;
    address: string;
    phone: string;
    hours: string;
    /** The legal seller's details — LiqPay requires them on the site. */
    seller: string;
    /** The embedded map's iframe title, and the link out to the listing. */
    mapTitle: string;
    mapOpen: string;
    formTitle: string;
    fName: string;
    /** Telegram or phone — the form asks for no email address. */
    fContact: string;
    fOrder: string;
    fOrderAria: string;
    fMessage: string;
    fMessageAria: string;
    send: string;
    sending: string;
    /** Replaces the form once the question is in. */
    sentTitle: string;
    sent: string;
    sendAnother: string;
    idle: string;
    /** The POST failed. `{phone}` — the shop's number, so nobody is stranded. */
    failed: string;
  };
  faq: {
    crumb: string;
    h1: string;
    moreBefore: string;
    moreLink: string;
    moreAfter: string;
  };
  reviews: {
    crumb: string;
    h1: string;
    empty: string;
    /** `{n}` — the rating. */
    ratingAria: string;
  };
  blog: {
    crumb: string;
    h1: string;
    intro: string;
    back: string;
  };
  seo: {
    /** The layout's default. Metadata merges downward, so this is what any page
        without its own title inherits — the 404 among them. It has to stay
        brand-level: inheriting the home page's title would have every dead URL
        announce itself as "Квіти Одеса — купити квіти з доставкою". */
    brand: Meta;
    home: Meta;
    shop: Meta;
    about: Meta;
    delivery: Meta;
    contact: Meta;
    faq: Meta;
    reviews: Meta;
    corporate: Meta;
    blog: Meta;
    tairove: Meta;
  };
}

const uk: Dictionary = {
  nav: {
    home: 'Головна',
    shop: 'Магазин',
    about: 'Про нас',
    delivery: 'Доставка',
    blog: 'Журнал',
    contact: 'Контакти',
  },
  chrome: {
    menu: 'Меню',
    wishlist: 'Збережене',
    cart: 'Кошик',
    promoDaily: 'Доставка по Одесі щодня',
    promoFreeFrom: 'безкоштовна від',
    switchLabel: 'Мова',
  },
  footer: {
    blurb:
      'Родинна майстерня в Таїрово. Зрізано зранку, звʼязано руками, доставлено до ваших дверей того ж дня.',
    shop: 'Магазин',
    help: 'Допомога',
    where: 'Де ми',
    allFlowers: 'Усі квіти',
    corporate: 'Корпоративні замовлення',
    delivery: 'Доставка та оплата',
    faq: 'Питання',
    reviews: 'Відгуки',
    contact: 'Контакти',
    tairove: 'Квіти в Таїровому',
    privacy: 'Політика приватності',
    terms: 'Умови користування',
    returns: 'Обмін і повернення',
    rights: '© 2026 MIG Flowers. Родинна справа, понад 10 років.',
  },
  home: {
    kicker: 'Родинна майстерня, понад 10 років',
    h1a: 'Доставка квітів в Одесі —',
    h1b: 'свіжі букети з любовʼю',
    lead:
      'Родинна справа: вирощуємо квіти в Одесі вже понад десять років — частину в наших теплицях, ' +
      'частину докуповуємо для композицій, яких потребує сезон. Кожен букет зрізаємо, напуваємо і ' +
      'звʼязуємо руками того самого дня, коли він їде до вас.',
    cta: 'Купити зараз',
    statValue: 'Щодня',
    statLabel: 'Доставка по Одесі, без вихідних',
    heroAlt: 'Букет рожевих і білих троянд',
    quickBuyTitle: 'Букети з нашої майстерні',
    quickBuyAll: 'Усі квіти',
    quickBuyNote: 'Один дотик — і букет у кошику. Оформлення на одному екрані.',
    occasionTitle: 'Квіти на кожен випадок',
    occasionNote: 'Скажіть, з якої нагоди, а ми підкажемо, що зараз найкраще.',
    galleryTitle: 'З майстерні',
    galleryAlt: 'Фото з майстерні',
    reviewPrev: 'Назад',
    reviewPrevLabel: 'Попередній відгук',
    reviewNext: 'Далі',
    reviewNextLabel: 'Наступний відгук',
    reviewsAll: 'Усі відгуки',
    newsTitle: 'Десять відсотків знижки на перший букет',
    newsBody:
      'Залиште ел. пошту — і отримаєте промокод на знижку 10% на перше замовлення. ' +
      'Без розсилок: адреса потрібна лише для того, щоб прив’язати до неї код.',
    newsEmailLabel: 'Ел. пошта',
    newsCta: 'Отримати код',
    newsSending: 'Надсилаємо…',
    newsSent: 'Дякуємо — код {code} уже в дорозі.',
    newsNote: 'Код спрацює, лише якщо в замовленні вказати ту саму ел. пошту.',
    newsFailed: 'Не вдалося надіслати код. Спробуйте ще раз за хвилину.',
  },
  shop: {
    h1: 'Купити квіти в Одесі',
    intro:
      'Усе, що майстерня робить цього тижня — квіти в роздріб і готові букети. Звузьте пошук або скажіть нагоду, і ми виберемо самі.',
    sortLabel: 'Сортування',
    sortPopular: 'За популярністю',
    sortNewest: 'Найновіші',
    sortPriceAsc: 'Ціна: від найнижчої',
    sortPriceDesc: 'Ціна: від найвищої',
    categoryLabel: 'Категорія',
    upTo: 'До {price}',
    reset: 'Скинути фільтри',
  },
  product: {
    zoomHint: 'Наведіть на фото, щоб збільшити',
    addToCart: 'Додати в кошик',
    save: 'Зберегти',
    saved: 'Збережено ♥',
    saveAria: 'Зберегти: {name}',
    unsaveAria: 'Прибрати зі збережених: {name}',
    tabDescription: 'Опис',
    tabCare: 'Догляд',
    sizeLabel: 'Розмір',
    colorLabel: 'Колір',
    resetColor: 'Скинути',
    relatedTitle: 'Вам також може сподобатися',
    moveToCart: 'Перенести в кошик',
    removeSaved: 'Видалити',
    loading: 'Завантажуємо букет',
    titleSuffix: 'купити в Одесі',
    singleSuffix: 'поштучно',
    metaFrom: 'від {price}',
    metaDelivery: 'Доставка по Одесі в день замовлення.',
  },
  category: {
    titleSuffix: 'купити в Одесі з доставкою',
    h1Suffix: 'з доставкою по Одесі',
    metaDescription:
      '{name} в Одесі — {count} {range}. Доставка в день замовлення, безкоштовно від {free}.',
    rangeMany: 'від {min} до {max}',
    rangeOne: 'за {price}',
    intro:
      'Зараз у розділі «{name}» — {count} {range}. Доставляємо по Одесі в день замовлення, якщо квіти ' +
      'є в наявності; вартість залежить від району, а від {free} — безкоштовно.',
    deliveryLink: 'Умови та ціни доставки',
    faqTitle: 'Часті питання',
  },
  cart: {
    drawerTitle: 'Ваш кошик',
    seasonNote:
      'Квіти сезонні, тож окремих може не бути в наявності. Тоді ми замінимо їх на рівноцінні за кольором і стилем — букет може трохи відрізнятися від фото. Про суттєву заміну попередимо заздалегідь.',
    close: 'Закрити',
    closeCart: 'Закрити кошик',
    emptyA: 'Тут поки що порожньо.',
    emptyB: 'Цього тижня дуже гарні півонії.',
    sum: 'Сума',
    checkout: 'Оформити',
    perUnit: '/ шт.',
    unit: 'шт.',
    less: 'Менше',
    more: 'Більше',
    remove: 'Видалити',
    stepperAria: '{action}: {name}',
    removeAria: 'Видалити: {name}',
    summaryTitle: 'Разом до сплати',
    delivery: 'Доставка',
    free: 'Безкоштовно',
    promoRow: 'Промокод',
    toPay: 'До сплати',
    promoPlaceholder: 'Промокод',
    apply: 'Застосувати',
    promoNone: 'Спробуйте {code} — десять відсотків знижки.',
    promoApplied: '{code} застосовано.',
    promoRejected: 'Такий код не розпізнано.',
    goCheckout: 'Перейти до оформлення',
    pickup: 'Самовивіз',
  },
  checkout: {
    metaTitle: 'Оформлення — MIG Flowers',
    crumb: 'Оформлення',
    h1: 'Оформлення',
    noteGuest: 'Оформлення без реєстрації. Без акаунта, без пароля, на одному екрані.',
    noteContact: 'Наш менеджер звʼяжеться з вами в Telegram/WhatsApp/Viber, а якщо ні — на email.',
    noteLarge:
      'Для замовлення великих композицій уточніть наявність у менеджера за телефоном {phone}.',
    methodLabel: 'Спосіб отримання',
    whenLabel: 'Коли доставити',
    whereLabel: 'Куди доставити',
    paymentLabel: 'Оплата',
    pickupAt: 'Заберете самі з майстерні: {address}',
    dateLabel: 'Дата доставки',
    dateMissing: 'Оберіть дату доставки.',
    quote: 'Уточніть у менеджера',
    name: 'Ваше імʼя',
    phone: 'Ваш телефон',
    email: 'Ел. пошта',
    address: 'Вулиця і будинок',
    contactsLabel: 'Ваші контакти',
    contactsNote: 'З питань замовлення ми звʼязуємося тільки з вами.',
    recipientLabel: 'Кому букет',
    forSelf: 'Для себе',
    forOther: 'Для іншої людини',
    recipientName: 'Імʼя отримувача',
    recipientPhone: 'Телефон отримувача',
    recipientNote:
      'Отримувачу зателефонує лише курʼєр — щоб передати букет. Усі питання щодо замовлення ми вирішуємо з вами.',
    recipientMissing: 'Вкажіть імʼя та телефон отримувача.',
    addCard: 'Додати листівку (+{fee})',
    cardText: 'Текст листівки',
    commentLabel: 'Коментар до замовлення (за бажанням)',
    promoLabel: 'Промокод (за бажанням)',
    summaryTitle: 'Разом до сплати',
    delivery: 'Доставка',
    free: 'Безкоштовно',
    cardRow: 'Листівка',
    toPay: 'До сплати',
    empty: 'Тут поки що порожньо.',
    submitting: 'Надсилаємо…',
    pay: 'Сплатити замовлення',
    confirm: 'Підтвердити замовлення',
    agree: 'Оформлюючи замовлення, ви погоджуєтеся з {terms} та {returns}.',
    agreeTerms: 'умовами користування',
    agreeReturns: 'умовами обміну й повернення',
    failed: 'Не вдалося надіслати замовлення. Спробуйте ще раз.',
    methodDelivery: 'Доставка',
    methodTakeaway: 'Самовивіз',
    slotToday: 'Сьогодні',
    slotTomorrow: 'Завтра зранку',
    slotPick: 'Вибрати дату',
    payCard: 'Переказ на карту',
    payOnline: 'Онлайн оплата',
    payOnSite: 'Оплата на місці',
  },
  error: {
    title: 'Щось пішло не так',
    body: 'Сторінка не завантажилася — найчастіше це минає за хвилину. Спробуйте ще раз або зателефонуйте нам, і ми приймемо замовлення вручну.',
    retry: 'Спробувати ще раз',
    shop: 'До магазину',
  },
  confirmed: {
    metaTitle: 'Замовлення прийнято — MIG Flowers',
    h1: 'Замовлення прийнято',
    tail: 'Флорист надішле фото готового букета, перш ніж він поїде з майстерні.',
    tailPickup: 'Флорист надішле фото букета, щойно він буде готовий до видачі в майстерні.',
    cta: 'Дивитися далі',
  },
  orderStatus: {
    metaTitle: 'Статус замовлення — MIG Flowers',
    crumb: 'Статус замовлення',
    numberLabel: 'Номер замовлення',
    itemsTitle: 'Ваше замовлення',
    loading: 'Перевіряємо статус замовлення…',
    errorTitle: 'Не вдалося перевірити замовлення',
    errorBody:
      'Можливо, посилання неповне або наш сервіс саме не відповідає. Спробуйте ще раз, а якщо не допоможе — зателефонуйте на {phone}, і ми подивимось вручну.',
    retry: 'Спробувати ще раз',
    paidTitle: 'Оплату отримано',
    paidBody:
      'Замовлення вже в роботі. Флорист надішле фото готового букета, перш ніж він поїде з майстерні.',
    pendingTitle: 'Замовлення прийнято',
    pendingBody:
      'Оплата ще не підтверджена. Якщо ви обрали переказ на карту або оплату на місці, так і має бути — менеджер звʼяжеться з вами й підкаже, що далі. Якщо ви платили карткою онлайн, оновіть сторінку за хвилину або зателефонуйте на {phone}.',
    pendingOnlineTitle: 'Очікуємо підтвердження оплати',
    pendingOnlineBody:
      'Банк ще не підтвердив платіж — зазвичай на це йде до хвилини, і сторінка оновиться сама. Якщо гроші вже списані, а статус не змінився, зателефонуйте на {phone}.',
    checking: 'Перевіряємо оплату…',
    refresh: 'Оновити статус',
    pendingOfflineTitle: 'Замовлення прийнято',
    pendingOfflineBody:
      'Ви обрали оплату без онлайн-платежу, тому замовлення чекає на підтвердження від менеджера. Він звʼяжеться з вами, підтвердить наявність квітів і підкаже, як сплатити.',
    failedTitle: 'Оплата не пройшла',
    failedBody:
      'Гроші не списані, замовлення не оформлене. Спробуйте сплатити ще раз або оберіть інший спосіб оплати — а якщо це повториться, зателефонуйте на {phone}, і ми оформимо замовлення вручну.',
    backToCheckout: 'Повернутися до оформлення',
    toShop: 'Дивитися далі',
  },
  wishlist: {
    metaTitle: 'Збережені квіти — MIG Flowers',
    crumb: 'Збережене',
    h1: 'Збережені квіти',
    empty: 'Ви ще нічого не зберегли. Натисніть сердечко на будь-якому букеті.',
    toShop: 'До магазину',
    loading: 'Завантажуємо збережене…',
    failed: 'Не вдалося завантажити збережені букети. Спробуйте оновити сторінку.',
  },
  about: {
    crumb: 'Про нас',
    h1: 'Родинна майстерня і теплиця, з якої все починається',
    p1:
      'Ми — родинна справа: вирощуємо і продаємо квіти в Одесі вже понад десять років. Частину ' +
      'букета складають квіти з наших теплиць, а частину докуповуємо — коли сезон ще не дав ' +
      'того, що потрібно для композиції. У букет іде тільки те, за якість чого ми відповідаємо.',
    p2:
      'Майстерня стоїть на вулиці Академіка Корольова, у Таїрово. Стрічку й досі завʼязуємо вручну, і ' +
      'з неї не виходить нічого, що ми не хотіли б отримати самі. Якщо ви телефонуєте вдень, ' +
      'відповідає хтось із родини.',
    imageAlt: 'Робочий стіл у майстерні',
  },
  delivery: {
    crumb: 'Доставка та оплата',
    h1: 'Доставка та оплата',
    intro:
      'Ми доставляємо по Одесі щодня, включно з неділями та святами. Коли саме привеземо — ' +
      'залежить від того, які квіти є в наявності, і від погоди; найшвидше про це скаже ' +
      'менеджер по телефону.',
    colDistrict: 'Район',
    colPrice: 'Вартість',
    colTime: 'Час',
    quote: 'Уточніть у менеджера',
    freeNote: 'Доставка безкоштовна для замовлень понад {amount}.',
    helpBefore: 'Щось залишилося незрозумілим?',
    helpFaq: 'Прочитайте поширені питання',
    helpOr: 'або',
    helpContact: 'напишіть нам',
  },
  contact: {
    crumb: 'Контакти',
    h1: 'Приходьте до нас',
    intro:
      'Крамниця й майстерня — в одному місці, на Академіка Корольова. Заходьте просто з вулиці.',
    address: 'Адреса',
    phone: 'Телефон',
    hours: 'Години роботи',
    seller: 'Продавець',
    mapTitle: 'Карта: майстерня на вулиці Академіка Корольова, 22',
    mapOpen: 'Відкрити в Google Картах',
    formTitle: 'Написати нам',
    fName: 'Ваше імʼя',
    fContact: 'Telegram або номер телефону',
    fOrder: 'Номер замовлення (якщо є)',
    fOrderAria: 'Номер замовлення',
    fMessage: 'Чим ми можемо допомогти?',
    fMessageAria: 'Повідомлення',
    send: 'Надіслати',
    sending: 'Надсилаємо…',
    sentTitle: 'Питання надіслано',
    sent: 'Воно вже у нас у Telegram. Хтось із нас відповість вам у Telegram або зателефонує — зазвичай протягом години.',
    sendAnother: 'Написати ще',
    idle: 'Відповідає хтось із нас, зазвичай протягом години.',
    failed: 'Не вдалося надіслати. Спробуйте ще раз або зателефонуйте на {phone}.',
  },
  faq: {
    crumb: 'Питання',
    h1: 'Питання, які нам ставлять',
    moreBefore: 'Не знайшли відповіді?',
    moreLink: 'Напишіть нам',
    moreAfter: '— хтось із нас відповість, зазвичай протягом години.',
  },
  reviews: {
    crumb: 'Відгуки',
    h1: 'Відгуки',
    empty: 'Ще жодного відгуку. Ваш може стати першим.',
    ratingAria: 'Оцінка {n} з 5',
  },
  blog: {
    crumb: 'Журнал',
    h1: 'Журнал',
    intro: 'Що зараз у сезоні, як зберегти квіти живими і час від часу — суперечки про стрічку.',
    back: '← Усі записи журналу',
  },
  tairove: {
    crumb: 'Квіти в Таїровому',
    h1: 'Квіти в Таїровому — крамниця на Корольова, 22',
    intro:
      'Наша майстерня й крамниця — у Таїровому, на вулиці Академіка Корольова, 22. Тут ми складаємо всі ' +
      'букети з сайту. Можна зайти й вибрати квіти на місці, забрати букет, замовлений онлайн, або ' +
      'замовити доставку по району.',
    pickupTitle: 'Самовивіз',
    pickup:
      'Оформіть замовлення на сайті, оберіть «Самовивіз» — і заберіть букет у крамниці. За самовивіз ' +
      'нічого не доплачуєте, а оплатити можна на місці. Години роботи: {hours}.',
    deliveryTitle: 'Доставка по Таїровому',
    delivery:
      'Таїрове — це Київський район Одеси: доставка сюди коштує {price}, а для замовлень від {free} — ' +
      'безкоштовно. Привеземо в день замовлення, якщо потрібні квіти є в майстерні.',
    popularTitle: 'Букети, які беруть найчастіше',
    faq: [
      {
        q: 'Де знаходиться крамниця?',
        a: 'Вулиця Академіка Корольова, 22, Таїрове, Київський район Одеси. Заходьте просто з вулиці — крамниця й майстерня в одному місці.',
      },
      {
        q: 'Чи можна купити квіти без попереднього замовлення?',
        a: 'Так, приходьте в робочі години: {hours}. Якщо потрібен конкретний букет, краще замовте його на сайті або зателефонуйте {phone} — підготуємо заздалегідь.',
      },
      {
        q: 'Скільки коштує доставка по Таїровому?',
        a: '{price}. Для замовлень від {free} доставка безкоштовна, а самовивіз безкоштовний завжди.',
      },
      {
        q: 'Чи працюєте у вихідні?',
        a: 'Так, крамниця відкрита без вихідних: {hours}.',
      },
    ],
  },
  seo: {
    brand: {
      title: 'MIG Flowers — квіткова майстерня в Одесі',
      description: 'Родинна квіткова майстерня в Таїрово, Одеса. Букети з доставкою по місту.',
    },
    home: {
      title: 'Доставка квітів Одеса — купити квіти та букети | MIG Flowers',
      description:
        'Свіжі квіти та букети в Одесі з доставкою того ж дня. Родинна майстерня на Корольова: зрізаємо зранку, привозимо по обіді. Телефонуйте — скажемо, що є сьогодні.',
    },
    shop: {
      title: 'Купити букет в Одесі — каталог квітів з цінами | MIG Flowers',
      description:
        'Каталог букетів і квітів поштучно з цінами: троянди, гортензії, хризантеми, авторські букети. Доставка по Одесі в день замовлення, безкоштовно від 3 000 ₴.',
    },
    about: {
      title: 'Про майстерню — флористи в Одесі | MIG Flowers',
      description:
        'Родинна квіткова майстерня в Таїрово, понад 10 років в Одесі. Власні теплиці, ручна робота, кожен букет складає один флорист від початку до кінця.',
    },
    delivery: {
      title: 'Умови доставки квітів по Одесі — ціни за районами | MIG Flowers',
      description:
        'Доставка квітів по Одесі того ж дня — залежно від наявності квітів. Ціни за районами, безкоштовно від 3 000 ₴. Оплата онлайн, переказом на карту або при самовивозі.',
    },
    contact: {
      title: 'Квітковий магазин в Одесі — контакти | MIG Flowers',
      description:
        'Вулиця Академіка Корольова, 22, Таїрово, Одеса. Щодня 08:00 – 20:00. Телефонуйте або заходьте просто з вулиці — крамниця й майстерня в одному місці.',
    },
    faq: {
      title: 'Питання про замовлення квітів в Одесі | MIG Flowers',
      description:
        'Як замовити букет, скільки триває доставка по Одесі, що робити, якщо квіти не сподобались — відповіді на питання, які нам ставлять найчастіше.',
    },
    reviews: {
      title: 'Відгуки про доставку квітів в Одесі | MIG Flowers',
      description: 'Що пишуть про наші букети та доставку по Одесі покупці, які вже замовляли.',
    },
    corporate: {
      title: 'Квіти для бізнесу в Одесі — корпоративні замовлення | MIG Flowers',
      description:
        'Оформлення офісів, подарунки клієнтам і партнерам, квіти на події. Регулярні постачання по Одесі за домовленим графіком.',
    },
    blog: {
      title: 'Журнал про квіти — догляд і поради | MIG Flowers',
      description:
        'Як доглядати за букетом, які квіти дарувати на свято і що цвіте цього сезону в Одесі.',
    },
    tairove: {
      title: 'Квіти Таїрове, Одеса — крамниця на Корольова, 22 | MIG Flowers',
      description:
        'Квітковий магазин у Таїровому: вул. Академіка Корольова, 22. Букети й квіти поштучно, самовивіз або доставка по Київському району в день замовлення. Щодня 08:00 – 20:00.',
    },
  },
};

const ru: Dictionary = {
  nav: {
    home: 'Главная',
    shop: 'Магазин',
    about: 'О нас',
    delivery: 'Доставка',
    blog: 'Журнал',
    contact: 'Контакты',
  },
  chrome: {
    menu: 'Меню',
    wishlist: 'Избранное',
    cart: 'Корзина',
    promoDaily: 'Доставка по Одессе каждый день',
    promoFreeFrom: 'бесплатная от',
    switchLabel: 'Язык',
  },
  footer: {
    blurb:
      'Семейная мастерская в Таирово. Срезано утром, собрано руками, доставлено к вашей двери в тот же день.',
    shop: 'Магазин',
    help: 'Помощь',
    where: 'Где мы',
    allFlowers: 'Все цветы',
    corporate: 'Корпоративные заказы',
    delivery: 'Доставка и оплата',
    faq: 'Вопросы',
    reviews: 'Отзывы',
    contact: 'Контакты',
    tairove: 'Цветы в Таирово',
    privacy: 'Политика конфиденциальности',
    terms: 'Условия пользования',
    returns: 'Обмен и возврат',
    rights: '© 2026 MIG Flowers. Семейное дело, больше 10 лет.',
  },
  home: {
    kicker: 'Семейная мастерская, больше 10 лет',
    h1a: 'Доставка цветов в Одессе —',
    h1b: 'свежие букеты с любовью',
    lead:
      'Семейное дело: выращиваем цветы в Одессе больше десяти лет — часть в своих теплицах, ' +
      'часть докупаем для композиций, которых требует сезон. Каждый букет срезаем, поим и ' +
      'собираем руками в тот же день, когда он едет к вам.',
    cta: 'Купить сейчас',
    statValue: 'Каждый день',
    statLabel: 'Доставка по Одессе, без выходных',
    heroAlt: 'Букет розовых и белых роз',
    quickBuyTitle: 'Букеты из нашей мастерской',
    quickBuyAll: 'Все цветы',
    quickBuyNote: 'Одно касание — и букет в корзине. Оформление на одном экране.',
    occasionTitle: 'Цветы на любой случай',
    occasionNote: 'Скажите, по какому поводу, а мы подскажем, что сейчас лучше всего.',
    galleryTitle: 'Из мастерской',
    galleryAlt: 'Фото из мастерской',
    reviewPrev: 'Назад',
    reviewPrevLabel: 'Предыдущий отзыв',
    reviewNext: 'Дальше',
    reviewNextLabel: 'Следующий отзыв',
    reviewsAll: 'Все отзывы',
    newsTitle: 'Десять процентов скидки на первый букет',
    newsBody:
      'Оставьте эл. почту — и получите промокод на скидку 10% на первый заказ. ' +
      'Без рассылок: адрес нужен только для того, чтобы привязать к нему код.',
    newsEmailLabel: 'Эл. почта',
    newsCta: 'Получить код',
    newsSending: 'Отправляем…',
    newsSent: 'Спасибо — код {code} уже в пути.',
    newsNote: 'Код сработает, только если в заказе указать ту же эл. почту.',
    newsFailed: 'Не удалось отправить код. Попробуйте ещё раз через минуту.',
  },
  shop: {
    h1: 'Купить цветы в Одессе',
    intro:
      'Всё, что мастерская делает на этой неделе — цветы в розницу и готовые букеты. Сузьте поиск или назовите повод, и мы соберём сами.',
    sortLabel: 'Сортировка',
    sortPopular: 'По популярности',
    sortNewest: 'Самые новые',
    sortPriceAsc: 'Цена: от низкой',
    sortPriceDesc: 'Цена: от высокой',
    categoryLabel: 'Категория',
    upTo: 'До {price}',
    reset: 'Сбросить фильтры',
  },
  product: {
    zoomHint: 'Наведите на фото, чтобы увеличить',
    addToCart: 'В корзину',
    save: 'Сохранить',
    saved: 'Сохранено ♥',
    saveAria: 'Сохранить: {name}',
    unsaveAria: 'Убрать из сохранённых: {name}',
    tabDescription: 'Описание',
    tabCare: 'Уход',
    sizeLabel: 'Размер',
    colorLabel: 'Цвет',
    resetColor: 'Сбросить',
    relatedTitle: 'Вам также может понравиться',
    moveToCart: 'Перенести в корзину',
    removeSaved: 'Удалить',
    loading: 'Загружаем букет',
    titleSuffix: 'купить в Одессе',
    singleSuffix: 'поштучно',
    metaFrom: 'от {price}',
    metaDelivery: 'Доставка по Одессе в день заказа.',
  },
  category: {
    titleSuffix: 'купить в Одессе с доставкой',
    h1Suffix: 'с доставкой по Одессе',
    metaDescription:
      '{name} в Одессе — {count} {range}. Доставка в день заказа, бесплатно от {free}.',
    rangeMany: 'от {min} до {max}',
    rangeOne: 'за {price}',
    intro:
      'Сейчас в разделе «{name}» — {count} {range}. Доставляем по Одессе в день заказа, если цветы ' +
      'есть в наличии; стоимость зависит от района, а от {free} — бесплатно.',
    deliveryLink: 'Условия и цены доставки',
    faqTitle: 'Частые вопросы',
  },
  cart: {
    drawerTitle: 'Ваша корзина',
    seasonNote:
      'Цветы сезонные, поэтому некоторых может не быть в наличии. Тогда мы заменим их на равноценные по цвету и стилю — букет может немного отличаться от фото. О существенной замене предупредим заранее.',
    close: 'Закрыть',
    closeCart: 'Закрыть корзину',
    emptyA: 'Здесь пока пусто.',
    emptyB: 'На этой неделе очень хороши пионы.',
    sum: 'Сумма',
    checkout: 'Оформить',
    perUnit: '/ шт.',
    unit: 'шт.',
    less: 'Меньше',
    more: 'Больше',
    remove: 'Удалить',
    stepperAria: '{action}: {name}',
    removeAria: 'Удалить: {name}',
    summaryTitle: 'Итого к оплате',
    delivery: 'Доставка',
    free: 'Бесплатно',
    promoRow: 'Промокод',
    toPay: 'К оплате',
    promoPlaceholder: 'Промокод',
    apply: 'Применить',
    promoNone: 'Попробуйте {code} — десять процентов скидки.',
    promoApplied: '{code} применён.',
    promoRejected: 'Такой код не распознан.',
    goCheckout: 'Перейти к оформлению',
    pickup: 'Самовывоз',
  },
  checkout: {
    metaTitle: 'Оформление — MIG Flowers',
    crumb: 'Оформление',
    h1: 'Оформление',
    noteGuest: 'Оформление без регистрации. Без аккаунта, без пароля, на одном экране.',
    noteContact: 'Наш менеджер свяжется с вами в Telegram/WhatsApp/Viber, а если нет — на email.',
    noteLarge: 'Для заказа больших композиций уточните наличие у менеджера по телефону {phone}.',
    methodLabel: 'Способ получения',
    whenLabel: 'Когда доставить',
    whereLabel: 'Куда доставить',
    paymentLabel: 'Оплата',
    pickupAt: 'Заберёте сами из мастерской: {address}',
    dateLabel: 'Дата доставки',
    dateMissing: 'Выберите дату доставки.',
    quote: 'Уточните у менеджера',
    name: 'Ваше имя',
    phone: 'Ваш телефон',
    email: 'Эл. почта',
    address: 'Улица и дом',
    contactsLabel: 'Ваши контакты',
    contactsNote: 'По вопросам заказа мы связываемся только с вами.',
    recipientLabel: 'Кому букет',
    forSelf: 'Для себя',
    forOther: 'Для другого человека',
    recipientName: 'Имя получателя',
    recipientPhone: 'Телефон получателя',
    recipientNote:
      'Получателю позвонит только курьер — чтобы передать букет. Все вопросы по заказу мы решаем с вами.',
    recipientMissing: 'Укажите имя и телефон получателя.',
    addCard: 'Добавить открытку (+{fee})',
    cardText: 'Текст открытки',
    commentLabel: 'Комментарий к заказу (по желанию)',
    promoLabel: 'Промокод (по желанию)',
    summaryTitle: 'Итого к оплате',
    delivery: 'Доставка',
    free: 'Бесплатно',
    cardRow: 'Открытка',
    toPay: 'К оплате',
    empty: 'Здесь пока пусто.',
    submitting: 'Отправляем…',
    pay: 'Оплатить заказ',
    confirm: 'Подтвердить заказ',
    agree: 'Оформляя заказ, вы соглашаетесь с {terms} и {returns}.',
    agreeTerms: 'условиями пользования',
    agreeReturns: 'условиями обмена и возврата',
    failed: 'Не удалось отправить заказ. Попробуйте ещё раз.',
    methodDelivery: 'Доставка',
    methodTakeaway: 'Самовывоз',
    slotToday: 'Сегодня',
    slotTomorrow: 'Завтра утром',
    slotPick: 'Выбрать дату',
    payCard: 'Перевод на карту',
    payOnline: 'Онлайн оплата',
    payOnSite: 'Оплата на месте',
  },
  error: {
    title: 'Что-то пошло не так',
    body: 'Страница не загрузилась — чаще всего это проходит за минуту. Попробуйте ещё раз или позвоните нам, и мы примем заказ вручную.',
    retry: 'Попробовать ещё раз',
    shop: 'В магазин',
  },
  confirmed: {
    metaTitle: 'Заказ принят — MIG Flowers',
    h1: 'Заказ принят',
    tail: 'Флорист пришлёт фото готового букета, прежде чем он уедет из мастерской.',
    tailPickup: 'Флорист пришлёт фото букета, как только он будет готов к выдаче в мастерской.',
    cta: 'Смотреть дальше',
  },
  orderStatus: {
    metaTitle: 'Статус заказа — MIG Flowers',
    crumb: 'Статус заказа',
    numberLabel: 'Номер заказа',
    itemsTitle: 'Ваш заказ',
    loading: 'Проверяем статус заказа…',
    errorTitle: 'Не удалось проверить заказ',
    errorBody:
      'Возможно, ссылка неполная или наш сервис сейчас не отвечает. Попробуйте ещё раз, а если не поможет — позвоните на {phone}, и мы посмотрим вручную.',
    retry: 'Попробовать ещё раз',
    paidTitle: 'Оплата получена',
    paidBody:
      'Заказ уже в работе. Флорист пришлёт фото готового букета, прежде чем он уедет из мастерской.',
    pendingTitle: 'Заказ принят',
    pendingBody:
      'Оплата ещё не подтверждена. Если вы выбрали перевод на карту или оплату на месте, так и должно быть — менеджер свяжется с вами и подскажет, что дальше. Если вы платили картой онлайн, обновите страницу через минуту или позвоните на {phone}.',
    pendingOnlineTitle: 'Ждём подтверждения оплаты',
    pendingOnlineBody:
      'Банк ещё не подтвердил платёж — обычно на это уходит до минуты, и страница обновится сама. Если деньги уже списаны, а статус не изменился, позвоните на {phone}.',
    checking: 'Проверяем оплату…',
    refresh: 'Обновить статус',
    pendingOfflineTitle: 'Заказ принят',
    pendingOfflineBody:
      'Вы выбрали оплату без онлайн-платежа, поэтому заказ ждёт подтверждения от менеджера. Он свяжется с вами, подтвердит наличие цветов и подскажет, как оплатить.',
    failedTitle: 'Оплата не прошла',
    failedBody:
      'Деньги не списаны, заказ не оформлен. Попробуйте оплатить ещё раз или выберите другой способ оплаты — а если это повторится, позвоните на {phone}, и мы оформим заказ вручную.',
    backToCheckout: 'Вернуться к оформлению',
    toShop: 'Смотреть дальше',
  },
  wishlist: {
    metaTitle: 'Сохранённые цветы — MIG Flowers',
    crumb: 'Избранное',
    h1: 'Сохранённые цветы',
    empty: 'Вы ещё ничего не сохранили. Нажмите сердечко на любом букете.',
    toShop: 'В магазин',
    loading: 'Загружаем сохранённое…',
    failed: 'Не удалось загрузить сохранённые букеты. Попробуйте обновить страницу.',
  },
  about: {
    crumb: 'О нас',
    h1: 'Семейная мастерская и теплица, с которой всё начинается',
    p1:
      'Мы — семейное дело: выращиваем и продаём цветы в Одессе больше десяти лет. Часть букета ' +
      'составляют цветы из наших теплиц, а часть докупаем — когда сезон ещё не дал того, что ' +
      'нужно для композиции. В букет идёт только то, за качество чего мы отвечаем.',
    p2:
      'Мастерская стоит на улице Академика Королёва, в Таирово. Ленту до сих пор завязываем вручную, ' +
      'и из неё не выходит ничего, что мы не хотели бы получить сами. Если вы звоните днём, ' +
      'отвечает кто-то из семьи.',
    imageAlt: 'Рабочий стол в мастерской',
  },
  delivery: {
    crumb: 'Доставка и оплата',
    h1: 'Доставка и оплата',
    intro:
      'Мы доставляем по Одессе каждый день, включая воскресенья и праздники. Когда именно ' +
      'привезём — зависит от того, какие цветы есть в наличии, и от погоды; быстрее всего об ' +
      'этом скажет менеджер по телефону.',
    colDistrict: 'Район',
    colPrice: 'Стоимость',
    colTime: 'Время',
    quote: 'Уточните у менеджера',
    freeNote: 'Доставка бесплатная для заказов свыше {amount}.',
    helpBefore: 'Что-то осталось непонятным?',
    helpFaq: 'Прочитайте частые вопросы',
    helpOr: 'или',
    helpContact: 'напишите нам',
  },
  contact: {
    crumb: 'Контакты',
    h1: 'Приходите к нам',
    intro: 'Магазин и мастерская — в одном месте, на Академика Королёва. Заходите прямо с улицы.',
    address: 'Адрес',
    phone: 'Телефон',
    hours: 'Часы работы',
    seller: 'Продавец',
    mapTitle: 'Карта: мастерская на улице Академика Королёва, 22',
    mapOpen: 'Открыть в Google Картах',
    formTitle: 'Написать нам',
    fName: 'Ваше имя',
    fContact: 'Telegram или номер телефона',
    fOrder: 'Номер заказа (если есть)',
    fOrderAria: 'Номер заказа',
    fMessage: 'Чем мы можем помочь?',
    fMessageAria: 'Сообщение',
    send: 'Отправить',
    sending: 'Отправляем…',
    sentTitle: 'Вопрос отправлен',
    sent: 'Он уже у нас в Telegram. Кто-то из нас ответит вам в Telegram или позвонит — обычно в течение часа.',
    sendAnother: 'Написать ещё',
    idle: 'Отвечает кто-то из нас, обычно в течение часа.',
    failed: 'Не удалось отправить. Попробуйте ещё раз или позвоните на {phone}.',
  },
  faq: {
    crumb: 'Вопросы',
    h1: 'Вопросы, которые нам задают',
    moreBefore: 'Не нашли ответа?',
    moreLink: 'Напишите нам',
    moreAfter: '— кто-то из нас ответит, обычно в течение часа.',
  },
  reviews: {
    crumb: 'Отзывы',
    h1: 'Отзывы',
    empty: 'Пока ни одного отзыва. Ваш может стать первым.',
    ratingAria: 'Оценка {n} из 5',
  },
  blog: {
    crumb: 'Журнал',
    h1: 'Журнал',
    intro: 'Что сейчас в сезоне, как сохранить цветы живыми и время от времени — споры о ленте.',
    back: '← Все записи журнала',
  },
  tairove: {
    crumb: 'Цветы в Таирово',
    h1: 'Цветы в Таирово — магазин на Королёва, 22',
    intro:
      'Наша мастерская и магазин — в Таирово, на улице Академика Королёва, 22. Здесь мы собираем все ' +
      'букеты с сайта. Можно зайти и выбрать цветы на месте, забрать букет, заказанный онлайн, или ' +
      'заказать доставку по району.',
    pickupTitle: 'Самовывоз',
    pickup:
      'Оформите заказ на сайте, выберите «Самовывоз» — и заберите букет в магазине. За самовывоз ' +
      'ничего не доплачиваете, а оплатить можно на месте. Часы работы: {hours}.',
    deliveryTitle: 'Доставка по Таирово',
    delivery:
      'Таирово — это Киевский район Одессы: доставка сюда стоит {price}, а для заказов от {free} — ' +
      'бесплатно. Привезём в день заказа, если нужные цветы есть в мастерской.',
    popularTitle: 'Букеты, которые берут чаще всего',
    faq: [
      {
        q: 'Где находится магазин?',
        a: 'Улица Академика Королёва, 22, Таирово, Киевский район Одессы. Заходите прямо с улицы — магазин и мастерская в одном месте.',
      },
      {
        q: 'Можно ли купить цветы без предварительного заказа?',
        a: 'Да, приходите в часы работы: {hours}. Если нужен конкретный букет, лучше закажите его на сайте или позвоните {phone} — подготовим заранее.',
      },
      {
        q: 'Сколько стоит доставка по Таирово?',
        a: '{price}. Для заказов от {free} доставка бесплатная, а самовывоз бесплатный всегда.',
      },
      {
        q: 'Работаете ли вы в выходные?',
        a: 'Да, магазин открыт без выходных: {hours}.',
      },
    ],
  },
  seo: {
    brand: {
      title: 'MIG Flowers — цветочная мастерская в Одессе',
      description: 'Семейная цветочная мастерская в Таирово, Одесса. Букеты с доставкой по городу.',
    },
    home: {
      title: 'Доставка цветов Одесса — купить цветы и букеты | MIG Flowers',
      description:
        'Свежие цветы и букеты в Одессе с доставкой в день заказа. Семейная мастерская на Королёва: срезаем утром, привозим после обеда. Позвоните — скажем, что есть сегодня.',
    },
    shop: {
      title: 'Купить букет в Одессе — каталог цветов с ценами | MIG Flowers',
      description:
        'Каталог букетов и цветов поштучно с ценами: розы, гортензии, хризантемы, авторские букеты. Доставка по Одессе в день заказа, бесплатно от 3 000 ₴.',
    },
    about: {
      title: 'О мастерской — флористы в Одессе | MIG Flowers',
      description:
        'Семейная цветочная мастерская в Таирово, больше 10 лет в Одессе. Собственные теплицы, ручная работа, каждый букет собирает один флорист.',
    },
    delivery: {
      title: 'Условия доставки цветов по Одессе — цены по районам | MIG Flowers',
      description:
        'Доставка цветов по Одессе в день заказа — в зависимости от наличия цветов. Цены по районам, бесплатно от 3 000 ₴. Оплата онлайн, переводом на карту или при самовывозе.',
    },
    contact: {
      title: 'Цветочный магазин в Одессе — контакты | MIG Flowers',
      description:
        'Улица Академика Королёва, 22, Таирово, Одесса. Ежедневно 08:00 – 20:00. Звоните или заходите прямо с улицы — магазин и мастерская в одном месте.',
    },
    faq: {
      title: 'Вопросы о заказе цветов в Одессе | MIG Flowers',
      description:
        'Как заказать букет, сколько идёт доставка по Одессе, что делать, если цветы не понравились — ответы на частые вопросы.',
    },
    reviews: {
      title: 'Отзывы о доставке цветов в Одессе | MIG Flowers',
      description: 'Что пишут о наших букетах и доставке по Одессе те, кто уже заказывал.',
    },
    corporate: {
      title: 'Цветы для бизнеса в Одессе — корпоративные заказы | MIG Flowers',
      description:
        'Оформление офисов, подарки клиентам и партнёрам, цветы на события. Регулярные поставки по Одессе по согласованному графику.',
    },
    blog: {
      title: 'Журнал о цветах — уход и советы | MIG Flowers',
      description:
        'Как ухаживать за букетом, какие цветы дарить на праздник и что цветёт в этом сезоне в Одессе.',
    },
    tairove: {
      title: 'Цветы Таирово, Одесса — магазин на Королёва, 22 | MIG Flowers',
      description:
        'Цветочный магазин в Таирово: ул. Академика Королёва, 22. Букеты и цветы поштучно, самовывоз или доставка по Киевскому району в день заказа. Ежедневно 08:00 – 20:00.',
    },
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = { uk, ru };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

/** Everything a client component may need, minus the SEO strings — those are
    read on the server, and handing them to `DictionaryProvider` would put every
    title and description into the RSC payload of every page. */
export type UiDictionary = Omit<Dictionary, 'seo'>;

export function getUiDictionary(locale: Locale): UiDictionary {
  const { seo: _seo, ...ui } = DICTIONARIES[locale];
  return ui;
}
