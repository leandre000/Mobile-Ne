# System Architecture - LexiDict

LexiDict is built as a cross-platform (Web, Android, iOS) universal application using React Native, Expo, and Expo Router.

## Component Hierarchy & Architecture Diagram

```mermaid
graph TD
    subgraph Client ["Expo Client Application"]
        Layout["RootLayout / WebShell (_layout.web.tsx / _layout.tsx)"]
        HomeScreen["HomeScreen (index.tsx)"]
        SearchBar["SearchBar Component"]
        DefinitionCard["DefinitionCard Component"]
        AudioButton["AudioButton Component"]
        DrawerContent["DrawerContent Component"]
        
        subgraph State ["State & Context Layer"]
            DictProvider["DictionaryProvider (context)"]
            UseDict["useDictionary Hook"]
        end
    end

    subgraph Service ["External & Platform Interfaces"]
        API["Free Dictionary API (axios)"]
        AudioWeb["Web Audio Element (HTML5)"]
        AudioNative["expo-audio Player (Native)"]
    end

    Layout --> DrawerContent
    Layout --> HomeScreen
    HomeScreen --> SearchBar
    HomeScreen --> DefinitionCard
    HomeScreen --> UseDict
    HomeScreen --> DictProvider
    DefinitionCard --> AudioButton
    HomeScreen --> AudioButton
    UseDict --> API
    AudioButton --> AudioWeb
    AudioButton --> AudioNative
```

## Description of Architectural Modules

1. **Routing Shell (`_layout.tsx`, `_layout.web.tsx`)**: Manages the root structures. Web shell implements a collapsible sidebar matching Radix styles, while the Native shell sets up a gesture drawer.
2. **Context Layer (`DictionaryProvider`)**: Holds the local states such as search history list, profile sync preferences, and feeds searches globally.
3. **Dictionary Hooks (`useDictionary`)**: Orchestrates the API requests using Axios, loading states, error exceptions, and successful history additions.
4. **Interactive Components (`SearchBar`, `AudioButton`, `DefinitionCard`)**: Self-contained visual components. `AudioButton` implements unified HTML5 Audio controls for Web browsers and uses `expo-audio` native structures on Android/iOS.
