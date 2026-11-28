package org.braisarco.nailsBooking.backend.auth;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.braisarco.nailsBooking.backend.auth.dto.AuthResponse;
import org.braisarco.nailsBooking.backend.auth.dto.LoginRequest;
import org.braisarco.nailsBooking.backend.auth.dto.RegisterRequest;
import org.braisarco.nailsBooking.backend.entities.User;
import org.braisarco.nailsBooking.backend.repositories.UserRepository;
import org.braisarco.nailsBooking.backend.security.JwtService;
import org.braisarco.nailsBooking.backend.utils.Role;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.existsByUsername(request.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "That username already exists");
        }

        // El registro público SIEMPRE crea un CLIENTE. Un ADMIN no se crea
        // desde este endpoint: o lo insertas tú directamente en la base de datos
        // la primera vez, o añades un endpoint separado protegido con
        // @PreAuthorize("hasRole('ADMIN')") para que un admin cree a otros admins.
        User usuario = User.builder()
                .name(request.name())
                .username(request.email())
                .password(passwordEncoder.encode(request.password()))
                .role(Role.CLIENT)
                .build();

        userRepository.save(usuario);

        String token = jwtService.generateToken(usuario);
        return new AuthResponse(token, usuario.getName(), usuario.getUsername(), usuario.getRole());
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        // Si las credenciales no son válidas, esto lanza BadCredentialsException
        // (Spring Security ya la traduce a un 401 por defecto)
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        User user = userRepository.findByUsername(request.email())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid Credentials"));

        String token = jwtService.generateToken(user);

        return new AuthResponse(token, user.getName(), user.getUsername(), user.getRole());
    }
}
