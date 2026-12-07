package com.example.Repository;

import java.util.List;

// import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.Model.UserProfileModel;

public interface UserProfileRepo extends JpaRepository<UserProfileModel, Long> {
    UserProfileModel findByUserid(long userid);

    @Query(value = """
            SELECT *
            FROM users u
            INNER JOIN professional_details pd
            ON u.user_application_id = pd.userid
            INNER JOIN job_search_preferences job_search_preferences
            ON u.user_application_id = job_search_preferences.user_application_id
            WHERE u.user_application_id = :userid
            """, nativeQuery = true)
    List<Object[]> findUserWithProfessionalDetails(@Param("userid") Long userid);

}
