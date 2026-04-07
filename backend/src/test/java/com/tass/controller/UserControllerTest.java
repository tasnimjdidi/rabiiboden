package com.tass.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tass.entity.User;
import com.tass.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.Arrays;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class UserControllerTest {

    private MockMvc mockMvc;

    @Mock
    private UserService userService;

    @InjectMocks
    private UserController userController;

    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(userController).build();
    }

    @Test
    void getAllUsers_returnsOk() throws Exception {
        User u1 = new User(1L, "Alice", "alice@example.com", "password123");
        User u2 = new User(2L, "Bob", "bob@example.com", "password123");
        when(userService.getAllUsers()).thenReturn(Arrays.asList(u1, u2));

        mockMvc.perform(get("/users"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    void getUserById_found() throws Exception {
        User u = new User(1L, "Alice", "alice@example.com", "password123");
        when(userService.getUserById(1L)).thenReturn(Optional.of(u));

        mockMvc.perform(get("/users/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Alice"));
    }

    @Test
    void getUserById_notFound() throws Exception {
        when(userService.getUserById(5L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/users/5"))
                .andExpect(status().isNotFound());
    }

    @Test
    void createUser_success() throws Exception {
        User u = new User(null, "Charlie", "charlie@example.com", "password123");
        User saved = new User(3L, "Charlie", "charlie@example.com", "password123");
        when(userService.createUser(any(User.class))).thenReturn(saved);

        mockMvc.perform(post("/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(u)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(3));
    }

    @Test
    void createUser_validationFails() throws Exception {
        User invalid = new User(null, "", "invalid-email", "");

        mockMvc.perform(post("/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.name").exists())
                .andExpect(jsonPath("$.email").exists());
    }

    @Test
    void updateUser_notFound() throws Exception {
        User u = new User(null, "Updated", "updated@example.com", "updated123");
        when(userService.updateUser(eq(10L), any(User.class)))
                .thenThrow(new IllegalArgumentException("User not found with id: 10"));

        mockMvc.perform(put("/users/10")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(u)))
                .andExpect(status().isNotFound());
    }

    @Test
    void deleteUser_notFound() throws Exception {
        doThrow(new IllegalArgumentException("User not found with id: 4"))
                .when(userService).deleteUser(4L);

        mockMvc.perform(delete("/users/4"))
                .andExpect(status().isNotFound());
    }
}
