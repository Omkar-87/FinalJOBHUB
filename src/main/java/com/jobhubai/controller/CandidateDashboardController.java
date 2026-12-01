package com.jobhubai.controller;

import com.jobhubai.Service.CandidateDashboardService;
import com.jobhubai.dto.Response.CandidateDashboardResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping({"/api/candidate/dashboard", "/api/candidates/dashboard"})
@RequiredArgsConstructor
public class CandidateDashboardController {
    private final CandidateDashboardService dashboardService;

    @GetMapping
    public CandidateDashboardResponse getDashboard(Authentication authentication) {
        return dashboardService.getDashboard(authentication.getName());
    }
}
