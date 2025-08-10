# 🚀 Ingenuity React Native Template

A modern, production-ready React Native + Expo + TypeScript template with a comprehensive tech stack optimized for building scalable mobile applications.

## 📱 Features

This template includes working examples of:
- ✅ **State management** with Zustand
- ✅ **API calls** with TanStack Query + Apisauce + Zod
- ✅ **High-performance lists** with FlashList
- ✅ **Internationalization** with Expo Localization
- ✅ **Custom fonts** with Expo Font
- ✅ **Navigation** with React Navigation
- ✅ **Persistent storage** with MMKV
- ✅ **Testing setup** with Jest
- ✅ **TypeScript** strict mode
- ✅ **ESLint + Prettier** configuration

## 🧩 Tech Stack

### 📦 Core
- **React Native** (Expo-managed workflow)
- **TypeScript** with strict mode
- **Hermes** JS engine for better performance

### ⚛️ State & Data
- **Zustand** - Lightweight state management with persistence
- **TanStack Query** - Data fetching & caching with devtools
- **Zod** - Schema validation for API responses and forms
- **Apisauce** - REST API client
- **MMKV** - Fast persistent storage

### 🎨 UI & UX
- **React Navigation** - Stack + tab navigation
- **FlashList** - High-performance list component
- **React Native Reanimated v3+** - Smooth animations
- **Expo Font** - Custom font loading
- **Expo Localization** - Multi-language support with RTL
- **react-native-keyboard-controller** - Keyboard-aware screens
- **react-native-edge-to-edge** - Immersive UI

### 🧪 Testing & Dev Experience
- **Jest** - Unit testing framework
- **ESLint + Prettier** - Code formatting and linting
- **TypeScript** - Type safety

## 🗂️ Project Structure

```
src/
├── components/         # Shared UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   └── index.ts
├── screens/           # Navigation screens
│   ├── HomeScreen.tsx
│   ├── PostsScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── SettingsScreen.tsx
│   ├── LoginScreen.tsx
│   ├── PostDetailScreen.tsx
│   └── index.ts
├── navigation/        # Navigation configuration
│   └── AppNavigator.tsx
├── stores/           # Zustand stores
│   ├── useAuthStore.ts
│   └── useThemeStore.ts
├── services/         # External services
│   └── api/
│       ├── client.ts
│       ├── schemas.ts
│       └── index.ts
├── hooks/            # Custom React hooks
│   └── useApi.ts
├── utils/            # Helper functions
│   └── test-setup.ts
├── locales/          # Internationalization files
│   ├── en.json
│   ├── es.json
│   └── index.ts
└── assets/
    └── fonts/        # Custom fonts
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Install dependencies:**
```bash
npm install
# or
yarn install
```

2. **Start the development server:**
```bash
npm run dev
# or
yarn dev
```

3. **Run on device/simulator:**
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on physical device

## 📜 Available Scripts

- `npm run dev` - Start Expo development server
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

Tests are located in `__tests__` directories alongside components. Example test structure:
```typescript
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = render(<Button title="Test" onPress={() => {}} />);
    expect(getByText('Test')).toBeTruthy();
  });
});
```

## 🗂️ Key Features Explained

### State Management (Zustand)
```typescript
// stores/useThemeStore.ts
export const useThemeStore = create<ThemeState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({ 
    theme: state.theme === 'light' ? 'dark' : 'light' 
  })),
}));
```

### API Integration (TanStack Query + Apisauce + Zod)
```typescript
// hooks/useApi.ts
export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const result = await postApi.getPosts();
      if (result.error) throw new Error(result.error);
      return result.data;
    },
  });
};
```

### Localization
```typescript
import { useTranslation } from '../locales';

const { t } = useTranslation();
// Usage
<Text>{t('common.loading')}</Text>
```

### Persistent Storage (MMKV)
```typescript
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();
// Store data
storage.set('user_token', 'abc123');
// Retrieve data
const token = storage.getString('user_token');
```

## 🎨 Theming

The app supports light and dark themes. Theme state is managed with Zustand and persisted with MMKV.

```typescript
const { theme, toggleTheme, isDarkMode } = useThemeStore();
```

## 🌍 Internationalization

Support for multiple languages with automatic fallback:

1. Add translations to `src/locales/*.json`
2. Use `t('key')` function in components
3. Language is auto-detected from device settings

## 🔧 Configuration

### ESLint & Prettier
Pre-configured with React Native and TypeScript rules. Customize in `.eslintrc.json` and `.prettierrc`.

### TypeScript
Strict mode enabled for better type safety:
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

## 📚 Adding New Features

### 1. New Screen
```typescript
// src/screens/NewScreen.tsx
export const NewScreen = () => {
  const { isDarkMode } = useThemeStore();
  
  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <Text>New Screen</Text>
    </SafeAreaView>
  );
};
```

### 2. New Store
```typescript
// src/stores/useNewStore.ts
interface NewState {
  data: string;
  setData: (data: string) => void;
}

export const useNewStore = create<NewState>((set) => ({
  data: '',
  setData: (data) => set({ data }),
}));
```

### 3. New API Service
```typescript
// src/services/api/newService.ts
export const newApi = {
  getData: async () => {
    const response = await api.get('/data');
    return handleApiResponse<DataType>(response, DataSchema);
  },
};
```

## 🚀 Deployment

### Expo Build Service (EAS)
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Configure project
eas build:configure

# Build for production
eas build --platform all
```

### Publishing Updates
```bash
eas update --branch production
```

## 🛠️ Future Enhancements

Ready to add:
- **Storybook**: Component development environment
- **Maestro E2E Testing**: End-to-end testing framework
- **Analytics**: Expo Analytics or Firebase
- **Push Notifications**: Expo Notifications setup
- **Deep Linking**: React Navigation deep linking
- **Offline Support**: TanStack Query offline capabilities
- **Code Push**: Over-the-air updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make changes with tests
4. Run linting and tests (`npm run lint && npm run test`)
5. Commit changes (`git commit -m 'Add amazing feature'`)
6. Push to branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

MIT License - see LICENSE file for details.

## 🎯 What's Included

- ✅ **Authentication Flow** - Login/logout with persistent state
- ✅ **Navigation** - Stack and tab navigation with examples
- ✅ **API Integration** - REST API with caching and error handling
- ✅ **Theme System** - Light/dark mode with persistence
- ✅ **Internationalization** - Multi-language support
- ✅ **Performance** - FlashList for large datasets
- ✅ **Type Safety** - TypeScript throughout
- ✅ **Testing** - Jest setup with mocks
- ✅ **Code Quality** - ESLint + Prettier configuration

---

**Built with ❤️ for the React Native community**
