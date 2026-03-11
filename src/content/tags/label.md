---
tag: "label"
category: "form"
summary: "Associates a visible text description with a form control. Every interactive form field must have a label so that screen readers can announce what the field is for."
flutterAnalogy: "Similar to InputDecoration.labelText in Flutter's TextField — it provides a visible, associated caption that floats above the input to identify its purpose."
relatedTags: ["input", "select", "textarea"]
---

## When to Use

Use `<label>` for every form control that accepts user input: `<input>`, `<select>`, `<textarea>`, and custom controls. A label:
- Tells the user what data to enter
- Is read aloud by screen readers when the field receives focus
- Increases the clickable/tappable target area (clicking the label focuses its control)

There is no valid reason to omit a label from an interactive form control. If you need a visually hidden label (e.g., for a search bar where the placeholder suffices visually), hide it with CSS rather than removing it from the DOM.

## Correct Usage

Explicit association using the `for` attribute (recommended):

```html
<!-- The label's "for" value matches the input's "id" -->
<div class="form-field">
  <label for="email">Email Address</label>
  <input type="email" id="email" name="email" autocomplete="email">
</div>

<div class="form-field">
  <label for="country">Country</label>
  <select id="country" name="country">
    <option value="us">United States</option>
    <option value="ca">Canada</option>
  </select>
</div>

<div class="form-field">
  <label for="message">Message</label>
  <textarea id="message" name="message" rows="5"></textarea>
</div>
```

Implicit association by wrapping (also valid):

```html
<!-- The control is a descendant of the label — no id/for needed -->
<label>
  Email Address
  <input type="email" name="email">
</label>

<!-- Useful for checkbox/radio pairs where the label is inline -->
<label>
  <input type="checkbox" name="terms"> I agree to the Terms of Service
</label>
```

Visually hidden label (accessible but not visible):

```html
<style>
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
</style>

<label for="search" class="sr-only">Search</label>
<input type="search" id="search" name="q" placeholder="Search products...">
```

## Common Mistakes

Using `placeholder` instead of a `<label>`:

```html
<!-- Wrong: placeholder disappears when typing and has poor contrast -->
<input type="text" name="name" placeholder="Full Name">

<!-- Correct: always use a label; placeholder can supplement but not replace -->
<label for="name">Full Name</label>
<input type="text" id="name" name="name" placeholder="e.g. Jane Doe">
```

Associating a label incorrectly (mismatched `for`/`id`):

```html
<!-- Wrong: for="username" but input id="user-name" — no association -->
<label for="username">Username</label>
<input type="text" id="user-name" name="username">

<!-- Correct: for and id must match exactly -->
<label for="username">Username</label>
<input type="text" id="username" name="username">
```

Using `aria-label` instead of a visible label without good reason:

```html
<!-- Wrong: aria-label is invisible — sighted users get no benefit -->
<input type="email" name="email" aria-label="Email Address">

<!-- Correct: use a visible label; use aria-label only for icon-only controls -->
<label for="email">Email Address</label>
<input type="email" id="email" name="email">

<!-- Acceptable: icon button where no visible text is present -->
<button type="button" aria-label="Close dialog">
  <svg aria-hidden="true">...</svg>
</button>
```

Labeling a group of checkboxes incorrectly:

```html
<!-- Wrong: individual labels don't convey the group's purpose -->
<label for="opt1">Option 1</label><input type="checkbox" id="opt1" name="opts" value="1">
<label for="opt2">Option 2</label><input type="checkbox" id="opt2" name="opts" value="2">

<!-- Correct: use fieldset + legend to label the group -->
<fieldset>
  <legend>Notification Preferences</legend>
  <label><input type="checkbox" name="notify" value="email"> Email</label>
  <label><input type="checkbox" name="notify" value="sms"> SMS</label>
</fieldset>
```

## Decision Criteria

| Scenario | Approach |
|---|---|
| Visible label next to input | `<label for="id">` + matching `id` |
| Label wraps input (checkbox, radio) | Implicit wrapping label |
| Visually hidden but needed for screen readers | `<label>` with `.sr-only` CSS class |
| Group of related checkboxes/radios | `<fieldset>` + `<legend>` |
| Icon-only button (no visible text) | `aria-label` on the button |
| Complex widget with visible heading as label | `aria-labelledby` pointing to the heading |

The `for`/`id` explicit association method is generally preferred over the wrapping method because it allows the label and input to be positioned independently in the DOM while maintaining the programmatic association.
