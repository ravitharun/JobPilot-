package com.example.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Dto.CronJobDto;
import com.example.Model.NaukiriLoginModel;

public interface NaukiriRepo extends JpaRepository<NaukiriLoginModel, Long> {

    NaukiriLoginModel findByApplicationuserid(long userid);

  
}
