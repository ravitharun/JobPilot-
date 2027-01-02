
package com.example.Services;

import java.util.HashMap;
import java.util.Map;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import java.time.Duration;
import java.util.Map;

import org.openqa.selenium.Capabilities;
import org.openqa.selenium.HasCapabilities;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.Dto.NaukriDto;
import com.example.Model.NaukiriLoginModel;
import com.example.Repository.NaukiriRepo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class NaukriServices {

    @Autowired
    SeleniumPracticeService NaukriCheckLogin;

    @Autowired
    NaukiriRepo naukriRepo;

    @Autowired
    PasswordEncoder PasswordEncoder;

    private static final Logger log = LoggerFactory.getLogger(NaukriServices.class);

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

            // 2. Chrome configuration
            ChromeOptions options = new ChromeOptions();

            options.addArguments("--headless=new");
            options.addArguments("--no-sandbox");
            options.addArguments("--disable-dev-shm-usage");
            options.addArguments("--window-size=1280,720");
            options.addArguments("--disable-gpu");

            // Reduce background browser activity
            options.addArguments("--disable-extensions");
            options.addArguments("--disable-background-networking");
            options.addArguments("--disable-sync");
            options.addArguments("--disable-default-apps");

            // Set browser language
            options.addArguments("--lang=en-US");

            // Set download behavior if needed
            options.setExperimentalOption(
                    "prefs",
                    Map.of(
                            "intl.accept_languages", "en-US,en"));

            driver = new ChromeDriver(options);

            driver.manage().timeouts()
                    .pageLoadTimeout(Duration.ofSeconds(60));

            driver.manage().timeouts()
                    .implicitlyWait(Duration.ofSeconds(5));

            log.info("Chrome browser started successfully");
            log.info("Chrome version: {}",
                    ((HasCapabilities) driver).getCapabilities()
                            .getBrowserVersion());

            // 3. Verify Naukri login
            String result = NaukriCheckLogin.loginToNaukri(
                    naukriLogin.getUser_Naukri_email(),
                    naukriLogin.getUser_Naukri_passwrod(),
                    driver);

            log.info("Naukri verification result: {}", result);

            if (!"Login valid".equals(result)) {

                response.put("code", 403);
                response.put("message",
                        "Naukri login could not be verified");

                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(response);
            }

            // 4. Save account details
            NaukiriLoginModel account = new NaukiriLoginModel();

            account.setApplicationuserid(
                    naukriLogin.getUser_appliocation_id());

            account.setNaukiriEmail(
                    naukriLogin.getUser_Naukri_email());

            naukriRepo.save(account);

            // 5. Success response
            response.put("code", 201);
            response.put("message",
                    "Naukri account verified successfully");

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(response);

        } catch (Exception e) {

            // Log full exception for debugging
            log.error("Naukri account verification failed", e);

            response.put("code", 500);
            response.put("message",
                    "Unable to verify Naukri account");

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(response);

        } finally {

            // Always close browser
            if (driver != null) {
                try {
                    driver.quit();
                    log.info("Chrome browser closed successfully");
                } catch (Exception e) {
                    log.warn("Error while closing Chrome browser", e);
                }
            }
        }
    }

    // public ResponseEntity<Map<String, Object>> AddNaukriCredtianls(
    // NaukriDto naukriLogin) {

    // System.err.println("Naukiri api test");
    // Map<String, Object> response = new HashMap<>();

    // WebDriver driver = null;

    // try {

    // // Validate input
    // if (naukriLogin.getUser_Naukri_email() == null ||
    // naukriLogin.getUser_Naukri_passwrod() == null ||
    // naukriLogin.getUser_appliocation_id() <= 0) {

    // response.put("code", 400);
    // response.put("message", "Required fields are missing");

    // return ResponseEntity.badRequest().body(response);
    // }

    // // Chrome configuration
    // ChromeOptions options = new ChromeOptions();
    // // // Use only for an environment where headless
    // // // browser automation is permitted and supported.
    // options.addArguments("--no-sandbox");
    // options.addArguments("--disable-dev-shm-usage");

    // driver = new ChromeDriver(options);
    // System.err.println(naukriLogin.getUser_Naukri_email() + "CHECK THE LOGIN");
    // System.err.println(naukriLogin.getUser_Naukri_passwrod());
    // System.err.println(naukriLogin.getUser_appliocation_id() + "id");
    // // Verify login
    // String result = NaukriCheckLogin.loginToNaukri(
    // naukriLogin.getUser_Naukri_email(),
    // naukriLogin.getUser_Naukri_passwrod(),
    // driver);
    // System.err.println(result + "Test the result");
    // if (!"Login valid".equals(result)) {

    // response.put("code", 403);
    // response.put("message", "Naukri login could not be verified");

    // return ResponseEntity.status(HttpStatus.FORBIDDEN)
    // .body(response);
    // }

    // // Save account details
    // NaukiriLoginModel account = new NaukiriLoginModel();

    // account.setApplicationuserid(
    // naukriLogin.getUser_appliocation_id());

    // account.setNaukiriEmail(
    // naukriLogin.getUser_Naukri_email());

    // // Do not store a reversible login password as a hash
    // // if your automation needs to retrieve it later.
    // // Implement secure encrypted credential storage instead.

    // naukriRepo.save(account);

    // response.put("code", 201);
    // response.put("message", "Naukri account verified successfully");

    // return ResponseEntity.status(HttpStatus.CREATED)
    // .body(response);

    // } catch (Exception e) {

    // // Do not log credentials or sensitive browser page content.
    // System.err.println("Naukri account verification failed: "
    // + e.getMessage());

    // response.put("code", 500);
    // response.put("message", "Unable to verify Naukri account");

    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
    // .body(response);

    // } finally {

    // if (driver != null) {
    // driver.quit();
    // }
    // }
    // }

}