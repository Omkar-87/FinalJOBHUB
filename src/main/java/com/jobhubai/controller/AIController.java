package com.jobhubai.controller;

import com.jobhubai.Service.AIServic;
import com.jobhubai.dto.Request.ChatRequest;
import com.jobhubai.dto.Response.ChatResponse;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AIController {
    private final AIServic aiService;



    public AIController(AIServic aiService) {
        this.aiService = aiService;
    }

    @GetMapping("/conversations")
    public List<Map<String, Object>> conversations(Authentication authentication) {
        return aiService.getConversations(authentication.getName());
    }

    @GetMapping("/conversations/{id}/messages")
    public List<Map<String, String>> conversationMessages(@PathVariable Long id, Authentication authentication) {
        return aiService.getConversationMessages(id, authentication.getName());
    }

    @GetMapping("/recommendations")
    public List<com.jobhubai.dto.Response.JobRecommendationResponse> recommendations(Authentication authentication) {
        return aiService.recommendations(authentication.getName());
    }

    @PostMapping("/chat")
    public ChatResponse chat(@Valid @RequestBody ChatRequest request, Authentication authentication) {
        return aiService.chat(request, authentication.getName());
    }
}
