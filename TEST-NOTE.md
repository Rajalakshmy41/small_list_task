# Final Test Note — Small Task List (TASK-FSD-02)

## 1. Required Checks Verification

| # | Required Check | Status | Verified Behavior |
|---|---|---|---|
| 1 | Connect the Add button or form to add nonblank text | Pass | Submitting `#form` via the **Add Task** button or pressing **Enter** trims `#text` (`input.value.trim()`), appends nonblank tasks to `tasks`, clears and refocuses the input, and rejects empty or whitespace-only submissions with a visible error in `#message`. |
| 2 | Add a Delete action for each task | Pass | Each rendered `<li>` in `#list` includes a `Delete` `<button type="button">` that removes the task at its index (`tasks.splice(index, 1)`), saves, re-renders, and announces `"Task deleted."`. |
| 3 | Use the supplied save/load helper after changes | Pass | Both adding and deleting call `save()` to persist `tasks` as JSON under `localStorage` key `'practice-tasks'`. On page load, `tasks` is loaded from `'practice-tasks'` inside `try/catch`, validated with `Array.isArray(saved)` and filtered to nonblank strings. |
| 4 | Refresh and show that saved tasks return | Pass | After adding 3 tasks and deleting 1, reloading the page restored the remaining 2 tasks automatically from `localStorage['practice-tasks']`. |

## 2. Test Cases Run (Synthetic Practice Data)

Tested in headless Google Chrome over local HTTP (`index.html`), with **0 console errors** and **0 uncaught exceptions**.

### Initial Empty State
- Cleared `localStorage` and reloaded.
- Observed `#empty-state` visible (`"Your task list is empty. Add a task above to get started!"`), `#task-count` showing `"0 tasks"`, `#list` empty (`0` items), and `localStorage.getItem('practice-tasks')` equal to `null`.
- Screenshot: `screenshots/01-empty-state.png`.

### Boundary / Failure Case — Empty and Whitespace-Only Input
- Submitted `#form` with `""` (empty string) and `"    "` (spaces only).
- Both submissions were rejected: `#message` displayed `"Please enter a task before adding. Blank tasks are not allowed."` with `.is-error`, `#list` remained at `0` items, and `localStorage` remained `null`.

### Ordinary Case — Adding, Deleting, and Refreshing
1. Typed `"Read JavaScript arrays guide"` and clicked **Add Task** -> added to list (`1 task`).
2. Typed `"Practice DOM manipulation"` and pressed **Enter** -> added to list (`2 tasks`).
3. Typed `"Verify <textContent> escaping"` and clicked **Add Task** -> added to list (`3 tasks`); DOM `innerHTML` confirmed `"Verify &lt;textContent&gt; escaping"` (literal text, not interpreted as HTML).
4. Clicked **Delete** on `"Practice DOM manipulation"` -> removed from list (`2 tasks`), `#message` showed `"Task deleted."`, and `localStorage.getItem('practice-tasks')` updated to `["Read JavaScript arrays guide","Verify <textContent> escaping"]`.
5. Reloaded the page -> both tasks returned automatically (`"2 tasks"`), `#empty-state` stayed hidden.
6. Screenshot (desktop `1280x900`): `screenshots/02-tasks-restored-desktop.png`.

### Responsive Layout Check
- Tested mobile viewport (`375x812`): `document.documentElement.scrollWidth` (`375`) equaled `window.innerWidth` (`375`), confirming zero horizontal overflow.
- Screenshot (mobile `375x812`): `screenshots/03-tasks-restored-mobile.png`.

## 3. What Was Changed & Design Decision

- **What was changed:** Kept the untouched starter pack in `task-fsd-02-beginner-20261028/` and implemented the working app in the root `index.html`, `style.css`, and `app.js`, preserving the starter IDs (`#form`, `#text`, `#list`, `#message`), `practice-tasks` LocalStorage key, `save()`/`render()` structure, and `textContent`-based rendering while adding validation feedback, empty-state messaging, task counter, and responsive styling.
- **One decision explained:** I kept `#empty-state` as a separate paragraph from `#message` instead of putting the empty-list prompt inside `#message`. That way, if the list is empty and the user submits blank text (or deletes the final task), `#message` can display clear error or confirmation feedback without hiding the empty-list prompt.
- **One thing learned:** Rendering user-entered strings with `textContent` instead of `innerHTML` prevents angle brackets like `<textContent>` from being parsed as HTML elements, keeping dynamic DOM updates safe and simple.
