export const APP_CONFIG = {
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api",
  storageKey:
    import.meta.env.VITE_SESSION_STORAGE_KEY ?? "treasure-hunter-session-id",
};
