package com.app.banking.controller;

import com.app.banking.dto.TransferRequest;
import com.app.banking.model.Transaction;
import com.app.banking.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    
    private final TransactionService transactionService;
    
    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }
    
    @GetMapping
    public ResponseEntity<List<Transaction>> getUserTransactions(Authentication authentication) {
        String userId = authentication.getName();
        return ResponseEntity.ok(transactionService.getUserTransactions(userId));
    }
    
    @PostMapping("/transfer")
    public ResponseEntity<Transaction> transfer(Authentication authentication, 
                                                @Valid @RequestBody TransferRequest request) {
        String userId = authentication.getName();
        return ResponseEntity.ok(transactionService.transfer(userId, request));
    }
}
