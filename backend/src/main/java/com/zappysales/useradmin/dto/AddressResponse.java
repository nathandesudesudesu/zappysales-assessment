package com.zappysales.useradmin.dto;

import com.zappysales.useradmin.model.Address;

public class AddressResponse {

    private Long id;
    private String label;
    private String streetLine1;
    private String streetLine2;
    private String city;
    private String state;
    private String postalCode;
    private String country;

    public static AddressResponse from(Address address) {
        AddressResponse response = new AddressResponse();
        response.id = address.getId();
        response.label = address.getLabel();
        response.streetLine1 = address.getStreetLine1();
        response.streetLine2 = address.getStreetLine2();
        response.city = address.getCity();
        response.state = address.getState();
        response.postalCode = address.getPostalCode();
        response.country = address.getCountry();
        return response;
    }

    public Long getId() {
        return id;
    }

    public String getLabel() {
        return label;
    }

    public String getStreetLine1() {
        return streetLine1;
    }

    public String getStreetLine2() {
        return streetLine2;
    }

    public String getCity() {
        return city;
    }

    public String getState() {
        return state;
    }

    public String getPostalCode() {
        return postalCode;
    }

    public String getCountry() {
        return country;
    }
}
