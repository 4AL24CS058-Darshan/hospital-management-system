const API = '/api/v1/patients';
const $ = (id) => document.getElementById(id);
let currentPatients = [];

function showAlert(message, type = 'success') {
  $('alertArea').innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
async function api(url, options = {}) {
  const response = await fetch(url, { headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }, ...options });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data.errors ? Object.values(data.errors).join('; ') : (data.message || data.error || `Request failed (${response.status})`);
    throw new Error(detail);
  }
  return data;
}
function patientPayload() {
  return { patientName: $('patientName').value.trim(), age: Number($('age').value), gender: $('gender').value,
    admissionDate: $('admissionDate').value, ailment: $('ailment').value.trim(), assignedDoctor: $('assignedDoctor').value.trim() };
}
function resetForm() { $('patientForm').reset(); $('patientId').value = ''; $('formTitle').textContent = 'Add Patient'; $('saveBtn').textContent = 'Save Patient'; $('cancelEditBtn').hidden = true; }
async function loadPatients() {
  $('loading').hidden = false;
  try { currentPatients = await api(API); renderPatients(currentPatients); await loadSummary(currentPatients); }
  catch (e) { showAlert(e.message, 'danger'); $('patientTable').innerHTML = `<tr><td colspan="7" class="empty-state">Unable to load records. Check that the API and MySQL are running.</td></tr>`; }
  finally { $('loading').hidden = true; }
}
function renderPatients(patients) {
  $('recordCount').textContent = `${patients.length} record${patients.length === 1 ? '' : 's'}`;
  if (!patients.length) { $('patientTable').innerHTML = '<tr><td colspan="7" class="empty-state">No patient records found.</td></tr>'; return; }
  $('patientTable').innerHTML = patients.map(p => `<tr><td>#${p.patientId}</td><td class="fw-semibold">${escapeHtml(p.patientName)}</td><td>${p.age} / ${escapeHtml(p.gender)}</td><td>${escapeHtml(p.admissionDate)}</td><td>${escapeHtml(p.ailment)}</td><td>${escapeHtml(p.assignedDoctor)}</td><td><button class="btn btn-sm btn-outline-primary btn-action me-1" data-edit="${p.patientId}">Edit</button><button class="btn btn-sm btn-outline-danger btn-action" data-delete="${p.patientId}">Delete</button></td></tr>`).join('');
}
async function loadSummary(patients) {
  const counts = await api(`${API}/reports/doctor-counts`);
  $('totalPatients').textContent = patients.length;
  $('totalDoctors').textContent = Object.keys(counts).length;
  const today = new Date().toLocaleDateString('en-CA');
  $('todayAdmissions').textContent = patients.filter(p => p.admissionDate === today).length;
  renderDoctorCounts(counts);
}
function renderDoctorCounts(counts) {
  const entries = Object.entries(counts);
  $('reportTitle').textContent = 'Doctor-wise Patient Counts';
  $('reportOutput').innerHTML = entries.length ? `<table class="table"><thead><tr><th>Assigned Doctor</th><th>Patient Count</th></tr></thead><tbody>${entries.map(([doctor,count]) => `<tr><td>${escapeHtml(doctor)}</td><td><span class="badge text-bg-info">${count}</span></td></tr>`).join('')}</tbody></table>` : '<p class="text-muted">No doctor assignments available.</p>';
}
$('patientForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!$('patientForm').reportValidity()) return;
  const id = $('patientId').value;
  $('saveBtn').disabled = true; $('saveBtn').textContent = 'Saving…';
  try {
    await api(id ? `${API}/${id}` : API, { method: id ? 'PUT' : 'POST', body: JSON.stringify(patientPayload()) });
    showAlert(id ? 'Patient updated successfully.' : 'Patient added successfully.'); resetForm(); await loadPatients();
  } catch (e) { showAlert(e.message, 'danger'); }
  finally { $('saveBtn').disabled = false; $('saveBtn').textContent = $('patientId').value ? 'Update Patient' : 'Save Patient'; }
});
$('patientTable').addEventListener('click', async (event) => {
  const editButton = event.target.closest('[data-edit]'); const deleteButton = event.target.closest('[data-delete]');
  if (editButton) {
    const patient = currentPatients.find(p => p.patientId === Number(editButton.dataset.edit)); if (!patient) return;
    $('patientId').value = patient.patientId; $('patientName').value = patient.patientName; $('age').value = patient.age; $('gender').value = patient.gender;
    $('admissionDate').value = patient.admissionDate; $('ailment').value = patient.ailment; $('assignedDoctor').value = patient.assignedDoctor;
    $('formTitle').textContent = 'Edit Patient'; $('saveBtn').textContent = 'Update Patient'; $('cancelEditBtn').hidden = false;
    $('patient-form-section').scrollIntoView({ behavior: 'smooth' });
  }
  if (deleteButton) {
    const id = deleteButton.dataset.delete; if (!confirm(`Delete patient record #${id}? This cannot be undone.`)) return;
    try { await api(`${API}/${id}`, { method: 'DELETE' }); showAlert('Patient deleted successfully.'); await loadPatients(); }
    catch (e) { showAlert(e.message, 'danger'); }
  }
});
$('cancelEditBtn').addEventListener('click', resetForm);
$('refreshBtn').addEventListener('click', loadPatients);
$('allPatientsBtn').addEventListener('click', async () => { $('reportTitle').textContent = 'All Patient Records'; renderPatients(await api(API)); });
$('admissionSearch').addEventListener('click', async () => {
  const start = $('startDate').value, end = $('endDate').value;
  if (!start || !end) return showAlert('Select both admission dates.', 'warning');
  try { const results = await api(`${API}/reports/admissions?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`); $('reportTitle').textContent = 'Admission Date Search'; renderReportPatients(results); }
  catch (e) { showAlert(e.message, 'danger'); }
});
$('ailmentSearchBtn').addEventListener('click', async () => {
  const value = $('ailmentSearch').value.trim(); if (!value) return showAlert('Enter an ailment to search.', 'warning');
  try { const results = await api(`${API}/reports/ailment?ailment=${encodeURIComponent(value)}`); $('reportTitle').textContent = `Ailment: ${value}`; renderReportPatients(results); }
  catch (e) { showAlert(e.message, 'danger'); }
});
$('doctorSearchBtn').addEventListener('click', async () => {
  const value = $('doctorSearch').value.trim(); if (!value) return showAlert('Enter a doctor name to search.', 'warning');
  try { const results = await api(`${API}/reports/doctor?doctor=${encodeURIComponent(value)}`); $('reportTitle').textContent = `Doctor: ${value}`; renderReportPatients(results); }
  catch (e) { showAlert(e.message, 'danger'); }
});
function renderReportPatients(patients) {
  $('reportOutput').innerHTML = patients.length ? `<table class="table"><thead><tr><th>ID</th><th>Patient</th><th>Admission</th><th>Ailment</th><th>Doctor</th></tr></thead><tbody>${patients.map(p => `<tr><td>${p.patientId}</td><td>${escapeHtml(p.patientName)}</td><td>${escapeHtml(p.admissionDate)}</td><td>${escapeHtml(p.ailment)}</td><td>${escapeHtml(p.assignedDoctor)}</td></tr>`).join('')}</tbody></table>` : '<p class="text-muted">No matching patients found.</p>';
}
document.addEventListener('DOMContentLoaded', loadPatients);
