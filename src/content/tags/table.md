---
tag: "table"
category: "table"
summary: "Represents tabular data — information with a logical relationship between rows and columns. Tables are for data, not for page layout."
flutterAnalogy: "Similar to Flutter's DataTable widget, which organizes structured data with named columns (DataColumn) and rows (DataRow) — not used for general page layout."
relatedTags: ["thead", "th", "tr", "td"]
---

## When to Use

Use `<table>` when the data has a meaningful two-dimensional relationship: each cell's meaning depends on both its row and its column. Classic use cases:
- Comparison tables (pricing plans, feature sets)
- Sports league standings
- Financial data (quarterly earnings, budget breakdowns)
- Schedule or timetable grids
- Configuration or specification sheets

**Never use tables for layout.** CSS Grid and Flexbox handle layout. Tables carry semantic meaning that misleads assistive technologies when misused for positioning.

## Correct Usage

A well-structured data table with all recommended elements:

```html
<table>
  <caption>Q1 2024 Sales by Region</caption>
  <thead>
    <tr>
      <th scope="col">Region</th>
      <th scope="col">January</th>
      <th scope="col">February</th>
      <th scope="col">March</th>
      <th scope="col">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">North</th>
      <td>$12,400</td>
      <td>$14,200</td>
      <td>$13,800</td>
      <td>$40,400</td>
    </tr>
    <tr>
      <th scope="row">South</th>
      <td>$9,800</td>
      <td>$10,500</td>
      <td>$11,200</td>
      <td>$31,500</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>$22,200</td>
      <td>$24,700</td>
      <td>$25,000</td>
      <td>$71,900</td>
    </tr>
  </tfoot>
</table>
```

A feature comparison table with column groups:

```html
<table>
  <caption>Plan Comparison</caption>
  <thead>
    <tr>
      <th scope="col">Feature</th>
      <th scope="col">Free</th>
      <th scope="col">Pro</th>
      <th scope="col">Enterprise</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Storage</th>
      <td>5 GB</td>
      <td>50 GB</td>
      <td>Unlimited</td>
    </tr>
    <tr>
      <th scope="row">Users</th>
      <td>1</td>
      <td>10</td>
      <td>Unlimited</td>
    </tr>
  </tbody>
</table>
```

## Common Mistakes

Using a table for page layout:

```html
<!-- Wrong: table used to create a two-column layout -->
<table>
  <tr>
    <td class="sidebar">
      <nav>...</nav>
    </td>
    <td class="content">
      <main>...</main>
    </td>
  </tr>
</table>

<!-- Correct: use CSS Grid for layout -->
<div class="page-layout">
  <nav class="sidebar">...</nav>
  <main class="content">...</main>
</div>
```

Missing `<thead>` and header cells:

```html
<!-- Wrong: no headers, screen readers cannot associate data with context -->
<table>
  <tr>
    <td>Alice</td>
    <td>Engineering</td>
    <td>$95,000</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>Design</td>
    <td>$88,000</td>
  </tr>
</table>

<!-- Correct: use th with scope to label columns -->
<table>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Department</th>
      <th scope="col">Salary</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Alice</th>
      <td>Engineering</td>
      <td>$95,000</td>
    </tr>
  </tbody>
</table>
```

Omitting `<caption>`:

```html
<!-- Problematic: what does this table represent? -->
<table>
  <thead>
    <tr><th scope="col">Name</th><th scope="col">Score</th></tr>
  </thead>
  <tbody>...</tbody>
</table>

<!-- Better: caption provides an accessible title for the table -->
<table>
  <caption>Top 10 Player Scores — March 2024</caption>
  <thead>...</thead>
  <tbody>...</tbody>
</table>
```

## Decision Criteria

| Scenario | Use table? |
|---|---|
| Rows and columns with a relational meaning | Yes |
| Page layout with columns | No — use CSS Grid/Flexbox |
| A simple list of items | No — use `<ul>` or `<ol>` |
| Key-value pairs (one column of labels, one of values) | Yes, with `scope="row"` on labels |
| Calendar or schedule grid | Yes |

Key structural rules:
- Always include `<thead>` with `<th>` elements for column headers
- Use `scope="col"` on column headers and `scope="row"` on row headers
- Include a `<caption>` to give the table an accessible title
- Use `<tbody>` to wrap data rows and `<tfoot>` for summary rows
- Avoid merged cells (`colspan`/`rowspan`) unless truly necessary — they complicate screen reader navigation
