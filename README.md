# Banking Platform - Full Stack Application

A complete banking platform built with Spring Boot (Backend) and React (Frontend) with MongoDB database.

## Features

### Authentication & Security
- JWT-based authentication
- Secure password encryption with BCrypt
- Protected routes and API endpoints
- Session management

### Banking Features
- **Dashboard**: Real-time overview of finances, balances, and recent transactions
- **Accounts**: Create and manage multiple accounts (Checking, Savings, Investment)
- **Transactions**: View transaction history with search and filter
- **Transfer**: Transfer money between accounts
- **Cards**: Request and manage debit/credit cards
- **Loans**: Apply for loans with EMI calculation
- **Profile**: Update personal information and change password

## Tech Stack

### Backend
- Spring Boot 3.5.7
- MongoDB
- Spring Security
- JWT (JSON Web Tokens)
- Lombok
- Maven

### Frontend
- React 19
- Vite
- React Router DOM
- Axios
- Lucide React (Icons)

## Prerequisites

- Java 21
- Node.js 18+
- MongoDB 6.0+
- Maven 3.8+

## Installation & Setup

### 1. MongoDB Setup

Start MongoDB on your local machine:
```bash
mongod --dbpath /path/to/data/db
```

Or use MongoDB Atlas (cloud) and update the connection string in `application.properties`.

### 2. Backend Setup

Navigate to the project root:
```bash
cd banking
```

Install dependencies and run:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

Navigate to frontend directory:
```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## Configuration

### Backend Configuration (`src/main/resources/application.properties`)

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/banking_db
spring.data.mongodb.database=banking_db
jwt.secret=YOUR_SECRET_KEY
jwt.expiration=86400000
server.port=8080
```

### Frontend Configuration (`src/services/api.js`)

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics

### Accounts
- `GET /api/accounts` - Get user accounts
- `POST /api/accounts` - Create new account
- `GET /api/accounts/{id}` - Get account by ID

### Transactions
- `GET /api/transactions` - Get user transactions
- `POST /api/transactions/transfer` - Transfer money

### Cards
- `GET /api/cards` - Get user cards
- `POST /api/cards` - Create new card
- `PUT /api/cards/{id}/block` - Block card

### Loans
- `GET /api/loans` - Get user loans
- `POST /api/loans` - Apply for loan

### User
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/change-password` - Change password

## Project Structure

```
banking/
├── src/main/java/com/app/banking/
│   ├── config/          # Security & CORS configuration
│   ├── controller/      # REST controllers
│   ├── dto/            # Data Transfer Objects
│   ├── model/          # MongoDB entities
│   ├── repository/     # MongoDB repositories
│   ├── security/       # JWT utilities & filters
│   └── service/        # Business logic
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/    # Layout components
│   │   │   └── pages/     # Page components
│   │   ├── context/       # React Context (Auth)
│   │   ├── services/      # API services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── pom.xml
```

## Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Login with your credentials at `/login`
3. **Create Account**: Navigate to Accounts and create your first bank account
4. **Transfer Money**: Use the Transfer page to send money between accounts
5. **Request Card**: Request debit or credit cards from the Cards page
6. **Apply for Loan**: Apply for loans with custom terms
7. **View Transactions**: Monitor all your transactions in real-time

## Security Features

- Password hashing with BCrypt
- JWT token-based authentication
- Protected API endpoints
- CORS configuration for frontend-backend communication
- Secure session management

## Development

### Backend Development
```bash
mvn spring-boot:run
```

### Frontend Development
```bash
npm run dev
```

### Build for Production

Backend:
```bash
mvn clean package
java -jar target/banking-0.0.1-SNAPSHOT.jar
```

Frontend:
```bash
npm run build
```

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Future Enhancements

- Email notifications
- Two-factor authentication
- Bill payments
- Investment portfolio
- Credit score tracking
- Mobile app (React Native)
- Real-time notifications with WebSocket
- Transaction analytics and reports

## License

MIT License

## Author

Banking Platform Team
