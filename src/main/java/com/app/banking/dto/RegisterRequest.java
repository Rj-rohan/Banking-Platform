package com.app.banking.dto;

import lombok.Data;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Data
public class RegisterRequest {
    @NotBlank
    private String fullName;
    
    @NotBlank
    @Email
    private String email;
    
    @NotBlank
    @Size(min = 6)
    private String password;
    
    private String phone;
    private String address;
    private String dateOfBirth;
    private String gender;
    
    @NotBlank
    private String aadharNumber;
    
    @NotBlank
    private String panNumber;
}
