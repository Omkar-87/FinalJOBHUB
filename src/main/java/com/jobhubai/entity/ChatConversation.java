package com.jobhubai.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="chat_conversations")
@Getter
@Setter
public class ChatConversation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private long userId;
    @OneToMany(mappedBy = "conversation",
            cascade =CascadeType.ALL,
            orphanRemoval = true)
    private List<ChatMessage> message=new ArrayList<>();
    @PrePersist
    public void onCreate() {
        LocalDateTime createdAt = LocalDateTime.now();
    }
}

