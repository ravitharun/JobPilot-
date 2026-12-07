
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

    public ResponseEntity<Map<String, Object>> AddNaukriCredtianls(NaukriDto NaukriLogin) {

        Map<String, Object> m = new HashMap<>();
        WebDriver driver = null;

        try {

            // Configure Chrome for Render Docker environment
            ChromeOptions options = new ChromeOptions();

            options.addArguments("--headless");
            options.addArguments("--no-sandbox");
            options.addArguments("--disable-dev-shm-usage");
            options.addArguments("--disable-gpu");
            options.addArguments("--window-size=1920,1080");

            // Start Chrome
            driver = new ChromeDriver(options);

            // Verify Naukri login
            String result = NaukriCheckLogin.loginToNaukri(
                    NaukriLogin.getUser_Naukri_email(),
                    NaukriLogin.getUser_Naukri_passwrod(),
                    driver);
            System.err.println(
                    "                    NaukriLogin.getUser_Naukri_email()" + NaukriLogin.getUser_Naukri_email());
            System.err.println(
                    "                    NaukriLogin.getUser_Naukri_passwrod()"
                            + NaukriLogin.getUser_Naukri_passwrod());
            if ("Login valid".equals(result)) {

                NaukiriLoginModel nm = new NaukiriLoginModel();

                nm.setApplicationuserid(
                        NaukriLogin.getUser_appliocation_id());

                nm.setNaukiriEmail(
                        NaukriLogin.getUser_Naukri_email());

                nm.setNaukiriPassword(
                        PasswordEncoder.encode(
                                NaukriLogin.getUser_Naukri_passwrod()));

                naukriRepo.save(nm);

                m.put("code", 201);
                m.put("message", "Data received successfully");

                return ResponseEntity.status(HttpStatus.CREATED).body(m);
            }

            m.put("code", 403);
            m.put("message", "Naukri login failed");

            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(m);

        } catch (Exception e) {

            e.printStackTrace();

            m.put("code", 500);
            m.put("message", "Unable to process Naukri login");

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(m);

        } finally {

            // Always close Chrome
            if (driver != null) {
                driver.quit();
            }
        }
    }
}
