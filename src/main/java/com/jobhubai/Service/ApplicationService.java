package com.jobhubai.Service;

import com.jobhubai.Repository.ApplicationRepo;
import com.jobhubai.Repository.JobRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Request.ApplicationRequest;
import com.jobhubai.dto.Request.ApplicationStatusRequest;
import com.jobhubai.dto.Response.ApplicationResponse;
import com.jobhubai.dto.Response.ApplicationStatsResponse;
import com.jobhubai.dto.Response.RecruiterApplicationResponse;
import com.jobhubai.entity.Application;
import com.jobhubai.entity.Job;
import com.jobhubai.entity.User;
import com.jobhubai.enums.ApplicationStatus;
import com.jobhubai.enums.JobStatus;
import com.jobhubai.enums.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationService {
    private final UserRepo userRepo;
    private final JobRepo jobRepo;
    private final ApplicationRepo applicationRepo;

    @Transactional
    public ApplicationResponse applyForJob(ApplicationRequest request, String username) {
        User candidate = requireUser(username);
        requireRole(candidate, Role.EMPLOYEE, "Candidate access required");
        Job job = jobRepo.findById(request.getJobId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
        if (job.getStatus() != JobStatus.OPEN) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Job is not accepting applications");
        }
        if (applicationRepo.existsByUserIdAndJobId(candidate.getId(), job.getId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You have already applied for this job");
        }
        Application application = Application.builder()
                .user(candidate)
                .job(job)
                .status(ApplicationStatus.APPLIED)
                .build();
        return toApplicationResponse(applicationRepo.save(application));
    }

    @Transactional(readOnly = true)
    public List<ApplicationResponse> getData(String username) {
        User candidate = requireUser(username);
        requireRole(candidate, Role.EMPLOYEE, "Candidate access required");
        return applicationRepo.findByUserId(candidate.getId()).stream()
                .map(this::toApplicationResponse).toList();
    }

    @Transactional(readOnly = true)
    public ApplicationResponse findOne(Long id, String username) {
        User currentUser = requireUser(username);
        Application application = applicationRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
        boolean isCandidate = application.getUser().getId().equals(currentUser.getId());
        boolean isRecruiter = application.getJob().getPostedBy() != null
                && application.getJob().getPostedBy().getId().equals(currentUser.getId());
        if (!isCandidate && !isRecruiter) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You are not allowed to view this application");
        }
        return toApplicationResponse(application);
    }

    @Transactional(readOnly = true)
    public List<RecruiterApplicationResponse> getRecruiterApplications(String username) {
        User recruiter = requireUser(username);
        requireRole(recruiter, Role.EMPLOYER, "Recruiter access required");
        return applicationRepo.findByJobPostedById(recruiter.getId()).stream()
                .map(this::toRecruiterResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<RecruiterApplicationResponse> getApplicantsByJob(Long jobId, String username) {
        User recruiter = requireUser(username);
        requireRole(recruiter, Role.EMPLOYER, "Recruiter access required");
        Job job = jobRepo.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
        if (job.getPostedBy() == null || !job.getPostedBy().getId().equals(recruiter.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You do not own this job");
        }
        return applicationRepo.findByJobIdAndJobPostedById(jobId, recruiter.getId()).stream()
                .map(this::toRecruiterResponse).toList();
    }

    @Transactional
    public ApplicationResponse updateStatus(Long id, ApplicationStatusRequest request, String username) {
        User recruiter = requireUser(username);
        requireRole(recruiter, Role.EMPLOYER, "Recruiter access required");
        Application application = applicationRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
        if (application.getJob().getPostedBy() == null
                || !application.getJob().getPostedBy().getId().equals(recruiter.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot update this application");
        }
        if (request.getStatus() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Application status cannot be empty");
        }
        if (!isAllowedTransition(application.getStatus(), request.getStatus())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid application status transition");
        }
        application.setStatus(request.getStatus());
        return toApplicationResponse(applicationRepo.save(application));
    }

    @Transactional(readOnly = true)
    public ApplicationStatsResponse getStats(String username) {
        User recruiter = requireUser(username);
        requireRole(recruiter, Role.EMPLOYER, "Recruiter access required");
        Long id = recruiter.getId();
        long selected = applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.SELECTED);
        return ApplicationStatsResponse.builder()
                .totalApplications(applicationRepo.countByJobPostedById(id))
                .underReview(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.UNDER_REVIEW))
                .shortlisted(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.SHORTLISTED))
                .interviews(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.INTERVIEW))
                .selected(selected)
                .hired(selected)
                .rejected(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.REJECTED))
                .build();
    }

    @Transactional(readOnly = true)
    public ApplicationStatsResponse getCandidateStats(String username) {
        User candidate = requireUser(username);
        requireRole(candidate, Role.EMPLOYEE, "Candidate access required");
        Long id = candidate.getId();
        long selected = applicationRepo.countByUserIdAndStatus(id, ApplicationStatus.SELECTED);
        return ApplicationStatsResponse.builder()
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
    }

    private boolean isAllowedTransition(ApplicationStatus current, ApplicationStatus next) {
        return switch (current) {
            case APPLIED -> next == ApplicationStatus.UNDER_REVIEW
                    || next == ApplicationStatus.SHORTLISTED || next == ApplicationStatus.REJECTED;
            case UNDER_REVIEW -> next == ApplicationStatus.SHORTLISTED
                    || next == ApplicationStatus.INTERVIEW || next == ApplicationStatus.REJECTED;
            case SHORTLISTED -> next == ApplicationStatus.INTERVIEW
                    || next == ApplicationStatus.SELECTED || next == ApplicationStatus.REJECTED;
            case INTERVIEW -> next == ApplicationStatus.SELECTED || next == ApplicationStatus.REJECTED;
            case SELECTED, REJECTED, WITHDRAWN -> false;
        };
    }

    private User requireUser(String username) {
        User user = userRepo.findByUsername(username);
        if (user == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        return user;
    }

    private void requireRole(User user, Role role, String message) {
        if (user.getRole() != role) throw new ResponseStatusException(HttpStatus.FORBIDDEN, message);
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

    private RecruiterApplicationResponse toRecruiterResponse(Application application) {
        User candidate = application.getUser();
        Job job = application.getJob();
        return RecruiterApplicationResponse.builder()
                .applicationId(application.getId())
                .candidateId(candidate.getId())
                .candidateName(candidate.getUsername())
                .candidateEmail(candidate.getEmail())
                .jobId(job.getId())
                .jobTitle(job.getTitle())
                .status(application.getStatus())
                .appliedAt(application.getAppliedAt())
                .build();
    }
}
