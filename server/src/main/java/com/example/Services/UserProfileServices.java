package com.example.Services;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.Dto.ProfileDto;
import com.example.Dto.ResponseProfileDto;
import com.example.Model.ProfessionalDetails;
import com.example.Model.UserProfileModel;
import com.example.Repository.ProfessionalDetailsRepo;
import com.example.Repository.UserProfileRepo;
import com.example.Response.ApiErrorResponse;
import com.example.Response.UserProfileResponse;

import jakarta.transaction.Transactional;

@Service

public class UserProfileServices {
    @Autowired

    UserProfileRepo userProfileRepo;

    @Autowired
    ProfessionalDetailsRepo ProfessionalDetails;

    // get the user profile information based on the userid

    public ResponseEntity<Map<String, Object>> UserProfile(Long userid) {
        Map<String, Object> m = new HashMap<>();
        ResponseProfileDto Response_profile = new ResponseProfileDto();
        String u = userid.toString();
        if (u.isEmpty()) {
            m.put("status", HttpStatus.NOT_ACCEPTABLE);
            m.put("message", "UserId is Missing.");
            m.put("status", false);

            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body(m);
        }

        // p;
        List<Object[]> Profile_user = userProfileRepo.findUserWithProfessionalDetails(userid);
        if (Profile_user.size() == 0) {
            m.put("status", HttpStatus.NOT_FOUND);
            m.put("message", "No Profile is Created.");
            m.put("status", true);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(m);
        }

        for (Object[] row : Profile_user) {
            Response_profile.setId((long) row[0]);
            Response_profile.setCreated_at((LocalDateTime) row[1]);
            Response_profile.setUser_email(row[2].toString());
            Response_profile.setUsername(row[4].toString());
            Response_profile.setProfessional_details_id((long) row[5]);
            Response_profile.setAbout(row[6].toString());
            Response_profile.setExperience(row[7].toString());
            Response_profile.setGithub(row[8].toString());
            Response_profile.setLinkedin(row[9].toString());
            Response_profile.setPortfolio(row[10].toString());
            Response_profile.setRole(row[11].toString());
            Response_profile.setLocation(row[17].toString());
            Response_profile.setName(row[4].toString());
            Response_profile.setPhone(row[4].toString());
            Response_profile.setUser_application_id((Long) row[0]);

        }
        m.put("status", HttpStatus.OK);
        m.put("data", Response_profile);
        m.put("status", true);

        return ResponseEntity.status(HttpStatus.OK).body(m);

        // return null;
    }

    public ResponseEntity<?> getuserProfile(long userid) {
        ApiErrorResponse apier = new ApiErrorResponse();
        UserProfileResponse userProfileResponse = new UserProfileResponse();
        UserProfileModel u = userProfileRepo.findByUserid(userid);

        if (u != null) {
            userProfileResponse.setData(u);
            userProfileResponse.setMessage("profile");
            userProfileResponse.setStatusCode(HttpStatus.ACCEPTED);

            return ResponseEntity.status(HttpStatus.ACCEPTED).body(userProfileResponse);
        } else {
            apier.setErrorMessage("NO user Profile Found");
            apier.setErrorcode(HttpStatus.NOT_FOUND);

            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(apier);
        }

    }

    // update the user Profile
    @Transactional
    public ResponseEntity<Map<String, Object>> UpdateUseeProfile(ProfileDto userid) {

        String s = Long.toString(userid.getId());
        Map<String, Object> m = new HashMap<>();
        if (s.isEmpty()) {
            m.put("Code", HttpStatus.NOT_FOUND);
            m.put("Message", "Userid is missing ");
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(m);
        }

        UserProfileModel uodate_user = userProfileRepo.findByUserid(userid.getId());
        uodate_user.setResumeUrl("Resume");
        uodate_user.setUserLocation(null);
        uodate_user.setUserMobileNumber(null);
        userProfileRepo.save(uodate_user);
        ProfessionalDetails professionalDetails = ProfessionalDetails.findByUserid(userid.getId());
        professionalDetails.setAboutMe(userid.getProfile().getAbout());
        professionalDetails.setExperienceLevel(userid.getProfile().getExperience());
        professionalDetails.setGithuburl(userid.getProfile().getGithub());
        professionalDetails.setLinkedInUrl(userid.getProfile().getLinkedin());
        professionalDetails.setPortfolio(userid.getProfile().getPortfolio());
        professionalDetails.setTagetJobRole(userid.getProfile().getRole());
        ProfessionalDetails.save(professionalDetails);
        m.put("Code", HttpStatus.OK);
        m.put("message", "Profile Updated Sucessfully");
        m.put("Status", "ok");

        return ResponseEntity.status(HttpStatus.OK).body(m);
    }

}
