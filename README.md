# Strikebull MMA Club — Frontend

Official website for Strikebull MMA Club in Chur, Switzerland. A responsive, German-language public website for discovering MMA training, exploring membership options and submitting training or contact enquiries.

- **Live website:** [strikebull.ch](https://strikebull.ch)
- **Backend API:** [api.strikebull.ch](https://api.strikebull.ch)
- **Backend repository:** [strikebull-backend](https://github.com/Narenzy/strikebull-backend)

## Features

- Responsive landing page with club information, training programmes, benefits, team, schedule and membership pricing.
- Free trial, membership and general contact enquiries through a shared contact form.
- Client-side validation, email confirmation, submission feedback and loading states.
- Responsive WebP imagery, component-scoped CSS and animations respecting reduced-motion preferences.
- Google Maps integration loaded only after explicit user interaction.
- Dedicated club information and legal pages.
- Search engine metadata, canonical URLs, JSON-LD, sitemap, robots.txt, favicons and social sharing images.
- Static production export deployed on Render.

## Technology stack

| Technology | Purpose |
| --- | --- |
| Next.js 16.4.6 | App Router, static rendering, metadata and build pipeline |
| React 19.3 | UI components and client-side interactivity |
| TypeScript 5 | Typed components, data models and API payloads |
| CSS Modules / modern-normalize | Scoped styling and browser normalization |
| Motion | UI animations and reduced-motion support |
| Zustand | Shared enquiry type and selected membership state |
| React Hook Form / Yup | Form state and validation |
| Sonner / react-loader-spinner | Submission notifications and loading feedback |
| ESLint 9 | Next.js and TypeScript linting |
| Render | Static frontend hosting |

## Architecture

The frontend is statically generated at build time. Interactive components run in the browser and communicate directly with the separate Express API. Database access, server-side validation and email delivery remain backend responsibilities.

```mermaid
flowchart TD
    U[Visitor] --> F[Next.js static frontend]
    F --> S[Contact form and Zustand state]
    S -->|POST /contacts| B[Express API]
    B --> D[(MongoDB)]
    B --> E[Email delivery via Brevo]
```

There is no frontend application server, database connection or email credential requirement in production.

## Project structure

```text
app/
  (public)/          Public pages and shared header/footer layout
    agb/             Club terms page
    datenschutz/     Privacy policy
    hausordnung/     House rules
    impressum/       Legal notice
    more-info/       Extended club information
    page.tsx         Homepage
  layout.tsx         Root layout, fonts and metadata
  globals.css        Global styles
  robots.ts          Crawler directives
  sitemap.ts         Sitemap generation
  error.tsx          Error boundary
  loading.tsx        Loading UI
  not-found.tsx      Custom 404 page
components/          Feature components and CSS Modules
lib/
  api/               HTTP API client
  data/              Schedule, pricing, team, legal and structured data
  store/             Zustand contact request state
  validation/        Yup contact form schema
public/              Images, SVG assets and static resources
types/               Shared TypeScript types
next.config.ts       Static export configuration
```

## Getting started

### Prerequisites

- Node.js 24 LTS recommended to match the deployed environment.
- npm.
- A running instance of the [backend](https://github.com/Narenzy/strikebull-backend) for contact form integration.

```bash
git clone https://github.com/Narenzy/strikebull-frontend.git
cd strikebull-frontend
npm ci
```

Create a `.env.local` file in the project root:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5003
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Make sure the backend CORS configuration permits the actual frontend origin used for local development.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | Base URL of the backend API, without a trailing slash |

For production:

```dotenv
NEXT_PUBLIC_API_URL=https://api.strikebull.ch
```

The variable is public and embedded into the client bundle at build time. Rebuild and redeploy after changing it. Never store database credentials, SMTP credentials or administrative API keys in frontend environment variables.

**Configuration note:** The existing `.env.example` lists `PORT`, `NODE_ENV` and `MONGO_URL` rather than the API URL consumed by the frontend. Use the configuration above for local setup; database configuration belongs to the backend.

## API integration

The contact form sends JSON to `POST /contacts` using the typed client in `lib/api/contactsApi.ts`.

| Request type | Purpose | Plan ID |
| --- | --- | --- |
| `contact` | General enquiry | `null` |
| `trial` | Free trial enquiry | `null` |
| `membership` | Membership enquiry | Selected plan ID |

Example membership request:

```json
{
  "firstName": "Example",
  "lastName": "Visitor",
  "email": "visitor@example.com",
  "message": "I am interested in MMA training.",
  "requestType": "membership",
  "planId": "adults"
}
```

Supported plan IDs: `students_half_year`, `students`, `adults_half_year` and `adults`.

The form validates names, email, matching email confirmation and optional message length. The confirmation email field is used only for client-side validation and is not sent to the API. Successful requests reset the form and selected plan; unsuccessful requests display an error notification.

Membership selection submits an enquiry rather than processing payments or creating a paid subscription. The backend is the authoritative validation layer.

See the [backend repository](https://github.com/Narenzy/strikebull-backend) for the complete API contract.

## SEO and accessibility

- German (Switzerland) locale (`de-CH`) and page-specific metadata.
- Canonical URLs and Open Graph / Twitter card metadata.
- SportsActivityLocation JSON-LD on the homepage.
- Static `robots.txt` and `sitemap.xml` (homepage and club information page).
- Dedicated favicon, Apple touch icon and social sharing assets.
- Semantic markup, labelled form controls, validation feedback and keyboard-accessible pricing selection.
- Reduced-motion preferences respected by animated components and navigation.
- Google Maps iframe is not mounted until the visitor enables it.

## Development and quality checks

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run TypeScript type checking |
| `npm run build` | Generate the production static export |

The current repository does not define an automated frontend test script. Before deployment, manually verify navigation, responsive layouts, image loading, validation, all three enquiry types against a test backend, and the map activation flow.

## Deployment on Render

The frontend uses a **Render Static Site**, separate from the backend Web Service.

| Setting | Value |
| --- | --- |
| Repository | `Narenzy/strikebull-frontend` |
| Production branch | `main` |
| Build command | `npm ci && npm run build` |
| Publish directory | `out` |
| Environment variable | `NEXT_PUBLIC_API_URL=https://api.strikebull.ch` |
| Custom domain | `strikebull.ch` |

The Next.js configuration enables `output: "export"`, `trailingSlash: true`, React Compiler and unoptimized image delivery. The static export includes HTML, JavaScript, CSS and public assets. The sitemap and robots routes are explicitly generated as static content.

No start command is necessary for the Static Site. Although the package defines `npm run start`, `next start` is not the production serving method for a static export.

For a local preview of the generated files:

```bash
npm run build
npx serve out
```

Ensure the backend CORS allowlist permits `https://strikebull.ch` and any explicitly authorized development origins. DNS is managed through Infomaniak; the frontend and backend remain independently deployed.

## Maintainer

Developed and maintained by [Narenzy](https://github.com/Narenzy).

The repository currently contains no standalone license file. Do not assume an open-source license applies.
