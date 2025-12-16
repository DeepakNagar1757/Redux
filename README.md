# React Redux Counter App (without Redux Toolkit)

This project is a simple counter application built with React and Redux. It's designed to demonstrate the fundamental concepts of Redux without the use of Redux Toolkit, providing a clear understanding of the core Redux flow. This project is structured to follow industry-standard practices for a production-ready application.

## Project Purpose

The main goal of this project is to provide a hands-on example of how to set up and use Redux in a React application from scratch. It's an excellent learning resource for understanding:

- The core principles of Redux: Actions, Reducers, and the Store.
- The flow of data in a Redux application.
- How to structure a Redux-powered project in a scalable and maintainable way.
- The roles of `react-redux` bindings like `Provider`, `useSelector`, and `useDispatch`.

## Features

- **Increment:** Increase the counter by 1.
- **Decrement:** Decrease the counter by 1.
- **Increment by Amount:** Increase the counter by a user-specified amount.
- **Reset:** Reset the counter to 0.
- **Last Action Tracking:** Displays the last action dispatched to the Redux store.

## Project Structure

The project is organized into the following directories and files:

```
├── src
│   ├── Components
│   │   └── Counter.jsx
│   ├── Redux
│   │   ├── Actions
│   │   │   └── CounterAction.js
│   │   ├── Constants
│   │   │   └── ActionTypes.js
│   │   ├── Reducers
│   │   │   ├── CounterReducer.js
│   │   │   └── RootReducers.js
│   │   └── Store.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

### Key Files and Their Roles

- **`src/main.jsx`**: The entry point of the application. It wraps the `App` component with the Redux `Provider` to make the store available to all components.

- **`src/App.jsx`**: The root component of the application. It renders the `Counter` component.

- **`src/Components/Counter.jsx`**: The main UI component of the application. It displays the counter value and buttons to interact with it. It uses the `useSelector` hook to read the counter state from the Redux store and the `useDispatch` hook to dispatch actions.

- **`src/Redux/Store.js`**: This is where the Redux store is created using `createStore` from Redux. The store is the single source of truth for the application's state.

- **`src/Redux/Actions/CounterAction.js`**: This file contains action creators, which are functions that return action objects. Action creators help in making the code more reusable and maintainable.

- **`src/Redux/Constants/ActionTypes.js`**: This file defines the action types as constants. This helps in preventing typos and makes it easier to manage all action types in one place.

- **`src/Redux/Reducers/CounterReducer.js`**: This is the reducer function for the counter. It takes the current state and an action as input and returns the new state. It's a pure function that never mutates the state directly.

- **`src/Redux/Reducers/RootReducers.js`**: This file uses `combineReducers` to combine all the reducers in the application into a single root reducer. This is useful for organizing the application's state into different slices.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js and npm (or yarn) installed on your machine.

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/your_username/your_project_name.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Start the development server
   ```sh
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

## Technologies Used

- **React**: A JavaScript library for building user interfaces.
- **Redux**: A predictable state container for JavaScript apps.
- **React-Redux**: The official Redux UI binding library for React.
- **Vite**: A fast build tool and development server for modern web projects.

## Conclusion

This project serves as a solid foundation for understanding the core concepts of Redux. By building this application, you'll gain a practical understanding of how to manage state in a React application using Redux, and you'll be well-prepared to tackle more complex projects.