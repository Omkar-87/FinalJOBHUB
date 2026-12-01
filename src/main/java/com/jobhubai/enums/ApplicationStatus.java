package com.jobhubai.enums;

import com.fasterxml.jackson.annotation.JsonCreator;

import java.util.Locale;

public enum ApplicationStatus {
    APPLIED,
    UNDER_REVIEW,
    SHORTLISTED,
    INTERVIEW,
    SELECTED,
    REJECTED,
    WITHDRAWN;

    @JsonCreator
    public static ApplicationStatus fromJson(String value) {
        if (value == null || value.isBlank()) return null;
        String normalized = value.trim().toUpperCase(Locale.ROOT)
                .replace(' ', '_').replace('-', '_');
        return ApplicationStatus.valueOf(normalized);
    }
}
