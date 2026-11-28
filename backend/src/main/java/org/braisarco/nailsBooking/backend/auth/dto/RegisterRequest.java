package org.braisarco.nailsBooking.backend.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// Nota: no incluye "rol" a propósito. El registro público siempre crea
// un CLIENTE; los ADMIN se crean por otra vía (ver comentario en AuthController).
public record RegisterRequest(
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 8, message = "La contraseña debe tener al menos 8 caracteres") String password
) {}

