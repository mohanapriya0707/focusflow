
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");

const completedCount = document.getElementById("completedCount");
const progressPercentage = document.getElementById("progressPercentage");
const progressFill = document.getElementById("progressFill");

// =====================================
// 2. DISPLAY TODAY'S DATE
// =====================================

const currentDate = document.getElementById("currentDate");

const today = new Date();

currentDate.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

// =====================================
// 3. LOAD SAVED TASKS
// =====================================

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("focusflowTasks")) || [];
} catch (error) {
    tasks = [];
}

// =====================================
// 4. SAVE TASKS
// =====================================

function saveTasks() {
    localStorage.setItem("focusflowTasks", JSON.stringify(tasks));
}

// =====================================
// 5. DISPLAY TASKS
// =====================================

function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        const message = document.createElement("p");
        message.id = "emptyMessage";
        message.textContent = "No tasks yet. Add your first task!";
        taskList.appendChild(message);
    }

    tasks.forEach(function(task) {

        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        // Task information
        const taskInfo = document.createElement("div");

        const taskName = document.createElement("span");
        taskName.textContent = task.name;

        const priority = document.createElement("small");
        priority.textContent = " | " + task.priority + " Priority";

        taskInfo.appendChild(taskName);
        taskInfo.appendChild(priority);

        // Complete checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark " + task.name + " as completed");

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        taskItem.appendChild(taskInfo);
        taskItem.appendChild(checkbox);
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
    });

    updateProgress();
}

// =====================================
// 6. ADD A NEW TASK
// =====================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        priority: taskPriority.value,
        completed: false,
    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskForm.reset();
});

// =====================================
// 7. UPDATE PROGRESS
// =====================================

function updateProgress() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let percentage = 0;

    if (totalTasks > 0) {
        percentage = Math.round(
            (completedTasks / totalTasks) * 100
        );
    }

    completedCount.textContent =
        completedTasks + " of " + totalTasks + " completed";

    progressPercentage.textContent = percentage + "%";

    progressFill.style.width = percentage + "%";
}

// =====================================
// 8. INITIAL DISPLAY
// =====================================

displayTasks();
