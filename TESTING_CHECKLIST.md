# Testing Checklist

## Pre-Testing Setup
- [ ] MongoDB is running on localhost:27017
- [ ] Backend is running on localhost:8080
- [ ] Frontend is running on localhost:5173
- [ ] No console errors in browser
- [ ] No errors in backend logs

## Authentication Tests

### Registration
- [ ] Navigate to /register
- [ ] Fill in all required fields
- [ ] Submit form
- [ ] Verify successful registration
- [ ] Check if redirected to dashboard
- [ ] Verify token is stored in localStorage

### Login
- [ ] Logout from current session
- [ ] Navigate to /login
- [ ] Enter valid credentials
- [ ] Submit form
- [ ] Verify successful login
- [ ] Check if redirected to dashboard
- [ ] Verify token is stored in localStorage

### Invalid Login
- [ ] Try login with wrong password
- [ ] Verify error message is displayed
- [ ] Try login with non-existent email
- [ ] Verify error message is displayed

### Protected Routes
- [ ] Logout
- [ ] Try to access /dashboard directly
- [ ] Verify redirect to /login
- [ ] Login and verify access is granted

## Dashboard Tests
- [ ] View dashboard statistics
- [ ] Verify all stat cards display correctly
- [ ] Check recent transactions section
- [ ] Verify data updates after creating accounts

## Account Tests

### Create Account
- [ ] Navigate to Accounts page
- [ ] Click "Create New Account"
- [ ] Select account type (Checking/Savings/Investment)
- [ ] Submit form
- [ ] Verify account is created
- [ ] Check account number is generated
- [ ] Verify initial balance is 0.00

### View Accounts
- [ ] View all created accounts
- [ ] Verify account details are correct
- [ ] Check masked account numbers (****1234)
- [ ] Verify balance displays correctly

### Multiple Accounts
- [ ] Create at least 3 different account types
- [ ] Verify all accounts are listed
- [ ] Check each account has unique number

## Transaction Tests

### View Transactions
- [ ] Navigate to Transactions page
- [ ] Verify transaction list loads
- [ ] Check transaction details (date, amount, type)
- [ ] Verify credit transactions show positive amounts
- [ ] Verify debit transactions show negative amounts

### Search Transactions
- [ ] Use search box to filter transactions
- [ ] Verify search works correctly
- [ ] Clear search and verify all transactions return

### Filter Transactions
- [ ] Filter by "Credit" type
- [ ] Verify only credit transactions show
- [ ] Filter by "Debit" type
- [ ] Verify only debit transactions show
- [ ] Select "All Types"
- [ ] Verify all transactions show

## Transfer Tests

### Successful Transfer
- [ ] Navigate to Transfer page
- [ ] Select source account
- [ ] Enter destination account number
- [ ] Enter amount (less than balance)
- [ ] Add description
- [ ] Submit transfer
- [ ] Verify success message
- [ ] Check source account balance decreased
- [ ] Check destination account balance increased
- [ ] Verify transactions are created

### Insufficient Balance
- [ ] Try to transfer more than available balance
- [ ] Verify error message is displayed
- [ ] Check balances remain unchanged

### Invalid Account
- [ ] Try to transfer to non-existent account
- [ ] Verify error message is displayed

## Card Tests

### Request Card
- [ ] Navigate to Cards page
- [ ] Click "Request New Card"
- [ ] Select account
- [ ] Select card type (Debit/Credit)
- [ ] Submit request
- [ ] Verify card is created
- [ ] Check card number is generated
- [ ] Verify expiry date is set
- [ ] Check status is "Active"

### View Cards
- [ ] View all cards
- [ ] Verify masked card numbers
- [ ] Check expiry dates
- [ ] Verify card status

### Block Card
- [ ] Click "Block Card" on any card
- [ ] Verify card status changes to "Blocked"
- [ ] Try to block again
- [ ] Verify button is disabled

### Multiple Cards
- [ ] Create both Debit and Credit cards
- [ ] Verify Credit card has credit limit
- [ ] Verify Debit card has no credit limit

## Loan Tests

### Apply for Loan
- [ ] Navigate to Loans page
- [ ] Click "Apply for New Loan"
- [ ] Select loan type
- [ ] Enter amount
- [ ] Enter interest rate
- [ ] Enter tenure in months
- [ ] Submit application
- [ ] Verify loan is created
- [ ] Check EMI is calculated correctly
- [ ] Verify remaining amount equals original amount

### View Loans
- [ ] View all loans
- [ ] Verify loan details are correct
- [ ] Check original amount
- [ ] Check remaining amount
- [ ] Verify interest rate
- [ ] Check monthly EMI

### Multiple Loans
- [ ] Apply for different loan types
- [ ] Verify all loans are listed
- [ ] Check each has correct details

## Profile Tests

### View Profile
- [ ] Navigate to Profile page
- [ ] Verify personal information is displayed
- [ ] Check email is disabled (cannot be changed)
- [ ] Verify all fields are populated

### Update Profile
- [ ] Change full name
- [ ] Update phone number
- [ ] Update address
- [ ] Submit form
- [ ] Verify success message
- [ ] Refresh page
- [ ] Verify changes are persisted

### Change Password
- [ ] Enter current password
- [ ] Enter new password
- [ ] Confirm new password
- [ ] Submit form
- [ ] Verify success message
- [ ] Logout
- [ ] Login with new password
- [ ] Verify login is successful

### Invalid Password Change
- [ ] Enter wrong current password
- [ ] Try to submit
- [ ] Verify error message
- [ ] Enter mismatched passwords
- [ ] Verify error message

## UI/UX Tests

### Responsive Design
- [ ] Test on desktop (1920x1080)
- [ ] Test on tablet (768x1024)
- [ ] Test on mobile (375x667)
- [ ] Verify sidebar collapses on mobile
- [ ] Check hamburger menu works
- [ ] Verify all pages are responsive

### Navigation
- [ ] Click all sidebar menu items
- [ ] Verify correct pages load
- [ ] Check active menu item is highlighted
- [ ] Test logout button
- [ ] Verify redirect to login

### Loading States
- [ ] Check loading indicators on all pages
- [ ] Verify "Loading..." text appears
- [ ] Check data loads correctly after loading

### Error Handling
- [ ] Stop backend server
- [ ] Try to perform actions
- [ ] Verify error messages are displayed
- [ ] Restart backend
- [ ] Verify app recovers

### Modals
- [ ] Open account creation modal
- [ ] Click outside modal
- [ ] Verify modal closes
- [ ] Open card request modal
- [ ] Click cancel button
- [ ] Verify modal closes

## Integration Tests

### Complete User Journey
- [ ] Register new user
- [ ] Create checking account
- [ ] Create savings account
- [ ] Request debit card
- [ ] Transfer money between accounts
- [ ] Apply for loan
- [ ] Update profile
- [ ] Change password
- [ ] Logout
- [ ] Login with new password

### Data Consistency
- [ ] Create account
- [ ] Note the balance
- [ ] Make transfer
- [ ] Verify balance updated
- [ ] Check transaction history
- [ ] Verify transaction recorded
- [ ] Check dashboard
- [ ] Verify statistics updated

## Performance Tests
- [ ] Create 10+ accounts
- [ ] Make 20+ transactions
- [ ] Check page load times
- [ ] Verify no lag in UI
- [ ] Check API response times

## Security Tests
- [ ] Try to access API without token
- [ ] Verify 401 Unauthorized
- [ ] Try to access other user's data
- [ ] Verify access is denied
- [ ] Check password is not returned in API
- [ ] Verify token expires after 24 hours

## Browser Compatibility
- [ ] Test on Chrome
- [ ] Test on Firefox
- [ ] Test on Edge
- [ ] Test on Safari (if available)

## Final Checks
- [ ] No console errors
- [ ] No backend errors
- [ ] All features working
- [ ] Data persists after refresh
- [ ] Logout works correctly
- [ ] Login works correctly

## Test Results
- Total Tests: ___
- Passed: ___
- Failed: ___
- Issues Found: ___

## Notes
_Add any issues or observations here_
