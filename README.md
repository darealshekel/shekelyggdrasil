# Shekelyggdrasil

Static link hub project built for GitHub Pages.

## Edit your links

Open `app.js` and change:

- `profile.name`
- `profile.links`

Each link item looks like this:

```js
{
  title: "Ark Grid Calculator",
  url: "https://example.com"
}
```

## Run locally

From this folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then open `http://localhost:4174`

## Publish to GitHub Pages

1. Push these files to the repo root.
2. In GitHub, enable Pages from the `main` branch root.
3. The site will be available at `https://darealshekel.github.io/shekelyggdrasil/`
