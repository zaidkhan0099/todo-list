
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function displayTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.innerHTML = `
      <span>${tasks[i]}</span>
      <div>
        <button class="btn edit" onclick="editTask(${i})">Edit</button>
        <button class="btn delete" onclick="deleteTask(${i})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  }
}


function addTask() {
  let taskInput = document.getElementById("taskInput");
  let task = taskInput.value.trim();
  if (task) {
    tasks.push(task);
    taskInput.value = "";
    saveTasks();
    displayTasks();
  } else {
    alert("Please enter a task!");
  }
}


function editTask(index) {
  let newTask = prompt("Edit your task:", tasks[index]);
  if (newTask !== null && newTask.trim() !== "") {
    tasks[index] = newTask.trim();
    saveTasks();   
    displayTasks();
  }
}


function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();        
  displayTasks();
}


function deleteAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    saveTasks();      
    displayTasks();
  }
}


displayTasks();
