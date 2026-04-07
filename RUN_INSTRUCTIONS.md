# TASS Full-Stack Application - Run & Integration Guide

---

## Architecture Overview

```
Frontend (Angular - Port 4200)
         ↓
      API Calls (HTTP)
         ↓
Backend (Spring Boot - Port 8080)
         ↓
Database (MySQL - Port 3306)
```

### Data Flow: Frontend → Backend → Database → Backend → Frontend

1. **User Action** (Frontend): User creates a new user via the form
2. **HTTP POST** (Frontend → Backend): Angular sends request to `POST http://localhost:8080/api/users`
3. **Controller** (Backend): `UserController::createUser()` receives request
4. **Service Layer** (Backend): `UserService::createUser()` validates data
5. **Repository** (Backend): `UserRepository.save()` persists to database
6. **Database** (MySQL): Data inserted into `users` table
7. **Response** (Backend → Frontend): Backend returns created user with auto-generated ID
8. **Angular Service** (Frontend): Response processed and added to user list
9. **UI Update** (Frontend): New user appears in the table

---

## Prerequisites

Before starting, ensure you have:

✓ **Java 17+** installed
```bash
java -version
```

✓ **Maven 3.6+** installed
```bash
mvn -version
```

✓ **Node.js 18+** and npm installed
```bash
node -version
npm -version
```

✓ **Angular CLI 17** installed globally
```bash
npm install -g @angular/cli@17
ng version
```

✓ **MySQL 8.0+** installed and running
```bash
mysql -u root -p -e "SELECT VERSION();"
```

✓ **MySQL Database created**
```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS tass_db;"
```

See `DATABASE.md` for detailed MySQL setup.

---

## Step 1: Backend Setup & Run

### 1.1 Navigate to Backend Directory
```bash
cd c:\Users\imedj\tass\backend
```

### 1.2 Install Maven Dependencies
```bash
mvn clean install
```
This downloads all required dependencies listed in `pom.xml`:
- Spring Boot 3.2.0
- Spring Web
- Spring Data JPA
- MySQL Connector
- Lombok

**Expected Output:**
```
[INFO] BUILD SUCCESS
[INFO] Total time: 45s
```

### 1.3 Run the Backend Server
```bash
mvn spring-boot:run
```

**Or run the JAR directly after building:**
```bash
mvn clean package -DskipTests
java -jar target/backend-1.0.0.jar
```

### 1.4 Verify Backend is Running

Expected console output:
```
2026-02-20 10:30:00.000  INFO 12345 --- [main] com.tass.TassApplication : 
Starting TassApplication on your-pc with PID 12345
...
2026-02-20 10:30:05.000  INFO 12345 --- [main] o.s.b.w.embedded.tomcat.TomcatWebServer  : 
Tomcat started on port(s): 8080 (http)
2026-02-20 10:30:05.000  INFO 12345 --- [main] com.tass.TassApplication : 
Started TassApplication in 5.123 seconds
```

### 1.5 Test Backend is Accessible

Open browser or run in new terminal:
```bash
curl -X GET http://localhost:8080/api/users
```

Expected response:
```json
[]
```
(Empty array because no users exist yet)

If you get a response, ✓ **Backend is working!**

### 1.6 Verify Database Connection

Check the backend console for:
```
Hibernate: create table users (...)
```

This confirms JPA auto-created the `users` table.

Verify in MySQL:
```bash
mysql -u root -p tass_db -e "DESCRIBE users;"
```

---

## Step 2: Frontend Setup & Run

### 2.1 Navigate to Frontend Directory

Open **new terminal** and run:
```bash
cd c:\Users\imedj\tass\frontend
```

### 2.2 Install Node Dependencies

```bash
npm install
```

This installs all packages from `package.json`:
- Angular 17
- Angular Forms & Router
- RxJS
- TypeScript

**Expected Output:**
```
added XXX packages in XXs
```

### 2.3 Verify Angular CLI Works

```bash
ng version
```

Should show Angular 17.x.x

### 2.4 Run Angular Development Server

```bash
npm start
```

Or:
```bash
ng serve
```

**Expected Output:**
```
Application bundle generated successfully. (X.XX MB)

Initial Chunk Files   | Names         | Size
vendor.js             | vendor        | 3.45 MB
styles.css            | styles        | 15.23 kB
main.js               | main          | 456 kB
polyfills.js          | polyfills     | 315 kB
runtime.js            | runtime       | 42 kB

Build at: 2026-02-20T10:35:00.000Z - Hash: a1b2c3d4e5f6 - Time: 45s

✔ Compiled successfully.
⠙ Building...

Application bundle generated successfully. (X.XX MB)
```

### 2.5 Access Frontend in Browser

Open browser and navigate to:
```
http://localhost:4200
```

You should see:
- **Title**: "User Management System"
- **Form**: For adding new users (Name, Email fields)
- **Table**: Empty (no users yet)

If you see this, ✓ **Frontend is working!**

---

## Step 3: End-to-End Testing (CRUD Operations)

### Test 1: Create User

**In the Frontend UI:**
1. Fill in form:
   - Name: `John Doe`
   - Email: `john@example.com`
2. Click "Add User" button
3. **Expected**: User appears in table with auto-generated ID

**Verify in Backend Console:**
```
[INFO] Creating new user with email: john@example.com
[DEBUG] Hibernate: insert into users (email, name) values (?, ?)
```

**Verify in Database:**
```bash
mysql -u root -p tass_db -e "SELECT * FROM users;"
```

Expected output:
```
+----+----------+------------------+
| id | name     | email            |
+----+----------+------------------+
| 1  | John Doe | john@example.com |
+----+----------+------------------+
```

---

### Test 2: Create Another User

**In the Frontend UI:**
1. Fill in form:
   - Name: `Jane Smith`
   - Email: `jane@example.com`
2. Click "Add User" button
3. **Expected**: Second user appears in table

**Verify in Database:**
```bash
mysql -u root -p tass_db -e "SELECT COUNT(*) as user_count FROM users;"
```

Expected: `2` users in database

---

### Test 3: Read/List Users

**Test API Endpoint Directly:**
```bash
curl -X GET http://localhost:8080/api/users
```

Expected JSON Response:
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com"
  }
]
```

**Frontend UI:**
- Both users should be visible in the table
- Table should show: ID, Name, Email, Delete button

---

### Test 4: Delete User

**In the Frontend UI:**
1. Click "Delete" button next to John Doe
2. Confirm deletion dialog
3. **Expected**: John Doe removed from table
4. Success message appears: "User deleted successfully!"

**Verify in Database:**
```bash
mysql -u root -p tass_db -e "SELECT * FROM users WHERE id = 1;"
```

Expected: No results (user deleted)

**Verify in Database (Remaining):**
```bash
mysql -u root -p tass_db -e "SELECT * FROM users;"
```

Expected: Only Jane Smith remains

---

### Test 5: CORS Configuration

**Test that CORS is properly configured:**

Open browser Developer Tools (F12) → Network tab, then:
1. Refresh frontend page
2. Check API requests to `http://localhost:8080/api/users`
3. Verify request headers include:
   ```
   Origin: http://localhost:4200
   ```
4. Verify response headers include:
   ```
   Access-Control-Allow-Origin: http://localhost:4200
   Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
   ```

If you see these headers, ✓ **CORS is working!**

---

### Test 6: Error Handling

**Test duplicate email error:**
1. In Frontend, try to create user with email already in database
2. **Expected**: Error message appears: "Failed to create user: User with email... already exists"

**Test invalid data:**
1. Try to submit form with empty fields
2. **Expected**: Validation error: "Please fill in all fields"

---

## Troubleshooting

### Issue: Backend won't start - Port 8080 in use

**Solution 1: Kill process using port 8080**
```bash
# Windows - Find and kill process
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8080 | xargs kill -9
```

**Solution 2: Change port in `application.properties`**
```properties
server.port=8081
```
Then start with: `mvn spring-boot:run`

---

### Issue: Frontend won't start - Port 4200 in use

**Solution 1: Kill process using port 4200**
```bash
# Windows
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:4200 | xargs kill -9
```

**Solution 2: Use different port**
```bash
ng serve --port 4201
```
Access at `http://localhost:4201`

---

### Issue: Database connection error

**Error Message:**
```
com.mysql.cj.jdbc.exceptions.CommunicationsException: 
Communications link failure
```

**Solution:**
1. Verify MySQL is running:
   ```bash
   mysql -u root -p -e "SELECT 1;"
   ```
2. Verify credentials in `application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=root
   ```
3. Verify database exists:
   ```bash
   mysql -u root -p -e "SHOW DATABASES;"
   ```

---

### Issue: Frontend can't reach backend (CORS error)

**Error in Browser Console:**
```
Access to XMLHttpRequest... blocked by CORS policy
```

**Verify CORS configuration:**
1. Backend must have `@CrossOrigin(origins = "http://localhost:4200")`
2. Check `CorsConfig.java` is in correct package
3. Restart backend server after changes

---

### Issue: Frontend shows blank page

**Solution:**
1. Check browser console (F12) for errors
2. Verify `http://localhost:4200` is accessible
3. Clear browser cache: `Ctrl+Shift+Delete`
4. Check `environment.ts` points to `http://localhost:8080/api`

---

### Issue: Users not appearing in table after creation

**Solution:**
1. Check browser console for HTTP errors
2. Verify backend is running and accessible
3. Check network requests in browser DevTools
4. Verify CORS headers are present
5. Check backend console for errors

---

## File Structure Summary

```
c:\Users\imedj\tass\
├── backend/                          # Spring Boot Application
│   ├── pom.xml                       # Maven configuration
│   ├── src/main/
│   │   ├── java/com/tass/
│   │   │   ├── TassApplication.java  # Main entry point
│   │   │   ├── controller/           # REST endpoints
│   │   │   ├── service/              # Business logic
│   │   │   ├── repository/           # Data access
│   │   │   ├── entity/               # JPA entities
│   │   │   └── config/               # Spring configuration
│   │   └── resources/
│   │       └── application.properties # Database config
│   └── target/                       # Compiled JAR files
│
├── frontend/                         # Angular Application
│   ├── package.json                  # NPM configuration
│   ├── angular.json                  # Angular build config
│   ├── tsconfig.json                 # TypeScript config
│   ├── src/
│   │   ├── main.ts                   # Angular entry point
│   │   ├── index.html                # HTML root
│   │   ├── styles.css                # Global styles
│   │   ├── environments/             # Environment configs
│   │   │   ├── environment.ts
│   │   │   └── environment.prod.ts
│   │   └── app/
│   │       ├── app.component.ts|html|css
│   │       ├── app-routing.module.ts
│   │       ├── app.module.ts
│   │       ├── models/               # TypeScript interfaces
│   │       │   └── user.model.ts
│   │       ├── services/             # API services
│   │       │   └── user.service.ts
│   │       └── components/
│   │           └── user-list/        # User management component
│   │               ├── .component.ts|html|css
│   │               └── .component.spec.ts
│   └── dist/                         # Production build output
│
└── DATABASE.md                       # Database setup guide
└── RUN_INSTRUCTIONS.md              # This file
```

---

## Production Build

### Build Backend for Production

```bash
cd backend
mvn clean package
java -jar target/backend-1.0.0.jar
```

### Build Frontend for Production

```bash
cd frontend
ng build --configuration production
```

Output in `frontend/dist/tass-frontend/`

Deploy to web server (Nginx, Apache, etc.)

---

## Summary Checklist

- [ ] MySQL installed and `tass_db` database created
- [ ] Backend started successfully on port 8080
- [ ] Frontend started successfully on port 4200
- [ ] User created via UI appears in database
- [ ] User deleted via UI disappears from database
- [ ] CORS headers present in API responses
- [ ] No errors in browser console
- [ ] Spring Boot console shows successful requests

---

## Key Ports & URLs

| Service | Port | URL | Purpose |
|---------|------|-----|---------|
| Backend | 8080 | http://localhost:8080/api | REST API |
| Frontend | 4200 | http://localhost:4200 | Web UI |
| MySQL | 3306 | localhost | Database |

---

## API Endpoints Reference

```
GET    /api/users          - Get all users
GET    /api/users/{id}     - Get user by ID
POST   /api/users          - Create new user
PUT    /api/users/{id}     - Update user
DELETE /api/users/{id}     - Delete user
```

---

## Next Steps After Setup

1. ✓ Understand the data flow through all three layers
2. ✓ Explore backend code structure (controller → service → repository)
3. ✓ Explore frontend code structure (service → component)
4. ✓ Add new features (e.g., update user form)
5. ✓ Deploy to production environment

---

**You now have a production-ready foundation for a full-stack application!**
