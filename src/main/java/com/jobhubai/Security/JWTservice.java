package com.jobhubai.Security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JWTservice {
    private final SecretKey key;
    private final long expirationMillis;

    public JWTservice(@Value("${app.jwt.secret}") String secret,
                      @Value("${app.jwt.expiration-ms:1800000}") long expirationMillis) {
        try {
            this.key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret));
        } catch (IllegalArgumentException ex) {
            throw new IllegalStateException("app.jwt.secret must be a Base64-encoded key of at least 256 bits", ex);
        }
        this.expirationMillis = expirationMillis;
    }

    public String generateToken(String username) {
        Date now = new Date();
        return Jwts.builder().subject(username).issuedAt(now)
                .expiration(new Date(now.getTime() + expirationMillis)).signWith(key).compact();
    }

    public String extractUsername(String token) {
        return claims(token).getSubject();
    }

    public boolean isTokenValid(String token, String expectedUsername) {
        Claims claims = claims(token);
        return expectedUsername.equals(claims.getSubject())
                && claims.getExpiration() != null && claims.getExpiration().after(new Date());
    }

    private Claims claims(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
    }
}
