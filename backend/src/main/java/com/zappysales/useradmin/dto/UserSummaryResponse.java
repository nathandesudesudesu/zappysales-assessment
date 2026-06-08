package com.zappysales.useradmin.dto;

import com.zappysales.useradmin.model.User;

public class UserSummaryResponse {

    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private int addressCount;

    public static UserSummaryResponse from(User user) {
        UserSummaryResponse response = new UserSummaryResponse();
        response.id = user.getId();
        response.email = user.getEmail();
        response.firstName = user.getFirstName();
        response.lastName = user.getLastName();
        response.addressCount = user.getAddresses().size();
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

    public int getAddressCount() {
        return addressCount;
    }
}
