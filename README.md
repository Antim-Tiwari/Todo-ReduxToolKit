# Todo App (React + Redux Toolkit)

A simple and clean Todo application built with **React** and **Redux Toolkit**.  
It supports adding, deleting, and editing todos with a clear separation between UI state and global state.

---

## Features

- Add new todos
- Delete existing todos
- Edit todo text inline
- Global state management using Redux Toolkit
- Local UI state for editing (best practice)
- Clean and minimal UI using Tailwind CSS

---

## Architecture Overview

- **Redux Toolkit**
  - Stores the final todo data
  - Handles add, update, and delete operations
- **React UI**
  - Manages temporary editing state
  - Dispatches updates only when the user saves changes

> Editing state (input text, edit mode) is intentionally kept out of Redux.

---

## Redux Slice Logic

The todo slice manages:
- `addTodo`
- `removeTodo`
- `updateTodo`

Each todo is uniquely identified using an `id`, ensuring safe updates and deletions.

---

## Editing Logic (Frontend)

- Clicking **Edit** switches the todo into edit mode
- Text input is controlled using local component state
- **Save** dispatches an update to Redux
- **Cancel** discards changes without touching Redux

This avoids unnecessary global state updates.

---

## Tech Stack

- React
- Redux Toolkit
- React Redux
- Tailwind CSS

---

 ## Key Concepts Used

- createSlice
- useSelector
- useDispatch
- Immutable updates via Immer
- Controlled inputs
- Conditional rendering

Author
Shikhar Kant Tiwari