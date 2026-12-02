package com.jobhubai.enums;

import com.fasterxml.jackson.annotation.JsonCreator;

import java.util.Locale;

public enum workMode {
    REMOTE,
    HYBRID,
    ONSITE;

    @JsonCreator
    public static workMode fromJson(String value) {
        if (value == null || value.isBlank()) return null;
        String normalized = value.trim().toUpperCase(Locale.ROOT)
                .replace("ON-SITE", "ONSITE")
                .replace("ON_SITE", "ONSITE");
        return workMode.valueOf(normalized);
    }
}
