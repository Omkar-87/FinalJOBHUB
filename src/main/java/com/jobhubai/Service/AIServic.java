package com.jobhubai.Service;

import com.jobhubai.Repository.ChatConversationRepo;
import com.jobhubai.Repository.ChatMessageRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Request.ChatRequest;
import com.jobhubai.dto.Response.ChatResponse;
import com.jobhubai.entity.ChatConversation;
import com.jobhubai.entity.ChatMessage;
import com.jobhubai.entity.User;
import com.jobhubai.exception.NotFound;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.SystemMessage;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class AIServic {
    private final ChatClient chatClient;
    private final ChatConversationRepo conversations;
    private final ChatMessageRepo messages;
    private final UserRepo users;

    public AIServic(ChatClient.Builder builder, ChatConversationRepo conversations,
                    ChatMessageRepo messages, UserRepo users) {
        this.chatClient = builder.build();
        this.conversations = conversations;
        this.messages = messages;
        this.users = users;
    }

    @Transactional
    public ChatResponse chat(ChatRequest request, String username) {
        if (request == null || request.getMessage() == null || request.getMessage().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Message cannot be empty");
        }
        User user = users.findByUsername(username);
        if (user == null) throw new NotFound("User not found");

        ChatConversation conversation;
        if (request.getConversationId() == null) {
            conversation = new ChatConversation();
            conversation.setUserId(user.getId());
            conversation = conversations.save(conversation);
        } else {
            conversation = conversations.findByIdAndUserId(request.getConversationId(), user.getId())
                    .orElseThrow(() -> new NotFound("Conversation not found"));
        }

        List<ChatMessage> previous = new ArrayList<>(
                messages.findTop20ByConversationIdOrderByCreatedAtDesc(conversation.getId()));
        Collections.reverse(previous);
        List<Message> history = new ArrayList<>();
        history.add(new SystemMessage("You are JobHub AI, a helpful recruitment assistant. Help candidates and recruiters with job-related questions. Be friendly, clear and professional."));
        for (ChatMessage item : previous) {
            if ("user".equals(item.getRole())) history.add(new UserMessage(item.getContent()));
            else if ("assistant".equals(item.getRole())) history.add(new AssistantMessage(item.getContent()));
        }
        String currentMessage = request.getMessage().trim();
        history.add(new UserMessage(currentMessage));

        final String answer;
        try {
            answer = chatClient.prompt().messages(history.toArray(new Message[0])).call().content();
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "AI service is temporarily unavailable");
        }
        if (answer == null || answer.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "AI service returned an empty response");
        }

        ChatMessage userMessage = new ChatMessage();
        userMessage.setConversation(conversation);
        userMessage.setRole("user");
        userMessage.setContent(currentMessage);
        messages.save(userMessage);

        ChatMessage assistantMessage = new ChatMessage();
        assistantMessage.setConversation(conversation);
        assistantMessage.setRole("assistant");
        assistantMessage.setContent(answer);
        messages.save(assistantMessage);
        return new ChatResponse(answer, conversation.getId());
    }
}
