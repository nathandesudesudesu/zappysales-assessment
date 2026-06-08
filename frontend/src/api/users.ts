import { apiRequest } from './client';
import type {
  Address,
  AddressPayload,
  User,
  UserSummary,
  UserUpdatePayload,
} from './types';

export function fetchUsers(): Promise<UserSummary[]> {
  return apiRequest<UserSummary[]>('/users');
}

export function fetchUser(userId: number): Promise<User> {
  return apiRequest<User>(`/users/${userId}`);
}

export function createUser(payload: UserUpdatePayload): Promise<User> {
  return apiRequest<User>('/users', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateUser(
  userId: number,
  payload: UserUpdatePayload,
): Promise<User> {
  return apiRequest<User>(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function createAddress(
  userId: number,
  payload: AddressPayload,
): Promise<Address> {
  return apiRequest<Address>(`/users/${userId}/addresses`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateAddress(
  userId: number,
  addressId: number,
  payload: AddressPayload,
): Promise<Address> {
  return apiRequest<Address>(`/users/${userId}/addresses/${addressId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteAddress(userId: number, addressId: number): Promise<void> {
  return apiRequest<void>(`/users/${userId}/addresses/${addressId}`, {
    method: 'DELETE',
  });
}
