package com.example.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Dto.CronJobDto;
import com.example.Model.NaukiriProfileCron;

public interface NaukiriProfileCronRepo extends JpaRepository<NaukiriProfileCron, Long> {

    CronJobDto save(CronJobDto cronjobDto);

    List<NaukiriProfileCron> findByuserid(long userid);

    NaukiriProfileCron findBycronJobId(long cronJobId);

    List<NaukiriProfileCron> findByIsStartCronTrue();

}
