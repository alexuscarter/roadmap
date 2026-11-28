"use strict";

const cards = document.querySelectorAll(".card");

const makeCounter = (start) => {
  let count = start;
  return {
    add() {
      count++;
    },
    subtract() {
      count = Math.max(0, count - 1);
    },
    reset() {
      count = 0;
    },
    getCount() {
      return count;
    },
  };
};

cards.forEach((card) => {
  const countEl = card.querySelector(".count");
  const addBtn = card.querySelector(".add-button");
  const startCount = Number(countEl.textContent);
  const counter = makeCounter(startCount);

  addBtn.addEventListener("click", () => {
    counter.add();
    countEl.textContent = counter.getCount();
  });
});
