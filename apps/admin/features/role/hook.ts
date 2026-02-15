"use client";

import useSWR from "swr";

import { listRolesAction } from "./action";

export function useRoles() {
  return useSWR("roles", () => listRolesAction());
}
