package com.jobhubai.controller;

import com.jobhubai.Service.AIServic;
import com.jobhubai.dto.Request.ChatRequest;
import com.jobhubai.dto.Response.ChatResponse;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AIController {
    private final AIServic aiService;

    private final AIServic aiServic;


    public AIController(AIServic aiServic) {
        this.aiServic = aiServic;
    }

    @PostMapping("/chat")
    public ChatResponse chat(@Valid @RequestBody ChatRequest request, Authentication authentication) {
        return aiService.chat(request, authentication.getName());
    }
}
