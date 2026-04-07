package com.tass.service;

import com.tass.dto.AuthRequest;
import com.tass.dto.AuthResponse;
import com.tass.entity.User;
import com.tass.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    @Transactional
    public AuthResponse signup(AuthRequest request) {
        log.info("Processing signup for email: {}", request.getEmail());

        // Check if user already exists
        if (userService.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email already exists");
        }

        // Create new user
        User user = new User();
        user.setEmail(request.getEmail());
        user.setName(request.getEmail().split("@")[0]); // Simple name extraction
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User savedUser = userService.createUser(user);

        // Generate JWT token
        String token = jwtTokenProvider.generateTokenFromUsername(savedUser.getEmail());

        return new AuthResponse(token, savedUser.getId(), savedUser.getEmail(), savedUser.getName());
    }

    public AuthResponse login(AuthRequest request) {
        log.info("Processing login for email: {}", request.getEmail());

        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        String token = jwtTokenProvider.generateToken(authentication);

        User user = userService.findByEmail(request.getEmail())
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

        return new AuthResponse(token, user.getId(), user.getEmail(), user.getName());
    }

    public void forgotPassword(String email) {
        log.info("Processing forgot password for email: {}", email);

        User user = userService.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("User not found with email: " + email));

        // In a real application, you would:
        // 1. Generate a password reset token
        // 2. Save it to database with expiry
        // 3. Send email with reset link
        // For now, we'll just log it
        log.info("Password reset requested for user: {}", user.getEmail());
    }

    @Transactional
    public void resetPassword(String token, String newPassword) {
        log.info("Processing password reset");

        // In a real application, you would:
        // 1. Validate the reset token
        // 2. Find the user associated with the token
        // 3. Update the password
        // 4. Delete the token
        // For now, we'll just log it
        log.info("Password reset with token: {}", token.substring(0, Math.min(token.length(), 10)) + "...");
    }
}