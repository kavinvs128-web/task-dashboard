# Task Dashboard

A simple task management dashboard built with React, Vite, and Tailwind CSS. This application allows users to view a list of tasks, check their details, and see a random advice on the home page.

## Features

- **Home Page**: Displays a random piece of advice fetched from an external API.
- **Tasks Page**: Lists tasks fetched from JSONPlaceholder API, with each task displayed as a card.
- **Task Detail Page**: Shows detailed information about a specific task, including title, ID, and completion status.
- **Navigation**: Simple navbar for easy navigation between pages.
- **Responsive Design**: Styled with Tailwind CSS for a clean and responsive UI.

## Tech Stack

- **Frontend**: React 18
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **HTTP Client**: Axios (included but not used in current implementation)
- **APIs**: JSONPlaceholder (for tasks), Advice Slip API (for advice)

## Project Structure

```
task-dashboard-fixed/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   └── TaskCard.jsx
    └── pages/
        ├── Home.jsx
        ├── TaskDetail.jsx
        └── Tasks.jsx
```

## Installation

1. Clone the repository or download the project files.
2. Navigate to the project directory:
   ```
   cd task-dashboard-fixed
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage

1. Start the development server:
   ```
   npm run dev
   ```
2. Open your browser and go to `http://localhost:5173` (or the port shown in the terminal).

3. Navigate through the app:
   - Home: View random advice.
   - Tasks: Browse the list of tasks.
   - Click on a task to view its details.

## Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the project for production.
- `npm run preview`: Preview the production build locally.

## Notes

- This is a demo application using mock data from JSONPlaceholder API.
- The app fetches data from external APIs, so an internet connection is required for full functionality.
- Axios is included in dependencies but not currently used; it can be utilized for future API integrations.

## License

This project is for educational purposes. Feel free to modify and use as needed.
