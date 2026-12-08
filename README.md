# Hospital Management System – Spring Boot REST API

A web-based Hospital Management System developed using Java 17, Spring Boot 3.3.5, Spring Data JPA, Hibernate, H2 Database, HTML5, CSS3, Bootstrap 5 and JavaScript.

The application provides patient management operations such as adding, viewing, updating and deleting patient records. It also provides REST API endpoints, patient search functionality and reports for managing hospital information.

## 1. Project Overview

The Hospital Management System is a web-based application developed using Spring Boot and REST API with a responsive frontend.

### Main Features

- Add new patient records.
- View all registered patients.
- Search patients by ID.
- Update existing patient information.
- Delete patient records.
- Generate admission reports.
- Search patients by ailment.
- Search patients by assigned doctor.
- Display doctor-wise patient counts.
- Display dashboard statistics.
- Validate patient information using JavaScript.
- Store patient information using an H2 database.
- Access patient information through REST API endpoints.

## 2. Technologies Used

| Technology | Description |
|---|---|
| Java 17 | Programming language |
| Spring Boot 3.3.5 | Backend framework |
| Spring Data JPA | Database interaction |
| Hibernate | ORM framework |
| H2 Database | In-memory database |
| Maven | Project and dependency management |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| Bootstrap 5 | Responsive user interface |
| JavaScript | Frontend functionality |
| REST API | Client-server communication |
| Eclipse IDE | Development environment |
| Apache Tomcat | Embedded web server |

## 3. System Requirements

Install the following software before running the project:

1. JDK 17
2. Eclipse IDE for Enterprise Java and Web Developers
3. Maven
4. Internet connection for downloading Maven dependencies

### Configure JDK 17 in Eclipse

1. Open Eclipse IDE.
2. Select Window → Preferences.
3. Open Java → Installed JREs.
4. Click Add.
5. Select Standard VM.
6. Browse to the JDK 17 installation directory.
7. Select JDK 17.
8. Click Apply and Close.

## 4. Database Configuration – H2

This project uses the H2 in-memory database instead of MySQL.

MySQL installation is not required.

Open:

`src/main/resources/application.properties`

Use the following configuration:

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

# H2 Console Configuration
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

### H2 Database Details

| Configuration | Value |
|---|---|
| Database | H2 |
| Database Name | hospital_db |
| JDBC URL | `jdbc:h2:mem:hospital_db` |
| Username | `sa` |
| Password | Blank |
| Port | 8081 |
| Console Path | `/h2-console` |

The database and patient table are created automatically when the application starts.

**Note:** H2 is configured as an in-memory database. Patient records are lost when the application is restarted.

## 5. Import the Project into Eclipse

Follow these steps to import the project:

1. Extract the project ZIP file.
2. Open Eclipse IDE.
3. Select File → Import.
4. Select Maven → Existing Maven Projects.
5. Click Next.
6. Browse to the extracted project folder containing `pom.xml`.
7. Select the project.
8. Click Finish.
9. Wait for Maven dependencies to download.
10. Right-click the project.
11. Select Maven → Update Project if required.

## 6. Run the Application

1. Expand the project in Eclipse.
2. Open `src/main/java`.
3. Navigate to the package `com.example.hospital`.
4. Open `HospitalApplication.java`.
5. Right-click the file.
6. Select Run As → Java Application.
7. Wait for the application to start successfully.

### Expected Console Output

```text
:: Spring Boot :: (v3.3.5)

Tomcat started on port 8081 (http)
H2 console available at '/h2-console'

Started HospitalApplication
```

### Application URLs

| Application | URL |
|---|---|
| Hospital Dashboard | http://localhost:8081/ |
| H2 Database Console | http://localhost:8081/h2-console |
| Patient REST API | http://localhost:8081/api/v1/patients |

## 7. Project Screenshots

The following screenshots demonstrate the execution of the application, dashboard, patient management operations, REST API and H2 database connectivity.

### 7.1 Application Execution – Eclipse Console

![Application Execution – Eclipse Console](Application%20Execution%20%E2%80%93%20Eclipse%20Console.png)

### 7.2 Hospital Dashboard

![Hospital Dashboard](Hospital%20Dashboard.png)

### 7.3 Add Patient Form

![Add Patient Form](Add%20Patient%20Form%20%282%29.png)

### 7.4 View Patients

![View Patients](View%20Patients.png)

### 7.5 Update Patient

![Update Patient](Update%20Patient%20%282%29.png)

### 7.6 Delete Patient Records

![Delete Patient Records](Delete%20Patient%20Records.png)

### 7.7 H2 Database Console

![H2 Database Console](H2%20Database%20Console.png)

### 7.8 REST API Output

![REST API Output](REST%20API%20Output%20%282%29.png)

## 8. H2 Database Console

Open the H2 Console in your browser:

http://localhost:8081/h2-console

Enter the following connection details:

| Setting | Value |
|---|---|
| Driver Class | `org.h2.Driver` |
| JDBC URL | `jdbc:h2:mem:hospital_db` |
| User Name | `sa` |
| Password | Leave blank |

Click Connect.

### View Patient Records

Execute the following SQL query:

```sql
SELECT * FROM PATIENTS;
```

This displays the patient records stored in the H2 database.

## 9. REST API Endpoints

Base URL:

`http://localhost:8081/api/v1/patients`

### 9.1 Add Patient – POST

**Endpoint:** `POST /api/v1/patients`

Example JSON request:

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

Expected response status: `201 Created`

### 9.2 View All Patients – GET

**Endpoint:** `GET /api/v1/patients`

Expected response status: `200 OK`

### 9.3 Get Patient by ID – GET

**Endpoint:** `GET /api/v1/patients/1`

Expected response status: `200 OK` when the patient exists.

### 9.4 Update Patient – PUT

**Endpoint:** `PUT /api/v1/patients/1`

Example JSON request:

```json
{
  "patientName": "Kavya Rao",
  "age": 31,
  "gender": "Female",
  "admissionDate": "2026-12-01",
  "ailment": "Viral Fever",
  "assignedDoctor": "Dr. Mehta"
}
```

Expected response status: `200 OK`

### 9.5 Delete Patient – DELETE

**Endpoint:** `DELETE /api/v1/patients/1`

Expected response status: `204 No Content`

### 9.6 Admission Report

**Endpoint:**

`GET /api/v1/patients/reports/admissions?start=2026-11-20&end=2026-12-01`

Displays patients admitted within the specified date range.

### 9.7 Search by Ailment

**Endpoint:**

`GET /api/v1/patients/reports/ailment?ailment=fever`

Searches patients by ailment.

### 9.8 Search by Doctor

**Endpoint:**

`GET /api/v1/patients/reports/doctor?doctor=Dr.%20Kumar`

Searches patients by assigned doctor.

### 9.9 Doctor-wise Patient Counts

**Endpoint:**

`GET /api/v1/patients/reports/doctor-counts`

Displays the number of patients assigned to each doctor.

## 10. Sample Patient Records

The following sample records can be added through the application dashboard.

| Patient Name | Age | Gender | Admission Date | Ailment | Assigned Doctor |
|---|---:|---|---|---|---|
| Rahul Sharma | 35 | Male | 2026-12-01 | Fever | Dr. Kumar |
| Priya Patel | 28 | Female | 2026-12-02 | Diabetes | Dr. Mehta |
| Amit Kumar | 45 | Male | 2026-12-03 | Blood Pressure | Dr. Rajesh |
| Sneha Reddy | 32 | Female | 2026-12-04 | Migraine | Dr. Anjali |
| Arjun Kumar | 25 | Male | 2026-12-05 | Viral Infection | Dr. Rajesh |

To verify the inserted records, execute:

```sql
SELECT * FROM PATIENTS;
```

## 11. Project Structure

The application follows a layered architecture.

```text
hospital-management-system
│
├── src/main/java
│   └── com/example/hospital
│       │
│       ├── HospitalApplication.java
│       │
│       ├── controller
│       │   └── PatientController.java
│       │
│       ├── entity
│       │   └── Patient.java
│       │
│       ├── dto
│       │   └── PatientDTO.java
│       │
│       ├── repository
│       │   └── PatientRepository.java
│       │
│       ├── service
│       │   ├── PatientService.java
│       │   └── PatientServiceImpl.java
│       │
│       └── exception
│
├── src/main/resources
│   ├── application.properties
│   │
│   └── static
│       ├── index.html
│       ├── css
│       │   └── style.css
│       └── js
│           └── app.js
│
└── pom.xml
```

### Layered Architecture Description

- **Entity Layer:** Defines the Patient entity and database mapping.
- **DTO Layer:** Transfers patient data between the frontend and backend.
- **Repository Layer:** Performs database operations using Spring Data JPA.
- **Service Layer:** Handles application business logic.
- **Controller Layer:** Provides REST API endpoints.
- **Exception Layer:** Handles application errors.
- **Static Resources:** Contains the frontend HTML, CSS and JavaScript files.

### Application Flow

```text
       User / Browser
             |
             v
       HTML / CSS / JS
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

## 12. Troubleshooting

| Problem | Solution |
|---|---|
| Port 8081 already in use | Stop the other application using port 8081 or change the port. |
| H2 Console not opening | Check whether H2 Console is enabled in application.properties. |
| Database connection error | Verify the JDBC URL, username and H2 dependency. |
| Patient table not created | Check the Patient entity and JPA configuration. |
| HTTP 404 error | Verify the REST API endpoint URL. |
| HTTP 500 error | Check the Eclipse Console for exception details. |
| Maven dependencies missing | Right-click the project and select Maven → Update Project. |
| Dashboard not loading | Verify that index.html is inside src/main/resources/static. |
| Patient records disappear after restart | This is expected because the database is in-memory. |

## 13. Build and Run

To build the project:

1. Open the project in Eclipse.
2. Right-click the project.
3. Select Run As → Maven test.
4. Wait for the build to finish.
5. Run `HospitalApplication.java`.
6. Open the dashboard in your browser.

### Verify Application Operations

1. Add a patient through the dashboard.
2. View the registered patient records.
3. Update an existing patient.
4. Delete a patient record.
5. Verify the records in H2 Console.
6. Test the REST API endpoints.
7. Check the report operations.

---

## Project Information

| Item | Details |
|---|---|
| Project Name | Hospital Management System |
| Backend | Java 17 and Spring Boot 3.3.5 |
| Database | H2 In-Memory Database |
| Frontend | HTML5, CSS3, Bootstrap 5 and JavaScript |
| Architecture | Layered Architecture |
| API | Spring Boot REST API |
| IDE | Eclipse IDE |
| Server | Embedded Apache Tomcat |
| Port | 8081 |
