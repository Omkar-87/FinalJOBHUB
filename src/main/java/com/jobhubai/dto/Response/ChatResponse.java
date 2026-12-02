package com.jobhubai.dto.Response;

import lombok.Data;

@Data
public class ChatResponse {
    private String response;
    private Long conversationId;

    public ChatResponse(String answer,Long conversationId) {
        this.response=answer;
        this.conversationId=conversationId;
    }
}
