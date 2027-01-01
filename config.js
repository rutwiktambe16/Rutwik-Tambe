/**
 * PORTFOLIO CONFIGURATION — RUTWIK TAMBE
 * -----------------------------------------------------------------------------
 * All 8 videos load from ./assets/videos/ with posters in ./assets/posters/.
 * Update email, linkedinUrl, and portraitSrc here before publishing.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Rutwik Tambe",
    title: "AI Artist & Creative Director",
    location: "Mumbai, India",
    availability: "Available for International Freelance",
    email: "rutwiktambe16@gmail.com",
    emailIsPlaceholder: false,
    linkedinUrl: "https://linkedin.com/in/rutwik-tambe",
    linkedinLabel: "linkedin.com/in/rutwik-tambe",
    linkedinIsPlaceholder: false,
    portraitSrc: "assets/about-portrait.jpg",
    portraitIsPlaceholder: false,
  },

  // Order matches the exact playback flow across the website
  works: [
    {
      id: "pujo-elo",
      category: "Pujo Elo",
      aspect: "16:9",
      posterSrc: "assets/posters/pujo-elo.jpg",
      videoSrc: "assets/videos/pujo-elo.mp4",
    },
    // AI Motion Graphics (Claude AI -> OTTplay -> Toing -> Atomic Habits)
    {
      id: "claude-ai",
      category: "AI Motion Graphics",
      title: "Claude AI",
      slot: "01",
      aspect: "16:9",
      glow: "rgba(218, 108, 66, 0.55)",
      caption: "An informative motion graphics film explaining a Claude AI feature in a simple visual way. Clean interface animation and clear storytelling make the feature easy to understand in seconds.",
      posterSrc: "assets/posters/claude-ai.jpg",
      videoSrc: "assets/videos/claude-ai.mp4",
    },
    {
      id: "ott-play",
      category: "AI Motion Graphics",
      title: "OTTplay",
      slot: "02",
      aspect: "16:9",
      glow: "rgba(164, 92, 255, 0.52)",
      caption: "A promotional motion graphics film for OTTplay, one platform for many OTTs. Bold colours, fast cuts and playful animation make entertainment feel simple and fun.",
      posterSrc: "assets/posters/ott-play.jpg",
      videoSrc: "assets/videos/ott-play.mp4",
    },
    {
      id: "toing",
      category: "AI Motion Graphics",
      title: "Toing",
      slot: "03",
      aspect: "16:9",
      glow: "rgba(255, 46, 136, 0.5)",
      caption: "A promotional film for the Toing delivery app, positioned as a more affordable choice than other delivery apps. Bright motion graphics and a playful tone make the value message quick, clear and fun.",
      posterSrc: "assets/posters/toing.jpg",
      videoSrc: "assets/videos/toing.mp4",
    },
    {
      id: "atomic-habits",
      category: "AI Motion Graphics",
      title: "Atomic Habits",
      slot: "04",
      aspect: "16:9",
      glow: "rgba(255, 145, 48, 0.55)",
      caption: "A motivational motion graphics film inspired by the book Atomic Habits. It explains why small habits matter and how tiny daily improvements can create big change over time.",
      posterSrc: "assets/posters/atomic-habits.jpg",
      videoSrc: "assets/videos/atomic-habits.mp4",
    },
    // AI Films
    {
      id: "ai-film-01",
      category: "AI Films",
      title: "The Midnight Stalkers",
      slot: "01",
      aspect: "9:16",
      posterSrc: "assets/posters/ai-film-01.jpg",
      videoSrc: "assets/videos/ai-film-01.mp4",
    },
    {
      id: "ai-film-02",
      category: "AI Films",
      title: "The Season's Stockpilers",
      slot: "02",
      aspect: "9:16",
      posterSrc: "assets/posters/ai-film-02.jpg",
      videoSrc: "assets/videos/ai-film-02.mp4",
    },
    // AI Ads
    {
      id: "perfume-ad",
      category: "AI Ads",
      title: "Denver Perfume",
      slot: "01",
      aspect: "9:16",
      posterSrc: "assets/posters/perfume-ad.jpg",
      videoSrc: "assets/videos/perfume-ad.mp4",
    },
  ],
};
