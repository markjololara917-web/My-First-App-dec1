# My First App - Midterm Assignment No. 4

## Run the project
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Project collection
- `/projects` - project collection and demo buttons.
- `/projects/my-first-website`, `/projects/classready`, `/projects/geoquest` - project details.
- `/projects/broken` - error screen.
- `/projects/anything-else` - not-found screen.

## Assignment answers

### 1. Why do we await params in Next.js 16?
In Next.js 16, params is asynchronous. We use await to get route values, such as the project slug, before using them.

### 2. When does loading.tsx show, and when does error.tsx show?
loading.tsx appears while the page waits for asynchronous work. error.tsx appears when an error happens while rendering that route segment.

### 3. Why must error.tsx start with "use client"?
The error screen needs to be a Client Component because its Try Again button uses an interactive click event.

The project details page includes the required two-second demo delay. The `/projects/broken` route intentionally throws an error. The projects layout also includes the bonus heading.
