package com.zappysales.useradmin.service;

import com.zappysales.useradmin.dto.AddressRequest;
import com.zappysales.useradmin.dto.AddressResponse;
import com.zappysales.useradmin.dto.UserResponse;
import com.zappysales.useradmin.dto.UserSummaryResponse;
import com.zappysales.useradmin.dto.UserUpdateRequest;
import com.zappysales.useradmin.exception.ResourceNotFoundException;
import com.zappysales.useradmin.model.Address;
import com.zappysales.useradmin.model.User;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class UserService {

    private final ConcurrentHashMap<Long, User> users = new ConcurrentHashMap<>();
    private final AtomicLong userIdSequence = new AtomicLong();
    private final AtomicLong addressIdSequence = new AtomicLong();

    @PostConstruct
    void seedData() {
        persistUser("alice.chen@example.com", "Alice", "Chen", List.of(
                address("Home", "742 Evergreen Terrace", null, "Springfield", "IL", "62704", "USA"),
                address("Work", "100 Market Street", "Suite 400", "San Francisco", "CA", "94105", "USA")
        ));
        persistUser("marcus.johnson@example.com", "Marcus", "Johnson", List.of(
                address("Home", "18 Oak Lane", null, "Austin", "TX", "73301", "USA")
        ));
        persistUser("priya.patel@example.com", "Priya", "Patel", List.of(
                address("Home", "22 Lotus Court", "Apt 3B", "Seattle", "WA", "98101", "USA"),
                address("Billing", "500 Pine Street", null, "Seattle", "WA", "98101", "USA"),
                address("Work", "1200 Innovation Drive", null, "Bellevue", "WA", "98004", "USA")
        ));
        persistUser("diego.martinez@example.com", "Diego", "Martinez", List.of(
                address("Home", "9 Calle Mayor", null, "Miami", "FL", "33101", "USA")
        ));
        persistUser("nina.kowalski@example.com", "Nina", "Kowalski", List.of());
    }

    public List<UserSummaryResponse> getAllUsers() {
        return users.values().stream()
                .sorted(Comparator.comparing(User::getId))
                .map(UserSummaryResponse::from)
                .toList();
    }

    public UserResponse getUser(Long userId) {
        return UserResponse.from(findUser(userId));
    }

    public UserResponse createUser(UserUpdateRequest request) {
        return persistUser(
                request.getEmail(),
                request.getFirstName(),
                request.getLastName(),
                List.of()
        );
    }

    public UserResponse updateUser(Long userId, UserUpdateRequest request) {
        User user = findUser(userId);
        user.setEmail(request.getEmail());
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        return UserResponse.from(user);
    }

    public AddressResponse addAddress(Long userId, AddressRequest request) {
        User user = findUser(userId);
        Address address = toAddress(request);
        address.setId(addressIdSequence.incrementAndGet());
        user.getAddresses().add(address);
        return AddressResponse.from(address);
    }

    public AddressResponse updateAddress(Long userId, Long addressId, AddressRequest request) {
        User user = findUser(userId);
        Address address = findAddress(user, addressId);
        applyAddressFields(address, request);
        return AddressResponse.from(address);
    }

    public void deleteAddress(Long userId, Long addressId) {
        User user = findUser(userId);
        Address address = findAddress(user, addressId);
        user.getAddresses().remove(address);
    }

    private UserResponse persistUser(String email, String firstName, String lastName, List<Address> addresses) {
        Long userId = userIdSequence.incrementAndGet();
        List<Address> seededAddresses = new ArrayList<>();
        for (Address template : addresses) {
            Address address = new Address(
                    addressIdSequence.incrementAndGet(),
                    template.getLabel(),
                    template.getStreetLine1(),
                    template.getStreetLine2(),
                    template.getCity(),
                    template.getState(),
                    template.getPostalCode(),
                    template.getCountry()
            );
            seededAddresses.add(address);
        }
        User user = new User(userId, email, firstName, lastName, seededAddresses);
        users.put(userId, user);
        return UserResponse.from(user);
    }

    private Address address(String label, String streetLine1, String streetLine2,
                            String city, String state, String postalCode, String country) {
        return new Address(null, label, streetLine1, streetLine2, city, state, postalCode, country);
    }

    private User findUser(Long userId) {
        User user = users.get(userId);
        if (user == null) {
            throw new ResourceNotFoundException("User not found: " + userId);
        }
        return user;
    }

    private Address findAddress(User user, Long addressId) {
        return user.getAddresses().stream()
                .filter(address -> address.getId().equals(addressId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Address not found: " + addressId + " for user: " + user.getId()));
    }

    private Address toAddress(AddressRequest request) {
        Address address = new Address();
        applyAddressFields(address, request);
        return address;
    }

    private void applyAddressFields(Address address, AddressRequest request) {
        address.setLabel(request.getLabel());
        address.setStreetLine1(request.getStreetLine1());
        address.setStreetLine2(request.getStreetLine2());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPostalCode(request.getPostalCode());
        address.setCountry(request.getCountry());
    }
}
