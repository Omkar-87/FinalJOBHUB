package com.jobhubai.dto.Response;

import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
@Builder
public class CandidateProfileResponse {
    private Long id;
    private Long candidateId;
    private String headline;
    private String about;
    private String phoneNumber;
    private String location;
    private List<String> skills;
    private List<Map<String, Object>> education;
    private List<Map<String, Object>> workExperience;
    private List<Map<String, Object>> projects;
    private List<Map<String, Object>> certifications;
}
