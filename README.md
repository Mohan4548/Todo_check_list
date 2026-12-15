<div align="center">

<img src="public/logo192.png" alt="Todo Check List Logo" width="96" height="96" />

# Todo Check List

**A sleek, offline-ready task management web app showcasing JavaScript DOM manipulation, click & Enter key event listeners, `localStorage` persistence, and modern React architecture.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://todo-check-list-psi.vercel.app/)
[![CI](https://img.shields.io/github/actions/workflow/status/Mohan4548/Todo_check_list/ci.yml?branch=main&style=for-the-badge&label=CI&logo=github)](https://github.com/Mohan4548/Todo_check_list/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-7764E8?style=for-the-badge)](LICENSE)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript_5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6.3-646CFF?style=flat-square&logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/Material_UI-007FFF?style=flat-square&logo=mui&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)

[Live App](https://todo-check-list-psi.vercel.app/) · [Features](#-features) · [Architecture](#-how-it-works) · [Quick Start](#-quick-start) · [Scripts](#-available-scripts)

</div>

---

## ✨ Overview

**Todo Check List** is a client-side productivity app designed to help users create, track, organize, and persist daily tasks with zero backend setup. Every task, category, draft, and user preference stays saved in the browser via `localStorage` and synchronizes across tabs in real time.

| Core Pillar | What It Demonstrates | Implementation |
| --- | --- | --- |
| **DOM Manipulation** | Dynamic `document.title`, live status updates (`textContent`, `classList`), temporary DOM badges (`createElement`, `appendChild`, `remove`), and `scrollIntoView` highlighting | [`domPersistence.ts`](src/utils/domPersistence.ts) |
| **Event Listeners** | Native `addEventListener("keydown")` (`Enter` key) & `addEventListener("click")` on quick-add, plus keyboard submission across all forms | [`QuickAddTask.tsx`](src/components/tasks/QuickAddTask.tsx) |
| **Browser Storage** | Persistent `user` state (`tasks`, `categories`, `settings`) with cross-tab `"storage"` sync & quick-draft recovery | [`useStorageState.ts`](src/hooks/useStorageState.ts) |
| **User Profiles** | Automatic unique username creation for every new, existing, or reset user, with custom edit & one-click regenerate | [`generateUsername.ts`](src/utils/generateUsername.ts) |

---

## 🚀 Features

- **⚡ Instant Quick-Add Bar** — Type a task on the home screen and press **`Enter`** or click **Add** via [`QuickAddTask`](src/components/tasks/QuickAddTask.tsx). Drafts persist automatically if you reload mid-typing.
- **✅ One-Click Completion Checkboxes** — Every task card in [`TaskItem`](src/components/tasks/TaskItem.tsx) includes an accessible completion checkbox (click, `Enter`, or `Space`) wired to `toggleTaskDone`.
- **📝 Rich Task Management** — Add emojis, descriptions, deadlines, custom colors, and categories in [`AddTask`](src/pages/AddTask.tsx), edit anytime in [`EditTask`](src/components/tasks/EditTask.tsx), or bulk-manage on the **Delete Tasks** page ([`Purge.tsx`](src/pages/Purge.tsx)).
- **🔍 Search, Filter & Drag-and-Drop** — Instant keyword search (`Ctrl + /`), category filtering, smart sorting, and custom drag-and-drop reordering.
- **👤 Automatic Usernames & Profiles** — Every user starts with a generated username (e.g. `Spark_4821`) that can be customized or regenerated anytime in [`UserProfile`](src/pages/UserProfile.tsx).
- **🔗 Share, Export & Offline PWA** — Share tasks via link or QR code, export/import JSON backups, sync peer-to-peer across devices, and install as a Progressive Web App.

---

## 🧭 How It Works

```mermaid
flowchart LR
    A["User Input (Click / Enter Key)"] --> B["Native Event Listeners<br/>QuickAddTask.tsx"]
    B --> C["React State + Context<br/>TaskProvider & UserProvider"]
    C --> D["localStorage Persistence<br/>useStorageState ('user' & 'quickTaskDraft')"]
    C --> E["Direct JS DOM Updates<br/>domPersistence.ts (Title, Badge, Highlight)"]
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| **UI & Framework** | React 19, TypeScript 5.8, React Router 7 |
| **Components & Styling** | Material UI (MUI) 7, Emotion, `@dnd-kit` |
| **Build & PWA** | Vite 6.3, `vite-plugin-pwa`, Workbox |
| **Quality & Testing** | Vitest, ESLint, Prettier, GitHub Actions CI |
| **Hosting** | Vercel (with SPA rewrites in [`vercel.json`](vercel.json)) |

---

## 📁 Project Structure

<details>
<summary><strong>Click to expand directory tree</strong></summary>

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── bug_report.md        # Bug report template
│   ├── workflows/
│   │   └── ci.yml               # Typecheck, lint, test, and build pipeline
│   └── PULL_REQUEST_TEMPLATE.md # Pull request checklist
├── public/                      # App icons, PWA assets, and splash screens
├── scripts/                     # Splash screen generator scripts
├── src/
│   ├── assets/                  # App media assets
│   ├── components/
│   │   ├── settings/            # Settings dialog and preference tabs
│   │   ├── tasks/               # QuickAddTask, TaskItem, TasksList, EditTask, TaskMenu
│   │   ├── LogoutDialog.tsx     # Session reset with new generated username
│   │   └── Sidebar.tsx          # Navigation drawer
│   ├── constants/
│   │   ├── constants.ts         # Validation limits
│   │   └── defaultUser.ts       # Default user config & createDefaultUser()
│   ├── contexts/                # TaskContext/Provider & UserContext/Provider
│   ├── hooks/                   # useStorageState and utility hooks
│   ├── layouts/                 # MainLayout
│   ├── pages/                   # Home, AddTask, Categories, Purge, UserProfile, Sync
│   ├── services/                # Public repo metadata helper
│   ├── styles/                  # Styled components and animations
│   ├── theme/                   # MUI & custom theme configuration
│   ├── types/                   # TypeScript definitions
│   └── utils/                   # DOM persistence, username generator, and unit tests
├── .gitattributes               # Cross-platform LF line endings
├── .gitignore                   # Ignored build, cache, and dependency artifacts
├── CONTRIBUTING.md              # Contribution guidelines
├── LICENSE                      # MIT License
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── vercel.json                  # Vercel SPA rewrite rules
└── vite.config.ts               # Vite & Vitest configuration
```

</details>

---

## 💻 Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/Mohan4548/Todo_check_list.git
   cd Todo_check_list
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open locally** at [http://localhost:5173/](http://localhost:5173/) or visit the live deployment at [https://todo-check-list-psi.vercel.app/](https://todo-check-list-psi.vercel.app/).

> [!TIP]
> Use `npm run dev:host` to preview the app over HTTPS on other devices on your local network.

---

## 📜 Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run dev:host` | Start Vite with `--host` and HTTPS for LAN testing |
| `npm run build` | Typecheck with `tsc` and build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run test:typecheck` | Run TypeScript compiler check |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run Vitest unit tests (`npx vitest run` for single pass) |
| `npm run format` | Auto-fix lint issues and format code with Prettier |

---

## 🤝 Contributing

Contributions and suggestions are welcome! Check [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## 📄 License

Developed by **[@Mohan4548](https://github.com/Mohan4548)** · Licensed under the [MIT License](LICENSE).
