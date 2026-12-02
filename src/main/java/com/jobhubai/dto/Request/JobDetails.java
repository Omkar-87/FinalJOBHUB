package com.jobhubai.dto.Request;

import com.jobhubai.enums.JobStatus;
import com.jobhubai.enums.JobType;
import com.jobhubai.enums.workMode;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.AssertTrue;
import lombok.Data;

import java.util.List;

@Data
public class JobDetails {
    @NotBlank
    private String title;
    @NotBlank
    private String description;
    @Min(0)
    private Long salaryMin;
    @Min(0)
    private Long salaryMax;
    private String location;
    @NotNull
    private JobType jobType;
    private JobStatus status = JobStatus.OPEN;
    private workMode workMode;
    @Min(0)
    private Integer experienceRequired;
    private List<String> skills;
    private List<String> requiredSkills;
    private List<String> preferredSkills;
    private List<String> qualifications;

    @AssertTrue(message = "salaryMin must be less than or equal to salaryMax")
    public boolean isSalaryRangeValid() {
        return salaryMin == null || salaryMax == null || salaryMin <= salaryMax;
    }
}
