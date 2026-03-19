export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode?: string;
  coordinates?: Coordinates;
}

export interface Company {
  name: string;
  department?: string;
  title?: string;
}

export interface Hair {
  color?: string;
  type?: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age: number;
  gender: string;
  email: string;
  username: string;
  phone?: string;
  birthDate?: string;
  bloodGroup?: string;
  image: string;
  address?: Address;
  company?: Company;
  university?: string;
  eyeColor?: string;
  hair?: Hair;
  weight?: number;
  height?: number;
  ip?: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}