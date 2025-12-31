type envType = "local" | "staging" | "live";

const env: envType = "local";

const apiConfig = {
  local: {
    BASE_URL: "https://echomeet-3wyb.onrender.com",
    IMAGE_URL: "https://echomeet-3wyb.onrender.com/",
    SOCKET_URL: "https://echomeet-3wyb.onrender.com",
    LIVE_URL: "https://api.example.com",

    TIMEOUT: 20000,
    RETRY: 3,
  },
  staging: {
    BASE_URL: "https://echomeet-3wyb.onrender.com",
    IMAGE_URL: "https://echomeet-3wyb.onrender.com/",
    SOCKET_URL: "https://echomeet-3wyb.onrender.com",
    LIVE_URL: "https://api.example.com",

    TIMEOUT: 20000,
    RETRY: 3,
  },
  live: {
    BASE_URL: "https://echomeet-3wyb.onrender.com",
    IMAGE_URL: "https://echomeet-3wyb.onrender.com/",
    SOCKET_URL: "https://echomeet-3wyb.onrender.com",
    LIVE_URL: "https://api.example.com",

    TIMEOUT: 20000,
    RETRY: 3,
  },
};

export default apiConfig[env];

// API endpoints
export const ENDPOINTS = {
  AUTH: {},
};
