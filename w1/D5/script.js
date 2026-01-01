const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeBtn");


window.onload = function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToList(task));

  let theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀ Light Mode";
  }
};


function addTask() {
  let taskText = taskInput.value.trim();
  if (taskText === "") return;

  addTaskToList(taskText);

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
}


function addTaskToList(text) {
  let li = document.createElement("li");
  li.textContent = text;

  let delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.onclick = function () {
    removeTask(text);
    li.remove();
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
}


function removeTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks = tasks.filter(t => t !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


themeBtn.onclick = function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeBtn.textContent = "☀ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.textContent = "🌙 Dark Mode";
  }
};
