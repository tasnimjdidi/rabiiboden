# MySQL Database Setup for TASS Application

## Overview
This document explains how to set up the MySQL database for the TASS (Full-Stack Application) backend.

---

## Step 1: Install MySQL

### Windows
- Download from: https://dev.mysql.com/downloads/mysql/
- Run the installer and choose:
  - Server only (or complete installation)
  - MySQL Server (port 3306)
  - MySQL Workbench (optional, for GUI management)
- During installation, set:
  - **Username**: `root`
  - **Password**: `root` (or any secure password)
  - **Port**: `3306`

### macOS
```bash
# Using Homebrew
brew install mysql
brew services start mysql
mysql_secure_installation
```

### Linux (Ubuntu/Debian)
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

---

## Step 2: Create Database

Open MySQL Command Line or use Workbench and execute:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS tass_db;

-- Use the newly created database
USE tass_db;

-- Verify database was created
SHOW DATABASES;

-- Check current database
SELECT DATABASE();
```

### With MySQL Command Line

```bash
# Open MySQL Command Line
mysql -u root -p

# Enter the password you set (default: root)
# Then execute the SQL commands above
```

---

## Step 3: Verify Connection

Run this command to verify MySQL is running and accessible:

```bash
mysql -u root -p -h localhost -e "SELECT 1;"
```

If connection is successful, you'll see:
```
+---+
| 1 |
+---+
| 1 |
+---+
```

---

## Step 4: Configure Backend Connection

The backend's `application.properties` already includes:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/tass_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
```

### Key Configuration Explanations:

| Property | Value | Meaning |
|----------|-------|---------|
| `url` | `jdbc:mysql://localhost:3306/tass_db` | Connects to `tass_db` on local MySQL |
| `username` | `root` | MySQL username |
| `password` | `root` | MySQL password |
| `createDatabaseIfNotExist=true` | Auto-creates database if missing |
| `ddl-auto=update` | JPA automatically creates/updates tables based on entities |
| `serverTimezone=UTC` | Sets timezone to avoid warnings |

**If you used a different password**, update `application.properties`:
```properties
spring.datasource.password=YOUR_PASSWORD_HERE
```

---

## Step 5: Auto-Create Tables with JPA

When you **start the Spring Boot backend for the first time**:

1. **JPA/Hibernate** reads the `@Entity` classes (like `User.java`)
2. Because `ddl-auto=update`, it automatically creates the corresponding tables
3. The `users` table will be created with columns:
   - `id` (Long, Primary Key, Auto-Increment)
   - `name` (String, Not Null)
   - `email` (String, Not Null, Unique)

**You don't need to manually create tables!** ✓

---

## Step 6: Verify Tables Are Created

After starting the backend, verify the table was created:

```bash
mysql -u root -p tass_db -e "SHOW TABLES;"
```

You should see:
```
+------------------+
| Tables_in_tass_db |
+------------------+
| users            |
+------------------+
```

View the table structure:
```bash
mysql -u root -p tass_db -e "DESCRIBE users;"
```

You should see:
```
+-------+--------------+------+-----+---------+----------------+
| Field | Type         | Null | Key | Default | Extra          |
+-------+--------------+------+-----+---------+----------------+
| id    | bigint       | NO   | PRI | NULL    | auto_increment |
| email | varchar(100) | NO   | UNI | NULL    |                |
| name  | varchar(100) | NO   |     | NULL    |                |
+-------+--------------+------+-----+---------+----------------+
```

---

## Step 7: Manual Table Creation (Optional)

If you prefer to create the table manually instead of relying on JPA:

```sql
USE tass_db;

CREATE TABLE users (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Verify table
DESCRIBE users;

-- Insert test data (optional)
INSERT INTO users (name, email) VALUES ('John Doe', 'john@example.com');
INSERT INTO users (name, email) VALUES ('Jane Smith', 'jane@example.com');

-- View test data
SELECT * FROM users;
```

---

## Troubleshooting

### Issue: "Connection refused"
**Solution**: Ensure MySQL is running:
```bash
# Windows: Check Services
# macOS: brew services start mysql
# Linux: sudo systemctl start mysql
```

### Issue: "Access denied for user 'root'"
**Solution**: Verify password in `application.properties` matches your MySQL password

### Issue: "Unknown database 'tass_db'"
**Solution**: Ensure `createDatabaseIfNotExist=true` is set in the URL, or manually create:
```sql
CREATE DATABASE tass_db;
```

### Issue: "DESCRIBE users" shows empty
**Solution**: Start the backend to trigger JPA table creation

---

## Summary

| Step | Action | Result |
|------|--------|--------|
| 1 | Install MySQL | MySQL server running on port 3306 |
| 2 | Create database | `tass_db` exists |
| 3 | Verify connection | Can connect to MySQL |
| 4 | Backend configured | `application.properties` has correct credentials |
| 5 | Start backend | JPA creates `users` table automatically |
| 6 | Verify table | Run `DESCRIBE users;` to confirm structure |

---

## Next Steps

Once database is ready:
1. ✓ Ensure database is created (`tass_db`)
2. → Start the Spring Boot backend
3. → Verify backend is running on `http://localhost:8080/api`
4. → Start the Angular frontend
5. → Test CRUD operations through the UI
