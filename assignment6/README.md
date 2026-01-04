# Assignment 6 – Post Dashboard

This project is a React application that demonstrates asynchronous data fetching, complex state management with `useReducer`, and side-effect handling, wrapped in a premium "Glassmorphism" UI.

## 📂 File Structure

The project strict follows the requested architecture:

- **`src/api/postsApi.js`**: Contains pure data-fetching logic using the Fetch API. No React components or logic here.
- **`src/reducer/postsReducer.js`**: Manages the application state (`posts`, `loading`, `error`) using a pure reducer function. Handles strict immutability.
- **`src/components/`**:
  - **`PostList.jsx`**: A purely presentational component that renders the list of `Post` items.
  - **`Post.jsx`**: Renders individual post content.
  - **`FilterForm.jsx`**: A controlled input component for filtering posts.
- **`src/App.jsx`**: The main orchestration layer. It handles the `useReducer` state, triggers the `useEffect` on mount, and calculates derived state for filtering.

## 🚀 Features

- **Async State Management**: Handles loading, error, and success states properly via Reducer.
- **Derived State Filtering**: Filters posts in real-time during render without duplicating state.
- **Premium UI**: Implements a custom "Glassmorphism" design system using native CSS variables, animations, and responsive Grid layouts (no external UI libraries used).
- **Error Handling**: Gracefully displays error messages if the API fails.

## 💡 Challenges Faced & Solutions

1.  **Managing Side Effects**: Ensuring data fetching only happens on mount and properly cleaning up to avoid memory leaks (using an `isMounted` flag).
2.  **Strict State Separation**: Keeping the Reducer pure and ensuring no side effects (like fetching) occurred inside it.
3.  **Derived State**: Resisting the urge to store "filtered posts" in state and instead calculating them on-the-fly to prevent synchronization bugs.

## 🛠️ How to Run

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
