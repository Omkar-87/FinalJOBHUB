package com.jobhubai.Service;

import com.jobhubai.Repository.CompanyRepo;
import com.jobhubai.Repository.JobRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Request.JobDetails;
import com.jobhubai.dto.Response.JobResponse;
import com.jobhubai.dto.Response.PageResult;
import com.jobhubai.entity.Company;
import com.jobhubai.entity.Job;
import com.jobhubai.entity.User;
import com.jobhubai.enums.JobStatus;
import com.jobhubai.enums.JobType;
import com.jobhubai.enums.Role;
import com.jobhubai.enums.workMode;
import com.jobhubai.exception.NotFound;
import com.jobhubai.mapper.toJobResponseMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class JobService {
    private final UserRepo userRepo;
    private final CompanyRepo companyRepo;
    private final toJobResponseMapper mapper;
    private final JobRepo jobRepo;
    private final JOBspecification specifications;

    @Transactional
    public JobResponse createJobs(JobDetails details, String username) {
        User recruiter = requireRecruiter(username);
        Company company = companyRepo.findByUser(recruiter);
        if (company == null) {
            throw new NotFound("Company not found for recruiter");
        }
        Job job = mapper.toEntity(details);
        job.setCompany(company);
        job.setPostedBy(recruiter);
        return mapper.toResponse(jobRepo.save(job));
    }

    @Transactional(readOnly = true)
    public PageResult<JobResponse> findJobs(
            String keyword, String title, String location,
            Long salaryMin, Long salaryMax, List<JobType> jobTypes,
            Integer experienceRequired, workMode mode, List<String> skills,
            String company, Integer postedWithinHours, int page, int pageSize,
            String sortBy, String direction) {

        if (salaryMin != null && salaryMax != null && salaryMin > salaryMax) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "salaryMin must be less than or equal to salaryMax");
        }
        int safePage = Math.max(1, page);
        int safeSize = Math.min(100, Math.max(1, pageSize));
        Specification<Job> spec = (root, query, cb) -> cb.equal(root.get("status"), JobStatus.OPEN);

        if (hasText(keyword)) spec = spec.and(specifications.keyword(keyword));
        if (hasText(title)) spec = spec.and(specifications.title(title));
        if (hasText(location)) spec = spec.and(specifications.location(location));
        if (salaryMin != null) spec = spec.and(specifications.salaryAtLeast(salaryMin));
        if (salaryMax != null) spec = spec.and(specifications.salaryAtMost(salaryMax));
        if (jobTypes != null && !jobTypes.isEmpty()) spec = spec.and(specifications.jobTypes(jobTypes));
        if (experienceRequired != null) spec = spec.and(specifications.experience(experienceRequired));
        if (mode != null) spec = spec.and(specifications.workMode(mode));
        if (hasText(company)) spec = spec.and(specifications.company(company));
        if (postedWithinHours != null && postedWithinHours > 0) {
            spec = spec.and(specifications.postedWithinHours(postedWithinHours));
        }
        if (skills != null) {
            for (String skill : skills) {
                if (hasText(skill)) spec = spec.and(specifications.skill(skill));
            }
        }

        String requestedSort = sortBy == null || sortBy.isBlank() ? "createdAt" : sortBy;
        String property = Set.of("createdAt", "title", "salaryMin", "salaryMax", "experienceRequired")
                .contains(requestedSort) ? requestedSort : "createdAt";
        Sort.Direction sortDirection = "asc".equalsIgnoreCase(direction)
                ? Sort.Direction.ASC : Sort.Direction.DESC;
        PageRequest pageable = PageRequest.of(safePage - 1, safeSize, Sort.by(sortDirection, property));
        Page<Job> results = jobRepo.findAll(spec, pageable);
        return PageResult.<JobResponse>builder()
                .items(results.getContent().stream().map(mapper::toResponse).toList())
                .page(safePage)
                .pageSize(safeSize)
                .totalItems(results.getTotalElements())
                .totalPages(results.getTotalPages())
                .build();
    }

    @Transactional(readOnly = true)
    public List<JobResponse> findRecruiterJobs(String username) {
        User recruiter = requireRecruiter(username);
        return jobRepo.findByPostedByIdOrderByCreatedAtDesc(recruiter.getId())
                .stream().map(mapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public JobResponse findIndividualJob(Long id) {
        Job job = jobRepo.findById(id)
                .orElseThrow(() -> new NotFound("Job not found"));
        return mapper.toResponse(job);
    }

    @Transactional
    public JobResponse updateJob(String username, JobDetails details, Long id) {
        User recruiter = requireRecruiter(username);
        Job job = jobRepo.findById(id).orElseThrow(() -> new NotFound("Job not found"));
        requireOwnership(job, recruiter);
        mapper.updateEntity(job, details);
        return mapper.toResponse(jobRepo.save(job));
    }

    @Transactional
    public void deleteJob(String username, Long id) {
        User recruiter = requireRecruiter(username);
        Job job = jobRepo.findById(id).orElseThrow(() -> new NotFound("Job not found"));
        requireOwnership(job, recruiter);
        // Close rather than hard-delete so existing applications retain their job reference.
        job.setStatus(JobStatus.CLOSED);
        jobRepo.save(job);
    }

    private User requireRecruiter(String username) {
        User user = userRepo.findByUsername(username);
        if (user == null) throw new NotFound("User not found");
        if (user.getRole() != Role.EMPLOYER) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Recruiter access required");
        }
        return user;
    }

    private void requireOwnership(Job job, User recruiter) {
        boolean owns = job.getPostedBy() != null
                ? job.getPostedBy().getId().equals(recruiter.getId())
                : recruiter.getUsername().equals(job.getCreatedBy());
        if (!owns) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You do not own this job");
        if (job.getPostedBy() == null) job.setPostedBy(recruiter);
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }
}
