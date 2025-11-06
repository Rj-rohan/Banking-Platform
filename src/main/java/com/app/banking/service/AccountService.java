package com.app.banking.service;

import com.app.banking.model.Account;
import com.app.banking.repository.AccountRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Service
public class AccountService {
    
    private final AccountRepository accountRepository;
    
    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }
    
    public List<Account> getUserAccounts(String userId) {
        return accountRepository.findByUserId(userId);
    }
    
    public Account createAccount(String userId, String accountType) {
        Account account = new Account();
        account.setUserId(userId);
        account.setAccountType(accountType);
        account.setAccountNumber(generateAccountNumber());
        account.setBalance(0.0);
        account.setStatus("Active");
        account.setCreatedAt(LocalDateTime.now());
        
        return accountRepository.save(account);
    }
    
    public Account getAccountById(String accountId) {
        return accountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Account not found"));
    }
    
    private String generateAccountNumber() {
        Random random = new Random();
        return String.format("%012d", random.nextLong(1000000000000L));
    }
}
