
import type {
  Branch,
  MakerLoginRequest,
  MakerLoginResponse,
} from "../types/authTypes";

import {
  MOCK_BRANCHES,
  mockMakerLogin,
} from "./data";

// GET: Fetch available branches
export const getMakerBranches = async (): Promise<Branch[]> => {
  return [...MOCK_BRANCHES];
};

// POST: Maker login
export const loginMaker = async (
  request: MakerLoginRequest
): Promise<MakerLoginResponse> => {
  return mockMakerLogin(request);
};
