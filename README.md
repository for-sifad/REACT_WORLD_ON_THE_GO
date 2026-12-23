# React World On The Go

A React application that fetches country data from the [Programming Hero API](https://openapi.programming-hero.com/) and allows users to explore countries, view details (name, flag, population, area), and mark countries as visited.

## Live Demo

- **Netlify**: [https://react-forword-on-the-go.netlify.app/](https://react-forword-on-the-go.netlify.app/)

## Description

This project demonstrates a typical React + Vite workflow:
- Fetch data from a public REST API
- Display list of countries with flags, population, and area
- Allow users to mark countries as visited
- Show visited countries summary
- Fully responsive UI

## Features

- Fetches list of countries from external API
- Displays country name, flag emoji/image, population, and area
- Marks countries as visited/unvisited with a button
- Shows total visited count
- Responsive design using CSS

## Tech Stack

- **React 19** – UI library
- **Vite 8** – Build tool and dev server
- **React Hooks** – `useState`, custom `use` hook for promise resolution
- **Fetch API** – Data retrieval
- **CSS** – Styling

## Prerequisites

- Node.js (>= 18)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/for-sifad/REACT_WORLD_ON_THE_GO.git
   ```
2. Navigate to the project folder:
   ```bash
   cd react-world-on-the-go
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

- Run the development server:
  ```bash
  npm run dev
  ```
- Open [http://localhost:5173](http://localhost:5173) in your browser to view the app.

- Build for production:
  ```bash
  npm run build
  ```

- Preview the production build locally:
  ```bash
  npm run preview
  ```

## API

This project uses the following endpoint to fetch country data:

- `https://openapi.programming-hero.com/api/all`

The data includes country name, population, area, flag image URL, and other details.

## Deployment

- The app is automatically deployed to **Netlify** via the linked repository.
- Visit the live site: [https://react-forword-on-the-go.netlify.app/](https://react-forword-on-the-go.netlify.app/)

## License

This project is licensed under the **MIT License**. See the `LICENSE` file (or add one) for details.

## Contact

- GitHub: [https://github.com/for-sifad/REACT_WORLD_ON_THE_GO](https://github.com/for-sifad/REACT_WORLD_ON_THE_GO)
