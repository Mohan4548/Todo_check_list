# Contributing to Todo Check List

Thank you for contributing! Please follow these guidelines to keep the repository clean and consistent.

## Local Development

```bash
git clone https://github.com/Mohan4548/Todo_check_list.git
cd Todo_check_list
npm install
npm run dev
```

## Before Opening a Pull Request

Run all verification checks locally:

```bash
npm run test:typecheck
npm run lint
npx vitest run
npm run build
```

Format modified files with Prettier/ESLint if needed:

```bash
npm run format
```

## Guidelines

- Keep components small, typed, and accessible (support both mouse click and keyboard interaction where applicable).
- Add or update unit tests under `src/**/__tests__/` for new utility logic.
- Ensure `localStorage` access handles missing or malformed values safely.
