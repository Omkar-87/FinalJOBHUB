package com.jobhubai.dto.Request;

import com.jobhubai.enums.ApplicationStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ApplicationStatusRequest {
    private ApplicationRequest status;
}
