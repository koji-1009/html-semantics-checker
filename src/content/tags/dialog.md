---
tag: "dialog"
category: "interaction"
summary: "Represents a native modal or non-modal dialog box, providing built-in accessibility, focus trapping, and backdrop rendering without JavaScript libraries."
flutterAnalogy: "Similar to showDialog() in Flutter — a built-in mechanism to present an overlay that blocks or overlays the rest of the UI, with proper lifecycle management."
relatedTags: ["button"]
---

## When to Use

Use `<dialog>` for any overlay that requires user interaction before continuing, such as:
- Confirmation dialogs ("Are you sure you want to delete this?")
- Alert messages that need acknowledgment
- Modal forms (login, settings, quick-edit panels)
- Non-modal notifications or tooltips that need semantic dialog semantics

The native `<dialog>` element provides free focus trapping (modal mode), a backdrop layer, the `Escape` key to close, and correct ARIA role assignment — all without a JavaScript framework.

## Correct Usage

A modal confirmation dialog triggered by a button:

```html
<button id="open-dialog">Delete Item</button>

<dialog id="confirm-dialog">
  <h2>Confirm Deletion</h2>
  <p>Are you sure you want to delete this item? This action cannot be undone.</p>
  <div class="dialog-actions">
    <button id="cancel-btn">Cancel</button>
    <button id="confirm-btn">Delete</button>
  </div>
</dialog>

<script>
  const dialog = document.getElementById('confirm-dialog');
  document.getElementById('open-dialog').addEventListener('click', () => {
    dialog.showModal(); // Opens as a modal with backdrop and focus trap
  });
  document.getElementById('cancel-btn').addEventListener('click', () => {
    dialog.close(); // Closes and returns focus to the trigger
  });
</script>
```

Using `form method="dialog"` to close with a return value:

```html
<dialog id="settings-dialog">
  <h2>Settings</h2>
  <form method="dialog">
    <label for="theme">Theme:</label>
    <select id="theme" name="theme">
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
    <button type="submit" value="save">Save</button>
    <button type="submit" value="cancel">Cancel</button>
  </form>
</dialog>

<script>
  const dialog = document.getElementById('settings-dialog');
  dialog.addEventListener('close', () => {
    console.log('Return value:', dialog.returnValue); // 'save' or 'cancel'
  });
</script>
```

## Common Mistakes

Opening a dialog with `.show()` when modal behavior is needed:

```html
<!-- Wrong: .show() creates a non-modal dialog — no backdrop, no focus trap -->
<script>
  dialog.show(); // Non-modal: user can still interact with the page
</script>

<!-- Correct: use .showModal() for true modal dialogs -->
<script>
  dialog.showModal(); // Modal: backdrop appears, focus is trapped inside
</script>
```

Missing a heading inside the dialog:

```html
<!-- Wrong: no accessible name for the dialog -->
<dialog>
  <p>Are you sure?</p>
  <button>Yes</button>
  <button>No</button>
</dialog>

<!-- Better: include a heading or use aria-label -->
<dialog aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm Action</h2>
  <p>Are you sure?</p>
  <button>Yes</button>
  <button>No</button>
</dialog>
```

Not returning focus after closing:

```html
<!-- Wrong: closing with dialog.close() without tracking the trigger -->
<script>
  // The browser handles focus return automatically when using showModal()
  // Do NOT manually set focus to document.body after closing
  dialog.close(); // Browser returns focus to the element that opened it
</script>
```

## Decision Criteria

| Method | Behavior | Use When |
|---|---|---|
| `showModal()` | Modal, backdrop, focus trapped, Escape closes | Confirmations, forms requiring input |
| `show()` | Non-modal, no backdrop, page remains interactive | Contextual panels, non-blocking notifications |
| `form method="dialog"` | Submitting closes dialog, sets `returnValue` | Forms inside modals with multiple submit options |

Always prefer the native `<dialog>` element over custom `div`-based modals. The native element handles ARIA roles (`role="dialog"`), focus management, and keyboard interaction out of the box, reducing both code complexity and accessibility bugs.
