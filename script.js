
async function addTask() {
    const title = document.getElementById("task").value.trim();

    if (!title) return;

    await fetch("/api/tasks", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title})
    });

    document.getElementById("task").value = "";
    loadTasks();
}

async function loadTasks() {
    const response = await fetch("/api/tasks");
    const tasks = await response.json();

    const list = document.getElementById("list");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title + (task.completed ? " (Completed)" : "");

        li.onclick = async () => {
            await fetch("/api/tasks/" + task.id, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({completed: !task.completed})
            });
            loadTasks();
        };

        list.appendChild(li);
    });
}

loadTasks();
