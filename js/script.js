const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskTable = document.getElementById("taskTable");

addBtn.addEventListener("click", function () {

    const task = taskInput.value;
    const date = dateInput.value;

    if (task === "" || date === "") {
        alert("Please fill in all fields!");
        return;
    }

    if (taskTable.innerHTML.includes("No task found")) {
        taskTable.innerHTML = "";
    }

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${task}</td>
        <td>${date}</td>
        <td>Pending</td>
        <td>
            <button class="deleteBtn">Delete</button>
        </td>
    `;

    taskTable.appendChild(row);

    taskInput.value = "";
    dateInput.value = "";
});
taskTable.addEventListener("click", function (e) {
    if (e.target.classList.contains("deleteBtn")) {
        e.target.parentElement.parentElement.remove();
    }
});
const deleteAllBtn = document.getElementById("deleteAllBtn");

deleteAllBtn.addEventListener("click", function () {
    taskTable.innerHTML = `
        <tr>
            <td colspan="4">No task found</td>
        </tr>
    `;
});
const filterBtn = document.getElementById("filterBtn");

filterBtn.addEventListener("click", function () {

    const today = new Date().toISOString().split("T")[0];
    const rows = taskTable.querySelectorAll("tr");

    rows.forEach(row => {
        const dateCell = row.children[1];
        if (!dateCell) return;

        const taskDate = dateCell.textContent;

        if (taskDate < today) {
            row.style.backgroundColor = "#7f1d1d"; // merah (overdue)
        } else {
            row.style.backgroundColor = "#065f46"; // hijau (upcoming)
        }
    });
});

