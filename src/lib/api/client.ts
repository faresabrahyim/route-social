export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://route-posts.routemisr.com";
export const TOKEN_KEY = "route-social-token";
export class ApiError extends Error { constructor(message: string, public status = 0) { super(message); this.name = "ApiError"; } }
export function getToken() { if (typeof window === "undefined") return null; return localStorage.getItem(TOKEN_KEY); }
export function saveToken(token: string) { localStorage.setItem(TOKEN_KEY, token); }
export function clearToken() { localStorage.removeItem(TOKEN_KEY); }
export async function request<T = any>(path: string, options: RequestInit = {}, auth = true): Promise<T> {
  const headers = new Headers(options.headers);
  const token = getToken();
  if (auth && token) headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  let response: Response;
  try { response = await fetch(`${API_URL}${path}`, { ...options, headers, cache: "no-store" }); }
  catch { throw new ApiError("تعذر الاتصال بالسيرفر. تأكد من الإنترنت وحاول مرة أخرى."); }
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success === false) throw new ApiError(result?.message || `Request failed (${response.status})`, response.status);
  return result as T;
}
export const json = (method: string, body?: unknown): RequestInit => ({ method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
