package com.app.banking;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;

@SpringBootApplication
public class BankingApplication {

	public static void main(String[] args) {
		SpringApplication.run(BankingApplication.class, args);
	}

	@EventListener(ApplicationReadyEvent.class)
	public void onApplicationReady() {
		System.out.println("\n" +
				"=================================================\n" +
				"   Banking Platform API is running!\n" +
				"   Server: http://localhost:8080\n" +
				"   API Docs: http://localhost:8080/api\n" +
				"=================================================\n");
	}

}
