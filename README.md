# 💕 Valentine's Day Card - React + Vite

A beautiful, interactive Valentine's Day greeting card built with React and Vite. Features smooth animations, heart effects, and a romantic design.

![Valentine's Day Card](https://img.shields.io/badge/Valentine's-Day-FF69B4?style=for-the-badge&color=ff69b4)

## ✨ Features

- **Romantic UI** - Pink, red, and pastel color gradients
- **Animated Hearts** - Floating hearts, beating heart, and heart rain
- **3D Flip Animation** - Smooth card opening effect
- **Typewriter Effect** - Romantic message appears character by character
- **Customizable** - Enter the recipient's name
- **Surprise Popup** - Hidden message revealed on button click
- **Music Player** - Background music with play/pause control
- **Fully Responsive** - Works on mobile, tablet, and desktop

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or navigate to this folder
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000`

## 📁 Project Structure

```
valentine-card/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Main component with all features
    └── App.css           # All styles and animations
```

## 🎨 Customization

### Changing Colors

In `src/App.css`, modify the gradient backgrounds:

```css
.app {
  /* Change the gradient colors */
  background: linear-gradient(-45deg, #ff9a9e, #fecfef, #ffb6c1, #ffc0cb);
}
```

### Changing the Message

In `src/App.jsx`, modify the `messages` array:

```javascript
const messages = [
  "Your custom message here...",
  "Line 2...",
  // Add or remove lines as needed
];
```

### Changing Fonts

In `index.html`, update the Google Fonts link:

```html
<link href="https://fonts.googleapis.com/css2?family=Your-Font:wght@400;700&display=swap" rel="stylesheet">
```

Then update the font-family in `src/App.css`.

## 🎭 Components

### Card
The main card component with front and back faces. Features a 3D flip animation when opening.

### HeartRain
Animated hearts falling from the top of the screen.

### FloatingHeart
Hearts floating upward in the background.

### Typewriter
Text that appears character by character with a typing effect.

### SurpriseMessage
A popup modal with a special surprise message.

### MusicPlayer
Background music player with play/pause toggle.

## 📱 Responsive Design

The card is fully responsive and adapts to:
- Desktop (> 768px)
- Tablet (768px)
- Mobile (< 480px)

## 🎉 Animations Included

- **Heartbeat** - Pulsing heart animation
- **Gradient Shift** - Animated background gradient
- **Float Up** - Hearts floating upward
- **Fall Down** - Hearts raining down
- **Card Flip** - 3D opening animation
- **Typewriter** - Text typing effect
- **Glow Pulse** - Glowing heart effect
- **Button Hover** - Interactive button effects

## 📝 License

Made with ❤️ for Valentine's Day

## 💌 Author

Created with love and care

---

**Note:** The background music requires user interaction to play due to browser autoplay policies. Click the music button to enable audio.
"# valentine" 
