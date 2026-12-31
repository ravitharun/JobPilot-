package com.example.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Model.RecentExecutionHistory;

public interface RecentExecutionHistorylogsRepo extends JpaRepository<RecentExecutionHistory, Long> {

}
