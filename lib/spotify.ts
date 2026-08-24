export type NowPlaying = {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumArt: string;
  previewUrl?: string;
  progressMs?: number;
  durationMs?: number;
};

// Shown as the default audio stream track, linked directly to /music/opening_sound.mp3
export const mockTrack: NowPlaying = {
  isPlaying: false,
  title: "Opening Sound",
  artist: "Arshpreet Singh · Audio Stream",
  albumArt: "/avatar/avatar-desk.png",
  previewUrl: "/music/opening_sound.mp3",
  progressMs: 0,
  durationMs: 34000
};

/**
 * Samples a downscaled version of the given image and returns its
 * average RGB color as an "r, g, b" string, for use in CSS.
 * Requires the image to be served with permissive CORS (Spotify's
 * i.scdn.co images are), or extraction silently falls back to `fallback`.
 */
export function extractDominantColor(
  imgEl: HTMLImageElement,
  fallback = "110, 107, 244"
): string {
  try {
    const canvas = document.createElement("canvas");
    const size = 16;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return fallback;

    ctx.drawImage(imgEl, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    let r = 0,
      g = 0,
      b = 0,
      count = 0;
    for (let i = 0; i < data.length; i += 4) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count++;
    }
    r = Math.round(r / count);
    g = Math.round(g / count);
    b = Math.round(b / count);
    return `${r}, ${g}, ${b}`;
  } catch {
    // Canvas read fails on cross-origin images without CORS headers —
    // fail quietly and keep the default accent color.
    return fallback;
  }
}
