export interface RegisterRequest {
  full_name: string;
  email: string;
  password: string;
  phone?: string;
  city?: string;
  location?: string;
  avatar?: string;
  gender?: string;
  birthday?: string;
  role?: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
}
