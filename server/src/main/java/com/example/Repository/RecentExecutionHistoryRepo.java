package com.example.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.Model.RecentExecutionHistory;

public interface RecentExecutionHistoryRepo extends JpaRepository<RecentExecutionHistory, Long> {

    @Query(value = "SELECT * FROM recent_execution_history where userid=:userid ORDER BY timestamp DESC limit 10", nativeQuery = true)
    List<RecentExecutionHistory> findByUserid(@Param("userid") Long userid);

}
