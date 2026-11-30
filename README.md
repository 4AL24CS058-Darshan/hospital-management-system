# Hospital Management System – Spring Boot REST API

A complete layered Java 17 / Spring Boot 3 / Spring Data JPA / MySQL application with a Bootstrap 5 and Vanilla JavaScript dashboard. The browser dashboard calls the REST API using `fetch()`; Postman is not required for normal CRUD/report testing.

## 1. Requirements

Install the following software:

1. **JDK 17** (not only a JRE). Verify in Command Prompt/terminal: `java -version` and `javac -version`.
2. **Eclipse IDE for Enterprise Java and Web Developers** (a recent release supporting Java 17 and Maven).
3. **MySQL Server 8.x** and MySQL Workbench (Workbench is optional but helpful).
4. Internet access for the first Maven dependency download and Bootstrap/Google Fonts CDN assets.

### Configure JDK 17 in Eclipse

- Install a JDK 17 distribution and note its installation directory.
- In Eclipse open **Window → Preferences → Java → Installed JREs → Add → Standard VM**.
- Browse to the JDK 17 directory (for example, `C:\Program Files\Java\jdk-17`) and finish.
- Select it as the default JRE. Under **Java → Compiler**, select compliance level **17**.

## 2. Create the MySQL database

1. Start the MySQL 8 server.
2. Open MySQL Workbench and connect to your local server, or use the MySQL command-line client.
3. Open and execute `database/hospital_db.sql`. It creates `hospital_db`, creates the `Patients` table and inserts five sample rows.
4. Confirm that `SELECT * FROM hospital_db.Patients;` returns the sample records.

The application uses MySQL persistence. It does not use H2 or an in-memory Java list. Hibernate `ddl-auto=update` updates the mapped table structure at startup; the SQL script is supplied for database creation and sample data.

## 3. Set your MySQL password

Open `src/main/resources/application.properties` and change:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

Replace `YOUR_PASSWORD` with the password configured for your local MySQL `root` account. If your root account has no password, use `spring.datasource.password=`. Do not include angle brackets or quotation marks. The default URL is `jdbc:mysql://localhost:3306/hospital_db` with connection options. If MySQL uses a different port, change `3306` to that port.

## 4. Import the project into Eclipse

1. Extract `hospital-management-system-eclipse.zip` to a normal writable folder.
2. Open Eclipse and choose a workspace.
3. Select **File → Import… → Maven → Existing Maven Projects → Next**.
4. For **Root Directory**, browse to the extracted `hospital-management-system` folder (the folder containing `pom.xml`).
5. Ensure the `pom.xml` project is selected and click **Finish**.
6. If prompted, allow Eclipse/Maven to download dependencies. Wait for the initial build to finish.
7. If dependencies do not resolve, right-click the project → **Maven → Update Project…**, select the project, enable **Force Update of Snapshots/Releases**, and click **OK**.
8. Confirm **Project → Properties → Java Compiler** uses 17 and **Java Build Path → Libraries** points to a JDK 17 installation.

## 5. Run the application

1. Ensure MySQL Server is running and the `hospital_db` database exists.
2. Check the username/password in `application.properties`.
3. In Package Explorer expand `src/main/java` → `com.example.hospital`.
4. Right-click `HospitalApplication.java` → **Run As → Java Application** (or Spring Boot App if Spring Tools is installed).
5. Wait for the console message indicating that Tomcat started on port 8080 and the application started.
6. Open **http://localhost:8080/** in Chrome, Firefox, or Edge. The dashboard is served from `src/main/resources/static/index.html`.

If port 8080 is already in use, stop the other application or change `server.port=8080` to another free port and use that port in the browser.

## 6. Dashboard usage

- **Add:** complete all fields and click **Save Patient**. The UI sends `POST /api/v1/patients`.
- **Read:** patient records load from MySQL automatically. Click **Refresh** to reload them.
- **Update:** click **Edit** in a row, change the form values, and click **Update Patient**.
- **Delete:** click **Delete** and confirm the browser prompt.
- **Admission report:** choose both dates and click **Search Admissions**.
- **Ailment report:** enter a term such as `fever` and click **Search Ailment**. Matching is case-insensitive and partial.
- **Doctor report:** enter the exact assigned doctor name (case-insensitive) and click **Search Doctor**.
- **Doctor counts:** the report section initially displays the number of patients assigned to each doctor.

The HTML form also performs browser-side required/range checks. The backend independently validates all submitted fields; backend validation is authoritative.

## 7. REST API reference and examples

Base URL: `http://localhost:8080/api/v1/patients`

All JSON request dates must use `YYYY-MM-DD`.

### Add patient – POST `/api/v1/patients` (201 Created)

Request:

```json
{
  "patientName": "Kavya Rao",
  "age": 30,
  "gender": "Female",
  "admissionDate": "2026-11-29",
  "ailment": "Seasonal Fever",
  "assignedDoctor": "Dr. Kumar"
}
```

Example response (the generated ID depends on your database):

```json
{
  "patientId": 6,
  "patientName": "Kavya Rao",
  "age": 30,
  "gender": "Female",
  "admissionDate": "2026-11-29",
  "ailment": "Seasonal Fever",
  "assignedDoctor": "Dr. Kumar"
}
```

### Display all – GET `/api/v1/patients` (200 OK)

Returns a JSON array of patient objects in the same shape as the example above. An empty table returns `[]`.

### Get by ID – GET `/api/v1/patients/1` (200 OK)

Returns one patient JSON object. A missing ID returns 404, for example:

```json
{"timestamp":"2026-11-29T10:30:00","status":404,"error":"Not Found","message":"Patient not found with ID: 9999"}
```

### Update – PUT `/api/v1/patients/1` (200 OK)

Send the complete patient object (same fields as POST; `patientId` is not required). Returns the updated patient object. A missing ID returns 404.

### Delete – DELETE `/api/v1/patients/1` (204 No Content)

Deletes the patient and returns an empty response body. A missing ID returns 404.

### Admission report – GET `/api/v1/patients/reports/admissions?start=2026-11-20&end=2026-11-29` (200 OK)

Returns a JSON array of patients whose admission date is between the inclusive start and end dates. If start is after end, returns 400.

### Ailment report – GET `/api/v1/patients/reports/ailment?ailment=fever` (200 OK)

Returns patients whose ailment contains the supplied text, case-insensitively. No matches returns `[]`.

### Doctor report – GET `/api/v1/patients/reports/doctor?doctor=Dr.%20Kumar` (200 OK)

Returns patients assigned to the exact doctor name, case-insensitively. No matches returns `[]`.

### Doctor counts – GET `/api/v1/patients/reports/doctor-counts` (200 OK)

Example response with the included seed data:

```json
{
  "Dr. Kumar": 2,
  "Dr. Mehta": 2,
  "Dr. Rao": 1
}
```

### Validation example – POST with age 125 (400 Bad Request)

```json
{
  "timestamp": "2026-11-29T10:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "errors": { "age": "Age must be between 0 and 120" }
}
```

A blank name, gender, ailment or doctor also returns HTTP 400 with a field-specific message. A malformed date or missing required JSON property is rejected with HTTP 400.

## 8. Layer architecture

- `entity/Patient.java`: JPA entity and exact MySQL column mapping.
- `dto/PatientDTO.java`: request/response object and Bean Validation constraints.
- `repository/PatientRepository.java`: Spring Data JPA persistence and the three requested derived queries.
- `service/PatientService.java` and `PatientServiceImpl.java`: application/business operations and DTO mapping.
- `controller/PatientController.java`: REST routes and HTTP status codes.
- `exception/`: 400/404/500 JSON error responses.
- `static/`: Bootstrap dashboard, stylesheet and fetch-based JavaScript.

The specification asks for doctor or medical-department counts. The provided database schema has an `AssignedDoctor` column but no department column, so the implemented grouping is by assigned doctor. To group by department, add a department field/relationship to the schema and DTO/entity first.

## 9. Troubleshooting

| Problem | Solution |
|---|---|
| `Access denied for user 'root'` | Correct the password in `application.properties`; verify the MySQL account and privileges. |
| `Communications link failure` | Start MySQL Server and verify host/port (normally 3306). |
| `Unknown database 'hospital_db'` | Run `database/hospital_db.sql`; alternatively the JDBC URL has `createDatabaseIfNotExist=true` if the account can create databases. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL, or configure a secure MySQL account/connection. |
| `Port 8080 was already in use` | Stop the process using port 8080 or change `server.port`. |
| Maven dependencies remain red | Check internet access, then run **Maven → Update Project**. Verify Maven is configured in Eclipse. |
| `Unsupported class file/JDK version` | Set Eclipse installed JRE and project compiler compliance to JDK 17. |
| Dashboard loads but API reports network errors | Check the Eclipse console for startup/database errors and use the same host/port as the app. |
| Dashboard styles do not load | Bootstrap is loaded from a CDN; check internet access. Local `css/style.css` is packaged in the app. |
| Sample rows appear twice | The SQL seed insert is intended to be run once. If rerun, remove existing rows first or use a fresh database. |

## 10. Build and verification

From the project directory, run `mvn clean test` (or in Eclipse right-click project → **Run As → Maven test**). This project includes the Spring Boot test dependency but no database-dependent automated integration test. A successful Maven build verifies compilation and packaging; runtime CRUD/report behavior should be verified with the dashboard against your local MySQL server.

**Build note:** This project was generated as a complete source project. The environment used to prepare this ZIP did not have Maven installed, so a Maven compile/test was not run here. Do not treat the ZIP creation as a successful compile or live MySQL test.
