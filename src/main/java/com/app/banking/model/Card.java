package com.app.banking.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "cards")
public class Card {
    @Id
    private String id;
    
    private String userId;
    private String accountId;
    private String cardType;
    private String cardNumber;
    private String expiryDate;
    private String cvv;
    private String status;
    private Double creditLimit;
    private LocalDateTime createdAt;
}
