package com.jobhubai.controller;

import com.jobhubai.Service.JobService;
import com.jobhubai.Service.RecruiterDashboardService;
import com.jobhubai.dto.Response.JobResponse;
import com.jobhubai.dto.Response.RecruiterDashboardResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recruiter")
@RequiredArgsConstructor
public class RecruiterDashboardController {
    private final RecruiterDashboardService dashboardService;
    private final JobService jobService;

    @GetMapping("/stats")
    public RecruiterDashboardResponse getStats(Authentication authentication) {
        return dashboardService.getDashboard(authentication.getName());
    }

    @GetMapping("/jobs")
    public List<JobResponse> getJobs(Authentication authentication) {
        return jobService.findRecruiterJobs(authentication.getName());
    }
}
