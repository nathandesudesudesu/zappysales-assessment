export interface UserSummary {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  addressCount: number;
}

export interface Address {
  id: number;
  label: string;
  streetLine1: string;
  streetLine2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface User extends Omit<UserSummary, 'addressCount'> {
  addresses: Address[];
}

export interface UserUpdatePayload {
  email: string;
  firstName: string;
  lastName: string;
}

export interface AddressPayload {
  label: string;
  streetLine1: string;
  streetLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
}
