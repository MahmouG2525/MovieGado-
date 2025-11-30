# MovieGado 🎬

A premium, Netflix-style movie discovery platform built with React, Redux, and Tailwind CSS. Experience a modern, responsive interface for browsing, searching, and tracking your favorite films.

![MovieGado Banner](public/logo.png)

## ✨ Features

- **🎥 Immersive Hero Slider**: Cinematic full-screen slider with glassmorphism effects and smooth transitions.
- **🔍 Real-time Search**: Instantly find movies using the powerful TMDB database.
- **❤️ Favorites Management**: Save your must-watch movies with a persistent Redux-powered watchlist.
- **📱 Fully Responsive**: Optimized experience across mobile, tablet, and desktop devices.
- **🎨 Modern UI/UX**: Features glassmorphism, dynamic gradients, and polished animations.
- **📊 Detailed Info**: View cast, ratings, release dates, and overviews for every movie.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Carousels**: [React Slick](https://react-slick.neostack.com/) & [Swiper](https://swiperjs.com/)

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/moviegado.git
   cd moviegado
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   This project uses the [TMDB API](https://www.themoviedb.org/documentation/api).
   - Sign up for an account at TMDB.
   - Generate an API Key from your settings.
   - *Note: Ensure your API key is correctly configured in the API calls within `src/`.*

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to view the app.

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx    # Main navigation
│   ├── HeroSlider.jsx# Featured movie slider
│   ├── MovieCard.jsx # Standard movie display card
│   └── ...
├── pages/            # Page views
│   ├── Home.jsx      # Landing page
│   ├── MovieDetails.jsx # Individual movie info
│   ├── Favorites.jsx # User watchlist
│   └── ...
├── slices/           # Redux state management
│   └── cartSlice.js  # Favorites logic
├── utils/            # Helper functions
├── App.jsx           # Main application layout
└── main.jsx          # Entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---
*Data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).*
