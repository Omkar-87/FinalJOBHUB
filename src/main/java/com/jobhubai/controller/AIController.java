
package com.jobhubai.controller;

import com.jobhubai.Service.AIServic;
import com.jobhubai.dto.Request.ChatRequest;
import com.jobhubai.dto.Response.ChatResponse;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:3000")
public class AIController {

    private final AIServic aiServic;

    // Constructor injection
    public AIController(AIServic aiServic) {
        this.aiServic = aiServic;
    }

    @PostMapping("/chat")
    public ChatResponse chat(
            @RequestBody ChatRequest chatRequest,
            Authentication authentication) {

        return aiServic.chat(chatRequest, authentication.getName());
    }
}