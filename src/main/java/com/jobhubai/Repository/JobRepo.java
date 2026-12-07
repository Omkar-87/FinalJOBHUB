package com.jobhubai.Repository;

import com.jobhubai.entity.Company;
import com.jobhubai.entity.Job;
import com.jobhubai.enums.JobStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface JobRepo extends JpaRepository<Job, Long>, JpaSpecificationExecutor<Job> {
    List<Job> findByCompany(Company company);
    List<Job> findTop40ByStatusOrderByCreatedAtDesc(JobStatus status);
    Job getById(Long id);
    List<Job> findByPostedByIdOrderByCreatedAtDesc(Long recruiterId);
    long countByPostedByIdAndStatus(Long recruiterId, JobStatus status);
}
