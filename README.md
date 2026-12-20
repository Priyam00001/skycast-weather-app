# SkyCast — Real-Time Weather Dashboard

A responsive weather web application built with HTML5, CSS3, and Vanilla JavaScript that fetches live meteorological data for any city worldwide using the OpenWeatherMap API.

<p align="center">
  <img src="https://github.com/user-attachments/assets/7e5b8b64-6a1e-4737-bfd2-898fe8007cb8" alt="SkyCast Main Interface" width="700" />
</p>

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

<table>
  <tr>
    <th width="50%">Live City Forecast</th>
    <th width="50%">Invalid City Handling</th>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/a51b0ea2-babb-4b07-b9cb-abbd05cb723f" alt="Live City Forecast" width="100%" />
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/5cbd22d1-c4f4-4347-8ce5-343469bbd91c" alt="Invalid City Handling" width="100%" />
    </td>
  </tr>
</table>

### Mobile View

<p align="center">
  <img src="https://github.com/user-attachments/assets/c07d12d3-8714-4ad8-84a9-6048e8662891" alt="SkyCast Mobile View" width="280" />
</p>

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
   git clone [https://github.com/Priyam00001/skycast-weather-app.git](https://github.com/Priyam00001/skycast-weather-app.git)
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
