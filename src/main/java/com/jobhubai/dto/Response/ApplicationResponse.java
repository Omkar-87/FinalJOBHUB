package com.jobhubai.dto.Response;

import com.jobhubai.entity.Application;
import com.jobhubai.enums.ApplicationStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ApplicationResponse {
    private Long id;
    private Long jobId;
    private String jobTitle;
    private  String companyName;
    private ApplicationStatus status;
    private LocalDateTime appliedAt;
}
