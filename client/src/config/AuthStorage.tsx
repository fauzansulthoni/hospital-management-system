import { jwtDecode } from "jwt-decode";

export const AuthStorage = {
  setToken: (token: string, remember: boolean) => {
    localStorage.setItem("rememberMe", remember ? "true" : "false");
    remember
      ? localStorage.setItem("authToken", token)
      : sessionStorage.setItem("authToken", token);
  },
  getToken: () =>
    localStorage.getItem("authToken") || sessionStorage.getItem("authToken"),
  clearToken: () => {
    localStorage.removeItem("authToken");
    sessionStorage.removeItem("authToken");
    localStorage.removeItem("rememberMe");
  },
  checkAuthToken: () => {
    const token = AuthStorage.getToken();
    const currentTime = Math.floor(Date.now() / 1000);
    if (token) {
      const decoded = jwtDecode(token);
      if (decoded.exp && decoded.exp > currentTime) {
        return token; // ✅ valid token
      }
    }
    return null;
  },
};
