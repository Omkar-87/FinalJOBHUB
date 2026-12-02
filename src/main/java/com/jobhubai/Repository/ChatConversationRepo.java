package com.jobhubai.Repository;

import com.jobhubai.entity.ChatConversation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ChatConversationRepo extends JpaRepository<ChatConversation,Long> {
    Long findByUserId(long userId);
    Optional<ChatConversation> findByIdandUserId(Long id, Long userId);

    Optional<Object> findByIdAndUserId(Long conversationId, Long userId);
}
