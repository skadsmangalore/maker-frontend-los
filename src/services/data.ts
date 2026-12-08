
import type {
  Branch,
  MakerLoginRequest,
  MakerLoginResponse,
} from "../types/authTypes";

export const MOCK_BRANCHES: Branch[] = [
  {
    id: "BR001",
    branchCode: "HYD001",
    branchName: "Hyderabad Main Branch",
  },
  {
    id: "BR002",
    branchCode: "VJA001",
    branchName: "Vijayawada Branch",
  },
  {
    id: "BR003",
    branchCode: "BLR001",
    branchName: "Bangalore Branch",
  },
];

export const MOCK_MAKER_USERS = [
  {
    userId: "maker01",
    password: "Maker@123",
    id: "USR001",
    name: "Maker User",
    role: "MAKER" as const,
  },
];

export const mockMakerLogin = (
  request: MakerLoginRequest
): MakerLoginResponse => {
  const user = MOCK_MAKER_USERS.find(
    (item) =>
      item.userId === request.userId &&
      item.password === request.password
  );

  if (!user) {
    throw new Error("Invalid User ID or Password.");
  }

  const branch = MOCK_BRANCHES.find(
    (item) => item.id === request.branchId
  );

  if (!branch) {
    throw new Error("Please select a valid branch.");
  }

  return {
    success: true,
    message: "Login successful.",
    token: "mock-maker-token-12345",
    user: {
      id: user.id,
      userId: user.userId,
      name: user.name,
      role: user.role,
      branchId: branch.id,
      branchName: branch.branchName,
    },
  };
};
