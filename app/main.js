// main.js — HomeLedger's entry point: routing, rendering and every control
// on the page. Pages are hash routes (#/dashboard, #/transactions,
// #/budgets, #/goals, #/insights); the nav links are plain anchors, so
// every page is reachable by a link and by typing its address.

import { loadState, saveState, addTransaction, deleteTransaction, setBudgetLimit, addToGoal, addGoal } from "./store.js";
import { renderRoute } from "./views.js";

const state = loadState();
const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll(".nav-link")];

// The search box keeps its text while the page re-renders.
let searchQuery = "";

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  const known = ["dashboard", "transactions", "budgets", "goals", "insights"];
  return known.includes(hash) ? hash : "dashboard";
}

function render() {
  const route = currentRoute();
  app.innerHTML = renderRoute(state, route, searchQuery);
  for (const link of navLinks) {
    const target = link.getAttribute("href").replace(/^#\/?/, "");
    link.classList.toggle("active", target === route);
    if (target === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  const search = document.getElementById("txn-search");
  if (search) {
    search.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      render();
      const again = document.getElementById("txn-search");
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  const addForm = document.getElementById("add-transaction-form");
  if (addForm) {
    addForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(addForm);
      addTransaction(state, {
        date: data.get("date"),
        desc: data.get("desc"),
        category: data.get("category"),
        kind: data.get("kind"),
        amount: data.get("amount"),
      });
      searchQuery = "";
      render();
    });
  }
  const goalForm = document.getElementById("add-goal-form");
  if (goalForm) {
    goalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(goalForm);
      addGoal(state, {
        name: data.get("name"),
        target: data.get("target"),
        saved: data.get("saved"),
        note: data.get("note"),
      });
      render();
    });
  }
  for (const form of document.querySelectorAll(".add-savings-form")) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      addToGoal(state, form.dataset.goalId, data.get("amount"));
      render();
    });
  }
  const monthSelect = document.getElementById("month-select");
  if (monthSelect) {
    monthSelect.addEventListener("change", (event) => {
      state.month = event.target.value;
      saveState(state);
      render();
    });
  }
}

// One delegated handler for the buttons that live inside rendered HTML.
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "delete-transaction") {
    deleteTransaction(state, button.dataset.id);
    render();
  }
  if (button.dataset.action === "save-budget") {
    const input = document.querySelector(`[data-budget-input="${button.dataset.category}"]`);
    if (input && input.value !== "" && Number(input.value) >= 0) {
      setBudgetLimit(state, button.dataset.category, input.value);
      render();
    }
  }
});

window.addEventListener("hashchange", render);
render();
