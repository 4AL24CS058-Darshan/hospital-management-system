package com.example.hospital.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.hospital.dto.PatientDTO;
import com.example.hospital.entity.Patient;
import com.example.hospital.exception.ResourceNotFoundException;
import com.example.hospital.repository.PatientRepository;

@Service
@Transactional
public class PatientServiceImpl implements PatientService {
    private final PatientRepository repository;
    public PatientServiceImpl(PatientRepository repository) { this.repository = repository; }

    @Override public PatientDTO addPatient(PatientDTO dto) { return toDTO(repository.save(toEntity(dto))); }
    @Override @Transactional(readOnly = true) public List<PatientDTO> getAllPatients() { return repository.findAll().stream().map(this::toDTO).toList(); }
    @Override @Transactional(readOnly = true) public PatientDTO getPatientById(Integer id) { return toDTO(findPatient(id)); }
    @Override public PatientDTO updatePatient(Integer id, PatientDTO dto) {
        Patient patient = findPatient(id);
        patient.setPatientName(dto.getPatientName().trim()); patient.setAge(dto.getAge()); patient.setGender(dto.getGender());
        patient.setAdmissionDate(dto.getAdmissionDate()); patient.setAilment(dto.getAilment().trim()); patient.setAssignedDoctor(dto.getAssignedDoctor().trim());
        return toDTO(repository.save(patient));
    }
    @Override public void deletePatient(Integer id) { repository.delete(findPatient(id)); }
    @Override @Transactional(readOnly = true) public List<PatientDTO> getAdmissionsBetween(LocalDate start, LocalDate end) {
        if (start.isAfter(end)) throw new IllegalArgumentException("Start date must be on or before end date");
        return repository.findByAdmissionDateBetween(start, end).stream().map(this::toDTO).toList();
    }
    @Override @Transactional(readOnly = true) public List<PatientDTO> searchByAilment(String ailment) {
        if (ailment == null || ailment.isBlank()) throw new IllegalArgumentException("Ailment search value is required");
        return repository.findByAilmentContainingIgnoreCase(ailment.trim()).stream().map(this::toDTO).toList();
    }
    @Override @Transactional(readOnly = true) public List<PatientDTO> searchByDoctor(String doctor) {
        if (doctor == null || doctor.isBlank()) throw new IllegalArgumentException("Doctor search value is required");
        return repository.findByAssignedDoctorIgnoreCase(doctor.trim()).stream().map(this::toDTO).toList();
    }
    @Override @Transactional(readOnly = true) public Map<String, Long> getDoctorCounts() {
        return repository.findAll().stream().collect(Collectors.groupingBy(Patient::getAssignedDoctor, Collectors.counting()));
    }
    private Patient findPatient(Integer id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Patient not found with ID: " + id)); }
    private Patient toEntity(PatientDTO d) { return new Patient(d.getPatientName().trim(), d.getAge(), d.getGender(), d.getAdmissionDate(), d.getAilment().trim(), d.getAssignedDoctor().trim()); }
    private PatientDTO toDTO(Patient p) {
        PatientDTO d = new PatientDTO(); d.setPatientId(p.getPatientId()); d.setPatientName(p.getPatientName()); d.setAge(p.getAge());
        d.setGender(p.getGender()); d.setAdmissionDate(p.getAdmissionDate()); d.setAilment(p.getAilment()); d.setAssignedDoctor(p.getAssignedDoctor()); return d;
    }
}
