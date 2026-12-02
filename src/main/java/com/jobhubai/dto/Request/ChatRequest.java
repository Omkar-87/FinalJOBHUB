package com.jobhubai.dto.Request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ChatRequest {
    @NotBlank(message = "message cannot be empty")
    private String message;
    private Long conversationId;

}
