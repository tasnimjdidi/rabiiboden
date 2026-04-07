# TASS Application - Setup Verification & Fixes

## Issues Found

Your system needs some setup before running the applications:

### ❌ Issue 1: Maven Not Installed or Not in PATH
- **Problem**: `mvn` command not recognized
- **Needed for**: Spring Boot backend
- **Solution**: See below

### ⚠️ Issue 2: PowerShell Execution Policy Blocking npm
- **Problem**: PowerShell won't execute npm.ps1 script
- **Needed for**: Angular frontend
- **Solution**: See below

---

## Prerequisites Installation

### Step 1: Verify Java Installation

```bash
java -version
```

If not installed:
- Download: https://www.oracle.com/java/technologies/downloads/
- Install Java 17+ (latest LTS)

---

### Step 2: Install Maven (For Backend)

**Download Maven:**
- https://maven.apache.org/download.cgi
- Download: apache-maven-3.9.x-bin.zip

**Install Maven:**
1. Extract the ZIP file to a location (e.g., `C:\tools\maven`)
2. Add to Windows PATH:
   - Open Settings → "Edit environment variables"
   - Set `MAVEN_HOME=C:\tools\maven` (or your install path)
   - Add `%MAVEN_HOME%\bin` to PATH
3. Verify installation:
   ```bash
   mvn -version
   ```

---

### Step 3: Install Node.js & npm (For Frontend)

**Download Node.js:**
- https://nodejs.org/
- Download LTS version (18+)

**Install Node.js:**
1. Run the installer
2. **IMPORTANT**: During installation, ensure "Add to PATH" is checked
3. Verify installation:
   ```bash
   node -version
   npm -version
   ```

---

### Step 4: Fix PowerShell Execution Policy (Optional)

If you still get npm execution policy errors, try one of these:

**Option A: Use Command Prompt (CMD) Instead**
- Use `cmd.exe` instead of PowerShell
- Run batch files I created for you (see below)

**Option B: Bypass PowerShell Execution Policy**
- Open PowerShell as Administrator
- Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
- Answer: `Y` (Yes)

**Option C: Temporary Bypass (Per Command)**
- Use: `powershell -ExecutionPolicy Bypass -Command "npm install"`

---

## Quick Start with Batch Files

I've created batch files in your project root:

### Run Backend
```bash
cd c:\Users\imedj\tass
run-backend.bat
```

This will:
- Verify Maven is installed
- Navigate to backend folder
- Run: `mvn spring-boot:run`
- Backend starts on http://localhost:8080

### Run Frontend (New CMD/PowerShell Window)
```bash
cd c:\Users\imedj\tass
run-frontend.bat
```

This will:
- Verify Node.js & npm installed
- Navigate to frontend folder
- Install dependencies (first time)
- Run: `npm start`
- Frontend starts on http://localhost:4200

---

## Manual Commands (If Batch Files Don't Work)

### Backend Setup & Run

```bash
cd c:\Users\imedj\tass\backend
mvn clean install
mvn spring-boot:run
```

### Frontend Setup & Run

```bash
cd c:\Users\imedj\tass\frontend
npm install
npm start
```

---

## Verify Installation

### Check Java
```bash
java -version
```
Should show: Java 17 or higher

### Check Maven
```bash
mvn -version
```
Should show: Apache Maven 3.6+

### Check Node.js
```bash
node -version
npm -version
```
Should show: node v18+ and npm 8+

---

## Troubleshooting

### "mvn: command not found"
**Solution**: Maven not in PATH
1. Download and install Maven
2. Add `MAVEN_HOME\bin` to PATH environment variable
3. Restart terminal/PowerShell

### "npm: not recognized" or PowerShell execution policy error
**Solution**: Use CMD instead of PowerShell
```bash
cmd /c npm --version
```

### "Cannot find module @angular/core"
**Solution**: Dependencies not installed
```bash
cd frontend
npm install
```

### "Cannot find artifact" in Maven
**Solution**: Maven cache issue
```bash
cd backend
mvn clean
mvn install
```

---

## Database Setup

Ensure MySQL is running:

```bash
# Verify MySQL is running
mysql -u root -p -e "SELECT 1;"

# Create database if needed
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS tass_db;"
```

If MySQL not running:
- **Windows**: Start MySQL Service
  - Press `Win+R`
  - Type `services.msc`
  - Scroll to "MySQL"
  - Click "Start Service"

---

## Files Created for You

In `c:\Users\imedj\tass\`:
- `run-backend.bat` - Easy backend startup
- `run-frontend.bat` - Easy frontend startup
- `run-setup.bat` (optional) - Verify all installations

---

## Next Steps

1. ✅ Install Java 17+
2. ✅ Install Maven 3.9+
3. ✅ Install Node.js 18+ (includes npm)
4. ✅ Verify MySQL is running
5. ✅ Run `run-backend.bat` in one terminal
6. ✅ Run `run-frontend.bat` in another terminal
7. ✅ Open http://localhost:4200 in browser

---

## After Installation

Once all prerequisites are installed:

**Terminal 1 - Backend:**
```bash
cd c:\Users\imedj\tass
run-backend.bat
# OR: mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd c:\Users\imedj\tass
run-frontend.bat
# OR: npm start
```

**Browser:**
```
http://localhost:4200
```

---

## Quick Verification Script

You can manually verify everything:

```bash
# Check Java
java -version

# Check Maven
mvn -version

# Check Node
node -version
npm -version

# Check MySQL
mysql -u root -p -e "SELECT 1;"
```

All should show appropriate versions without errors.

---

**Once you complete these steps, come back and I'll help you run the applications!**
