package com.jobhubai.Repository;

import com.jobhubai.entity.ChatConversation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChatConversationRepo
        extends JpaRepository<ChatConversation, Long> {

    List<ChatConversation> findByUserId(Long userId);

    Optional<ChatConversation> findByIdAndUserId(
            Long id, Long userId
    );
}
