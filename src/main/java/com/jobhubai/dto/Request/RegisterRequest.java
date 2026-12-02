package com.jobhubai.dto.Request;

import com.jobhubai.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank @Size(max = 80)
    private String username;

    @Email @NotBlank @Size(max = 254)
    private String email;

    @NotBlank
    @Size(min = 10, max = 72, message = "Password must be between 10 and 72 characters")
    @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).+$",
            message = "Password must include uppercase, lowercase, number, and symbol")
    private String password;

    private Role role;
    private Integer experience;
    private String description;
    private Double netWorth;
}
