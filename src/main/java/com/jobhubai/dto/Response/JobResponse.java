package com.jobhubai.dto.Response;

import com.jobhubai.enums.JobStatus;
import com.jobhubai.enums.JobType;
import com.jobhubai.enums.workMode;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class JobResponse {
    private Long id;
    private String title;
    private String description;
    private Long salaryMin;
    private Long salaryMax;
    private String location;
    private JobType jobType;
    private JobStatus status;
    private workMode workMode;
    private Integer experienceRequired;
    private CompanyResponse company;
    private Long companyId;
    private String companyName;
    private String companyLocation;
    private String companyWebsite;
    private List<String> skills;
    private List<String> requiredSkills;
    private List<String> preferredSkills;
    private List<String> qualifications;
    private LocalDateTime postedAt;
}
