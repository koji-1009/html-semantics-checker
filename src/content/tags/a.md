---
tag: "a"
category: "interaction"
summary: "Represents a hyperlink used for navigation — to another page, a section of the current page, a file download, or an external resource."
flutterAnalogy: "Similar to Navigator.push() wrapped in a GestureDetector, or using url_launcher — it moves the user to a new destination rather than performing an in-place action."
relatedTags: ["button"]
---

## When to Use

Use `<a>` (anchor) whenever the interaction results in navigating somewhere:
- Linking to another page on the same site
- Linking to an external website
- Jumping to a section on the current page (`href="#section-id"`)
- Triggering a file download (`href="file.pdf" download`)
- Opening an email client (`href="mailto:..."`)
- Opening a phone dialer (`href="tel:..."`)

The core rule: **links go places, buttons do things.** If clicking produces a URL change or opens a new resource, use `<a>`. If it triggers an in-page action with no URL change, use `<button>`.

## Correct Usage

Standard page navigation links:

```html
<!-- Internal navigation -->
<a href="/about">About Us</a>

<!-- External link with accessibility hint -->
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  Visit Example.com
  <span class="sr-only">(opens in new tab)</span>
</a>

<!-- In-page anchor link -->
<a href="#contact-section">Jump to Contact</a>

<!-- Download link -->
<a href="/reports/annual-2024.pdf" download>Download Annual Report (PDF)</a>

<!-- Email link -->
<a href="mailto:hello@example.com">Email Us</a>
```

A navigation list using anchors correctly:

```html
<nav aria-label="Primary">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/products">Products</a></li>
    <li><a href="/blog">Blog</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
```

## Common Mistakes

Using `<a>` without a valid `href` for button-like behavior:

```html
<!-- Wrong: href="#" or href="javascript:void(0)" are hacks, not links -->
<a href="#" onclick="openModal()">Open Modal</a>
<a href="javascript:void(0)" class="btn">Submit</a>

<!-- Correct: use a button for in-page actions -->
<button type="button" id="open-modal">Open Modal</button>
```

Omitting `href` entirely (making it non-interactive):

```html
<!-- Wrong: an anchor without href is not a link at all — not focusable by default -->
<a class="tab" onclick="switchTab(1)">Tab One</a>

<!-- Correct: use button for clickable non-navigation interactions -->
<button type="button" role="tab" onclick="switchTab(1)">Tab One</button>
```

Inaccessible link text:

```html
<!-- Wrong: "click here" and "read more" are meaningless out of context -->
<a href="/article-1">Click here</a>
<a href="/article-2">Read more</a>
<a href="/article-3">Read more</a>

<!-- Correct: descriptive link text, or use aria-label to augment -->
<a href="/article-1">How to Write Semantic HTML</a>
<a href="/article-2">
  Read more <span class="sr-only">about CSS Grid Layout</span>
</a>
```

Opening all external links in new tabs without warning:

```html
<!-- Wrong: unexpected new tab surprises users, especially screen reader users -->
<a href="https://external.com" target="_blank">External Site</a>

<!-- Correct: signal new-tab behavior visually and to assistive tech -->
<a href="https://external.com" target="_blank" rel="noopener noreferrer">
  External Site <span aria-hidden="true">↗</span>
  <span class="sr-only">(opens in new tab)</span>
</a>
```

## Decision Criteria

| Interaction | Element |
|---|---|
| Navigate to another URL | `<a href="...">` |
| Jump to a page section | `<a href="#id">` |
| Download a file | `<a href="..." download>` |
| Open modal/dialog | `<button type="button">` |
| Submit form data | `<button type="submit">` |
| Toggle UI state | `<button type="button">` |

Link text should always describe the destination or purpose clearly enough to be understood in isolation. Screen reader users often navigate by scanning a list of all links on a page — vague text like "click here" or "more" is meaningless without surrounding context.
