package com.jobhubai.dto.Request;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
public class CandidateProfileRequest {
    @Size(max = 180)
    private String headline;
    @Size(max = 10000)
    private String about;
    @Size(max = 40)
    private String phoneNumber;
    @Size(max = 180)
    private String location;
    private List<String> skills;
    private List<Map<String, Object>> education;
    @JsonAlias("experience")
    private List<Map<String, Object>> workExperience;
    private List<Map<String, Object>> projects;
    private List<Map<String, Object>> certifications;
}
