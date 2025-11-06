# Quick Setup Guide

## Step 1: Install Prerequisites

### MongoDB
Download and install MongoDB from: https://www.mongodb.com/try/download/community

Start MongoDB:
```bash
mongod
```

### Java 21
Download from: https://www.oracle.com/java/technologies/downloads/#java21

Verify installation:
```bash
java -version
```

### Node.js
Download from: https://nodejs.org/

Verify installation:
```bash
node -v
npm -v
```

## Step 2: Setup Backend

1. Open terminal in project root directory
2. Install dependencies:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

Backend will start on: http://localhost:8080

## Step 3: Setup Frontend

1. Open new terminal
2. Navigate to frontend:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start development server:
```bash
npm run dev
```

Frontend will start on: http://localhost:5173

## Step 4: Test the Application

1. Open browser and go to: http://localhost:5173
2. Click "Register" to create a new account
3. Fill in the registration form
4. After registration, you'll be automatically logged in
5. Create your first bank account from the Accounts page
6. Start exploring all features!

## Quick Start (Windows)

Simply double-click `start-dev.bat` to start both backend and frontend automatically!

## Default Test User (Optional)

You can create a test user via the registration page with:
- Full Name: Test User
- Email: test@bank.com
- Password: test123
- Phone: +1234567890
- Address: 123 Test St

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check connection string in `src/main/resources/application.properties`

### Port Already in Use
- Backend (8080): Change `server.port` in application.properties
- Frontend (5173): Change port in vite.config.js

### CORS Error
- Verify frontend URL in SecurityConfig.java matches your frontend port

### JWT Token Error
- Clear browser localStorage
- Re-login to get a new token

## API Testing

You can test the API using tools like:
- Postman
- Insomnia
- cURL

Example login request:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@bank.com","password":"test123"}'
```

## Next Steps

1. Create multiple accounts
2. Transfer money between accounts
3. Request cards
4. Apply for loans
5. Update your profile

Enjoy your banking platform! 🏦
