# Blood Management System

A comprehensive **Blood Bank Management Application** built with **Laravel 13** (Backend) and **React** (Frontend) with token-based authentication, role-based access control, and real-time blood inventory tracking.

## 🎯 Features

### Core Features
- ✅ **User Authentication** - Register, Login, Logout with role-based access
- ✅ **Role Management** - Admin, Donor, Hospital, Organization roles
- ✅ **Donor Management** - Profile management with blood group tracking
- ✅ **Hospital Management** - Hospital profiles and operations
- ✅ **Blood Donation Tracking** - Record and track blood donations
- ✅ **Blood Inventory** - Real-time blood stock management
- ✅ **Blood Requests** - Hospitals request blood, admins approve/reject
- ✅ **Smart Inventory** - Auto-updates on donation/approval

### Technical Features
- ✅ Laravel Sanctum Token Authentication
- ✅ Role-Based Middleware Protection
- ✅ Redux State Management
- ✅ Axios API Client with Interceptors
- ✅ Error Handling & Toast Notifications
- ✅ Standard JSON Response Format
- ✅ Database Migrations & Models
- ✅ CORS Support

---

## 🛠️ Tech Stack

### Backend
- **Laravel 13** - Modern PHP framework
- **PostgreSQL/MySQL** - Database
- **Laravel Sanctum** - Token Authentication
- **Eloquent ORM** - Database interactions

### Frontend
- **React 19** - UI Library
- **Redux Toolkit** - State Management
- **Axios** - HTTP Client
- **Vite** - Build tool
- **React Router** - Navigation
- **React Toastify** - Notifications

---

## 📋 Prerequisites

- **PHP 8.3+** ([Download](https://www.php.net/downloads))
- **Composer** ([Download](https://getcomposer.org/download/))
- **Node.js 16+** ([Download](https://nodejs.org/))
- **MySQL/MariaDB** ([XAMPP](https://www.apachefriends.org/) recommended)
- **Git** (Optional)

---

## 🚀 Quick Start

### Automatic Setup (Windows)
```bash
# Run the setup script
SETUP.bat
```

### Manual Setup

#### 1. Backend Setup
```bash
# Navigate to backend
cd backend

# Copy environment file
copy .env.example .env

# Install dependencies
composer install

# Generate app key
php artisan key:generate

# Configure .env file
# Set: DB_CONNECTION=mysql
#      DB_HOST=127.0.0.1
#      DB_PORT=3306
#      DB_DATABASE=blood_bank
#      DB_USERNAME=root

# Create database
# MySQL command: CREATE DATABASE blood_bank;

# Run migrations
php artisan migrate

# Start server
php artisan serve
# Runs on http://localhost:8000
```

#### 2. Frontend Setup
```bash
# Navigate to frontend (new terminal/tab)
cd Frontend

# Install dependencies
npm install

# Create environment file (.env already created)
# VITE_BASEURL=http://localhost:8000/api

# Start development server
npm run dev
# Runs on http://localhost:5173
```

---

## 📚 Documentation

- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API endpoints reference
- **[IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)** - Implementation details and structure
- **[plan.txt](./plan.txt)** - Original project plan

---

## 📋 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
POST   /api/auth/logout        - Logout user
GET    /api/user               - Get current user
```

### Resources (CRUD)
```
GET    /api/donors             - List all donors
POST   /api/donors             - Create donor
GET    /api/donors/:id         - Get donor details
PUT    /api/donors/:id         - Update donor
DELETE /api/donors/:id         - Delete donor

GET    /api/hospitals          - List hospitals
POST   /api/hospitals          - Create hospital
GET    /api/hospitals/:id      - Get hospital details
PUT    /api/hospitals/:id      - Update hospital
DELETE /api/hospitals/:id      - Delete hospital

GET    /api/donations          - List donations
POST   /api/donations          - Create donation (auto-updates inventory)
GET    /api/donations/:id      - Get donation
PUT    /api/donations/:id      - Update donation
DELETE /api/donations/:id      - Delete donation

GET    /api/blood-inventory    - List inventory
POST   /api/blood-inventory    - Create inventory
GET    /api/blood-inventory/:id - Get inventory
PUT    /api/blood-inventory/:id - Update inventory
DELETE /api/blood-inventory/:id - Delete inventory

GET    /api/blood-requests     - List requests
POST   /api/blood-requests     - Create request
GET    /api/blood-requests/:id - Get request
PUT    /api/blood-requests/:id - Update request
DELETE /api/blood-requests/:id - Delete request
POST   /api/blood-requests/:id/approve  - Approve (admin only)
POST   /api/blood-requests/:id/reject   - Reject (admin only)
```

---

## 🔐 Authentication

### Token Management
```javascript
// Store token in localStorage
localStorage.setItem("token", token);

// Use in requests
headers: {
  Authorization: `Bearer ${token}`
}

// Clear on logout
localStorage.removeItem("token");
```

### Roles
- **admin** - System administrator (approve/reject requests)
- **donor** - Blood donor (create donations)
- **hospital** - Hospital staff (request blood)
- **organization** - Organization role

---

## 📁 Project Structure

```
Blood-Managment/
├── backend/                          # Laravel backend
│   ├── app/Http/Controllers/         # API controllers
│   ├── app/Http/Middleware/          # Custom middleware
│   ├── app/Models/                   # Database models
│   ├── database/migrations/          # Database migrations
│   ├── routes/api.php                # API routes
│   ├── bootstrap/app.php             # App configuration
│   └── .env                          # Environment config
│
├── Frontend/                         # React frontend
│   ├── src/
│   │   ├── services/Api.js          # API client
│   │   ├── redux/                   # Redux store & slices
│   │   ├── pages/                   # Page components
│   │   ├── components/              # Reusable components
│   │   └── App.jsx                  # Main app
│   ├── package.json                 # Dependencies
│   └── .env                         # Frontend env
│
├── API_DOCUMENTATION.md             # API reference
├── IMPLEMENTATION_GUIDE.md          # Implementation details
├── SETUP.bat                        # Windows setup script
└── README.md                        # This file
```

---

## 🧪 Testing the API

### Using Postman

1. **Register**
   ```
   POST http://localhost:8000/api/auth/register
   Body: {
     "name": "John Donor",
     "email": "donor@example.com",
     "password": "password123",
     "role": "donor",
     "blood_group": "O+",
     "phone": "1234567890",
     "address": "123 Street"
   }
   ```

2. **Login**
   ```
   POST http://localhost:8000/api/auth/login
   Body: {
     "email": "donor@example.com",
     "password": "password123"
   }
   ```

3. **Get User** (with token)
   ```
   GET http://localhost:8000/api/user
   Header: Authorization: Bearer {token}
   ```

### Using Frontend
- Navigate to `http://localhost:5173`
- Register as donor/hospital
- Login with credentials
- Access available features based on role

---

## 🔄 Data Flow

### Donation Flow
```
1. Donor logs in
2. Creates donation (blood_group, units)
3. System creates Donation record
4. BloodInventory auto-updates with new units
```

### Blood Request Flow
```
1. Hospital logs in
2. Creates blood request (blood_group, units)
3. Request status: pending
4. Admin reviews request
5. Admin approves → BloodInventory decreases
6. Hospital receives blood
```

---

## ⚙️ Configuration

### Backend (.env)
```env
APP_NAME=BloodBank
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blood_bank
DB_USERNAME=root
DB_PASSWORD=

SANCTUM_STATEFUL_DOMAINS=localhost:5173
```

### Frontend (.env)
```env
VITE_BASEURL=http://localhost:8000/api
```

---

## 🚨 Troubleshooting

### Backend Issues

**Database connection error**
```bash
# Check .env database credentials
# Ensure MySQL is running
# Create database: CREATE DATABASE blood_bank;
# Run: php artisan migrate
```

**Port 8000 already in use**
```bash
php artisan serve --port=8001
```

**Sanctum not working**
```bash
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

### Frontend Issues

**API connection error**
```bash
# Check VITE_BASEURL in .env
# Verify backend is running on http://localhost:8000
# Clear browser cache: Ctrl+Shift+Del
```

**Token invalid**
```javascript
// Clear localStorage and login again
localStorage.clear();
```

**CORS error**
```bash
# Check backend is running
# Verify frontend URL in SANCTUM_STATEFUL_DOMAINS
```

---

## 📝 Environment Setup

### Windows (XAMPP)
1. Start XAMPP Control Panel
2. Start Apache (not needed for API-only)
3. Start MySQL
4. Create database: `blood_bank`
5. Run migrations: `php artisan migrate`

### macOS/Linux
```bash
# Install via Homebrew (macOS)
brew install php composer node mysql

# Start MySQL
mysql.server start

# Create database
mysql -u root -e "CREATE DATABASE blood_bank;"
```

---

## 🎓 Learning Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Axios](https://axios-http.com)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)

---

## 📞 Support

For issues or questions:
1. Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
2. Review [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
3. Check browser console for frontend errors
4. Check Laravel logs: `storage/logs/laravel.log`

---

## 📄 License

This project is open source and available under the MIT License.

---

## ✨ Next Steps

After setup, you can:

1. **Create UI Components** - Build dashboard, forms, tables
2. **Add Validation** - Frontend form validation
3. **Implement Notifications** - Real-time updates
4. **Add Search/Filter** - Query optimization
5. **Deploy** - Production deployment guides

---

## 🎉 Congratulations!

Your Blood Management System is now fully set up! 

**Start the servers:**
```bash
# Terminal 1 - Backend
cd backend && php artisan serve

# Terminal 2 - Frontend
cd Frontend && npm run dev
```

**Access the application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api

---

Last Updated: 2026-06-06
Version: 1.0
