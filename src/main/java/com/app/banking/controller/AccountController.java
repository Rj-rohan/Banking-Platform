package com.app.banking.controller;

import com.app.banking.model.Account;
import com.app.banking.service.AccountService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    
    private final AccountService accountService;
    
    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }
    
    @GetMapping
    public ResponseEntity<List<Account>> getUserAccounts(Authentication authentication) {
        String userId = authentication.getName();
        return ResponseEntity.ok(accountService.getUserAccounts(userId));
    }
    
    @PostMapping
    public ResponseEntity<Account> createAccount(Authentication authentication, 
                                                  @RequestBody Map<String, String> request) {
        String userId = authentication.getName();
        String accountType = request.get("accountType");
        return ResponseEntity.ok(accountService.createAccount(userId, accountType));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Account> getAccount(@PathVariable String id) {
        return ResponseEntity.ok(accountService.getAccountById(id));
    }
}
