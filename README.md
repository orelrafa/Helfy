# Stock Management & Trivia App

## Installation

```bash
npm install  
npm run dev  
```

## Overview

This project is a full-stack web application that combines two main features:

* A **stock management system** for a salad & veggie vendor.
* A **trivia game** for casual play.

It was built to practice building interactive, state-driven UIs and handling dependencies between different types of data.

## Features

### 🥗 Stock Management System

The inventory system supports both **veggies** and **salads** (salads are composed of multiple veggies). Core functionality includes:

* **Loading states** – "Loading..." message while fetching data.
* **Interactive product display** – hover over a salad to see its ingredients.
* **Stock status indicators** – green border for in-stock, red border for out-of-stock.
* **Stock toggle** – toggle availability of veggies, with automatic updates to salads that depend on them.
* **Pagination** – products are shown 10 per page.
* **Ingredient creation** – `/create-ingredient` page with a form for adding new veggies.
* **Salad creation** – `/create-salad` page to build salads from available ingredients.
* **Search filtering** – real-time filtering by product name.
* **Responsive design** – optimized for both desktop and mobile.

### 🎮 Trivia Game

The trivia feature is built as a separate component within the same app:

* Presents questions one at a time with multiple-choice answers.
* Uses the same **loading mechanism** as the stock system.
* Tracks and displays the user’s final score.
* Styled for a clean and engaging experience.

## Tech Stack

* **Frontend**: React + TypeScript
* **Backend**: Node.js (mock server)
* **Styling**: Responsive CSS

