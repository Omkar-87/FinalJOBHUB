package com.jobhubai.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "candidate_profiles")
@Getter
@Setter
@NoArgsConstructor
public class CandidateProfile extends Auditable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(length = 180)
    private String headline;

    @Column(columnDefinition = "TEXT")
    private String about;

    @Column(length = 40)
    private String phoneNumber;

    @Column(length = 180)
    private String location;

    @ElementCollection
    @CollectionTable(name = "candidate_profile_skills", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "skill", length = 120)
    private List<String> skills = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "candidate_profile_education", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "entry", columnDefinition = "TEXT")
    private List<String> education = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "candidate_profile_work_experience", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "entry", columnDefinition = "TEXT")
    private List<String> workExperience = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "candidate_profile_projects", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "entry", columnDefinition = "TEXT")
    private List<String> projects = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "candidate_profile_certifications", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "entry", columnDefinition = "TEXT")
    private List<String> certifications = new ArrayList<>();
}
