package com.jobhubai.dto.Request;

import com.jobhubai.enums.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ApplicationStatusRequest {
    @NotNull
    private ApplicationStatus status;
}
