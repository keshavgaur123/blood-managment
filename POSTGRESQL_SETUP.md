# 🐘 PostgreSQL Setup Guide for Blood Management System

## ✅ Change to PostgreSQL

Your backend `.env` has been **updated to PostgreSQL**!

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=blood_bank
DB_USERNAME=postgres
DB_PASSWORD=postgres
```

---

## 📥 Install PostgreSQL

### Windows
1. Download from: https://www.postgresql.org/download/windows/
2. Run installer
3. During installation:
   - Set password for `postgres` user
   - Keep port as 5432 (default)
   - Install pgAdmin (optional, for GUI)

### macOS (Homebrew)
```bash
brew install postgresql@15
brew services start postgresql@15
```

### Linux (Ubuntu/Debian)
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

---

## 🔧 Create Database & User

### Using psql (Command Line)

#### 1. Connect to PostgreSQL
```bash
# Windows/Mac/Linux
psql -U postgres
```

#### 2. Create Database
```sql
CREATE DATABASE blood_bank;
```

#### 3. Create User (Optional)
```sql
CREATE USER blood_admin WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE blood_bank TO blood_admin;
```

#### 4. Verify
```sql
\l                          # List databases
\du                         # List users
\c blood_bank               # Connect to database
```

---

## 📝 Update Backend Configuration

Your `.env` file is already updated. If needed, modify these values:

```env
# Default PostgreSQL
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=blood_bank
DB_USERNAME=postgres
DB_PASSWORD=postgres

# Or custom user
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=blood_bank
DB_USERNAME=blood_admin
DB_PASSWORD=secure_password
```

---

## ✅ Run Migrations

```bash
cd backend

# Clear previous cache
php artisan cache:clear
php artisan config:clear

# Run migrations
php artisan migrate

# Verify tables created
php artisan tinker
>>> DB::select('SELECT * FROM information_schema.tables WHERE table_schema = \'public\'')
```

---

## 🧪 Test Connection

### Method 1: Using Laravel Tinker
```bash
php artisan tinker
>>> DB::connection()->getPDO()
=> PDOConnection object
>>> DB::select('SELECT version()')
=> [...]  # PostgreSQL version info
```

### Method 2: Direct psql Command
```bash
psql -U postgres -d blood_bank -h 127.0.0.1
```

### Method 3: Check Laravel Log
```bash
# Start server and check logs
php artisan serve

# Check storage/logs/laravel.log for connection details
```

---

## 🚀 Start Application with PostgreSQL

```bash
# Terminal 1: Backend
cd backend
php artisan serve
# Should show successful database connection

# Terminal 2: Frontend
cd Frontend
npm run dev
```

### Test API Endpoints
```bash
# Test login (PostgreSQL will be used)
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

---

## 📊 PostgreSQL Tools

### pgAdmin (GUI - Windows/Mac/Linux)
- Download: https://www.pgadmin.org/download/
- Create connection to `localhost:5432`
- View databases, tables, query results
- Backup/restore databases

### DBeaver (Alternative GUI)
- Download: https://dbeaver.io/download/
- Free and more powerful than pgAdmin
- Supports PostgreSQL and other databases

### Command Line (psql)
```bash
# Connect
psql -U postgres -d blood_bank

# List tables
\dt

# View table structure
\d donors

# Run query
SELECT * FROM users;

# Exit
\q
```

---

## 🔄 Backup & Restore

### Backup Database
```bash
# Full backup
pg_dump -U postgres blood_bank > blood_bank_backup.sql

# Compressed backup
pg_dump -U postgres blood_bank | gzip > blood_bank_backup.sql.gz
```

### Restore Database
```bash
# From SQL file
psql -U postgres blood_bank < blood_bank_backup.sql

# From compressed file
gunzip -c blood_bank_backup.sql.gz | psql -U postgres blood_bank
```

---

## ✅ Verification Checklist

- [ ] PostgreSQL installed
- [ ] PostgreSQL running (port 5432)
- [ ] Database `blood_bank` created
- [ ] `.env` configured with PostgreSQL settings
- [ ] Migrations run: `php artisan migrate`
- [ ] Tables visible in pgAdmin/psql
- [ ] Laravel tinker shows connection successful
- [ ] API endpoints working

---

## 🐛 Troubleshooting

### Connection Refused Error
```
Error: could not connect to server at "127.0.0.1", port 5432

Solution:
1. Check PostgreSQL is running
2. Verify port 5432 is correct
3. Check username/password
4. Restart PostgreSQL service
```

### Authentication Failed Error
```
FATAL: password authentication failed for user "postgres"

Solution:
1. Verify password in .env matches PostgreSQL password
2. Reset PostgreSQL password:
   - Linux: sudo passwd postgres
   - Windows: Run PostgreSQL as Administrator
3. Use default password if just installed
```

### Database Already Exists Error
```
ERROR: database "blood_bank" already exists

Solution:
# Drop and recreate
psql -U postgres -c "DROP DATABASE blood_bank;"
psql -U postgres -c "CREATE DATABASE blood_bank;"
php artisan migrate
```

### Encoding Error
```
Solution: When creating database, specify UTF8
psql -U postgres
CREATE DATABASE blood_bank ENCODING 'UTF8' LC_COLLATE 'C' LC_CTYPE 'C';
```

---

## 🔐 Security Best Practices

### 1. Strong Password
```sql
CREATE USER blood_admin WITH ENCRYPTED PASSWORD 'Str0ng!P@ssw0rd#2024';
```

### 2. Limited Permissions
```sql
-- Only grant needed permissions
GRANT CONNECT ON DATABASE blood_bank TO blood_admin;
GRANT USAGE ON SCHEMA public TO blood_admin;
GRANT CREATE ON SCHEMA public TO blood_admin;
GRANT ALL ON ALL TABLES IN SCHEMA public TO blood_admin;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO blood_admin;
```

### 3. Production Setup
```env
# .env for production
DB_CONNECTION=pgsql
DB_HOST=db.example.com
DB_PORT=5432
DB_DATABASE=blood_bank_prod
DB_USERNAME=app_user
DB_PASSWORD=very_secure_password_here
```

---

## 📈 Performance Optimization

### PostgreSQL Configuration (postgresql.conf)
```conf
# Increase shared memory (adjust based on RAM)
shared_buffers = 256MB
effective_cache_size = 1GB

# Connection settings
max_connections = 200
```

### Laravel Optimization
```bash
# Cache config
php artisan config:cache

# Optimize autoloader
composer install --optimize-autoloader --no-dev

# Cache routes
php artisan route:cache
```

---

## 🔍 Monitor Database

### Check PostgreSQL Status
```bash
# Linux
systemctl status postgresql

# macOS
brew services list | grep postgresql

# Windows
# Services > PostgreSQL > Status
```

### View Active Connections
```sql
SELECT datname, usename, pid, query_start FROM pg_stat_activity;
```

### Check Database Size
```sql
SELECT pg_database.datname, 
       pg_size_pretty(pg_database_size(pg_database.datname)) AS size 
FROM pg_database 
WHERE datname = 'blood_bank';
```

---

## 📚 Useful PostgreSQL Commands

```sql
-- Connect to database
\c blood_bank

-- List tables
\dt

-- Describe table
\d table_name

-- List users
\du

-- List databases
\l

-- Show current user
SELECT current_user;

-- Show server version
SELECT version();

-- Exit
\q

-- Run query
SELECT * FROM users WHERE email = 'test@example.com';

-- Create backup
\copy (SELECT * FROM users) TO '/path/to/users.csv' WITH CSV

-- Count records
SELECT COUNT(*) FROM users;
```

---

## 🎯 Next Steps

1. ✅ Install PostgreSQL
2. ✅ Create database: `blood_bank`
3. ✅ Update `.env` (already done)
4. ✅ Run migrations: `php artisan migrate`
5. ✅ Start servers
6. ✅ Test API endpoints

---

## 📞 Need Help?

**Error with migrations?**
```bash
php artisan migrate:status        # Check migration status
php artisan migrate:reset         # Reset all migrations
php artisan migrate               # Rerun migrations
```

**Can't connect to database?**
```bash
# Test connection
php artisan tinker
>>> DB::connection()->getPDO()
```

**Check logs for errors**
```bash
tail -f storage/logs/laravel.log
```

---

**PostgreSQL Setup Complete! ✅**

Your Blood Management System is now configured to use PostgreSQL instead of MySQL.

Run migrations and start your servers:
```bash
php artisan migrate
php artisan serve
```

Then access: http://localhost:5173

