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
  const minusBtn = card.querySelector(".minus-button");
  const resetBtn = card.querySelector(".reset-button");
  const addBtn = card.querySelector(".add-button");
  const startCount = Number(countEl.textContent);
  const counter = makeCounter(startCount);

  const render = () => {
    const count = counter.getCount();
    countEl.textContent = count;
    minusBtn.disabled = count === 0;
    resetBtn.disabled = count === 0;
  };

  addBtn.addEventListener("click", () => {
    counter.add();
    render();
  });

  minusBtn.addEventListener("click", () => {
    counter.subtract();
    render();
  });

  resetBtn.addEventListener("click", () => {
    counter.reset();
    render();
  });

  render();
});
