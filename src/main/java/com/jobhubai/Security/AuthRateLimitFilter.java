package com.jobhubai.Security;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Component
public class AuthRateLimitFilter extends OncePerRequestFilter {
    private static final int MAX_BUCKETS = 20_000;
    private final Map<String, Window> windows = new HashMap<>();
    private final ObjectMapper mapper;

    public AuthRateLimitFilter(ObjectMapper mapper) {
        this.mapper = mapper;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        String path = request.getRequestURI();
        long limit;
        long duration;
        if ("/api/auth/login".equals(path)) {
            limit = 10;
            duration = 60_000;
        } else if ("/api/auth/forgot-password".equals(path)) {
            limit = 5;
            duration = 15 * 60_000;
        } else if ("/api/auth/reset-password".equals(path)) {
            limit = 10;
            duration = 15 * 60_000;
        } else {
            chain.doFilter(request, response);
            return;
        }

        if ("POST".equalsIgnoreCase(request.getMethod())
                && !allow(path, request.getRemoteAddr(), limit, duration)) {
            response.setStatus(429);
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            mapper.writeValue(response.getOutputStream(), Map.of(
                    "timestamp", LocalDateTime.now(),
                    "status", 429,
                    "error", "Too Many Requests",
                    "message", "Too many authentication requests. Please try again later.",
                    "path", path));
            return;
        }
        chain.doFilter(request, response);
    }

    private synchronized boolean allow(String path, String clientAddress, long limit, long windowMillis) {
        long now = System.currentTimeMillis();
        windows.entrySet().removeIf(entry -> now - entry.getValue().startedAt >= entry.getValue().durationMillis);
        String key = path + "|" + (clientAddress == null ? "unknown" : clientAddress);
        Window window = windows.get(key);
        if (window == null || now - window.startedAt >= windowMillis) {
            if (windows.size() >= MAX_BUCKETS) return false;
            windows.put(key, new Window(now, windowMillis, 1));
            return true;
        }
        if (window.count >= limit) return false;
        window.count++;
        return true;
    }

    private static final class Window {
        private final long startedAt;
        private final long durationMillis;
        private long count;

        private Window(long startedAt, long durationMillis, long count) {
            this.startedAt = startedAt;
            this.durationMillis = durationMillis;
            this.count = count;
        }
    }
}