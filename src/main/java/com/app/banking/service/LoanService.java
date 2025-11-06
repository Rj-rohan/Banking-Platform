package com.app.banking.service;

import com.app.banking.model.Loan;
import com.app.banking.repository.LoanRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class LoanService {
    
    private final LoanRepository loanRepository;
    
    public LoanService(LoanRepository loanRepository) {
        this.loanRepository = loanRepository;
    }
    
    public List<Loan> getUserLoans(String userId) {
        return loanRepository.findByUserId(userId);
    }
    
    public Loan applyForLoan(String userId, String loanType, Double amount, Double interestRate, Integer tenureMonths) {
        Loan loan = new Loan();
        loan.setUserId(userId);
        loan.setLoanType(loanType);
        loan.setOriginalAmount(amount);
        loan.setRemainingAmount(amount);
        loan.setInterestRate(interestRate);
        loan.setMonthlyEmi(calculateEMI(amount, interestRate, tenureMonths));
        loan.setStatus("Active");
        loan.setStartDate(LocalDateTime.now());
        loan.setEndDate(LocalDateTime.now().plusMonths(tenureMonths));
        
        return loanRepository.save(loan);
    }
    
    private Double calculateEMI(Double principal, Double rate, Integer tenure) {
        double monthlyRate = rate / (12 * 100);
        return (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
               (Math.pow(1 + monthlyRate, tenure) - 1);
    }
}
