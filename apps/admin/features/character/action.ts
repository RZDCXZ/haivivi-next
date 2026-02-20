"use server";

import { listAllCharacters } from "@repo/services/haivivi";

export async function listAllCharactersAction() {
  return await listAllCharacters();
}
