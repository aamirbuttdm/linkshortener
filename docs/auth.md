# Authentication

All authentication in this app is handled exclusively by **Clerk**. No other auth methods, libraries, or custom implementations should ever be used.

## Rules

- **Clerk only.** Never use NextAuth, custom JWT, sessions, or any other auth mechanism.
- **Sign in and sign up must always launch as a Clerk modal** — never redirect to a dedicated sign-in/sign-up page.
- **`/dashboard` is a protected route.** Users must be logged in to access it. Unauthenticated users must be redirected to the homepage (or Clerk's sign-in modal).
- **Redirect logged-in users away from `/`.** If an authenticated user visits the homepage, redirect them to `/dashboard`.

## Implementation Guidelines

- Use Clerk's `<SignInButton mode="modal">` and `<SignUpButton mode="modal">` for all auth triggers.
- Use Clerk middleware (`clerkMiddleware`) in `middleware.ts` to protect routes and handle redirects.
- Use `auth()` or `currentUser()` from `@clerk/nextjs/server` for server-side auth checks.
- Use `useAuth()` or `useUser()` from `@clerk/nextjs` for client-side auth state.
- Never store or manage user sessions manually.

## Route Behaviour Summary

| Route        | Unauthenticated                 | Authenticated            |
| ------------ | ------------------------------- | ------------------------ |
| `/`          | Show homepage                   | Redirect to `/dashboard` |
| `/dashboard` | Redirect to `/` (sign-in modal) | Allow access             |
