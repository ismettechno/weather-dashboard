# Weather Dashboard

A simple weather dashboard built with Next.js, React and TypeScript.

The application allows users to search for cities, add them to a dashboard, view current weather information and remove cities when they are no longer needed.

## Features

- Search weather by city name
- Add multiple cities to the dashboard
- Remove cities from the dashboard
- Prevent duplicate cities
- Display current temperature
- Display weather description
- Display humidity and wind speed
- Display weather icons from OpenWeather
- Show loading state while fetching data
- Show error messages for invalid cities
- Save selected weather data in localStorage
- Responsive layout for desktop and mobile

## Technologies

- Next.js
- React
- TypeScript
- CSS3
- OpenWeather API
- localStorage

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=YOUR_API_KEY
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Project Structure
src/
  app/
    components/
      SearchBar.tsx
      WeatherCard.tsx
      WeatherDashboard.tsx
    services/
      weatherApi.ts
    types/
      Weather.ts
    page.tsx
    layout.tsx
    globals.css


    Approach

The main state is managed in WeatherDashboard. Child components receive data and callback functions through props.

The API logic is kept in weatherApi.ts so UI components do not directly depend on the OpenWeather API details.

The OpenWeather response is mapped into a smaller Weather type before being used by the UI.

localStorage is used to keep the selected weather cards after page refresh and to reduce unnecessary API calls.

Notes

The project focuses on a working and well-structured implementation rather than complex extra features.
