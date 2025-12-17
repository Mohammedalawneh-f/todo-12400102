// File: js/app.js
// Student: mohammed (12400102)
// To-Do List Assignment – Completed Version

/*
  API ENDPOINTS (already implemented on the server):
  Base URL:
    http://portal.almasar101.com/assignment/api
*/

// ================== CONFIG ==================
const STUDENT_ID = "12400102";
const API_KEY = "nYs43u5f1oGK9";
const API_BASE = "https://portal.almasar101.com/assignment/api";

// ================== DOM ELEMENTS ==================
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const statusDiv = document.getElementById("status");
const list = document.getElementById("task-list");

// ================== STATUS HELPER ==================
function setStatus(message, isError = false) {
  if (!statusDiv) return;
  statusDiv.textContent = message || "";
  statusDiv.style.color = isError ? "#d9363e" : "#666666";
}

// ================== LOAD TASKS ON PAGE LOAD ==================
document.addEventListener("DOMContentLoaded", async function () {
  try {
    setStatus("Loading tasks...");

    const url =
      API_BASE +
      "/get.php?stdid=" +
      encodeURIComponent(STUDENT_ID) +
      "&key=" +
      encodeURIComponent(API_KEY);

    const response = await fetch(url);
    const data = await response.json();

    list.innerHTML = "";

    if (data.tasks && Array.isArray(data.tasks)) {
      data.tasks.forEach(function (task) {
        renderTask(task);
      });
    }

    setStatus("");
  } catch (error) {
    setStatus("Failed to load tasks", true);
  }
});

// ================== ADD NEW TASK ==================
if (form) {
  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const title = input.value.trim();
    if (!title) return;

    try {
      setStatus("Adding task...");

      const url =
        API_BASE +
        "/add.php?stdid=" +
        encodeURIComponent(STUDENT_ID) +
        "&key=" +
        encodeURIComponent(API_KEY);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: title }),
      });

      const data = await response.json();

      if (data.success && data.task) {
        renderTask(data.task);
        input.value = "";
        setStatus("Task added successfully");
      } else {
        setStatus("Could not add task", true);
      }
    } catch (error) {
      setStatus("Error while adding task", true);
    }
  });
}

// ================== RENDER TASK & DELETE ==================
function renderTask(task) {
  const li = document.createElement("li");
  li.className = "task-item";

  const titleSpan = document.createElement("span");
  titleSpan.className = "task-title";
  titleSpan.textContent = task.title;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "task-actions";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "task-delete";
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", async function () {
    if (!confirm("Delete this task?")) return;

    try {
      setStatus("Deleting task...");

      const url =
        API_BASE +
        "/delete.php?stdid=" +
        encodeURIComponent(STUDENT_ID) +
        "&key=" +
        encodeURIComponent(API_KEY) +
        "&id=" +
        encodeURIComponent(task.id);

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        li.remove();
        setStatus("Task deleted");
      } else {
        setStatus("Could not delete task", true);
      }
    } catch (error) {
      setStatus("Error deleting task", true);
    }
  });

  actionsDiv.appendChild(deleteBtn);
  li.appendChild(titleSpan);
  li.appendChild(actionsDiv);
  list.appendChild(li);
}
