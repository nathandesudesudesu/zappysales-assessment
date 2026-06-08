package com.zappysales.useradmin.dto;

import com.zappysales.useradmin.model.User;

import java.util.List;

public class UserResponse {

    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private List<AddressResponse> addresses;

    public static UserResponse from(User user) {
        UserResponse response = new UserResponse();
        response.id = user.getId();
        response.email = user.getEmail();
        response.firstName = user.getFirstName();
        response.lastName = user.getLastName();
        response.addresses = user.getAddresses().stream()
                .map(AddressResponse::from)
                .toList();
        return response;
    }

    public Long getId() {
        return id;
    }

    public String getEmail() {
        return email;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public List<AddressResponse> getAddresses() {
        return addresses;
    }
}
