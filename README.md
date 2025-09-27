Tech Stack

React (Vite) – frontend framework
Tailwind CSS – styling 
OpenWeatherMap API – weather & forecast data

 Weather App - README
1. Project Description
This is a clean and simple single-page application (SPA) built with React. It allows users to search for a city and view real-time weather information such as temperature, humidity, and condition. It integrates with the OpenWeatherMap API and also displays a 5-day forecast (daily at 12:00 PM). The app handles loading and error states gracefully, and stores the last searched city in localStorage for convenience.
2. Setup & Run Locally
Prerequisites:
- Node.js (>= 16)
- npm 
- A free API key from OpenWeatherMap (https://home.openweathermap.org/users/sign_up)
Steps:
- Clone the repository
   git clone https://github.com/your-username/weather-app.git
   cd weather-app
- Install dependencies
   npm install
- Create a .env file in the project root and add your API key:
   VITE_WEATHER_API_KEY=your_api_key_here
- Start the development server
   npm run dev
- Open the app in your browser at http://localhost:5173/
3. Assumptions & Design Choices
- Weather forecast shows one snapshot per day at 12:00 PM for clarity.
- Last searched city is stored in localStorage for better UX.
- API key is injected via .env file for security and flexibility.
- UI is built with React functional components + hooks (useState, useEffect).

