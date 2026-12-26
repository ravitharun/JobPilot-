package com.example.Dto;

public class CronJobDto {

    private long userid;
    private String ScheduleFrequency;
    private String StartTime;
    private String EndTime;
    private String RunON;
    private String CustomCronExp;
    private String TimeZone;
    private Long naukriApplicationId;

    public Long getNaukriApplicationId() {
        return naukriApplicationId;
    }

    public void setNaukriApplicationId(Long naukriApplicationId) {
        this.naukriApplicationId = naukriApplicationId;
    }

    public long getUserid() {
        return userid;
    }

    public void setUserid(long userid) {
        this.userid = userid;
    }

    public String getScheduleFrequency() {
        return ScheduleFrequency;
    }

    public void setScheduleFrequency(String scheduleFrequency) {
        ScheduleFrequency = scheduleFrequency;
    }

    public String getStartTime() {
        return StartTime;
    }

    public void setStartTime(String startTime) {
        StartTime = startTime;
    }

    public String getEndTime() {
        return EndTime;
    }

    public void setEndTime(String endTime) {
        EndTime = endTime;
    }

    public String getRunON() {
        return RunON;
    }

    public void setRunON(String runON) {
        RunON = runON;
    }

    public String getCustomCronExp() {
        return CustomCronExp;
    }

    public void setCustomCronExp(String customCronExp) {
        CustomCronExp = customCronExp;
    }

    public String getTimeZone() {
        return TimeZone;
    }

    public void setTimeZone(String timeZone) {
        TimeZone = timeZone;
    }

}
