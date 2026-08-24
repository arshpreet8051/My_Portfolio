/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.scdn.co" },        // Spotify album art
      { protocol: "https", hostname: "cdn.simpleicons.org" } // tech logos
    ]
  }
};

module.exports = nextConfig;
