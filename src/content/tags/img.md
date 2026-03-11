---
tag: "img"
category: "meta"
summary: "Embeds an image into the document. The alt attribute is required on every img element — its value depends on whether the image is informative or purely decorative."
flutterAnalogy: "Similar to Flutter's Image widget, but with an added semantic layer: the alt attribute is like a Semantics widget wrapping the image to provide a text description for assistive technologies."
relatedTags: ["figure", "picture"]
---

## When to Use

Use `<img>` to embed images that are part of the document content. The `alt` attribute is not optional — its presence (even when empty) is required for valid, accessible HTML.

The value of `alt` depends on the image's role:
- **Informative image**: describes the content or function — `alt="A golden retriever catching a frisbee"`
- **Decorative image**: purely visual, adds no information — `alt=""` (empty string, not omitted)
- **Functional image** (e.g., a logo that is also a link): describes the action — `alt="MySite Home"`
- **Image of text**: includes the exact text shown — `alt="50% Off — Summer Sale"`

## Correct Usage

An informative image with a meaningful description:

```html
<img
  src="/images/team-meeting.jpg"
  alt="Five team members reviewing a wireframe on a whiteboard"
  width="800"
  height="450"
>
```

A decorative image (empty `alt`, not omitted):

```html
<!-- The alt="" tells screen readers to skip this image entirely -->
<img src="/images/decorative-divider.svg" alt="" width="600" height="10">
```

A logo that links to the homepage:

```html
<a href="/">
  <!-- alt describes the link destination, not just the image -->
  <img src="/logo.svg" alt="MySite — Home">
</a>
```

Images with lazy loading and explicit dimensions:

```html
<!-- width and height prevent layout shift (CLS) as the page loads -->
<img
  src="/images/hero.jpg"
  alt="Developer working at a standing desk in a bright office"
  width="1200"
  height="630"
  loading="lazy"
  decoding="async"
>
```

An image with a caption using `<figure>` and `<figcaption>`:

```html
<figure>
  <img
    src="/images/chart.png"
    alt="Bar chart showing monthly revenue growth from $10k in January to $45k in December 2024"
    width="700"
    height="400"
  >
  <figcaption>Monthly revenue growth throughout 2024</figcaption>
</figure>
```

## Common Mistakes

Omitting the `alt` attribute entirely:

```html
<!-- Wrong: missing alt is an accessibility and validity error -->
<img src="/images/product.jpg">

<!-- Correct: always include alt, even if empty for decorative images -->
<img src="/images/product.jpg" alt="Blue ceramic coffee mug with lid">
```

Using the filename or generic text as alt text:

```html
<!-- Wrong: filename is not a description -->
<img src="/images/img_0234.jpg" alt="img_0234.jpg">

<!-- Also wrong: "image of" is redundant — screen readers already say "image" -->
<img src="/images/cat.jpg" alt="Image of a cat">

<!-- Correct: describe the content directly -->
<img src="/images/cat.jpg" alt="Orange tabby cat sleeping in a sunlit window">
```

Missing `width` and `height` attributes (causes layout shift):

```html
<!-- Wrong: browser doesn't know the space to reserve, causing content reflow -->
<img src="/images/hero.jpg" alt="Hero image" loading="lazy">

<!-- Correct: always specify dimensions to prevent cumulative layout shift -->
<img src="/images/hero.jpg" alt="Hero image" width="1200" height="600" loading="lazy">
```

Using `loading="lazy"` on above-the-fold images:

```html
<!-- Wrong: lazy loading above-the-fold images delays LCP and hurts performance -->
<img src="/images/hero.jpg" alt="Hero" loading="lazy">

<!-- Correct: only lazy-load images that are below the fold -->
<img src="/images/hero.jpg" alt="Hero" width="1200" height="600">
<!-- ... further down the page ... -->
<img src="/images/below-fold.jpg" alt="..." width="800" height="400" loading="lazy">
```

## Decision Criteria

| Image role | `alt` value |
|---|---|
| Conveys information (photo, chart, diagram) | Descriptive text of the content |
| Purely decorative (pattern, divider, background-style) | `alt=""` (empty) |
| Functional (linked logo, icon-only button) | Describes the action/destination |
| Contains text | The exact text shown in the image |
| Complex (charts, graphs) | Brief alt + long description via `<figcaption>` or `aria-describedby` |

Use `<picture>` with multiple `<source>` elements when you need to serve different image formats (WebP vs JPEG) or art-directed images for different viewport sizes. Use `<figure>` + `<figcaption>` when an image needs a visible caption associated with it in the document.
