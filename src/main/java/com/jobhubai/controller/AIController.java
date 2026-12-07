package com.jobhubai.controller;

import com.jobhubai.Service.AIServic;
import com.jobhubai.dto.Request.ChatRequest;
import com.jobhubai.Service.ChatAttachmentService;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;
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
    private final ChatAttachmentService attachmentService;



    public AIController(AIServic aiService, ChatAttachmentService attachmentService) {
        this.aiService = aiService;
        this.attachmentService = attachmentService;
    }

    @GetMapping("/conversations")
    public List<Map<String, Object>> conversations(Authentication authentication) {
        return aiService.getConversations(authentication.getName());
    }

    @GetMapping("/conversations/{id}/messages")
    public List<Map<String, String>> conversationMessages(@PathVariable Long id, Authentication authentication) {
        return aiService.getConversationMessages(id, authentication.getName());
    }

    @PostMapping(value = "/chat/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ChatResponse chatWithAttachment(
            @RequestParam("message") String message,
            @RequestParam(value = "conversationId", required = false) Long conversationId,
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {
        ChatRequest request = new ChatRequest();
        request.setMessage(message);
        request.setConversationId(conversationId);
        ChatAttachmentService.ExtractedAttachment attachment = attachmentService.extract(file);
        return aiService.chatWithAttachment(request, authentication.getName(), attachment.text(), attachment.filename());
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
