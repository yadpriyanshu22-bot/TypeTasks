
type TaskStatus = "todo" | "in-progress" | "done";

interface Task {
    id: number;
    title: string;
    status: TaskStatus;
}

function addTask(tasks: Task[], title: string): Task[] {
    const newTask: Task = {
        id: tasks.length > 0
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1,
        title,
        status: "todo"
    };

    return [...tasks, newTask];
}

function completeTask(tasks: Task[], id: number): Task[] {
    return tasks.map(task =>
        task.id === id
            ? { ...task, status: "done" }
            : task
    );
}

function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
    return tasks.filter(task => task.status === status);
}

// Extra operation
function deleteTask(tasks: Task[], id: number): Task[] {
    return tasks.filter(task => task.id !== id);
}
