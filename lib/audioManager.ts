"use client";

// Global Audio Manager to prevent overlapping sounds, stuttering, or duplicate autoplay
let openingAudioInstance: HTMLAudioElement | null = null;
let currentTrackAudioInstance: HTMLAudioElement | null = null;
let openingSoundSubscribers: Array<(isPlaying: boolean) => void> = [];

export function getOpeningAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!openingAudioInstance) {
    openingAudioInstance = new Audio("/music/opening_sound.mp3");
    openingAudioInstance.loop = true;
    openingAudioInstance.volume = 0.4;

    openingAudioInstance.addEventListener("play", () => {
      openingSoundSubscribers.forEach((cb) => cb(true));
    });
    openingAudioInstance.addEventListener("pause", () => {
      openingSoundSubscribers.forEach((cb) => cb(false));
    });
  }
  return openingAudioInstance;
}

export function subscribeOpeningSound(callback: (isPlaying: boolean) => void) {
  openingSoundSubscribers.push(callback);
  if (openingAudioInstance) {
    callback(!openingAudioInstance.paused);
  }
  return () => {
    openingSoundSubscribers = openingSoundSubscribers.filter((cb) => cb !== callback);
  };
}

export function toggleOpeningSound(): boolean {
  const audio = getOpeningAudio();
  if (!audio) return false;

  if (!audio.paused) {
    audio.pause();
    return false;
  } else {
    // If a music track is playing, pause it first
    if (currentTrackAudioInstance && !currentTrackAudioInstance.paused) {
      currentTrackAudioInstance.pause();
    }
    audio
      .play()
      .then(() => {})
      .catch((e) => console.warn("Audio autoplay policy:", e));
    return true;
  }
}

export function stopOpeningSound() {
  if (openingAudioInstance && !openingAudioInstance.paused) {
    openingAudioInstance.pause();
  }
}

export function setCurrentTrackAudio(audio: HTMLAudioElement | null) {
  if (currentTrackAudioInstance && currentTrackAudioInstance !== audio) {
    currentTrackAudioInstance.pause();
  }
  currentTrackAudioInstance = audio;
  if (audio) {
    stopOpeningSound();
  }
}
