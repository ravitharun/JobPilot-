package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication(scanBasePackages = "com.example")
@EnableScheduling
public class ServerApplication {
	// main application file
	public static void main(String[] args) {
		SpringApplication.run(ServerApplication.class, args);
	}
}
