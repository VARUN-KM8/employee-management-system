
# Employee Management System

A web-based Employee Management System developed using Spring Boot, MySQL, HTML, CSS, Bootstrap, and JavaScript. The application provides employee record management, validation, dashboard statistics, and employee reports.

## Project Overview

The Employee Management System helps an organization maintain employee details digitally. Users can add new employees, view employee records, update information, delete records, and generate reports.

## Screenshots

### Employee Dashboard
![Employee Dashboard](screenshots/dashboard.png)

### Employee List
![Employee List](screenshots/employee-list.png)

### Add Employee
![Add Employee](screenshots/add-employee.png)

### Employee Reports
![Employee Reports](screenshots/reports.png)

### MySQL Database
![MySQL Database](screenshots/database.png)

## Technologies Used

- **Backend:** Java 17, Spring Boot
- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript
- **Database:** MySQL 8
- **ORM:** Spring Data JPA / Hibernate
- **API:** REST API
- **Tools:** Spring Tool Suite (STS), MySQL Workbench, Postman

## Features

- Add new employee records
- View all employee records
- Update employee details
- Delete employee records
- Automatic employee ID generation
- Input validation
- Dashboard statistics for total, male, and female employees
- Search employees by name prefix
- Employee experience report
- Salary-based report
- Responsive interface for desktop and mobile
- Persistent storage using MySQL

## Employee Details

| Field | Description |
|---|---|
| Employee Number | Auto-generated unique ID |
| Employee Name | Employee's full name |
| Date of Joining | Employee joining date |
| Gender | Employee gender |
| Basic Salary | Employee's basic salary |

## Project Architecture

The application follows a layered architecture:

1. **Controller Layer** – Handles HTTP requests and responses.
2. **Service Layer** – Contains business logic.
3. **Repository Layer** – Communicates with the database using Spring Data JPA.
4. **Entity Layer** – Represents employee data in the database.
5. **Frontend Layer** – HTML, CSS, Bootstrap, and JavaScript.

Architecture flow:

`Frontend → Controller → Service → Repository → MySQL Database`

## REST API Endpoints

### Employee APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/employees` | Add employee |
| GET | `/api/v1/employees` | Get all employees |
| GET | `/api/v1/employees/{empNo}` | Get employee by ID |
| PUT | `/api/v1/employees/{empNo}` | Update employee |
| DELETE | `/api/v1/employees/{empNo}` | Delete employee |

### Report APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/reports/prefix?letter=S` | Search employees by name prefix |
| GET | `/reports/experience?years=1` | Filter employees by experience |
| GET | `/reports/salary?minSalary=25000` | Filter employees by minimum salary |

## Database Configuration

Database name:

`employee_db`

Create the database in MySQL:

```sql
CREATE DATABASE employee_db;
```

The database configuration is stored in:

`src/main/resources/application.properties`

Configure your MySQL username and password according to your local installation.

**Note:** Do not upload real passwords, API keys, or other secrets to a public repository.

## How to Run the Project

### Prerequisites

- Java 17
- MySQL Server
- Maven
- Spring Tool Suite (STS) or Eclipse

### Steps

1. Clone the repository:

```bash
git clone https://github.com/poojarysampath8-del/employee-management-system.git
```

2. Open the project in Spring Tool Suite as a Maven project.

3. Start your MySQL server.

4. Create the database:

```sql
CREATE DATABASE employee_db;
```

5. Configure your database credentials in `application.properties`.

6. Run the project as a Spring Boot application.

7. Open your browser:

```text
http://localhost:8080
```

## Validation

- Employee name cannot be empty.
- Employee name accepts valid letters and spaces.
- Date of joining cannot be a future date.
- Gender must be selected.
- Salary must be greater than zero.
- Experience report accepts non-negative whole numbers.
- Prefix report accepts letters only.
- Salary report accepts valid numeric values.

## Frontend Structure

The frontend is located in:

`src/main/resources/static/`

| File | Description |
|---|---|
| `index.html` | Main web page |
| `style.css` | UI styling and responsive design |
| `script.js` | Frontend logic and API integration |

## Future Enhancements

- Admin login and authentication
- Role-based access control
- Pagination and sorting
- Export reports to Excel or PDF
- Employee profile photos
- Advanced search and filtering

## Author

**Sampath Poojary**

- GitHub: [poojarysampath8-del](https://github.com/poojarysampath8-del)
- LinkedIn: [sampath-poojary-b87671309](https://www.linkedin.com/in/sampath-poojary-b87671309/)

---

Developed as an academic project to demonstrate Java, Spring Boot, REST API development, MySQL database integration, and frontend web development.
