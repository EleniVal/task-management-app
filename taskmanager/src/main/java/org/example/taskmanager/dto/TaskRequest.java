package org.example.taskmanager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TaskRequest(

        @NotBlank(message = "Title is required")
        @Size(max = 255, message = "Title is too long")
        String title,

        @Size(max = 2000, message = "Description is too long")
        String description

) {}