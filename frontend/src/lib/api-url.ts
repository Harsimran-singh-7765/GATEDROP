const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/** Use the configured API host, mapping localhost to the current LAN host for other devices. */
export function getApiUrl() {
  if (typeof window === "undefined") return configuredApiUrl;

  try {
    const apiUrl = new URL(configuredApiUrl, window.location.origin);
    const isLoopback = apiUrl.hostname === "localhost" || apiUrl.hostname === "127.0.0.1";
    const isRemoteBrowser = window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1";

    if (isLoopback && isRemoteBrowser) apiUrl.hostname = window.location.hostname;
    return apiUrl.origin;
  } catch {
    return configuredApiUrl;
  }
}
