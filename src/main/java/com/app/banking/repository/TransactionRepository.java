package com.app.banking.repository;

import com.app.banking.model.Transaction;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface TransactionRepository extends MongoRepository<Transaction, String> {
    List<Transaction> findByUserIdOrderByTransactionDateDesc(String userId);
    List<Transaction> findByAccountIdOrderByTransactionDateDesc(String accountId);
}
