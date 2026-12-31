package com.example.demo.Controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.Model.RecentExecutionHistory;
import com.example.Repository.RecentExecutionHistoryRepo;

@RestController
@RequestMapping("/api/RecentExecutionhistorylogs")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://job-pilot-kohl.vercel.app"
})

public class RecentExecutionHistoryController {

    @Autowired

    RecentExecutionHistoryRepo recentExecutionHistoryRepo;

    @GetMapping("/logs")
// 
    public ResponseEntity<Map<String, Object>> GetlatestLogs(@RequestParam("userid") long userid) {
        Map<String, Object> m = new HashMap<>();

        try {
            List<RecentExecutionHistory> logs = recentExecutionHistoryRepo.findByUserid(userid);
            if (logs.isEmpty()) {
                m.put("message", "No logs Found");
                ResponseEntity.status(HttpStatus.NOT_FOUND).body(m);
                // ResponseEntity.status(HttpStatus.NOT_FOUND).body(m);

            }
            m.put("message", logs);
            return ResponseEntity.status(HttpStatus.OK).body(m);
        } catch (Exception e) {
            // TODO: handle exception
            m.put("message", "Server error");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(m);
        }

    }
}
