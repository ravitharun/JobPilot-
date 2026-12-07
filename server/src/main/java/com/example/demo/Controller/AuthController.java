package com.example.demo.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Dto.SignupDto;
import com.example.Services.UserServices;

@CrossOrigin(origins = {
		"http://localhost:5173",
		"https://job-pilot-kohl.vercel.app"
})
@RestController
@RequestMapping("/api/jobPilot")
public class AuthController {
	@Autowired
	private UserServices user;

	@GetMapping("/")

	public String TestApi() {
		System.err.println("Test Api is Working");

		return "APi";
	}

	@PostMapping("/singup")
	public ResponseEntity<?> name(@RequestBody SignupDto logindto) {

		return user.Signup(logindto);

	}

	@GetMapping("/singin")
	public ResponseEntity<?> Login(@RequestParam("useremail") String useremail,
			@RequestParam("Application_password") String Application_password) {

		return user.Signin(useremail, Application_password);
	}

}
