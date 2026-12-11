# My Task List — EdBytes Milestone 3 (`TASK-FSD-02`)

A clean, responsive, vanilla JavaScript task management app built from the EdBytes Milestone 3 (`beginner-20261028`) starter pack.

## Features

- Add tasks via the **Add Task** button or by pressing **Enter**.
- Reject empty or whitespace-only input with a clear validation message.
- Delete any task individually with its **Delete** button.
- Automatic save and load using `localStorage` (`practice-tasks` key) so tasks persist across browser refreshes.
- Friendly empty-state message when no tasks are present, live task counter, and XSS-safe rendering via `textContent`.
- Responsive layout for desktop and mobile viewports.

## Project Structure

```text
small_task_list/
├── index.html                        # Completed application markup
├── style.css                         # Responsive styles
├── app.js                            # Task list state, DOM rendering & LocalStorage logic
├── PASS-CHECKLIST.md                 # Completed required checks checklist
├── TEST-NOTE.md                      # Test report and reflection note
├── README.md                         # Project documentation & deployment guide
├── screenshots/                      # Verified browser screenshots
│   ├── 01-empty-state.png
│   ├── 02-tasks-restored-desktop.png
│   └── 03-tasks-restored-mobile.png
└── task-fsd-02-beginner-20261028/    # Untouched original starter pack backup
```

## Running Locally

Because the app uses plain HTML, CSS, and JavaScript with `localStorage`, you can run it in either of two ways:

1. **Direct open:** Open `index.html` directly in any modern browser.
2. **Local static server (recommended):**
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

## Testing

See [TEST-NOTE.md](TEST-NOTE.md) and [PASS-CHECKLIST.md](PASS-CHECKLIST.md) for the full test report covering:
- Empty-state display
- Blank and whitespace-only rejection
- Adding tasks via button click and Enter key
- `textContent` HTML-escaping safety
- Deleting tasks and `localStorage` persistence across refresh
- Mobile responsiveness (`375px`) and zero console errors

## Deploying (GitHub Pages or Netlify)

### GitHub Pages
1. Push this folder to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

### Netlify
1. Log in to Netlify and click **Add new site → Deploy manually** (or **Import an existing project** from GitHub).
2. Drag and drop the `small_task_list` folder (or select the repo with build command empty and publish directory `.`).
