
const API_URL = "/api/students";

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const message = document.getElementById("message");

const studentId = document.getElementById("studentId");
const registrationNumber = document.getElementById("registrationNumber");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phoneNumber = document.getElementById("phoneNumber");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Display message
function showMessage(text, success = true) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

// READ - Load all students
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        table.replaceChildren();

        students.forEach(student => {
            const row = document.createElement("tr");

            [
                student.registrationNumber,
                student.firstName,
                student.lastName,
                student.email,
                student.phoneNumber
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";
            editButton.addEventListener("click", () => {
                editStudent(student._id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", () => {
                deleteStudent(student._id);
            });

            actions.append(editButton, deleteButton);
            row.appendChild(actions);

            table.appendChild(row);
        });

    } catch (error) {
        showMessage(error.message, false);
    }
}

// CREATE and UPDATE - Submit form
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        registrationNumber: registrationNumber.value.trim(),
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        phoneNumber: phoneNumber.value.trim()
    };

    const id = studentId.value;

    const url = id
        ? `${API_URL}/${id}`
        : API_URL;

    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation failed");
        }

        showMessage(result.message);

        resetForm();
        await loadStudents();

    } catch (error) {
        showMessage(error.message, false);
    }
});

// UPDATE - Get student details for editing
async function editStudent(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        const student = await response.json();

        if (!response.ok) {
            throw new Error(student.message);
        }

        studentId.value = student._id;
        registrationNumber.value = student.registrationNumber;
        firstName.value = student.firstName;
        lastName.value = student.lastName;
        email.value = student.email;
        phoneNumber.value = student.phoneNumber;

        formTitle.textContent = "Update Student";
        submitBtn.textContent = "Update Student";
        cancelBtn.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        showMessage(error.message, false);
    }
}

// DELETE - Remove student
async function deleteStudent(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage(result.message);
        await loadStudents();

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Reset form
function resetForm() {
    form.reset();
    studentId.value = "";

    formTitle.textContent = "Register New Student";
    submitBtn.textContent = "Register Student";
    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", resetForm);

// Load records when page opens
loadStudents();
