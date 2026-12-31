package com.example.demo.Controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Dto.CronJobDto;
import com.example.Model.NaukiriProfileCron;
import com.example.Services.SeleniumPracticeService;

import jakarta.validation.Valid;

/**
 * SeleniumPracticeController
 */

@RestController
@RequestMapping("/api/Automation")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://job-pilot-kohl.vercel.app"
})
public class Automation {

    @Autowired

    SeleniumPracticeService seleniumPracticeService;

    @GetMapping("/Start")
    public String TestSelinium(@RequestParam("userid") long userid) {
        return seleniumPracticeService.StartAutomation(userid);
    }

    @PostMapping("/naukri/ProfileUpdate")

    public String UpdateNaukriProfile(@RequestParam("userid") Long userid) {
        return seleniumPracticeService.UpdateNaukriProfile(userid);
    }

    /// api/Automation /naukiri/CronSchedule
    @PostMapping("/naukiri/CronSchedule")

    public String CreateCronShudle(@RequestBody CronJobDto cronshudle) {

        return seleniumPracticeService.SetCronJobProfileUpdate(cronshudle);
    }

    @GetMapping("/CronList")
    public ResponseEntity<Map<String, Object>> CreateCronShudle(@Valid @RequestParam("userid") long userid) {
        System.err.println(userid + "CONTROLLERs");

        return seleniumPracticeService.fetchCronJobs(userid);
    }

}