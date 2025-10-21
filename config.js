// AnimeVerse API Configuration
// This file contains configuration settings for the APIs used in the website

const CONFIG = {
  // Jikan API (MyAnimeList) - No API key required
  JIKAN_API: {
    BASE_URL: "https://api.jikan.moe/v4",
    RATE_LIMIT: 60, // requests per minute
    TIMEOUT: 10000, // 10 seconds
  },

  // YouTube API - Requires API key
  YOUTUBE_API: {
    BASE_URL: "https://www.googleapis.com/youtube/v3",
    API_KEY: "YOUR_YOUTUBE_API_KEY_HERE", // Replace with your actual API key
    QUOTA_LIMIT: 10000, // requests per day
  },

  // Website Settings
  WEBSITE: {
    ANIME_PER_PAGE: 8,
    SEARCH_DELAY: 500, // milliseconds
    CACHE_DURATION: 300000, // 5 minutes in milliseconds
  },
};

// Instructions for setting up YouTube API:
/*
1. Go to Google Cloud Console: https://console.cloud.google.com/
2. Create a new project or select an existing one
3. Enable the YouTube Data API v3
4. Create credentials (API Key)
5. Replace 'YOUR_YOUTUBE_API_KEY_HERE' with your actual API key
6. (Optional) Restrict the API key to YouTube Data API v3 for security

Note: YouTube API has a daily quota limit. For development, you can use it without restrictions,
but for production, consider implementing proper quota management.
*/

// Export configuration
if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
} else {
  window.CONFIG = CONFIG;
}
