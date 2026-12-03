package com.jobhubai.Service;

import com.jobhubai.Repository.ApplicationRepo;
import com.jobhubai.Repository.CandidateProfileRepository;
import com.jobhubai.Repository.CompanyRepo;
import com.jobhubai.Repository.JobRepo;
import com.jobhubai.entity.Application;
import com.jobhubai.entity.CandidateProfile;
import com.jobhubai.entity.Company;
import com.jobhubai.entity.Job;
import com.jobhubai.entity.User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RecruiterAiContextService {
    private static final int MAX_JOBS = 30;
    private static final int MAX_APPLICATIONS = 40;
    private static final int MAX_DESCRIPTION_LENGTH = 900;

    private final CompanyRepo companyRepo;
    private final JobRepo jobRepo;
    private final ApplicationRepo applicationRepo;
    private final CandidateProfileRepository candidateProfileRepository;

    public RecruiterAiContextService(
            CompanyRepo companyRepo,
            JobRepo jobRepo,
            ApplicationRepo applicationRepo,
            CandidateProfileRepository candidateProfileRepository
    ) {
        this.companyRepo = companyRepo;
        this.jobRepo = jobRepo;
        this.applicationRepo = applicationRepo;
        this.candidateProfileRepository = candidateProfileRepository;
    }

    @Transactional(readOnly = true)
    public String buildContext(User recruiter) {
        StringBuilder context = new StringBuilder();
        context.append("RECRUITER'S JOBHUB WORKSPACE DATA (read-only):\n");

        Company company = companyRepo.findByUser(recruiter);
        if (company == null) {
            context.append("Company profile: not set up yet.\n");
        } else {
            context.append("Company profile: ")
                    .append(safe(company.getName())).append("; industry: ")
                    .append(safe(company.getIndustry())).append("; location: ")
                    .append(safe(company.getLocation())).append("; website: ")
                    .append(safe(company.getWebsite())).append("; description: ")
                    .append(limit(company.getDescription(), 1200)).append("\n");
        }

        List<Job> jobs = jobRepo.findByPostedByIdOrderByCreatedAtDesc(recruiter.getId());
        context.append("Jobs posted by this recruiter (").append(jobs.size()).append(" total):\n");
        for (Job job : jobs.stream().limit(MAX_JOBS).toList()) {
            context.append("- Job #").append(job.getId()).append(": ")
                    .append(safe(job.getTitle())).append("; status: ")
                    .append(job.getStatus()).append("; location: ")
                    .append(safe(job.getLocation())).append("; type: ")
                    .append(job.getJobType()).append("; work mode: ")
                    .append(job.getWorkMode()).append("; experience required: ")
                    .append(job.getExperienceRequired()).append("; salary: ")
                    .append(job.getSalaryMin()).append("-").append(job.getSalaryMax())
                    .append("; required skills: ").append(join(job.getRequiredSkills()))
                    .append("; preferred skills: ").append(join(job.getPreferredSkills()))
                    .append("; description: ").append(limit(job.getDescription(), MAX_DESCRIPTION_LENGTH))
                    .append("\n");
        }
        if (jobs.size() > MAX_JOBS) {
            context.append("Only the 30 most recent jobs are included.\n");
        }

        List<Application> applications = applicationRepo.findByJobPostedById(recruiter.getId());
        context.append("Applications to this recruiter's jobs (")
                .append(applications.size()).append(" total; first ")
                .append(Math.min(applications.size(), MAX_APPLICATIONS)).append(" shown):\n");
        for (Application application : applications.stream().limit(MAX_APPLICATIONS).toList()) {
            Job job = application.getJob();
            context.append("- Application #").append(application.getId())
                    .append("; job: ").append(job == null ? "unknown" : safe(job.getTitle()))
                    .append("; status: ").append(application.getStatus());

            if (application.getUser() != null) {
                CandidateProfile profile = candidateProfileRepository
                        .findByUserId(application.getUser().getId()).orElse(null);
                if (profile != null) {
                    context.append("; candidate headline: ").append(safe(profile.getHeadline()))
                            .append("; skills: ").append(join(profile.getSkills()))
                            .append("; work experience: ").append(joinLimited(profile.getWorkExperience(), 1200))
                            .append("; education: ").append(joinLimited(profile.getEducation(), 600));
                }
            }
            context.append("\n");
        }
        return context.toString();
    }

    private static String safe(String value) {
        return value == null || value.isBlank() ? "not provided" : value;
    }

    private static String limit(String value, int maxLength) {
        if (value == null || value.isBlank()) return "not provided";
        String normalized = value.replaceAll("\\s+", " ").trim();
        return normalized.length() <= maxLength ? normalized : normalized.substring(0, maxLength) + "...";
    }

    private static String join(List<String> values) {
        return joinLimited(values, 500);
    }

    private static String joinLimited(List<String> values, int maxLength) {
        if (values == null || values.isEmpty()) return "not provided";
        return limit(String.join("; ", values), maxLength);
    }
}
