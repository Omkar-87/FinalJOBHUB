package com.jobhubai.Service;

import com.jobhubai.Repository.ApplicationRepo;
import com.jobhubai.Repository.SavedJobRepository;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Response.*;
import com.jobhubai.entity.Application;
import com.jobhubai.entity.Job;
import com.jobhubai.entity.SavedJob;
import com.jobhubai.entity.User;
import com.jobhubai.enums.ApplicationStatus;
import com.jobhubai.enums.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CandidateDashboardService {
    private final UserRepo userRepo;
    private final ApplicationRepo applicationRepo;
    private final SavedJobRepository savedJobRepository;

    @Transactional(readOnly = true)
    public CandidateDashboardResponse getDashboard(String username) {
        User candidate = userRepo.findByUsername(username);
        if (candidate == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        if (candidate.getRole() != Role.EMPLOYEE) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Candidate access required");
        }
        Long id = candidate.getId();
        long selected = applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.SELECTED);
        ApplicationStatsResponse stats = ApplicationStatsResponse.builder()
                .totalApplications(applicationRepo.countByUserId(id))
                .applied(applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.APPLIED))
                .underReview(applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.UNDER_REVIEW))
                .shortlisted(applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.SHORTLISTED))
                .interviews(applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.INTERVIEW))
                .selected(selected)
                .hired(selected)
                .rejected(applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.REJECTED))
                .withdrawn(applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.WITHDRAWN))
                .build();

        List<ApplicationResponse> recent = applicationRepo.findTop5ByUserIdOrderByAppliedAtDesc(id)
                .stream().map(this::toApplicationResponse).toList();
        List<SavedJobResponse> saved = savedJobRepository.findByUserIdOrderByCreatedAtDesc(id)
                .stream().map(this::toSavedJobResponse).toList();

        return CandidateDashboardResponse.builder()
                .stats(stats)
                .recentApplications(recent)
                .savedJobs(saved)
                .build();
    }

    private ApplicationResponse toApplicationResponse(Application application) {
        Job job = application.getJob();
        return ApplicationResponse.builder()
                .id(application.getId())
                .jobId(job.getId())
                .jobTitle(job.getTitle())
                .companyName(job.getCompany() == null ? null : job.getCompany().getName())
                .status(application.getStatus())
                .appliedAt(application.getAppliedAt())
                .updatedAt(application.getUpdatedAt())
                .build();
    }

    private SavedJobResponse toSavedJobResponse(SavedJob saved) {
        Job job = saved.getJob();
        return SavedJobResponse.builder()
                .id(saved.getId())
                .jobId(job.getId())
                .title(job.getTitle())
                .companyName(job.getCompany() == null ? null : job.getCompany().getName())
                .location(job.getLocation())
                .salaryMin(job.getSalaryMin())
                .salaryMax(job.getSalaryMax())
                .jobType(job.getJobType())
                .savedAt(saved.getCreatedAt())
                .build();
    }
}
