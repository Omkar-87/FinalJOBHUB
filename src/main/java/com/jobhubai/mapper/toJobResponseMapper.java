package com.jobhubai.mapper;

import com.jobhubai.dto.Request.JobDetails;
import com.jobhubai.dto.Response.CompanyResponse;
import com.jobhubai.dto.Response.JobResponse;
import com.jobhubai.entity.Company;
import com.jobhubai.entity.Job;
import com.jobhubai.enums.JobStatus;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class toJobResponseMapper {
    public JobResponse toResponse(Job job) {
        JobResponse response = new JobResponse();
        response.setId(job.getId());
        response.setTitle(job.getTitle());
        response.setDescription(job.getDescription());
        response.setSalaryMin(job.getSalaryMin());
        response.setSalaryMax(job.getSalaryMax());
        response.setLocation(job.getLocation());
        response.setJobType(job.getJobType());
        response.setStatus(job.getStatus());
        response.setWorkMode(job.getWorkMode());
        response.setExperienceRequired(job.getExperienceRequired());
        Company company = job.getCompany();
        if (company != null) {
            CompanyResponse companyResponse = new CompanyResponse();
            companyResponse.setId(company.getId());
            companyResponse.setName(company.getName());
            companyResponse.setDescription(company.getDescription());
            companyResponse.setLocation(company.getLocation());
            companyResponse.setWebsite(company.getWebsite());
            companyResponse.setNetWorth(company.getNetWorth());
            response.setCompany(companyResponse);
            response.setCompanyId(company.getId());
            response.setCompanyName(company.getName());
            response.setCompanyLocation(company.getLocation());
            response.setCompanyWebsite(company.getWebsite());
        }
        response.setSkills(copy(job.getSkills()));
        response.setRequiredSkills(copy(job.getRequiredSkills()));
        response.setPreferredSkills(copy(job.getPreferredSkills()));
        response.setQualifications(copy(job.getQualifications()));
        response.setPostedAt(job.getCreatedAt());
        return response;
    }

    public Job toEntity(JobDetails details) {
        Job job = new Job();
        updateEntity(job, details);
        return job;
    }

    public void updateEntity(Job job, JobDetails details) {
        job.setTitle(details.getTitle());
        job.setDescription(details.getDescription());
        job.setSalaryMin(details.getSalaryMin());
        job.setSalaryMax(details.getSalaryMax());
        job.setLocation(details.getLocation());
        job.setJobType(details.getJobType());
        job.setStatus(details.getStatus() == null
                ? (job.getStatus() == null ? JobStatus.OPEN : job.getStatus())
                : details.getStatus());
        job.setWorkMode(details.getWorkMode());
        job.setExperienceRequired(details.getExperienceRequired());
        job.setSkills(copy(details.getSkills()));
        job.setRequiredSkills(copy(details.getRequiredSkills()));
        job.setPreferredSkills(copy(details.getPreferredSkills()));
        job.setQualifications(copy(details.getQualifications()));
    }

    private List<String> copy(List<String> values) {
        return values == null ? new ArrayList<>() : new ArrayList<>(values);
    }
}
