# WeChat Mini Program – Daily Goals & Study Manager

A WeChat Mini Program developed using JavaScript, WXML, WXSS, and JSON. The application provides an interactive environment for managing daily goals, monitoring progress, organizing tasks, and exploring study-related content.

## Overview

This project was developed as an academic mini-program project to demonstrate WeChat Mini Program development, interactive user interfaces, local data storage, and navigation between multiple application pages.

## Technologies Used

- **JavaScript** – Application logic and interactive functionality
- **WXML** – Page structure and layout
- **WXSS** – Styling and responsive interface design
- **JSON** – Application and page configuration
- **WeChat Mini Program API** – Navigation, local storage, and interface interactions

## Key Features

- **User Authentication:** Basic sign-up and sign-in functionality.
- **Daily Goal Tracking:** Interactive sliders for setting study hours, water intake, exercise, and sleep goals.
- **Progress Monitoring:** Visual progress indicators displaying daily goal completion.
- **Interactive Buttons:** Options to reset goals, complete all goals, or set goals to 50%.
- **Study Dashboard:** Subject cards, motivational content, and interactive draggable elements.
- **Task Management:** Add, complete, and delete personal tasks.
- **Local Data Storage:** Saves user information, goals, and tasks using WeChat Mini Program local storage.
- **Custom Navigation:** Tab-based navigation with custom icons and multiple application pages.

## Project Structure

```text
MiniProgram Final Project/
├── app.js
├── app.json
├── app.wxss
├── components/
│   └── navigation-bar/
├── images/
├── pages/
│   ├── login/
│   ├── asasaSlider/
│   ├── asasaProgress/
│   ├── asasaButton/
│   ├── asasaView/
│   └── asasaAbout/
├── project.config.json
└── sitemap.json
```

## Getting Started

1. Install and open **WeChat DevTools**.
2. Clone or download this repository.
3. Import the project folder into WeChat DevTools.
4. Select the Mini Program project and use the configured project settings.
5. Run the application in the simulator.

## Purpose

This project was developed for academic purposes to gain practical experience in WeChat Mini Program development, JavaScript programming, UI design, event handling, local data persistence, and interactive application development.

## Note

The authentication functionality is a basic local-storage implementation intended for demonstration and educational purposes. It is not a production-ready authentication system.
