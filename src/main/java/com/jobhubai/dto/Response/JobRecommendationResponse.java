package com.jobhubai.dto.Response;

public record JobRecommendationResponse(
        JobResponse job,
        int matchScore,
        String reason
) {
}
