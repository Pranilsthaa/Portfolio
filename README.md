# Pranil Shrestha — Portfolio

React + Vite portfolio for https://shresthapranil.com.np/.

## Development

- `npm install` installs dependencies.
- `npm run dev` starts the development server.
- `npm run lint` checks JavaScript and React code.
- `npm run build` builds assets and prerenders the page into `dist/index.html`.
- `npm run preview` previews the production output.

Deploy the entire `dist/` directory. The build renders the same React components into HTML so the portfolio content is available before JavaScript runs. The client then mounts the interactive page, including the one-time fade animations.

## Search and sharing

`index.html` contains the title, description, canonical URL, Open Graph/Twitter metadata, and Person/ProfilePage structured data. `public/robots.txt` permits crawling and points to `public/sitemap.xml`. This is a single-page portfolio, so the sitemap contains the homepage rather than section fragment URLs.

If the public domain changes, update the absolute URLs in those three files. Keep structured data consistent with the visible portfolio content. Social previews use the existing profile photograph.

After deployment, submit https://shresthapranil.com.np/sitemap.xml to Google Search Console and inspect the homepage URL. Search engines control indexing and result appearance.
