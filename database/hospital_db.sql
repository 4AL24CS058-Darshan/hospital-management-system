CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

CREATE TABLE IF NOT EXISTS Patients (
    PatientID INT PRIMARY KEY AUTO_INCREMENT,
    PatientName VARCHAR(100) NOT NULL,
    Age INT NOT NULL,
    Gender VARCHAR(10) NOT NULL,
    AdmissionDate DATE NOT NULL,
    Ailment VARCHAR(255) NOT NULL,
    AssignedDoctor VARCHAR(100) NOT NULL,
    CONSTRAINT chk_patient_age CHECK (Age BETWEEN 0 AND 120),
    CONSTRAINT chk_patient_gender CHECK (Gender IN ('Male', 'Female', 'Other'))
);

INSERT INTO Patients (PatientName, Age, Gender, AdmissionDate, Ailment, AssignedDoctor) VALUES
('Rahul Sharma', 35, 'Male', '2026-11-20', 'Fever', 'Dr. Kumar'),
('Priya Patel', 28, 'Female', '2026-11-21', 'Migraine', 'Dr. Mehta'),
('Amit Kumar', 52, 'Male', '2026-11-22', 'Diabetes', 'Dr. Kumar'),
('Sneha Reddy', 41, 'Female', '2026-11-23', 'Viral Fever', 'Dr. Rao'),
('Arjun Nair', 19, 'Male', '2026-11-24', 'Fracture', 'Dr. Mehta');
