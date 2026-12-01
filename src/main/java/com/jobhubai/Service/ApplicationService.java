package com.jobhubai.Service;

import com.jobhubai.Repository.JobRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.Repository.ApplicationRepo;

import com.jobhubai.dto.Request.ApplicationRequest;
import com.jobhubai.dto.Request.ApplicationStatusRequest;
import com.jobhubai.dto.Response.ApplicationResponse;

import com.jobhubai.dto.Response.ApplicationStatsResponse;
import com.jobhubai.dto.Response.RecruiterApplicationResponse;
import com.jobhubai.entity.Application;
import com.jobhubai.entity.Job;
import com.jobhubai.entity.User;

import com.jobhubai.enums.ApplicationStatus;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final UserRepo repo;
    private final JobRepo jobRepo;
    private final ApplicationRepo applicationRepo;

    @Transactional
    public ApplicationResponse applyForJob(
            ApplicationRequest request, String name) {

        User user = repo.findByUsername(name);

        if (user == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found");
        }


        Job job = jobRepo.findById(request.getJobId())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND, "Job not found"));


        if (job.getStatus() != com.jobhubai.enums.JobStatus.OPEN) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Job is not accepting applications");
        }

        if (applicationRepo.existsByUserIdAndJobId(
                user.getId(), job.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You have already applied for this job");
        }

        Application application = Application.builder()
                .user(user)
                .job(job)
                .status(ApplicationStatus.APPLIED)
                .build();
        Application saved = applicationRepo.save(application);

        return ApplicationResponse.builder()
                .id(saved.getId())
                .jobId(job.getId())
                .jobTitle(job.getTitle())
                .companyName(job.getCompany().getName())
                .status(saved.getStatus())
                .appliedAt(saved.getAppliedAt())
                .build();
    }

    public List<ApplicationResponse> getData(String name) {

        User user = repo.findByUsername(name);

        if (user == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found");
        }

        List<Application> applications =
                applicationRepo.findByUserId(user.getId());

        return applications.stream()
                .map(application -> ApplicationResponse.builder()
                        .id(application.getId())
                        .jobId(application.getJob().getId())
                        .jobTitle(application.getJob().getTitle())
                        .companyName(application.getJob().getCompany().getName())
                        .status(application.getStatus())
                        .appliedAt(application.getAppliedAt())
                        .build())
                .toList();
    }


    @Transactional(readOnly = true)
    public ApplicationResponse findOne(Long id, String name) {

        User currentUser = repo.findByUsername(name);

        if (currentUser == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found");
        }

        Application application = applicationRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        boolean isCandidate =
                application.getUser().getId().equals(currentUser.getId());

        boolean isRecruiter =
                application.getJob().getPostedBy() != null &&
                        application.getJob().getPostedBy().getId()
                                .equals(currentUser.getId());

        if (!isCandidate && !isRecruiter) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to view this application");
        }

        return toApplicationResponse(application);
    }


    @Transactional(readOnly = true)
    public List<RecruiterApplicationResponse> getRecruiterApplications(
            String name) {

        User recruiter = repo.findByUsername(name);

        if (recruiter == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found");
        }

        List<Application> applications =
                applicationRepo.findByJobPostedById(recruiter.getId());

        List<RecruiterApplicationResponse> responseList =
                new ArrayList<>();

        for (Application application : applications) {

            RecruiterApplicationResponse response =
                    toRecruiterResponse(application);

            responseList.add(response);
        }

        return responseList;
    }


    @Transactional(readOnly = true)
    public List<RecruiterApplicationResponse> getApplicantsByJob(
            Long jobId, String name) {

        User recruiter = repo.findByUsername(name);

        if (recruiter == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found");
        }

        Job job = jobRepo.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        if (job.getPostedBy() == null ||
                !job.getPostedBy().getId().equals(recruiter.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You do not own this job");
        }

        List<Application> applications =
                applicationRepo.findByJobIdAndJobPostedById(
                        jobId, recruiter.getId());

        return applications.stream()
                .map(this::toRecruiterResponse)
                .collect(Collectors.toList());
    }


    @Transactional
    public ApplicationResponse updateStatus(
            Long id, ApplicationStatusRequest request, String name) {

        User recruiter = repo.findByUsername(name);

        if (recruiter == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found");
        }

        Application application = applicationRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        // Check whether this recruiter owns the job
        if (application.getJob().getPostedBy() == null ||
                !application.getJob().getPostedBy().getId()
                        .equals(recruiter.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You cannot update this application");
        }

        if (request.getStatus() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Application status cannot be empty");
        }


        application.setStatus(request.getStatus());

        Application saved = applicationRepo.save(application);

        return toApplicationResponse(saved);
    }


    @Transactional(readOnly = true)
    public ApplicationStatsResponse getStats(String name) {

        User recruiter = repo.findByUsername(name);

        if (recruiter == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found");
        }

        Long recruiterId = recruiter.getId();

        long total = applicationRepo.countByJobPostedById(recruiterId);

        long underReview = applicationRepo.countByJobPostedByIdAndStatus(
                recruiterId, ApplicationStatus.UNDER_REVIEW);

        long shortlisted = applicationRepo.countByJobPostedByIdAndStatus(
                recruiterId, ApplicationStatus.SHORTLISTED);

        long interviews = applicationRepo.countByJobPostedByIdAndStatus(
                recruiterId, ApplicationStatus.INTERVIEW);

        long selected = applicationRepo.countByJobPostedByIdAndStatus(
                recruiterId, ApplicationStatus.SELECTED);

        long rejected = applicationRepo.countByJobPostedByIdAndStatus(
                recruiterId, ApplicationStatus.REJECTED);

        return ApplicationStatsResponse.builder()
                .totalApplications(total)
                .underReview(underReview)
                .shortlisted(shortlisted)
                .interviews(interviews)
                .selected(selected)
                .rejected(rejected)
                .build();
    }


    private ApplicationResponse toApplicationResponse(
            Application application) {

        Job job = application.getJob();

        return ApplicationResponse.builder()
                .id(application.getId())
                .jobId(job.getId())
                .jobTitle(job.getTitle())
                .companyName(job.getCompany().getName())
                .status(application.getStatus())
                .appliedAt(application.getAppliedAt())
                .build();
    }


    private RecruiterApplicationResponse toRecruiterResponse(
            Application application) {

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