# BHS Software Repository

A responsive, web-based software repository for Baguio Holiday Supermart. Browse company applications, review releases, and access installers. The site is static and works with GitHub Pages; no build step or dependencies are needed.

The Baguio Holiday Supermart logo is stored at `assets/bhs-logo.png`.

## Personal projects page

The **Personal projects** link opens `personal.html`, which uses the existing password prompt before displaying entries from `window.PERSONAL_PROJECTS` in `personal-projects.js`:

```js
window.PERSONAL_PROJECTS = [
  {
    name: "Example project",
    description: "A short summary of the project.",
    technologies: ["HTML", "JavaScript"],
    url: "https://example.com/",
    downloadUrl: "https://github.com/OWNER/REPOSITORY/releases/download/v1.0.0/Example-Setup.exe",
    manualUrl: "./manuals/Example-User-Manual.pdf",
  },
];
```

`url` is an optional project or website link. `downloadUrl` is an optional installer link; it routes through the download reminder and download-password prompt. `manualUrl` is an optional PDF link; for a manual stored in this repository, put it under `manuals/` and use a path such as `./manuals/Example-User-Manual.pdf`. HTTPS links to PDF files are also supported.

The personal-projects page uses its own password, separate from the download password. Generate a SHA-256 hash using the steps in the download-password section below, then replace `REPLACE_WITH_A_DIFFERENT_SHA256_HASH` with that hash in `access-config.js`. Do not reuse the download password.

This is only a convenience prompt: all files and project data pushed to a public GitHub Pages repository remain publicly accessible in its source, including the password hashes. Do not put private information or confidential projects in this repository.

## Add software or a website

Edit `apps.js` and add an object to `window.APP_LIST`:

```js
window.APP_LIST = [
  {
    name: "Tiny Notes",
    description: "A quiet place for quick thoughts and small reminders.",
    platforms: ["Windows"],
    releases: [
      {
        version: "1.2.0",
        date: "2026-10-16",
        notes: ["Added quick search.", "Fixed a startup issue."],
        downloadUrl: "./downloads/Tiny-Notes-1.2.0-Setup.exe",
      },
      {
        version: "1.1.0",
        date: "2026-09-28",
        notes: ["First public preview."],
        downloadUrl: "./downloads/Tiny-Notes-1.1.0-Setup.exe",
      },
    ],
    category: "Productivity",
    status: "Available",
    icon: "✎",
    iconBackground: "#e8eee4",
  },
];
```

- Put releases in newest-first order. The first release is treated as the latest; the app card shows its version and download button. Visitors can expand **Release history** to read notes or download an older version. Local `.exe` and `.apk` files are supported through the download reminder.
- Each release needs a `version` and can include a `date` (`YYYY-MM-DD`), a `notes` array, and a `downloadUrl`.
- For installers stored in this repository, use their path relative to the site, such as `./downloads/Tiny-Notes/1.2.0/Setup.exe`. You can also use a GitHub Releases URL such as `https://github.com/OWNER/REPOSITORY/releases/tag/v1.2.0`.
- `platforms` is an array, for example `["Windows"]` or `["Windows", "macOS"]`. Its values become the platform filters.
- `category`, `status`, `icon`, and `iconBackground` are optional.
- Keep each version's installer at a distinct path so adding a newer release does not replace older downloads. GitHub limits individual repository files to 100 MB; use GitHub Releases for larger installers.
- Download buttons for local `.exe` and `.apk` files open a testing reminder first, then start the download after eight seconds. Visitors can download immediately or cancel the automatic download. Keep the reminder accurate for the app's current testing status.
- Older app entries using top-level `version` and `downloadUrl` are still supported; add a `releases` array when you want to track release history.
- To list a company website, use `type: "website"`, `platforms: ["Website"]`, and an HTTPS `websiteUrl`. The catalog shows **Visit website** and opens the external site in a new tab, without routing it through the installer reminder.

  ```js
  {
    name: "Citylight Hotel Baguio",
    description: "An improved website for Citylight Hotel Baguio.",
    type: "website",
    platforms: ["Website"],
    websiteUrl: "https://example.com/",
    category: "Hotel Website",
    status: "Preview",
  }
  ```
- The download reminder asks for a password before showing the download button. To configure the prompt, generate a SHA-256 hash in your browser console with:

  ```js
  const bytes = new TextEncoder().encode(prompt("Enter the password to hash"));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  ```

  Copy the resulting hash into `access-config.js` in place of `REPLACE_WITH_SHA256_HASH`. Do not put the plain password in the repository. **This client-side prompt is only a deterrent, not security:** GitHub Pages and the release URLs are public, and visitors can inspect or bypass the JavaScript gate. Do not use it for confidential software or as a substitute for authenticated hosting.

## Publish with GitHub Pages

1. Create a GitHub repository and upload these files to its root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your default branch and the **/(root)** folder, then save.
5. GitHub Pages will provide the published site URL on that settings page.

Changes pushed to the selected branch publish automatically.
