# Hospital Management System – Spring Boot REST API

A web-based Hospital Management System developed using Java 17, Spring Boot 3.3.5, Spring Data JPA, Hibernate, H2 Database, HTML5, CSS3, Bootstrap 5 and JavaScript.

The application provides patient management operations such as adding, viewing, updating and deleting patient records. It also provides REST API endpoints, patient search functionality and reports for managing hospital information.

## 1. Project Overview

The Hospital Management System is a web-based application developed using Spring Boot REST API with a responsive frontend.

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
- Responsive user interface using Bootstrap 5.

## 2. Live Deployment – Railway

The Hospital Management System is deployed on the Railway cloud platform.

### Live Application

**Application URL:**

https://hospital-management-system-production-565ed0d6.up.railway.app/

**GitHub Repository:**

https://github.com/4AL24CS058-Darshan/hospital-management-system

### Deployed Application URLs

| Function | URL |
|---|---|
| Hospital Dashboard | https://hospital-management-system-production-565ed0d6.up.railway.app/ |
| Patient REST API | https://hospital-management-system-production-565ed0d6.up.railway.app/api/v1/patients |
| H2 Database Console | `/h2-console` (only when enabled for testing) |

### Deployment Platform

| Component | Technology |
|---|---|
| Cloud Platform | Railway |
| Source Code | GitHub |
| Backend | Spring Boot 3.3.5 |
| Programming Language | Java |
| Database | H2 In-Memory Database |
| Build Tool | Maven |
| Web Server | Embedded Apache Tomcat |

### Deployment Details

- The application is deployed using the GitHub repository.
- Railway builds and runs the Spring Boot application.
- Railway provides the application port through the `PORT` environment variable.
- The application uses an H2 in-memory database.
- Patient records entered locally in Eclipse are separate from Railway patient records.
- Patient records may be lost when the Railway application restarts or redeploys because the database is in-memory.
- The deployed application should use the latest committed version of the GitHub repository.

## 3. Technologies Used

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

## 4. System Requirements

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

## 5. Database Configuration – H2

This project uses the H2 in-memory database instead of MySQL.

MySQL installation is not required.

Open:

`src/main/resources/application.properties`

### Local Development Configuration

Use the following configuration for running the application in Eclipse:

```properties
spring.application.name=hospital-management-system

# Local application port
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

### Railway Deployment Configuration

For Railway, configure the server to use the port provided by Railway:

```properties
server.port=${PORT:8081}
server.address=0.0.0.0
```

Use the Railway-compatible port configuration in the deployed version.

### H2 Database Details

| Configuration | Value |
|---|---|
| Database | H2 |
| Database Name | hospital_db |
| JDBC URL | `jdbc:h2:mem:hospital_db` |
| Username | `sa` |
| Password | Blank |
| Local Port | 8081 |
| Console Path | `/h2-console` |

The database and patient table are created automatically when the application starts.

**Note:** H2 is configured as an in-memory database. Patient records are lost when the application restarts. Local H2 and Railway H2 are separate databases.

For production use, a persistent database such as PostgreSQL is recommended. The H2 console should not be exposed publicly in a production deployment.

## 6. Import the Project into Eclipse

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

## 7. Run the Application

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

Tomcat initialized with port 8081 (http)

HikariPool-1 - Starting...
HikariPool-1 - Start completed.

H2 console available at '/h2-console'.

Initialized JPA EntityManagerFactory

Tomcat started on port 8081 (http)
with context path '/'

Started HospitalApplication
```

### Local Application URLs

| Application | URL |
|---|---|
| Hospital Dashboard | http://localhost:8081/ |
| H2 Database Console | http://localhost:8081/h2-console |
| Patient REST API | http://localhost:8081/api/v1/patients |

## 8. Project Screenshots

The following screenshots demonstrate the execution of the application, dashboard, patient management operations, REST API and H2 database connectivity.

### 8.1 Application Execution – Eclipse Console

![Application Execution – Eclipse Console](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/Application%20Execution%20%E2%80%93%20Eclipse%20Console.png)

### 8.2 Hospital Dashboard

![Hospital Dashboard](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/Hospital%20Dashboard.png)

### 8.3 Add Patient Form

![Add Patient Form](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/Add%20Patient%20Form%20%282%29.png)

### 8.4 View Patients

![View Patients](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/View%20Patients.png)

### 8.5 Update Patient

![Update Patient](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/Update%20Patient%20%282%29.png)

### 8.6 Delete Patient Records

![Delete Patient Records](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/Delete%20Patient%20Records.png)

### 8.7 H2 Database Console

![H2 Database Console](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/H2%20Database%20Console.png)

### 8.8 REST API Output

![REST API Output](https://raw.githubusercontent.com/4AL24CS058-Darshan/hospital-management-system/main/REST%20API%20Output%20%282%29.png)

**Note:** All screenshot files must be uploaded to the `main` branch of the GitHub repository. Their filenames must match the image URLs exactly, including spaces, brackets and capitalization.

## 9. H2 Database Console

Open the H2 Console in your local browser:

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

### Insert Sample Patient Record

```sql
INSERT INTO PATIENTS
(PATIENT_NAME, AGE, GENDER, ADMISSION_DATE, AILMENT, ASSIGNED_DOCTOR)
VALUES
('Rahul Sharma', 25, 'Male', '2026-12-08', 'Fever', 'Dr. Rajesh');
```

## 10. REST API Endpoints

### Base URL

**Local:**

`http://localhost:8081/api/v1/patients`

**Railway:**

`https://hospital-management-system-production-565ed0d6.up.railway.app/api/v1/patients`

### 10.1 Add Patient – POST

**Endpoint:**

`POST /api/v1/patients`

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

### 10.2 View All Patients – GET

**Endpoint:**

`GET /api/v1/patients`

Expected response status: `200 OK`

### 10.3 Get Patient by ID – GET

**Endpoint:**

`GET /api/v1/patients/1`

Expected response status: `200 OK` when the patient exists.

### 10.4 Update Patient – PUT

**Endpoint:**

`PUT /api/v1/patients/1`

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

### 10.5 Delete Patient – DELETE

**Endpoint:**

`DELETE /api/v1/patients/1`

Expected response status: `204 No Content`

### 10.6 Admission Report

**Endpoint:**

`GET /api/v1/patients/reports/admissions?start=2026-11-20&end=2026-12-01`

Displays patients admitted within the specified date range.

### 10.7 Search by Ailment

**Endpoint:**

`GET /api/v1/patients/reports/ailment?ailment=fever`

Searches patients by ailment.

### 10.8 Search by Doctor

**Endpoint:**

`GET /api/v1/patients/reports/doctor?doctor=Dr.%20Kumar`

Searches patients by assigned doctor.

### 10.9 Doctor-wise Patient Counts

**Endpoint:**

`GET /api/v1/patients/reports/doctor-counts`

Displays the number of patients assigned to each doctor.

## 11. Sample Patient Records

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

## 12. Project Structure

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

## 13. Troubleshooting

| Problem | Solution |
|---|---|
| Port 8081 already in use | Stop the other application using port 8081 or change the local port. |
| H2 Console not opening | Check whether H2 Console is enabled in application.properties. |
| Database connection error | Verify the JDBC URL, username and H2 dependency. |
| Patient table not created | Check the Patient entity and JPA configuration. |
| HTTP 404 error | Verify the REST API endpoint URL. |
| HTTP 500 error | Check the Eclipse or Railway logs for exception details. |
| Maven dependencies missing | Right-click the project and select Maven → Update Project. |
| Dashboard not loading | Verify that index.html is inside src/main/resources/static. |
| Patient records disappear after restart | This is expected because the database is in-memory. |
| Railway displays an older version | Check the connected GitHub repository, branch and latest deployment commit. |
| Railway deployment fails | Check Railway build and deployment logs. |

## 14. Build and Run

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

### Verify Railway Deployment

1. Open the Railway public application URL.
2. Check whether the dashboard loads.
3. Add a test patient.
4. Verify the patient appears in the records table.
5. Test Edit and Delete operations.
6. Check the deployed REST API.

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
| Local Port | 8081 |
| Cloud Platform | Railway |
| Source Code | GitHub |

---

**Developed as an academic mini-project.**
