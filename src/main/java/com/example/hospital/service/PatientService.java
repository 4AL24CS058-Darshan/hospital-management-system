package com.example.hospital.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import com.example.hospital.dto.PatientDTO;

public interface PatientService {
    PatientDTO addPatient(PatientDTO patientDTO);
    List<PatientDTO> getAllPatients();
    PatientDTO getPatientById(Integer patientId);
    PatientDTO updatePatient(Integer patientId, PatientDTO patientDTO);
    void deletePatient(Integer patientId);
    List<PatientDTO> getAdmissionsBetween(LocalDate start, LocalDate end);
    List<PatientDTO> searchByAilment(String ailment);
    List<PatientDTO> searchByDoctor(String doctor);
    Map<String, Long> getDoctorCounts();
}
