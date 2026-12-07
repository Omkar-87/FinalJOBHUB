package com.jobhubai.Service;

import com.jobhubai.dto.Request.LoginRequest;
import com.jobhubai.dto.Request.NewPassword;
import com.jobhubai.dto.Request.RegisterRequest;
import com.jobhubai.dto.Request.ResetPass;
import com.jobhubai.dto.Response.AuthResponse;
import com.jobhubai.entity.ResetPassword;
import com.jobhubai.entity.User;
import com.jobhubai.enums.Role;
import com.jobhubai.exception.DuplicateException;
import com.jobhubai.exception.NoAcessException;
import com.jobhubai.mapper.toUserEntity;
import com.jobhubai.Repository.ResetRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.Security.JWTservice;
import com.jobhubai.entity.Company;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;

@Service
public class AuthService {

    @Autowired
    UserRepo repo;

    @Autowired
    private toUserEntity toUserEntity;

    @Autowired
    private JWTservice Jwt;

    @Autowired
    ResetRepo resetRepo;

    @Autowired
    EmailService emailService;

    @Autowired
    AuthenticationManager authenticationManager;


    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();




    public AuthResponse register(RegisterRequest registerRequest) {

        if (registerRequest.getRole() == Role.ADMIN) {
            throw new NoAcessException("Administrator registration is not allowed");
        }

        if (repo.existsByEmail(registerRequest.getEmail())) {
            throw new DuplicateException("An account with this email already exists");
        }
        if (repo.existsByUsername(registerRequest.getUsername())) {
            throw new DuplicateException("An account with this username already exists");
        }

        User user = toUserEntity.toUser(registerRequest);

        if (registerRequest.getRole()==Role.EMPLOYEE) {

            user.setRole(registerRequest.getRole());
            user.setExperience(registerRequest.getExperience());

        }

        if (registerRequest.getRole()==Role.EMPLOYER) {

            user.setRole(registerRequest.getRole());
            user.setUsername(registerRequest.getUsername());

            if (user.getCompany() == null) {
                Company company = new Company();
                company.setUser(user);
                user.setCompany(company);
            }
            user.getCompany().setName(
                    registerRequest.getUsername()
            );

            user.getCompany().setDescription(
                    registerRequest.getDescription()
            );

            user.getCompany().setNetWorth(
                    registerRequest.getNetWorth()
            );
        }

        repo.save(user);

        return sendData(registerRequest.getUsername());
    }




    public AuthResponse verify(@Valid LoginRequest loginRequest) {

        UsernamePasswordAuthenticationToken token =
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                );

        Authentication authentication =
                authenticationManager.authenticate(token);

        if (authentication.isAuthenticated()) {

            return sendData(
                    loginRequest.getUsername()
            );
        }

        return null;
    }


    public AuthResponse sendData(String username) {

        User user =
                repo.findByUsername(username);

        String token =
                Jwt.generateToken(username);

        AuthResponse authResponse =
                new AuthResponse(
                        token,
                        user.getUsername(),
                        user.getEmail(),
                        user.getRole()
                );

        return authResponse;
    }



    public String reset(@Valid ResetPass resetPass) {

        if (repo.existsByEmail(resetPass.getEmail())) {

            SecureRandom secureRandom =
                    new SecureRandom();

            byte[] token = new byte[32];

            secureRandom.nextBytes(token);

            String tokenString =
                    Base64.getUrlEncoder()
                            .withoutPadding()
                            .encodeToString(token);

            User user =
                    repo.findByEmail(
                            resetPass.getEmail()
                    );

            ResetPassword resetPassword = user.getResetPassword();
            if (resetPassword == null) {
                resetPassword = new ResetPassword();
                resetPassword.setUser(user);
                user.setResetPassword(resetPassword);
            }

            resetPassword.setUser(user);

            resetPassword.setToken(
                    encoder.encode(tokenString)
            );

            resetPassword.setEmail(
                    resetPass.getEmail()
            );

            resetPassword.setExpiration(
                    LocalDateTime.now().plusMinutes(30)
            );

            resetPassword.setUsed(false);

            resetRepo.save(resetPassword);
            emailService.sendPasswordResetEmail(resetPass.getEmail(), tokenString);
        }

        return "If an account exists for that email, password reset instructions have been sent.";
    }



    public String confirm(
            @Valid NewPassword newPassword) {

        User user = repo.findByEmail(newPassword.getEmail());
        if (user == null || user.getResetPassword() == null) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.BAD_REQUEST, "Invalid or expired reset token");
        }
        ResetPassword resetPassword = user.getResetPassword();
        if (resetPassword.getToken() == null || resetPassword.getExpiration() == null) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.BAD_REQUEST, "Invalid or expired reset token");
        }

        boolean correct =
                encoder.matches(
                        newPassword.getToken(),
                        resetPassword.getToken()
                );

        boolean time =
                LocalDateTime.now()
                        .isBefore(
                                resetPassword.getExpiration()
                        );

        boolean used =
                !resetPassword.isUsed();


        if (correct && time && used) {

            if (newPassword.getNewPassword()
                    .equals(
                            newPassword
                                    .getConfirmNewPassword()
                    )) {

                user.setPassword(
                        encoder.encode(
                                newPassword
                                        .getNewPassword()
                        )
                );

            } else {

                throw new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.BAD_REQUEST, "Password confirmation does not match");
            }

            repo.save(user);

            resetPassword.setUsed(true);

            resetRepo.save(resetPassword);

            return "Password changed successfully";

        } else {

            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.BAD_REQUEST, "Invalid or expired reset token");
        }
    }
}