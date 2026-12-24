A front end for the Awesome Earth project.

Deployed at https://awesome-earth.org

![awesome-earth.org](/frontend/awesome-earth-org.png?raw=true)

## Development

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Production

```bash
npm run build
```

The README.md file in the root folder is automatically converted to /frontend/app/data/links.js at build time.

Netlify builds from `frontend` and publishes the static export in `frontend/out` using the repository's `netlify.toml`.
