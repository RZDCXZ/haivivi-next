"use client";

import { useSyncExternalStore } from "react";

import { singleAudioStore } from "../lib/single-audio-store";

/**
 * 判断当前 key 是否正在播放（需配合 singleAudioStore 使用）。
 */
export function useSingleAudioPlaying(key: string | null): boolean {
  const currentKey = useSyncExternalStore(
    singleAudioStore.subscribe.bind(singleAudioStore),
    singleAudioStore.getSnapshot.bind(singleAudioStore),
    singleAudioStore.getServerSnapshot.bind(singleAudioStore),
  );
  return key !== null && currentKey === key;
}
