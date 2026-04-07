# TASS Full-Stack Application - Architecture & Data Flow Guide

---

## Table of Contents

1. [System Architecture](#system-architecture)
2. [Component Breakdown](#component-breakdown)
3. [Data Flow: Complete End-to-End](#data-flow-complete-end-to-end)
4. [Technology Stack](#technology-stack)
5. [Code Organization](#code-organization)
6. [Design Patterns Used](#design-patterns-used)

---

## System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                             │
│                   (Angular - Port 4200)                      │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ UserListComponent                                    │  │
│  │ - Displays user list in table                       │  │
│  │ - Form for creating new users                       │  │
│  │ - Delete buttons for each user                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↓ ↑                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ UserService (HttpClient)                            │  │
│  │ - Calls backend REST API                            │  │
│  │ - Handles HTTP requests/responses                   │  │
│  │ - Error handling                                    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                        HTTP/JSON
                        (CORS)
┌─────────────────────────────────────────────────────────────┐
│                    SERVER LAYER                             │
│               (Spring Boot - Port 8080)                      │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ UserController (@RestController)                    │  │
│  │ - Receives HTTP requests from Angular              │  │
│  │ - Maps HTTP methods to service calls               │  │
│  │ - Returns JSON responses                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↓ ↑                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ UserService (@Service)                              │  │
│  │ - Contains business logic                           │  │
│  │ - Validates data                                    │  │
│  │ - Calls repository methods                          │  │
│  │ - Handles exceptions                                │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↓ ↑                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ UserRepository (JpaRepository)                       │  │
│  │ - Communicates with database                        │  │
│  │ - Generates SQL from entity annotations             │  │
│  │ - Provides CRUD methods                             │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                      JDBC / SQL
┌─────────────────────────────────────────────────────────────┐
│                    DATA LAYER                               │
│                (MySQL - Port 3306)                          │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ MySQL Database: tass_db                            │  │
│  │                                                    │  │
│  │ Table: users                                       │  │
│  │ ┌─────────┬──────────────┬────────────────┐       │  │
│  │ │ id (PK) │ name         │ email (UNIQUE) │       │  │
│  │ ├─────────┼──────────────┼────────────────┤       │  │
│  │ │ 1       │ John Doe     │ john@ex.com    │       │  │
│  │ │ 2       │ Jane Smith   │ jane@ex.com    │       │  │
│  │ └─────────┴──────────────┴────────────────┘       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Breakdown

### 1. Frontend (Angular)

#### **Models/Interfaces**

**File**: `src/app/models/user.model.ts`

```typescript
interface User {
  id?: number;           // Optional until created
  name: string;          // User's name
  email: string;         // User's email (unique)
}
```

**Purpose**: 
- Defines the structure of User data
- Used for type-checking in TypeScript
- Mirrors backend entity structure

---

#### **Services**

**File**: `src/app/services/user.service.ts`

```typescript
export class UserService {
  private apiUrl = 'http://localhost:8080/api/users';
  
  constructor(private http: HttpClient) { }

  // Methods:
  getAllUsers(): Observable<User[]>
  getUserById(id: number): Observable<User>
  createUser(user: User): Observable<User>
  updateUser(id: number, user: User): Observable<User>
  deleteUser(id: number): Observable<void>
}
```

**Purpose**:
- Encapsulates all API communication
- Uses Angular's `HttpClient` for HTTP requests
- Returns RxJS Observables for reactive programming
- Implements error handling

**Why Separate Service?**
- ✓ Reusable across multiple components
- ✓ Testable isolation
- ✓ Follows Single Responsibility Principle
- ✓ Easy to mock for testing

---

#### **Components**

**File**: `src/app/components/user-list/user-list.component.ts`

```typescript
export class UserListComponent implements OnInit {
  users: User[] = [];
  newUser: User = { name: '', email: '' };
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();  // Called when component initializes
  }

  // Methods:
  loadUsers(): void
  addUser(): void
  deleteUser(id: number): void
}
```

**Purpose**:
- Manages user interface for viewing/managing users
- Handles user interactions (form submission, delete button)
- Updates UI based on data changes
- Displays loading/error states

**Component Lifecycle**:
1. Component created → `constructor` called
2. Component initialized → `ngOnInit` called
3. User interacts → methods called
4. UI updated via data binding

---

### 2. Backend (Spring Boot)

#### **Entities**

**File**: `src/main/java/com/tass/entity/User.java`

```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 100, unique = true)
    private String email;
}
```

**Annotations Explained**:
- `@Entity`: This is a JPA entity mapping to database
- `@Table`: Specifies the table name in database
- `@Id`: Designates this as primary key
- `@GeneratedValue`: Auto-increment on database
- `@Column`: Specifies column constraints
- `@Lombok`: Generates getters/setters/constructors

**Purpose**:
- Bridge between Java objects and database rows
- JPA automatically handles SQL generation
- Validates constraints (nullable, unique)

---

#### **Repositories**

**File**: `src/main/java/com/tass/repository/UserRepository.java`

```java
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
```

**Purpose**:
- Data access layer
- Spring Data JPA automatically implements CRUD methods:
  - `save()` - Create/Update
  - `findById()` - Read by ID
  - `findAll()` - Read all
  - `delete()` - Delete
  - `deleteById()` - Delete by ID
- Custom method `findByEmail()` for email lookups

**Why JpaRepository?**
- ✓ Boilerplate code is auto-generated
- ✓ Adds pagination support
- ✓ Type-safe queries
- ✓ Built-in transaction handling

---

#### **Services**

**File**: `src/main/java/com/tass/service/UserService.java`

```java
@Service
@RequiredArgsConstructor
@Transactional
public class UserService {
    private final UserRepository userRepository;

    // Public methods called by controller:
    public List<User> getAllUsers()
    public Optional<User> getUserById(Long id)
    public User createUser(User user)
    public User updateUser(Long id, User userDetails)
    public void deleteUser(Long id)
}
```

**Purpose**:
- Business logic layer
- Validates data BEFORE persistence
- Checks for duplicate emails
- Handles error scenarios
- Manages transactions

**Why Separate Service?**
- ✓ Controllers stay thin (no business logic)
- ✓ Reusable by multiple controllers
- ✓ Easier to test
- ✓ Centralized validation rules

**Example: createUser() Flow**
```
1. Receive user object from controller
2. Check if email already exists
3. If exists: throw exception
4. If not: call repository.save()
5. Repository persists to database
6. Return saved user to controller
```

---

#### **Controllers**

**File**: `src/main/java/com/tass/controller/UserController.java`

```java
@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers()

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id)

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user)

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User userDetails)

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id)
}
```

**REST Endpoints Mapped**:

| HTTP Method | Endpoint | Action | Response Code |
|-------------|----------|--------|---------------|
| GET | `/users` | List all users | 200 OK |
| GET | `/users/{id}` | Get user by ID | 200 OK / 404 Not Found |
| POST | `/users` | Create new user | 201 Created / 400 Bad Request |
| PUT | `/users/{id}` | Update user | 200 OK / 404 Not Found |
| DELETE | `/users/{id}` | Delete user | 204 No Content / 404 Not Found |

**Annotations Explained**:
- `@RestController`: Combines `@Controller` + `@ResponseBody` (returns JSON)
- `@RequestMapping`: Base path for all endpoints
- `@CrossOrigin`: Enables CORS for specified origins
- `@GetMapping`, `@PostMapping`, etc.: HTTP method handlers
- `@PathVariable`: Extracts value from URL path
- `@RequestBody`: Deserializes JSON request body to object
- `ResponseEntity`: Wraps response with HTTP status code

**Purpose**:
- Entry point for API requests
- Maps HTTP requests to service methods
- Returns appropriate HTTP status codes
- Handles exceptions and returns error responses

---

#### **Configuration**

**File**: `src/main/java/com/tass/config/CorsConfig.java`

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
            .allowedOrigins("http://localhost:4200")
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
            .allowedHeaders("*")
            .allowCredentials(true)
            .maxAge(3600);
    }
}
```

**Purpose**:
- Allows Angular frontend to make requests to backend
- Without CORS: browsers block cross-origin requests
- Specifies which origins, methods, headers are allowed

---

### 3. Database (MySQL)

#### **User Table**

```sql
CREATE TABLE users (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Column Specifications**:

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `name` | VARCHAR(100) | NOT NULL | User's name (required) |
| `email` | VARCHAR(100) | NOT NULL, UNIQUE | User's email (required, one per user) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | When user was created |

**Created By**: JPA/Hibernate automatically when backend starts (if `ddl-auto=update`)

---

## Data Flow: Complete End-to-End

### Scenario: User Creates a New User

```
1. USER ACTION (Frontend)
   └─ User fills form: Name="John", Email="john@example.com"
   └─ Clicks "Add User" button

2. COMPONENT HANDLER (UserListComponent.addUser())
   └─ Validates input (not empty)
   └─ Sets loading = true
   └─ Calls userService.createUser(newUser)

3. HTTP REQUEST (UserService → Network)
   └─ Method: POST
   └─ URL: http://localhost:8080/api/users
   └─ Body: { "name": "John", "email": "john@example.com" }
   └─ Headers: Content-Type: application/json, Origin: http://localhost:4200

4. CORS CHECK (Browser)
   └─ Backend response includes: Access-Control-Allow-Origin: http://localhost:4200
   └─ ✓ CORS check passes, request allowed

5. CONTROLLER RECEIVES REQUEST (UserController.createUser())
   └─ @PostMapping receives JSON
   └─ @RequestBody deserializes to User object
   └─ Calls userService.createUser(user)

6. SERVICE VALIDATES (UserService.createUser())
   └─ Checks if user.getEmail() already exists
   └─ Calls userRepository.findByEmail("john@example.com")
   └─ Result: Optional.empty() (email not found, OK)
   └─ Calls userRepository.save(user)

7. REPOSITORY PERSISTS (UserRepository.save())
   └─ JPA/Hibernate generates SQL:
      INSERT INTO users (name, email) VALUES ('John', 'john@example.com')
   └─ Sends SQL to MySQL via JDBC

8. DATABASE EXECUTES (MySQL)
   └─ Inserts row in users table
   └─ Returns auto-generated id = 1
   └─ Commits transaction

9. REPOSITORY RETURNS (UserRepository)
   └─ Returns User object with id=1 set
   └─ Object: User(id=1, name="John", email="john@example.com")

10. SERVICE RETURNS (UserService)
    └─ Returns User object to controller

11. CONTROLLER RETURNS (UserController)
    └─ HTTP Status: 201 CREATED
    └─ Body: { "id": 1, "name": "John", "email": "john@example.com" }

12. HTTP RESPONSE (Network → Frontend)
    └─ Status: 201
    └─ Headers: Access-Control-Allow-Origin: http://localhost:4200
    └─ Body: { "id": 1, "name": "John", "email": "john@example.com" }

13. SERVICE CALLBACK (UserService.subscribe() callback)
    └─ RxJS Observable emits response
    └─ Component's subscribe() captures User object

14. COMPONENT UPDATES STATE (UserListComponent)
    └─ Clears form: newUser = { name: '', email: '' }
    └─ Adds user to array: users.push(user)
    └─ Sets loading = false
    └─ Sets successMessage = "User created successfully!"

15. TEMPLATE RE-RENDERS (Angular Change Detection)
    └─ Detects state change
    └─ Re-renders template
    └─ ✓ New user appears in table row
    └─ ✓ Form is cleared
    └─ ✓ Success message displays

RESULT: User sees new user in table with auto-generated ID!
```

---

## Technology Stack

### Frontend
- **Angular 17**: Modern web framework with TypeScript
- **TypeScript**: Typed superset of JavaScript
- **RxJS**: Reactive programming library for async operations
- **HttpClient**: Angular's HTTP module for API calls
- **FormsModule**: Two-way data binding (`[(ngModel)]`)

### Backend
- **Spring Boot 3.2**: Java framework for REST APIs
- **Spring Web**: REST controller support
- **Spring Data JPA**: ORM abstraction over database
- **Hibernate**: JPA implementation with automatic SQL generation
- **Lombok**: Reduces boilerplate (getters, setters, constructors)
- **MySQL Connector**: JDBC driver for MySQL

### Database
- **MySQL 8.0**: Relational database
- **InnoDB**: Storage engine with transactions
- **ACID Compliance**: Ensures data integrity

### Development Tools
- **Maven**: Java build tool (backend)
- **npm**: Node package manager (frontend)
- **Angular CLI**: Angular scaffolding and build tool

---

## Code Organization

### Separation of Concerns

```
USER REQUEST
     ↓
[Controller] ← Handles HTTP
     ↓
[Service] ← Business logic
     ↓
[Repository] ← Data access
     ↓
[Database] ← Persistence
```

**Each Layer Has Specific Responsibility:**

1. **Controller**: HTTP handling only
2. **Service**: Validation and business rules
3. **Repository**: Database operations only
4. **Database**: Persistent storage

**Benefits**:
✓ Changes isolated to specific layer
✓ Easy to test each layer independently
✓ Reusable components
✓ Scalable architecture

---

## Design Patterns Used

### 1. **Dependency Injection**

**Backend (Spring)**:
```java
@Service
public class UserService {
    private final UserRepository userRepository;

    // Constructor injection
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
```

**Frontend (Angular)**:
```typescript
export class UserListComponent {
    constructor(private userService: UserService) { }
}
```

**Benefits**:
- Loose coupling between classes
- Easy to mock for testing
- Spring/Angular manages lifecycle

---

### 2. **Repository Pattern**

Abstracts data access logic:
```java
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
```

**Benefits**:
- Decouples business logic from data access
- Easy to switch databases
- Testable with in-memory implementations

---

### 3. **Service Layer Pattern**

Centralizes business logic:
```java
@Service
public class UserService {
    public User createUser(User user) {
        // Validation, error handling, etc.
        return userRepository.save(user);
    }
}
```

**Benefits**:
- Controllers stay thin
- Reusable business logic
- Easier to test

---

### 4. **Observable Pattern (RxJS)**

Asynchronous data handling:
```typescript
this.userService.getAllUsers().subscribe(
    (users) => this.users = users,
    (error) => this.errorMessage = error
);
```

**Benefits**:
- Non-blocking operations
- Better error handling
- Automatic resource cleanup (unsubscribe)

---

### 5. **Component Pattern (Angular)**

Encapsulates UI logic:
```typescript
@Component({
    selector: 'app-user-list',
    templateUrl: './user-list.component.html',
    styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
    // Component logic
}
```

**Benefits**:
- Reusable UI blocks
- Isolated styling
- Two-way data binding

---

## Request/Response Security

### CORS (Cross-Origin Resource Sharing)

**Problem**: By default, browsers block requests from different origins
- Frontend: `http://localhost:4200`
- Backend: `http://localhost:8080`
- These are different origins!

**Solution**: Backend declares allowed origins
```java
@CrossOrigin(origins = "http://localhost:4200")
```

**Result**: Browser allows the request

---

## Error Handling Flow

### Frontend Error Scenario

```
User tries to create user with duplicate email
     ↓
POST to backend with email already in DB
     ↓
Backend throws IllegalArgumentException
     ↓
Controller catches exception
     ↓
Controller returns 400 Bad Request
     ↓
Frontend service catches error
     ↓
subscribe() error callback triggered
     ↓
errorMessage set in component
     ↓
Template displays error message to user
```

---

## Performance Considerations

### Optimization Strategies

1. **Database Indexing**
   - Email is indexed for fast lookups
   - Primary key (id) is auto-indexed

2. **HTTP Efficiency**
   - GET requests use caching headers
   - POST/PUT/DELETE are atomic operations

3. **Angular Change Detection**
   - Component-based change detection
   - Detects only affected components

4. **Code Splitting**
   - Angular CLI bundles app efficiently
   - Lazy loading for future routes

---

## Summary

**Three-Tier Architecture ensures**:

1. **Clean Separation**: Each layer has clear responsibilities
2. **Scalability**: Easy to add features without breaking existing code
3. **Testability**: Each layer can be tested independently
4. **Maintainability**: Changes isolated to specific layers

**Data Flow**:
```
User Action → Angular Component → Angular Service → HTTP Request →
Spring Controller → Spring Service → Spring Repository → MySQL →
MySQL Response → Spring Repository → Spring Service → Spring Controller →
HTTP Response → Angular Service → Angular Component → UI Update
```

**Result**: Production-ready, maintainable, scalable architecture!
