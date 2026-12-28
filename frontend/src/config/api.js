const env = import.meta.env;
const apiBaseUrl = (env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

function resolveEndpoint(configuredEndpoint, fallbackPath) {
  const endpoint = configuredEndpoint?.trim() || fallbackPath;
  if (/^https?:\/\//i.test(endpoint)) return endpoint;

  const path = endpoint.replace(/^\/+/, "");
  return apiBaseUrl ? `${apiBaseUrl}/${path}` : `/${path}`;
}

export const API_ENDPOINTS = {
  github: resolveEndpoint(env.VITE_GITHUB_ENDPOINT, "/api/github"),
  leetcode: resolveEndpoint(env.VITE_LEETCODE_ENDPOINT, "/api/leetcode"),
  contact: resolveEndpoint(env.VITE_CONTACT_ENDPOINT, "/api/contact"),
  chat: resolveEndpoint(env.VITE_CHAT_ENDPOINT, "/api/chat"),
};

