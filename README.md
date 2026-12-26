# Paula's Calendar

A transparent desktop calendar widget built with **Electron**, HTML, CSS, and JavaScript, integrated with the **Google Calendar API**. This is a personal study project created to practice desktop app development, API integration, and custom pixel-art UI design.

## Project Structure

- `index.html` — Main HTML layout for the calendar UI.
- `styles.css` — Visual styling and custom pixel-art theme.
- `script.js` — Frontend JavaScript handling calendar logic.
- `main.js` — Electron main process that manages the desktop window.
- `preload.js` — Secure IPC bridge between the main process and the renderer.
- `google-calendar.js` — Integration and calls to the Google Calendar API.
- `assets/` — Custom images, frames, and graphic resources.

## How to Run Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/paulaagnzl/Paula-s-Calendar.git](https://github.com/paulaagnzl/Paula-s-Calendar.git)
   cd Paula-s-Calendar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your Google credentials**
   For security reasons, `credentials.json` and `token.json` are not included in this repository. Place your own `credentials.json` (generated from Google Cloud Console with the Google Calendar API enabled) in the root folder.

4. **Start the app**
   ```bash
   npm start
   ```
   On the first run, your browser will open to authorize your Google account and automatically generate `token.json`.

## Credits

The original concept and base structure are inspired by **Little Calendar**, a tutorial created by [Nasha (`nasha-wanich`)](https://github.com/nasha-wanich/little-calendar). I built upon her idea as a learning exercise, adding Google Calendar API integration and custom styling.
