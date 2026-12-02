
package com.jobhubai.Service;

import com.jobhubai.Repository.ChatConversationRepo;
import com.jobhubai.Repository.ChatMessageRepo;
import com.jobhubai.Repository.UserRepo;

import com.jobhubai.dto.Request.ChatRequest;
import com.jobhubai.dto.Response.ChatResponse;

import com.jobhubai.entity.ChatConversation;
import com.jobhubai.entity.ChatMessage;
import com.jobhubai.entity.User;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.SystemMessage;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.ai.chat.messages.AssistantMessage;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AIServic {

    private final ChatClient chatClient;
    private final ChatConversationRepo chatConversationRepo;
    private final ChatMessageRepo chatMessageRepo;
    private final UserRepo repo;

    public AIServic(
            ChatClient.Builder builder,
            ChatConversationRepo chatConversationRepo,
            ChatMessageRepo chatMessageRepo,
            UserRepo repo) {

        this.chatClient = builder.build();
        this.chatConversationRepo = chatConversationRepo;
        this.chatMessageRepo = chatMessageRepo;
        this.repo = repo;
    }

    public ChatResponse chat(ChatRequest chatRequest, String name) {

        User user = repo.findByUsername(name);
        Long userId = user.getId();


        ChatConversation conversation;

        if (chatRequest.getConversationId() == null) {

            conversation = new ChatConversation();
            conversation.setUserId(userId);

            conversation = chatConversationRepo.save(conversation);

        } else {

            conversation = (ChatConversation) chatConversationRepo
                    .findByIdAndUserId(
                            chatRequest.getConversationId(),
                            userId
                    )
                    .orElseThrow(() ->
                            new RuntimeException("Conversation not found"));

        }

        Long conversationId = conversation.getId();

        List<ChatMessage> previousMessages =
                chatMessageRepo
                        .findByConversationIdOrderByCreatedAtAsc(conversationId);

        List<Message> history = new ArrayList<>();

        history.add(new SystemMessage(
                "You are JobHub AI, a helpful recruitment assistant. " +
                        "Help candidates and recruiters with job-related questions. " +
                        "Be friendly, clear and professional."
        ));

        for (ChatMessage chatMessage : previousMessages) {

            if ("user".equals(chatMessage.getRole())) {

                history.add(
                        new UserMessage(chatMessage.getContent())
                );

            } else if ("assistant".equals(chatMessage.getRole())) {

                history.add(
                        new AssistantMessage(chatMessage.getContent())
                );
            }
        }


        String currentMessage = chatRequest.getMessage();

        history.add(new UserMessage(currentMessage));

        ChatMessage userMessage = new ChatMessage();

        userMessage.setConversation(conversation);
        userMessage.setRole("user");
        userMessage.setContent(currentMessage);

        chatMessageRepo.save(userMessage);


        String aiResponse = chatClient.prompt()
                .messages(history.toArray(new Message[0]))
                .call()
                .content();


        ChatMessage assistantMessage = new ChatMessage();

        assistantMessage.setConversation(conversation);
        assistantMessage.setRole("assistant");
        assistantMessage.setContent(aiResponse);

        chatMessageRepo.save(assistantMessage);


        return new ChatResponse(aiResponse, conversationId);
    }
}