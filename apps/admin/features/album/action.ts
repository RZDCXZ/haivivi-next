"use server";

import { listAllAlbums } from "@repo/services/haivivi";

export async function listAllAlbumsAction() {
  return await listAllAlbums();
}
