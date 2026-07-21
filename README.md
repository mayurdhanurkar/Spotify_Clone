# 🎧 Spotify Clone

A vanilla **HTML, CSS & JavaScript** recreation of the Spotify web player UI, featuring a fully working local MP3 music player built without any frameworks or libraries.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> ⚠️ This is an **educational, Spotify-inspired UI clone** built for learning purposes. It is not affiliated with or endorsed by Spotify.

---

## 🎯 Project Overview

This project recreates Spotify's web player interface and core playback experience using **pure JavaScript and the browser's native Audio API** — no music player libraries, no frameworks. It dynamically discovers and plays local MP3 files, mirroring how a real streaming player manages state, playback, and UI updates.

---

## ✨ Features

- 🎵 **Dynamic Song Loading**: Automatically fetches and lists all `.mp3` files from a local `songs/` directory
- ▶️ **Full Playback Controls**: Play, pause, next, and previous track navigation
- 🎲 **Interactive Seek Bar**: Click-to-seek with a draggable progress indicator
- ⏱️ **Live Duration Display**: Real-time elapsed and total track time (MM:SS format)
- 🔊 **Volume Control**: Custom volume slider with mute toggle
- 📚 **Dynamic Playlist Rendering**: Song list generated on the fly from fetched track data
- 📱 **Fully Responsive UI**: Collapsible sidebar and adaptive layout for mobile, tablet, and desktop
- 🎨 **Spotify-Inspired Design**: Dark theme, custom scrollbars, hover states, and card-based trending section

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic page structure |
| **CSS3** | Custom styling, responsive design, media queries |
| **JavaScript (ES6+)** | Audio playback logic, DOM manipulation, async data fetching |
| **Browser Audio API** | Native `Audio()` object for music playback |

---

## 📂 Project Structure

```
Spotify_Clone/
├── index.html        # Main HTML structure (nav, sidebar, player, trending cards)
├── style.css         # Core layout & component styling
├── utility.css       # Utility classes & scrollbar/hover styling
├── script.js         # Playback logic, song fetching, UI updates
├── songs/            # Local MP3 files (add your own tracks here)
└── img/              # Icons (play, pause, volume, etc.)
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser
- A local static server (required for song directory listing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mayurdhanurkar/Spotify_Clone.git
   cd Spotify_Clone
   ```

2. **Add your music**
   - Place `.mp3` files inside the `songs/` folder

3. **Run a local server** (browsers block folder listing over `file://`)
   ```bash
   python -m http.server 3000
   ```

4. Open `http://localhost:3000` in your browser and start playing 🎶

---

## 🧠 How It Works

- On load, `script.js` sends a `fetch` request to the local server's `songs/` directory and parses the returned HTML to extract all `.mp3` filenames
- The first track is loaded (but not auto-played) and the full playlist is rendered dynamically into the sidebar
- Clicking a track updates the `Audio` object's source, starts playback, and updates the now-playing info, duration, and play/pause icon
- The seek bar and volume slider update in real time using the audio element's `timeupdate` and `volumechange`-driven event handling

---

## 🎓 What I Learned

Building this project helped me strengthen:

- ✅ **Browser Audio API** — controlling playback, tracking time, and handling events
- ✅ **Async JavaScript** — using `fetch` and `async/await` to dynamically discover files
- ✅ **DOM manipulation** — rendering playlists and updating UI state without a framework
- ✅ **Responsive CSS** — building a collapsible sidebar and adaptive layouts with media queries
- ✅ **State management** — tracking current song, play/pause state, and volume without React
- ✅ **UI/UX detail** — replicating a polished, real-world product interface from scratch

---

## 🔮 Future Enhancements

- [ ] Add a working search bar to filter songs
- [ ] Implement shuffle and repeat modes
- [ ] Add a queue/"Up Next" panel
- [ ] Persist volume and last-played track using `localStorage`
- [ ] Deploy with a small backend (Node.js) for hosted song storage
- [ ] Add keyboard shortcuts (space to play/pause, arrow keys to seek)

---

## 🤝 Contributing

This is a personal learning project, but suggestions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is for educational purposes only and is not affiliated with Spotify AB.

---

## 👨‍💻 Author

**Mayur Dhanurkar**  
Aspiring Full-Stack Developer | JavaScript & UI Enthusiast

📫 Connect with me:
- GitHub: [@mayurdhanurkar](https://github.com/mayurdhanurkar)

---

⭐ **If you found this project helpful, please consider giving it a star!** ⭐
