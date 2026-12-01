
import {
    type Task,
    type TaskStatus,
    addTask,
    completeTask,
    filterByStatus,
    deleteTask
} from "./model.js";

const titleInput = document.getElementById("title") as HTMLInputElement;
const addButton = document.getElementById("addBtn") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;

const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter");

let tasks: Task[] = [];
let currentFilter: TaskStatus | "all" = "all";

const statusLabels: Record<TaskStatus, string> = {
    "todo": "To Do",
    "in-progress": "In Progress",
    "done": "Completed"
};

function renderTasks(): void {
    taskList.innerHTML = "";

    const visibleTasks = currentFilter === "all"
        ? tasks
        : filterByStatus(tasks, currentFilter);

    if (visibleTasks.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty";
        emptyMessage.textContent = "No tasks found. Add a new task!";
        taskList.appendChild(emptyMessage);
        return;
    }

    visibleTasks.forEach((task: Task) => {
        const li = document.createElement("li");
        li.className = "task-item";

        const info = document.createElement("div");
        info.className = "task-info";

        const taskTitle = document.createElement("p");
        taskTitle.textContent = task.title;

        const status = document.createElement("span");
        status.className = `status status-${task.status}`;
        status.textContent = statusLabels[task.status];

        info.appendChild(taskTitle);
        info.appendChild(status);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        if (task.status !== "done") {
            const completeButton = document.createElement("button");
            completeButton.className = "complete-btn";
            completeButton.textContent = "Complete";

            completeButton.addEventListener("click", () => {
                tasks = completeTask(tasks, task.id);
                renderTasks();
            });

            actions.appendChild(completeButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            tasks = deleteTask(tasks, task.id);
            renderTasks();
        });

        actions.appendChild(deleteButton);

        li.appendChild(info);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}

function handleAddTask(): void {
    const title = titleInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        titleInput.focus();
        return;
    }

    tasks = addTask(tasks, title);

    titleInput.value = "";
    titleInput.focus();

    renderTasks();
}

addButton.addEventListener("click", handleAddTask);

titleInput.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Enter") {
        handleAddTask();
    }
});

filterButtons.forEach((button: HTMLButtonElement) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.status;

        if (
            selectedFilter === "all" ||
            selectedFilter === "todo" ||
            selectedFilter === "in-progress" ||
            selectedFilter === "done"
        ) {
            currentFilter = selectedFilter;
        } else {
            return;
        }

        filterButtons.forEach((filterButton: HTMLButtonElement) => {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");
        renderTasks();
    });
});

renderTasks();
