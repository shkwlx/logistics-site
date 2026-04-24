// ===== Мобильное меню =====
const burger = document.getElementById("burger");
const mobileNav = document.getElementById("mobileNav");

burger?.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("mobile-nav--open");
  burger.setAttribute("aria-expanded", String(isOpen));
});

// Закрытие меню после клика по ссылке
mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("mobile-nav--open");
    burger.setAttribute("aria-expanded", "false");
  });
});

// ===== Калькулятор стоимости =====
const calcForm = document.getElementById("calcForm");
const moveType = document.getElementById("moveType");
const distance = document.getElementById("distance");
const volume = document.getElementById("volume");
const floor = document.getElementById("floor");
const lift = document.getElementById("lift");
const urgency = document.getElementById("urgency");
const priceOutput = document.getElementById("price");
const priceNote = document.getElementById("priceNote");

// БАЗОВЫЕ ТАРИФЫ: ЗАГЛУШКА
// Позже можно заменить на реальные коэффициенты компании.
function calculatePrice() {
  const base = Number(moveType.value);         // ЗАГЛУШКА: базовая ставка услуги
  const km = Number(distance.value) || 0;
  const m3 = Number(volume.value) || 0;
  const floors = Number(floor.value) || 1;
  const liftCoef = Number(lift.value);
  const urgencyCoef = Number(urgency.value);

  // Формула тоже условная, только как рабочий шаблон.
  const distanceCost = km * 35;
  const volumeCost = m3 * 120;
  const floorCost = Math.max(floors - 1, 0) * 150;

  const total = Math.round((base + distanceCost + volumeCost + floorCost) * liftCoef * urgencyCoef);

  priceOutput.textContent = `${total.toLocaleString("ru-RU")} ₽`;
  priceNote.textContent = "ЗАГЛУШКА: это предварительный расчёт. Реальные тарифы можно подставить позже.";
}

calcForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  calculatePrice();
});

[moveType, distance, volume, floor, lift, urgency].forEach((el) => {
  el?.addEventListener("input", calculatePrice);
  el?.addEventListener("change", calculatePrice);
});

calculatePrice();

// ===== Форма заявки =====
const leadForm = document.getElementById("leadForm");

leadForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  // ЗАГЛУШКА: вместо отправки на сервер показываем простое уведомление.
  alert("Заявка отправлена. Здесь позже можно подключить сервер или CRM.");
  leadForm.reset();
});