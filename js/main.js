"use strict";
document.documentElement.classList.add("js");
// A native button keeps keyboard activation and focus behavior predictable.
const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.querySelectorAll("a").forEach((link) => {
      link.removeAttribute("aria-current");
    });
    event.target.closest("a").setAttribute("aria-current", "location");
    toggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  }
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    toggle.getAttribute("aria-expanded") === "true"
  ) {
    toggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
    toggle.focus();
  }
});
// The source design supplies a description only for BA100K. Do not invent specifications.
const description = document.querySelector("#model-description");
const originalDescription = description.innerHTML;
document.querySelectorAll("[data-model]").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll("[data-model]")
      .forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
    document.querySelector("#model-title").textContent = button.dataset.model;
    description.innerHTML =
      button.dataset.model === "BA100K D193"
        ? originalDescription
        : '<p>Подробные характеристики этой модели уточняйте у специалистов по телефону <a href="tel:88006001505">8 800 600-15-05</a>.</p>';
    document.querySelector("#model-image").hidden =
      button.dataset.model !== "BA100K D193";
  });
});
document.querySelectorAll(".demo-form").forEach((form) => {
  form.querySelector('[type="submit"]').disabled = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector(".form-status").textContent =
      "Форма заполнена корректно. Это учебная демонстрация: данные не отправлены. Свяжитесь с компанией по телефону или электронной почте.";
  });
});
