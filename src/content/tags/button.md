---
tag: "button"
category: "interaction"
summary: "Represents an interactive control that triggers an action on the current page. Use it for anything that does something without navigating away."
flutterAnalogy: "Similar to ElevatedButton or TextButton in Flutter — a tappable widget that fires an onPressed callback to perform an in-page action."
relatedTags: ["a", "input"]
---

## When to Use

Use `<button>` whenever the user interaction triggers an action rather than a navigation. Classic button scenarios:
- Submitting a form
- Opening/closing a modal or dropdown
- Toggling a UI state (show/hide, expand/collapse)
- Triggering a JavaScript function (add to cart, like, copy to clipboard)
- Deleting or updating data

The core distinction: **buttons do things, links go places.** If clicking the element results in a page or URL change, use `<a>`. If it causes something to happen in place, use `<button>`.

## Correct Usage

The three button types and their purposes:

```html
<!-- type="submit": submits the enclosing form (default if type is omitted) -->
<form action="/search" method="get">
  <input type="text" name="q" placeholder="Search...">
  <button type="submit">Search</button>
</form>

<!-- type="button": no default behavior, used for JS-driven actions -->
<button type="button" id="open-modal">Open Settings</button>

<!-- type="reset": resets form fields to their default values (use sparingly) -->
<form>
  <input type="text" name="name">
  <button type="reset">Clear</button>
</form>
```

A toggle button with ARIA state:

```html
<button type="button" aria-expanded="false" aria-controls="menu" id="menu-toggle">
  Menu
</button>

<nav id="menu" hidden>
  <a href="/home">Home</a>
  <a href="/about">About</a>
</nav>

<script>
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.hidden = expanded;
  });
</script>
```

## Common Mistakes

Omitting the `type` attribute inside a form:

```html
<!-- Wrong: buttons inside forms default to type="submit" -->
<form action="/checkout">
  <input type="text" name="coupon">
  <!-- This button will accidentally submit the form -->
  <button>Apply Coupon</button>

  <button type="submit">Place Order</button>
</form>

<!-- Correct: always declare type explicitly -->
<form action="/checkout">
  <input type="text" name="coupon">
  <button type="button" id="apply-coupon">Apply Coupon</button>
  <button type="submit">Place Order</button>
</form>
```

Using a `<div>` or `<span>` as a button:

```html
<!-- Wrong: not keyboard accessible, no ARIA role, no focus by default -->
<div class="btn" onclick="doAction()">Click Me</div>

<!-- Also wrong, even with ARIA: still missing keyboard support -->
<div class="btn" role="button" onclick="doAction()">Click Me</div>

<!-- Correct: native button handles all of this automatically -->
<button type="button" onclick="doAction()">Click Me</button>
```

Using `<button>` for navigation:

```html
<!-- Wrong: navigating to another page is a link's job -->
<button onclick="window.location.href='/about'">About Us</button>

<!-- Correct: use an anchor for navigation -->
<a href="/about">About Us</a>
```

## Decision Criteria

| Action | Element |
|---|---|
| Navigate to another page or URL | `<a href="...">` |
| Submit a form | `<button type="submit">` |
| Trigger a JS action (toggle, modal, etc.) | `<button type="button">` |
| Reset form fields | `<button type="reset">` |
| Select one option from a group | `<input type="radio">` |
| Toggle an on/off state | `<input type="checkbox">` or `<button>` with `aria-pressed` |

Always specify `type` on every `<button>` element. Omitting `type` defaults to `"submit"`, which can cause accidental form submissions and is a frequent source of bugs.
