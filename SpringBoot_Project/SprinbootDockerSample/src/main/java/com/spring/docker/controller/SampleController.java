package com.spring.docker.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SampleController {
	
	
	@GetMapping("/")
	public String sampleMessage() {
		
		return "Hello Somaraju Welcome to SB application";
	}
	
	@GetMapping("/hello")
	public String greetings() {
		
		return "Hey Hello! How are u doing";
		
	}

}
