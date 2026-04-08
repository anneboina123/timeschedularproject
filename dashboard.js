let taskList = document.getElementById("taskList");
let viewSection = document.getElementById("viewSection");

// Login Check
if (!localStorage.getItem("user")) {
    window.location.href = "index.html";
}

window.onload = function () {
    displayTasks();
};

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ADD TASK +
function addTask() {

    let name = document.getElementById("taskName").value;
    let desc = document.getElementById("taskDesc").value;
    let startDate = document.getElementById("taskDate").value;
    let frequency = document.getElementById("frequency").value;
    let endDate = document.getElementById("endDate").value;

    if (name === "" || startDate === "") {
        alert("Enter Task Name and Date");
        return;
    }

    let tasks = getTasks();

    if (frequency !== "" && endDate !== "") {

        let currentDate = new Date(startDate);
        let finalDate = new Date(endDate);

        while (currentDate <= finalDate) {

            tasks.push({
                id: Date.now() + Math.random(),
                name: name,
                description: desc,
                date: currentDate.toISOString().split("T")[0],
                frequency: frequency
            });

            if (frequency === "daily") {
                currentDate.setDate(currentDate.getDate() + 1);
            }
            else if (frequency === "weekly") {
                currentDate.setDate(currentDate.getDate() + 7);
            }
            else if (frequency === "monthly") {
                currentDate.setMonth(currentDate.getMonth() + 1);
            }
        }

    } else {

        tasks.push({
            id: Date.now(),
            name: name,
            description: desc,
            date: startDate,
            frequency: "none"
        });
    }

    saveTasks(tasks);
    displayTasks();
    clearInputs();
}

// DISPLAY TASKS
function displayTasks() {

    taskList.innerHTML = "";
    let tasks = getTasks();

    tasks.forEach(task => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${task.name} (${task.date})</span>
            <div>
                <button onclick="viewTask(${task.id})">View</button>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// VIEW TASK (Detailed Section)
function viewTask(id) {

    let tasks = getTasks();
    let task = tasks.find(t => t.id === id);

    viewSection.style.display = "block";
    viewSection.innerHTML = `
        <h3>Task Details</h3>
        <p><b>Name:</b> ${task.name}</p>
        <p><b>Description:</b> ${task.description}</p>
        <p><b>Date:</b> ${task.date}</p>
        <p><b>Frequency:</b> ${task.frequency}</p>
    `;
}

// EDIT TASK
function editTask(id) {

    let tasks = getTasks();
    let task = tasks.find(t => t.id === id);

    document.getElementById("taskName").value = task.name;
    document.getElementById("taskDesc").value = task.description;
    document.getElementById("taskDate").value = task.date;

    deleteTask(id);
}

// DELETE TASK
function deleteTask(id) {

    let tasks = getTasks();
    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);
    displayTasks();
    viewSection.style.display = "none";
}

function clearInputs() {
    document.getElementById("taskName").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("frequency").value = "";
    document.getElementById("endDate").value = "";
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}
