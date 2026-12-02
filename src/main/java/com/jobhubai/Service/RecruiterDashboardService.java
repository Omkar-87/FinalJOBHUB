package com.jobhubai.Service;

import com.jobhubai.Repository.ApplicationRepo;
import com.jobhubai.Repository.JobRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Response.RecruiterDashboardResponse;
import com.jobhubai.entity.User;
import com.jobhubai.enums.ApplicationStatus;
import com.jobhubai.enums.JobStatus;
import com.jobhubai.enums.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class RecruiterDashboardService {
    private final UserRepo userRepo;
    private final JobRepo jobRepo;
    private final ApplicationRepo applicationRepo;

    @Transactional(readOnly = true)
    public RecruiterDashboardResponse getDashboard(String username) {
        User recruiter = userRepo.findByUsername(username);
        if (recruiter == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        if (recruiter.getRole() != Role.EMPLOYER) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Recruiter access required");
        }
        Long id = recruiter.getId();
        return RecruiterDashboardResponse.builder()
                .activeJobs(jobRepo.countByPostedByIdAndStatus(id, JobStatus.OPEN))
                .totalApplications(applicationRepo.countByJobPostedById(id))
                .underReview(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.UNDER_REVIEW))
                .shortlisted(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.SHORTLISTED))
                .interviews(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.INTERVIEW))
                .hires(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.SELECTED))
                .rejected(applicationRepo.countByJobPostedByIdAndStatus(id, ApplicationStatus.REJECTED))
                .build();
    }
}
