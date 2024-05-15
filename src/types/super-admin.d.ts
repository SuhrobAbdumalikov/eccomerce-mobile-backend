export interface SuperAdminRequest {
  body: {
    username: string;
    email: string;
    password: string;
  };
}

export interface SuperAdminResponse {
  success: boolean;
  message: string;
  reg_key: string;
}
