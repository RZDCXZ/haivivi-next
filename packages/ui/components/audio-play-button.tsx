"use client";

import { type ReactNode, useCallback, useRef } from "react";

import { useSingleAudioPlaying } from "../hooks/use-single-audio-playing";
import { singleAudioStore } from "../lib/single-audio-store";
import { Button } from "./shadcn/button";

export type AudioPlayButtonProps = {
  /** 唯一标识，同一列表内不同项需不同 key */
  audioKey: string;
  /** 音频 URL，为空时不渲染按钮（除非 renderWhenNoUrl 为 true） */
  url: string | null | undefined;
  /** 悬停提示 */
  title?: string;
  /** 播放失败时的回调，可用来 toast */
  onPlayError?: (error: unknown) => void;
  /** 无 URL 时是否仍渲染按钮（禁用状态） */
  renderWhenNoUrl?: boolean;
  /** 播放中显示的图标 */
  playingIcon: ReactNode;
  /** 未播放时显示的图标 */
  idleIcon: ReactNode;
  /** 按钮 size，如 "icon-sm" 为 32px */
  size?: "icon" | "icon-sm" | "icon-lg";
  className?: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
};

/**
 * 单例音频播放按钮：全局同时只会有一个在播放，点击其他会暂停当前。
 */
export function AudioPlayButton({
  audioKey,
  url,
  title,
  onPlayError,
  renderWhenNoUrl = false,
  playingIcon,
  idleIcon,
  size = "icon-sm",
  className,
  variant = "ghost",
}: AudioPlayButtonProps) {
  const playing = useSingleAudioPlaying(url ? audioKey : null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = useCallback(() => {
    if (!url) {
      return;
    }

    if (playing) {
      singleAudioStore.stop(audioKey);
      return;
    }

    const existing = audioRef.current;
    if (existing) {
      singleAudioStore.play(audioKey, existing);
      existing.play().catch((e) => {
        singleAudioStore.stop(audioKey);
        onPlayError?.(e);
      });
      return;
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    singleAudioStore.play(audioKey, audio);
    audio.play().catch((e) => {
      singleAudioStore.stop(audioKey);
      audioRef.current = null;
      onPlayError?.(e);
    });
    audio.onended = () => {
      singleAudioStore.stop(audioKey);
      audioRef.current = null;
    };
  }, [audioKey, url, playing, onPlayError]);

  if (!(url || renderWhenNoUrl)) {
    return null;
  }

  return (
    <Button
      className={className}
      disabled={!url}
      onClick={togglePlay}
      size={size}
      title={title ?? (playing ? "停止" : "播放")}
      variant={variant}
    >
      {playing ? playingIcon : idleIcon}
    </Button>
  );
}
