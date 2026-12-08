
// ==========================================
// HOSPITAL MANAGEMENT SYSTEM
// Frontend JavaScript
// ==========================================

const API = '/api/v1/patients';

const $ = (id) => document.getElementById(id);

let currentPatients = [];

// ==========================================
// Escape HTML to prevent HTML injection
// ==========================================

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, function (char) {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entities[char];
    });
}

// ==========================================
// Display alert messages
// ==========================================

function showAlert(message, type = 'success') {
    $('alertArea').innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show"
             role="alert">

            ${escapeHTML(message)}

            <button type="button"
                    class="btn-close"
                    data-bs-dismiss="alert"
                    aria-label="Close">
            </button>
        </div>
    `;
}

// ==========================================
// Reset patient form
// ==========================================

function resetForm() {
    $('patientForm').reset();

    $('patientId').value = '';
    $('patientName').value = '';
    $('age').value = '';
    $('admissionDate').value = '';
    $('ailment').value = '';
    $('assignedDoctor').value = '';

    document.querySelectorAll('input[name="gender"]').forEach(radio => {
        radio.checked = false;
    });

    $('formTitle').textContent = 'Add Patient';
    $('saveBtn').textContent = 'Save Patient';
    $('saveBtn').disabled = false;
    $('cancelEditBtn').hidden = true;
}

// ==========================================
// Load patients from REST API
// ==========================================

async function loadPatients() {

    const tbody = $('patientTable');

    $('loading').hidden = false;

    tbody.innerHTML = `
        <tr>
            <td colspan="7" class="text-center text-muted py-4">
                Loading records...
            </td>
        </tr>
    `;

    try {

        const response = await fetch(API, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            },
            cache: 'no-store'
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const patients = await response.json();

        if (!Array.isArray(patients)) {
            throw new Error('Invalid patient data received from API.');
        }

        currentPatients = patients;

        displayPatients(currentPatients);
        updateDashboard(currentPatients);
        showDoctorReport();

        console.log('Patients loaded successfully:', currentPatients);

    } catch (error) {

        console.error('Error loading patients:', error);

        currentPatients = [];

        updateDashboard([]);

        $('recordCount').textContent = '0 records';

        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger py-4">
                    Unable to load patient records.
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;

        $('reportOutput').innerHTML = `
            <p class="text-danger">Unable to load report data.</p>
        `;

        showAlert(
            'Unable to load patient records. Please check the application.',
            'danger'
        );

    } finally {

        $('loading').hidden = true;

    }
}

// ==========================================
// Display patient records in table
// ==========================================

function displayPatients(patients) {

    const tbody = $('patientTable');

    $('recordCount').textContent =
        `${patients.length} record${patients.length === 1 ? '' : 's'}`;

    if (patients.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted py-4">
                    No patient records found.
                </td>
            </tr>
        `;

        return;
    }

    tbody.innerHTML = patients.map(patient => `
        <tr>

            <td>${escapeHTML(patient.patientId)}</td>

            <td>${escapeHTML(patient.patientName)}</td>

            <td>
                ${escapeHTML(patient.age)} /
                ${escapeHTML(patient.gender)}
            </td>

            <td>${escapeHTML(patient.admissionDate)}</td>

            <td>${escapeHTML(patient.ailment)}</td>

            <td>${escapeHTML(patient.assignedDoctor)}</td>

            <td>
                <button type="button"
                        class="btn btn-sm btn-warning me-1"
                        data-action="edit"
                        data-id="${escapeHTML(patient.patientId)}">
                    Edit
                </button>

                <button type="button"
                        class="btn btn-sm btn-danger"
                        data-action="delete"
                        data-id="${escapeHTML(patient.patientId)}">
                    Delete
                </button>
            </td>

        </tr>
    `).join('');
}

// ==========================================
// Update dashboard cards
// ==========================================

function updateDashboard(patients) {

    $('totalPatients').textContent = patients.length;

    const doctors = new Set(
        patients
            .map(patient => (patient.assignedDoctor || '').trim())
            .filter(Boolean)
            .map(name => name.toLowerCase())
    );

    $('totalDoctors').textContent = doctors.size;

    const today = new Date();

    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-');

    const todayCount = patients.filter(patient =>
        patient.admissionDate === todayString
    ).length;

    $('todayAdmissions').textContent = todayCount;
}

// ==========================================
// Save or update patient
// ==========================================

async function savePatient(event) {

    event.preventDefault();

    const patientId = $('patientId').value;

    const patientName = $('patientName').value.trim();

    // Validate patient name
    const namePattern = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

    if (!namePattern.test(patientName)) {

        showAlert(
            'Patient name must contain only English letters and single spaces.',
            'warning'
        );

        $('patientName').focus();

        return;
    }

    // Get selected gender radio button
    const selectedGender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const patient = {
        patientName: patientName,
        age: Number($('age').value),
        gender: selectedGender ? selectedGender.value : '',
        admissionDate: $('admissionDate').value,
        ailment: $('ailment').value,
        assignedDoctor: $('assignedDoctor').value
    };

    // Validate required fields
    if (
        !patient.patientName ||
        !patient.age ||
        !patient.gender ||
        !patient.admissionDate ||
        !patient.ailment ||
        !patient.assignedDoctor
    ) {

        showAlert('Please fill in all patient details.', 'warning');

        return;
    }

    // Validate age
    if (
        !Number.isInteger(patient.age) ||
        patient.age < 1 ||
        patient.age > 120
    ) {

        showAlert(
            'Age must be a number between 1 and 120.',
            'warning'
        );

        $('age').focus();

        return;
    }

    const isEditing = patientId !== '';

    const url = isEditing
        ? `${API}/${encodeURIComponent(patientId)}`
        : API;

    const method = isEditing ? 'PUT' : 'POST';

    $('saveBtn').disabled = true;

    try {

        const response = await fetch(url, {
            method: method,

            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },

            body: JSON.stringify(patient)
        });

        if (!response.ok) {

            const errorText = await response.text();

            throw new Error(
                errorText || `Unable to save patient (${response.status}).`
            );
        }

        showAlert(
            isEditing
                ? 'Patient updated successfully!'
                : 'Patient added successfully!',
            'success'
        );

        resetForm();

        await loadPatients();

    } catch (error) {

        console.error('Save error:', error);

        showAlert(error.message, 'danger');

    } finally {

        $('saveBtn').disabled = false;

    }
}

// ==========================================
// Edit patient
// ==========================================

function editPatient(id) {

    const patient = currentPatients.find(
        p => String(p.patientId) === String(id)
    );

    if (!patient) {

        showAlert('Patient record not found.', 'danger');

        return;
    }

    $('patientId').value = patient.patientId;

    $('patientName').value = patient.patientName ?? '';

    $('age').value = patient.age ?? '';

    $('admissionDate').value = patient.admissionDate ?? '';

    $('ailment').value = patient.ailment ?? '';

    $('assignedDoctor').value = patient.assignedDoctor ?? '';

    // Select gender radio button
    document.querySelectorAll('input[name="gender"]').forEach(radio => {
        radio.checked = radio.value === patient.gender;
    });

    $('formTitle').textContent = 'Update Patient';

    $('saveBtn').textContent = 'Update Patient';

    $('cancelEditBtn').hidden = false;

    $('patient-form-section').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// ==========================================
// Cancel edit
// ==========================================

function cancelEdit() {
    resetForm();
}

// ==========================================
// Delete patient
// ==========================================

async function deletePatient(id) {

    if (!confirm('Are you sure you want to delete this patient?')) {
        return;
    }

    try {

        const response = await fetch(
            `${API}/${encodeURIComponent(id)}`,
            {
                method: 'DELETE'
            }
        );

        if (!response.ok) {

            throw new Error(
                `Unable to delete patient (${response.status}).`
            );
        }

        showAlert('Patient deleted successfully!', 'success');

        if (String($('patientId').value) === String(id)) {
            resetForm();
        }

        await loadPatients();

    } catch (error) {

        console.error('Delete error:', error);

        showAlert(error.message, 'danger');

    }
}

// ==========================================
// Doctor-wise patient count report
// ==========================================

function showDoctorReport() {

    const counts = {};

    currentPatients.forEach(patient => {

        const doctor = (patient.assignedDoctor || '').trim();

        if (doctor) {
            counts[doctor] = (counts[doctor] || 0) + 1;
        }

    });

    $('reportTitle').textContent = 'Doctor-wise Patient Counts';

    const entries = Object.entries(counts);

    if (entries.length === 0) {

        $('reportOutput').innerHTML = `
            <p class="text-muted">No doctor records available.</p>
        `;

        return;
    }

    $('reportOutput').innerHTML = `
        <table class="table table-bordered align-middle">

            <thead>
                <tr>
                    <th>Assigned Doctor</th>
                    <th>Number of Patients</th>
                </tr>
            </thead>

            <tbody>
                ${entries.map(([doctor, count]) => `
                    <tr>
                        <td>${escapeHTML(doctor)}</td>
                        <td>${count}</td>
                    </tr>
                `).join('')}
            </tbody>

        </table>
    `;
}

// ==========================================
// Display report results
// ==========================================

function displayReport(title, patients) {

    $('reportTitle').textContent = title;

    if (patients.length === 0) {

        $('reportOutput').innerHTML = `
            <p class="text-muted">No matching patient records found.</p>
        `;

        return;
    }

    $('reportOutput').innerHTML = `
        <table class="table table-bordered align-middle">

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Age</th>
                    <th>Admission Date</th>
                    <th>Ailment</th>
                    <th>Doctor</th>
                </tr>
            </thead>

            <tbody>
                ${patients.map(patient => `
                    <tr>
                        <td>${escapeHTML(patient.patientId)}</td>
                        <td>${escapeHTML(patient.patientName)}</td>
                        <td>${escapeHTML(patient.age)}</td>
                        <td>${escapeHTML(patient.admissionDate)}</td>
                        <td>${escapeHTML(patient.ailment)}</td>
                        <td>${escapeHTML(patient.assignedDoctor)}</td>
                    </tr>
                `).join('')}
            </tbody>

        </table>
    `;
}

// ==========================================
// Search admissions by date range
// ==========================================

function searchAdmissions() {

    const startDate = $('startDate').value;

    const endDate = $('endDate').value;

    if (!startDate || !endDate) {

        showAlert('Please select both start and end dates.', 'warning');

        return;
    }

    if (startDate > endDate) {

        showAlert('Start date cannot be after end date.', 'warning');

        return;
    }

    const results = currentPatients.filter(patient =>
        patient.admissionDate >= startDate &&
        patient.admissionDate <= endDate
    );

    displayReport('Admissions Between Selected Dates', results);
}

// ==========================================
// Search patients by ailment
// ==========================================

function searchAilment() {

    const ailment = $('ailmentSearch').value.trim().toLowerCase();

    if (!ailment) {

        showAlert('Please enter an ailment to search.', 'warning');

        return;
    }

    const results = currentPatients.filter(patient =>
        (patient.ailment || '').toLowerCase().includes(ailment)
    );

    displayReport('Ailment Search Results', results);
}

// ==========================================
// Search patients by doctor
// ==========================================

function searchDoctor() {

    const doctor = $('doctorSearch').value.trim().toLowerCase();

    if (!doctor) {

        showAlert('Please enter a doctor name to search.', 'warning');

        return;
    }

    const results = currentPatients.filter(patient =>
        (patient.assignedDoctor || '').toLowerCase().includes(doctor)
    );

    displayReport('Doctor Search Results', results);
}

// ==========================================
// Show all patients in report
// ==========================================

function showAllPatients() {

    displayReport('All Patient Records', currentPatients);

}

// ==========================================
// Initialize application
// ==========================================

document.addEventListener('DOMContentLoaded', function () {

    // Reset form when page loads
    resetForm();

    // Patient name validation using addEventListener()
    const patientNameInput = $('patientName');

    patientNameInput.addEventListener('input', function () {

        // Allow only English letters and spaces
        let cleaned = this.value.replace(/[^A-Za-z ]/g, '');

        // Remove spaces at the beginning
        cleaned = cleaned.replace(/^ +/, '');

        // Allow only one space between words
        cleaned = cleaned.replace(/ {2,}/g, ' ');

        this.value = cleaned;

    });

    // Remove trailing spaces when leaving the field
    patientNameInput.addEventListener('blur', function () {

        this.value = this.value.trim();

    });

    // Patient form submission
    $('patientForm').addEventListener('submit', savePatient);

    // Cancel edit
    $('cancelEditBtn').addEventListener('click', cancelEdit);

    // Refresh records
    $('refreshBtn').addEventListener('click', function () {

        resetForm();

        loadPatients();

    });

    // Handle Edit and Delete buttons
    $('patientTable').addEventListener('click', function (event) {

        const button = event.target.closest('button[data-action]');

        if (!button) {
            return;
        }

        const id = button.dataset.id;

        if (button.dataset.action === 'edit') {
            editPatient(id);
        }

        if (button.dataset.action === 'delete') {
            deletePatient(id);
        }

    });

    // Report buttons
    $('admissionSearch').addEventListener('click', searchAdmissions);

    $('ailmentSearchBtn').addEventListener('click', searchAilment);

    $('doctorSearchBtn').addEventListener('click', searchDoctor);

    $('allPatientsBtn').addEventListener('click', showAllPatients);

    // Load records from backend
    loadPatients();

});
