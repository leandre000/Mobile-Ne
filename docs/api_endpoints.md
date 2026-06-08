# Backend API Endpoints Outline - LexiDict

These proposed REST API endpoints will allow the application to synchronize search logs, user profiles, word bookmarks, and custom vocabulary lists.

## REST API Resources

### 1. Authentication & User Accounts
- `POST /api/v1/auth/signup`
  - **Description**: Registers a new user.
  - **Body**: `{ email, password, name }`
- `POST /api/v1/auth/login`
  - **Description**: Authenticates user and returns JWT token.
  - **Body**: `{ email, password }`
- `POST /api/v1/auth/logout`
  - **Description**: Invalidates current authentication session.

### 2. Search History Sync
- `GET /api/v1/history`
  - **Description**: Returns all history items saved for the logged-in user.
- `POST /api/v1/history`
  - **Description**: Appends a searched word to the user's account logs.
  - **Body**: `{ word, timestamp }`
- `DELETE /api/v1/history/:word`
  - **Description**: Removes a single search query item.
- `DELETE /api/v1/history`
  - **Description**: Wipes all search logs.

### 3. Bookmarks & Favorites
- `GET /api/v1/bookmarks`
  - **Description**: Returns starred/bookmarked words.
- `POST /api/v1/bookmarks`
  - **Description**: Saves a word definition to favorites.
  - **Body**: `{ word, definitionPayload }`
- `DELETE /api/v1/bookmarks/:word`
  - **Description**: Removes word from bookmarks.

### 4. Curator Features & Custom Lists
- `GET /api/v1/words/word-of-the-day`
  - **Description**: Retrieves the daily curated word.
- `GET /api/v1/lists`
  - **Description**: Lists all user-created custom study lists (e.g. "GRE Prep").
- `POST /api/v1/lists`
  - **Description**: Creates a new custom word list container.
  - **Body**: `{ listName, description }`
- `POST /api/v1/lists/:listId/words`
  - **Description**: Adds a word definition to the specified list.
  - **Body**: `{ word }`
