import { NextResponse } from "next/server";

/**
 * ---------------------------------------------------------------------------
 * WIRING UP REAL "NOW PLAYING" DATA
 * ---------------------------------------------------------------------------
 * Spotify's currently-playing endpoint needs an OAuth access token tied to
 * YOUR account, refreshed server-side — it can't be done safely from the
 * browser alone. One-time setup:
 *
 * 1. Create an app at https://developer.spotify.com/dashboard
 * 2. Get a one-time refresh token via the Authorization Code flow, scope:
 *    user-read-currently-playing user-read-playback-state
 * 3. Add to .env.local (never commit this file):
 *      SPOTIFY_CLIENT_ID=...
 *      SPOTIFY_CLIENT_SECRET=...
 *      SPOTIFY_REFRESH_TOKEN=...
 * 4. Uncomment the implementation below.
 *
 * Until then, this route returns `null` and the widget on the page falls
 * back to the mock track defined in lib/spotify.ts.
 * ---------------------------------------------------------------------------
 */

export async function GET() {
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } =
    process.env;

  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
    return NextResponse.json({ configured: false, track: null });
  }

  try {
    // 1. Exchange the refresh token for a short-lived access token.
    const basic = Buffer.from(
      `${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`
    ).toString("base64");

    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: SPOTIFY_REFRESH_TOKEN
      })
    });
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      return NextResponse.json({ configured: true, track: null });
    }

    // 2. Fetch what's currently playing.
    const nowRes = await fetch(
      "https://api.spotify.com/v1/me/player/currently-playing",
      { headers: { Authorization: `Bearer ${tokenData.access_token}` } }
    );

    if (nowRes.status === 204 || nowRes.status > 400) {
      return NextResponse.json({ configured: true, track: null });
    }

    const data = await nowRes.json();
    const track = {
      isPlaying: data.is_playing,
      title: data.item?.name ?? "Unknown",
      artist: data.item?.artists?.map((a: any) => a.name).join(", ") ?? "",
      albumArt: data.item?.album?.images?.[0]?.url ?? "",
      previewUrl: data.item?.preview_url ?? undefined,
      progressMs: data.progress_ms ?? 0,
      durationMs: data.item?.duration_ms ?? 0
    };

    return NextResponse.json({ configured: true, track });
  } catch (err) {
    console.error("Spotify now-playing fetch failed:", err);
    return NextResponse.json({ configured: true, track: null });
  }
}
