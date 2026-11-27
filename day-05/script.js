"use strict";

let expenses = [];
let currentCategory = "All";
const shownTotal = document.querySelector(".shown-total");
const overallTotal = document.querySelector("#overall-total");
const expenseForm = document.querySelector("#expense-form");
const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const expenseList = document.querySelector("#expense-list");
const emptyState = document.querySelector("#empty-state");
const filterChips = document.querySelectorAll(".filter-chip");
const itemCount = document.querySelector("#item-count");
const shownLabel = document.querySelector("#shown-label");
const emptyTitle = document.querySelector("#empty-title");

const render = () => {
  const categoryTotals = expenses.reduce(
    (totals, item) => {
      totals[item.category] += item.amount;

      return totals;
    },
    { Food: 0, Transport: 0, Bills: 0, Fun: 0, Other: 0 },
  );

  for (const category in categoryTotals) {
    document.querySelector(`[data-category="${category}"]`).textContent =
      `$${categoryTotals[category].toFixed(2)}`;
  }

  const shownExpenses = expenses.filter(
    (item) => item.category === currentCategory || currentCategory === "All",
  );

  if (shownExpenses.length > 0) {
    emptyState.hidden = true;
  } else {
    emptyState.hidden = false;
  }
  const elements = shownExpenses.map((item) => {
    return `
    <li class="expense">
      <div class="expense-text">
        <p class="expense-name">${item.description}</p>
        <span class="expense-tag">${item.category}</span>
      </div>
      <p class="expense-amount">$${item.amount.toFixed(2)}</p>
    </li>`;
  });
  expenseList.innerHTML = elements.join("");

  // the purple card

  const total = expenses.reduce((sum, item) => {
    return sum + item.amount;
  }, 0);

  overallTotal.textContent = `$${total.toFixed(2)}`;

  // the expense card

  const totalShown = shownExpenses.reduce((sum, item) => {
    return sum + item.amount;
  }, 0);

  shownTotal.textContent = `$${totalShown.toFixed(2)}`;

  itemCount.textContent =
    shownExpenses.length === 1
      ? `${shownExpenses.length} item`
      : `${shownExpenses.length} items`;

  shownLabel.textContent =
    currentCategory === "All"
      ? "Total shown"
      : `Total shown · ${currentCategory}`;

  emptyTitle.textContent =
    currentCategory === "All"
      ? "No expenses yet"
      : `No ${currentCategory} expenses yet`;

  /////////////end of render function///////////////
};

////////////////////////////////////////////////////
//event listeners

expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const expenseItem = {
    description: description.value,
    amount: Number(amount.value),
    category: category.value,
  };
  expenses.push(expenseItem);
  expenseForm.reset();
  render();
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((label) => {
      label.setAttribute("aria-pressed", "false");
    });
    chip.setAttribute("aria-pressed", "true");
    currentCategory = chip.dataset.filter;

    render();
  });
});

render();
