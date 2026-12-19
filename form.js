// Форма заказа: тексты на трёх языках, проверка места, события, расчёт цены, отправка на сервис приёма.
(function () {
  var CFG = window.SITE_CONFIG;
  var TYPE_KEYS = ["work", "finance", "family", "relations", "health", "learning", "move", "character", "general"];
  var EV_KEYS = ["marriage", "divorce", "meeting", "child", "death_parent", "death_other", "illness", "accident", "move", "study", "job_start", "job_change", "job_loss", "business", "property", "money", "service", "other"];
  var EV = {
    uk: ["Шлюб / початок спільного життя", "Розлучення / розрив стосунків", "Початок важливих стосунків", "Народження дитини", "Смерть батька або матері", "Смерть іншої близької людини", "Серйозна хвороба / операція", "Травма / аварія", "Переїзд в інше місто чи країну", "Початок або закінчення навчання", "Початок роботи", "Підвищення / зміна посади", "Втрата роботи", "Відкриття / закриття бізнесу", "Купівля або продаж житла", "Різка зміна доходів", "Військова служба / мобілізація", "Інше (опишу словами)"],
    ru: ["Брак / начало совместной жизни", "Развод / разрыв отношений", "Начало важных отношений", "Рождение ребёнка", "Смерть отца или матери", "Смерть другого близкого человека", "Серьёзная болезнь / операция", "Травма / авария", "Переезд в другой город или страну", "Начало или окончание учёбы", "Начало работы", "Повышение / смена должности", "Потеря работы", "Открытие / закрытие бизнеса", "Покупка или продажа жилья", "Резкая смена доходов", "Военная служба / мобилизация", "Другое (опишу словами)"],
    en: ["Marriage / start of living together", "Divorce / end of a relationship", "Start of an important relationship", "Birth of a child", "Death of a father or mother", "Death of another close person", "Serious illness / surgery", "Injury / accident", "Move to another city or country", "Start or end of studies", "Start of a job", "Promotion / change of position", "Loss of a job", "Opening / closing a business", "Buying or selling a home", "Sharp change of income", "Military service / mobilization", "Other (I will describe)"]
  };
  var F = {
    uk: {
      title: "Форма замовлення", lead: "Заповніть форму, і ми відповімо у робочий час. Або замовте через Telegram-бота — анкета там та сама.",
      name: "Ім'я (як до вас звертатися)", date: "Дата народження", time: "Час народження", timeUnknown: "Не знаю точного часу",
      place: "Місце народження (місто, країна)", placeHint: "Почніть вводити назву й оберіть зі списку.", placeOk: "Місце знайдено", placeNone: "Не знайдено — буде надіслано так, як введено.", placeKeep: "Залишити як введено", placeBusy: "Шукаємо…",
      events: "Значущі події життя", eventsHint: "Дати подій допомагають перевірити й уточнити дані, особливо час народження. Бажано 5–10 подій; можна пропустити. Оберіть дату в календарі.",
      evDate: "Дата події", evType: "Тип події", evNote: "Опишіть коротко", evAdd: "+ Додати подію", evRemove: "Видалити",
      types: "Напрями роботи", price: function (n, p) { return "Обрано напрямів: " + n + ". До сплати: " + p + " євро"; }, priceRule: "1–2 напрями — 100 євро, кожен наступний +20 євро.",
      period: "Період прогнозу", periodFrom: "З", periodTo: "По", month: "Місяць", year: "Рік", question: "Конкретні питання (необов'язково)",
      contact: "Як з вами зв'язатися", email: "Email", telegram: "Telegram (нік без @)", contactHint: "Достатньо одного контакту.",
      consent: "Я погоджуюся на обробку моїх даних для виконання замовлення. ", policy: "Політика конфіденційності",
      send: "Надіслати заявку", sending: "Надсилаємо…",
      ok: function (id, p) { return "Дякуємо! Заявку № " + id + " прийнято. Вартість — " + p + " євро. Ми відповімо у робочий час (пн–пт, 10:00–18:00 за київським часом), підтвердимо обсяг і домовимося про оплату."; },
      err: { required: "Заповніть обов'язкові поля.", date: "Перевірте дату народження.", time: "Вкажіть час народження або позначте «Не знаю».", types: "Оберіть хоча б один напрям.", contact: "Вкажіть email або Telegram.", period: "Вкажіть початок і кінець періоду повністю або залиште порожнім.", periodOrder: "Кінець періоду не може бути раніше початку.", consent: "Потрібна згода на обробку даних.", event: "Перевірте дати подій: вони мають бути не раніше народження й не в майбутньому.", limit: "Забагато заявок. Спробуйте завтра.", net: "Не вдалося надіслати. Спробуйте ще раз або замовте через Telegram-бота.", fmt: "Приклад: 15.06.2010, 06.2010 або 2010" }
    },
    ru: {
      title: "Форма заказа", lead: "Заполните форму, и мы ответим в рабочее время. Или закажите через Telegram-бота — анкета там та же.",
      name: "Имя (как к вам обращаться)", date: "Дата рождения", time: "Время рождения", timeUnknown: "Не знаю точного времени",
      place: "Место рождения (город, страна)", placeHint: "Начните вводить название и выберите из списка.", placeOk: "Место найдено", placeNone: "Не найдено — будет отправлено как введено.", placeKeep: "Оставить как введено", placeBusy: "Ищем…",
      events: "Значимые события жизни", eventsHint: "Даты событий помогают проверить и уточнить данные, особенно время рождения. Желательно 5–10 событий; можно пропустить. Выберите дату в календаре.",
      evDate: "Дата события", evType: "Тип события", evNote: "Опишите коротко", evAdd: "+ Добавить событие", evRemove: "Удалить",
      types: "Направления работы", price: function (n, p) { return "Выбрано направлений: " + n + ". К оплате: " + p + " евро"; }, priceRule: "1–2 направления — 100 евро, каждое следующее +20 евро.",
      period: "Период прогноза", periodFrom: "С", periodTo: "По", month: "Месяц", year: "Год", question: "Конкретные вопросы (необязательно)",
      contact: "Как с вами связаться", email: "Email", telegram: "Telegram (ник без @)", contactHint: "Достаточно одного контакта.",
      consent: "Я согласен на обработку моих данных для выполнения заказа. ", policy: "Политика конфиденциальности",
      send: "Отправить заявку", sending: "Отправляем…",
      ok: function (id, p) { return "Спасибо! Заявка № " + id + " принята. Стоимость — " + p + " евро. Мы ответим в рабочее время (пн–пт, 10:00–18:00 по киевскому времени), подтвердим объём и договоримся об оплате."; },
      err: { required: "Заполните обязательные поля.", date: "Проверьте дату рождения.", time: "Укажите время рождения или отметьте «Не знаю».", types: "Выберите хотя бы одно направление.", contact: "Укажите email или Telegram.", period: "Укажите начало и конец периода полностью или оставьте пустым.", periodOrder: "Конец периода не может быть раньше начала.", consent: "Нужно согласие на обработку данных.", event: "Проверьте даты событий: они должны быть не раньше рождения и не в будущем.", limit: "Слишком много заявок. Попробуйте завтра.", net: "Не удалось отправить. Попробуйте ещё раз или закажите через Telegram-бота.", fmt: "Пример: 15.06.2010, 06.2010 или 2010" }
    },
    en: {
      title: "Order form", lead: "Fill in the form and we will reply during working hours. Or order through the Telegram bot; the questions are the same.",
      name: "Name (how we should address you)", date: "Date of birth", time: "Time of birth", timeUnknown: "I don't know the exact time",
      place: "Place of birth (city, country)", placeHint: "Start typing a name and choose from the list.", placeOk: "Place found", placeNone: "Not found; it will be sent as typed.", placeKeep: "Keep as typed", placeBusy: "Searching…",
      events: "Significant life events", eventsHint: "Event dates help to check and refine the data, especially the birth time. 5\u201310 events are best; you may skip. Choose the date in the calendar.",
      evDate: "Event date", evType: "Event type", evNote: "Describe briefly", evAdd: "+ Add an event", evRemove: "Delete",
      types: "Areas of work", price: function (n, p) { return "Areas chosen: " + n + ". To pay: " + p + " euro"; }, priceRule: "1\u20132 areas \u2014 100 euro, each further area +20 euro.",
      period: "Forecast period", periodFrom: "From", periodTo: "To", month: "Month", year: "Year", question: "Specific questions (optional)",
      contact: "How to reach you", email: "Email", telegram: "Telegram (username without @)", contactHint: "One contact is enough.",
      consent: "I agree to the processing of my data to carry out the order. ", policy: "Privacy policy",
      send: "Send the request", sending: "Sending…",
      ok: function (id, p) { return "Thank you! Request No. " + id + " is received. The price is " + p + " euro. We will reply during working hours (Mon\u2013Fri, 10:00\u201318:00 Kyiv time), confirm the scope and agree on payment."; },
      err: { required: "Please fill in the required fields.", date: "Check the date of birth.", time: "Enter the birth time or tick \u201cI don't know\u201d.", types: "Choose at least one area.", contact: "Enter an email or a Telegram username.", period: "Fill in the start and the end of the period, or leave it empty.", periodOrder: "The end of the period cannot be earlier than the start.", consent: "Consent to data processing is required.", event: "Check the event dates: not earlier than birth and not in the future.", limit: "Too many requests. Please try tomorrow.", net: "Could not send. Try again or order through the Telegram bot.", fmt: "Example: 15.06.2010, 06.2010 or 2010" }
    }
  };

  var box = document.getElementById("formBox");
  if (!box) return;
  var lang = "uk", S = { geo: null, rawPlace: "", events: [], timer: null, seq: 0 };

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  function field(key, input, extra) {
    var w = el("div", { "class": "fld" }), l = el("label", { "for": input.id }); l.setAttribute("data-f", key);
    w.appendChild(l); w.appendChild(input); if (extra) w.appendChild(extra); return w;
  }
  var price = function (n) { return 100 + 20 * Math.max(0, n - 2); };

  // --- разметка (строится один раз; подписи обновляются при смене языка) ---
  var form = el("form", { id: "orderForm", novalidate: "novalidate", autocomplete: "off" });
  var h = el("h3"); h.setAttribute("data-f", "title");
  var lead = el("p", { "class": "note" }); lead.setAttribute("data-f", "lead");
  form.appendChild(h); form.appendChild(lead);

  var name = el("input", { id: "f-name", type: "text", maxlength: "100", required: "required" });
  form.appendChild(field("name", name));

  var date = el("input", { id: "f-date", type: "date", min: "1900-01-01", required: "required" });
  date.max = new Date().toISOString().slice(0, 10);
  var time = el("input", { id: "f-time", type: "time" });
  var unk = el("input", { id: "f-unk", type: "checkbox" });
  var unkL = el("label", { "class": "chk", "for": "f-unk" }); unkL.appendChild(unk); var unkT = el("span"); unkT.setAttribute("data-f", "timeUnknown"); unkL.appendChild(unkT);
  date.addEventListener("change", function () { S.events.forEach(function (r) { r._f.d.min = date.value || "1900-01-01"; }); });
  unk.addEventListener("change", function () { time.disabled = unk.checked; if (unk.checked) time.value = ""; });
  var row = el("div", { "class": "row2" });
  row.appendChild(field("date", date)); var tw = field("time", time); tw.appendChild(unkL); row.appendChild(tw);
  form.appendChild(row);

  var place = el("input", { id: "f-place", type: "text", maxlength: "150", required: "required" });
  var sug = el("div", { "class": "sug", "aria-live": "polite" });
  var pst = el("p", { "class": "note pst" });
  var pw = field("place", place); pw.appendChild(sug); pw.appendChild(pst); var ph = el("p", { "class": "note" }); ph.setAttribute("data-f", "placeHint"); pw.appendChild(ph);
  form.appendChild(pw);
  function pstate(key) { pst.setAttribute("data-f", key || ""); pst.textContent = key ? F[lang][key] : ""; pst.hidden = !key; }
  function pickPlace(p) { S.geo = p; place.value = p.label; sug.textContent = ""; pstate("placeOk"); }
  place.addEventListener("input", function () {
    S.geo = null; sug.textContent = ""; pstate("");
    clearTimeout(S.timer);
    var q = place.value.trim();
    if (q.length < 3) return;
    S.timer = setTimeout(function () {
      var my = ++S.seq; pstate("placeBusy");
      fetch(CFG.api + "/api/place?" + new URLSearchParams({ q: q, lang: lang }))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (my !== S.seq) return;
          sug.textContent = ""; pstate("");
          (d.places || []).forEach(function (p) {
            var b = el("button", { type: "button", "class": "opt" }, p.label); b.addEventListener("click", function () { pickPlace(p); }); sug.appendChild(b);
          });
          if (!d.places || !d.places.length) pstate("placeNone");
          else { var k = el("button", { type: "button", "class": "opt keep" }); k.setAttribute("data-f", "placeKeep"); k.textContent = F[lang].placeKeep; k.addEventListener("click", function () { sug.textContent = ""; }); sug.appendChild(k); }
        })
        .catch(function () { if (my === S.seq) { sug.textContent = ""; pstate("placeNone"); } });
    }, 500);
  });
  pstate("");

  // события жизни
  var evBox = el("fieldset", { "class": "grp" }), evLeg = el("legend"); evLeg.setAttribute("data-f", "events");
  var evHint = el("p", { "class": "note" }); evHint.setAttribute("data-f", "eventsHint");
  var evList = el("div", { "class": "evs" });
  var evAdd = el("button", { type: "button", "class": "btn small ghost" }); evAdd.setAttribute("data-f", "evAdd");
  evBox.appendChild(evLeg); evBox.appendChild(evHint); evBox.appendChild(evList); evBox.appendChild(evAdd); form.appendChild(evBox);
  function addEvent() {
    if (S.events.length >= 15) return;
    var r = el("div", { "class": "ev" });
    var d = el("input", { type: "date", "class": "ev-d", min: date.value || "1900-01-01", max: date.max });
    var t = el("select", { "class": "ev-t" });
    var n = el("input", { type: "text", maxlength: "120", "class": "ev-n" }); n.hidden = true;
    var x = el("button", { type: "button", "class": "ev-x" }); x.setAttribute("data-f", "evRemove");
    t.addEventListener("change", function () { n.hidden = t.value !== "other"; });
    x.addEventListener("click", function () { r.remove(); S.events = S.events.filter(function (e) { return e !== r; }); });
    r.appendChild(d); r.appendChild(t); r.appendChild(n); r.appendChild(x);
    r._f = { d: d, t: t, n: n }; evList.appendChild(r); S.events.push(r); fillLabels();
  }
  evAdd.addEventListener("click", addEvent);

  // направления и цена
  var tBox = el("fieldset", { "class": "grp" }), tLeg = el("legend"); tLeg.setAttribute("data-f", "types");
  var tList = el("div", { "class": "tlist" }), tBoxes = [];
  TYPE_KEYS.forEach(function (k) {
    var l = el("label", { "class": "chk" }), c = el("input", { type: "checkbox", value: k }), s = el("span");
    c.addEventListener("change", showPrice); l.appendChild(c); l.appendChild(s); tList.appendChild(l); tBoxes.push({ c: c, s: s });
  });
  var rule = el("p", { "class": "note" }); rule.setAttribute("data-f", "priceRule");
  var priceOut = el("p", { "class": "price", "aria-live": "polite" });
  tBox.appendChild(tLeg); tBox.appendChild(tList); tBox.appendChild(rule); tBox.appendChild(priceOut); form.appendChild(tBox);
  function chosen() { return tBoxes.filter(function (b) { return b.c.checked; }).map(function (b) { return b.c.value; }); }
  function showPrice() { var n = chosen().length; priceOut.textContent = F[lang].price(n, price(n)); }

    var question = el("textarea", { id: "f-q", rows: "3", maxlength: "1500" });
  var pBox = el("div", { "class": "fld" }), pLab = el("label"); pLab.setAttribute("data-f", "period"); pBox.appendChild(pLab);
  var pRow = el("div", { "class": "prow" }), PS = {};
  [["from", "periodFrom"], ["to", "periodTo"]].forEach(function (x) {
    var w = el("span", { "class": "pl" }); w.setAttribute("data-f", x[1]);
    var m = el("select", { id: "f-p" + x[0] + "-m", "aria-label": "month" }), y = el("select", { id: "f-p" + x[0] + "-y", "aria-label": "year" });
    PS[x[0]] = { m: m, y: y }; pRow.appendChild(w); pRow.appendChild(m); pRow.appendChild(y);
  });
  pBox.appendChild(pRow); form.appendChild(pBox); form.appendChild(field("question", question));
  function fillPeriod() {
    var t = F[lang], cy = new Date().getFullYear();
    ["from", "to"].forEach(function (k) {
      var m = PS[k].m, y = PS[k].y, mv = m.value, yv = y.value;
      m.textContent = ""; y.textContent = "";
      m.appendChild(el("option", { value: "" }, t.month)); y.appendChild(el("option", { value: "" }, t.year));
      for (var i = 0; i < 12; i++) m.appendChild(el("option", { value: String(i + 1) }, new Date(2000, i, 1).toLocaleString({ uk: "uk-UA", ru: "ru-RU", en: "en-GB" }[lang], { month: "long" })));
      for (var j = cy - 1; j <= cy + 10; j++) y.appendChild(el("option", { value: String(j) }, String(j)));
      m.value = mv; y.value = yv;
    });
  }

  var cBox = el("fieldset", { "class": "grp" }), cLeg = el("legend"); cLeg.setAttribute("data-f", "contact");
  var email = el("input", { id: "f-email", type: "email", maxlength: "120", autocomplete: "email" });
  var tgram = el("input", { id: "f-tg", type: "text", maxlength: "33" });
  var cH = el("p", { "class": "note" }); cH.setAttribute("data-f", "contactHint");
  var row3 = el("div", { "class": "row2" }); row3.appendChild(field("email", email)); row3.appendChild(field("telegram", tgram));
  cBox.appendChild(cLeg); cBox.appendChild(row3); cBox.appendChild(cH); form.appendChild(cBox);

  var hp = el("input", { type: "text", name: "website", tabindex: "-1", autocomplete: "off", "aria-hidden": "true", "class": "hp" });
  form.appendChild(hp);

  var consent = el("input", { id: "f-consent", type: "checkbox" });
  var cl = el("label", { "class": "chk consent", "for": "f-consent" }); cl.appendChild(consent);
  var cs = el("span"), cT = el("span"); cT.setAttribute("data-f", "consent"); var pol = el("a", { href: "#privacy" }); pol.setAttribute("data-f", "policy");
  cs.appendChild(cT); cs.appendChild(pol); cl.appendChild(cs); form.appendChild(cl);

  var msg = el("p", { "class": "msg", role: "status", "aria-live": "polite" });
  var send = el("button", { type: "submit", "class": "btn" }); send.setAttribute("data-f", "send");
  form.appendChild(msg); form.appendChild(send);
  box.appendChild(form);

  function fillLabels() {
    var t = F[lang];
    box.querySelectorAll("[data-f]").forEach(function (n) {
      var k = n.getAttribute("data-f"); if (k && typeof t[k] === "string") n.textContent = t[k];
    });
    tBoxes.forEach(function (b, i) { b.s.textContent = window.I18N[lang].orderTypes[i]; });
    S.events.forEach(function (r) {
      var cur = r._f.t.value; r._f.t.textContent = "";
      EV_KEYS.forEach(function (k, i) { var o = el("option", { value: k }, EV[lang][i]); r._f.t.appendChild(o); });
      if (cur) r._f.t.value = cur;
      r._f.d.title = t.evDate; r._f.n.placeholder = t.evNote;
    });
    fillPeriod(); showPrice();
  }

  // --- проверка и отправка ---
  function pad(n) { return String(n).padStart(2, "0"); }
  function fail(key) { msg.className = "msg bad"; msg.textContent = F[lang].err[key]; return false; }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var t = F[lang];
    if (!name.value.trim() || !place.value.trim()) return fail("required");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date.value)) return fail("date");
    var bp = date.value.split("-").map(Number);
    if (bp[0] < 1900 || date.value > date.max) return fail("date");
    if (!unk.checked && !/^\d{2}:\d{2}$/.test(time.value)) return fail("time");
    var evs = [];
    for (var i = 0; i < S.events.length; i++) {
      var f = S.events[i]._f; if (!f.d.value.trim()) continue;
      var ev = f.d.value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ev) || ev < date.value || ev > date.max) return fail("event");
      evs.push({ date: ev.slice(8) + "." + ev.slice(5, 7) + "." + ev.slice(0, 4), type: f.t.value, note: f.t.value === "other" ? f.n.value.trim() : "" });
    }
    var pfm = PS.from.m.value, pfy = PS.from.y.value, ptm = PS.to.m.value, pty = PS.to.y.value, periodStr = "";
    if (pfm || pfy || ptm || pty) {
      if (!(pfm && pfy && ptm && pty)) return fail("period");
      if (+pty * 12 + +ptm < +pfy * 12 + +pfm) return fail("periodOrder");
      periodStr = pad(+pfm) + "." + pfy + " \u2013 " + pad(+ptm) + "." + pty;
    }
    var types = chosen(); if (!types.length) return fail("types");
    var em = email.value.trim(), tgv = tgram.value.trim().replace(/^@/, "");
    var emOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em), tgOk = /^[A-Za-z0-9_]{5,32}$/.test(tgv);
    if (!emOk && !tgOk) return fail("contact");
    if (!consent.checked) return fail("consent");

    var body = {
      consent: true, website: hp.value, lang: lang, name: name.value.trim(),
      date: pad(bp[2]) + "." + pad(bp[1]) + "." + bp[0], time: unk.checked ? "" : time.value, timeUnknown: unk.checked,
      place: place.value.trim(), placeGeo: S.geo, events: evs, types: types,
      period: periodStr, question: question.value.trim(), email: emOk ? em : "", telegram: tgOk ? tgv : ""
    };
    send.disabled = true; send.textContent = t.sending; msg.className = "msg"; msg.textContent = "";
    fetch(CFG.api + "/api/form", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (r) {
        if (r.j && r.j.ok) {
          form.reset(); S.events.forEach(function (e) { e.remove(); }); S.events = []; S.geo = null; sug.textContent = ""; pstate(""); time.disabled = false; showPrice();
          msg.className = "msg good"; msg.textContent = t.ok(r.j.id, r.j.price || price(types.length));
        } else fail(r.s === 429 ? "limit" : r.j && r.j.error === "consent" ? "consent" : "net");
      })
      .catch(function () { fail("net"); })
      .then(function () { send.disabled = false; send.textContent = F[lang].send; });
  });

  window.renderForm = function (l) { lang = l; fillLabels(); pstate(pst.getAttribute("data-f") || ""); if (msg.className.indexOf("bad") > -1) msg.textContent = ""; };
  window.renderForm("uk");
})();
