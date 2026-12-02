package com.jobhubai.dto.Response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ResumeResponse {
    private Long id;
    private String fileName;
    private String originalFileName;
    private String fileType;
    private Long fileSizeBytes;
    private LocalDateTime uploadedAt;
    private String downloadUrl;
}
