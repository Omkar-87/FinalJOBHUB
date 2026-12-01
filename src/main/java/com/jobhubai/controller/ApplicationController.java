package com.jobhubai.controller;

import com.jobhubai.Service.ApplicationService;
import com.jobhubai.dto.Request.ApplicationRequest;
import com.jobhubai.dto.Request.ApplicationStatusRequest;
import com.jobhubai.dto.Response.ApplicationResponse;
import com.jobhubai.dto.Response.ApplicationStatsResponse;
import com.jobhubai.dto.Response.RecruiterApplicationResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping({"/api/application", "/api/applications"})
@RequiredArgsConstructor
public class ApplicationController {
    private final ApplicationService applicationService;

    @PostMapping({"", "/post"})
    public ApplicationResponse apply(
            @Valid @RequestBody ApplicationRequest request,
            Authentication authentication) {
        return applicationService.applyForJob(request, authentication.getName());
    }

    @GetMapping({"", "/my"})
    public List<?> getApplications(
            @RequestParam(required = false) Long jobId,
            Authentication authentication) {
        if (jobId != null) {
            return applicationService.getApplicantsByJob(jobId, authentication.getName());
        }
        return applicationService.getData(authentication.getName());
    }

    @GetMapping("/stats")
    public ApplicationStatsResponse getCandidateStats(Authentication authentication) {
        return applicationService.getCandidateStats(authentication.getName());
    }

    @GetMapping("/{id}")
    public ApplicationResponse getApplicationById(
            @PathVariable Long id, Authentication authentication) {
        return applicationService.findOne(id, authentication.getName());
    }

    @GetMapping("/recruiter")
    public ResponseEntity<List<RecruiterApplicationResponse>> getRecruiterApplications(
            Authentication authentication) {
        return ResponseEntity.ok(applicationService.getRecruiterApplications(authentication.getName()));
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<RecruiterApplicationResponse>> getApplicantsByJob(
            @PathVariable Long jobId, Authentication authentication) {
        return ResponseEntity.ok(applicationService.getApplicantsByJob(jobId, authentication.getName()));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApplicationResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationStatusRequest request,
            Authentication authentication) {
        return ResponseEntity.ok(applicationService.updateStatus(id, request, authentication.getName()));
    }
}
