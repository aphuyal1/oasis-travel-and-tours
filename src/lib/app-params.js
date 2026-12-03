import { getAccessToken } from "@base44/sdk";

const isNode = typeof window === "undefined";

const getAppParams = () => {
  if (!isNode && new URLSearchParams(window.location.search).get("clear_access_token") === "true") {
    window.localStorage.removeItem("base44_access_token");
    window.localStorage.removeItem("token");
  }
  return {
    appId: import.meta.env.VITE_BASE44_APP_ID,
    token: isNode ? null : getAccessToken(),
    functionsVersion: import.meta.env.VITE_BASE44_FUNCTIONS_VERSION,
    appBaseUrl: import.meta.env.VITE_BASE44_APP_BASE_URL,
  };
};

export const appParams = { ...getAppParams() };
