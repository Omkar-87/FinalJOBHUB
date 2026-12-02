package com.jobhubai.dto.Request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class ApplicationRequest {
    @NotNull
    @Positive
    private Long jobId;
}
