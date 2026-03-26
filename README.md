# 📅 Feriados do Mundo (React)

An interactive global holidays explorer built with React that displays holidays for any country and year with detailed information and statistics.

## Features

- **Multi-Country Selection** — Browse holidays from 15+ countries with flag emojis
- **Year Range Selection** — View holidays for years from 2 years in the past to 2 years in the future
- **Monthly Organization** — Holidays grouped and displayed by month for easy scanning
- **Local & International Names** — Each holiday shows both the local name and English translation
- **Holiday Classification** — Displays the type of holiday (public, observance, bank, etc.)
- **Today Indicator** — Automatically highlights if today is a holiday with a "HOJE" badge
- **Holiday Count** — Shows total number of holidays for the selected country/year
- **Holiday Statistics** — Displays overview data about holidays

## How It Works

1. Select a **País** (Country) from the dropdown
2. Choose a **Ano** (Year) from the available options
3. Click **Buscar** (Search) to fetch the holidays
4. View all holidays grouped by month with dates, names, and types

## Technologies Used

- **React** — Component-based UI framework
- **Vite** — Fast build tool and dev server
- **CSS** — Grid-based layout for months
- **JavaScript (ES6+)** — API integration, date formatting, grouping logic

## API

- **Nager.date** — `https://date.nager.at/api/v3/publicholidays/{year}/{country}`

## Error Handling

- Loading state during API request
- Graceful error message if holidays cannot be found
- Placeholder message when no selection is made

## Setup - React + Vite

This project is built with React and Vite. For more information about the setup, see the [Vite React documentation](https://vitejs.dev/).

---

**Plan your travels and events with accurate holiday information! 📅✈️**
