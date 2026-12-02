package com.jobhubai.dto.Response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RecruiterDashboardResponse {
    private long activeJobs;
    private long totalApplications;
    private long underReview;
    private long shortlisted;
    private long interviews;
    private long hires;
    private long rejected;
}
