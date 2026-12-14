# Todo Check List

[![CI](https://github.com/Mohan4548/Todo_check_list/actions/workflows/ci.yml/badge.svg)](https://github.com/Mohan4548/Todo_check_list/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-3.1-6E9F18?logo=vitest&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An interactive task management and checklist web application built with **React**, **TypeScript**, **Vite**, **Material UI (MUI)**, and **Emotion**, featuring direct JavaScript DOM manipulation, keyboard & click event listeners, `localStorage` data persistence, task completion checkboxes, categories, search/sorting, and automatic user profiles.

**Live Demo (Vercel):** [https://todo-check-list-psi.vercel.app/](https://todo-check-list-psi.vercel.app/)

## Table of Contents

- [Project Description](#project-description)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License & Credits](#license--credits)

## Project Description

**Todo Check List** is a client-side productivity application designed to help users create, track, organize, and persist daily tasks without requiring a backend server. All tasks, categories, drafts, and user settings are stored in the browser using `localStorage`, ensuring state survives page reloads and stays synchronized across open tabs.

Beyond checklist management, the project highlights core frontend fundamentals alongside React state architecture:

- **JavaScript DOM Manipulation:** Dynamically updates `document.title` with pending task counts, updates the live DOM status banner (`#quick-add-dom-status`), creates and cleans up temporary feedback badges (`document.createElement`, `appendChild`, `remove`), and scrolls/highlights newly added task cards.
- **Event Listeners (`click` & `Enter` key):** Uses native `click` and `keydown` (`Enter`) listeners for instant quick-add task creation on the home screen as well as keyboard-first submission across task creation, editing, and category forms.
- **State Handling & `localStorage` Persistence:** Combines React Context state with a reusable `useStorageState` hook and draft persistence helpers so tasks, completion states, and user profiles remain saved locally.
- **Personalized User Experience:** Automatically assigns a unique default username to every new, existing, or logged-out user while supporting custom names, profile avatars, theme customization, and one-click task completion checkboxes.

## Features

- **Quick-Add & Full Task Creation** — Add tasks directly from the home screen via [`QuickAddTask`](src/components/tasks/QuickAddTask.tsx) (`Enter` or click **Add**) or create detailed tasks with emojis, descriptions, deadlines, categories, and colors in [`AddTask`](src/pages/AddTask.tsx).
- **One-Click Completion Checkboxes** — Toggle any task as completed or not completed directly from [`TaskItem`](src/components/tasks/TaskItem.tsx) via mouse click or `Enter` / `Space`.
- **DOM Manipulation & Event Listeners** — Direct DOM utilities in [`domPersistence.ts`](src/utils/domPersistence.ts) paired with native `addEventListener("keydown" | "click")` handlers in [`QuickAddTask.tsx`](src/components/tasks/QuickAddTask.tsx).
- **LocalStorage Persistence** — Automatic saving & cross-tab syncing via [`useStorageState`](src/hooks/useStorageState.ts) (`"user"`) and quick-add draft recovery (`"quickTaskDraft"`).
- **Automatic Usernames & Profiles** — Every user receives a generated username from [`generateDefaultUsername`](src/utils/generateUsername.ts), customizable or regenerable in [`UserProfile`](src/pages/UserProfile.tsx).
- **Organization, Export & Sync** — Search (`Ctrl + /`), category filtering, sorting, drag-and-drop ordering, bulk **Delete Tasks** ([`Purge.tsx`](src/pages/Purge.tsx)), JSON import/export, link/QR sharing, and P2P WebRTC device sync.

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router
- **UI & Styling:** Material UI (MUI), Emotion
- **Build & Tooling:** Vite, ESLint, Prettier, Vitest, GitHub Actions

## Project Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── bug_report.md        # Bug report template
│   ├── workflows/
│   │   └── ci.yml               # Automated typecheck, lint, test, and build CI
│   └── PULL_REQUEST_TEMPLATE.md # Pull request checklist
├── public/                      # Static icons, PWA assets, and splash screens
├── scripts/                     # Splash screen generation scripts
├── src/
│   ├── assets/                  # App media assets
│   ├── components/
│   │   ├── settings/            # Settings dialog and tabs
│   │   ├── tasks/               # QuickAddTask, TaskItem, TasksList, EditTask, TaskMenu
│   │   ├── LogoutDialog.tsx     # Session reset with fresh generated username
│   │   └── Sidebar.tsx          # Navigation drawer
│   ├── constants/
│   │   ├── constants.ts         # Validation limits
│   │   └── defaultUser.ts       # Default user config & createDefaultUser()
│   ├── contexts/                # TaskContext/Provider & UserContext/Provider
│   ├── hooks/                   # useStorageState and utility hooks
│   ├── layouts/                 # MainLayout
│   ├── pages/                   # Home, AddTask, Categories, Purge, UserProfile, Sync, etc.
│   ├── services/                # External service helpers
│   ├── styles/                  # Styled components and keyframes
│   ├── theme/                   # MUI & custom color theme configuration
│   ├── types/                   # TypeScript definitions
│   └── utils/                   # DOM persistence, username generator, tests
├── .gitattributes               # Consistent cross-platform line endings
├── .gitignore                   # Ignored build, cache, and dependency artifacts
├── CONTRIBUTING.md              # Contribution and verification guidelines
├── LICENSE                      # MIT License
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── vercel.json                  # Vercel SPA rewrite rules
└── vite.config.ts               # Vite & Vitest configuration
```

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Mohan4548/Todo_check_list.git
   cd Todo_check_list
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open in your browser:**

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

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions and PR checks.

## License & Credits

Licensed under the [MIT License](LICENSE). Originally based on [maciekt07/TodoApp](https://github.com/maciekt07/TodoApp).
