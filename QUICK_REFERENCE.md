# TASS Application - Quick Reference Guide

## Quick Start (5 Minutes)

### 1. Ensure MySQL is Running
```bash
mysql -u root -p -e "SELECT 1;"
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS tass_db;"
```

### 2. Start Backend (Terminal 1)
```bash
cd c:\Users\imedj\tass\backend
mvn spring-boot:run
# Wait for: "Started TassApplication in X seconds"
```

### 3. Start Frontend (Terminal 2)
```bash
cd c:\Users\imedj\tass\frontend
npm install  # First time only
npm start
# Wait for: "Application bundle generated successfully"
```

### 4. Open Browser
```
http://localhost:4200
```

### 5. Test CRUD
- ✓ Add user: Fill form & click "Add User"
- ✓ View users: Users appear in table
- ✓ Delete user: Click "Delete" button
- ✓ Verify DB: `mysql -u root -p tass_db -e "SELECT * FROM users;"`

---

## Key Directories

```
backend/src/main/java/com/tass/
├── controller/      → UserController.java         (REST endpoints)
├── service/         → UserService.java            (Business logic)
├── repository/      → UserRepository.java         (Database access)
├── entity/          → User.java                   (Data model)
└── config/          → CorsConfig.java             (CORS configuration)

frontend/src/app/
├── components/      → user-list/                  (UI component)
├── services/        → user.service.ts            (API calls)
├── models/          → user.model.ts              (TypeScript interface)
└── environments/    → environment.ts             (API configuration)
```

---

## Configuration Files

### Backend: application.properties
```properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/tass_db
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
```

**Change DB Credentials?** Update username/password here.

---

### Frontend: environment.ts
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

**Change Backend URL?** Update `apiUrl` here.

---

## API Endpoints

| Method | URL | Body | Response |
|--------|-----|------|----------|
| GET | `/api/users` | - | `[User]` |
| GET | `/api/users/1` | - | `User` |
| POST | `/api/users` | `{name, email}` | `User` |
| PUT | `/api/users/1` | `{name, email}` | `User` |
| DELETE | `/api/users/1` | - | Empty |

### Test via curl

```bash
# Get all users
curl -X GET http://localhost:8080/api/users

# Create user
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'

# Delete user
curl -X DELETE http://localhost:8080/api/users/1
```

---

## Common Issues & Fixes

### Port Already in Use

**Port 8080**:
```bash
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

**Port 4200**:
```bash
ng serve --port 4201
```

---

### Database Connection Error

```bash
# Check MySQL is running
mysql -u root -p -e "SELECT 1;"

# Create database if missing
mysql -u root -p -e "CREATE DATABASE tass_db;"

# Check tables created
mysql -u root -p tass_db -e "SHOW TABLES;"
```

---

### CORS Error in Browser

**Browser Console Error**:
```
Access to XMLHttpRequest from origin blocked by CORS policy
```

**Fix**:
1. Verify `CorsConfig.java` exists in backend
2. Check `.allowedOrigins("http://localhost:4200")`
3. Restart backend with: `mvn spring-boot:run`

---

### Frontend Shows Blank Page

**Fix**:
1. Open DevTools: `F12` → Console tab
2. Check for errors
3. Verify `environment.ts` has correct `apiUrl`
4. Clear browser cache: `Ctrl+Shift+Delete`

---

## File Quick Edit Guide

### Change Backend to Different Port

**File**: `backend/src/main/resources/application.properties`
```properties
server.port=8081  # Change from 8080
```

**Also update Frontend**: `frontend/src/environments/environment.ts`
```typescript
apiUrl: 'http://localhost:8081/api'  # Update port
```

---

### Change MySQL Credentials

**File**: `backend/src/main/resources/application.properties`
```properties
spring.datasource.username=your_user
spring.datasource.password=your_password
spring.datasource.url=jdbc:mysql://localhost:3306/tass_db
```

---

### Change Frontend Port

**Command**:
```bash
ng serve --port 4300
```

Access at: `http://localhost:4300`

---

## Project Dependencies

### Backend pom.xml

| Dependency | Version | Purpose |
|-----------|---------|---------|
| spring-boot-starter-web | 3.2.0 | REST APIs |
| spring-boot-starter-data-jpa | 3.2.0 | Database ORM |
| mysql-connector-java | 8.0.33 | MySQL driver |
| lombok | Latest | Less boilerplate |

### Frontend package.json

| Package | Version | Purpose |
|---------|---------|---------|
| @angular/core | ^17.0.0 | Framework |
| @angular/forms | ^17.0.0 | Forms |
| @angular/common | ^17.0.0 | Common utilities |
| rxjs | ^7.8.0 | Async handling |

---

## Code Examples

### Adding a New REST Endpoint

**1. Backend Controller** (`UserController.java`):
```java
@GetMapping("/by-email/{email}")
public ResponseEntity<User> getUserByEmail(@PathVariable String email) {
    return userService.getUserByEmail(email)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
}
```

**2. Backend Service** (`UserService.java`):
```java
public Optional<User> getUserByEmail(String email) {
    return userRepository.findByEmail(email);
}
```

**3. Frontend Service** (`user.service.ts`):
```typescript
getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/by-email/${email}`)
        .pipe(catchError(this.handleError));
}
```

**4. Frontend Component** (`user-list.component.ts`):
```typescript
searchUserByEmail(email: string) {
    this.userService.getUserByEmail(email).subscribe(
        user => console.log('User found:', user),
        error => console.error('Error:', error)
    );
}
```

---

### Adding Form Validation

**Frontend Component**:
```typescript
addUser(): void {
    if (!this.newUser.name?.trim()) {
        this.errorMessage = 'Name is required';
        return;
    }
    if (!this.newUser.email?.includes('@')) {
        this.errorMessage = 'Valid email required';
        return;
    }
    // Create user...
}
```

---

## Debugging Tips

### Backend Debugging

**Enable SQL Logging** (`application.properties`):
```properties
spring.jpa.show-sql=true
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
```

**Then see all SQL in console**:
```
Hibernate: select user0_.id, user0_.email, user0_.name from users user0_
```

---

### Frontend Debugging

**Check Network Requests** (`F12` → Network tab):
- Filter to XHR/Fetch
- Click on request to see:
  - Request Headers (Origin, etc.)
  - Response Headers (Access-Control-Allow-Origin)
  - Request Body (JSON data)
  - Response Body (Server response)

**Check Console Errors** (`F12` → Console):
- Look for any red errors
- Check CORS errors
- Verify API URL is correct

---

### Database Debugging

**Check Data**:
```bash
mysql -u root -p tass_db -e "SELECT * FROM users;"
```

**Check Table Structure**:
```bash
mysql -u root -p tass_db -e "DESCRIBE users;"
```

**Check Database Size**:
```bash
mysql -u root -p -e "SELECT table_name, round(((data_length + index_length) / 1024 / 1024), 2) as 'Size in MB' FROM information_schema.TABLES WHERE table_schema = 'tass_db';"
```

---

## Build for Production

### Backend

```bash
cd backend
mvn clean package -DskipTests
java -jar target/backend-1.0.0.jar
```

JAR file location: `backend/target/backend-1.0.0.jar`

---

### Frontend

```bash
cd frontend
ng build --configuration production
```

Output location: `frontend/dist/tass-frontend/`

Deploy to web server (Nginx, Apache, AWS S3, etc.)

---

## Performance Optimization

### Backend
- Add database indexing on frequently queried columns
- Use pagination for large result sets
- Cache responses with appropriate HTTP headers

### Frontend
- Lazy load components not needed initially
- Use OnPush change detection strategy
- Unsubscribe from observables to prevent memory leaks

---

## Testing Commands

### Test Backend REST API

```bash
# Test endpoint accessibility
curl http://localhost:8080/api/users

# Test with custom response format
curl -s http://localhost:8080/api/users | jq '.'

# Test creation
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com"}'
```

### Test Frontend Component

```bash
# Run unit tests
cd frontend
ng test

# Build angular project
ng build

# Analyze bundle size
ng build --stats-json
```

---

## Git Commands (For Version Control)

```bash
# Initialize repository
git init

# Add all files
git add .

# First commit
git commit -m "Initial TASS full-stack application setup"

# Create backend branch
git checkout -b backend/features

# Switch back to main
git checkout main
```

---

## Documentation References

- [Spring Boot Docs](https://spring.io/projects/spring-boot)
- [Angular Docs](https://angular.io/docs)
- [JPA Docs](https://docs.oracle.com/cd/E19798-01/821-1841/bnbqa/index.html)
- [MySQL Docs](https://dev.mysql.com/doc/)
- [RxJS Docs](https://rxjs.dev/api)

---

## Success Checklist

- [ ] MySQL running with `tass_db` database
- [ ] Backend running on port 8080
- [ ] Frontend running on port 4200
- [ ] Can see user management UI in browser
- [ ] Can create users via form
- [ ] Can see users in table
- [ ] Can delete users
- [ ] Users persist in MySQL database
- [ ] No errors in browser console
- [ ] No errors in backend console

All checked? ✓ **You're ready to deploy!**

---

## Next Steps

1. **Understand the data flow** → Read ARCHITECTURE.md
2. **Add new features** → Try adding an update/edit form
3. **Deploy to production** → Use docker or cloud platform
4. **Add authentication** → Implement JWT or OAuth2
5. **Add frontend framework** → Bootstrap or Material Design

---

**You now have a production-ready full-stack foundation!**
