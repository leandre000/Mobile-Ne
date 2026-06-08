# Pages & Router Structure - LexiDict

These screens and Expo Router pages are planned to scale LexiDict into a fully featured vocabulary building application.

## Routing Directory Structure

The application will use file-based routing nested within `src/app/`:

```
src/
  app/
    index.tsx             # Home Screen (Search)
    history.tsx           # Search History Screen
    bookmarks.tsx         # Saved/Starred Words Screen
    flashcards.tsx        # Review / Flashcards Game Screen
    settings.tsx          # Settings & Account Profile Screen
    lists/
      index.tsx           # Custom Lists Index View
      [listId].tsx        # Custom List Details View
```

## Screen Specification

### 1. Home (Search)
*   **Path**: `src/app/index.tsx`
*   **Function**: Houses the main search interface, dynamic word titles, and cards displaying definitions, examples, synonyms, and antonyms.

### 2. Search History Log
*   **Path**: `src/app/history.tsx`
*   **Function**: A clean scrollable layout displaying all previous search queries chronologically. Allows the user to click a word to instantly search it again, or delete it from history.

### 3. Bookmarked / Starred Words
*   **Path**: `src/app/bookmarks.tsx`
*   **Function**: Keeps a collection of starred words that are cached locally for offline lookups. Displays a list of cards that expand to reveal definitions.

### 4. Flashcard Review Game
*   **Path**: `src/app/flashcards.tsx`
*   **Function**: Uses a swipeable card deck layout (front: word & phonetic, back: definition & example) to help users review and study bookmarked vocabulary.

### 5. Custom Vocabulary Lists
*   **Path**: `src/app/lists/index.tsx` & `src/app/lists/[listId].tsx`
*   **Function**: Lists custom study decks created by the user. Clicking on a deck displays the details screen which lists all definitions saved to that specific category.

### 6. Settings & Profile Manager
*   **Path**: `src/app/settings.tsx`
*   **Function**: Contains toggles for theme selector (Auto/Light/Dark), haptic vibration settings, account synchronization settings, and data management options (clearing history, local backup).
