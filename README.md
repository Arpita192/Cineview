# 🎬 CineView: A Modern Movie Discovery App

## 📖 About This Project

CineView is a responsive, multi-page web application that allows users to discover, search, and manage a watchlist of movies. This project was built from scratch to demonstrate a modern, component-based frontend architecture using React.

It showcases key skills in frontend development, including:
* Integrating complex third-party APIs (The Movie Database).
* Managing application-wide state with the Context API.
* Client-side routing with React Router.
* Persisting user data in the browser using `localStorage`.

## ✨ Key Features

* **Discover Movies:** Browse a grid of currently popular and top-rated movies, fetched live from the TMDB API.
* **Dynamic Search:** Search for any movie by title with real-time results.
* **Detailed Movie Info:** Click on any movie to see a dedicated page with its poster, backdrop, summary, rating, and cast.
* **"Where to Watch" Providers:** See a list of streaming services (like Netflix, Prime Video, etc.) where the movie is available to watch (US market).
* **Persistent Watchlist:** Add or remove movies from a personal watchlist that saves to `localStorage`, so your list is never lost on refresh.

## 🛠️ Tech Stack

* **Framework:** React (Vite)
* **Routing:** React Router v6
* **Data Fetching:** Axios
* **State Management:** React Hooks (`useState`, `useEffect`) & React Context API
* **Styling:** Custom CSS (Flexbox & Grid)
* **API:** [The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api)
* **Deployment:** Vercel / Netlify

## 🚀 How to Run Locally

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (v18 or later)
* npm

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://YOUR_GITHUB_REPO_LINK_HERE
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd cineview
    ```

3.  **Install dependencies:**
    ```sh
    npm install
    ```

4.  **Set up environment variables:**
    You will need to get a free API key from [TMDB](https://www.themoviedb.org/settings/api).

    * Create a file named `.env.local` in the root of the project.
    * Add your API key to this file:
        ```env
        VITE_APP_TMDB_API_KEY=your_tmdb_api_key_goes_here
        ```

5.  **Run the application:**
    ```sh
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 📜 API Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.
![TMDB Logo](https://www.themoviedb.org/assets/2/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg)