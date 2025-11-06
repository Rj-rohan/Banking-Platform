package com.app.banking.service;

import com.app.banking.dto.TransferRequest;
import com.app.banking.model.Account;
import com.app.banking.model.Transaction;
import com.app.banking.repository.AccountRepository;
import com.app.banking.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionService {
    
    private final TransactionRepository transactionRepository;
    private final AccountRepository accountRepository;
    
    public TransactionService(TransactionRepository transactionRepository, AccountRepository accountRepository) {
        this.transactionRepository = transactionRepository;
        this.accountRepository = accountRepository;
    }
    
    public List<Transaction> getUserTransactions(String userId) {
        return transactionRepository.findByUserIdOrderByTransactionDateDesc(userId);
    }
    
    @Transactional
    public Transaction transfer(String userId, TransferRequest request) {
        Account fromAccount = accountRepository.findById(request.getFromAccountId())
                .orElseThrow(() -> new RuntimeException("Source account not found"));
        
        if (!fromAccount.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized access");
        }
        
        if (fromAccount.getBalance() < request.getAmount()) {
            throw new RuntimeException("Insufficient balance");
        }
        
        Account toAccount = accountRepository.findByAccountNumber(request.getToAccountNumber())
                .orElseThrow(() -> new RuntimeException("Destination account not found"));
        
        fromAccount.setBalance(fromAccount.getBalance() - request.getAmount());
        toAccount.setBalance(toAccount.getBalance() + request.getAmount());
        
        accountRepository.save(fromAccount);
        accountRepository.save(toAccount);
        
        Transaction debitTransaction = new Transaction();
        debitTransaction.setUserId(userId);
        debitTransaction.setAccountId(fromAccount.getId());
        debitTransaction.setType("debit");
        debitTransaction.setAmount(request.getAmount());
        debitTransaction.setDescription(request.getDescription());
        debitTransaction.setCategory("Transfer");
        debitTransaction.setTransactionDate(LocalDateTime.now());
        debitTransaction.setBalanceAfter(fromAccount.getBalance());
        
        Transaction creditTransaction = new Transaction();
        creditTransaction.setUserId(toAccount.getUserId());
        creditTransaction.setAccountId(toAccount.getId());
        creditTransaction.setType("credit");
        creditTransaction.setAmount(request.getAmount());
        creditTransaction.setDescription(request.getDescription());
        creditTransaction.setCategory("Transfer");
        creditTransaction.setTransactionDate(LocalDateTime.now());
        creditTransaction.setBalanceAfter(toAccount.getBalance());
        
        transactionRepository.save(debitTransaction);
        transactionRepository.save(creditTransaction);
        
        return debitTransaction;
    }
}
