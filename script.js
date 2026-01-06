const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// afficher les tasks
function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task.text;

        if (task.done) {
            li.classList.add("done");
        }

        li.addEventListener("click", () => {
            task.done = !task.done;
            saveTasks();
        });

        const btn = document.createElement("button");
        btn.textContent = "X";
        btn.className = "delete";
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (input.value.trim() === "") return;

    tasks.push({
        text: input.value,
        done: false
    });

    input.value = "";
    saveTasks();
});

renderTasks();
