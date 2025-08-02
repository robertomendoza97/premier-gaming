# Premier Gaming - Next.js App

This is a simple game gallery built with **Next.js (App Router)** and **Tailwind CSS**. It displays a responsive grid of games loaded from a local JSON file, simulating an API response. The app includes a client-side search feature, optimized image loading, and mobile-friendly layout.

---

## Technologies Used

- Next.js 14 (App Router)
- React Server Components
- Tailwind CSS
- TypeScript
- JSON-based mock API
- Optimized images using `next/image`

---

## Project Structure

```txt
src/
├── app/
│ ├── api/
│ │ ├── games/
│ │ │ └── route.ts # Endpoint to get all games
│ ├── page.tsx # Main page with search and grid
│ └── layout.tsx # Application layout
│
├── components/
│ └── Some components to do not overload pages files
│
├── data/
│ └── games.json # Local mock data simulating API response
│
├── styles/
│ └── globals.css # Global styles and Tailwind configuration
│
└── types/
└── games.type.ts # Type definitions for game objects

```

## Features

- ✅ Responsive game grid using Tailwind
- ✅ Client-side search using global context
- ✅ Local mock API endpoints using Route Handlers
- ✅ Server Components for improved performance and SEO
- ✅ Mobile-friendly behavior
- ✅ External image loading with domain whitelist in `next.config.js`
- ✅ Clean structure following Next.js best practices

---

## How to Use

1. Clone the repository:

```bash
git clone https://github.com/robertomendoza97/premier-gaming.git
cd premier-gaming

```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open your browser at:

```bash
http://localhost:3000
```
