# Banking Platform Frontend

A modern, responsive banking platform built with React, Vite, and React Router.

## Features

- **Dashboard**: Overview of account balances, income, expenses, and recent transactions
- **Accounts**: View and manage multiple bank accounts (Checking, Savings, Investment)
- **Transactions**: Complete transaction history with search and filter options
- **Transfer**: Transfer money between accounts or to other recipients
- **Cards**: Manage debit and credit cards
- **Loans**: View and manage loan details with EMI information
- **Profile**: Update personal information and security settings

## Tech Stack

- React 19
- Vite
- React Router DOM
- Lucide React (Icons)

## Getting Started

### Install Dependencies
```bash
cd frontend
npm install
```

### Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.jsx
│   │   │   └── Sidebar.jsx
│   │   └── pages/
│   │       ├── Dashboard.jsx
│   │       ├── Accounts.jsx
│   │       ├── Transactions.jsx
│   │       ├── Transfer.jsx
│   │       ├── Cards.jsx
│   │       ├── Loans.jsx
│   │       └── Profile.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
└── package.json
```

## Responsive Design

- Desktop: Full sidebar navigation
- Mobile: Hamburger menu with slide-out sidebar
- Breakpoint: 768px

## Next Steps

Connect this frontend to the Spring Boot backend for:
- User authentication
- Real account data
- Transaction processing
- API integration
