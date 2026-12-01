package com.jobhubai.enums;

import com.fasterxml.jackson.annotation.JsonCreator;

import java.util.Locale;

public enum JobStatus {
    OPEN, CLOSED;

    @JsonCreator
    public static JobStatus fromJson(String value) {
        if (value == null || value.isBlank()) return null;
        String normalized = value.trim().toUpperCase(Locale.ROOT);
        if ("ACTIVE".equals(normalized)) return OPEN;
        if ("INACTIVE".equals(normalized)) return CLOSED;
        return JobStatus.valueOf(normalized);
    }
}
