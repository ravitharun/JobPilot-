use jobautomation;


show tables;


-- users
select * from users;

-- user Profile
select * from user_profile;



-- job_search_preferences
select * from job_search_preferences;


update job_search_preferences 
set preferred_job_role='java devdeloper'  
where user_application_id=53;
update job_search_preferences 
set preferred_location='Banglore,Hyderbad'  
where user_application_id=53;

--  'naukiri login'
select * from  jobautomation.`naukiri login`;

-- 'application_settings'
select * from  jobautomation.`application_settings`;



-- select * from professional_details;
select * from professional_details;
select * from professional_details
where userid=53;




-- fetch the user profileinformation


select * from users u
inner join professional_details pd
on u.user_application_id=pd.userid
inner join job_search_preferences job_search_preferences
on u.user_application_id=job_search_preferences.user_application_id
where userid=53;



