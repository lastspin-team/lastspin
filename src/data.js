// Демонстрационные данные Pizza Bonus.
// В настоящем проекте проверка кода и выбор приза должны выполняться на сервере.
export const PRIZES = [
  { name: "Скидка 10%", detail: "на следующий заказ", icon: "🏷️", label: ["Скидка", "10%"] },
  { name: "Бесплатная пицца", detail: "по условиям акции", icon: "🍕", label: ["Бесплатная", "пицца"] },
  { name: "Скидка 15%", detail: "на следующий заказ", icon: "✨", label: ["Скидка", "15%"] },
  { name: "Ещё одно вращение", detail: "дополнительный шанс", icon: "🎡", label: ["Ещё одно", "вращение"] },
  { name: "Напиток в подарок", detail: "к следующему заказу", icon: "🥤", label: ["Напиток", "в подарок"] },
  { name: "Скидка 5%", detail: "на следующий заказ", icon: "🎁", label: ["Скидка", "5%"] },
  { name: "Бесплатная пицца", detail: "по условиям акции", icon: "🍕", label: ["Бесплатная", "пицца"] },
  { name: "Сюрприз от пиццерии", detail: "специальный бонус", icon: "🎉", label: ["Сюрприз"] }
];

// Тестовые коды. В реальном проекте эти данные нельзя хранить в JavaScript.
export const DEMO_CODES = {
  "DODO-1000": { amount: 1000 },
  "PIZZA-500": { amount: 500 },
  "BONUS-2000": { amount: 2000 }
};

export const PRIZE_STRIP = [
  { n: "01", title: "Скидка 10%", text: "На следующий заказ" },
  { n: "02", title: "Бесплатная пицца", text: "По условиям акции" },
  { n: "03", title: "Скидка 15%", text: "На следующий заказ" },
  { n: "04", title: "Ещё вращение", text: "Дополнительный шанс" }
];

export const DEVELOPERS = [
  { id: "alexey", kicker: "СОЗДАТЕЛЬ 01", name: "Алексей Визгалов" },
  { id: "sergey", kicker: "СОЗДАТЕЛЬ 02", name: "Сергей Хаберев" }
];

export const PAGES = ["wheel", "history", "profile", "about", "contacts"];

export const NAV = [
  { page: "wheel", title: "Колесо" },
  { page: "history", title: "История" },
  { page: "profile", title: "Профиль" },
  { page: "about", title: "О нас" },
  { page: "contacts", title: "Контакты" }
];

export function wordTurns(n) {
  const n10 = n % 10, n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return "вращение";
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return "вращения";
  return "вращений";
}
