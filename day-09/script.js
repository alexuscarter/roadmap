"use strict";

const form = document.querySelector("#add-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const count = document.querySelector(".count");
const emptyState = document.querySelector("#empty-state");

const createItem = (text) => {
  // your code

  const task = document.createElement("li");
  const labelText = document.createElement("label");
  const input = document.createElement("input");
  const spanText = document.createElement("span");
  const deleteBtn = document.createElement("button");
  task.classList.add("task");
  labelText.classList.add("task-label");
  input.classList.add("task-check");
  input.type = "checkbox";
  spanText.classList.add("task-text");
  spanText.textContent = `${text}`;
  deleteBtn.classList.add("delete");
  deleteBtn.setAttribute("aria-label", `Delete ${text}`);
  deleteBtn.textContent = "×";

  task.appendChild(labelText);
  labelText.appendChild(input);
  labelText.appendChild(spanText);
  task.appendChild(deleteBtn);

  return task;
};

const render = () => {
  //counts the .task rows that are not .is-done
  // and writes "N left"

  const taskRows = document.querySelectorAll(".task");
  const numberLeft = [...taskRows].filter(
    (task) => task.classList.contains("is-done") === false,
  ).length;
  count.textContent = `${numberLeft} left`;

  //shows the empty state when there are no rows at all, and hides it otherwise (hidden = ..., a comparison as a value, like Day 8's disabled)

  emptyState.hidden = taskRows.length === 0 ? false : true;
};

////////////////////////////////////////////
//event listeners

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const trimmedInput = taskInput.value.trim();
  if (!trimmedInput) return;
  taskList.append(createItem(trimmedInput));
  taskInput.value = "";
  render();
});

taskList.addEventListener("click", (e) => {
  const target = e.target;
  if (target.classList.contains("delete")) {
    target.closest(".task").remove();
  }
  render();
});

taskList.addEventListener("change", (e) => {
  const isTicked = e.target.checked;
  e.target.closest(".task").classList.toggle("is-done", isTicked);

  render();
});

render();
