Here is the README.md file translated into English for your React/TypeScript project.

State Tabs Card Display
Project Description
This project is an interactive web application built with React and TypeScript. It demonstrates effective state management for rendering data across multiple tabs (or "tabs"). The core objective is to implement conditional rendering for opening/closing the interface and the logic required to switch between tabs to display the corresponding set of data cards.

Key Features
Application State Management (Open/Close):

The application interface is hidden by default, showing only a "Start" button.

Clicking "Start" reveals the main interface.

The interface can be closed using the &times; (close) icon.

Tab Switching:

The data cards are grouped into three logical tabs.

Users can switch between tabs by clicking directly on the tab buttons (e.g., "Tab 1", "Tab 2").

The currently active tab is visually highlighted.

Navigation Controls:

Navigation between tabs is also possible using "Prev" and "Next" buttons.

Navigation buttons are disabled (disabled) on the first and last tabs, respectively, to prevent cycling or accessing out-of-bounds indices.

Card Rendering:

The CardContainer component receives and renders only the subset of data that belongs to the currently active tab.

Technologies Used
The project utilizes modern development tools and libraries:

React: The primary library for building the user interface.

TypeScript (TSX): Provides strong static typing, enhancing code reliability and maintainability.

useState (React Hooks): Used for managing the application's open/close state (isOpen) and the active tab index (count).

Conditional Rendering: Applied to toggle between the "Start" button and the main application view.

CSS: Styling for components.

Project Structure
The core logic resides in the following components:

App.tsx: The main component housing the application state, tab switching logic (handleNext, handlePrev), and conditional rendering. The CardData and TabData types are defined here.

CardContainer.tsx: A wrapper component responsible for mapping and rendering the list of Card components for the active tab's data.

Card.tsx: The presentational component that displays a single card with its title, description, date, image URL, and tags.
