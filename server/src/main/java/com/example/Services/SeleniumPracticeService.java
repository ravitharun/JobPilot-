package com.example.Services;

import java.io.File;
// import java.java.Date;
import java.util.Date;
import java.time.Duration;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.WindowType;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.example.Dto.CronJobDto;
import com.example.Model.JobSearchPreferences;
import com.example.Model.NaukiriLoginModel;
import com.example.Model.NaukiriProfileCron;
import com.example.Model.RecentExecutionHistory;
import com.example.Repository.JobSearchPreferencesRepo;
import com.example.Repository.NaukiriProfileCronRepo;
import com.example.Repository.NaukiriRepo;
import com.example.Repository.RecentExecutionHistoryRepo;
import com.example.demo.Controller.PasswordConfig;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service

public class SeleniumPracticeService {

        private static final Logger log = LoggerFactory.getLogger(SeleniumPracticeService.class);

        @Autowired
        NaukiriRepo naukriRepo;
        @Autowired
        PasswordConfig PasswordConfig;
        @Autowired
        NaukiriProfileCronRepo naukiriProfileCronRepo;

        @Autowired
        JobSearchPreferencesRepo job;

        @Autowired
        RecentExecutionHistoryRepo RecentExecutionHistory_repo;

        // public String loginToNaukri(String user_email, String userpasswordNaukri,
        // WebDriver driver) {

        // // WebDriver driver = new ChromeDriver();

        // try {
        // System.err.println(user_email + " " + userpasswordNaukri);
        // WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));

        // driver.get("https://login.naukri.com/nLogin/Login.php");

        // System.out.println("Page title: " + driver.getTitle());

        // // Find email field
        // WebElement useremail = wait.until(
        // ExpectedConditions.visibilityOfElementLocated(
        // By.id("usernameField")));

        // useremail.sendKeys(user_email);

        // // Find password field
        // WebElement userpassword = wait.until(
        // ExpectedConditions.visibilityOfElementLocated(
        // By.id("passwordField")));
        // userpassword.sendKeys(userpasswordNaukri);
        // ((JavascriptExecutor) driver).executeScript(
        // "arguments[0].disabled = true; arguments[1].disabled = true;",
        // useremail, userpassword);
        // // Find the Login button using CSS classes
        // WebElement loginButton = wait.until(
        // ExpectedConditions.elementToBeClickable(
        // By.cssSelector("#loginForm button[type='submit']:not(.otpButton)")));

        // loginButton.click();

        // System.out.println("Current URL: " + driver.getCurrentUrl());
        // System.err.println("er");
        // // Check the page after login; do not assume success.
        // Thread.sleep(3000);

        // System.out.println("Page title after login: " + driver.getTitle());
        // String currentUrl = driver.getCurrentUrl();

        // if (currentUrl.toLowerCase().contains("nlogin")) {
        // System.out.println("Login failed or verification is required.");
        // return "invalid";
        // }

        // System.out.println("Login may be successful.");
        // return "Login valid";

        // } catch (Exception e) {
        // e.printStackTrace();
        // return "Login failed or needs verification: " + e.getMessage();

        // }
        // }

        public String loginToNaukri(
                        String user_email,
                        String userpasswordNaukri,
                        WebDriver driver) {

                try {

                        WebDriverWait wait = new WebDriverWait(
                                        driver, Duration.ofSeconds(15));

                        // 1. Open Naukri login page
                        driver.get("https://login.naukri.com/nLogin/Login.php");

                        // 2. Capture page details for debugging
                        String title = driver.getTitle();
                        String currentUrl = driver.getCurrentUrl();

                        log.info("Naukri page title: {}", title);
                        log.info("Naukri current URL: {}", currentUrl);

                        // 3. Check whether access is denied
                        if (title != null &&
                                        title.toLowerCase(Locale.ROOT).contains("access denied")) {

                                log.warn("Naukri returned an Access Denied page");

                                return "NAUKRI_ACCESS_DENIED";
                        }

                        // 4. Wait for username field
                        WebElement useremail = wait.until(
                                        ExpectedConditions.visibilityOfElementLocated(
                                                        By.id("usernameField")));

                        // 5. Wait for password field
                        WebElement userpassword = wait.until(
                                        ExpectedConditions.visibilityOfElementLocated(
                                                        By.id("passwordField")));

                        // 6. Enter login credentials
                        useremail.sendKeys(user_email);
                        userpassword.sendKeys(userpasswordNaukri);

                        log.info("Naukri login fields populated");

                        // 7. Find login button
                        WebElement loginButton = wait.until(
                                        ExpectedConditions.elementToBeClickable(
                                                        By.cssSelector(
                                                                        "#loginForm button[type='submit']:not(.otpButton)")));

                        // 8. Submit login form
                        loginButton.click();

                        log.info("Naukri login form submitted");

                        return "LOGIN_SUBMITTED";

                } catch (Exception e) {

                        log.error(
                                        "Naukri login verification failed. Error: {}",
                                        e.getMessage(),
                                        e);

                        return "LOGIN_FORM_NOT_AVAILABLE";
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
                        // login to naukir method
                        String s_login = loginToNaukri(
                                        n.getNaukiriEmail(),
                                        n.getNaukiriEmail(),
                                        driver);
                        //
                        System.out.println(s_login);

                        if ("Login valid".equals(s_login)) {

                                System.out.println("Opening new tab for job search");

                                // Open a new tab in the same browser session
                                driver.switchTo().newWindow(WindowType.TAB);

                                driver.get("https://www.naukri.com/mnjuser/homepage");
                                // webdriver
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
        public String UpdateNaukriProfile(long userid) {
                System.err.println(userid);
                // if (Long.toString(userid) == null) {

                // System.err.println("userid is missing");
                // }
                RecentExecutionHistory recentExecutionHistory = new RecentExecutionHistory();
                recentExecutionHistory.setCron_job_id(0);
                recentExecutionHistory.setJob_name("UpdateNaukriProfile");
                recentExecutionHistory.setUserid(userid);
                recentExecutionHistory.setStarted_at(new Date());
                recentExecutionHistory.setCompleted_at(null);

                recentExecutionHistory.setStatus("running");
                recentExecutionHistory.setMessage("Automation started");
                ChromeOptions options = new ChromeOptions();

                options.addArguments("--headless=new");
                options.addArguments("--disable-gpu");
                options.addArguments("--window-size=1920,1080");

                WebDriver driver = new ChromeDriver();
                NaukiriLoginModel loginInfo = naukriRepo.findByApplicationuserid(userid);
                if (loginInfo.getNaukiriEmail().isEmpty() && loginInfo.getNaukiriPassword().isEmpty()) {

                        System.err.println("Naukiri login info are missing 404");
                }

                String s_login = loginToNaukri(
                                loginInfo.getNaukiriEmail(),
                                loginInfo.getNaukiriPassword(),
                                driver);
                try {

                        //
                        if ("Login valid".equals(s_login)) {

                                // Profile Automation like resume upload
                                driver.get("https://www.naukri.com/mnjuser/profile?id=&altresid");

                                WebDriverWait wait = new WebDriverWait(
                                                driver, Duration.ofSeconds(30));

                                String resumeUrl = "C:\\Users\\R.Tharun\\Downloads\\Resumes\\Ravi Tharun SDE Resume.pdf";

                                File resumeFile = new File(resumeUrl);

                                if (!resumeFile.exists()) {
                                        throw new RuntimeException("Resume file not found: " + resumeUrl);
                                }

                                System.out.println("Resume found: " + resumeFile.getAbsolutePath());

                                // 1. Locate file input
                                WebElement fileInput = wait.until(
                                                ExpectedConditions.presenceOfElementLocated(
                                                                By.id("attachCV")));

                                // 2. Select resume
                                fileInput.sendKeys(resumeFile.getAbsolutePath());

                                System.out.println("Resume selected: " +
                                                fileInput.getAttribute("value"));

                                // 3. Locate Update Resume button
                                WebElement updateButton = wait.until(
                                                ExpectedConditions.elementToBeClickable(
                                                                By.cssSelector("input.dummyUpload")));

                                updateButton.click();

                                System.out.println("Update Resume clicked!");

                                // 4. Wait for successful resume upload
                                WebElement successMessage = wait.until(
                                                ExpectedConditions.visibilityOfElementLocated(
                                                                By.cssSelector("#attachCVMsgBox .msgBox.success")));

                                // 5. Get actual success message
                                String uploadMessage = successMessage
                                                .findElement(By.cssSelector("p.msg"))
                                                .getText()
                                                .trim();

                                System.out.println("Resume upload response: " + uploadMessage);

                                // 6. Update execution history
                                recentExecutionHistory.setTimestamp(new Date());
                                recentExecutionHistory.setStatus("success");
                                recentExecutionHistory.setMessage(uploadMessage);

                                System.out.println("Resume uploaded successfully!");

                        } else {
                                System.err.println("Login failed");
                                recentExecutionHistory.setTimestamp(new Date());
                                recentExecutionHistory.setStatus("Login failed");

                        }
                }
                //
                catch (Exception e) {
                        // TODO: handle exception
                        System.err.println(e.getLocalizedMessage() + "Error");
                        recentExecutionHistory.setTimestamp(new Date());
                        recentExecutionHistory.setMessage("Profile Update Automation Issue");
                        System.err.println(e.getMessage() + "Profile Update Automation Issue");
                }

                finally {
                        recentExecutionHistory.setCompleted_at(new Date());
                        RecentExecutionHistory_repo.save(recentExecutionHistory);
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
                        NaukiriLoginModel n = naukriRepo.findByApplicationuserid(cronSchedule.getUserid());
                        // Create JPA Entity
                        NaukiriProfileCron cronEntity = new NaukiriProfileCron();

                        cronEntity.setUserid(cronSchedule.getUserid());
                        cronEntity.setAutomationStartTime(cronSchedule.getStartTime());
                        cronEntity.setAutomationEndTime(cronSchedule.getEndTime());
                        cronEntity.setAutomationRunOn(cronSchedule.getRunON());
                        cronEntity.setScheduleFrequency(cronSchedule.getScheduleFrequency());
                        cronEntity.setCustomCronExp(exp);
                        cronEntity.setCronJobName("Naukiri Profile Automation");
                        cronEntity.setTimeZone(new Date());
                        cronEntity.setNaukriApplicationId(n.getApplicationId());
                        // Save Entity into Database
                        naukiriProfileCronRepo.save(cronEntity);

                        return "Saved";

                } catch (Exception e) {
                        System.err.println(e.getMessage() + "CRONTharun");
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
