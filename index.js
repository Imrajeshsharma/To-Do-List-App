let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks(filter = "all") {
    const list = document.getElementById("myUL");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (
            (filter === "completed" && !task.completed) ||
            (filter === "active" && task.completed)
        ) return;

        const li = document.createElement("li");
        li.className = "todo-item";
        if (task.completed) li.classList.add("completed");
        li.innerHTML = `
            <span onclick="toggleComplete(${index})">${task.text}</span>
            <span class="close" onclick="deleteTask(${index})">\u00D7</span>
            <span class="edit" onclick="editTask(${index})">✏️</span>
        `;
        list.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function newElement() {
    const input = document.getElementById("myInput");
    const inputValue = input.value.trim();
    if (!inputValue) {
        alert("You must write something!");
        return;
    }
    tasks.push({ text: inputValue, completed: false });
    input.value = "";
    renderTasks(currentFilter);
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks(currentFilter);
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks(currentFilter);
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null) {
        tasks[index].text = newText.trim();
        renderTasks(currentFilter);
    }
}

// Filter functionality
let currentFilter = "all";
function filterTasks(filter) {
    currentFilter = filter;
    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.remove("active");
    });
    document
        .querySelector(`.filters button[onclick*="${filter}"]`)
        .classList.add("active");

    renderTasks(filter);
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("dark");
    const themeIcon = document.querySelector(".theme-toggle");
    themeIcon.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

// Enter key to add
document.getElementById("myInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        newElement();
    }
});

// Initial render
renderTasks();
