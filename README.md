# ShekelTree

Static link hub project built for GitHub Pages.

## Edit your links

Open `app.js` and change:

- `profile.name`
- `profile.tag`
- `profile.bio`
- `profile.location`
- `profile.focus`
- `profile.links`

Each link item looks like this:

```js
{
  title: "Instagram",
  description: "Main profile, reels, and story updates.",
  url: "https://instagram.com/yourname",
  badge: "Social"
}
```

## Run locally

From this folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then open `http://localhost:4174`

## Publish to GitHub Pages

1. Create a new GitHub repository.
2. Upload these files to the repo root.
3. In GitHub, enable Pages from the `main` branch root.
4. Your site will be available at `https://yourusername.github.io/repository-name/`
