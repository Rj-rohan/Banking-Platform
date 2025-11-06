package com.app.banking.controller;

import com.app.banking.model.Account;
import com.app.banking.model.Transaction;
import com.app.banking.service.AccountService;
import com.app.banking.service.TransactionService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    
    private final AccountService accountService;
    private final TransactionService transactionService;
    
    public DashboardController(AccountService accountService, TransactionService transactionService) {
        this.accountService = accountService;
        this.transactionService = transactionService;
    }
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getDashboard(Authentication authentication) {
        String userId = authentication.getName();
        
        List<Account> accounts = accountService.getUserAccounts(userId);
        List<Transaction> transactions = transactionService.getUserTransactions(userId);
        
        double totalBalance = accounts.stream().mapToDouble(Account::getBalance).sum();
        
        double income = transactions.stream()
            .filter(t -> "credit".equals(t.getType()))
            .mapToDouble(Transaction::getAmount)
            .sum();
        
        double expenses = transactions.stream()
            .filter(t -> "debit".equals(t.getType()))
            .mapToDouble(Transaction::getAmount)
            .sum();
        
        List<Transaction> recentTransactions = transactions.stream().limit(5).toList();
        
        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("totalBalance", totalBalance);
        dashboard.put("income", income);
        dashboard.put("expenses", expenses);
        dashboard.put("savings", totalBalance);
        dashboard.put("recentTransactions", recentTransactions);
        
        return ResponseEntity.ok(dashboard);
    }
}
