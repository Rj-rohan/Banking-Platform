package com.app.banking.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

@Data
public class TransferRequest {
    @NotBlank
    private String fromAccountId;
    
    @NotBlank
    private String toAccountNumber;
    
    @Positive
    private Double amount;
    
    private String description;
}
