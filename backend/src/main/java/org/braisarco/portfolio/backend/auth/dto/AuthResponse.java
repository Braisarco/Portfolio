package org.braisarco.portfolio.backend.auth.dto;

import org.braisarco.portfolio.backend.utils.Role;

public record AuthResponse(
        String token,
        String name,
        String email,
        Role role
) {}
