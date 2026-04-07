package com.tass.service;

import com.tass.entity.User;
import com.tass.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    private User user1;
    private User user2;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        user1 = new User(1L, "Alice", "alice@example.com", "password123");
        user2 = new User(2L, "Bob", "bob@example.com", "password123");
    }

    @Test
    void getAllUsers_returnsList() {
        when(userRepository.findAll()).thenReturn(Arrays.asList(user1, user2));
        List<User> users = userService.getAllUsers();
        assertEquals(2, users.size());
        verify(userRepository).findAll();
    }

    @Test
    void getUserById_found() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(user1));
        Optional<User> result = userService.getUserById(1L);
        assertTrue(result.isPresent());
        assertEquals(user1, result.get());
    }

    @Test
    void getUserById_notFound() {
        when(userRepository.findById(3L)).thenReturn(Optional.empty());
        Optional<User> result = userService.getUserById(3L);
        assertFalse(result.isPresent());
    }

    @Test
    void createUser_success() {
        when(userRepository.findByEmail(user1.getEmail())).thenReturn(Optional.empty());
        when(passwordEncoder.encode("password123")).thenReturn("hashed-password");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        User created = userService.createUser(user1);

        assertNotEquals("password123", created.getPassword());
        assertEquals("hashed-password", created.getPassword());
        assertEquals(user1.getEmail(), created.getEmail());
        verify(userRepository).save(any(User.class));
    }

    @Test
    void createUser_duplicateEmail_throws() {
        when(userRepository.findByEmail(user1.getEmail())).thenReturn(Optional.of(user1));
        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> {
            userService.createUser(user1);
        });
        assertTrue(ex.getMessage().contains("already exists"));
    }

    @Test
    void login_success() {
        when(userRepository.findByEmail("alice@example.com")).thenReturn(Optional.of(user1));
        when(passwordEncoder.matches("password123", "password123")).thenReturn(true);

        // Because user1 is a real instance, set the stored password.
        user1.setPassword("password123");

        User logged = userService.login("alice@example.com", "password123");

        assertEquals(user1, logged);
    }

    @Test
    void login_invalidPassword_throws() {
        when(userRepository.findByEmail("alice@example.com")).thenReturn(Optional.of(user1));
        when(passwordEncoder.matches("badpass", "password123")).thenReturn(false);

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> {
            userService.login("alice@example.com", "badpass");
        });
        assertTrue(ex.getMessage().contains("Invalid email or password"));
    }

    @Test
    void updateUser_success() {
        User updated = new User(null, "Alice Updated", "alice.new@example.com", "newpass123");
        when(userRepository.findById(1L)).thenReturn(Optional.of(user1));
        when(userRepository.findByEmail(updated.getEmail())).thenReturn(Optional.empty());
        when(passwordEncoder.encode("newpass123")).thenReturn("new-hashed-pass");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        User result = userService.updateUser(1L, updated);
        assertEquals("Alice Updated", result.getName());
        assertEquals("alice.new@example.com", result.getEmail());
        assertEquals("new-hashed-pass", result.getPassword());
    }

    @Test
    void updateUser_notFound_throws() {
        when(userRepository.findById(5L)).thenReturn(Optional.empty());
        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> {
            userService.updateUser(5L, user1);
        });
        assertTrue(ex.getMessage().contains("not found"));
    }

    @Test
    void deleteUser_success() {
        when(userRepository.existsById(1L)).thenReturn(true);
        userService.deleteUser(1L);
        verify(userRepository).deleteById(1L);
    }

    @Test
    void deleteUser_notFound_throws() {
        when(userRepository.existsById(9L)).thenReturn(false);
        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> {
            userService.deleteUser(9L);
        });
        assertTrue(ex.getMessage().contains("not found"));
    }
}
