package com.example.demo.Controller;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.scheduling.config.TaskSchedulerRouter;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Dto.AutomationCronDto;
import com.example.Dto.CronJobDto;
import com.example.Model.NaukiriProfileCron;
import com.example.Repository.NaukiriProfileCronRepo;
import com.example.Services.CronJobService;
import com.example.Services.SeleniumPracticeService;

@RestController
@RequestMapping("/api/corn")
@CrossOrigin("http://localhost:5173")
public class CornJobs {
    @Autowired
    TaskScheduler taskScheduler;
    @Autowired
    NaukiriProfileCronRepo cronRepository;
    @Autowired
    SeleniumPracticeService seleniumPracticeService;

    @Autowired
    CronJobService cronJobService;

    @EventListener(ApplicationReadyEvent.class)
    public void loadCronJobs() {

        List<NaukiriProfileCron> jobs = cronRepository.findByIsStartCronTrue();

        for (NaukiriProfileCron job : jobs) {
            cronJobService.registerJob(job);
        }
    }

    @PostMapping("/start")

    public String runCronJob(@RequestBody AutomationCronDto start) {

        System.err.println(start.getNaukriApplicationId());
        try {
            if (start.getCustomCronExp() == null) {

                System.err.println("start.getCustomCronExp() is null");
            }
            Runnable task = () -> {

                System.out.println("Running Naukri Automation");

                // actual automation method
                seleniumPracticeService.UpdateNaukriProfile(start.getUserid());
            };
            taskScheduler.schedule(
                    task,
                    new CronTrigger(start.getCustomCronExp()));

            // Update SQL database
            Optional<NaukiriProfileCron> cronJob = cronRepository.findById(start.getCornid());

            if (cronJob.isEmpty()) {

                return "No Cron Job ";
            }
            NaukiriProfileCron job = cronJob.get();
            System.err.println(job.getIsStartCron() + "CHeck");
            job.setIsStartCron(true);
            job.setTimeZone(new Date());
            cronRepository.save(job);

            return "Cron Job Started Successfully";

        } catch (Exception e) {
            // TODO: handle exception
            System.err.println(e.getMessage());
            return "Failed to start Cron Job";
        }
    }

    @PatchMapping("/stop")
    public String StopCronJob(@RequestParam("id") long Cronid) {
        System.err.println(Cronid + "Cron job id to stop");

        if (Long.toString(Cronid) == null) {
            System.err.println("cronjob id missing");
        }

        NaukiriProfileCron list = cronRepository.findBycronJobId(Cronid);
        if (Long.toString(list.getCronJobId()) == null) {
            System.err.println("No cron job id is exits in the db");
        }
        list.setIsStartCron(false);
        list.setTimeZone(new Date());
        cronRepository.save(list);
        return "cron job is stopped.";
    }
}
