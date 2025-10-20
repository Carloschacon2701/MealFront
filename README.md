# MealFront - Calorie Tracking App

A minimalist calorie tracking app built with React Native, Expo, and React Query, featuring a Cal.ai-inspired design.

## Features

- **Ultra-minimalist Design**: Clean, high-contrast interface with ample whitespace
- **React Query Integration**: Efficient data fetching and state management
- **Food Analysis**: Camera-based food recognition (placeholder implementation)
- **Calorie Tracking**: Daily progress visualization with circular progress ring
- **Weekly Analytics**: Chart-based insights and progress tracking
- **Meal Logging**: Clean meal cards with nutritional information

## Tech Stack

- **React Native** with **Expo**
- **TypeScript** for type safety
- **React Query** (@tanstack/react-query) for data management
- **React Navigation** for navigation
- **React Native Chart Kit** for data visualization
- **Expo Vector Icons** for iconography
- **React Native SVG** for custom components

## Project Structure

```
app/
├── (tabs)/
│   ├── index.tsx          # Dashboard screen with React Query
│   ├── explore.tsx        # Analytics screen
│   └── _layout.tsx        # Tab navigation layout
├── login.tsx              # Authentication screen
├── signup.tsx             # Registration screen
├── food-analyzer.tsx      # Food analysis screen
└── _layout.tsx            # Root layout with QueryClient

components/
├── CalorieRing.tsx        # Circular progress component
├── MealCard.tsx           # Meal display component
├── WeeklyChart.tsx        # Chart visualization
└── CustomTabBar.tsx       # Custom tab bar with FAB

hooks/
└── useWeeklyData.ts       # React Query hook for data fetching
```

## Key Features Implemented

### 1. React Query Integration
- Custom `useWeeklyData` hook for data fetching
- Loading and error states
- Automatic refetching and caching
- Pull-to-refresh functionality

### 2. Minimalist UI Components
- **CalorieRing**: SVG-based circular progress indicator
- **MealCard**: Clean meal display with icons and nutritional info
- **WeeklyChart**: Flat, minimalist chart visualization
- **CustomTabBar**: Floating action button for food analysis

### 3. Navigation Structure
- Custom tab bar with central floating action button
- Authentication flow (Login/Signup)
- Food analyzer modal-style screen
- Dashboard and Analytics tabs

### 4. Data Visualization
- Weekly calorie intake charts
- Daily progress tracking
- Statistical insights and trends
- Clean, flat design aesthetic

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on your preferred platform:
   ```bash
   npm run ios     # iOS Simulator
   npm run android # Android Emulator
   npm run web     # Web browser
   ```

## Design Philosophy

The app follows a strict minimalist design approach inspired by Cal.ai:

- **Color Palette**: Black, White, and subtle grays only
- **Typography**: Bold, clean fonts with clear hierarchy
- **Spacing**: Generous whitespace for breathing room
- **Interactions**: Subtle, purposeful animations
- **Data Display**: Clean charts and progress indicators

## Future Enhancements

- Real camera integration for food analysis
- Backend API integration
- User authentication system
- Data persistence
- Push notifications
- Advanced analytics and insights