package com.jobhubai.Repository;

import com.jobhubai.entity.SavedJob;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SavedJobRepository extends JpaRepository<SavedJob, Long> {
    Optional<SavedJob> findByUserIdAndJobId(Long userId, Long jobId);
    List<SavedJob> findByUserIdOrderByCreatedAtDesc(Long userId);
    void deleteByUserIdAndJobId(Long userId, Long jobId);
    long countByUserId(Long userId);
}
