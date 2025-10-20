# 🎮 Pokémon Viewer

**Version:** 0.0.0

A modern Pokémon viewer built with Angular 20 and TailwindCSS, fetching data from the PokéAPI. Users can browse Pokémon, view detailed information, and explore evolution chains.

## ✨ Features

* 📋 Display a list of Pokémon with names and official artwork.
* 📄 Pagination: Navigate through pages of Pokémon using "Next" and "Previous" buttons.
* 🔍 View detailed Pokémon info:
  * 📏 Height, weight, types, abilities
  * 🔄 Evolution chain with images
* 📱 Responsive UI with TailwindCSS.
* 🧪 Unit-tested components using Jasmine/Karma.

## 📁 Project Structure

* `src/app/components/pokemon-list`: Pokémon list page with pagination.
* `src/app/components/pokemon-detail`: Pokémon detail page with evolution chain.
* `src/app/services/pokemon.service.ts`: Service for fetching Pokémon data from the API.

## 📋 Prerequisites

* Node.js >= 20.x
* npm >= 10.x
* Angular CLI 20.x

## 🚀 Setup & Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd pokemon-viewer
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

Visit `http://localhost:4200` in your browser.

## 🏗️ Build

To build the project for production:

```bash
npm run build
```

Output will be in the `dist/` folder.

## 🧪 Running Tests

Unit tests are written with Jasmine and executed via Karma:

```bash
npm test
```

This will launch the test runner and execute all component/unit tests.

## 💅 Code Formatting

Prettier is configured for Angular projects. To format your code:

```bash
npx prettier --write .
```

## 📦 Dependencies

* ⚡ Angular 20
* 🎨 TailwindCSS 4
* 🔄 RxJS 7
* 🌐 Zone.js 0.15
* 🎭 tw-animate-css, clsx, lucide-react, tailwind-merge, class-variance-authority

## 🙏 Credits

* Data provided by [PokéAPI](https://pokeapi.co/) 🐾
* UI inspired by Pokémon official artwork ⚡

## 📄 License

This project is private, all rights reserved.
