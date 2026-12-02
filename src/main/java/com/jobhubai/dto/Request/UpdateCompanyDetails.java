package com.jobhubai.dto.Request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateCompanyDetails {
    @Positive
    private Long id;

    @Size(max = 180)
    private String name;
    @Size(max = 10000)
    private String description;
    @Size(max = 180)
    private String location;
    @Size(max = 500)
    private String website;
    private Double netWorth;
}
