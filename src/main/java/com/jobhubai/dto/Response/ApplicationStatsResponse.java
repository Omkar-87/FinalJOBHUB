package com.jobhubai.dto.Response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ApplicationStatsResponse {
    private Long totalApplications;
    private Long applied;
    private Long underReview;
    private Long shortlisted;
    private Long rejected;
    private Long hired;
    private Long withdrawn;
    private long interviews;
    private long selected;
}
