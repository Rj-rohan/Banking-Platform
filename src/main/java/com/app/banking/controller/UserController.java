package com.app.banking.controller;

import com.app.banking.model.User;
import com.app.banking.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    
    private final UserService userService;
    
    public UserController(UserService userService) {
        this.userService = userService;
    }
    
    @GetMapping("/profile")
    public ResponseEntity<User> getProfile(Authentication authentication) {
        String userId = authentication.getName();
        User user = userService.getUserById(userId);
        user.setPassword(null);
        return ResponseEntity.ok(user);
    }
    
    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(Authentication authentication, 
                                             @RequestBody User user) {
        String userId = authentication.getName();
        User updated = userService.updateProfile(userId, user);
        updated.setPassword(null);
        return ResponseEntity.ok(updated);
    }
    
    @PutMapping("/change-password")
    public ResponseEntity<Map<String, String>> changePassword(Authentication authentication, 
                                                              @RequestBody Map<String, String> request) {
        String userId = authentication.getName();
        userService.changePassword(
            userId, 
            request.get("currentPassword"), 
            request.get("newPassword")
        );
        return ResponseEntity.ok(Map.of("message", "Password changed successfully"));
    }
}
