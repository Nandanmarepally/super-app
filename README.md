# ✦ Super App

Super App is a multi-functional, premium web application that serves as your all-in-one personalized dashboard. Built with modern web technologies, it features an elegant user interface and a variety of customizable widgets to keep you organized and informed.

## 🚀 Features

- **Personalized Dashboard**: A beautiful, animated grid layout housing all your essential widgets.
- **Weather Widget**: Real-time weather updates using a third-party weather API.
- **News Widget**: Stay updated with the latest news highlights.
- **Timer Widget**: Built-in countdown timer for productivity.
- **Notes Widget**: A sleek, auto-saving sticky note feature built into your dashboard (persisted to local storage).
- **Movies Section**: Search and discover movies with genre filtering and detailed views, powered by the OMDB API (includes a robust fallback mock system).
- **User Profile Management**: Simple and seamless user session handling.

## 🛠 Tech Stack

- **Frontend Framework**: React 19 + Vite
- **Styling**: Tailwind CSS (with custom animations and utility classes)
- **State Management**: Zustand
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Linting**: Oxlint

## 🔑 Environment Variables & API Keys

To run this application locally with full functionality, you will need to set up your environment variables. Create a `.env` file in the root directory and add the following keys:

```env
# Weather API key for the Weather Widget
VITE_WEATHER_API_KEY=your_weather_api_key_here

# News API key for the News Widget
VITE_NEWS_API_KEY=your_news_api_key_here

# OMDB API key for the Movies section
VITE_OMDB_API_KEY=your_omdb_api_key_here
```

*(Note: The app is designed to gracefully fallback to mock data if the OMDB API key is missing or invalid, ensuring a seamless developer experience during UI testing.)*

## 💻 Setup & Installation

1. **Clone the repository** (if applicable) and navigate to the project directory:
   ```bash
   cd "super app"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up your `.env` file** as described in the API keys section above.

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and visit the local server URL (usually `http://localhost:5173`).

## 📜 Available Scripts

- `npm run dev` - Starts the Vite development server.
- `npm run build` - Builds the app for production to the `dist` folder.
- `npm run lint` - Runs the Oxlint linter to ensure code quality.
- `npm run preview` - Locally preview the production build.

## 👤 Developer Notes

The application uses **Zustand** for lightweight and scalable state management (`src/store/useStore.js`), handling user profiles, categories, and persisting notes. The styling relies heavily on **Tailwind CSS** with specific attention paid to micro-interactions (e.g., hover states, slide-up animations) to deliver a "premium" visual aesthetic.

Happy coding!
