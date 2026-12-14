# Todo Check List

A modern task management and checklist web application built with **React**, **TypeScript**, **Vite**, **Material UI (MUI)**, and **Emotion**, featuring direct JavaScript DOM manipulation, keyboard & click event listeners, `localStorage` data persistence, task completion checkboxes, categories, search/sorting, and automatic user profiles.

## Project Description

**Todo Check List** is an interactive browser-based productivity app designed to help users create, track, organize, and persist daily tasks without requiring a backend server. All tasks, categories, drafts, and user settings are stored directly in the browser using `localStorage`, ensuring data survives page reloads and stays synchronized across open tabs.

Beyond standard checklist management, the project demonstrates core web fundamentals alongside modern React state management:

- **JavaScript DOM Manipulation:** Dynamically updates the browser tab title (`document.title`), manages live status banners (`#quick-add-dom-status`), creates and cleans up temporary feedback badges (`document.createElement`, `appendChild`, `remove`), and scrolls/highlights newly created task cards in the DOM.
- **Event Listeners (`click` & `Enter` key):** Handles native `click` and `keydown` (`Enter`) listeners for instant quick-add task creation on the home screen as well as keyboard-first submission across task creation, editing, and category forms.
- **State Handling & `localStorage` Persistence:** Combines React context state with a reusable storage hook (`useStorageState`) and draft persistence helpers so tasks, completion states, and user profiles remain reliably saved locally.
- **Personalized User Experience:** Automatically assigns a unique default username to every new or logged-out user while allowing custom names, profile avatars, theme customization, and one-click task completion checkboxes.

## Features

- **Quick-Add & Full Task Creation**
  - Add tasks directly from the home screen via [`QuickAddTask`](src/components/tasks/QuickAddTask.tsx) or open the full form on [`AddTask`](src/pages/AddTask.tsx) (with emojis, descriptions, deadlines, categories, and colors).
  - Supports both **click** and **Enter key** submission across quick-add, task creation, task editing, and category creation.
- **Task Completion Toggle**
  - Each task card in [`TaskItem`](src/components/tasks/TaskItem.tsx) includes an interactive completion checkbox (accessible via mouse click or `Enter` / `Space`) backed by `toggleTaskDone` in [`TaskProvider`](src/contexts/TaskProvider.tsx).
- **JavaScript DOM Manipulation & Event Listeners**
  - [`domPersistence.ts`](src/utils/domPersistence.ts) updates `document.title` with pending task counts, updates the live DOM status banner (`#quick-add-dom-status`), creates/appends temporary DOM feedback badges (`document.createElement`, `appendChild`, `remove`), and scrolls/highlights newly created task cards (`document.getElementById`, `scrollIntoView`).
  - [`QuickAddTask.tsx`](src/components/tasks/QuickAddTask.tsx) attaches native `addEventListener("keydown", ...)` (`Enter` key) and `addEventListener("click", ...)` handlers.
- **LocalStorage Data Persistence**
  - [`useStorageState`](src/hooks/useStorageState.ts) and [`UserContextProvider`](src/contexts/UserProvider.tsx) persist all tasks, categories, user profile data, and settings under `"user"` in `window.localStorage`, with real-time cross-tab synchronization via the `"storage"` event.
  - Unfinished quick-add drafts are saved to `localStorage` under `"quickTaskDraft"` and restored on reload.
- **Automatic Usernames & Profiles**
  - [`generateDefaultUsername`](src/utils/generateUsername.ts) and [`defaultUser`](src/constants/defaultUser.ts) ensure every new, existing, or logged-out user receives a username (within 14 characters), customizable or regenerable from [`UserProfile`](src/pages/UserProfile.tsx).
- **Task Organization & Management**
  - Search tasks (`Ctrl + /`), filter by category, sort by date created / due date / alphabetical / custom drag-and-drop order, pin tasks, edit tasks, bulk-delete on the **Delete Tasks** page ([`Purge.tsx`](src/pages/Purge.tsx)), export/import JSON, share tasks via link/QR code, and sync across devices.

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router
- **UI & Styling:** Material UI (MUI), Emotion
- **Build & Tooling:** Vite, ESLint, Prettier, Vitest

## Project Structure

```text
src/
├── components/
│   ├── tasks/
│   │   ├── QuickAddTask.tsx     # Quick-add input with click & Enter listeners
│   │   ├── TaskItem.tsx         # Task card with completion checkbox
│   │   ├── TasksList.tsx        # Task list, search, sort, drag-and-drop
│   │   ├── EditTask.tsx         # Edit task modal with Enter-to-save
│   │   └── TaskMenu.tsx         # Context/more options menu
│   ├── LogoutDialog.tsx         # Resets session with a new generated username
│   └── Sidebar.tsx              # Navigation drawer
├── constants/
│   ├── constants.ts             # Validation limits (task, description, username)
│   └── defaultUser.ts           # Default user config & createDefaultUser()
├── contexts/
│   ├── TaskContext.tsx / TaskProvider.tsx
│   └── UserContext.tsx / UserProvider.tsx
├── hooks/
│   └── useStorageState.ts       # Persistent localStorage/sessionStorage React state
├── pages/
│   ├── Home.tsx                 # Main task dashboard & progress summary
│   ├── AddTask.tsx              # Full task creation form
│   ├── Categories.tsx           # Category management
│   ├── Purge.tsx                # Delete Tasks page (Delete Selected / Delete All)
│   └── UserProfile.tsx          # Username & profile picture management
└── utils/
    ├── domPersistence.ts        # DOM manipulation & quick-draft localStorage helpers
    └── generateUsername.ts      # Default username generator
```

## Getting Started

1. **Install dependencies:**

```bash
npm install
```

2. **Start the development server:**

```bash
npm run dev
```

3. **Open in your browser:**

[http://localhost:5173/](http://localhost:5173/)

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run dev:host` | Start Vite with `--host` and HTTPS for local network testing |
| `npm run build` | Run TypeScript check and build production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run test:typecheck` | Run TypeScript compiler check (`tsc`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm test` | Run Vitest unit tests |
| `npm run format` | Auto-fix lint issues and format files with Prettier |

## Credits

Originally based on [maciekt07/TodoApp](https://github.com/maciekt07/TodoApp), licensed under the [MIT License](LICENSE).
