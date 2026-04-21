const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "http://localhost:5000/api";

type RequestOptions = RequestInit & {
  token?: string | null;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { token, headers, body, ...rest } = options;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(headers || {}),
      },
      body,
    });
  } catch (error) {
    const message = error instanceof Error && /fetch/i.test(error.message)
      ? `Unable to reach the ModelConnect server at ${API_BASE_URL}. Start the backend and check VITE_API_URL/CORS.`
      : "Network error. Please try again.";
    throw new Error(message);
  }

  let payload: any = null;
  const contentType = response.headers.get("content-type");
  if (contentType?.includes("application/json")) {
    payload = await response.json();
  } else {
    payload = await response.text();
  }

  if (!response.ok) {
    throw new Error(payload?.message || "Something went wrong");
  }

  return payload as T;
}

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "model" | "client" | "admin";
  avatar?: string;
  phone?: string;
  isVerified?: boolean;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

export type DashboardSummary = {
  user: AuthUser;
  stats: {
    applications: number;
    opportunities: number;
    portfolio: number;
    saved: number;
    profileCompletion: number;
  };
  modelProfile?: {
    fullName?: string;
    city?: string;
    bio?: string;
    heightCm?: number;
    profileImageUrl?: string;
    categories?: string[];
  } | null;
  clientProfile?: {
    companyName?: string;
    businessType?: string;
    location?: string;
  } | null;
};

export type OpportunityRecord = {
  _id: string;
  title: string;
  category?: string;
  description: string;
  location?: string;
  budgetMin?: number;
  budgetMax?: number;
  currency: string;
  applicationDeadline?: string;
  shootDate?: string;
  projectType: string;
  status: string;
  createdAt: string;
};

export type ModelRecord = {
  _id: string;
  fullName: string;
  city?: string;
  categories?: string[];
  experienceLevel?: string;
  profileImageUrl?: string;
  heightCm?: number;
};

export type LearningVideo = {
  title: string;
  url: string;
  embedUrl?: string;
  whyWatch: string;
};

export type LearningTopic = {
  slug: string;
  title: string;
  description: string;
  level: string;
  duration: string;
  modules: string[];
  checklist: string[];
  videos: LearningVideo[];
};

export const api = {
  register: (payload: { name: string; email: string; password: string; role: "model" | "client" }) =>
    request<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify(payload) }),

  login: (payload: { email: string; password: string }) =>
    request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify(payload) }),

  forgotPassword: (payload: { email: string }) =>
    request<{ message: string }>("/auth/forgot-password", { method: "POST", body: JSON.stringify(payload) }),

  resetPassword: (payload: { password: string }, token: string) =>
    request<{ message: string }>("/auth/reset-password", { method: "POST", token, body: JSON.stringify(payload) }),

  me: (token: string) =>
    request<{ user: AuthUser }>("/auth/me", { method: "GET", token }),

  dashboardSummary: (token: string) =>
    request<DashboardSummary>("/dashboard/summary", { method: "GET", token }),

  getModels: (params: { q?: string; city?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.q) qs.set("q", params.q);
    if (params.city) qs.set("city", params.city);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return request<{ items: ModelRecord[] }>(`/model-profiles${suffix}`, { method: "GET" });
  },

  getOpportunities: (params: { q?: string; location?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.q) qs.set("q", params.q);
    if (params.location) qs.set("location", params.location);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return request<{ items: OpportunityRecord[] }>(`/opportunities${suffix}`, { method: "GET" });
  },

  getLearningTopics: () =>
    request<{ items: LearningTopic[] }>("/learning", { method: "GET" }),
};

export { API_BASE_URL };
