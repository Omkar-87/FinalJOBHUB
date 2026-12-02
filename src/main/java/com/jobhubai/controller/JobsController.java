package com.jobhubai.controller;

import com.jobhubai.Service.JobService;
import com.jobhubai.dto.Request.JobDetails;
import com.jobhubai.dto.Response.JobResponse;
import com.jobhubai.dto.Response.PageResult;
import com.jobhubai.enums.JobType;
import com.jobhubai.enums.workMode;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobsController {
    private final JobService jobService;

    public JobsController(JobService jobService) {
        this.jobService = jobService;
    }

    @PostMapping({"", "/CreatingJob"})
    public JobResponse createJob(@Valid @RequestBody JobDetails details, Authentication authentication) {
        return jobService.createJobs(details, authentication.getName());
    }

    @GetMapping
    public ResponseEntity<?> getJobs(
            @RequestParam(required = false) String recruiter,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String keyWord,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Long salaryMin,
            @RequestParam(required = false) Long salaryMax,
            @RequestParam(required = false) List<String> jobType,
            @RequestParam(required = false) Integer experienceRequired,
            @RequestParam(required = false) Integer experience,
            @RequestParam(required = false, name = "workMode") String workModeFilter,
            @RequestParam(required = false) List<String> skills,
            @RequestParam(required = false) String skill,
            @RequestParam(required = false) String company,
            @RequestParam(required = false) String datePosted,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(required = false) Integer pageSize,
            @RequestParam(required = false) Integer size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction,
            Authentication authentication) {

        if ("me".equalsIgnoreCase(recruiter)) {
            return ResponseEntity.ok(jobService.findRecruiterJobs(authentication.getName()));
        }

        List<JobType> types = new ArrayList<>();
        if (jobType != null) {
            for (String type : jobType) {
                if (type == null || type.isBlank()) continue;
                String normalized = type.trim().toUpperCase().replace(' ', '_').replace('-', '_');
                try {
                    types.add(JobType.valueOf(normalized));
                } catch (IllegalArgumentException ex) {
                    throw new org.springframework.web.server.ResponseStatusException(
                            org.springframework.http.HttpStatus.BAD_REQUEST, "Invalid jobType: " + type);
                }
            }
        }
        workMode mode = null;
        if (workModeFilter != null && !workModeFilter.isBlank()) {
            String normalized = workModeFilter.trim().toUpperCase().replace("ON-SITE", "ONSITE")
                    .replace("ON_SITE", "ONSITE");
            try {
                mode = workMode.valueOf(normalized);
            } catch (IllegalArgumentException ex) {
                throw new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.BAD_REQUEST, "Invalid workMode: " + workModeFilter);
            }
        }
        List<String> selectedSkills = new ArrayList<>();
        if (skills != null) selectedSkills.addAll(skills);
        if (skill != null && !skill.isBlank()) selectedSkills.add(skill);
        Integer experienceFilter = experienceRequired != null ? experienceRequired : experience;
        String search = keyword != null ? keyword : keyWord;
        Integer hours = parseDatePosted(datePosted);
        int requestedSize = pageSize != null ? pageSize : (size != null ? size : 10);

        PageResult<JobResponse> result = jobService.findJobs(
                search, title, location, salaryMin, salaryMax, types,
                experienceFilter, mode, selectedSkills, company, hours,
                page, requestedSize, sortBy, direction);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/mine")
    public List<JobResponse> getMyJobs(Authentication authentication) {
        return jobService.findRecruiterJobs(authentication.getName());
    }

    @GetMapping("/{id}")
    public JobResponse getIndividualJob(@PathVariable Long id) {
        return jobService.findIndividualJob(id);
    }

    @PutMapping("/{id}")
    public JobResponse updateJob(
            Authentication authentication,
            @Valid @RequestBody JobDetails details,
            @PathVariable Long id) {
        return jobService.updateJob(authentication.getName(), details, id);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJob(Authentication authentication, @PathVariable Long id) {
        jobService.deleteJob(authentication.getName(), id);
        return ResponseEntity.noContent().build();
    }

    private Integer parseDatePosted(String value) {
        if (value == null || value.isBlank() || "ANY".equalsIgnoreCase(value)) return null;
        String normalized = value.trim().toUpperCase();
        try {
            if (normalized.endsWith("H")) {
                return Integer.parseInt(normalized.substring(0, normalized.length() - 1));
            }
            if (normalized.endsWith("D")) {
                return Math.multiplyExact(Integer.parseInt(normalized.substring(0, normalized.length() - 1)), 24);
            }
            return Integer.parseInt(normalized);
        } catch (NumberFormatException | ArithmeticException exception) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.BAD_REQUEST, "Invalid datePosted value");
        }
    }
}
