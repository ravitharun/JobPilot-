
package com.example.Model;

import java.util.Date;

import jakarta.persistence.*;

@Entity
public class NaukiriProfileCron {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private long cronJobId;

    public long getCronJobId() {
        return cronJobId;
    }

    public void setCronJobId(long cronJobId) {
        cronJobId = cronJobId;
    }

    private Long naukriApplicationId;

    private Long userid;

    private String scheduleFrequency;
    private String automationStartTime;
    private String automationEndTime;
    private String automationRunOn;
    private String customCronExp;
    private Date timeZone;
    @Column(name = "is_start_cron", nullable = false)
    private Boolean isStartCron = false;
    @Column(name = "CronJobName", nullable = false)
    private String CronJobName;

    public String getCronJobName() {
        return CronJobName;
    }

    public void setCronJobName(String cronJobName) {
        CronJobName = cronJobName;
    }

    public Boolean getIsStartCron() {
        return isStartCron;
    }

    public void setIsStartCron(Boolean isStartCron) {
        this.isStartCron = isStartCron;
    }

    public Long getNaukriApplicationId() {
        return naukriApplicationId;
    }

    public void setNaukriApplicationId(Long naukriApplicationId) {
        this.naukriApplicationId = naukriApplicationId;
    }

    public Long getUserid() {
        return userid;
    }

    public void setUserid(Long userid) {
        this.userid = userid;
    }

    public String getScheduleFrequency() {
        return scheduleFrequency;
    }

    public void setScheduleFrequency(String scheduleFrequency) {
        this.scheduleFrequency = scheduleFrequency;
    }

    public String getAutomationStartTime() {
        return automationStartTime;
    }

    public void setAutomationStartTime(String automationStartTime) {
        this.automationStartTime = automationStartTime;
    }

    public String getAutomationEndTime() {
        return automationEndTime;
    }

    public void setAutomationEndTime(String automationEndTime) {
        this.automationEndTime = automationEndTime;
    }

    public String getAutomationRunOn() {
        return automationRunOn;
    }

    public void setAutomationRunOn(String automationRunOn) {
        this.automationRunOn = automationRunOn;
    }

    public String getCustomCronExp() {
        return customCronExp;
    }

    public void setCustomCronExp(String customCronExp) {
        this.customCronExp = customCronExp;
    }

    public Date getTimeZone() {
        return timeZone;
    }

    public void setTimeZone(Date timeZone) {
        this.timeZone = timeZone;
    }
}
