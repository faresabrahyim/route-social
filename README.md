# Route Social

A Next.js + TypeScript social app starter connected to the official Route Posts API.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000

## API
Base URL: `https://route-posts.routemisr.com`

The app uses the official API routes documented on the Route Posts website:
- Auth/users: signup, signin, profile-data, change-password, upload-photo, suggestions
- Posts/feed: feed filters, create/update, like, likes, bookmark, share
- Comments/replies: list/create/edit/delete/like and replies
- Notifications: list, unread count, mark one/all read

All requests go through `src/lib/api/client.ts` using native Fetch. The access token is stored in localStorage and sent as a Bearer token.

## Notes
- Route Posts is a free educational API playground and is not intended for production workloads.
- Some response payloads can have different nested shapes. The UI normalizes the common `data`, `posts`, and array forms; check the official Postman documentation if your account's response differs.
- Confirm exact request body field names against the linked official Postman docs if the API returns a validation error. The documented endpoints are centralized in `src/lib/api/endpoints.ts`.
