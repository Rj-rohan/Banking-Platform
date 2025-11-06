package com.app.banking.controller;

import com.app.banking.model.Card;
import com.app.banking.service.CardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cards")
public class CardController {
    
    private final CardService cardService;
    
    public CardController(CardService cardService) {
        this.cardService = cardService;
    }
    
    @GetMapping
    public ResponseEntity<List<Card>> getUserCards(Authentication authentication) {
        String userId = authentication.getName();
        return ResponseEntity.ok(cardService.getUserCards(userId));
    }
    
    @PostMapping
    public ResponseEntity<Card> createCard(Authentication authentication, 
                                           @RequestBody Map<String, String> request) {
        String userId = authentication.getName();
        return ResponseEntity.ok(cardService.createCard(
            userId, 
            request.get("accountId"), 
            request.get("cardType")
        ));
    }
    
    @PutMapping("/{id}/block")
    public ResponseEntity<Card> blockCard(@PathVariable String id) {
        return ResponseEntity.ok(cardService.blockCard(id));
    }
}
