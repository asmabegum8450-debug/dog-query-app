# Dog Query App

A Vite + React app that uses TanStack Query to fetch, cache, and display dog data from the Dog API.

## Features

- Fetches dog breeds from `https://dogapi.dog/api/v2/breeds`
- Handles TanStack Query states: `isPending`, `isError`, and `isSuccess`
- Fetches detailed breed information from `/breeds/{id}` when a breed is selected
- Fetches random dog facts from `/facts`
- Fetches dog groups from `/groups`
- Organizes all results in a readable responsive UI

## How to Run

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## Project Structure

```text
src/
  api.js        # Dog API fetch helper functions
  App.jsx       # Main React app and TanStack Query components
  main.jsx      # QueryClientProvider setup
  styles.css    # Standalone app styles
```

## Demo Test Cases

Use these cases in your video demonstration.

### Normal Cases

1. **Load breed list**
   - Start the app.
   - Expected result: the app shows a loading state first, then displays dog breed cards.

2. **Select a breed**
   - Click any breed card.
   - Expected result: the breed details panel shows the breed name, description, life span, male weight, female weight, and hypoallergenic status.

3. **Load facts and groups**
   - Scroll to the facts and groups sections.
   - Expected result: dog facts and dog groups appear in their own organized sections.

### Edge Cases

1. **Network/API failure**
   - Turn off internet or block `https://dogapi.dog` in the browser devtools network tab, then refresh.
   - Expected result: the app displays a clear error message instead of crashing.

2. **No breed selected yet**
   - Refresh the app and look at the breed details panel before clicking any breed.
   - Expected result: the app says, “Choose a breed to see its full profile.”

3. **Slow network**
   - Use browser devtools Network throttling, such as Slow 3G, then refresh.
   - Expected result: loading messages/spinner appear while requests are pending.

## Submission Checklist

- Push this project to a new public GitHub repository.
- Include this README file.
- Record a video showing the normal and edge test cases above.
- Submit the public GitHub repository link and a public or unlisted YouTube video link.
