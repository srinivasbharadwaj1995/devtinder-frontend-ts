# DevTinder Frontend

Web app for DevTinder, a "Tinder for developers": browse developer profiles, swipe on the ones you like, and connect when the interest is mutual.

Built with Next.js, TypeScript, Tailwind CSS and Redux Toolkit. It talks to the [DevTinder backend](https://github.com/srinivasbharadwaj1995/devTinder-backend), a Node.js, Express and MongoDB REST API.

**Status:** all core features work locally. Deployment is next.

## Features

- **Sign up, log in and log out**, with the session kept in an HTTP-only cookie
- **Swipe feed:** drag a card right for interested or left to pass, or use the arrow keys or buttons
- **Requests:** accept or reject developers who are interested in you, with a count in the navbar
- **Connections:** everyone you have matched with
- **Profile editor** with a live preview of the card others see
- **Protected pages:** logged-out visitors are sent to the login page, and logged-in users skip the landing, login and signup pages
- Custom 404 and error pages, and loading, empty and error states on every page
- Works on desktop and mobile, including touch swiping

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| State management | Redux Toolkit and React Redux |
| HTTP client | Axios |

## How it works

### Authentication
The backend sets the login token in an **HTTP-only cookie**, so JavaScript in the browser can never read it. That protects it from XSS attacks.

Because of that, the app can't check the cookie itself. On every page load it asks the backend who is logged in (`GET /user/profile`) and keeps the answer in Redux. All requests go to `/api` on the same site, and Next.js forwards them to the backend (see `next.config.ts`). To the browser, the page and the API are one site, so the cookie works even when the frontend and backend are hosted on different domains, and no CORS setup is needed.

Page guards only improve the experience. The real protection is on the backend, which checks the token on every request.

### State
Redux holds only data that several components share:

| Slice | Holds | Used by |
|---|---|---|
| `user` | The logged-in user | Navbar, guards, profile |
| `feed` | Developers waiting to be swiped | Feed |
| `requests` | Pending requests | Requests page and the navbar count |

Data used by a single page, like the connections list, stays in that component's state.

### Server and Client Components
Pages and layouts are Server Components. Only the parts that need state or events, such as forms, the swipe card and the navbar links, are Client Components marked with `"use client"`. This keeps the JavaScript sent to the browser small.

### Swiping
The swipe card is built from scratch with pointer events and CSS transforms, without an animation library. The same code handles mouse, touch and pen. If a request fails, the card returns so nobody is lost.

## Project structure

```
src/
├── app/                   Routes: each folder with a page.tsx is a URL
│   ├── layout.tsx         Shared frame: Redux provider and navbar
│   ├── page.tsx           Landing page
│   ├── login/ signup/     Auth forms
│   ├── feed/              Swipe feed
│   ├── requests/          Pending requests
│   ├── connections/       Matches
│   ├── profile/           Profile editor
│   ├── not-found.tsx      404 page
│   └── error.tsx          Error page
├── components/            Reusable UI: navbar, cards, guards
└── lib/
    ├── api.ts             Axios instance and error messages
    ├── store.ts           Redux store
    ├── hooks.ts           Typed Redux hooks
    └── features/          Redux slices
```

## Run locally

You need Node.js 20.19 or later, and the [backend](https://github.com/srinivasbharadwaj1995/devTinder-backend) running on port 3000.

```bash
git clone <this repository>
cd devtinder-frontend-ts
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

| Variable | Description |
|---|---|
| `BACKEND_URL` | Backend address that `/api` requests are forwarded to. It is only used on the server. |

For test data, run `npm run seed` in the backend to add 20 sample developers.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

## Roadmap

- [x] Authentication and protected pages
- [x] Swipe feed
- [x] Requests and connections
- [x] Profile editor
- [ ] Deployment
- [ ] Chat between connections
- [ ] Automated tests
