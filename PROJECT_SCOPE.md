# Scope based strictly on Route Posts API

Implemented UI/API wiring: signup, signin, profile data, profile photo upload, feed (all/following/me), create post with image, post like, bookmark, share, comment list/create, notifications list/mark read/mark all read, profile page.

API client methods also included for change password, user suggestions, post update, post likes, comment replies, comment update/delete/like. These are available in `src/lib/api/endpoints.ts` and can be wired into additional UI controls after confirming the exact request payloads from the official Postman collection.

No unrelated features or third-party backend are added.
