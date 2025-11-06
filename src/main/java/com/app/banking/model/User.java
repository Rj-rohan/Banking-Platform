package com.app.banking.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;
import java.time.LocalDateTime;

@Data
@Document(collection = "users")
public class User {
    @Id
    private String id;
    
    private String fullName;
    
    @Indexed(unique = true)
    private String email;
    
    private String password;
    private String phone;
    private String address;
    private String dateOfBirth;
    private String gender;
    
    // KYC Documents
    private String aadharNumber;
    private String panNumber;
    private String accountStatus;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
