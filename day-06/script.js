"use strict";

const themeToggle = document.querySelector(".theme-toggle");
let currentTheme =
  JSON.parse(localStorage.getItem("settings"))?.theme ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

const applyTheme = () => {
  document.documentElement.dataset.theme = currentTheme;
  const isPressed = currentTheme === "dark";
  themeToggle.setAttribute("aria-pressed", isPressed);
};

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "light" ? "dark" : "light";

  localStorage.setItem("settings", JSON.stringify({ theme: currentTheme }));

  applyTheme();
});

applyTheme(); // run once
