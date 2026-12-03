# Employee Management System (Eclipse / Spring Boot / MySQL)

## Included
- Existing REST CRUD and report features preserved.
- Experience years are calculated from Date of Joining and included in API responses and the redesigned employee directory.
- Refreshed responsive PeopleDesk dashboard.
- MySQL configuration supports local defaults and environment overrides.

## Run in Eclipse
1. Install JDK 17 (or compatible) and Eclipse IDE for Java.
2. Create a MySQL database: `CREATE DATABASE employee_db;`
3. Import > Existing Maven Projects, select this project folder.
4. In `src/main/resources/application.properties`, set your local MySQL username/password or environment variables `DB_USERNAME`, `DB_PASSWORD`.
5. Run `EmployeeManagementSystemApplication.java` as Java Application.
6. Open `http://localhost:8080`.

## API
- `GET /api/v1/employees`
- `POST /api/v1/employees`
- `GET /api/v1/employees/{empNo}`
- `PUT /api/v1/employees/{empNo}`
- `DELETE /api/v1/employees/{empNo}`
- Reports: `/reports/prefix?letter=`, `/reports/experience?years=`, `/reports/salary?minSalary=`

## Experience
Experience is computed as completed years between DoJ and today's date. It is not a manually entered or persisted field, so it stays consistent with the joining date.

## Railway note
Connect the application to Railway MySQL using Railway's database host/port/database/user/password as environment configuration. Do not commit production credentials. Railway's `DATABASE_URL` may use a URI format; Spring's datasource expects a JDBC URL, so configure a JDBC-compatible URL or set `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD` directly.


## PeopleDesk dashboard update
The dashboard now uses the updated responsive PeopleDesk design. Employee experience is calculated from Date of Joining on the server and returned as `experienceYears` in the API response; it is displayed in the directory and is not a separate MySQL column. Use Ctrl+F5 in the browser after replacing the project to refresh static assets.
