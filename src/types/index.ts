export type User = { _id?: string; id?: string; name?: string; username?: string; email?: string; photo?: string; image?: string; cover?: string; createdAt?: string };
export type Post = { _id: string; id?: string; body?: string; content?: string; image?: string; user?: User; owner?: User; createdAt?: string; likes?: unknown[]; comments?: unknown[]; shares?: number; isLiked?: boolean; isBookmarked?: boolean };
export type ApiResponse<T> = { success?: boolean; message?: string; data: T; meta?: { page?: number; limit?: number; total?: number; [key:string]: unknown } };
