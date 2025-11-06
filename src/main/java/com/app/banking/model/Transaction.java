package com.app.banking.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "transactions")
public class Transaction {
    @Id
    private String id;
    
    private String userId;
    private String accountId;
    private String type;
    private Double amount;
    private String description;
    private String category;
    private LocalDateTime transactionDate;
    private Double balanceAfter;
}
