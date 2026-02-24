/**
 * 全局单例音频 store：同一时刻只允许一个音频在播放。
 * 用于列表中有多个「播放」按钮时，点击新的会暂停当前播放。
 */
export const singleAudioStore = {
  currentKey: null as string | null,
  currentAudio: null as HTMLAudioElement | null,
  listeners: new Set<() => void>(),

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },

  getSnapshot() {
    return this.currentKey;
  },

  getServerSnapshot() {
    return null as string | null;
  },

  play(key: string, audio: HTMLAudioElement) {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }
    this.currentKey = key;
    this.currentAudio = audio;
    this.emit();
  },

  stop(key: string) {
    if (this.currentKey !== key) return;
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }
    this.currentKey = null;
    this.currentAudio = null;
    this.emit();
  },

  emit() {
    for (const l of this.listeners) {
      l();
    }
  },
};
