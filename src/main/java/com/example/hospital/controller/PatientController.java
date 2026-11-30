package com.example.hospital.controller;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.hospital.dto.PatientDTO;
import com.example.hospital.service.PatientService;

@RestController
@RequestMapping("/api/v1/patients")
public class PatientController {
    private final PatientService service;
    public PatientController(PatientService service) { this.service = service; }

    @PostMapping public ResponseEntity<PatientDTO> addPatient(@Valid @RequestBody PatientDTO dto) { return ResponseEntity.status(HttpStatus.CREATED).body(service.addPatient(dto)); }
    @GetMapping public ResponseEntity<List<PatientDTO>> getAllPatients() { return ResponseEntity.ok(service.getAllPatients()); }
    @GetMapping("/{patientId}") public ResponseEntity<PatientDTO> getPatient(@PathVariable Integer patientId) { return ResponseEntity.ok(service.getPatientById(patientId)); }
    @PutMapping("/{patientId}") public ResponseEntity<PatientDTO> updatePatient(@PathVariable Integer patientId, @Valid @RequestBody PatientDTO dto) { return ResponseEntity.ok(service.updatePatient(patientId, dto)); }
    @DeleteMapping("/{patientId}") public ResponseEntity<Void> deletePatient(@PathVariable Integer patientId) { service.deletePatient(patientId); return ResponseEntity.noContent().build(); }
    @GetMapping("/reports/admissions") public ResponseEntity<List<PatientDTO>> admissions(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start, @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) { return ResponseEntity.ok(service.getAdmissionsBetween(start, end)); }
    @GetMapping("/reports/ailment") public ResponseEntity<List<PatientDTO>> ailment(@RequestParam String ailment) { return ResponseEntity.ok(service.searchByAilment(ailment)); }
    @GetMapping("/reports/doctor") public ResponseEntity<List<PatientDTO>> doctor(@RequestParam String doctor) { return ResponseEntity.ok(service.searchByDoctor(doctor)); }
    @GetMapping("/reports/doctor-counts") public ResponseEntity<Map<String, Long>> doctorCounts() { return ResponseEntity.ok(service.getDoctorCounts()); }
}
