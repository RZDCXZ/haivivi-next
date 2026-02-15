"use client";

import { z } from "zod";
import { zhCN } from "zod/locales";

z.config(zhCN());

export function ZodLocaleInit() {
  return null;
}
