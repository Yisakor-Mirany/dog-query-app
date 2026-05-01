# 🐶 Dog Query App

A React application built with Vite and TanStack Query that lets you explore dog breeds, facts, and groups using the public Dog API.

## Features

- **Breeds List** — Browse all dog breeds with lifespan info; click any breed to see details
- **Breed Details** — View name, description, weight range, lifespan, and hypoallergenic status in a card
- **Dog Facts** — Display random dog facts with a one-click Refresh button
- **Dog Groups** — See all official breed group classifications
- **Loading & Error States** — Every query shows a spinner while loading and a clear error message on failure

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Vite](https://vitejs.dev/) | Fast dev server & build tool |
| [React 18](https://react.dev/) | UI framework |
| [@tanstack/react-query v5](https://tanstack.com/query) | Server-state management |

## Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
src/
  App.jsx                  # Root layout, breed selection state
  main.jsx                 # QueryClientProvider setup, app entry
  components/
    BreedsList.jsx          # Fetches /breeds, renders clickable list
    BreedDetails.jsx        # Fetches /breeds/{id}, renders detail card
    DogFacts.jsx            # Fetches /facts with Refresh button
    DogGroups.jsx           # Fetches /groups, renders group grid
  styles/
    App.css                 # All styles (no external CSS framework)
```

## API Endpoints

| Endpoint | Component |
|----------|-----------|
| `https://dogapi.dog/api/v2/breeds` | `BreedsList` |
| `https://dogapi.dog/api/v2/breeds/{id}` | `BreedDetails` |
| `https://dogapi.dog/api/v2/facts` | `DogFacts` |
| `https://dogapi.dog/api/v2/groups` | `DogGroups` |

## GitHub Info

**Suggested repo name:** `dog-query-app`

**Description:** React + Vite app using TanStack Query to explore dog breeds, facts, and groups from the Dog API.

**Example commit messages:**
- `feat: scaffold Vite + React project with TanStack Query`
- `feat: add BreedsList component with loading and error states`
- `feat: add BreedDetails card fetched on breed selection`
- `feat: add DogFacts section with Refresh button`
- `feat: add DogGroups grid section`
- `style: add responsive CSS layout and card styles`
