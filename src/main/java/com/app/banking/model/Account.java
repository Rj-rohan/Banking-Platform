package com.app.banking.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "accounts")
public class Account {
    @Id
    private String id;
    
    private String userId;
    private String accountType;
    private String accountNumber;
    private Double balance;
    private String status;
    private LocalDateTime createdAt;
}
