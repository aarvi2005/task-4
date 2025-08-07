function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let taskList = document.getElementById("taskList");

    if (taskList) {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            let li = document.createElement("li");
            li.innerHTML = `
                <span>${task}</span>
                <button class="delete-btn" onclick="removeTask(${index})">Delete</button>
            `;
            taskList.appendChild(li);
        });
    }
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();
    if (task === "") return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    loadTasks();
}

function removeTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

window.onload = loadTasks;
