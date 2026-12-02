package com.jobhubai.controller;

import com.jobhubai.Service.CandidateProfileService;
import com.jobhubai.dto.Request.CandidateProfileRequest;
import com.jobhubai.dto.Response.CandidateProfileResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {
    private final CandidateProfileService profileService;

    @GetMapping
    public CandidateProfileResponse getProfile(Authentication authentication) {
        return profileService.getProfile(authentication.getName());
    }

    @PutMapping
    public CandidateProfileResponse saveProfile(
            @Valid @RequestBody CandidateProfileRequest request,
            Authentication authentication) {
        return profileService.saveProfile(authentication.getName(), request);
    }
}
