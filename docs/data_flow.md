# Data Flow Diagram - LexiDict

This diagram illustrates the sequence of events from when a user types a word to search, through validation, state transition, network fetching, error states, caching, and audio playing.

## Search & Playback Data Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant SearchBar as SearchBar Component
    participant Hook as useDictionary Hook
    participant Context as DictionaryContext (History)
    participant API as Dictionary API
    participant UI as HomeScreen UI
    participant Audio as AudioPlayer (Web/Native)

    User->>SearchBar: Inputs query & clicks Search
    SearchBar->>SearchBar: Validates input (letters/spaces/hyphens & length)
    alt Validation fails
        SearchBar->>User: Displays validation warning & shakes input bar
    else Validation passes
        SearchBar->>Hook: Triggers search(word)
        Hook->>UI: Sets loading=true, resets previous results/errors
        Hook->>API: Calls fetchWordDefinition(word)
        
        alt API returns 200 OK
            API-->>Hook: Returns dictionary entries JSON
            Hook->>Context: Adds word to history state & AsyncStorage
            Hook->>UI: Sets data=result, loading=false
            UI-->>User: Renders WordHeader, DefinitionCards, Synonyms
            User->>UI: Clicks Audio Play Button
            UI->>Audio: trigger play()
            Audio-->>User: Plays phonetic pronunciation audio
        else API returns 404 Not Found
            API-->>Hook: Throws NOT_FOUND
            Hook->>UI: Sets notFound=true, loading=false
            UI-->>User: Renders "Word not found" screen with suggestions/retry
        else Network/Server error
            API-->>Hook: Throws NETWORK_ERROR / other
            Hook->>UI: Sets error=message, loading=false
            UI-->>User: Renders connection/error screen with retry
        end
    end
```

## Step-by-Step Flow Explanation

1. **Validation (Steps 1–3)**: The user initiates search. `SearchBar` checks that query is not empty, does not exceed 40 characters, and contains only letters, spaces, and hyphens. If invalid, a shake animation occurs and an error banner is shown.
2. **Search Invocation (Steps 4–6)**: If valid, the query is sent to `useDictionary`. Previous data states are cleared and loading flags are raised.
3. **API Querying (Step 7)**: API request is dispatched to the Free Dictionary API.
4. **Successful Response (Steps 8–13)**: The dictionary payload is received, parsed, cached inside context and locally synced to device storage. The UI components display definitions and synonym lists. If play is clicked, platform-appropriate audio plays the selected phonetic URL.
5. **Exception Handling (Steps 14–19)**: If the word is missing (404) or network errors arise, specific fallback subcomponents are rendered allowing the user to troubleshoot or retry search.
