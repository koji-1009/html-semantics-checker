---
tag: "article"
category: "structure"
summary: "Represents a self-contained piece of content that can be independently distributed or reused, such as a blog post, news article, forum post, or product card."
flutterAnalogy: "Similar to a Card widget — a self-contained unit that holds its own meaningful content and could be displayed in isolation or in a list."
relatedTags: ["section", "main"]
---

## When to Use

Use `<article>` when the content makes sense on its own, outside the context of the page. Ask yourself: "Could I syndicate this via RSS or share it standalone and have it still make sense?" If yes, it's an `<article>`.

Good candidates for `<article>`:
- Blog posts or news articles
- Forum threads or individual comments
- Product cards in an e-commerce listing
- Social media posts
- User-submitted reviews

## Correct Usage

A blog post page:

```html
<main>
  <article>
    <header>
      <h1>How to Use Semantic HTML</h1>
      <p>Published <time datetime="2024-03-10">March 10, 2024</time> by Jane Doe</p>
    </header>
    <p>Semantic HTML helps browsers, search engines, and assistive technologies...</p>
    <footer>
      <p>Tags: <a href="/tags/html">HTML</a>, <a href="/tags/accessibility">Accessibility</a></p>
    </footer>
  </article>
</main>
```

Nested articles (a comment thread inside a post):

```html
<article>
  <h1>My Post Title</h1>
  <p>Post content here...</p>

  <section>
    <h2>Comments</h2>
    <article>
      <h3>Comment by Alice</h3>
      <p>Great post!</p>
    </article>
    <article>
      <h3>Comment by Bob</h3>
      <p>Very helpful, thanks.</p>
    </article>
  </section>
</article>
```

## Common Mistakes

Using `<article>` as a generic wrapper (that's what `<div>` is for):

```html
<!-- Wrong: article used purely for layout -->
<article class="sidebar-widget">
  <h2>Recent Posts</h2>
  <ul>...</ul>
</article>

<!-- Better: use section or aside -->
<aside>
  <h2>Recent Posts</h2>
  <ul>...</ul>
</aside>
```

Omitting a heading inside `<article>`:

```html
<!-- Wrong: no heading to identify the article -->
<article>
  <p>Some content with no discernible title...</p>
</article>

<!-- Better: always include a heading -->
<article>
  <h2>Article Title</h2>
  <p>Content that relates to the title...</p>
</article>
```

## Decision Criteria

Apply the **independence test**: remove the element from its surrounding page context. Does the content still make complete sense? If yes, use `<article>`. If the content relies on surrounding context to be meaningful, use `<section>` instead.

| Scenario | Element |
|---|---|
| Blog post body | `<article>` |
| Chapter within a post | `<section>` |
| Comments on a post | `<article>` (nested) |
| Sidebar widget | `<aside>` |
| Generic grouping for styling | `<div>` |

`<article>` and `<section>` can nest inside each other. An `<article>` may contain multiple `<section>` elements to break up its content, and a `<section>` may contain multiple `<article>` elements (e.g., a news feed section).
