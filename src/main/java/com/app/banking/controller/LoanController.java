package com.app.banking.controller;

import com.app.banking.model.Loan;
import com.app.banking.service.LoanService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/loans")
public class LoanController {
    
    private final LoanService loanService;
    
    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }
    
    @GetMapping
    public ResponseEntity<List<Loan>> getUserLoans(Authentication authentication) {
        String userId = authentication.getName();
        return ResponseEntity.ok(loanService.getUserLoans(userId));
    }
    
    @PostMapping
    public ResponseEntity<Loan> applyForLoan(Authentication authentication, 
                                             @RequestBody Map<String, Object> request) {
        String userId = authentication.getName();
        return ResponseEntity.ok(loanService.applyForLoan(
            userId,
            (String) request.get("loanType"),
            ((Number) request.get("amount")).doubleValue(),
            ((Number) request.get("interestRate")).doubleValue(),
            ((Number) request.get("tenureMonths")).intValue()
        ));
    }
}
