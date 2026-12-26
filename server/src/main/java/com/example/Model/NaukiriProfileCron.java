
package com.example.Model;

import jakarta.persistence.*;

@Entity
public class NaukiriProfileCron {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long naukriApplicationId;

    private Long userid;

    private String scheduleFrequency;
    private String automationStartTime;
    private String automationEndTime;
    private String automationRunOn;
    private String customCronExp;
    private String timeZone;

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

    public String getTimeZone() {
        return timeZone;
    }

    public void setTimeZone(String timeZone) {
        this.timeZone = timeZone;
    }
}
