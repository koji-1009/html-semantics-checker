---
tag: "nav"
category: "structure"
summary: "Represents a section of the page dedicated to navigation links. Use it for major navigation blocks, not every group of links."
flutterAnalogy: "Similar to a BottomNavigationBar or Drawer in Flutter — a dedicated UI region whose primary purpose is letting the user move between major sections of the app."
relatedTags: ["a", "header"]
---

## When to Use

Use `<nav>` to wrap major navigation link groups. It creates a navigation landmark that screen reader users can jump to directly. Good candidates:
- Primary site navigation (main menu)
- Secondary navigation (section sub-menu)
- Breadcrumb trail
- Pagination controls
- Table of contents in a long document
- Footer navigation (if it's a significant set of links)

Do **not** use `<nav>` for every group of links. A list of social media icons, a set of tag links at the bottom of a blog post, or a few related links in an article body are typically not significant enough to warrant the `<nav>` landmark.

## Correct Usage

Primary site navigation in the header:

```html
<header>
  <a href="/" class="logo">MySite</a>
  <nav aria-label="Primary">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/products">Products</a></li>
      <li><a href="/pricing">Pricing</a></li>
      <li><a href="/blog">Blog</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </nav>
</header>
```

Multiple nav elements on the same page — each needs an `aria-label`:

```html
<header>
  <nav aria-label="Primary">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <nav aria-label="Table of contents">
      <ol>
        <li><a href="#intro">Introduction</a></li>
        <li><a href="#usage">Usage</a></li>
        <li><a href="#examples">Examples</a></li>
      </ol>
    </nav>
    <!-- article content -->
  </article>
</main>

<footer>
  <nav aria-label="Footer">
    <ul>
      <li><a href="/privacy">Privacy Policy</a></li>
      <li><a href="/terms">Terms of Service</a></li>
    </ul>
  </nav>
</footer>
```

Breadcrumb navigation with `aria-label` and `aria-current`:

```html
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/blog">Blog</a></li>
    <li><a href="/blog/html" aria-current="page">HTML Semantics</a></li>
  </ol>
</nav>
```

## Common Mistakes

Wrapping every link group in `<nav>`:

```html
<!-- Wrong: social links and tag lists are not primary navigation landmarks -->
<nav class="social-links">
  <a href="https://twitter.com/mysite">Twitter</a>
  <a href="https://github.com/mysite">GitHub</a>
</nav>

<nav class="post-tags">
  <a href="/tags/html">HTML</a>
  <a href="/tags/css">CSS</a>
</nav>

<!-- Correct: use a div or ul for minor link groups -->
<div class="social-links">
  <a href="https://twitter.com/mysite">Twitter</a>
  <a href="https://github.com/mysite">GitHub</a>
</div>
```

Using multiple `<nav>` elements without `aria-label`:

```html
<!-- Wrong: screen readers announce both as "navigation" — ambiguous -->
<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
</nav>

<!-- ... later on the page ... -->

<nav>
  <a href="/prev">Previous</a>
  <a href="/next">Next</a>
</nav>

<!-- Correct: label each nav to distinguish them -->
<nav aria-label="Primary">...</nav>
<nav aria-label="Pagination">...</nav>
```

Omitting a list structure inside `<nav>`:

```html
<!-- Acceptable but not ideal: links are not grouped semantically -->
<nav aria-label="Primary">
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</nav>

<!-- Better: use a list to convey that these are a set of navigation options -->
<nav aria-label="Primary">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
```

## Decision Criteria

| Link group | Use `<nav>`? |
|---|---|
| Main site menu | Yes |
| Footer legal/policy links (major) | Yes, with `aria-label="Footer"` |
| Breadcrumb trail | Yes, with `aria-label="Breadcrumb"` |
| Table of contents | Yes, with `aria-label="Table of contents"` |
| Pagination | Yes, with `aria-label="Pagination"` |
| Social media icon links | No — use `<div>` or `<ul>` |
| Tag cloud / related posts | No — contextual links, not navigation |
| A few inline links in body copy | No — just use `<a>` tags directly |

When a page has more than one `<nav>`, always add `aria-label` to each one. This allows screen reader users to distinguish them in the landmark navigation menu (e.g., "Primary navigation", "Footer navigation"). The label should describe the navigation's purpose without including the word "navigation" — the role already communicates that.
