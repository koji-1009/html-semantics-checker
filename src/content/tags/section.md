---
tag: "section"
category: "structure"
summary: "Represents a thematic grouping of content, typically with a heading. Use it to divide a document into distinct, named regions."
flutterAnalogy: "Similar to a Column with a header widget at the top — a vertical grouping of related content under a common label or title."
relatedTags: ["article", "div", "main"]
---

## When to Use

Use `<section>` to group related content that forms a distinct part of a document, and that should be listed in a document outline. A `<section>` almost always has a heading (`<h1>`–`<h6>`).

Good candidates for `<section>`:
- Chapters or major parts of a long article
- Tabbed interface panels
- Homepage zones (hero, features, testimonials, contact)
- A group of related form fields (though `<fieldset>` may be more appropriate)

The key question is: "Does this chunk of content have a name or theme that I'd include in a table of contents?" If yes, it belongs in a `<section>`.

## Correct Usage

Dividing a long page into named regions:

```html
<main>
  <section>
    <h2>About Us</h2>
    <p>We build accessible web applications...</p>
  </section>

  <section>
    <h2>Our Services</h2>
    <ul>
      <li>Web Development</li>
      <li>Accessibility Audits</li>
    </ul>
  </section>

  <section>
    <h2>Contact</h2>
    <p>Reach us at hello@example.com</p>
  </section>
</main>
```

Sections inside an article:

```html
<article>
  <h1>Guide to Semantic HTML</h1>

  <section>
    <h2>Why Semantics Matter</h2>
    <p>Screen readers rely on semantic structure...</p>
  </section>

  <section>
    <h2>Common Semantic Elements</h2>
    <p>Elements like article, section, and nav...</p>
  </section>
</article>
```

## Common Mistakes

Using `<section>` without a heading:

```html
<!-- Wrong: section with no heading is just a div with extra steps -->
<section class="hero-image">
  <img src="banner.jpg" alt="Banner">
</section>

<!-- Better: use div if there's no thematic heading -->
<div class="hero-image">
  <img src="banner.jpg" alt="Banner">
</div>
```

Using `<section>` as a generic styling wrapper:

```html
<!-- Wrong: no semantic reason, just a layout container -->
<section class="card-grid">
  <div class="card">...</div>
  <div class="card">...</div>
</section>

<!-- Better: div for pure layout containers -->
<div class="card-grid">
  <div class="card">...</div>
  <div class="card">...</div>
</div>
```

Confusing `<section>` with `<article>` for syndicated content:

```html
<!-- Wrong: a blog post is self-contained, not just a section -->
<section>
  <h2>My Blog Post</h2>
  <p>This post could stand alone on its own page...</p>
</section>

<!-- Better: use article for self-contained content -->
<article>
  <h2>My Blog Post</h2>
  <p>This post could stand alone on its own page...</p>
</article>
```

## Decision Criteria

| Scenario | Element |
|---|---|
| Named region of a page | `<section>` |
| Self-contained, syndicatable content | `<article>` |
| Pure layout wrapper, no semantic meaning | `<div>` |
| Navigation links | `<nav>` |
| Supplementary content | `<aside>` |

A useful rule: if you'd be comfortable giving the block a heading and including it in a table of contents, use `<section>`. If removing it from the page wouldn't affect the main content's meaning, consider `<aside>`. If it's purely structural/visual grouping with no semantic role, use `<div>`.
