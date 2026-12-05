# Railway deployment

1. Push this project folder (`employee-management-system`) to GitHub.
2. In Railway create/add a MySQL service.
3. Deploy the Spring Boot service from the repository and set its Root Directory to `/employee-management-system` (or the folder containing this pom.xml).
4. Add service variables using Railway MySQL variable references:
   - `MYSQLHOST` = MySQL service host
   - `MYSQLPORT` = MySQL service port
   - `MYSQLDATABASE` = database name
   - `MYSQLUSER` = database user
   - `MYSQLPASSWORD` = database password
5. Redeploy. `server.port` reads Railway's `PORT`.
6. Open the generated public domain; the static dashboard is served by Spring Boot at `/`.

Do not commit real database credentials. For local execution, defaults expect MySQL at localhost:3306, database `employee_db`, user `root`, and blank password; override environment variables if your local setup differs.
