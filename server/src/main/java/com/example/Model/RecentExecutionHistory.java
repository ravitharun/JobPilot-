package com.example.Model;

import java.util.Date;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class RecentExecutionHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long recentExecutionHistoryid;
    private long userid;
    private long cron_job_id;
    private String job_name;
    private String status;
    private String message;
    private Date started_at;
    private Date completed_at;

    private Date Timestamp;

    public Date getTimestamp() {
        return Timestamp;
    }

    public void setTimestamp(Date timestamp) {
        this.Timestamp = timestamp;
    }

    public long getRecentExecutionHistoryid() {
        return recentExecutionHistoryid;
    }

    public void setRecentExecutionHistoryid(long recentExecutionHistoryid) {
        recentExecutionHistoryid = recentExecutionHistoryid;
    }

    public long getUserid() {
        return userid;
    }

    public void setUserid(long userid) {
        this.userid = userid;
    }

    public long getCron_job_id() {
        return cron_job_id;
    }

    public void setCron_job_id(long cron_job_id) {
        this.cron_job_id = cron_job_id;
    }

    public String getJob_name() {
        return job_name;
    }

    public void setJob_name(String job_name) {
        this.job_name = job_name;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Date getStarted_at() {
        return started_at;
    }

    public void setStarted_at(Date started_at) {
        this.started_at = started_at;
    }

    public Date getCompleted_at() {
        return completed_at;
    }

    public void setCompleted_at(Date completed_at) {
        this.completed_at = completed_at;
    }

}
