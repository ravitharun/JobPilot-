package com.example.Dto;

/**
 * AutomationCronDto
 */
public class AutomationCronDto {
    private String customCronExp;
    private long naukriApplicationId;
    private long userid;

    public String getCustomCronExp() {
        return customCronExp;
    }

    public void setCustomCronExp(String customCronExp) {
        this.customCronExp = customCronExp;
    }

    public long getNaukriApplicationId() {
        return naukriApplicationId;
    }

    public void setNaukriApplicationId(long naukriApplicationId) {
        this.naukriApplicationId = naukriApplicationId;
    }

    public long getUserid() {
        return userid;
    }

    public void setUserid(long userid) {
        this.userid = userid;
    }

}