# Cineflix – Netflix-style Movie Landing Page

A React + Vite movie landing page with a dark theme, hero banner, and horizontal movie rows. **All movie data comes from the [TMDB API](https://www.themoviedb.org/)** — no hardcoded data.

## Tech stack

- **React 18** (Vite)
- **Tailwind CSS**
- **Axios** (API calls)
- **React Router**
- **Environment variables** for the API key

## Run the project

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API key

1. Get a free API key from [The Movie Database](https://www.themoviedb.org/settings/api).
2. Copy the example env file and add your key:

```bash
cp .env.example .env
```

3. Open `.env` and set:

```
VITE_TMDB_API_KEY=your_actual_api_key_here
```

### 3. Start the dev server

```bash
npm run dev
```

Open the URL shown in the terminal (e.g. `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Example `.env` format (do not commit your key)

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

See `.env.example` in the repo.

## Project structure

```
src/
  components/     # Navbar, Banner, MovieRow, MovieCard
  pages/          # Home
  services/       # api.js (TMDB client)
  App.jsx
  main.jsx
  index.css
```

## Features

- **Sticky navbar** – Logo, search icon, profile avatar; background transitions on scroll.
- **Hero banner** – Random trending movie backdrop, title, overview, Play & More Info buttons.
- **Horizontal rows** – Trending Now, Popular, Top Rated, Upcoming (all from API).
- **Movie cards** – Hover scale + shadow; images use TMDB base URL.
- **Skeleton loaders** – Shown while API data is loading.
- **Error handling** – Message and hints if the API key is missing or requests fail.
- **Responsive** – Mobile, tablet, desktop; horizontal scroll without visible scrollbar.

## License

MIT.
