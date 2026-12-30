# Coffee Recipes

A demo project for people who love coffee. It shows what a drink is made of and how to make it at home, step by step.

**Live demo:** https://coffee-recipes-nextjs.vercel.app

![Five coffee drinks in glasses with layers of espresso, milk and foam](./public/og-image.png)

## Features

- Pick a drink and see how much espresso, milk and foam goes into it
- Browse recipes page by page and search them by name
- Log in with Google and save favorite recipes
- Add your own recipes with a photo, up to 5 per day
- Edit and delete recipes as an admin
- Light and dark theme, mobile layout

## Technologies

- Next.js (App Router), React, TypeScript
- Prisma and PostgreSQL (Supabase)
- NextAuth.js with Google sign-in and database sessions
- AWS S3 for photos
- React Hook Form, CSS Modules
- Vitest for unit tests
- Vercel for hosting

## Security

- The server checks every form itself and does not rely on the browser
- The type of an uploaded photo is detected from its content, not from its name
- Only admins can edit and delete recipes, and the server checks this on every request
- Security headers do not let other sites show this one in a frame
