// Проверка новостей: node tools/validate_news.js   (код выхода 0 — всё в порядке)
global.window = {};
require("../content.js");
const N = window.NEWS, L = ["uk", "ru", "en"], errs = [];
if (!Array.isArray(N) || !N.length) errs.push("NEWS пуст");
if (N.length > 20) errs.push("записей больше 20: удалить самые старые (в конце массива)");
N.forEach((n, i) => {
  const p = "запись " + (i + 1) + ": ";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(n.date || "")) errs.push(p + "дата");
  if (!["sky", "culture"].includes(n.kind) && !n.test) errs.push(p + "kind должен быть sky или culture");
  L.forEach(l => {
    if (!n.title || !n.title[l] || n.title[l].length > 120) errs.push(p + "title." + l);
    const paras = ((n.text || {})[l] || "").split(/\n\s*\n/).filter(Boolean);
    if (paras.length < 2 || paras.length > 3) errs.push(p + "text." + l + ": нужно 2–3 абзаца, сейчас " + paras.length);
    if (/https?:\/\/|www\./i.test((n.text || {})[l] || "")) errs.push(p + "text." + l + ": ссылок быть не должно");
  });
  if (i > 0 && n.date > N[i - 1].date) errs.push(p + "порядок: новые должны быть сверху");
});
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log("OK, записей:", N.length);
