# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React Native mobile app built with Expo (SDK 56), React 19, and React Native 0.85 for farm data management. Supports offline-first data entry with action queuing and automatic sync. Requires Node >= 20 (see `.nvmrc`).

## Commands

- **Start dev server**: `npm start` (Expo CLI)
- **Run on platform**: `npm run ios`, `npm run android`, `npm run web`
- **Run all tests**: `npm test` (jest --watch-all --verbose)
- **Run single test**: `npx jest path/to/test.js`
- **Run tests matching pattern**: `npx jest --testPathPattern="authSlice"`

## Architecture

### State Management (Redux Toolkit)

Feature-based organization in `features/` — each domain has a slice (reducers) and thunk (async API calls):
- `auth/` — JWT authentication, login/logout
- `farms/` — farm list, selection
- `data/` — farm measurements/data entries
- `regions/` — farm regions/locations
- `randomNames/` — random name generator

Store configured in `app/store.js` with redux-persist (AsyncStorage) and react-native-offline middleware.

### Offline Support (react-native-offline)

Async thunks that should work offline are wrapped with `interceptInOffline: true` and `meta.retry: true`. When offline, these actions queue in `network.actionQueue` and replay when connectivity returns. The `networkTransform` in `store.js` handles persisting/rehydrating the queue. Action registry in `app/actionRegistry.js` maps action names to functions for deserialization.

### Navigation (@react-navigation)

Conditional stack in `App.js`:
- Unauthenticated → `LoginScreen`
- Authenticated → `HomeScreen` (farm list) → `FarmTabNavigation` (bottom tabs: Information, Data, Add Data, Random Name Generator)

### API Pattern

Thunks use the fetch API with JWT from AsyncStorage (`utils/tokenManager.js`). Base URL comes from `.env` (`API_URL`). All API calls follow the pattern: get token → fetch with Authorization header → check `response.ok` → parse JSON → return data or `rejectWithValue`.

### Forms

Formik + Yup validation schemas defined in `utils/formValidators.js`.

## Testing

- **Framework**: Jest with jest-expo preset
- **Component testing**: @testing-library/react-native
- **Test helpers**: `test-utils/test-redux-store.js` provides `renderWithProviders()` to wrap components with Redux
- **Data factories**: `test-utils/data-factory.js` uses @faker-js/faker for test data
- **API mocking**: msw (Mock Service Worker)
- **Mocks**: `__mocks__/` directory for AsyncStorage etc.
- **Test files**: `__tests__/` directory mirrors source structure

### UI Components

Uses plain React Native (View, Text, TextInput, Pressable) + StyleSheet for layout and styling. react-native-paper for interactive components (Button, Switch, Menu, DataTable). @expo/vector-icons for icons. Spacing/font size constants in `constants/spacing.js`.

## Key Conventions

- Colors centralized in `constants/colours.js` — use these constants, don't hardcode hex values
- Spacing scales in `constants/spacing.js` — use for consistent margins/padding
- Data table column config in `constants/dataTableConstants.js`
- Environment variables via react-native-dotenv (`.env` for dev, `.env.test` for tests)
- Prettier configured with single quotes (`.prettierrc`)
- Token-authenticated thunks use `getValidToken()` from `utils/tokenManager.js` which rejects if expired
