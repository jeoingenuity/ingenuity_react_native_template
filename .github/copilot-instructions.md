# Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

This is a React Native + Expo + TypeScript project template with a modern mobile development stack.

## Stack & Architecture

- **Core**: React Native (Expo-managed), TypeScript (strict mode)
- **State Management**: Zustand stores in `/src/stores`
- **Data Fetching**: TanStack Query with Apisauce REST client
- **Validation**: Zod schemas for API responses and forms
- **Storage**: MMKV for persistent data
- **Navigation**: React Navigation (stack + tab)
- **UI**: FlashList for performance, Reanimated v3+
- **Localization**: Expo Localization with i18n files in `/src/locales`
- **Testing**: Jest + React Native Testing Library
- **Development**: Storybook, Reactotron, ESLint, Prettier

## Coding Guidelines

- Use TypeScript strict mode - always define proper types
- Follow the established folder structure in `/src`
- Use Zustand for client state, TanStack Query for server state
- Validate API responses with Zod schemas
- Use FlashList instead of FlatList for performance
- Implement proper error boundaries and loading states
- Follow React Navigation patterns for screen navigation
- Use Expo APIs when available before third-party libraries
- Write stories for reusable components in Storybook
- Include proper unit tests for utilities and business logic

## File Organization

- Components in `/src/components` should be reusable across features
- Feature-specific logic in `/src/features` with co-located components
- API clients and schemas in `/src/services/api`
- Custom hooks in `/src/hooks`
- Navigation configuration in `/src/navigation`
- Zustand stores in `/src/stores`
- Localization files in `/src/locales`
- Utility functions in `/src/utils`

## Best Practices

- Use proper TypeScript interfaces and types
- Implement proper error handling with try-catch blocks
- Use React.memo and useMemo for performance optimization
- Follow React Native performance best practices
- Implement proper loading and error states in UI components
- Use consistent naming conventions (camelCase for variables, PascalCase for components)
- Write self-documenting code with meaningful variable names
- Add JSDoc comments for complex functions and components
