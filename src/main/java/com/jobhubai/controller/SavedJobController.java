package com.jobhubai.controller;

import com.jobhubai.Service.SavedJobService;
import com.jobhubai.dto.Request.SavedJobRequest;
import com.jobhubai.dto.Response.SavedJobResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping({"/api/candidates/saved-jobs", "/api/saved-jobs"})
@RequiredArgsConstructor
public class SavedJobController {
    private final SavedJobService savedJobService;

    @GetMapping
    public List<SavedJobResponse> getSavedJobs(Authentication authentication) {
        return savedJobService.getSavedJobs(authentication.getName());
    }

    @PostMapping
    public ResponseEntity<SavedJobResponse> saveJob(
            @Valid @RequestBody SavedJobRequest request,
            Authentication authentication) {
        return ResponseEntity.ok(savedJobService.saveJob(authentication.getName(), request.getJobId()));
    }

    @DeleteMapping("/{jobId}")
    public ResponseEntity<Void> unsaveJob(
            @PathVariable Long jobId,
            Authentication authentication) {
        savedJobService.unsaveJob(authentication.getName(), jobId);
        return ResponseEntity.noContent().build();
    }
}
