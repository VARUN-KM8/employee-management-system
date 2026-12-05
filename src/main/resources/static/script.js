
const API_URL = '/api/v1/employees';

const $ = id => document.getElementById(id);

let employeeModal;

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    employeeModal = new bootstrap.Modal($('employeeModal'));

    loadEmployees();

    const now = new Date();

    $('doj').max =
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
});

// =====================================
// EMPLOYEE NAME VALIDATION
// =====================================

const empNameInput = $('empName');

// Block invalid characters immediately while typing
empNameInput.addEventListener('beforeinput', function(event) {
    if (event.data && /[^a-zA-Z]/.test(event.data)) {
        event.preventDefault();
    }
});

// Also handle pasted text and other input methods
empNameInput.addEventListener('input', function() {
    this.value = this.value.replace(/[^a-zA-Z]/g, '');
});

// =====================================
// GENDER RADIO BUTTON FUNCTIONS
// =====================================

// Get selected gender
function getSelectedGender() {
    return document.querySelector('input[name="gender"]:checked')?.value || '';
}

// Set gender when editing an employee
function setSelectedGender(gender) {
    document.querySelectorAll('input[name="gender"]').forEach(radio => {
        radio.checked = radio.value === gender;
    });
}

// =====================================
// HELPER FUNCTIONS
// =====================================

function escapeHtml(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

function money(v) {
    return '₹' + Number(v || 0).toLocaleString('en-IN', {
        maximumFractionDigits: 2
    });
}

async function request(url, opts = {}) {
    const r = await fetch(url, opts);

    if (!r.ok) {
        let msg = `Request failed (${r.status})`;

        try {
            const j = await r.json();
            msg = j.message || j.error || msg;
        } catch {}

        throw new Error(msg);
    }

    return r.status === 204 ? null : r.json();
}

// =====================================
// LOAD EMPLOYEES
// =====================================

async function loadEmployees() {
    try {
        const list = await request(API_URL);
        displayEmployees(list);
    } catch (e) {
        $('employeeTableBody').innerHTML = `
            <tr>
                <td colspan="6" class="empty-cell">
                    <strong>Couldn't load records</strong><br>
                    ${escapeHtml(e.message)}<br>
                    <button class="btn btn-sm btn-outline-primary mt-2"
                            onclick="loadEmployees()">Try again</button>
                </td>
            </tr>`;
    }
}

// =====================================
// DISPLAY EMPLOYEES
// =====================================

function displayEmployees(list) {
    const body = $('employeeTableBody');

    body.innerHTML = '';

    let m = 0;
    let f = 0;

    list.forEach(e => {
        if (e.gender === 'Male') m++;
        if (e.gender === 'Female') f++;

        const initials = (e.empName || 'E')
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(x => x[0])
            .join('')
            .toUpperCase();

        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>
                <div class="person-cell">
                    <span class="avatar">${escapeHtml(initials)}</span>
                    <div>
                        <strong>${escapeHtml(e.empName)}</strong>
                        <small>Employee #${escapeHtml(e.empNo)}</small>
                    </div>
                </div>
            </td>

            <td>
                <span class="date-text">${escapeHtml(e.doj || '—')}</span>
            </td>

            <td>
                <span class="experience-chip">
                    ${Number(e.experienceYears ?? 0)}
                    ${Number(e.experienceYears ?? 0) === 1 ? 'year' : 'years'}
                </span>
            </td>

            <td>
                <span class="gender-pill ${String(e.gender).toLowerCase()}">
                    ${escapeHtml(e.gender)}
                </span>
            </td>

            <td class="salary-cell">${money(e.bsalary)}</td>

            <td class="text-end action-cell">
                <button class="btn btn-sm btn-edit"
                        onclick="editEmployee(${Number(e.empNo)})">
                    Edit
                </button>

                <button class="btn btn-sm btn-delete"
                        onclick="deleteEmployee(${Number(e.empNo)})">
                    Delete
                </button>
            </td>`;

        body.appendChild(tr);
    });

    if (!list.length) {
        body.innerHTML = `
            <tr>
                <td colspan="6" class="empty-cell">
                    <span class="empty-icon">⌕</span>
                    <strong>No employees found</strong><br>
                    <small>Try another report filter or add a team member.</small>
                </td>
            </tr>`;
    }

    $('totalEmployees').textContent = list.length;
    $('maleEmployees').textContent = m;
    $('femaleEmployees').textContent = f;

    $('tableCount').textContent =
        `${list.length} ${list.length === 1 ? 'record' : 'records'}`;
}

// =====================================
// ADD EMPLOYEE
// =====================================

$('addEmployeeBtn').addEventListener('click', () => {
    $('employeeForm').reset();

    $('empNo').value = '';

    // Clear previously selected gender
    document.querySelectorAll('input[name="gender"]').forEach(radio => {
        radio.checked = false;
    });

    $('employeeModalTitle').textContent = 'Add team member';
    $('saveEmployeeBtn').textContent = 'Create employee';

    employeeModal.show();
});

// =====================================
// SAVE / CREATE / UPDATE EMPLOYEE
// =====================================

$('employeeForm').addEventListener('submit', async ev => {
    ev.preventDefault();

    const id = $('empNo').value;
    const name = $('empName').value;

    // Validate employee name
    if (!/^[a-zA-Z]+$/.test(name)) {
        alert('Employee name must contain only uppercase and lowercase English letters. No spaces or special characters allowed.');
        $('empName').focus();
        return;
    }

    // Get selected radio button gender
    const gender = getSelectedGender();

    if (!gender) {
        alert('Please select a gender.');
        return;
    }

    const payload = {
        empName: name,
        doj: $('doj').value,
        gender: gender,
        bsalary: Number($('bsalary').value)
    };

    try {
        await request(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            }
        );

        employeeModal.hide();

        await loadEmployees();

    } catch (e) {
        alert(e.message);
    }
});

// =====================================
// EDIT EMPLOYEE
// =====================================

async function editEmployee(id) {
    try {
        const e = await request(`${API_URL}/${id}`);

        $('empNo').value = e.empNo;
        $('empName').value = e.empName;
        $('doj').value = e.doj;

        // Select the correct gender radio button
        setSelectedGender(e.gender);

        $('bsalary').value = e.bsalary;

        $('employeeModalTitle').textContent = 'Edit team member';
        $('saveEmployeeBtn').textContent = 'Save changes';

        employeeModal.show();

    } catch (e) {
        alert(e.message);
    }
}

// =====================================
// DELETE EMPLOYEE
// =====================================

async function deleteEmployee(id) {
    if (!confirm(`Delete employee #${id}? This cannot be undone.`)) {
        return;
    }

    try {
        await request(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        await loadEmployees();

    } catch (e) {
        alert(e.message);
    }
}

// =====================================
// NAME PREFIX REPORT
// =====================================

$('prefixInput').addEventListener('input', function() {
    this.value = this.value.replace(/[^a-zA-Z]/g, '');
});

// =====================================
// REPORT FUNCTIONS
// =====================================

async function runReport(path) {
    try {
        const rows = await request(`${API_URL}/reports/${path}`);

        displayEmployees(rows);

        $('employeeRecordsTitle').textContent =
            'Filtered employee directory';

        $('recordsHint').textContent =
            'Showing results for the selected report';

    } catch (e) {
        alert(e.message);
    }
}

// Name report
$('prefixReportBtn').addEventListener('click', () => {
    const v = $('prefixInput').value.trim();

    if (!v) {
        return alert('Enter a name prefix.');
    }

    runReport(`prefix?letter=${encodeURIComponent(v)}`);
});

// Experience report
$('experienceReportBtn').addEventListener('click', () => {
    const v = $('experienceInput').value.trim();

    if (v === '' ||
        !Number.isInteger(Number(v)) ||
        Number(v) < 0) {

        return alert('Enter experience as a whole number (0 or more).');
    }

    runReport(`experience?years=${encodeURIComponent(v)}`);
});

// Salary report
$('salaryReportBtn').addEventListener('click', () => {
    const v = $('salaryInput').value.trim();

    if (v === '' ||
        !Number.isFinite(Number(v)) ||
        Number(v) < 0) {

        return alert('Enter a valid minimum salary.');
    }

    runReport(`salary?minSalary=${encodeURIComponent(v)}`);
});

// Show all employees
$('showAllBtn').addEventListener('click', () => {
    $('employeeRecordsTitle').textContent = 'Employee directory';

    $('recordsHint').textContent =
        'Manage your team and review employee information';

    loadEmployees();
});
