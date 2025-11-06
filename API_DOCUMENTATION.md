# Banking Platform API Documentation

Base URL: `http://localhost:8080/api`

## Authentication

All endpoints except `/auth/login` and `/auth/register` require JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Auth Endpoints

### Register User
**POST** `/auth/register`

Request Body:
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "address": "123 Main St"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "507f1f77bcf86cd799439011",
  "email": "john@example.com",
  "fullName": "John Doe"
}
```

### Login
**POST** `/auth/login`

Request Body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "507f1f77bcf86cd799439011",
  "email": "john@example.com",
  "fullName": "John Doe"
}
```

---

## Dashboard Endpoints

### Get Dashboard
**GET** `/dashboard`

Response:
```json
{
  "totalBalance": 45230.50,
  "income": 12450.00,
  "expenses": 8320.00,
  "savings": 24910.50,
  "recentTransactions": [
    {
      "id": "507f1f77bcf86cd799439011",
      "description": "Salary Deposit",
      "amount": 5000.00,
      "type": "credit",
      "transactionDate": "2024-01-15T10:30:00"
    }
  ]
}
```

---

## Account Endpoints

### Get All Accounts
**GET** `/accounts`

Response:
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "accountType": "Checking",
    "accountNumber": "123456789012",
    "balance": 15230.50,
    "status": "Active",
    "createdAt": "2024-01-01T10:00:00"
  }
]
```

### Create Account
**POST** `/accounts`

Request Body:
```json
{
  "accountType": "Savings"
}
```

Response:
```json
{
  "id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "accountType": "Savings",
  "accountNumber": "987654321098",
  "balance": 0.00,
  "status": "Active",
  "createdAt": "2024-01-15T10:30:00"
}
```

### Get Account by ID
**GET** `/accounts/{id}`

Response:
```json
{
  "id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "accountType": "Checking",
  "accountNumber": "123456789012",
  "balance": 15230.50,
  "status": "Active",
  "createdAt": "2024-01-01T10:00:00"
}
```

---

## Transaction Endpoints

### Get All Transactions
**GET** `/transactions`

Response:
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "accountId": "507f1f77bcf86cd799439013",
    "type": "credit",
    "amount": 5000.00,
    "description": "Salary Deposit",
    "category": "Income",
    "transactionDate": "2024-01-15T10:30:00",
    "balanceAfter": 20230.50
  }
]
```

### Transfer Money
**POST** `/transactions/transfer`

Request Body:
```json
{
  "fromAccountId": "507f1f77bcf86cd799439011",
  "toAccountNumber": "987654321098",
  "amount": 500.00,
  "description": "Payment"
}
```

Response:
```json
{
  "id": "507f1f77bcf86cd799439014",
  "userId": "507f1f77bcf86cd799439012",
  "accountId": "507f1f77bcf86cd799439011",
  "type": "debit",
  "amount": 500.00,
  "description": "Payment",
  "category": "Transfer",
  "transactionDate": "2024-01-15T11:00:00",
  "balanceAfter": 14730.50
}
```

---

## Card Endpoints

### Get All Cards
**GET** `/cards`

Response:
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "accountId": "507f1f77bcf86cd799439013",
    "cardType": "Debit",
    "cardNumber": "1234 5678 9012 3456",
    "expiryDate": "12/27",
    "cvv": "123",
    "status": "Active",
    "creditLimit": null,
    "createdAt": "2024-01-01T10:00:00"
  }
]
```

### Create Card
**POST** `/cards`

Request Body:
```json
{
  "accountId": "507f1f77bcf86cd799439013",
  "cardType": "Credit"
}
```

Response:
```json
{
  "id": "507f1f77bcf86cd799439014",
  "userId": "507f1f77bcf86cd799439012",
  "accountId": "507f1f77bcf86cd799439013",
  "cardType": "Credit",
  "cardNumber": "9876 5432 1098 7654",
  "expiryDate": "01/27",
  "cvv": "456",
  "status": "Active",
  "creditLimit": 10000.00,
  "createdAt": "2024-01-15T10:30:00"
}
```

### Block Card
**PUT** `/cards/{id}/block`

Response:
```json
{
  "id": "507f1f77bcf86cd799439011",
  "status": "Blocked",
  ...
}
```

---

## Loan Endpoints

### Get All Loans
**GET** `/loans`

Response:
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "loanType": "Home Loan",
    "originalAmount": 250000.00,
    "remainingAmount": 180000.00,
    "interestRate": 3.5,
    "monthlyEmi": 1250.00,
    "status": "Active",
    "startDate": "2023-01-01T10:00:00",
    "endDate": "2043-01-01T10:00:00"
  }
]
```

### Apply for Loan
**POST** `/loans`

Request Body:
```json
{
  "loanType": "Car Loan",
  "amount": 35000.00,
  "interestRate": 4.2,
  "tenureMonths": 60
}
```

Response:
```json
{
  "id": "507f1f77bcf86cd799439014",
  "userId": "507f1f77bcf86cd799439012",
  "loanType": "Car Loan",
  "originalAmount": 35000.00,
  "remainingAmount": 35000.00,
  "interestRate": 4.2,
  "monthlyEmi": 650.00,
  "status": "Active",
  "startDate": "2024-01-15T10:30:00",
  "endDate": "2029-01-15T10:30:00"
}
```

---

## User Endpoints

### Get Profile
**GET** `/users/profile`

Response:
```json
{
  "id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "createdAt": "2024-01-01T10:00:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

### Update Profile
**PUT** `/users/profile`

Request Body:
```json
{
  "fullName": "John Smith",
  "phone": "+0987654321",
  "address": "456 Oak Ave"
}
```

Response:
```json
{
  "id": "507f1f77bcf86cd799439011",
  "fullName": "John Smith",
  "email": "john@example.com",
  "phone": "+0987654321",
  "address": "456 Oak Ave",
  "updatedAt": "2024-01-15T11:00:00"
}
```

### Change Password
**PUT** `/users/change-password`

Request Body:
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword456"
}
```

Response:
```json
{
  "message": "Password changed successfully"
}
```

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "message": "Error description"
}
```

Common HTTP Status Codes:
- `200` - Success
- `400` - Bad Request (validation error, insufficient balance, etc.)
- `401` - Unauthorized (invalid or missing token)
- `404` - Not Found
- `500` - Internal Server Error
