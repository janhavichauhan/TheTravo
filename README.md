# TheTravo - Shoe Store App

A React Native mobile application built with Expo for a shoe store marketplace. TheTravo is a modern, cross-platform app that works on Android, iOS, and Web.

## Project Overview

TheTravo is a shoe store application developed using:
- **React Native** - Cross-platform mobile framework
- **Expo** - Managed React Native development and deployment platform
- **React Navigation** - Stack and Bottom Tab navigation
- **Lucide React Native** - Modern icon library

## Quick Start

### Prerequisites
- Node.js and npm installed
- Expo CLI (optional, can use `npm run` commands)

### Installation

1. Clone or navigate to the project directory:
```bash
cd TheTravo
```

2. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server and choose your platform:

```bash
# Start Expo development server
npm run start

# Run on Android (requires Android emulator or device)
npm run android

# Run on iOS (macOS required, requires iOS simulator or device)
npm run ios

# Run in web browser
npm run web
```

## Project Structure

```
TheTravo/
├── App.js                          # Main App component with navigation
├── index.js                        # Entry point - registers root component
├── app.json                        # Expo app configuration (name, icons, splash screen, etc.)
├── package.json                    # Project metadata and dependencies
├── package-lock.json              # Locked dependency versions
├── README.md                       # This file
├── .gitignore                      # Git ignore rules
├── .expo/                          # Expo managed files and source code
│   ├── devices.json                # Connected devices configuration
│   ├── README.md                   # Expo README
│   └── src/                        # Application source code
│       ├── components/             # Reusable UI components
│       │   ├── CategoryList.js      # Category list component
│       │   ├── CustomInput.js       # Custom input field component
│       │   ├── HomeHeader.js        # Home screen header component
│       │   └── ProductCard.js       # Product card display component
│       ├── constants/              # App constants and theme
│       │   ├── data.js             # App data (products, categories, etc.)
│       │   └── theme.js            # Theme configuration (colors, fonts, etc.)
│       ├── navigation/             # Navigation configuration
│       │   └── AppNavigator.js     # Main app navigator (stack & tab navigation)
│       └── screens/                # App screens
│           ├── HomeScreen.js       # Home/main screen
│           ├── DetailsScreen.js    # Product details screen
│           ├── AddProductScreen.js # Add product screen
│           ├── SignInScreen.js     # Sign in/login screen
│           ├── RegisterScreen.js   # User registration screen
│           └── ProfileScreen.js    # User profile screen
└── node_modules/                  # Installed dependencies
```

## Key Directories & Files

### Root Level
| File | Purpose |
|------|---------|
| **App.js** | Main application component; sets up navigation (AppNavigator from `.expo/src/navigation/AppNavigator`); renders StatusBar |
| **index.js** | Entry point that registers the root App component with Expo |
| **app.json** | Expo configuration including app name, version, orientation, icons, splash screen, platform-specific settings |
| **package.json** | Project dependencies and npm scripts for running on different platforms |
| **assets/** | Icons and images used throughout the app (icon, adaptive icon, splash, favicon) |

### .expo/src/ Structure
| Directory | Contents | Purpose |
|-----------|----------|---------|
| **components/** | Reusable UI components | CategoryList, CustomInput, HomeHeader, ProductCard - shared components across screens |
| **constants/** | data.js, theme.js | App data (products, categories) and theme configuration (colors, fonts, spacing) |
| **navigation/** | AppNavigator.js | Main navigation setup with Stack and Bottom Tab navigators |
| **screens/** | 6 screen files | HomeScreen, DetailsScreen, AddProductScreen, SignInScreen, RegisterScreen, ProfileScreen |

## Dependencies

### Core Framework
- **expo** (~54.0.30) - Managed React Native platform
- **react** (19.1.0) - React library
- **react-native** (0.81.5) - React Native framework

### Navigation
- **@react-navigation/native** (^7.1.26) - Navigation library foundation
- **@react-navigation/stack** (^7.6.13) - Stack navigator (push/pop screens)
- **@react-navigation/bottom-tabs** (^7.9.0) - Bottom tab navigator
- **react-native-gesture-handler** (^2.29.1) - Gesture handling for navigation
- **react-native-screens** (~4.16.0) - Native screen containers
- **react-native-safe-area-context** (~5.6.0) - Safe area support

### UI & Icons
- **lucide-react-native** (^0.562.0) - Modern icon library for React Native
- **expo-status-bar** (~3.0.9) - Status bar customization

## Configuration

### App Configuration (`app.json`)
- **Name:** TheTravo
- **Slug:** TheTravo
- **Version:** 1.0.0
- **Orientation:** Portrait
- **New Architecture:** Enabled


## Application Architecture

### Screens (6 Total)
- **HomeScreen** - Main app screen displaying products
- **DetailsScreen** - Product details and information
- **AddProductScreen** - Add new products to store
- **SignInScreen** - User login functionality
- **RegisterScreen** - New user registration
- **ProfileScreen** - User account and profile management

### Components (4 Reusable)
- **ProductCard** - Card component for displaying products
- **CategoryList** - Category listing component
- **HomeHeader** - Header component for home screen
- **CustomInput** - Customizable input field component

### Navigation
AppNavigator.js sets up:
- Stack navigation for screen transitions
- Bottom tab navigation for main screen access

## Available Scripts

- `npm run start` - Start the Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser

## Platform Support

- ✅ **Android** - Via Android emulator or physical device
- ✅ **iOS** - Via iOS simulator or physical device (macOS required)
- ✅ **Web** - Via browser with Expo Web

## Notes

- This is a private project (see `package.json`)
- The app uses modern React (v19) with React Native 0.81.5
- Navigation is set up using React Navigation with stack and tab navigation options
- The app supports light user interface style by default
- Edge-to-edge display enabled for Android devices

## Next Steps

1. Create the navigation structure referenced in `App.js` (`.expo/src/navigation/AppNavigator.js`)
2. Add your app screens and components
3. Customize styling and branding
4. Test on your target platforms (Android, iOS, or Web)

## License

This project is private. Contact the maintainer for usage rights.
