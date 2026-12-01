package com.jobhubai.Service;

import com.jobhubai.Repository.JobRepo;
import com.jobhubai.Repository.SavedJobRepository;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Response.SavedJobResponse;
import com.jobhubai.entity.Job;
import com.jobhubai.entity.SavedJob;
import com.jobhubai.entity.User;
import com.jobhubai.enums.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SavedJobService {
    private final SavedJobRepository savedJobRepository;
    private final UserRepo userRepository;
    private final JobRepo jobRepository;

    @Transactional(readOnly = true)
    public List<SavedJobResponse> getSavedJobs(String username) {
        User candidate = requireCandidate(username);
        return savedJobRepository.findByUserIdOrderByCreatedAtDesc(candidate.getId())
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public SavedJobResponse saveJob(String username, Long jobId) {
        User candidate = requireCandidate(username);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
        SavedJob saved = savedJobRepository.findByUserIdAndJobId(candidate.getId(), jobId)
                .orElseGet(() -> {
                    SavedJob created = new SavedJob();
                    created.setUser(candidate);
                    created.setJob(job);
                    return savedJobRepository.save(created);
                });
        return toResponse(saved);
    }

    @Transactional
    public void unsaveJob(String username, Long jobId) {
        User candidate = requireCandidate(username);
        savedJobRepository.deleteByUserIdAndJobId(candidate.getId(), jobId);
    }

    private User requireCandidate(String username) {
        User user = userRepository.findByUsername(username);
        if (user == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        if (user.getRole() != Role.EMPLOYEE) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Candidate access required");
        }
        return user;
    }

    private SavedJobResponse toResponse(SavedJob saved) {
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
