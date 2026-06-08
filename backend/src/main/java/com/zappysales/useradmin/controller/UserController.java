package com.zappysales.useradmin.controller;

import com.zappysales.useradmin.dto.AddressRequest;
import com.zappysales.useradmin.dto.AddressResponse;
import com.zappysales.useradmin.dto.UserResponse;
import com.zappysales.useradmin.dto.UserSummaryResponse;
import com.zappysales.useradmin.dto.UserUpdateRequest;
import com.zappysales.useradmin.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<UserSummaryResponse> getUsers() {
        return userService.getAllUsers();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse createUser(@Valid @RequestBody UserUpdateRequest request) {
        return userService.createUser(request);
    }

    @GetMapping("/{userId}")
    public UserResponse getUser(@PathVariable Long userId) {
        return userService.getUser(userId);
    }

    @PutMapping("/{userId}")
    public UserResponse updateUser(@PathVariable Long userId,
                                   @Valid @RequestBody UserUpdateRequest request) {
        return userService.updateUser(userId, request);
    }

    @PostMapping("/{userId}/addresses")
    @ResponseStatus(HttpStatus.CREATED)
    public AddressResponse addAddress(@PathVariable Long userId,
                                      @Valid @RequestBody AddressRequest request) {
        return userService.addAddress(userId, request);
    }

    @PutMapping("/{userId}/addresses/{addressId}")
    public AddressResponse updateAddress(@PathVariable Long userId,
                                         @PathVariable Long addressId,
                                         @Valid @RequestBody AddressRequest request) {
        return userService.updateAddress(userId, addressId, request);
    }

    @DeleteMapping("/{userId}/addresses/{addressId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAddress(@PathVariable Long userId, @PathVariable Long addressId) {
        userService.deleteAddress(userId, addressId);
    }
}
