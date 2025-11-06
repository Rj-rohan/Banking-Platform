package com.app.banking.service;

import com.app.banking.model.Card;
import com.app.banking.repository.CardRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Random;

@Service
public class CardService {
    
    private final CardRepository cardRepository;
    
    public CardService(CardRepository cardRepository) {
        this.cardRepository = cardRepository;
    }
    
    public List<Card> getUserCards(String userId) {
        return cardRepository.findByUserId(userId);
    }
    
    public Card createCard(String userId, String accountId, String cardType) {
        Card card = new Card();
        card.setUserId(userId);
        card.setAccountId(accountId);
        card.setCardType(cardType);
        card.setCardNumber(generateCardNumber());
        card.setExpiryDate(generateExpiryDate());
        card.setCvv(generateCVV());
        card.setStatus("Active");
        card.setCreditLimit(cardType.equals("Credit") ? 10000.0 : null);
        card.setCreatedAt(LocalDateTime.now());
        
        return cardRepository.save(card);
    }
    
    public Card blockCard(String cardId) {
        Card card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("Card not found"));
        card.setStatus("Blocked");
        return cardRepository.save(card);
    }
    
    private String generateCardNumber() {
        Random random = new Random();
        return String.format("%04d %04d %04d %04d", 
            random.nextInt(10000), random.nextInt(10000), 
            random.nextInt(10000), random.nextInt(10000));
    }
    
    private String generateExpiryDate() {
        LocalDateTime expiry = LocalDateTime.now().plusYears(3);
        return expiry.format(DateTimeFormatter.ofPattern("MM/yy"));
    }
    
    private String generateCVV() {
        Random random = new Random();
        return String.format("%03d", random.nextInt(1000));
    }
}
