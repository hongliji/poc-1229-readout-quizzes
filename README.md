# poc-1229-readout-quizzes

Unified Astro static website combining **Fill-in** (`poc-readout-fillin-quizzes`) and **Single-Choice** (`poc-readout-single-choice-quizzes`) English vocabulary quizzes with synchronized word-by-word **Read Out** playback and Mandarin translations.

## Features

- **Home Page (`/`)**: Summarizes all quiz collections (Fill-in & Single-Choice) with search, type filters, quiz/question counts, and quick links to each collection.
- **Per-Collection Hub (`/<collection>/`)**: Dedicated overview page for each collection (e.g. `/fillin-1/`, `/single-choice-1/`).
- **Per-Quiz Interactive Page (`/<collection>/<quiz>/`)**:
  - **Fill-in quizzes**: Spelling inputs with first/last-letter clues, instant scoring, hints, Read Out drawer with Voice/Speed controls, word-by-word highlighting, and Mandarin translation displayed below the animation.
  - **Single-Choice quizzes**: Instant answer checking, hints, detailed explanations, filter-wrong mode, score summary, Read Out panel with Voice/Speed controls, word-by-word highlighting, and Mandarin translation displayed below the animation.
- **Zero-config multi-collection scaling**: Automatically discovers any collection folder under `src/data/` (`fillin-1`, `fillin-2`, `fillin-3`, `single-choice-1`, `single-choice-2`, `single-choice-3`, etc.) with no file name conflicts and no code changes required.

## Project Structure

```text
├── .github/workflows/deploy.yml       # Build, verify all collections, & deploy to GitHub Pages
├── astro.config.mjs                   # Static build + auto GitHub Pages base path detection
├── public/favicon.svg
└── src/
    ├── data/
    │   ├── fillin-1/                  # Fill-in collection 1 -> /fillin-1/
    │   │   ├── quiz-01.json           # -> /fillin-1/quiz-01/
    │   │   ├── ...
    │   │   └── quiz-06.json           # -> /fillin-1/quiz-06/
    │   └── single-choice-1/           # Single-choice collection 1 -> /single-choice-1/
    │       ├── quiz-001.json          # -> /single-choice-1/quiz-001/
    │       └── quiz-002.json          # -> /single-choice-1/quiz-002/
    ├── lib/
    │   └── collections.ts             # Auto-discovers, validates, and sorts all collections & quizzes
    ├── layouts/
    │   ├── HubLayout.astro
    │   └── QuizLayout.astro
    ├── components/
    │   ├── FillinCollectionHub.astro
    │   ├── FillinQuizApp.astro
    │   ├── SingleChoiceCollectionHub.astro
    │   └── SingleChoiceQuizApp.astro
    ├── styles/
    │   └── global.css
    └── pages/
        ├── index.astro                # Home page summarizing all quiz collections
        └── [collection]/
            ├── index.astro            # Individual quiz collection overview page
            └── [quiz].astro           # Individual quiz page
```

## Adding More Quiz Collections (`fillin-2`, `single-choice-2`, ...)

Simply create a new folder under `src/data/` and drop quiz JSON files inside — no code changes needed!

### Example: Add a new Fill-in collection (`fillin-2`)
1. Create `src/data/fillin-2/`
2. Add `quiz-01.json`, `quiz-02.json`, ... using the fill-in JSON format (including optional `"translation"` per question).
3. Astro automatically generates:
   - A new collection card on the Home Page (`/`)
   - Collection hub at `/fillin-2/`
   - Quiz pages at `/fillin-2/quiz-01/`, `/fillin-2/quiz-02/`, ...

### Example: Add a new Single-Choice collection (`single-choice-2`)
1. Create `src/data/single-choice-2/`
2. Add `quiz-001.json`, `quiz-002.json`, ... using the single-choice JSON format (including optional `"translation"` per question).
3. Astro automatically generates:
   - A new collection card on the Home Page (`/`)
   - Collection hub at `/single-choice-2/`
   - Quiz pages at `/single-choice-2/quiz-001/`, `/single-choice-2/quiz-002/`, ...

### Optional Collection Metadata (`collection.json`)
Collection type (`fillin` vs `single-choice`), title, subtitle, and description are automatically inferred from the quiz JSON files. If you want to customize a collection's card or hub text (or explicit sort order), you may optionally add `src/data/<collection>/collection.json`:

```json
{
  "type": "fillin",
  "title": "龍騰英語高一上學期第九課字彙練習",
  "subtitle": "英語字彙填充題練習",
  "description": "第九課字彙填充題與例句朗讀翻譯練習。",
  "order": 3
}
```

## Local Development

Requires Node.js 22+:

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Build static site into ./dist
npm run preview   # Preview built site locally
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically builds, verifies all collections & quiz HTML files, and deploys to `https://<username>.github.io/poc-1229-readout-quizzes/`.
