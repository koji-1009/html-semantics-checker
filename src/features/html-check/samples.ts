export interface HtmlSample {
	id: string;
	label: string;
	description: string;
	html: string;
}

export const HTML_SAMPLES: readonly HtmlSample[] = [
	{
		id: "clean",
		label: "Clean",
		description: "Well-structured HTML with no issues",
		html: `<main>
  <h1>Welcome</h1>
  <section>
    <h2>About</h2>
    <p>A short introduction.</p>
    <img src="hero.jpg" alt="Hero banner" />
  </section>
  <form>
    <label for="email">Email</label>
    <input id="email" type="email" />
    <button type="submit">Send</button>
  </form>
</main>`,
	},
	{
		id: "a11y",
		label: "Accessibility",
		description: "Missing alt, orphaned label",
		html: `<main>
  <h1>Gallery</h1>
  <img src="photo1.jpg" />
  <img src="photo2.jpg" />
  <label>Search</label>
  <input type="text" />
</main>`,
	},
	{
		id: "structure",
		label: "Structure",
		description: "Skipped heading, section without heading",
		html: `<main>
  <h1>Documentation</h1>
  <section>
    <p>This section has no heading.</p>
  </section>
  <h4>Skipped from h1 to h4</h4>
  <article>
    <p>Article without a heading.</p>
  </article>
</main>`,
	},
	{
		id: "interactive",
		label: "Interactive",
		description: "div with onclick, button for navigation",
		html: `<div onclick="openModal()">Open Settings</div>
<span onclick="toggleMenu()">Menu</span>
<button onclick="location.href='/home'">Go Home</button>
<button onclick="window.open('/docs')">Open Docs</button>`,
	},
	{
		id: "forms",
		label: "Forms",
		description: "Missing button type, mismatched label",
		html: `<form>
  <label for="nonexistent">Username</label>
  <input id="username" type="text" />
  <label>Password</label>
  <button>Login</button>
  <button>Reset</button>
</form>`,
	},
	{
		id: "mixed",
		label: "Mixed",
		description: "Multiple issue types combined",
		html: `<main>
  <h1>Dashboard</h1>
  <h3>Stats</h3>
  <section>
    <div onclick="refresh()">Refresh</div>
    <table>
      <tr><td>Users</td><td>142</td></tr>
      <tr><td>Orders</td><td>38</td></tr>
    </table>
  </section>
  <img src="chart.png" />
  <button>Export</button>
</main>
<main>
  <p>Footer content in a second main.</p>
</main>`,
	},
] as const;
