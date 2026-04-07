package com.tass.controller;

import com.tass.entity.User;
import com.tass.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

    private final UserService userService;

    /**
     * GET all users
     * Request: GET /api/users
     * Response: 200 OK with list of users
     */
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        log.info("GET request: /users");
        List<User> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    /**
     * GET user by ID
     * Request: GET /api/users/{id}
     * Response: 200 OK with user object or 404 NOT FOUND
     */
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        log.info("GET request: /users/{}", id);
        return userService.getUserById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * POST - Create a new user
     * Request: POST /api/users
     * Body: { "name": "John Doe", "email": "john@example.com" }
     * Response: 201 CREATED with created user object
     */
    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody @jakarta.validation.Valid User user) {
        log.info("POST request: /users with name: {}, email: {}", user.getName(), user.getEmail());
        try {
            User createdUser = userService.createUser(user);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (IllegalArgumentException e) {
            log.error("Error creating user: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * PUT - Update an existing user
     * Request: PUT /api/users/{id}
     * Body: { "name": "Jane Doe", "email": "jane@example.com" }
     * Response: 200 OK with updated user object or 404 NOT FOUND
     */
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody @jakarta.validation.Valid User userDetails) {
        log.info("PUT request: /users/{}", id);
        try {
            User updatedUser = userService.updateUser(id, userDetails);
            return ResponseEntity.ok(updatedUser);
        } catch (IllegalArgumentException e) {
            log.error("Error updating user: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * DELETE - Delete a user
     * Request: DELETE /api/users/{id}
     * Response: 204 NO CONTENT or 404 NOT FOUND
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        log.info("DELETE request: /users/{}", id);
        try {
            userService.deleteUser(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException e) {
            log.error("Error deleting user: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

}
