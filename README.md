# SkyCast — Real-Time Weather Dashboard

A responsive weather web application built with HTML5, CSS3, and Vanilla JavaScript that fetches live meteorological data for any city worldwide using the OpenWeatherMap API.

<img width="1067" height="667" alt="Screenshot 2026-12-20 233409" src="https://github.com/user-attachments/assets/e7e098f2-2a8e-4855-b1af-ade84f3f1962" />


## Features
- **Live City Search:** Instant weather lookup via the search button or `Enter` key.
- **Real-Time Metrics:** Displays current temperature (`°C`), weather condition badge, humidity (`%`), and wind speed converted from `m/s` to `km/h`.
- **Dynamic Weather Icons:** Maps OpenWeatherMap day/night icon codes (`01d`–`50n`) to custom weather icons.
- **Live Date & Time:** Displays formatted local date and time, updating automatically every minute.
- **Error Handling:** Handles empty inputs, invalid city names (`404`), missing/invalid API keys (`401`), and network errors with clear alerts.
- **Responsive UI:** Glassmorphic layout designed to fit laptop screens without scrolling and adapt cleanly to mobile devices.

## Tech Stack
- **Frontend:** HTML5, CSS3 (Flexbox, CSS Grid, Glassmorphism), Vanilla JavaScript (ES6+ `async/await`, Fetch API)
- **API:** [OpenWeatherMap Current Weather Data API](https://openweathermap.org/current)

## How It Works
1. Enter a city name and click the search button or press `Enter`.
2. `script.js` trims and URL-encodes the input (`encodeURIComponent`) and calls OpenWeatherMap's `/data/2.5/weather` endpoint with `units=metric`.
3. On a valid response, the app updates the DOM safely using `textContent`, converts wind speed from `m/s` to `km/h` (`× 3.6`), and loads the matching day/night weather icon from `img/`.
4. On invalid input or HTTP errors, the weather panel hides and a contextual error banner appears.

## Screenshots

| Live City Forecast | Invalid City Handling |
| :---: | :---: |
| <img width="1572" height="966" alt="Screenshot 2026-12-20 233540" src="https://github.com/user-attachments/assets/63aa50fa-116c-4b26-b68e-9340fe71d67e" />
 | <img width="1588" height="873" alt="Screenshot 2026-12-20 233731" src="https://github.com/user-attachments/assets/b028607b-ddf2-4554-a434-f30597debcb3" />
 |

<details>
<summary>View Mobile Responsive Layout</summary>
<br />
<p align="center">
  <img width="493" height="917" alt="Screenshot 2026-12-20 233858" src="https://github.com/user-attachments/assets/509bd9e4-48c0-4b10-9280-2047734e2878" />
</p>
</details>

## Project Structure
```text
skycast-weather-app/
├── img/            # Weather condition icons (01d–50n) and UI icons
├── index.html      # Application markup
├── style.css       # Responsive styling and glassmorphic layout
├── script.js       # API calls, DOM updates, error handling, and live clock
└── README.md       # Project documentation
```

## Setup & Run Locally

No build tools or backend server are required.

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR-USERNAME/skycast-weather-app.git]
   cd skycast-weather-app
   ```

2. **Get a free OpenWeatherMap API key:**
   - Sign up or log in at [openweathermap.org](https://openweathermap.org/api).
   - Navigate to **API keys** in your account dashboard and copy your key. *(New keys can take 10–60 minutes to activate.)*

3. **Add your API key:**
   - Open `script.js` and replace `"YOUR_OPENWEATHERMAP_API_KEY"` on line 1 with your key:
     ```javascript
     const apiKey = "your_actual_api_key_here";
     ```

4. **Launch the app:**
   - Open `index.html` directly in any modern web browser, **or**
   - Right-click `index.html` in VS Code and select **Open with Live Server**.
