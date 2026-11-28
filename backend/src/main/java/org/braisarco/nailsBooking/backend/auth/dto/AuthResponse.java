package org.braisarco.nailsBooking.backend.auth.dto;

import org.braisarco.nailsBooking.backend.utils.Role;

public record AuthResponse(
        String token,
        String name,
        String email,
        Role role
) {}
