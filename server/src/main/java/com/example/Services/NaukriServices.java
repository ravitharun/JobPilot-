
package com.example.Services;

import java.util.HashMap;
import java.util.Map;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.Dto.NaukriDto;
import com.example.Model.NaukiriLoginModel;
import com.example.Repository.NaukiriRepo;

@Service
public class NaukriServices {

    @Autowired
    SeleniumPracticeService NaukriCheckLogin;

    @Autowired
    NaukiriRepo naukriRepo;

    @Autowired
    PasswordEncoder PasswordEncoder;

    public ResponseEntity<Map<String, Object>> AddNaukriCredtianls(
            NaukriDto naukriLogin) {

        Map<String, Object> response = new HashMap<>();
        WebDriver driver = null;

        try {

            // 1. Validate input
            if (naukriLogin == null ||
                    naukriLogin.getUser_Naukri_email() == null ||
                    naukriLogin.getUser_Naukri_email().isBlank() ||
                    naukriLogin.getUser_Naukri_passwrod() == null ||
                    naukriLogin.getUser_Naukri_passwrod().isBlank() ||

                    naukriLogin.getUser_appliocation_id() <= 0) {

                response.put("code", 400);
                response.put("message", "Required fields are missing");

                return ResponseEntity.badRequest().body(response);
            }

            // 2. Configure Chrome
            ChromeOptions options = new ChromeOptions();

            options.addArguments("--headless=new");
            options.addArguments("--no-sandbox");
            options.addArguments("--disable-dev-shm-usage");
            options.addArguments("--disable-gpu");
            options.addArguments("--window-size=1920,1080");

            // 3. Start browser
            driver = new ChromeDriver(options);

            // 4. Verify Naukri login
            String result = NaukriCheckLogin.loginToNaukri(
                    naukriLogin.getUser_Naukri_email(),
                    naukriLogin.getUser_Naukri_passwrod(),
                    driver);

            if (!"Login valid".equals(result)) {

                response.put("code", 403);
                response.put("message", "Naukri login could not be verified");

                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(response);
            }

            // 5. Save account details after successful verification
            NaukiriLoginModel account = new NaukiriLoginModel();

            account.setApplicationuserid(
                    naukriLogin.getUser_appliocation_id());

            account.setNaukiriEmail(
                    naukriLogin.getUser_Naukri_email());

            // Save encrypted password separately if future automation
            // needs to retrieve it securely.

            naukriRepo.save(account);

            response.put("code", 201);
            response.put("message", "Naukri account verified successfully");

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(response);

        } catch (Exception e) {

            // Log the exception, never credentials
            System.err.println(
                    "Naukri verification failed: " +
                            e.getClass().getSimpleName());

            response.put("code", 500);
            response.put("message", "Unable to verify Naukri account");

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(response);

        } finally {

            if (driver != null) {
                try {
                    driver.quit();
                } catch (Exception e) {
                    System.err.println("Unable to close Chrome browser");
                }
            }
        }
    }

}