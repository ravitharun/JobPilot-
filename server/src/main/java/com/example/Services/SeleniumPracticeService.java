package com.example.Services;

import java.io.File;
import java.time.Duration;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import javax.swing.text.html.parser.Element;

import org.apache.catalina.connector.Response;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.WindowType;
import org.openqa.selenium.By.ByCssSelector;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.Dto.CronJobDto;
import com.example.Model.JobSearchPreferences;
import com.example.Model.NaukiriLoginModel;
import com.example.Model.NaukiriProfileCron;
import com.example.Repository.JobSearchPreferencesRepo;
import com.example.Repository.NaukiriProfileCronRepo;
import com.example.Repository.NaukiriRepo;
import com.example.demo.Controller.PasswordConfig;

// import io.opentelemetry.internal.shaded.jctools.queues.MessagePassingQueue.WaitStrategy;

@Service

public class SeleniumPracticeService {

        @Autowired
        NaukiriRepo naukriRepo;
        @Autowired
        PasswordConfig PasswordConfig;
        @Autowired
        NaukiriProfileCronRepo naukiriProfileCronRepo;

        @Autowired
        JobSearchPreferencesRepo job;

        public String loginToNaukri(String user_email, String userpasswordNaukri, WebDriver driver) {

                // WebDriver driver = new ChromeDriver();

                try {
                        System.err.println(user_email + " " + userpasswordNaukri);
                        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));

                        driver.get("https://login.naukri.com/nLogin/Login.php");

                        System.out.println("Page title: " + driver.getTitle());

                        // Find email field
                        WebElement useremail = wait.until(
                                        ExpectedConditions.visibilityOfElementLocated(
                                                        By.id("usernameField")));

                        useremail.sendKeys(user_email);

                        // Find password field
                        WebElement userpassword = wait.until(
                                        ExpectedConditions.visibilityOfElementLocated(
                                                        By.id("passwordField")));
                        userpassword.sendKeys(userpasswordNaukri);
                        ((JavascriptExecutor) driver).executeScript(
                                        "arguments[0].disabled = true; arguments[1].disabled = true;",
                                        useremail, userpassword);
                        // Find the Login button using CSS classes
                        WebElement loginButton = wait.until(
                                        ExpectedConditions.elementToBeClickable(
                                                        By.cssSelector("#loginForm button[type='submit']:not(.otpButton)")));

                        loginButton.click();

                        System.out.println("Current URL: " + driver.getCurrentUrl());
                        System.err.println("er");
                        // Check the page after login; do not assume success.
                        Thread.sleep(3000);

                        System.out.println("Page title after login: " + driver.getTitle());
                        String currentUrl = driver.getCurrentUrl();

                        if (currentUrl.toLowerCase().contains("nlogin")) {
                                System.out.println("Login failed or verification is required.");
                                return "invalid";
                        }

                        System.out.println("Login may be successful.");
                        return "Login valid";

                } catch (Exception e) {
                        e.printStackTrace();
                        return "Login failed or needs verification: " + e.getMessage();

                }
        }

        public String StartAutomation(long userid) {
                System.err.println("Api automation is running.");

                int exp = 0;
                List<WebElement> jobs = new ArrayList<>();

                JobSearchPreferences job_pref = job.findByUserApplicationId(userid);

                NaukiriLoginModel n = naukriRepo.findByApplicationuserid(userid);

                if (n == null) {
                        return "There is no Naukri account connected";
                }

                WebDriver driver = new ChromeDriver();

                try {
                        String s_login = loginToNaukri(
                                        n.getNaukiriEmail(),
                                        "tharun2005",
                                        driver);

                        System.out.println(s_login);

                        if ("Login valid".equals(s_login)) {

                                System.out.println("Opening new tab for job search");

                                // Open a new tab in the same browser session
                                driver.switchTo().newWindow(WindowType.TAB);

                                driver.get("https://www.naukri.com/mnjuser/homepage");

                                WebDriverWait wait = new WebDriverWait(
                                                driver, Duration.ofSeconds(30));

                                wait.until(ExpectedConditions.elementToBeClickable(
                                                By.className("nI-gNb-sb__expand"))).click();
                                // Job serachby naukri
                                // WebElement JobTypemenu = wait.until(
                                // ExpectedConditions.elementToBeClickable(
                                // By.id("jobType")));
                                // JobTypemenu.click();
                                // // // 2. Select Job
                                // WebElement JobType = wait.until(
                                // ExpectedConditions.elementToBeClickable(
                                // By.xpath("//li[@value='ajob']")));
                                // JobType.click();

                                // 3. Enter Job Role
                                WebElement JOBROLE = wait.until(
                                                ExpectedConditions.visibilityOfElementLocated(
                                                                By.xpath("//input[@placeholder='Enter keyword / designation / companies']")));
                                System.err.println("java developer");
                                JOBROLE.sendKeys("Java Developer");

                                // 4. Enter Location
                                WebElement location = wait.until(
                                                ExpectedConditions.visibilityOfElementLocated(
                                                                By.xpath("//input[@placeholder='Enter location']")));
                                location.sendKeys("Bangalore");
                                // 5. Click Search
                                WebElement Search = wait.until(
                                                ExpectedConditions.elementToBeClickable(
                                                                By.className("nI-gNb-sb__icon-wrapper")));
                                Search.click();
                                // class="styles_job-listing-container__OCfZC"
                                List<WebElement> Lits_job = wait.until(

                                                ExpectedConditions.visibilityOfAllElementsLocatedBy(

                                                                By.cssSelector("ul.styles_jlc__main__VdwtF")));
                                for (WebElement job : Lits_job) {
                                        System.err.println(job.getText() + "test");
                                }
                                List<WebElement> exps = driver.findElements(
                                                By.className("expwdth"));
                                for (WebElement EXP : exps) {
                                        System.err.println(EXP.getText().toString().split("-") + "EXPEXPEXPEXPEXPT");
                                }

                                List<WebElement> liList = Lits_job.get(0).findElements(
                                                By.cssSelector("li"));
                                System.err.println(liList + "liList");
                                return "Job search opened successfully";
                        }

                        return s_login;

                } catch (Exception e) {
                        e.printStackTrace();
                        System.err.println(e.getMessage() + "Autoamtion");
                        return "Automation failed: " + e.getMessage();
                }
        }

        // naukri Profile update resume
        public String UpdateNaukriProfile() {

                ChromeOptions options = new ChromeOptions();

                options.addArguments("--headless=new");
                options.addArguments("--disable-gpu");
                options.addArguments("--window-size=1920,1080");

                WebDriver driver = new ChromeDriver();
                String s_login = loginToNaukri(
                                "tr565003@gmail.com",
                                "tharun2005",
                                driver);
                try {
                        if ("Login valid".equals(s_login)) {

                                driver.get("https://www.naukri.com/mnjuser/profile?id=&altresid");

                                WebDriverWait wait = new WebDriverWait(
                                                driver, Duration.ofSeconds(30));

                                String resumeUrl = "c:\\Users\\R.Tharun\\Downloads\\Resumes\\Ravi_Tharun_ASE_Resume.pdf";

                                // c:\Users\R.Tharun\Downloads\Resumes\Ravi_Tharun_ASE_Resume.pdf
                                File resumeFile = new File(resumeUrl);

                                if (!resumeFile.exists()) {
                                        throw new RuntimeException("Resume file not found: " + resumeUrl);
                                }

                                System.out.println("Resume found: " + resumeFile.getAbsolutePath());
                                WebElement fileInput = wait.until(
                                                ExpectedConditions.presenceOfElementLocated(
                                                                By.cssSelector("input[type='file']")));

                                fileInput.sendKeys(resumeUrl);

                                // Click Update Resume button
                                WebElement updateButton = wait.until(
                                                ExpectedConditions.elementToBeClickable(
                                                                By.cssSelector("input.dummyUpload[value='Update resume']")));

                                updateButton.click();

                                driver.quit();
                                // Wait for upload status
                                WebElement result = wait.until(
                                                ExpectedConditions.visibilityOfElementLocated(
                                                                By.id("result")));

                                System.out.println("Resume upload status: " + result.getText());
                                return "Resume Updated";
                        } else {
                                System.err.println("Login failed");
                        }
                } catch (Exception e) {
                        // TODO: handle exception
                        System.err.println(e.getMessage() + "Profile Update Automation Issue");
                } finally {
                        driver.quit();
                }
                return "naukri profile update.";
        }

        // create a new Cron job for the profile update

        public String SetCronJobProfileUpdate(CronJobDto cronSchedule) {
                try {
                        if (cronSchedule == null
                                        || cronSchedule.getEndTime() == null
                                        || cronSchedule.getEndTime().isBlank()
                                        || cronSchedule.getStartTime() == null
                                        || cronSchedule.getStartTime().isBlank()
                                        || cronSchedule.getRunON() == null
                                        || cronSchedule.getRunON().isBlank()
                                        || cronSchedule.getScheduleFrequency() == null
                                        || cronSchedule.getScheduleFrequency().isBlank()
                                        || cronSchedule.getUserid() <= 0) {

                                return "Some input fields are missing.";
                        }

                        GenerateCronExpression generateCronExpression = new GenerateCronExpression();

                        LocalTime startTime = LocalTime.parse(cronSchedule.getStartTime().trim());

                        List<String> runOn = new ArrayList<>();

                        for (String day : cronSchedule.getRunON().split(",")) {
                                String trimmedDay = day.trim();

                                if (!trimmedDay.isEmpty()) {
                                        runOn.add(trimmedDay);
                                }
                        }

                        String exp = generateCronExpression.GenerateCron_Expression(
                                        startTime.getHour(),
                                        startTime.getMinute(),
                                        cronSchedule.getScheduleFrequency(),
                                        runOn);

                        System.out.println("Generated Cron Expression: " + exp);

                        // Create JPA Entity
                        NaukiriProfileCron cronEntity = new NaukiriProfileCron();

                        cronEntity.setUserid(cronSchedule.getUserid());
                        cronEntity.setAutomationStartTime(cronSchedule.getStartTime());
                        cronEntity.setAutomationEndTime(cronSchedule.getEndTime());
                        cronEntity.setAutomationRunOn(cronSchedule.getRunON());
                        cronEntity.setScheduleFrequency(cronSchedule.getScheduleFrequency());
                        cronEntity.setCustomCronExp(exp);

                        // Save Entity into Database
                        naukiriProfileCronRepo.save(cronEntity);

                        return "Saved";

                } catch (Exception e) {
                        e.printStackTrace();
                        return e.getMessage();
                }
        }

        // Fetch the Cron JobList
        public ResponseEntity<Map<String, Object>> fetchCronJobs(long userid) {
                Map<String, Object> m = new HashMap<>();
                try {
                        System.err.println(userid + "useridnew");

                        if (userid <= 0) {
                                m.put("error", "userid id missing.");
                                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(m);
                        }

                        System.err.println("Db query");
                        List<NaukiriProfileCron> rs = naukiriProfileCronRepo.findByuserid(userid);

                        m.put("data", rs);
                        return ResponseEntity.status(HttpStatus.OK).body(m);

                } catch (Exception e) {
                        System.err.println(e.getMessage());
                        m.put("error", e.getMessage());
                        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(m);
                }
        }

}
