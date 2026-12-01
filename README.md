# Hospital Management System – Spring Boot REST API

A complete layered Java 17 / Spring Boot 3.3.5 / Spring Data JPA / H2 application with a Bootstrap 5 and Vanilla JavaScript dashboard. The browser dashboard communicates with the REST API using `fetch()`. Postman is not required for normal CRUD and report testing.

## 1. Requirements

Install the following software:

1. JDK 17
2. Eclipse IDE for Enterprise Java and Web Developers
3. Maven (or Eclipse's integrated Maven support)
4. Internet access for Maven dependencies and Bootstrap CDN assets

### Configure JDK 17 in Eclipse

- Open Window → Preferences → Java → Installed JREs.
- Click Add → Standard VM.
- Browse to your JDK 17 installation directory.
- Select JDK 17 as the default.
- Under Java → Compiler, select compliance level 17.

## 2. Database Configuration – H2

This project uses the H2 in-memory database instead of MySQL.

No MySQL Server or MySQL Workbench installation is required.

Open:

`src/main/resources/application.properties`

Configure it as follows:

```properties
spring.application.name=hospital-management-system

server.port=8081

# H2 Database Configuration
spring.datasource.url=jdbc:h2:mem:hospital_db
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# H2 Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

The database is created automatically when the Spring Boot application starts.

Hibernate automatically creates the `Patients` table using the JPA entity configuration.

**Important:** H2 is configured as an in-memory database. Patient records are lost when the application restarts.

## 3. Import the Project into Eclipse

1. Extract `hospital-management-system-eclipse.zip`.
2. Open Eclipse and choose a workspace.
3. Select File → Import.
4. Choose Maven → Existing Maven Projects.
5. Click Next.
6. Browse to the extracted `hospital-management-system` folder containing `pom.xml`.
7. Select the project and click Finish.
8. Wait for Maven to download dependencies.
9. If necessary, right-click the project → Maven → Update Project.
10. Verify that the project uses JDK 17.

## 4. Run the Application

1. Open Eclipse.
2. Expand `src/main/java`.
3. Open `com.example.hospital`.
4. Right-click `HospitalApplication.java`.
5. Select Run As → Java Application.
6. Wait for the successful startup message.

Expected console message:

```text
Tomcat started on port 8081 (http)
Started HospitalApplication
```

Open the dashboard:

[http://localhost:8081/](http://localhost:8081/)

## 5. Project Screenshots

The following screenshots demonstrate application execution, the dashboard, patient management operations, REST API responses and H2 database connectivity.

### 5.1 Application Execution – Eclipse Console

Shows the updated Spring Boot application running successfully in Eclipse IDE.

[View Updated Application Execution Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/Application%20Execution%20%E2%80%93%20Eclipse%20Console.png)

[Application Execution – Eclipse Console](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/Application%20Execution%20%E2%80%93%20Eclipse%20Console.png)

### 5.2 Hospital Dashboard

Displays the main dashboard of the Hospital Management System.

[View Hospital Dashboard Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/Hospital%20Dashboard.png)

[Hospital Dashboard](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/Hospital%20Dashboard.png)

### 5.3 Add Patient

Demonstrates the patient registration form.

[View Add Patient Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/Add%20Patient%20Form.png)

[Add Patient Form](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/Add%20Patient%20Form.png)

### 5.4 View Patients

Displays the registered patient records.

[View Patients Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/View%20Patients.png)

[View Patients](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/View%20Patients.png)

### 5.5 Update Patient

Demonstrates updating existing patient information.

[View Update Patient Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/Update%20Patient.png)

[Update Patient](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/Update%20Patient.png)

### 5.6 Delete Patient

Demonstrates the patient deletion operation.

[View Delete Patient Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/Delete%20Patient.png)

[Delete Patient](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/Delete%20Patient.png)

### 5.7 H2 Database Console

Shows the H2 database console used to verify stored patient records.

[View H2 Database Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/H2%20Database%20Console.png)

[H2 Database Console](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/H2%20Database%20Console.png)

### 5.8 REST API Output

Demonstrates the updated REST API responses generated by the Spring Boot application.

[View Updated REST API Output Screenshot](https://github.com/4AL24CS058-Darshan/hospital-management-system/blob/main/REST%20API%20Output%20%282%29.png)

[REST API Output](https://github.com/4AL24CS058-Darshan/hospital-management-system/raw/main/REST%20API%20Output%20%282%29.png)

## 6. H2 Database Console

Open:

[http://localhost:8081/h2-console](http://localhost:8081/h2-console)

Enter the following details:

| Setting | Value |
|---|---|
| JDBC URL | `jdbc:h2:mem:hospital_db` |
| User Name | `sa` |
| Password | Leave blank |
| Driver Class | `org.h2.Driver` |

Click **Connect**.

To view patient records, execute:

```sql
SELECT * FROM PATIENTS;
```

## 7. Dashboard Usage

The dashboard provides the following operations:

- **Add Patient:** Enter patient details and click Save Patient.
- **View Patients:** Display all registered patients.
- **Update Patient:** Select Edit, modify details and save.
- **Delete Patient:** Select Delete and confirm.
- **Admission Report:** Search patients between two admission dates.
- **Ailment Report:** Search patients by ailment.
- **Doctor Report:** Search patients by assigned doctor.
- **Doctor Counts:** Display the number of patients assigned to each doctor.

The dashboard communicates with the Spring Boot REST API.

## 8. REST API Reference

Base URL:

`http://localhost:8081/api/v1/patients`

All JSON dates must use `YYYY-MM-DD` format.

### Add Patient – POST

`POST /api/v1/patients`

Example request:

```json
{
  "patientName": "Kavya Rao",
  "age": 30,
  "gender": "Female",
  "admissionDate": "2026-12-01",
  "ailment": "Seasonal Fever",
  "assignedDoctor": "Dr. Kumar"
}
```

Expected status: `201 Created`

### Display All Patients – GET

`GET /api/v1/patients`

Expected status: `200 OK`

### Get Patient by ID – GET

`GET /api/v1/patients/1`

Expected status: `200 OK`

### Update Patient – PUT

`PUT /api/v1/patients/1`

Send the complete patient JSON object.

Expected status: `200 OK`

### Delete Patient – DELETE

`DELETE /api/v1/patients/1`

Expected status: `204 No Content`

### Admission Report

`GET /api/v1/patients/reports/admissions?start=2026-11-20&end=2026-12-01`

### Ailment Report

`GET /api/v1/patients/reports/ailment?ailment=fever`

### Doctor Report

`GET /api/v1/patients/reports/doctor?doctor=Dr.%20Kumar`

### Doctor Counts

`GET /api/v1/patients/reports/doctor-counts`

## 9. Sample Patient Records

The following sample records can be added through the dashboard.

| Patient Name | Age | Gender | Ailment | Doctor |
|---|---:|---|---|---|
| Rahul Sharma | 35 | Male | Fever | Dr. Kumar |
| Priya Patel | 28 | Female | Diabetes | Dr. Mehta |
| Amit Kumar | 45 | Male | Blood Pressure | Dr. Rajesh |
| Sneha Reddy | 32 | Female | Migraine | Dr. Anjali |
| Arjun Kumar | 25 | Male | Viral Infection | Dr. Rajesh |

To verify the records in H2 Console:

```sql
SELECT * FROM PATIENTS;
```

## 10. Layered Architecture

The project follows a layered architecture:

- `entity/Patient.java` – JPA entity and database mapping.
- `dto/PatientDTO.java` – Request and response data transfer object.
- `repository/PatientRepository.java` – Database operations using Spring Data JPA.
- `service/PatientService.java` – Service interface.
- `service/PatientServiceImpl.java` – Business logic and DTO mapping.
- `controller/PatientController.java` – REST API endpoints.
- `exception/` – Exception handling and error responses.
- `static/` – HTML dashboard, CSS and JavaScript.

### Application Request Flow

```text
User / Browser Dashboard
          |
          v
    PatientController
          |
          v
     PatientService
          |
          v
   PatientServiceImpl
          |
          v
   PatientRepository
          |
          v
       H2 Database
```

## 11. Troubleshooting

| Problem | Solution |
|---|---|
| Port 8081 already in use | Stop the other application or change the server port. |
| H2 Console not opening | Check `spring.h2.console.enabled=true`. |
| Database connection error | Verify JDBC URL and H2 dependency. |
| Table not created | Check JPA entity annotations and Hibernate configuration. |
| HTTP 404 | Verify the REST API URL includes `/api/v1/patients`. |
| HTTP 500 | Check the Eclipse Console for the actual exception. |
| Maven dependencies missing | Right-click project → Maven → Update Project. |
| Dashboard not loading | Check that `index.html` is inside `src/main/resources/static`. |
| Records disappear after restart | This is expected with the in-memory H2 database. |

## 12. Build and Verification

In Eclipse:

1. Right-click the project.
2. Select Run As → Maven test.
3. Wait for the build to complete.
4. Run `HospitalApplication.java`.
5. Open the dashboard at `http://localhost:8081/`.
6. Test Add, View, Update and Delete operations.
7. Verify database records through H2 Console.
8. Test the REST API using the browser.

## 13. Technologies Used

- Java 17
- Spring Boot 3.3.5
- Spring Data JPA
- Hibernate ORM
- H2 Database
- Maven
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- REST API

---

**Project Title:** Hospital Management System REST API

**Database:** H2 In-Memory Database

**IDE:** Eclipse IDE

**Server:** Embedded Apache Tomcat

**API Port:** 8081
