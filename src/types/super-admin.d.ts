export interface SuperAdminRequest {
  full_name: string;
  email: string;
  password: string;
  reg_key: string;
  role?: string;
}

export interface SuperAdminResponse {
  success: boolean;
  message: string;
}
