package com.jobhubai.Service;

import com.jobhubai.Repository.ResetRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.Security.JWTservice;
import com.jobhubai.dto.Request.LoginRequest;
import com.jobhubai.dto.Request.NewPassword;
import com.jobhubai.dto.Request.RegisterRequest;
import com.jobhubai.dto.Request.ResetPass;
import com.jobhubai.dto.Response.AuthResponse;
import com.jobhubai.entity.Company;
import com.jobhubai.entity.ResetPassword;
import com.jobhubai.entity.User;
import com.jobhubai.enums.Role;
import com.jobhubai.exception.DuplicateException;
import com.jobhubai.exception.NotFound;
import com.jobhubai.mapper.toUserEntity;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class AuthService {
    private static final String RESET_RESPONSE =
            "If an account exists for that email, password reset instructions have been sent.";

    private final UserRepo repo;
    private final toUserEntity userMapper;
    private final JWTservice jwt;
    private final ResetRepo resetRepo;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @Transactional
    public AuthResponse register(@Valid RegisterRequest request) {
        if (repo.existsByEmail(request.getEmail())) {
            throw new DuplicateException("An account with this email already exists");
        }
        if (repo.existsByUsername(request.getUsername())) {
            throw new DuplicateException("An account with this username already exists");
        }
        Role role = request.getRole() == null ? Role.EMPLOYEE : request.getRole();
        if (role != Role.EMPLOYEE && role != Role.EMPLOYER) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "This role cannot be assigned during registration");
        }

        User user = userMapper.toUser(request);
        user.setRole(role);
        if (role == Role.EMPLOYER) {
            Company company = new Company();
            company.setName(request.getUsername());
            company.setDescription(request.getDescription());
            company.setNetWorth(request.getNetWorth());
            company.setUser(user);
            user.setCompany(company);
        } else {
            user.setExperience(request.getExperience());
        }
        repo.save(user);
        return sendData(user);
    }

    public AuthResponse verify(@Valid LoginRequest request) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                request.getUsername(), request.getPassword()));
        User user = repo.findByUsername(request.getUsername());
        if (user == null) throw new NotFound("User not found");
        return sendData(user);
    }

    private AuthResponse sendData(User user) {
        return new AuthResponse(jwt.generateToken(user.getUsername()), user.getUsername(),
                user.getEmail(), user.getRole());
    }

    @Transactional
    public String reset(@Valid ResetPass request) {
        User user = repo.findByEmail(request.getEmail());
        if (user == null) return RESET_RESPONSE;

        byte[] tokenBytes = new byte[32];
        new SecureRandom().nextBytes(tokenBytes);
        String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(tokenBytes);

        ResetPassword reset = user.getResetPassword();
        if (reset == null) {
            reset = new ResetPassword();
            reset.setUser(user);
            user.setResetPassword(reset);
        }
        reset.setToken(passwordEncoder.encode(rawToken));
        reset.setEmail(user.getEmail());
        reset.setExpiration(LocalDateTime.now().plusMinutes(30));
        reset.setUsed(false);
        resetRepo.save(reset);
        emailService.sendPasswordResetEmail(user.getEmail(), rawToken);
        return RESET_RESPONSE;
    }

    @Transactional
    public String confirm(@Valid NewPassword request) {
        User user = repo.findByEmail(request.getEmail());
        ResetPassword reset = user == null ? null : user.getResetPassword();
        if (reset == null || reset.getToken() == null || reset.getExpiration() == null
                || reset.isUsed() || !LocalDateTime.now().isBefore(reset.getExpiration())
                || !passwordEncoder.matches(request.getToken(), reset.getToken())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid or expired reset token");
        }
        if (!request.getNewPassword().equals(request.getConfirmNewPassword())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password confirmation does not match");
        }
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        reset.setUsed(true);
        reset.setToken(null);
        repo.save(user);
        resetRepo.save(reset);
        return "Password changed successfully";
    }
}
