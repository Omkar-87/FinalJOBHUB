package com.jobhubai.dto.Response;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class CandidateDashboardResponse {
    private ApplicationStatsResponse stats;
    private List<ApplicationResponse> recentApplications;
    private List<SavedJobResponse> savedJobs;
}
