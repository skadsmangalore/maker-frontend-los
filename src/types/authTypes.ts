
export interface Branch {
  id: string;
  branchCode: string;
  branchName: string;
}

export interface MakerLoginRequest {
  userId: string;
  password: string;
  branchId: string;
}

export interface MakerLoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: string;
    userId: string;
    name: string;
    role: "MAKER";
    branchId: string;
    branchName: string;
  };
}
