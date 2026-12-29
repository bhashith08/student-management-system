
// Get HTML elements

const studentForm = document.getElementById("studentForm");

const studentTableBody =
    document.getElementById("studentTableBody");

const searchStudent =
    document.getElementById("searchStudent");

// Get saved students from Local Storage

let students =
    JSON.parse(localStorage.getItem("students")) || [];

// Save student records

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}

// Update dashboard statistics

function updateStatistics() {

    let total = students.length;

    let active = students.filter(function(student) {
        return (student.status || "Active") === "Active";
    }).length;

    let inactive = total - active;

    document.getElementById("totalStudents").textContent = total;

    document.getElementById("activeStudents").textContent = active;

    document.getElementById("inactiveStudents").textContent = inactive;

}

// Display student records

function displayStudents(searchValue = "") {

    studentTableBody.innerHTML = "";

    students.forEach(function(student, index) {

        let name = student.name || "";
        let roll = student.roll || "";
        let department = student.department || "";
        let email = student.email || "";
        let status = student.status || "Active";

        // Search filter

        if (
            !name.toLowerCase().includes(searchValue) &&
            !roll.toLowerCase().includes(searchValue)
        ) {
            return;
        }

        let row = document.createElement("tr");

        // Student details

        [name, roll, department, email].forEach(function(value) {

            let cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        // Status cell

        let statusCell = document.createElement("td");

        statusCell.textContent = status;

        statusCell.className =
            status === "Active"
            ? "status-active"
            : "status-inactive";

        row.appendChild(statusCell);

        // Actions cell

        let actionCell = document.createElement("td");

        // Edit button

        let editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {

            let newName = prompt("Enter new name:", name);

            if (newName !== null && newName.trim() !== "") {

                students[index].name = newName.trim();

                saveStudents();

                displayStudents(searchStudent.value.toLowerCase().trim());

            }

        });

        // Delete button

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            let confirmDelete = confirm(
                "Are you sure you want to delete this student?"
            );

            if (confirmDelete) {

                students.splice(index, 1);

                saveStudents();

                displayStudents(searchStudent.value.toLowerCase().trim());

            }

        });

        actionCell.appendChild(editButton);

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        studentTableBody.appendChild(row);

    });

    updateStatistics();

}

// Add student

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name =
        document.getElementById("studentName").value.trim();

    let roll =
        document.getElementById("rollNumber").value.trim();

    let department =
        document.getElementById("department").value.trim();

    let email =
        document.getElementById("email").value.trim();

    let status =
        document.getElementById("status").value;

    // Check duplicate roll number

    let duplicate = students.some(function(student) {

        return student.roll.toLowerCase() === roll.toLowerCase();

    });

    if (duplicate) {

        alert("This Roll Number already exists!");

        return;

    }

    // Create student object

    let student = {

        name: name,

        roll: roll,

        department: department,

        email: email,

        status: status

    };

    students.push(student);

    saveStudents();

    studentForm.reset();

    searchStudent.value = "";

    displayStudents();

    alert("Student Added Successfully!");

});

// Search students

searchStudent.addEventListener("input", function() {

    let searchValue = this.value.toLowerCase().trim();

    displayStudents(searchValue);

});

// Sidebar navigation

function showSection(sectionName) {

    document.querySelectorAll(".section").forEach(function(section) {

        section.style.display = "none";

    });

    document.getElementById(sectionName).style.display = "block";

}

// Display saved records when page opens

displayStudents();

// Show dashboard initially

showSection("dashboard");
