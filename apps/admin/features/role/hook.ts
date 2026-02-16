"use client";

import useSWR from "swr";

import { listAllRolesAction } from "./action";

export function useAllRoles() {
  return useSWR("roles", () => listAllRolesAction());
}
