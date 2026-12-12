package org.example.taskmanager.dto;

public record TaskResponse(
        Long id,
        String title,
        String description
) {}