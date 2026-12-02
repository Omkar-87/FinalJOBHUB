package com.jobhubai.entity;

import com.jobhubai.enums.JobStatus;
import com.jobhubai.enums.JobType;
import com.jobhubai.enums.workMode;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "jobs", indexes = {
        @Index(name = "idx_jobs_status", columnList = "status"),
        @Index(name = "idx_jobs_location", columnList = "location"),
        @Index(name = "idx_jobs_job_type", columnList = "job_type"),
        @Index(name = "idx_jobs_company", columnList = "company_id"),
        @Index(name = "idx_jobs_posted_by", columnList = "posted_by")
})
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Job extends Auditable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "salary_min")
    private Long salaryMin;

    @Column(name = "salary_max")
    private Long salaryMax;

    private String location;

    @Enumerated(EnumType.STRING)
    @Column(name = "job_type", nullable = false, length = 20)
    private JobType jobType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private JobStatus status = JobStatus.OPEN;

    @Enumerated(EnumType.STRING)
    @Column(name = "work_mode", length = 20)
    private workMode workMode;

    @Column(name = "experience_required")
    private Integer experienceRequired;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "posted_by")
    private User postedBy;

    @ElementCollection
    private List<String> skills;

    @ElementCollection
    private List<String> requiredSkills;

    @ElementCollection
    private List<String> preferredSkills;

    @ElementCollection
    private List<String> qualifications;
}
