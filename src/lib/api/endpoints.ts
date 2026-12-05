import { json, request } from "./client";
export const authApi = {
  signup: (body: Record<string, unknown>) => request("/users/signup", json("POST", body), false),
  signin: (body: Record<string, unknown>) => request("/users/signin", json("POST", body), false),
  profile: () => request("/users/profile-data"),
  changePassword: (body: Record<string, unknown>) => request("/users/change-password", json("PATCH", body)),
  uploadPhoto: (file: File) => { const form = new FormData(); form.append("photo", file); return request("/users/upload-photo", { method: "PUT", body: form }); },
  suggestions: (page = 1, limit = 10) => request(`/users/suggestions?page=${page}&limit=${limit}`),
};
export const postsApi = {
  feed: (only = "all", page = 1, limit = 10) => request(`/posts/feed?only=${only}&page=${page}&limit=${limit}`),
  all: (page = 1, limit = 10) => request(`/posts?page=${page}&limit=${limit}`),
  create: (body: string, image?: File) => { const form = new FormData(); form.append("body", body); if (image) form.append("image", image); return request("/posts", { method: "POST", body: form }); },
  update: (id: string, body: Record<string, unknown>) => request(`/posts/${id}`, json("PUT", body)),
  like: (id: string) => request(`/posts/${id}/like`, json("PUT")),
  bookmark: (id: string) => request(`/posts/${id}/bookmark`, json("PUT")),
  share: (id: string, body?: string) => request(`/posts/${id}/share`, json("POST", body ? { body } : {})),
  likes: (id: string, page = 1, limit = 20) => request(`/posts/${id}/likes?page=${page}&limit=${limit}`),
  comments: (id: string, page = 1, limit = 20) => request(`/posts/${id}/comments?page=${page}&limit=${limit}`),
  addComment: (id: string, body: string) => request(`/posts/${id}/comments`, json("POST", { content: body })),
};
export const commentsApi = {
  replies: (postId: string, commentId: string, page = 1, limit = 20) => request(`/posts/${postId}/comments/${commentId}/replies?page=${page}&limit=${limit}`),
  addReply: (postId: string, commentId: string, content: string) => request(`/posts/${postId}/comments/${commentId}/replies`, json("POST", { content })),
  update: (postId: string, commentId: string, content: string) => request(`/posts/${postId}/comments/${commentId}`, json("PUT", { content })),
  remove: (postId: string, commentId: string) => request(`/posts/${postId}/comments/${commentId}`, { method: "DELETE" }),
  like: (postId: string, commentId: string) => request(`/posts/${postId}/comments/${commentId}/like`, json("PUT")),
};
export const notificationsApi = {
  list: (page = 1, limit = 20) => request(`/notifications?page=${page}&limit=${limit}`),
  unreadCount: () => request("/notifications/unread-count"),
  markRead: (id: string) => request(`/notifications/${id}/read`, json("PATCH")),
  markAllRead: () => request("/notifications/read-all", json("PATCH")),
};
