package com.jobhubai.dto.Response;

import com.jobhubai.enums.JobType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class SavedJobResponse {
    private Long id;
    private Long jobId;
    private String title;
    private String companyName;
    private String location;
    private Long salaryMin;
    private Long salaryMax;
    private JobType jobType;
    private LocalDateTime savedAt;
}
