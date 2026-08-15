const baseURL = process.env.NEXT_PUBLIC_API_URL || "";

const api = {
  get: (url: string, config?: RequestInit) =>
    fetch(`${baseURL}${url}`, { method: "GET", ...config }),

  post: (url: string, data?: any, config?: RequestInit) =>
    fetch(`${baseURL}${url}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...config?.headers },
      body: JSON.stringify(data),
      ...config,
    }),

  put: (url: string, data?: any, config?: RequestInit) =>
    fetch(`${baseURL}${url}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...config?.headers },
      body: JSON.stringify(data),
      ...config,
    }),

  delete: (url: string, config?: RequestInit) =>
    fetch(`${baseURL}${url}`, { method: "DELETE", ...config }),
};

export default api;