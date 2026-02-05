const input = document.querySelector("#taskInput");
const addbtn = document.querySelector("#addBtn");
const tasklist = document.querySelector("#taskList");
addbtn.addEventListener("click", addTodo);
function addTodo() {
    const todoText = input.value.trim();
    if (todoText === "")
        return;
    const li = document.createElement("li");
    li.innerText = todoText;
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "&#10060;";
    li.appendChild(deleteBtn);
    tasklist.appendChild(li);
    input.value = "";
    saveTasks();
}
tasklist.addEventListener("click", function (e) {
    const target = e.target;
    if (target.tagName === "LI") {
        target.classList.toggle("completed");
    }
    if (target.tagName === "BUTTON") {
        target.parentElement?.remove();
    }
    saveTasks();
});
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent || "",
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerText = task.text;
        if (task.completed) {
            li.classList.add("completed");
        }
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "&#10060;";
        li.appendChild(deleteBtn);
        tasklist.appendChild(li);
    });
}
loadTasks();
export {};
//# sourceMappingURL=script.js.map