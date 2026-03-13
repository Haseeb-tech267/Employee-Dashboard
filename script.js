// --- 1. Data Loading Logic ---
// Browser check karega: Kya pehle se data hai.
// Agar hai toh JSON.parse karke list banao, nahi toh khali array []
let employees = JSON.parse(localStorage.getItem('myEmpData')) || [];

// DOM Elements
const tableBody = document.getElementById('tableBody');
const empForm = document.getElementById('empForm');
const modal = document.getElementById('modal');

// --- 2. Save To Local Storage ---
// Yeh function hum har baar call karenge jab data change hoga
function syncStorage() {
    localStorage.setItem('myEmpData', JSON.stringify(employees));
}

// --- 3. Table Render Function ---
function renderTable() {
    tableBody.innerHTML = "";
    let active = 0;
    let leave = 0;

    employees.forEach((emp, index) => {
        const isOnline = emp.status === 'Active';
        if(isOnline) active++; else leave++;

        const row = `
            <tr>
                <td><i class="fas fa-user-circle"></i> ${emp.name}</td>
                <td>${emp.role}</td>
                <td><span class="badge ${isOnline ? 'active-badge' : 'leave-badge'}">${emp.status}</span></td>
                <td>
                    <button class="action-btn" onclick="editEmp(${index})"><i class="fas fa-edit"></i></button>
                    <button class="action-btn del-icon" onclick="deleteEmp(${index})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    // Stats Update
    document.getElementById('totalCount').innerText = employees.length.toString().padStart(2, '0');
    document.getElementById('activeCount').innerText = active.toString().padStart(2, '0');
    document.getElementById('leaveCount').innerText = leave.toString().padStart(2, '0');
}

// --- 4. Add / Update Employee ---
empForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('empName').value;
    const role = document.getElementById('empRole').value;
    const status = document.getElementById('empStatus').value;
    const editIndex = document.getElementById('editIndex').value;

    const empObj = { name, role, status };

    if (editIndex === "") {
        // Naya employee add karo
        employees.push(empObj);
    } else {
        // Purana data update karo
        employees[editIndex] = empObj;
    }

    syncStorage(); // LocalStorage mein save kiya
    renderTable(); // Table update ki
    closeModal();
});

// --- 5. Delete Employee ---
function deleteEmp(index) {
    if(confirm("Are you sure")) {
        employees.splice(index, 1); // Array se hataya
        syncStorage(); // LocalStorage update ki
        renderTable(); // Table refresh ki
    }
}

// --- 6. Edit Employee ---
function editEmp(index) {
    const emp = employees[index];
    document.getElementById('empName').value = emp.name;
    document.getElementById('empRole').value = emp.role;
    document.getElementById('empStatus').value = emp.status;
    document.getElementById('editIndex').value = index;
    
    document.getElementById('modalTitle').innerText = "Edit Employee";
    modal.style.display = 'flex';
}

// Modal Helpers
document.getElementById('openModalBtn').onclick = () => {
    empForm.reset();
    document.getElementById('editIndex').value = "";
    document.getElementById('modalTitle').innerText = "Add New Employee";
    modal.style.display = 'flex';
};

function closeModal() { modal.style.display = 'none'; }
document.getElementById('closeModalBtn').onclick = closeModal;

// Sabse pehle table load karo
renderTable();