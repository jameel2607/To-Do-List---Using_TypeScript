interface Task {
  text: string;
  completed: boolean;
}

const input = document.querySelector("#taskInput") as HTMLInputElement;
const addbtn = document.querySelector("#addBtn") as HTMLButtonElement;
const tasklist = document.querySelector("#taskList") as HTMLUListElement;

addbtn.addEventListener("click", addTodo);

function addTodo(): void {
    const todoText = input.value.trim();
    if (todoText === "") return;

    const li: HTMLLIElement = document.createElement("li");
    li.innerText = todoText;

    const deleteBtn: HTMLButtonElement = document.createElement("button");
    deleteBtn.innerHTML = "&#10060;";

    li.appendChild(deleteBtn);
    tasklist.appendChild(li);

    input.value = "";

    saveTasks();
}

tasklist.addEventListener("click", function (e: MouseEvent) {
    const target = e.target as HTMLElement;

    if (target.tagName === "LI") {
        target.classList.toggle("completed");
    }

    if (target.tagName === "BUTTON") {
        target.parentElement?.remove();
    }

    saveTasks();
});

function saveTasks(): void {
    const tasks: Task[] = [];

    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: (li.firstChild as Text).textContent || "",
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(): void {
    const tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");

    tasks.forEach(task => {
        const li: HTMLLIElement = document.createElement("li");
        li.innerText = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        const deleteBtn: HTMLButtonElement = document.createElement("button");
        deleteBtn.innerHTML = "&#10060;";

        li.appendChild(deleteBtn);
        tasklist.appendChild(li);
    });
}

loadTasks();
