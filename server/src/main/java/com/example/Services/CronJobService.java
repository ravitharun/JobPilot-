package com.example.Services;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ScheduledFuture;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Service;

import com.example.Model.NaukiriProfileCron;

@Service
public class CronJobService {
    private final Map<Long, ScheduledFuture<?>> scheduledTasks = new ConcurrentHashMap<>();

    @Autowired
    TaskScheduler taskScheduler;
    @Autowired
    SeleniumPracticeService seleniumPracticeService;

    public void registerJob(NaukiriProfileCron start) {

        // Prevent duplicate registration
        if (scheduledTasks.containsKey(start.getUserid())) {
            return;
        }

        Runnable task = () -> {

            System.out.println("Running Naukri Automation");

            // Actual automation method
            seleniumPracticeService.UpdateNaukriProfile(start.getUserid());
        };

        ScheduledFuture<?> future = taskScheduler.schedule(
                task,
                new CronTrigger(start.getCustomCronExp()));

        scheduledTasks.put(start.getUserid(), future);
    }
}
