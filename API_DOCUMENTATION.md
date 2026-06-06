# Blood Management System - Setup & API Documentation

## Backend Setup

### Prerequisites
- PHP 8.3+
- Composer
- MySQL/MariaDB (XAMPP recommended)

### Installation Steps

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
composer install
```

3. **Setup environment**
```bash
copy .env.example .env
php artisan key:generate
```

4. **Configure database in `.env`**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blood_bank
DB_USERNAME=root
DB_PASSWORD=
```

5. **Create database**
```bash
# In MySQL/MariaDB
CREATE DATABASE blood_bank;
```

6. **Run migrations**
```bash
php artisan migrate
```

7. **Start Laravel server**
```bash
php artisan serve
```

Server runs on: `http://localhost:8000`

---

## Frontend Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation Steps

1. **Navigate to frontend directory**
```bash
cd Frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment (`.env`)**
```env
VITE_BASEURL=http://localhost:8000/api
```

4. **Start development server**
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## API Endpoints

### Base URL
```
http://localhost:8000/api
```

### Authentication Endpoints

#### Register
```
POST /auth/register
Content-Type: application/json

Body (Donor):
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "donor",
  "blood_group": "O+",
  "phone": "1234567890",
  "address": "123 Street, City"
}

Body (Hospital):
{
  "name": "Hospital Admin",
  "email": "hospital@example.com",
  "password": "password123",
  "role": "hospital",
  "hospital_name": "City Hospital",
  "address": "456 Ave, City",
  "phone": "9876543210",
  "website": "https://hospital.com"
}

Response:
{
  "status": true,
  "message": "User registered successfully",
  "data": {
    "user": { id, name, email, role, ... },
    "token": "token_string"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "status": true,
  "message": "Login successful",
  "data": {
    "user": { id, name, email, role, ... },
    "token": "token_string"
  }
}
```

#### Get Current User
```
GET /user
Authorization: Bearer {token}

Response:
{
  "status": true,
  "message": "User data",
  "data": { user_object }
}
```

#### Logout
```
POST /auth/logout
Authorization: Bearer {token}

Response:
{
  "status": true,
  "message": "Logout successful",
  "data": null
}
```

---

### Donor Endpoints

All donor endpoints require authentication: `Authorization: Bearer {token}`

#### Get All Donors
```
GET /donors
```

#### Create Donor
```
POST /donors
Body:
{
  "user_id": 1,
  "blood_group": "O+",
  "phone": "1234567890",
  "address": "123 Street"
}
```

#### Get Donor
```
GET /donors/{id}
```

#### Update Donor
```
PUT /donors/{id}
Body:
{
  "blood_group": "A+",
  "phone": "0987654321",
  "address": "456 Ave"
}
```

#### Delete Donor
```
DELETE /donors/{id}
```

---

### Hospital Endpoints

All hospital endpoints require authentication: `Authorization: Bearer {token}`

#### Get All Hospitals
```
GET /hospitals
```

#### Create Hospital
```
POST /hospitals
Body:
{
  "user_id": 1,
  "hospital_name": "City Hospital",
  "address": "456 Ave",
  "phone": "9876543210",
  "website": "https://hospital.com"
}
```

#### Get Hospital
```
GET /hospitals/{id}
```

#### Update Hospital
```
PUT /hospitals/{id}
Body: {hospital_data}
```

#### Delete Hospital
```
DELETE /hospitals/{id}
```

---

### Donation Endpoints

#### Get All Donations
```
GET /donations
```

#### Create Donation (Records donation & updates inventory)
```
POST /donations
Body:
{
  "donor_id": 1,
  "blood_group": "O+",
  "units": 5
}

Response: Automatically updates blood inventory
```

#### Get Donation
```
GET /donations/{id}
```

#### Update Donation
```
PUT /donations/{id}
Body: {donation_data}
```

#### Delete Donation
```
DELETE /donations/{id}
```

---

### Blood Inventory Endpoints

#### Get All Inventory
```
GET /blood-inventory
```

#### Create Inventory
```
POST /blood-inventory
Body:
{
  "blood_group": "AB+",
  "units_available": 10
}
```

#### Get Inventory
```
GET /blood-inventory/{id}
```

#### Update Inventory
```
PUT /blood-inventory/{id}
Body:
{
  "units_available": 15
}
```

#### Delete Inventory
```
DELETE /blood-inventory/{id}
```

---

### Blood Request Endpoints

#### Get All Requests
```
GET /blood-requests
```

#### Create Request
```
POST /blood-requests
Body:
{
  "hospital_id": 1,
  "blood_group": "O+",
  "units": 3
}
```

#### Get Request
```
GET /blood-requests/{id}
```

#### Update Request
```
PUT /blood-requests/{id}
Body: {request_data}
```

#### Delete Request
```
DELETE /blood-requests/{id}
```

#### Approve Request (Admin only)
```
POST /blood-requests/{id}/approve
Authorization: Bearer {admin_token}

Response: Updates request status to 'approved' and decreases inventory
```

#### Reject Request (Admin only)
```
POST /blood-requests/{id}/reject
Authorization: Bearer {admin_token}
Body:
{
  "reason": "Insufficient inventory"
}

Response: Updates request status to 'rejected'
```

---

## Response Format

All API responses follow this format:

### Success Response
```json
{
  "status": true,
  "message": "Success message",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "status": false,
  "message": "Error message",
  "data": null
}
```

---

## Authentication

- Token-based authentication using Laravel Sanctum
- Store token in localStorage: `localStorage.getItem("token")`
- Include token in all protected requests: `Authorization: Bearer {token}`

---

## Role-Based Access

- **admin**: Can approve/reject blood requests
- **donor**: Can create donations
- **hospital**: Can create blood requests
- **organization**: System role for tracking

---

## Blood Groups Supported

- O+
- O-
- A+
- A-
- B+
- B-
- AB+
- AB-

---

## Error Handling

Frontend has built-in error handling with:
- Toast notifications for success/error messages
- Automatic token refresh on 401 errors
- Axios interceptors for request/response handling

---

## Development

### Backend
```bash
cd backend
php artisan serve
```

### Frontend
```bash
cd Frontend
npm run dev
```

Both should run simultaneously for full-stack development.

---

## Troubleshooting

### Database Connection Error
- Check MySQL is running in XAMPP
- Verify `.env` database credentials
- Ensure `blood_bank` database exists

### Token Invalid Error
- Clear localStorage: `localStorage.clear()`
- Login again to get new token

### CORS Error
- Ensure backend server is running
- Check `VITE_BASEURL` in frontend `.env`

---

## Testing APIs

Use Postman or similar tools with:
- Base URL: `http://localhost:8000/api`
- Headers: `Content-Type: application/json`
- Auth: Bearer token in Authorization header

Example Login Request in Postman:
```
POST http://localhost:8000/api/auth/login
Headers: {
  "Content-Type": "application/json"
}
Body (raw):
{
  "email": "john@example.com",
  "password": "password123"
}
```
