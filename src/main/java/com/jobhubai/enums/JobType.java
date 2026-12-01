package com.jobhubai.enums;

import com.fasterxml.jackson.annotation.JsonCreator;

import java.util.Locale;

public enum JobType {
    FULL_TIME, PART_TIME, CONTRACT, INTERNSHIP, FREELANCE;

    @JsonCreator
    public static JobType fromJson(String value) {
        if (value == null || value.isBlank()) return null;
        String normalized = value.trim().toUpperCase(Locale.ROOT)
                .replace(' ', '_').replace('-', '_');
        return JobType.valueOf(normalized);
    }
}
