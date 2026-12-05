// Backend API URL
const API_URL = "/api/v1/employees";

// Load employees when the page opens
document.addEventListener("DOMContentLoaded", function () {

    loadEmployees();

    // Prevent selecting a future date
    const today = new Date();

    const localDate = today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    document.getElementById("doj").setAttribute("max", localDate);

});

// Name validation: allow only letters and spaces
const nameInput = document.getElementById("empName");

nameInput.addEventListener("input", function () {

    // Remove numbers and special characters
    this.value = this.value.replace(/[^\p{L}\s]/gu, "");

});


// Fetch all employees from Spring Boot
async function loadEmployees() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load employees");
        }

        const employees = await response.json();

        displayEmployees(employees);

    } catch (error) {

        console.error("Error:", error);

        alert("Unable to load employee records. Please check the server.");

    }

}


// Display employees in the HTML table
function displayEmployees(employees) {

    const tableBody = document.getElementById("employeeTableBody");

    tableBody.innerHTML = "";

    let maleCount = 0;
    let femaleCount = 0;

    if (employees.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted">
                    No employee records found.
                </td>
            </tr>
        `;

    }

    employees.forEach(function (employee) {

        if (employee.gender === "Male") {
            maleCount++;
        }

        if (employee.gender === "Female") {
            femaleCount++;
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.empNo}</td>
            <td>${employee.empName}</td>
            <td>${employee.doj}</td>
            <td>${employee.gender}</td>
            <td>₹${Number(employee.bsalary).toLocaleString("en-IN")}</td>
            <td>
                <button type="button"
                        class="btn btn-sm btn-warning"
                        onclick="editEmployee(${employee.empNo})">
                    Edit
                </button>

                <button type="button"
                        class="btn btn-sm btn-danger"
                        onclick="deleteEmployee(${employee.empNo})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });

    // Update dashboard statistics
    document.getElementById("totalEmployees").textContent = employees.length;

    document.getElementById("maleEmployees").textContent = maleCount;

    document.getElementById("femaleEmployees").textContent = femaleCount;

}


// Open Add Employee Form
document.getElementById("addEmployeeBtn").addEventListener("click", function () {

    document.getElementById("employeeForm").reset();

    document.getElementById("empNo").value = "";

    document.getElementById("employeeModalTitle").textContent = "Add Employee";

    const modal = new bootstrap.Modal(
        document.getElementById("employeeModal")
    );

    modal.show();

});


// Save or Update Employee

document.getElementById("employeeForm").addEventListener("submit", async function (event) {

    event.preventDefault();

    const empNo = document.getElementById("empNo").value;

    const empName = document.getElementById("empName").value.trim();

    // Check if name is empty
    if (empName === "") {

        alert("Employee name cannot be empty.");

        return;

    }

    // Validate name: only letters and spaces allowed
    if (!/^[\p{L}\s]+$/u.test(empName)) {

        alert("Employee name must contain only letters and spaces.");

        return;

    }

    const employee = {

        empName: empName,

        doj: document.getElementById("doj").value,

        gender: document.getElementById("gender").value,

        bsalary: Number(document.getElementById("bsalary").value)

    };

    const method = empNo ? "PUT" : "POST";

    const url = empNo ? `${API_URL}/${empNo}` : API_URL;

    try {

        const response = await fetch(url, {

            method: method,

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(employee)

        });

        if (!response.ok) {

            const errorData = await response.json();

            throw new Error(errorData.message || "Unable to save employee");

        }

        alert(empNo ? "Employee updated successfully!" : "Employee added successfully!");

        const modalElement = document.getElementById("employeeModal");

        const modal = bootstrap.Modal.getInstance(modalElement);

        modal.hide();

        loadEmployees();

    } catch (error) {

        alert(error.message);

    }

});


// Edit Employee
async function editEmployee(empNo) {

    try {

        const response = await fetch(`${API_URL}/${empNo}`);

        if (!response.ok) {

            throw new Error("Unable to fetch employee details");

        }

        const employee = await response.json();

        // Fill the form with existing employee details
        document.getElementById("empNo").value = employee.empNo;

        document.getElementById("empName").value = employee.empName;

        document.getElementById("doj").value = employee.doj;

        document.getElementById("gender").value = employee.gender;

        document.getElementById("bsalary").value = employee.bsalary;

        // Change modal title
        document.getElementById("employeeModalTitle").textContent = "Edit Employee";

        // Open modal
        const modal = new bootstrap.Modal(
            document.getElementById("employeeModal")
        );

        modal.show();

    } catch (error) {

        alert(error.message);

    }

}


// Delete Employee
async function deleteEmployee(empNo) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${empNo}`, {
            method: "DELETE"
        });

        if (!response.ok) {

            throw new Error("Unable to delete employee");

        }

        alert("Employee deleted successfully!");

        // Reload employee records
        loadEmployees();

    } catch (error) {

        alert(error.message);

    }

}

// Name Prefix Input Validation

document.getElementById("prefixInput").addEventListener("input", function () {

    // Allow only letters
    this.value = this.value.replace(/[^\p{L}]/gu, "");

});
// Name Prefix Report

document.getElementById("prefixReportBtn").addEventListener("click", async function () {

    const letter = document.getElementById("prefixInput").value.trim();

    // Check empty input
    if (letter === "") {
        alert("Please enter a starting letter.");
        return;
    }

    // Allow only letters and spaces
    if (!/^[\p{L}]+$/u.test(letter)) {
        alert("Please enter only letters.");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/reports/prefix?letter=${encodeURIComponent(letter)}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch prefix report");
        }

        const employees = await response.json();

        displayEmployees(employees);

        if (employees.length === 0) {
            alert("No employees found with this starting letter.");
        }

    } catch (error) {

        alert(error.message);

    }

});


// Experience Report

document.getElementById("experienceReportBtn").addEventListener("click", async function () {

    const years = document.getElementById("experienceInput").value.trim();

    // Check empty input
    if (years === "") {
        alert("Please enter years of experience.");
        return;
    }

    // Check valid whole number
    if (!Number.isInteger(Number(years)) || Number(years) < 0) {
        alert("Experience must be a whole number greater than or equal to 0.");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/reports/experience?years=${encodeURIComponent(years)}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch experience report");
        }

        const employees = await response.json();

        displayEmployees(employees);

        if (employees.length === 0) {
            alert("No employees found for this experience.");
        }

    } catch (error) {

        alert(error.message);

    }

});


// Salary Report

document.getElementById("salaryReportBtn").addEventListener("click", async function () {

    const minSalary = document.getElementById("salaryInput").value.trim();

    // Check empty input
    if (minSalary === "") {
        alert("Please enter a minimum salary.");
        return;
    }

    // Check valid salary
    if (!Number.isFinite(Number(minSalary)) || Number(minSalary) < 0) {
        alert("Salary must be a valid number greater than or equal to 0.");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/reports/salary?minSalary=${encodeURIComponent(minSalary)}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch salary report");
        }

        const employees = await response.json();

        displayEmployees(employees);

        if (employees.length === 0) {
            alert("No employees found with this salary.");
        }

    } catch (error) {

        alert(error.message);

    }

});


// Show All Employees
document.getElementById("showAllBtn").addEventListener("click", function () {

    loadEmployees();

});