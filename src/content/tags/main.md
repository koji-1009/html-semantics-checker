---
tag: "main"
category: "structure"
summary: "Represents the primary, dominant content of the document body. There should be only one visible main element per page, and it excludes repeated content like headers, footers, and navigation."
flutterAnalogy: "Similar to the body property of a Scaffold widget — the central content area that changes per screen, distinct from persistent chrome like AppBar and BottomNavigationBar."
relatedTags: ["article", "section"]
---

## When to Use

Use `<main>` to wrap the content that is unique and central to the current page. Every page should have exactly one `<main>` element (that is not hidden).

`<main>` is specifically intended to exclude content that is repeated across pages, such as:
- Site header and logo
- Primary navigation
- Footer with copyright and links
- Sidebars with sitewide content

Content that belongs inside `<main>`:
- The article or blog post body
- The search results list
- The product detail section
- The form on a contact or sign-up page
- The dashboard widgets unique to this view

## Correct Usage

Standard page structure with `<main>` as the content landmark:

```html
<body>
  <header>
    <a href="/">MySite</a>
    <nav>
      <ul>
        <li><a href="/about">About</a></li>
        <li><a href="/blog">Blog</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <h1>Welcome to MySite</h1>
    <p>This is the primary content of the home page...</p>

    <section>
      <h2>Latest Posts</h2>
      <article>...</article>
      <article>...</article>
    </section>
  </main>

  <footer>
    <p>&copy; 2024 MySite</p>
  </footer>
</body>
```

Skip navigation link targeting `<main>`:

```html
<body>
  <!-- Skip link: the first focusable element on the page -->
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <header>...</header>
  <nav>...</nav>

  <main id="main-content">
    <h1>Page Title</h1>
    <p>Page content starts here...</p>
  </main>

  <footer>...</footer>
</body>
```

## Common Mistakes

Including repeated/sitewide content inside `<main>`:

```html
<!-- Wrong: nav and footer belong outside main -->
<main>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>

  <h1>About Us</h1>
  <p>We are a team...</p>

  <footer>
    <p>&copy; 2024</p>
  </footer>
</main>

<!-- Correct: main contains only the unique page content -->
<nav>...</nav>
<main>
  <h1>About Us</h1>
  <p>We are a team...</p>
</main>
<footer>...</footer>
```

Using multiple visible `<main>` elements:

```html
<!-- Wrong: two visible main elements on one page -->
<main id="primary">
  <h1>Dashboard</h1>
</main>
<main id="secondary">
  <h1>Sidebar Content</h1>
</main>

<!-- Correct: one main, use aside or section for secondary content -->
<main>
  <h1>Dashboard</h1>
</main>
<aside>
  <h2>Sidebar Content</h2>
</aside>
```

Nesting `<main>` inside `<article>` or `<section>`:

```html
<!-- Wrong: main must be a direct child of body (or a layout element) -->
<article>
  <main>
    <h1>Post Title</h1>
  </main>
</article>

<!-- Correct: main is a top-level landmark, not nested inside sectioning elements -->
<main>
  <article>
    <h1>Post Title</h1>
  </article>
</main>
```

## Decision Criteria

| Content Type | Element |
|---|---|
| Primary, page-unique content | `<main>` |
| Site header, logo, top nav | `<header>` |
| Site-wide navigation | `<nav>` |
| Site-wide footer | `<footer>` |
| Supplementary/sidebar content | `<aside>` |

Always add an `id` to `<main>` (conventionally `id="main-content"`) so a skip navigation link can jump directly to it. This is a critical accessibility requirement for keyboard and screen reader users who would otherwise have to tab through all navigation links on every page load.
