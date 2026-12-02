package com.jobhubai.Service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jobhubai.Repository.CandidateProfileRepository;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Request.CandidateProfileRequest;
import com.jobhubai.dto.Response.CandidateProfileResponse;
import com.jobhubai.entity.CandidateProfile;
import com.jobhubai.entity.User;
import com.jobhubai.enums.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CandidateProfileService {
    private static final TypeReference<Map<String, Object>> MAP_TYPE = new TypeReference<>() {};

    private final CandidateProfileRepository profileRepository;
    private final UserRepo userRepository;
    private final ObjectMapper objectMapper;

    @Transactional(readOnly = true)
    public CandidateProfileResponse getProfile(String username) {
        User candidate = requireCandidate(username);
        return profileRepository.findByUserId(candidate.getId())
                .map(this::toResponse)
                .orElseGet(() -> CandidateProfileResponse.builder()
                        .candidateId(candidate.getId())
                        .skills(new ArrayList<>())
                        .education(new ArrayList<>())
                        .workExperience(new ArrayList<>())
                        .projects(new ArrayList<>())
                        .certifications(new ArrayList<>())
                        .build());
    }

    @Transactional
    public CandidateProfileResponse saveProfile(String username, CandidateProfileRequest request) {
        User candidate = requireCandidate(username);
        CandidateProfile profile = profileRepository.findByUserId(candidate.getId())
                .orElseGet(() -> {
                    CandidateProfile created = new CandidateProfile();
                    created.setUser(candidate);
                    return created;
                });
        profile.setHeadline(request.getHeadline());
        profile.setAbout(request.getAbout());
        profile.setPhoneNumber(request.getPhoneNumber());
        profile.setLocation(request.getLocation());
        profile.setSkills(copy(request.getSkills()));
        profile.setEducation(serialize(request.getEducation()));
        profile.setWorkExperience(serialize(request.getWorkExperience()));
        profile.setProjects(serialize(request.getProjects()));
        profile.setCertifications(serialize(request.getCertifications()));
        return toResponse(profileRepository.save(profile));
    }

    private User requireCandidate(String username) {
        User user = userRepository.findByUsername(username);
        if (user == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        if (user.getRole() != Role.EMPLOYEE) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Candidate access required");
        }
        return user;
    }

    private CandidateProfileResponse toResponse(CandidateProfile profile) {
        return CandidateProfileResponse.builder()
                .id(profile.getId())
                .candidateId(profile.getUser().getId())
                .headline(profile.getHeadline())
                .about(profile.getAbout())
                .phoneNumber(profile.getPhoneNumber())
                .location(profile.getLocation())
                .skills(copy(profile.getSkills()))
                .education(deserialize(profile.getEducation()))
                .workExperience(deserialize(profile.getWorkExperience()))
                .projects(deserialize(profile.getProjects()))
                .certifications(deserialize(profile.getCertifications()))
                .build();
    }

    private List<String> serialize(List<Map<String, Object>> values) {
        if (values == null) return new ArrayList<>();
        List<String> result = new ArrayList<>();
        for (Map<String, Object> value : values) {
            try {
                result.add(objectMapper.writeValueAsString(value));
            } catch (JsonProcessingException exception) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid profile section");
            }
        }
        return result;
    }

    private List<Map<String, Object>> deserialize(List<String> values) {
        if (values == null) return new ArrayList<>();
        return values.stream().map(value -> {
            try {
                return objectMapper.readValue(value, MAP_TYPE);
            } catch (JsonProcessingException exception) {
                return Map.<String, Object>of("value", value);
            }
        }).toList();
    }

    private List<String> copy(List<String> value) {
        return value == null ? new ArrayList<>() : new ArrayList<>(value);
    }
}
