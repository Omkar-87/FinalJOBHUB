
package com.jobhubai.dto.Response;

import com.jobhubai.enums.ApplicationStatus;
import lombok.Data;
import lombok.Builder;

import java.time.LocalDateTime;

@Data
@Builder
public class RecruiterApplicationResponse {

    private Long applicationId;

    private Long candidateId;
    private String candidateName;
    private String candidateEmail;

    private Long jobId;
    private String jobTitle;

    private ApplicationStatus status;

    private LocalDateTime appliedAt;
}
