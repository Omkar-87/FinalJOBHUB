package com.jobhubai.Repository;

import com.jobhubai.entity.Application;
import com.jobhubai.enums.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepo extends JpaRepository<Application, Long> {
    List<Application> findByUserId(Long userId);
    List<Application> findTop5ByUserIdOrderByAppliedAtDesc(Long userId);
    List<Application> findByJobId(Long jobId);
    boolean existsByUserIdAndJobId(Long userId, Long jobId);
    List<Application> findByJobPostedById(Long recruiterId);
    List<Application> findByJobIdAndJobPostedById(Long jobId, Long recruiterId);
    long countByJobPostedById(Long recruiterId);
    long countByJobPostedByIdAndStatus(Long recruiterId, ApplicationStatus status);
    long countByUserId(Long userId);
    long countByUserIdAndStatus(Long userId, ApplicationStatus status);
}
